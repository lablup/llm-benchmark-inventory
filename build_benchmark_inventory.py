#!/usr/bin/env python3
"""Normalize the benchmark CSV files (license judgment columns) and regenerate README.md.

Standard library only. Run after editing a benchmark CSV; then run build_site_data.py.
"""
from __future__ import annotations

import csv
import io
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
LICENSE_CHECKED_ON = "2026-09-26"
# 라이선스 열 어휘: 미표기 = 확인했는데 표기가 없음(all rights reserved로 간주), 확인 불가 = 확인하지 못함.
UNSTATED_LICENSE_PATTERN = re.compile(r"미표기|미기재|미선언")
UNCHECKED_LICENSE_PATTERN = re.compile(r"확인\s*불가|미확인|미확정")
ALL_RIGHTS_RESERVED = "라이선스 표기 없음"  # no license stated: ask the authors before any use
COMMERCIAL_OK = "상업적 이용 가능"
NONCOMMERCIAL_ONLY = "비상업적 이용 가능"
UNCHECKED = "확인 불가"
REVIEW_LICENSE_PATTERN = re.compile(r"충돌|확인 필요|비공개|공식 사이트|커스텀|AI-Hub|약정|카드 'cc'|LGPL-3\.0 태그")
KNOWN_LICENSE_PATTERN = re.compile(r"MIT|Apache-2\.0|CC-BY|CC BY|CC-BY-SA|CC BY-SA|CC-BY-ND|CC BY-ND")
NC_PATTERN = re.compile(r"NC(?:-| |$)|비상업", re.MULTILINE)
ND_PATTERN = re.compile(r"ND|무변형")
SA_PATTERN = re.compile(r"SA|동일조건")

FILES = {
    "korean_benchmark_inventory.csv": "한국어 벤치마크",
    "english_benchmark_inventory.csv": "영어 벤치마크",
}
OUTPUT_HEADERS = [
    "id", "이름", "평가 축", "언어", "정의", "대표 과제", "대표 예시·설명", "예시 표기",
    "라이선스", "상업적 이용", "수정·파생", "재배포", "이용 시 유의사항", "lm-eval 지원", "링크",
]
CATEGORY_RULES = [
    (re.compile(r"의료|법률"), "전문 도메인"),
    (re.compile(r"수학|추론|사고력|상식|ARC|추상"), "추론·수학"),
    (re.compile(r"코딩"), "코딩"),
    (re.compile(r"검색|RAG|장문"), "검색·RAG·장문"),
    (re.compile(r"안전|편향|유해|환각|사실성"), "안전·사실성"),
    (re.compile(r"에이전트|함수 호출|터미널|컴퓨터 사용"), "에이전트·도구 사용"),
    (re.compile(r"생성|judge|메타평가"), "생성·평가"),
    (re.compile(r"이해|언어|NLU|독해|문법|문장 의미|읽기"), "이해·언어"),
    (re.compile(r"지시이행"), "지시이행"),
]


def text_of(value) -> str:
    return "" if value is None else str(value)


def license_fields(row_id: str, license_text: str, caution: str) -> tuple[str, str, str, str]:
    license_text = re.sub(r"^(?:미기재|미선언)", "미표기", license_text)
    license_text = re.sub(r"^미확정", UNCHECKED, license_text)
    text = f"{license_text} {caution}"
    if row_id == "frontiermath":
        return license_text, "조건 확인 필요", "접근 불가", "불가"
    if row_id == "k-halu":
        return license_text, "조건 확인 필요", "약정 확인", "제3자 재배포 불가"
    if row_id == "haerae":
        return license_text, "조건 확인 필요", "버전별 확인", "버전별 확인"
    if NC_PATTERN.search(text):
        if ND_PATTERN.search(text):
            modification = "불가"
        elif SA_PATTERN.search(text):
            modification = "가능(동일조건)"
        else:
            modification = "가능(조건 준수)"
        redistribution = "원본 그대로만" if ND_PATTERN.search(text) else "조건부 가능"
        return license_text, NONCOMMERCIAL_ONLY, modification, redistribution
    if ND_PATTERN.search(text):
        commercial = COMMERCIAL_OK if KNOWN_LICENSE_PATTERN.search(license_text) else "조건 확인 필요"
        return license_text, commercial, "불가", "원본 그대로만"
    if UNSTATED_LICENSE_PATTERN.search(license_text):
        return license_text, ALL_RIGHTS_RESERVED, ALL_RIGHTS_RESERVED, ALL_RIGHTS_RESERVED
    if UNCHECKED_LICENSE_PATTERN.search(license_text):
        return license_text, UNCHECKED, UNCHECKED, UNCHECKED
    if REVIEW_LICENSE_PATTERN.search(text) or row_id in ("ko-truthfulqa", "kosbi"):
        return license_text, "조건 확인 필요", "조건 확인 필요", "조건 확인 필요"
    if KNOWN_LICENSE_PATTERN.search(license_text):
        modification = "가능(동일조건)" if SA_PATTERN.search(text) else "가능(조건 준수)"
        return license_text, COMMERCIAL_OK, modification, "조건부 가능"
    return license_text, "조건 확인 필요", "조건 확인 필요", "조건 확인 필요"


