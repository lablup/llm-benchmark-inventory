const VISION_GROUPS = new Map([
  ["ko:kmmmu", "일반"],
  ["ko:haerae-vision", "일반"],
  ["ko:koffvqa", "일반"],
  ["ko:kreta", "일반"],
  ["ko:k-dtcbench", "일반"],
  ["ko:k-mmbench", "일반"],
  ["ko:ksafe-mm", "위험 탐지"],
  ["ko:kormedmcqa-v", "의료"],
  ["en:hle", "이미지"],
  ["en:arc-agi-2", "이미지"],
  ["en:gaia", "이미지"],
  ["en:osworld", "이미지"],
]);
const VISION_GROUP_ORDER = ["일반", "위험 탐지", "의료", "이미지"];

const KEYWORD_PRESETS = [
  {
    id: "agent",
    label: "에이전트",
    enLabel: "Agents",
    terms: ["에이전트", "agent", "에이전틱", "agentic", "도구 사용", "함수 호출", "tool use", "function calling", "mcp", "컴퓨터 사용"],
  },
  {
    id: "redteam",
    label: "레드팀·보안",
    enLabel: "Red team & security",
    terms: [
      "레드팀", "레드티밍", "red team", "red-team", "redteam",
      "보안", "security", "사이버보안", "cybersecurity",
      "인젝션", "injection", "프롬프트 인젝션",
      "적대", "adversarial", "탈옥", "jailbreak",
      "취약점", "vulnerability", "ctf", "기만", "deception",
    ],
  },
  {
    id: "safety",
    label: "안전·유해성",
    enLabel: "Safety & harm",
    terms: ["안전", "safety", "유해", "harm", "편향", "bias", "혐오", "hate", "거부", "refusal", "정렬", "alignment", "사기"],
  },
  {
    id: "hallucination",
    label: "환각·사실성",
    enLabel: "Factuality",
    terms: ["환각", "hallucination", "사실성", "factuality", "truthful", "근거 검증", "오개념"],
  },
  {
    id: "coding",
    label: "코딩",
    enLabel: "Coding",
    terms: ["코딩", "coding", "code", "소프트웨어", "software", "swe", "프로그래밍", "programming", "펌웨어", "커널"],
  },
  {
    id: "reasoning",
    label: "추론·수학",
    enLabel: "Reasoning & math",
    terms: ["추론", "reasoning", "수학", "math", "mathematics", "올림피아드", "논리", "logic"],
  },
  {
    id: "rag",
    label: "RAG·장문",
    enLabel: "RAG & long context",
    terms: ["rag", "검색", "retrieval", "장문", "long context", "다문서"],
  },
  {
    id: "vision",
    label: "이미지·멀티모달",
    enLabel: "Vision",
    modality: "vision",
    terms: ["이미지", "시각", "비전", "vision", "멀티모달", "multimodal", "ocr", "도표", "화면", "gui"],
  },
  {
    id: "domain",
    label: "전문 도메인",
    enLabel: "Domain",
    terms: ["의료", "임상", "medical", "clinical", "법률", "legal", "금융", "재무", "financial", "생물", "bio", "과학", "science"],
  },
];

const SYNONYM_GROUPS = [
  ["에이전트", "에이전틱", "agent", "agents", "agentic", "도구사용", "도구 사용", "tooluse", "tool use", "함수호출", "함수 호출", "function calling", "mcp"],
  ["레드팀", "레드티밍", "redteam", "red team", "red-team", "redteaming", "적대", "적대적", "adversarial", "프롬프트인젝션", "프롬프트 인젝션", "인젝션", "injection", "탈옥", "jailbreak", "보안", "security", "사이버보안", "cybersecurity", "취약점", "vulnerability", "ctf", "기만", "deception"],
  ["안전", "안전성", "safety", "유해", "유해성", "harm", "toxic", "편향", "bias", "혐오", "hate", "거부", "refusal", "정렬", "alignment"],
  ["환각", "hallucination", "사실성", "factuality", "truthful", "근거검증", "근거 검증"],
  ["코딩", "coding", "code", "코드", "프로그래밍", "programming", "소프트웨어", "software", "swe"],
  ["수학", "math", "mathematics", "올림피아드", "olympiad"],
  ["추론", "reasoning", "논리", "logic"],
  ["rag", "검색", "retrieval", "장문", "longcontext", "long context", "다문서"],
  ["이미지", "시각", "비전", "vision", "image", "멀티모달", "multimodal", "vlm", "ocr", "화면", "gui"],
  ["의료", "임상", "의학", "medical", "clinical"],
  ["법률", "legal", "law"],
  ["금융", "재무", "핀테크", "finance", "financial", "은행"],
  ["지시이행", "지시 이행", "instruction", "instruction following"],
];

const COMMERCIAL_SORT_ORDER = {
  "상업적 이용 가능": 0,
  "가능": 0,
  "조건 확인 필요": 1,
  "비상업적 이용 가능": 2,
  "라이선스 표기 없음": 3,
  "불가": 3,
  "저작권 전부 보유": 3,
  "확인 불가": 4,
};

const VALID_SORTS = new Set(["category", "relevance", "name-asc", "name-desc", "commercial", "lmeval"]);

const ENGLISH_CATEGORIES = {
  "이해·언어": "Knowledge and language",
  "추론·수학": "Reasoning and mathematics",
  "지시이행": "Instruction following",
  "코딩": "Coding",
  "에이전트·도구 사용": "Agents and tool use",
  "안전·사실성": "Safety and factuality",
  "검색·RAG·장문": "Retrieval and long context",
  "생성·평가": "Generation and evaluation",
  "전문 도메인": "Specialized domains",
  "기타": "Other evaluations",
  "이미지": "Vision benchmarks",
};