def example_label(language: str, example: str, current: str = "") -> str:
    if current == "과제 설명":
        return current  # the research pipeline marks a task description, not a quoted test item
    if language.startswith("ko"):
        return "한국어 예시·요약"
    korean_count = len(re.findall(r"[가-힣]", example))
    latin_count = len(re.findall(r"[A-Za-z]", example))
    return "영문 예시(한국어 주석)" if latin_count > korean_count * 2 else "한국어 번역·요약"


def read_and_normalize(name: str) -> list[dict]:
    with (ROOT / name).open(encoding="utf-8-sig", newline="") as fh:
        raw_rows = [{key: (value if value != "" else None) for key, value in row.items()} for row in csv.DictReader(fh)]
    rows = []
    for row in raw_rows:
        example = row.get("대표 예시") or row.get("대표 예시·설명")
        license_text, commercial, modification, redistribution = license_fields(
            row["id"], text_of(row.get("라이선스")), text_of(row.get("이용 시 유의사항"))
        )
        rows.append({
            "id": row["id"],
            "이름": row.get("이름"),
            "평가 축": row.get("평가 축"),
            "언어": row.get("언어"),
            "정의": row.get("정의"),
            "대표 과제": row.get("대표 과제"),
            "대표 예시·설명": example,
            "예시 표기": example_label(text_of(row.get("언어")), text_of(example), text_of(row.get("예시 표기"))),
            "라이선스": license_text,
            "상업적 이용": commercial,
            "수정·파생": modification,
            "재배포": redistribution,
            "이용 시 유의사항": row.get("이용 시 유의사항"),
            "lm-eval 지원": row.get("lm-eval 지원"),
            "링크": row.get("링크"),
        })
    return rows


def category_for(axis: str) -> str:
    for pattern, category in CATEGORY_RULES:
        if pattern.search(axis):
            return category
    return "기타"


def write_csv(name: str, rows: list[dict]) -> None:
    buffer = io.StringIO()
    writer = csv.writer(buffer, lineterminator="\n")
    writer.writerow(OUTPUT_HEADERS)
    for row in rows:
        writer.writerow([text_of(row.get(header)) for header in OUTPUT_HEADERS])
    (ROOT / name).write_bytes(b"\xef\xbb\xbf" + buffer.getvalue().encode("utf-8"))


def markdown_escape(text) -> str:
    return re.sub(r"\r?\n", "<br>", text_of(text).replace("|", "\\|"))


def public_url(raw_url) -> str:
    return re.split(r"\s+\(", text_of(raw_url), maxsplit=1)[0]


def summary_counts(rows: list[dict]) -> dict[str, int]:
    counts: dict[str, int] = {}
    for row in rows:
        counts[row["상업적 이용"]] = counts.get(row["상업적 이용"], 0) + 1
    return counts