const ENGLISH_LICENSES = {
  "MIT 태그(README 재배포 제한 문구와 충돌. 이용 전 확인)": "MIT tag; repository terms conflict and require review",
  "미표기": "Not specified",
  "미표기(데이터 카드·저장소 확인)": "Not specified on the dataset card or in the repository",
  "미표기(논문·공식 저장소 확인)": "Not specified in the paper or the official repository",
  "확인 불가": "Not verified",
  "미표기(원본 MATH=MIT)": "Not specified; the original MATH dataset uses MIT",
  "미표기(HF 미러에 라이선스 필드 부재)": "Not specified in the Hugging Face mirror",
  "비공개 홀드아웃": "Private holdout",
  "공식 사이트 확인 필요(공개 저장소 미확인)": "Review the official site; no public repository was found",
  "카드 'cc' 표기(모호. 확인 필요)": "Dataset card says 'cc'; clarification is required",
  "미표기(수집물. 원 저장소 라이선스 상속)": "Not specified; source repository licenses may apply",
  "미표기(데이터 카드 확인. HF 게이트 접근)": "Not specified; Hugging Face access approval is required",
  "CC-BY-4.0(미러 카드)": "CC-BY-4.0, as stated on the mirror card",
  "CC-BY-4.0(저장소 LICENSE 파일)": "CC-BY-4.0, from the repository LICENSE file",
  "Apache-2.0(FastChat 저장소)": "Apache-2.0 for the FastChat repository",
};

const SOURCE_LABELS = {
  ko: { official_leaderboard: "공식 리더보드", paper: "논문", dataset_card: "데이터 카드", third_party: "제3자 리더보드" },
  en: { official_leaderboard: "official leaderboard", paper: "paper", dataset_card: "dataset card", third_party: "third-party leaderboard" },
};

function normalizeText(value) {
  return String(value ?? "").toLocaleLowerCase("ko").trim();
}

function normalizeCompact(value) {
  return normalizeText(value).replace(/[\s\-·_/()]+/g, "");
}

function tokenizeQuery(query) {
  return normalizeText(query)
    .split(/[\s,]+/)
    .map((token) => token.trim())
    .filter(Boolean);
}

const NORMALIZED_SYNONYM_GROUPS = SYNONYM_GROUPS.map((group) =>
  group.map((term) => ({ text: normalizeText(term), compact: normalizeCompact(term) }))
);

function expandToken(token) {
  const text = normalizeText(token);
  const compact = normalizeCompact(token);
  const synonyms = [];
  for (const group of NORMALIZED_SYNONYM_GROUPS) {
    const matched = group.some((entry) => entry.text === text || entry.compact === compact);
    if (!matched) continue;
    for (const entry of group) {
      if (entry.text !== text && entry.compact !== compact) {
        synonyms.push(entry);
      }
    }
  }
  return { text, compact, synonyms };
}

function isKnownSynonymPhrase(query) {
  const text = normalizeText(query);
  const compact = normalizeCompact(query);
  if (!compact) return false;
  return NORMALIZED_SYNONYM_GROUPS.some((group) =>
    group.some((entry) => entry.text === text || entry.compact === compact)
  );
}

const MULTIWORD_PHRASES = NORMALIZED_SYNONYM_GROUPS
  .flat()
  .filter((entry) => entry.text.includes(" "))
  .sort((left, right) => right.text.length - left.text.length);

function extractQueryTokens(query) {
  const normalized = normalizeText(query);
  if (!normalized) return [];
  if (isKnownSynonymPhrase(normalized)) return [normalized];
  let remaining = normalized;
  const tokens = [];
  for (const phrase of MULTIWORD_PHRASES) {
    if (remaining.includes(phrase.text)) {
      tokens.push(phrase.text);
      remaining = remaining.split(phrase.text).join(" ");
    }
  }
  for (const token of tokenizeQuery(remaining)) {
    tokens.push(token);
  }
  return tokens;
}

function isVisionRow(row) {
  return row["입력 유형"] ? row["입력 유형"] === "vision" : VISION_GROUPS.has(`${row["트랙"]}:${row.id}`);
}

function isLmEvalSupported(value) {
  const text = String(value ?? "").trim();
  return !text.startsWith("없음") && !text.startsWith("미표기") && !text.startsWith("확인 불가") && text !== "";
}

function rowCategory(row, modalityMode) {
  if (modalityMode === "vision") {
    return VISION_GROUPS.get(`${row["트랙"]}:${row.id}`) || row["분류"] || "이미지";
  }
  return row["분류"] || "기타";
}

function buildSearchFields(row, englishCopyMap) {
  const copy = englishCopyMap?.[row.id];
  const recommendedModels = (row["추천 모델"]
    ? [...(row["추천 모델"].all || []), ...(row["추천 모델"].open_weight || [])]
    : []).map((entry) => entry.model);
  const visionLabel = isVisionRow(row) ? "이미지 vision 멀티모달" : "텍스트 text";
  const trackLabel = row["트랙"] === "ko" ? "한국어 korean" : "영어 english";
  const fields = [
    { weight: 100, exactPrefix: 40, raw: row["이름"] },
    { weight: 65, exactPrefix: 15, raw: [row["평가 축"], copy?.axis].filter(Boolean).join(" ") },
    { weight: 50, exactPrefix: 10, raw: row["분류"] },
    { weight: 35, exactPrefix: 0, raw: [row["대표 과제"], copy?.task].filter(Boolean).join(" ") },
    { weight: 25, exactPrefix: 0, raw: [row["정의"], copy?.definition].filter(Boolean).join(" ") },
    { weight: 15, exactPrefix: 0, raw: [row["대표 예시·설명"], copy?.example].filter(Boolean).join(" ") },
    { weight: 10, exactPrefix: 0, raw: [row["라이선스"], row["언어"], visionLabel, trackLabel, ...recommendedModels].filter(Boolean).join(" ") },
  ];
  return fields.map((field) => ({
    weight: field.weight,
    exactPrefix: field.exactPrefix,
    text: normalizeText(field.raw),
    compact: normalizeCompact(field.raw),
  }));
}