README_HEAD = """# LLM Benchmark Inventory

![한국어 벤치마크 설명에서 뽑은 명사로 그린 워드 클라우드](./assets/wordcloud-ko.png)

- 한국어와 영어 LLM 벤치마크를 모아, 벤치마크마다 **무엇을 평가하는지**와 **라이선스**를 정리한 목록
- 모델 서빙 성능을 재는 도구, 공개된 성능 비교 자료, GPU·엔진 자원 계측 자료도 정리함
- 영어 인터페이스는 별도 페이지로 제공할 예정임

## 다루는 범위

- **한국어·영어 벤치마크**: 모델 능력(model capability)을 평가하는 데이터셋과 실행 도구
- **서빙·자원**: 지연 시간과 처리량을 재는 도구, 공개된 성능 비교 자료, GPU·엔진 계측 자료
  - 항목마다 공식 방법론과 결과 페이지 링크, 재현 조건, 운영 상태를 적어 둠
  - 목록은 [서빙·자원 인벤토리](https://lablup.github.io/llm-benchmark-inventory/serving.html) 페이지에 있음

- 벤치마크 카드의 **추천 모델**: 같은 출처와 같은 설정에서 점수가 높은 모델 3개와 공개 가중치(open-weight) 모델 3개
  - 점수, 모델 링크, 출처 링크, 기준일을 보여 줌
  - 조사 방법과 한계는 [벤치마크별 추천 모델 조사 기록](./docs/recommended-models.md)에 적어 둠
- 공개 성능 표준·보드 카드의 **대표 측정값**: 모델, 하드웨어, 엔진, 부하 조건을 밝힌 측정값 3개

## 표가 갱신되는 방식

- **벤치마크 표**: 매일 자동으로 논문을 조사해 갱신함
  - 하루에 초록은 최대 1,000편을 선별하고 본문은 최대 100편을 조사함(실행 시간 90분 한도)
  - 라이선스는 각 벤치마크를 표에 추가할 때 확인한 내용임
  - 실행한 날마다 단계별 건수와 그날 결론이 난 논문 목록(최대 40편)이 GitHub의 `research-log` 라벨 이슈에 댓글로 달림
- **서빙·자원 표**: 사람이 확인하고 고침
  - 감시기가 매일 도구와 보드의 새 릴리스, 커밋, 페이지 변경을 기록하고, 변경이 있으면 이슈로 알림
  - 감시 방식은 [서빙·자원 감시 기록](./docs/serving-watch.md)에 적어 둠

자동 조사에서 논문 한 편은 아래 단계 가운데 한 곳에 있음. 4번부터는 본문 조사에서 일이 진행되는 순서임. 논문별 단계는 [조사 현황](https://lablup.github.io/llm-benchmark-inventory/papers.html#research)에서 볼 수 있음

| 순서 | 단계 | 뜻 |
|---|---|---|
| 1 | 초록 선별 대기 | arXiv에서 수집했으나 초록 선별 전 |
| 2 | 초록 선별에서 제외 | 모델이 초록을 보고 관련성이 낮다고 판단해 본문 조사 생략 |
| 3 | 본문 조사 대기 | 초록 선별을 통과해 본문 조사 차례 대기 |
| 4 | PDF 추출 실패 | 논문 PDF에서 본문 추출 실패. 7일 뒤와 그 7일 뒤에 재시도하고 이후에는 30일 간격으로 재시도 |
| 5 | 공식 링크 없음 | PDF에 GitHub나 Hugging Face 주소가 없어 초안 작성 없이 보류. 30일 뒤 재확인 |
| 6 | 초안 형식 검사 거부 | 모델의 초안이 형식·근거 검사를 통과하지 못함. 한 번 고쳐 쓰게 한 뒤에도 통과하지 못하면 다음 실행에서 재시도 |
| 7 | 본문 조사 후 제외 | 모델이 본문을 읽고 등재 대상이 아니라고 판단 |
| 8 | 공식 자료 확인 실패 | 초안이 가리킨 공식 데이터 카드나 저장소를 읽어 오지 못함. 1일 뒤, 7일 뒤에 재시도하고 이후에는 30일 간격으로 재시도 |
| 9 | Claude 검증 대기 | 초안과 공식 자료를 저장하고 근거 검증 대기. 검증을 마치지 못하면 다음 실행에서 이어서 진행 |
| 10 | 근거 부족 보류 | 모델이 근거가 부족하다고 판단했거나 근거 검증을 통과하지 못해 반영 보류 |
| 11 | 표에 반영 | 근거 검증을 통과해 표에 자동 반영 |

## 바로 가기

**페이지**

- [한국어 랜딩 페이지](https://lablup.github.io/llm-benchmark-inventory/)
- [벤치마크 업데이트 내역](https://lablup.github.io/llm-benchmark-inventory/papers.html)
- [한국어 텍스트 벤치마크](https://lablup.github.io/llm-benchmark-inventory/korean.html)
- [한국어 이미지 벤치마크](https://lablup.github.io/llm-benchmark-inventory/korean.html?modality=vision)
- [영어 텍스트 벤치마크](https://lablup.github.io/llm-benchmark-inventory/english.html)
- [영어 이미지 벤치마크](https://lablup.github.io/llm-benchmark-inventory/english.html?modality=vision)
- [서빙·자원 인벤토리](https://lablup.github.io/llm-benchmark-inventory/serving.html)

**데이터(CSV)**

- [한국어 벤치마크 CSV](./korean_benchmark_inventory.csv)
- [영어 벤치마크 CSV](./english_benchmark_inventory.csv)
- [서빙·자원 CSV](./serving_inventory.csv)
- [벤치마크별 추천 모델 CSV](./benchmark_top_models.csv)
- [서빙 보드별 대표 측정값 CSV](./serving_reference_values.csv)

**조사 기록과 방법**

- [미반영 논문 조사 기록](research/archive/)
- [자동 수집과 GitHub 검토 방법](./docs/arxiv-updates.md)
- [한국어 이미지 벤치마크 조사와 등재 판단](./docs/korean-vision-benchmarks.md)
- [벤치마크별 추천 모델 조사 기록](./docs/recommended-models.md)
- [서빙 보드별 대표 측정값 조사 기록](./docs/serving-reference-values.md)

"""

README_TAIL = """## 데이터 열

| 열 | 설명 |
|---|---|
| `대표 예시·설명` | 과제 예시와 그 번역·요약 |
| `예시 표기` | 한국어 예시·요약, 한국어 번역·요약, 영문 예시(한국어 주석), 과제 설명 가운데 하나 |
| `라이선스` | 데이터 카드 또는 원 출처에 표시된 라이선스와 조사 메모 |
| `상업적 이용` | 라이선스를 기준으로 상업적 이용 가능, 비상업적 이용 가능, 조건 확인 필요, 라이선스 표기 없음, 확인 불가 가운데 하나. `라이선스 표기 없음`은 이용 전에 저자 확인이 필요함 |
| `수정·파생` | 번역, 변형 및 파생 데이터 제작 가능 여부 |
| `재배포` | 원본 또는 변형본 재배포 가능 여부 |
| `이용 시 유의사항` | 게이트 접근, 원저작권, 실행 환경 및 평가상 주의점 |

## 기여 시 확인 사항

1. 데이터 카드와 공식 저장소의 라이선스를 먼저 확인하기
2. 데이터 라이선스와 코드·평가 하니스 라이선스를 구분하기
3. 번역본·미러·수집물이 원본 라이선스를 그대로 물려받는다고 가정하지 않기
4. 어디에도 라이선스가 없으면 `라이선스` 열에 `미표기(확인한 곳)`를, 확인하지 못했으면 `확인 불가`를 적기. `미확인`·`unknown`은 쓰지 않기. `상업적 이용`·`수정·파생`·`재배포` 열은 `build_benchmark_inventory.py`가 채움
"""


def render_readme(normalized: dict[str, list[dict]]) -> str:
    parts = [README_HEAD.format(checked_on=LICENSE_CHECKED_ON)]
    for name, title in FILES.items():
        rows = normalized[name]
        counts = summary_counts(rows)
        parts.append(f"## {title}\n\n")
        parts.append(
            f"총 {len(rows)}개. `수정·파생`과 `재배포`를 따로 적지 않은 행은 두 조건이 `상업적 이용`과 같은 값\n\n"
        )
        grouped: dict[str, list[dict]] = {}
        for row in rows:
            grouped.setdefault(category_for(text_of(row["평가 축"])), []).append(row)
        for category, category_rows in grouped.items():
            parts.append(f"### {category}\n\n")
            parts.append("| 벤치마크 | 평가 축 | 설명 | 대표 예시 | 상업적 이용 | 라이선스·이용 조건 | lm-eval |\n")
            parts.append("|---|---|---|---|---|---|---|\n")
            for row in category_rows:
                link_name = f"[{markdown_escape(row['이름'])}]({public_url(row['링크'])})"
                same_terms = row["상업적 이용"] == row["수정·파생"] == row["재배포"]
                license_info = "<br>".join(part for part in [
                    markdown_escape(row["라이선스"]),
                    "" if same_terms else f"수정·파생: {markdown_escape(row['수정·파생'])}",
                    "" if same_terms else f"재배포: {markdown_escape(row['재배포'])}",
                ] if part)
                example_info = "<br>".join(part for part in [
                    f"**{markdown_escape(row['대표 과제'])}**" if text_of(row["대표 과제"]) else "",
                    markdown_escape(row["대표 예시·설명"]),
                ] if part)
                parts.append(
                    f"| {link_name} | {markdown_escape(row['평가 축'])} | {markdown_escape(row['정의'])} | {example_info} "
                    f"| **{markdown_escape(row['상업적 이용'])}** | {license_info} | {markdown_escape(row['lm-eval 지원'])} |\n"
                )
            parts.append("\n")
    parts.append(README_TAIL)
    return "".join(parts)


def main() -> None:
    normalized = {name: read_and_normalize(name) for name in FILES}
    for name, rows in normalized.items():
        write_csv(name, rows)
    (ROOT / "README.md").write_text(render_readme(normalized), encoding="utf-8")
    print("Normalized", ", ".join(FILES), "and regenerated README.md.")


if __name__ == "__main__":
    main()