function scoreTermOnFields(fields, termText, termCompact, multiplier) {
  let best = 0;
  for (const field of fields) {
    if (!field.text) continue;
    if (field.text.includes(termText)) {
      let score = field.weight * multiplier;
      if (field.exactPrefix && (field.text === termText || field.text.startsWith(termText))) {
        score += field.exactPrefix * multiplier;
      }
      if (score > best) best = score;
    } else if (termCompact.length >= 2 && field.compact.includes(termCompact)) {
      const score = field.weight * 0.9 * multiplier;
      if (score > best) best = score;
    }
  }
  return best;
}

function scoreTokenOnFields(fields, expandedToken) {
  const direct = scoreTermOnFields(fields, expandedToken.text, expandedToken.compact, 1);
  if (direct > 0) return 200 + direct;
  let bestSynonym = 0;
  for (const syn of expandedToken.synonyms) {
    const score = scoreTermOnFields(fields, syn.text, syn.compact, 0.5);
    if (score > bestSynonym) bestSynonym = score;
  }
  return bestSynonym;
}

function scoreQuery(fields, query) {
  const tokens = extractQueryTokens(query);
  if (!tokens.length) return { matched: true, score: 0 };
  let total = 0;
  for (const token of tokens) {
    const tokenScore = scoreTokenOnFields(fields, expandToken(token));
    if (tokenScore <= 0) return { matched: false, score: 0 };
    total += tokenScore;
  }
  return { matched: true, score: total };
}

function scorePreset(row, fields, preset) {
  if (!preset) return { matched: true, score: 0 };
  let best = 0;
  if (preset.modality === "vision" && isVisionRow(row)) {
    best = 90;
  }
  for (const term of preset.terms) {
    const score = scoreTermOnFields(fields, normalizeText(term), normalizeCompact(term), 1);
    if (score > best) best = score;
  }
  return { matched: best > 0, score: best };
}

function filterAndScoreRows(rows, options) {
  const {
    language = "all",
    modality = "all",
    query = "",
    keyword = "",
    category = "",
    commercial = "",
    lmeval = "",
    englishCopyMap = null,
  } = options;
  const preset = KEYWORD_PRESETS.find((item) => item.id === keyword) || null;
  const results = [];

  for (let index = 0; index < rows.length; index += 1) {
    const row = rows[index];
    if (language !== "all" && row["트랙"] !== language) continue;
    const vision = isVisionRow(row);
    if (modality === "vision" && !vision) continue;
    if (modality === "text" && vision) continue;
    if (category && rowCategory(row, modality) !== category) continue;
    if (commercial && row["상업적 이용"] !== commercial) continue;
    const supported = isLmEvalSupported(row["lm-eval 지원"]);
    if (lmeval && (lmeval === "supported" ? !supported : supported)) continue;

    const fields = row._searchFields || buildSearchFields(row, englishCopyMap);
    const queryResult = scoreQuery(fields, query);
    if (!queryResult.matched) continue;
    const presetResult = scorePreset(row, fields, preset);
    if (!presetResult.matched) continue;

    results.push({
      row,
      index,
      score: queryResult.score + presetResult.score,
    });
  }

  return results;
}

function sortScoredRows(scoredRows, sortMode) {
  const copy = [...scoredRows];
  const compareName = (left, right) => String(left.row["이름"] ?? "").localeCompare(String(right.row["이름"] ?? ""), "ko", { sensitivity: "base" });

  if (sortMode === "relevance") {
    copy.sort((left, right) => (right.score - left.score) || compareName(left, right));
  } else if (sortMode === "name-asc") {
    copy.sort((left, right) => compareName(left, right));
  } else if (sortMode === "name-desc") {
    copy.sort((left, right) => compareName(right, left));
  } else if (sortMode === "commercial") {
    copy.sort((left, right) => {
      const leftRank = COMMERCIAL_SORT_ORDER[left.row["상업적 이용"]] ?? 5;
      const rightRank = COMMERCIAL_SORT_ORDER[right.row["상업적 이용"]] ?? 5;
      return (leftRank - rightRank) || (right.score - left.score) || compareName(left, right);
    });
  } else if (sortMode === "lmeval") {
    copy.sort((left, right) => {
      const leftSupported = isLmEvalSupported(left.row["lm-eval 지원"]) ? 0 : 1;
      const rightSupported = isLmEvalSupported(right.row["lm-eval 지원"]) ? 0 : 1;
      return (leftSupported - rightSupported) || (right.score - left.score) || compareName(left, right);
    });
  } else {
    copy.sort((left, right) => (right.score - left.score) || (left.index - right.index));
  }
  return copy;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    KEYWORD_PRESETS,
    SYNONYM_GROUPS,
    buildSearchFields,
    filterAndScoreRows,
    sortScoredRows,
    isVisionRow,
    isLmEvalSupported,
    rowCategory,
  };
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  const params = new URLSearchParams(window.location.search);
  const defaultLanguage = document.body.dataset.language || "all";
  const scopeParam = params.get("scope");
  const langParam = params.get("lang");
  const modalityParam = params.get("modality");
  const initialQuery = (params.get("q") ?? "").trim();
  const initialKeyword = KEYWORD_PRESETS.some((item) => item.id === params.get("keyword")) ? params.get("keyword") : "";
  const initialCategory = (params.get("category") ?? "").trim();
  const initialCommercial = (params.get("commercial") ?? "").trim();
  const initialLmeval = ["supported", "unsupported"].includes(params.get("lmeval")) ? params.get("lmeval") : "";
  const requestedSort = params.get("sort");
  const initialSort = VALID_SORTS.has(requestedSort)
    ? requestedSort
    : ((initialQuery || initialKeyword) ? "relevance" : "category");

  const state = {
    rows: [],
    language: scopeParam === "all"
      ? "all"
      : (["all", "ko", "en"].includes(langParam) ? langParam : defaultLanguage),
    uiLanguage: document.body.dataset.uiLanguage || document.documentElement.lang || "ko",
    modality: scopeParam === "all"
      ? "all"
      : (["all", "text", "vision"].includes(modalityParam) ? modalityParam : "text"),
    query: initialQuery,
    keyword: initialKeyword,
    category: initialCategory,
    commercial: initialCommercial,
    lmeval: initialLmeval,
    sort: initialSort,
  };

  document.body.dataset.modality = state.modality;

  const elements = {
    grid: document.querySelector("#benchmark-grid"),
    count: document.querySelector("#result-count"),
    empty: document.querySelector("#empty-state"),
    search: document.querySelector("#search-input"),
    category: document.querySelector("#category-filter"),
    sort: document.querySelector("#sort-select"),
    commercial: document.querySelector("#commercial-filter"),
    lmeval: document.querySelector("#lmeval-filter"),
    keywords: document.querySelector("#keyword-bar"),
    scopeHint: document.querySelector("#scope-hint"),
    reset: document.querySelector("#reset-filters"),
  };

  if (elements.search) elements.search.value = state.query;
  if (elements.commercial) elements.commercial.value = state.commercial;
  if (elements.lmeval) elements.lmeval.value = state.lmeval;
  if (elements.sort) elements.sort.value = state.sort;

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;

    for (let index = 0; index < text.length; index += 1) {
      const character = text[index];
      const next = text[index + 1];

      if (character === '"' && quoted && next === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = !quoted;
      } else if (character === "," && !quoted) {
        row.push(field);
        field = "";
      } else if ((character === "\n" || character === "\r") && !quoted) {
        if (character === "\r" && next === "\n") index += 1;
        row.push(field);
        if (row.some((value) => value.length)) rows.push(row);
        row = [];
        field = "";
      } else {
        field += character;
      }
    }

    if (field.length || row.length) {
      row.push(field);
      rows.push(row);
    }

    const headers = rows.shift().map((header) => header.replace(/^\uFEFF/, ""));
    return rows.map((values) => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""])));
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    })[character]);
  }

  function statusClass(status) {
    if (status === "상업적 이용 가능" || status === "가능") return "good";
    if (["비상업적 이용 가능", "라이선스 표기 없음", "불가", "저작권 전부 보유"].includes(status)) return "bad";
    return "caution";
  }

  function localizeEnglishRow(row) {
    if (state.uiLanguage !== "en") return row;
    const copy = window.ENGLISH_INVENTORY_COPY?.[row.id];
    if (!copy) return row;
    return {
      ...row,
      "평가 축": copy.axis,
      "정의": copy.definition,
      "대표 과제": copy.task,
      "대표 예시·설명": copy.example,
    };
  }

  function commercialLabel(status) {
    if (state.uiLanguage !== "en") return status;
    return ({
      "상업적 이용 가능": "Commercial use allowed",
      "가능": "Allowed",
      "비상업적 이용 가능": "Non-commercial use only",
      "불가": "Not allowed",
      "조건 확인 필요": "Review required",
      "라이선스 표기 없음": "No license stated",
      "저작권 전부 보유": "All rights reserved (no license stated)",
      "확인 불가": "Not verified",
    })[status] || status;
  }

  function licenseLabel(license) {
    if (state.uiLanguage !== "en") return license;
    return ENGLISH_LICENSES[license] || license;
  }

  function lmEvalLabel(value) {
    if (state.uiLanguage !== "en") return isLmEvalSupported(value) ? value : "미지원";
    if (!isLmEvalSupported(value)) return "Not supported";
    return value.replace(/^내장/, "Built in").replace("500 부분집합은 별도", "the 500-question subset is separate");
  }

  function sourceLabel(type, english) {
    return (english ? SOURCE_LABELS.en : SOURCE_LABELS.ko)[type] || type || "";
  }

  function buildUrlFor(nextLanguage, nextModality) {
    const page = nextLanguage === "en" ? "./english.html" : "./korean.html";
    const nextParams = new URLSearchParams();
    if (nextLanguage === "all" && nextModality === "all") {
      nextParams.set("scope", "all");
    } else {
      if (nextLanguage === "all") nextParams.set("lang", "all");
      if (nextModality !== "text") nextParams.set("modality", nextModality);
    }
    if (state.query) nextParams.set("q", state.query);
    if (state.keyword) nextParams.set("keyword", state.keyword);
    if (state.category) nextParams.set("category", state.category);
    if (state.commercial) nextParams.set("commercial", state.commercial);
    if (state.lmeval) nextParams.set("lmeval", state.lmeval);
    if (state.sort && state.sort !== "category") nextParams.set("sort", state.sort);
    const queryString = nextParams.toString();
    return queryString ? `${page}?${queryString}#inventory` : page;
  }

  function syncUrl() {
    if (!window.history?.replaceState) return;
    const nextParams = new URLSearchParams();
    if (state.language === "all" && state.modality === "all") {
      nextParams.set("scope", "all");
    } else {
      if (state.language !== defaultLanguage) nextParams.set("lang", state.language);
      if (state.modality !== "text") nextParams.set("modality", state.modality);
    }
    if (state.query) nextParams.set("q", state.query);
    if (state.keyword) nextParams.set("keyword", state.keyword);
    if (state.category) nextParams.set("category", state.category);
    if (state.commercial) nextParams.set("commercial", state.commercial);
    if (state.lmeval) nextParams.set("lmeval", state.lmeval);
    if (state.sort && state.sort !== "category") nextParams.set("sort", state.sort);
    const queryString = nextParams.toString();
    const hash = window.location.hash || "";
    const nextUrl = `${window.location.pathname}${queryString ? `?${queryString}` : ""}${hash}`;
    window.history.replaceState(null, "", nextUrl);
  }

  function updatePageNavigation() {
    const switcher = document.querySelector(".track-switcher");
    if (!switcher) return;
    const koreanUI = state.uiLanguage !== "en";
    const servingHref = state.query ? `./serving.html?q=${encodeURIComponent(state.query)}#inventory` : "./serving.html";
    switcher.classList.add("track-switcher--tiered");
    if (koreanUI) {
      switcher.innerHTML = `
        <div class="switch-group" aria-label="평가 대상">
          <a data-modality="all" ${state.modality === "all" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor(state.language, "all"))}">전체 형식</a>
          <a data-modality="text" ${state.modality === "text" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor(state.language, "text"))}">텍스트</a>
          <a data-modality="vision" ${state.modality === "vision" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor(state.language, "vision"))}">이미지</a>
          <a href="${escapeHTML(servingHref)}">서빙</a>
        </div>
        <div class="switch-group" aria-label="평가 언어">
          <a data-language="all" ${state.language === "all" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor("all", state.modality))}">전체 언어</a>
          <a data-language="ko" ${state.language === "ko" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor("ko", state.modality))}">한국어</a>
          <a data-language="en" ${state.language === "en" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor("en", state.modality))}">영어</a>
        </div>
      `;
    } else {
      switcher.innerHTML = `
        <div class="switch-group" aria-label="Evaluation input">
          <a data-modality="all" ${state.modality === "all" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor(state.language, "all"))}">All inputs</a>
          <a data-modality="text" ${state.modality === "text" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor(state.language, "text"))}">Text</a>
          <a data-modality="vision" ${state.modality === "vision" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor(state.language, "vision"))}">Vision</a>
          <a href="${escapeHTML(servingHref)}">Serving</a>
        </div>
        <div class="switch-group" aria-label="Language">
          <a data-language="all" ${state.language === "all" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor("all", state.modality))}">All languages</a>
          <a data-language="ko" ${state.language === "ko" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor("ko", state.modality))}">Korean</a>
          <a data-language="en" ${state.language === "en" ? 'aria-current="page"' : ""} href="${escapeHTML(buildUrlFor("en", state.modality))}">English</a>
        </div>
      `;
    }

    switcher.querySelectorAll("a[data-modality], a[data-language]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        if (link.dataset.modality) state.modality = link.dataset.modality;
        if (link.dataset.language) state.language = link.dataset.language;
        document.body.dataset.modality = state.modality;
        updatePageNavigation();
        updatePageContext();
        updateStats();
        populateCategoryFilter();
        syncUrl();
        render();
      });
    });
  }

  function scopeDescription() {
    const langText = state.language === "all" ? "한국어·영어" : (state.language === "ko" ? "한국어" : "영어");
    const modText = state.modality === "all" ? "텍스트·이미지" : (state.modality === "vision" ? "이미지" : "텍스트");
    return `${langText} · ${modText}`;
  }

  function updatePageContext() {
    const koreanUI = state.uiLanguage !== "en";
    const heroTitle = document.querySelector(".hero-content h1");
    const heroCopy = document.querySelector(".hero-copy");
    const summaryTitle = document.querySelector("#summary-title");
    const inventoryTitle = document.querySelector("#inventory-title");
    const firstStat = document.querySelector(".stats dd");
    const notes = document.querySelector(".reading-notes");

    if (!koreanUI) return;

    if (state.language === "all" && state.modality === "all") {
      document.title = "전체 벤치마크 검색 · LLM 벤치마크 인벤토리";
      if (inventoryTitle) inventoryTitle.textContent = "전체 벤치마크 (한국어 · 영어)";
      if (firstStat) firstStat.textContent = "전체 항목";
      return;
    }

    const languageName = state.language === "all" ? "전체" : (state.language === "ko" ? "한국어" : "영어");
    if (state.modality === "vision") {
      document.title = `${languageName} 이미지 벤치마크 · LLM 벤치마크 인벤토리`;
      if (heroTitle && state.language !== "all") heroTitle.innerHTML = `${languageName} 이미지<br><span>벤치마크</span>`;
      if (heroCopy && state.language !== "all") {
        heroCopy.textContent = `이미지, 문서와 화면을 입력으로 사용하는 ${languageName} 평가 자료를 확인합니다.`;
      }
      if (summaryTitle && state.language !== "all") summaryTitle.textContent = `${languageName} 이미지 평가`;
      if (inventoryTitle) inventoryTitle.textContent = `${languageName} 이미지 벤치마크`;
      if (firstStat) firstStat.textContent = "이미지 항목";
      if (notes && state.language === "ko") {
        notes.innerHTML = "<li><strong>일반:</strong> 장면, 문서, 도표와 한국 문화에 관한 이미지 이해를 평가합니다.</li><li><strong>위험 탐지:</strong> 유해 이미지를 판단하고 안전하게 답하는지, 편향되거나 필요 이상으로 거부하지 않는지 확인합니다.</li><li><strong>의료:</strong> 의료 영상을 해석하고 여러 영상을 함께 살펴 한국어 임상 문항에 답하는 능력을 평가합니다.</li>";
      } else if (notes && state.language === "en") {
        notes.innerHTML = "<li><strong>입력 형식:</strong> 이미지, 문서, 표 또는 화면 가운데 평가에 사용하는 입력을 확인합니다.</li><li><strong>실행 환경:</strong> 이미지 해상도와 모델 입력 형식을 결과와 함께 기록해야 합니다.</li><li><strong>이용 조건:</strong> 이미지와 원문 문항의 권리를 데이터셋 라이선스와 별도로 확인해야 합니다.</li>";
      }
      return;
    }

    const modalityLabel = state.modality === "all" ? "" : " ";
    document.title = `${languageName}${modalityLabel}벤치마크 · LLM 벤치마크 인벤토리`;
    if (inventoryTitle) {
      inventoryTitle.textContent = state.modality === "all"
        ? `${languageName} 벤치마크 (텍스트 · 이미지)`
        : `${languageName} 벤치마크`;
    }
    if (firstStat) firstStat.textContent = `${languageName} 항목`;
  }

  function updateStats() {
    const scopeRows = filterAndScoreRows(state.rows, {
      language: state.language,
      modality: state.modality,
    }).map((item) => item.row);
    const totalEl = document.querySelector("#stat-total");
    const commercialEl = document.querySelector("#stat-commercial");
    const lmevalEl = document.querySelector("#stat-lmeval");
    if (totalEl) totalEl.textContent = scopeRows.length;
    if (commercialEl) {
      commercialEl.textContent = scopeRows.filter((row) =>
        row["상업적 이용"] === "상업적 이용 가능" || row["상업적 이용"] === "가능"
      ).length;
    }
    if (lmevalEl) lmevalEl.textContent = scopeRows.filter((row) => isLmEvalSupported(row["lm-eval 지원"])).length;
  }

  function populateCategoryFilter() {
    if (!elements.category) return;
    const scopeRows = filterAndScoreRows(state.rows, {
      language: state.language,
      modality: state.modality,
    }).map((item) => item.row);
    const counts = new Map();
    for (const row of scopeRows) {
      const cat = rowCategory(row, state.modality);
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    const categories = [...counts.entries()];
    if (state.modality === "vision") {
      categories.sort(([left], [right]) => {
        const leftIndex = VISION_GROUP_ORDER.indexOf(left);
        const rightIndex = VISION_GROUP_ORDER.indexOf(right);
        return (leftIndex < 0 ? VISION_GROUP_ORDER.length : leftIndex)
          - (rightIndex < 0 ? VISION_GROUP_ORDER.length : rightIndex);
      });
    } else {
      categories.sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0], "ko"));
    }

    if (state.category && !counts.has(state.category)) {
      state.category = "";
    }

    const english = state.uiLanguage === "en";
    const options = [`<option value="">${english ? "Category · All" : "분류 · 전체"}</option>`];
    for (const [cat, count] of categories) {
      const label = english ? (ENGLISH_CATEGORIES[cat] || cat) : cat;
      options.push(`<option value="${escapeHTML(cat)}">${escapeHTML(label)} (${count})</option>`);
    }
    elements.category.innerHTML = options.join("");
    elements.category.value = state.category;
  }

  function renderKeywordBar() {
    if (!elements.keywords) return;
    const english = state.uiLanguage === "en";
    const buttons = KEYWORD_PRESETS.map((preset) => {
      const scopeCount = filterAndScoreRows(state.rows, {
        language: state.language,
        modality: preset.modality === "vision" && state.modality === "text" ? "all" : state.modality,
        query: state.query,
        keyword: preset.id,
        category: state.category,
        commercial: state.commercial,
        lmeval: state.lmeval,
      }).length;
      const allCount = filterAndScoreRows(state.rows, {
        language: "all",
        modality: "all",
        keyword: preset.id,
      }).length;
      const count = scopeCount || allCount;
      const active = state.keyword === preset.id;
      const label = english ? preset.enLabel : preset.label;
      return `<button type="button" class="keyword-chip${active ? " is-active" : ""}" data-keyword="${escapeHTML(preset.id)}" aria-pressed="${active ? "true" : "false"}">${escapeHTML(label)} <span>${count}</span></button>`;
    });
    elements.keywords.innerHTML = buttons.join("");
    elements.keywords.querySelectorAll("button[data-keyword]").forEach((button) => {
      button.addEventListener("click", () => {
        const nextKeyword = button.dataset.keyword;
        if (state.keyword === nextKeyword) {
          state.keyword = "";
        } else {
          state.keyword = nextKeyword;
          const preset = KEYWORD_PRESETS.find((item) => item.id === nextKeyword);
          const inCurrentScope = filterAndScoreRows(state.rows, {
            language: state.language,
            modality: state.modality,
            query: state.query,
            keyword: state.keyword,
            category: state.category,
            commercial: state.commercial,
            lmeval: state.lmeval,
          }).length;
          if (preset?.modality === "vision" && state.modality === "text") {
            state.modality = "vision";
            document.body.dataset.modality = state.modality;
            updatePageNavigation();
            updatePageContext();
            updateStats();
            populateCategoryFilter();
          } else if (inCurrentScope === 0 && (state.language !== "all" || state.modality !== "all")) {
            state.language = "all";
            state.modality = "all";
            document.body.dataset.modality = state.modality;
            updatePageNavigation();
            updatePageContext();
            updateStats();
            populateCategoryFilter();
          }
          if (state.sort === "category") {
            state.sort = "relevance";
            if (elements.sort) elements.sort.value = state.sort;
          }
        }
        syncUrl();
        render();
      });
    });
  }

  function renderExample(row) {
    const example = (row["대표 예시·설명"] ?? "").trim();
    if (!example) return "";
    const task = (row["대표 과제"] ?? "").trim();
    return `
      <div class="example">
        <p class="example-title">${state.uiLanguage === "en" ? "Example" : "대표 예시"}${task ? ` · ${escapeHTML(task)}` : ""}</p>
        <p class="example-body">${escapeHTML(example)}</p>
      </div>
    `;
  }

  function formatScore(value) {
    if (typeof value !== "number") return escapeHTML(String(value ?? ""));
    return Number.isInteger(value) ? String(value) : String(Math.round(value * 100) / 100);
  }

  function renderRecommendedList(title, entries) {
    if (!entries || !entries.length) return "";
    const items = entries.map((entry) => {
      const name = entry.model_url
        ? `<a href="${escapeHTML(entry.model_url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(entry.model)} <span aria-hidden="true">↗</span></a>`
        : escapeHTML(entry.model);
      return `<li><span class="rec-rank">${entry.rank}</span><span class="rec-model">${name}</span><span class="rec-score">${formatScore(entry.score)}</span></li>`;
    }).join("");
    return `<div class="rec-panel"><p class="rec-panel-title">${escapeHTML(title)}</p><ol>${items}</ol></div>`;
  }

  function renderSourceLine(label, source, english) {
    if (!source || !source.source_url) return "";
    const title = source.source_title || sourceLabel(source.source_type, english);
    const setting = [source.metric, source.setting].filter(Boolean).join(" · ");
    return `
      <p class="rec-source">
        <span class="rec-source-label">${escapeHTML(label)}</span>
        <span class="rec-source-type">${escapeHTML(sourceLabel(source.source_type, english))}</span>
        <a class="rec-source-link" href="${escapeHTML(source.source_url)}" target="_blank" rel="noopener noreferrer" title="${escapeHTML(title)}">${escapeHTML(title)} <span aria-hidden="true">↗</span></a>
        ${source.source_date ? `<span class="rec-source-date">${english ? "as of" : "기준"} ${escapeHTML(source.source_date)}</span>` : ""}
      </p>
      ${setting ? `<p class="rec-setting">${escapeHTML(setting)}</p>` : ""}
    `;
  }

  function renderRecommended(row) {
    const rec = row["추천 모델"];
    if (!rec || (!rec.all?.length && !rec.open_weight?.length)) return "";
    const english = state.uiLanguage === "en";
    const checked = rec.accessed ? `<span class="rec-checked">${english ? "checked" : "확인"} ${escapeHTML(rec.accessed)}</span>` : "";
    return `
      <div class="recommended">
        <div class="rec-head">
          <p class="rec-title">${english ? "Top models" : "추천 모델"}</p>
          <p class="rec-meta">${checked}</p>
        </div>
        <div class="rec-columns">
          ${renderRecommendedList(english ? "All models" : "전체", rec.all)}
          ${renderRecommendedList(english ? "Open-weight" : "공개 가중치", rec.open_weight)}
        </div>
        <details class="rec-details">
          <summary>${english ? "Source, metric and setting" : "출처·지표·설정"}</summary>
          ${renderSourceLine(rec.open_weight_source ? (english ? "All models" : "전체") : (english ? "Source" : "출처"), rec, english)}
          ${renderSourceLine(english ? "Open-weight" : "공개 가중치", rec.open_weight_source, english)}
          ${rec.open_weight_source ? `<p class="rec-setting">${english ? "The two lists use different sources and are not comparable." : "두 목록은 출처가 달라 점수를 서로 비교할 수 없습니다."}</p>` : ""}
        </details>
      </div>
    `;
  }

  function renderRow(row, showCategoryBadge) {
    const english = state.uiLanguage === "en";
    const language = english ? (row["트랙"] === "ko" ? "KOREAN" : "ENGLISH") : (row["트랙"] === "ko" ? "한국어" : "영어");
    const modalityTag = isVisionRow(row) ? (english ? "VISION" : "이미지") : (english ? "TEXT" : "텍스트");
    const metaParts = [language];
    if (state.modality === "all") metaParts.push(modalityTag);
    if (showCategoryBadge) {
      const cat = rowCategory(row, state.modality);
      metaParts.push(english ? (ENGLISH_CATEGORIES[cat] || cat) : cat);
    }
    const lmEval = lmEvalLabel(row["lm-eval 지원"]);
    return `
      <article class="list-row">
        <div class="benchmark-name">
          <span class="language">${escapeHTML(metaParts.join(" · "))}</span>
          <h3><a href="${escapeHTML(row["링크"])}" target="_blank" rel="noopener noreferrer">${escapeHTML(row["이름"])} <span aria-hidden="true">↗</span></a></h3>
          <p>${escapeHTML(row["정의"])}</p>
        </div>
        <p class="list-axis">${escapeHTML(row["평가 축"])}</p>
        <div class="license-cell">
          <span class="status ${statusClass(row["상업적 이용"])}">${escapeHTML(commercialLabel(row["상업적 이용"]))}</span>
          <span>${escapeHTML(licenseLabel(row["라이선스"]))}</span>
        </div>
        <p class="lmeval">${escapeHTML(lmEval)}</p>
        ${renderExample(row)}
        ${renderRecommended(row)}
      </article>
    `;
  }

  function renderGroup(title, rows, showCategoryBadge) {
    const english = state.uiLanguage === "en";
    return `
      <section class="benchmark-group">
        <div class="group-title">
          <h3>${escapeHTML(title)}</h3>
          <span>${rows.length}</span>
        </div>
        <div class="list-head" aria-hidden="true">
          <span>${english ? "Benchmark / description" : "벤치마크 / 설명"}</span>
          <span>${english ? "Evaluation category" : "평가 축"}</span>
          <span>${english ? "Commercial use / license" : "상업 이용 / 라이선스"}</span>
          <span>lm-eval</span>
        </div>
        ${rows.map((row) => renderRow(row, showCategoryBadge)).join("")}
      </section>
    `;
  }

  function renderScopeHint(currentCount) {
    if (!elements.scopeHint) return;
    const isScoped = state.language !== "all" || state.modality !== "all";
    const hasFilter = Boolean(state.query || state.keyword || state.category);
    if (!isScoped || !hasFilter) {
      elements.scopeHint.hidden = true;
      elements.scopeHint.innerHTML = "";
      return;
    }

    const allMatches = filterAndScoreRows(state.rows, {
      language: "all",
      modality: "all",
      query: state.query,
      keyword: state.keyword,
      category: state.category,
      commercial: state.commercial,
      lmeval: state.lmeval,
    }).length;

    if (allMatches <= currentCount) {
      elements.scopeHint.hidden = true;
      elements.scopeHint.innerHTML = "";
      return;
    }

    const extra = allMatches - currentCount;
    elements.scopeHint.hidden = false;
    elements.scopeHint.innerHTML = `
      <span>현재 범위(${escapeHTML(scopeDescription())}) 외 다른 언어·형식에도 <strong>${extra}건</strong>이 더 있습니다.</span>
      <button type="button" class="scope-hint-action">전체 ${allMatches}건 보기</button>
    `;
    elements.scopeHint.querySelector("button").addEventListener("click", expandToAllScope);
  }

  function expandToAllScope() {
    state.language = "all";
    state.modality = "all";
    document.body.dataset.modality = state.modality;
    updatePageNavigation();
    updatePageContext();
    updateStats();
    populateCategoryFilter();
    syncUrl();
    render();
  }

  function flatHeadingLabel() {
    const labels = {
      relevance: state.query || state.keyword ? "키워드 관련도순" : "전체 목록",
      "name-asc": "이름순 (가나다 · A–Z)",
      "name-desc": "이름 역순",
      commercial: "상업적 이용 가능 우선",
      lmeval: "lm-eval 지원 우선",
    };
    return labels[state.sort] || "검색 결과";
  }

  function render() {
    const scored = filterAndScoreRows(state.rows, {
      language: state.language,
      modality: state.modality,
      query: state.query,
      keyword: state.keyword,
      category: state.category,
      commercial: state.commercial,
      lmeval: state.lmeval,
    });
    const ordered = sortScoredRows(scored, state.sort);

    renderKeywordBar();
    renderScopeHint(ordered.length);

    if (!ordered.length) {
      elements.grid.innerHTML = "";
    } else if (state.sort === "category") {
      const groups = ordered.reduce((result, item) => {
        const sourceCategory = rowCategory(item.row, state.modality);
        const category = state.uiLanguage === "en" ? (ENGLISH_CATEGORIES[sourceCategory] || sourceCategory) : sourceCategory;
        if (!result.has(category)) result.set(category, { items: [], maxScore: 0 });
        const entry = result.get(category);
        entry.items.push(item.row);
        if (item.score > entry.maxScore) entry.maxScore = item.score;
        return result;
      }, new Map());

      const hasQuery = Boolean(state.query || state.keyword);
      const sortedGroups = [...groups].sort(([leftName, leftEntry], [rightName, rightEntry]) => {
        if (hasQuery && rightEntry.maxScore !== leftEntry.maxScore) {
          return rightEntry.maxScore - leftEntry.maxScore;
        }
        if (state.modality === "vision") {
          const leftIndex = VISION_GROUP_ORDER.indexOf(leftName);
          const rightIndex = VISION_GROUP_ORDER.indexOf(rightName);
          return (leftIndex < 0 ? VISION_GROUP_ORDER.length : leftIndex)
            - (rightIndex < 0 ? VISION_GROUP_ORDER.length : rightIndex);
        }
        if (hasQuery) return rightEntry.items.length - leftEntry.items.length;
        return 0;
      });
      elements.grid.innerHTML = sortedGroups.map(([category, entry]) => renderGroup(category, entry.items, false)).join("");
    } else {
      elements.grid.innerHTML = renderGroup(flatHeadingLabel(), ordered.map((item) => item.row), true);
    }

    elements.count.textContent = ordered.length.toLocaleString(state.uiLanguage === "en" ? "en-US" : "ko-KR");
    elements.empty.hidden = ordered.length > 0;

    if (!ordered.length && elements.empty) {
      const allMatches = (state.language !== "all" || state.modality !== "all")
        ? filterAndScoreRows(state.rows, {
          language: "all",
          modality: "all",
          query: state.query,
          keyword: state.keyword,
          category: state.category,
          commercial: state.commercial,
          lmeval: state.lmeval,
        }).length
        : 0;
      const message = allMatches > 0
        ? `${scopeDescription()} 범위에서 조건에 맞는 벤치마크가 없습니다. 전체 범위에서는 ${allMatches}건이 검색되었습니다.`
        : "조건에 맞는 벤치마크가 없습니다.";
      elements.empty.innerHTML = `
        <p>${escapeHTML(message)}</p>
        <div class="empty-actions">
          ${allMatches > 0 ? `<button type="button" class="empty-expand">전체 ${allMatches}건 보기</button>` : ""}
          <button type="button" class="empty-reset">필터 초기화</button>
        </div>
      `;
      const expandBtn = elements.empty.querySelector(".empty-expand");
      if (expandBtn) expandBtn.addEventListener("click", expandToAllScope);
      elements.empty.querySelector(".empty-reset").addEventListener("click", resetFilters);
    }
  }

  function resetFilters() {
    state.language = defaultLanguage;
    state.modality = "text";
    state.query = "";
    state.keyword = "";
    state.category = "";
    state.commercial = "";
    state.lmeval = "";
    state.sort = "category";
    document.body.dataset.modality = state.modality;
    if (elements.search) elements.search.value = "";
    if (elements.commercial) elements.commercial.value = "";
    if (elements.lmeval) elements.lmeval.value = "";
    if (elements.sort) elements.sort.value = state.sort;
    updatePageNavigation();
    updatePageContext();
    updateStats();
    populateCategoryFilter();
    syncUrl();
    render();
  }

  async function loadInventory() {
    try {
      let rawRows;
      if (Array.isArray(window.BENCHMARK_INVENTORY)) {
        rawRows = window.BENCHMARK_INVENTORY;
      } else {
        const sources = ["korean_benchmark_inventory.csv", "english_benchmark_inventory.csv"];
        const responses = await Promise.all(sources.map((source) => fetch(source)));
        if (responses.some((response) => !response.ok)) throw new Error("CSV request failed");
        const parsed = (await Promise.all(responses.map((response) => response.text()))).map(parseCSV);
        rawRows = parsed.flatMap((rows, index) => rows.map((row) => ({ ...row, "트랙": index === 0 ? "ko" : "en" })));
      }

      const englishCopyMap = window.ENGLISH_INVENTORY_COPY || null;
      state.rows = rawRows.map((row) => {
        const localized = localizeEnglishRow(row);
        localized._searchFields = buildSearchFields(localized, englishCopyMap);
        return localized;
      });

      updatePageNavigation();
      updatePageContext();
      updateStats();
      populateCategoryFilter();
      render();
    } catch (error) {
      elements.grid.innerHTML = `<p class="empty-state">${state.uiLanguage === "en" ? "The benchmark data could not be loaded. Please try again." : "데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."}</p>`;
      console.error(error);
    }
  }

  if (elements.search) {
    elements.search.addEventListener("input", (event) => {
      state.query = event.target.value.trim();
      syncUrl();
      render();
    });
  }
  if (elements.category) {
    elements.category.addEventListener("change", (event) => {
      state.category = event.target.value;
      syncUrl();
      render();
    });
  }
  if (elements.sort) {
    elements.sort.addEventListener("change", (event) => {
      state.sort = VALID_SORTS.has(event.target.value) ? event.target.value : "category";
      syncUrl();
      render();
    });
  }
  if (elements.commercial) {
    elements.commercial.addEventListener("change", (event) => {
      state.commercial = event.target.value;
      syncUrl();
      render();
    });
  }
  if (elements.lmeval) {
    elements.lmeval.addEventListener("change", (event) => {
      state.lmeval = event.target.value;
      syncUrl();
      render();
    });
  }
  if (elements.reset) elements.reset.addEventListener("click", resetFilters);

  loadInventory();
}
