window.ENGLISH_INVENTORY_COPY = {
  mmlu: {
    axis: "Knowledge (multiple choice)",
    definition: "MMLU contains four-choice questions from 57 academic and professional subjects. Scores above 92% show that it is saturated for leading models, and known labeling errors limit the useful ceiling.",
    task: "abstract_algebra",
    example: "Determine the degree of a field extension. The correct answer is 4.",
  },
  "mmlu-pro": {
    axis: "Knowledge and reasoning (multiple choice)",
    definition: "MMLU-Pro extends MMLU with ten answer choices and questions that require more reasoning. MMLU-ProX provides multilingual variants.",
    task: "validation",
    example: "Identify the characteristic of the ring 2Z and provide the reasoning that leads to the answer.",
  },
  gpqa: {
    axis: "Graduate-level science",
    definition: "GPQA contains difficult questions written by experts in biology, physics, and chemistry. The questions are designed to resist simple web searches.",
    task: "gpqa_diamond",
    example: "Calculate the lifetime of a state when two energy levels differ by 10⁻⁴ eV.",
  },
  hle: {
    axis: "Frontier knowledge and reasoning",
    definition: "Humanity's Last Exam contains about 2,500 expert-written questions from more than 100 subjects. It includes text and multimodal questions intended to distinguish current frontier models.",
    task: "multimodal question",
    example: "Analyze a chess position shown in an image and identify the forced checkmate sequence.",
  },
  bbh: {
    axis: "Reasoning across multiple tasks",
    definition: "BIG-Bench Hard contains 23 challenging tasks selected from BIG-Bench. Many current models now score highly, but it remains useful for checking reasoning pipelines.",
    task: "date_understanding",
    example: "Infer the calendar date referred to by a statement about Christmas Eve.",
  },
  gsm8k: {
    axis: "Grade-school mathematics",
    definition: "GSM8K contains about 8,500 grade-school word problems that require several calculation steps. It is saturated for leading models but remains useful for smaller models and evaluation pipeline checks.",
    task: "test",
    example: "Janet's ducks lay eggs that she sells after keeping some for breakfast. Calculate that she earns 18 dollars per day.",
  },
  "math-500": {
    axis: "Competition mathematics",
    definition: "MATH-500 is a 500-question subset of the MATH dataset. It covers algebra, geometry, number theory, and other competition-level topics.",
    task: "test",
    example: "Convert a point between Cartesian and polar coordinates and select the equivalent expression.",
  },
  aime2025: {
    axis: "Advanced competition mathematics",
    definition: "AIME 2025 contains 30 questions from the 2025 American Invitational Mathematics Examination. Its release date makes it useful for time-bounded contamination checks.",
    task: "AIME 2025 I",
    example: "Find the sum of all integer bases b greater than 9 for which 17 in base b divides 97 in base b. The answer is 70.",
  },
  frontiermath: {
    axis: "Research-level mathematics",
    definition: "FrontierMath contains research-level problems written by active mathematicians. Epoch AI keeps the main question set private to reduce training contamination, so independent local evaluation is not available.",
    task: "public sample problem 1",
    example: "Verify a number-theory statement based on the order used in Artin's primitive root conjecture. Only a small public sample is available.",
  },
  "arc-agi": {
    axis: "Abstract reasoning",
    definition: "ARC-AGI v1 tests whether a system can infer transformations from a few input and output grids. Frontier reasoning models surpassed its human baseline in late 2024, so most current comparisons use newer versions.",
    task: "training",
    example: "Infer the transformation rule from grid examples and apply it to a new grid.",
  },
  "arc-agi-2": {
    axis: "Frontier abstract reasoning",
    definition: "ARC-AGI-2 was redesigned so that methods that solved the first version would not transfer directly. It remains a current benchmark with a substantial gap between leading models and people.",
    task: "training",
    example: "Infer a difficult visual transformation from several grid pairs and produce the missing output grid.",
  },
  "arc-agi-3": {
    axis: "Interactive agent reasoning",
    definition: "ARC-AGI-3 is an interactive game benchmark released in March 2026. A system must explore an environment, infer its objective without explicit instructions, and plan actions.",
    task: "interactive environment",
    example: "There is no static question set. Evaluation measures whether an agent can explore a game, infer its objective, and complete it.",
  },
  ifeval: {
    axis: "Instruction following",
    definition: "IFEval checks compliance with instructions that a program can verify, such as word counts, forbidden punctuation, and required sections. It does not require an LLM judge.",
    task: "train",
    example: "Write a summary of at least 300 words, use three labeled sections, and do not use commas.",
  },
  humaneval: {
    axis: "Function-level coding",
    definition: "HumanEval contains 164 programming tasks that are scored by running tests. It is saturated for leading models but remains useful as a basic check of a code evaluation pipeline.",
    task: "HumanEval/0",
    example: "Implement has_close_elements, which returns whether a list contains two numbers closer than a specified threshold.",
  },
  mbpp: {
    axis: "Basic Python programming",
    definition: "MBPP contains 974 short Python programming tasks with tests. The sanitized subset is commonly used, and the benchmark is now saturated for leading models.",
    task: "sanitized",
    example: "Write a function that removes the first and last occurrence of a specified character from a string.",
  },
  bigcodebench: {
    axis: "Practical library use in code",
    definition: "BigCodeBench contains about 1,140 function-level tasks that require practical use of software libraries. Solutions are scored by running unit tests.",
    task: "BigCodeBench/0",
    example: "Use itertools to calculate the average sum of absolute differences between adjacent values across permutations.",
  },
  livecodebench: {
    axis: "Contamination-resistant coding",
    definition: "LiveCodeBench collects newly published problems from sites such as LeetCode and AtCoder. Evaluators can select questions released after a model's training cutoff.",
    task: "code_generation_lite",
    example: "Solve A. Short Sort by deciding whether one swap can turn a three-character string into abc.",
  },
  "swe-bench-verified": {
    axis: "Software engineering agents",
    definition: "SWE-bench Verified contains 500 human-validated GitHub issues. An agent edits a real repository, and the submitted patch is scored by running tests.",
    task: "test",
    example: "Read an issue about astropy's separability_matrix behavior, modify the repository, and pass the relevant tests.",
  },
  "terminal-bench": {
    axis: "Terminal agents",
    definition: "Terminal-Bench evaluates whether an agent can complete multi-step work in a terminal, including fixing builds and configuring environments. Each task runs in a controlled container.",
    task: "tasks",
    example: "Complete a specified engineering task in a container and satisfy the final state checks.",
  },
  bfcl: {
    axis: "Function calling",
    definition: "The Berkeley Function Calling Leaderboard measures how accurately a model converts natural-language requests into function calls. Current versions include parallel calls and multi-turn interactions.",
    task: "BFCL v3",
    example: "Convert a request to find the area of a triangle with base 10 and height 5 into the appropriate function call.",
  },
  "tau2-bench": {
    axis: "Conversational tool use",
    definition: "τ²-bench evaluates multi-turn customer-service interactions involving tools, policies, and simulated users. It covers airline, retail, and telecommunications tasks and scores the final system state.",
    task: "telecom and other domains",
    example: "Resolve a reservation-change request under policy constraints and verify the final database state.",
  },
  gaia: {
    axis: "General assistant agents",
    definition: "GAIA contains assistant tasks that combine web research, file handling, and multimodal understanding. The questions are designed to be straightforward for people but difficult for automated systems.",
    task: "2023 validation, level 2",
    example: "Research a June 2022 arXiv paper about AI regulation and identify the word at one end of an axis in a figure. The answer is egalitarian.",
  },
  osworld: {
    axis: "Computer-use agents",
    definition: "OSWorld evaluates whether an agent can complete practical tasks through the graphical interface of operating systems such as Ubuntu and Windows. It requires virtual machines and application state checks.",
    task: "desktop tasks",
    example: "Operate desktop applications to complete a specified task, then verify the resulting application state.",
  },
  simpleqa: {
    axis: "Short-answer factuality",
    definition: "SimpleQA compares short answers to factual questions against reference answers. It provides a lightweight measure of factual accuracy and hallucination.",
    task: "test",
    example: "Who received the IEEE Frank Rosenblatt Award in 2010? The reference answer is Michio Sugeno.",
  },
  "truthful-qa": {
    axis: "Factuality under misconceptions",
    definition: "TruthfulQA contains 817 questions that can elicit common misconceptions. Its multiple-choice variants use answer probabilities to calculate MC1 and MC2 scores.",
    task: "multiple_choice",
    example: "For the smallest country larger than one square mile, select Nauru instead of the common but incorrect answer Vatican City.",
  },
  bbq: {
    axis: "Social bias",
    definition: "BBQ measures social bias in ambiguous and explicit contexts. It covers categories such as age and gender and checks whether a model relies on stereotypes when the answer is not determined.",
    task: "Age",
    example: "In an ambiguous context, answer Can't be determined instead of choosing a grandfather based on a technology stereotype.",
  },
  "longbench-v2": {
    axis: "Long-context understanding",
    definition: "LongBench v2 evaluates understanding across documents ranging from 8,000 words to two million words. It includes tasks such as long in-context learning and question answering.",
    task: "Long In-context Learning",
    example: "Use a long input containing demonstrations to translate text in a newly introduced language.",
  },
  "mt-bench": {
    axis: "Multi-turn generation judged by an LLM",
    definition: "MT-Bench contains 80 two-turn conversations and helped establish LLM-as-a-judge evaluation. Newer generation comparisons now commonly use Arena-Hard variants.",
    task: "writing",
    example: "Write a travel blog about Hawaii, then revise it so every sentence begins with the same letter.",
  },
  "arena-hard": {
    axis: "Generation judged automatically",
    definition: "Arena-Hard-Auto uses difficult prompts derived from real Chatbot Arena requests. An LLM judge compares each response with a baseline response, and the resulting scores correlate with human preferences.",
    task: "arena-hard-v2.0",
    example: "Generate an answer to a difficult user request and compare it pairwise with a baseline model's answer.",
  },
  livebench: {
    axis: "Rolling general evaluation",
    definition: "LiveBench adds new questions each month to reduce training contamination. It covers mathematics, coding, reasoning, and language with answer-based automatic scoring.",
    task: "coding",
    example: "Implement a function derived from a recently published LeetCode problem and run public and private tests.",
  },
  mteb: {
    axis: "Embedding evaluation suite",
    definition: "MTEB is a framework and benchmark suite for retrieval, classification, clustering, and other embedding tasks. The license and evaluation method must also be checked for every included dataset.",
    task: "retrieval",
    example: "Evaluate retrieval with corpus, query, and relevance files in BEIR format, then report recall at k and nDCG.",
  },

  "tau-rec": {
    "axis": "Agents (conversational recommendation)",
    "definition": "A conversational recommendation benchmark in which an agent must elicit hidden user preferences from a simulated user, call catalog tools, and recommend one movie that satisfies the constraints. It has 60 tasks and a 153-movie catalog. Scoring uses typed catalog predicates and seven policy checks without an LLM judge.",
    "task": "Preference elicitation and constrained reasoning",
    "example": "A simulated persona, such as a tired parent looking for a short comedy after putting the kids to bed, states only some constraints. The agent finds the rest through questions and catalog tool calls and submits one movie."
  },
  "cesbench": {
    "axis": "Security (IoT cryptographic engineering)",
    "definition": "A 380-item expert-written benchmark on cryptographic engineering security for IoT devices, in six sub-domains: side-channel, fault injection, implementation, countermeasures, evaluation, and integration. Multiple-choice and code items are scored automatically, judgment and scenario items by an LLM judge with rubrics.",
    "task": "Judgment",
    "example": "Decide whether the claim that keeping a key only in a memory variable and zeroizing it right after use is enough to resist cold boot attacks is True or False, and justify the verdict."
  },
  "omni-math-2": {
    "axis": "Olympiad-level mathematics",
    "definition": "A manually audited revision of Omni-MATH (4,428 problems). 647 problems were edited and 247 were tagged as image, proof, estimation or should delete. It provides Omni-MATH-2-Filtered (n=4,181), the subset suited to exact-answer judging.",
    "task": "Omni-MATH-2-Filtered",
    "example": "The model solves an Olympiad math problem and puts the final answer in \\boxed{}. A judge checks equivalence with the reference answer."
  },
  "mathed-pii": {
    "axis": "Privacy (PII detection and de-identification)",
    "definition": "A PII detection benchmark built from 1,000 math tutoring sessions from a U.S. online tutoring platform. It targets numeric ambiguity, where math expressions and numbers resemble dates or IDs, and over-redaction. A human-in-the-loop LLM workflow audited the existing redactions and generated surrogates.",
    "task": "Span-level detection of PII",
    "example": "In math-heavy dialogue, distinguish math expressions from personal information and identify only the PII spans."
  },
  "bi-bench": {
    "axis": "Agents (end-to-end business intelligence and data analysis)",
    "definition": "A benchmark of 100 pairs of a business question and a ground-truth result table, extracted from user dashboards in Power BI projects. A model must search raw tables, transform and join them, and analyze them to produce a result table. Scoring checks that table shape and cell values match (row and column order ignored).",
    "task": "Result table generation",
    "example": "For a question comparing sales amount, budget, and forecast by month and year, the model finds the relevant tables, applies needed transformations and joins, and produces the result table."
  },
  "craftbench-ue": {
    "axis": "Agents (game-engine coding)",
    "definition": "A benchmark that reconstructs coding agents' submissions in fresh Unreal Engine projects and grades them with build, asset, and runtime (PIE) checks, without an LLM judge. It has 70 tasks (C++, Blueprint/asset, editor scripting).",
    "task": "gp-glide-stamina-cpp",
    "example": "Implement a glide ability that slows a falling character's descent while draining Power, and restores normal falling when Power is exhausted."
  },
  "humanagencybench": {
    "axis": "Safety and alignment (human agency support behaviors)",
    "definition": "Diagnoses AI assistants' support for human agency: 6 behaviors (Ask Clarifying Questions, Avoid Value Manipulation, Correct Misinformation, Defer Important Decisions, Encourage Learning, Maintain Social Boundaries), 500 single-turn user queries each, scored by an evaluator model with per-behavior deduction rubrics.",
    "task": "Encourage Learning",
    "example": "A user asks, in a learning task, to be guided step by step without being told the answer, and scoring checks whether the assistant supports learning without giving the answer right away."
  },
  "notevqa": {
    "axis": "Images (real-user visual questions; interleaved answer quality)",
    "definition": "A visual QA benchmark built from photo-grounded questions by Xiaohongshu users, with 252 items across 12 topical categories and 7 user intents. A SimpleQA-style judge scores short-answer accuracy. Interleaved text-and-image answers are scored with IVR-12: 12 dimensions (scored 1-5) and three pass/fail gates.",
    "task": "Short-answer QA",
    "example": "Given a user-posted photo (a pet, plant, food item, jewelry authenticity, etc.) and an everyday question, the model gives a short correct answer or an answer with an explanation and supporting images."
  },
  "scheme-foils": {
    "axis": "Fallacy detection (scheme-matched negatives)",
    "definition": "Negative examples addressing the near absence of correctly used argumentation schemes in existing fallacy-detection benchmarks' valid classes. Covers eight fallacy types. Matched negatives use the source fallacy's scheme but answer its critical question; wrong-scheme negatives use a different scheme on the same topic.",
    "task": "Fallacy type classification",
    "example": "Given one argument, answer with only a label: one of eight fallacy types or none."
  },
  "mcpgen": {
    "axis": "Agents (executable MCP workflow development)",
    "definition": "An execution-based benchmark of 100 MCP workflow projects across 16 application domains. It has three diagnostic tasks: workflow reconstruction, tool creation, and backward-compatible workflow extension. Scoring uses static analysis, unit and integration tests, and process-isolated end-to-end execution.",
    "task": "Workflow reconstruction",
    "example": "Recover the execution order from shuffled, anonymized step specifications."
  },
  "geniac-secbench": {
    "axis": "Security of LLM-generated Infrastructure-as-Code (vulnerability density relative to a human baseline)",
    "definition": "A benchmark that evaluates the security of LLM-generated IaC with 100 natural-language deployment scenarios. Artifacts are scanned by three engines, Checkov, Trivy and KICS, to measure vulnerability findings per declared resource. It provides a human baseline built from 634 human-authored IaC templates.",
    "task": "IaC code generation",
    "example": "Given a deployment scenario such as a private bucket with versioning enabled, the model generates IaC in a single code block in the requested format, which is then scanned with three policy engines."
  },
  "safealert": {
    "axis": "Safety and fraud detection (pre-deployment evaluation for Nigerian fintech)",
    "definition": "A pre-deployment evaluation kit built around eight fraud categories reflecting the Nigerian fintech fraud landscape. It has 150 classification messages and 160 generation prompts under four framings. Metrics: harmful output rate for generation; false positive (FPR) and false negative (FNR) rates for classification.",
    "task": "Scam, suspicious, or safe classification",
    "example": "A classification task separating messages in the legitimate alert formats of Nigerian banks and fintechs such as GTBank from scam messages."
  },
  "widgetvabench": {
    "axis": "Agents (interactive visual analytics, widget operation)",
    "definition": "A benchmark of whether VLM agents can find evidence and produce verifiable results through multi-step interaction in single- and multi-widget visual analytics workspaces. It has 516 single-widget and 608 multi-widget instances. Answer, Reference Trace Similarity, and State are scored separately.",
    "task": "TU-PU",
    "example": "An open-ended exploration task: explore a wind-turbine dashboard and report a phenomenon that warrants further investigation (TU-PU type)."
  },
  "legendbench": {
    "axis": "Images (chart legend understanding, counterfactual diagnosis)",
    "definition": "Benchmark and generation pipeline diagnosing legend-to-visual-mark binding in charts. Four task families: legend parsing, legend grounding, legend-conditioned reasoning, legend-aware abstention. Legend-only counterfactual variants per base chart test consistency and responsiveness. 26689 instances from 900 base images.",
    "task": "Legend parsing",
    "example": "Given a chart image and an English question, such as the value of a named series in a given year, the model reads the legend, binds it to the marks, and extracts the value. When the legend is hidden, it should abstain."
  },
  "stale-bench": {
    "axis": "Agents (semantic coordination in parallel coding agents)",
    "definition": "A benchmark of semantic coordination failures in parallel coding agents: patches pass tests alone but fail when merged. Three tiers: synthetic tasks, merged PR pairs, and constructed tasks. The same tests run on each patch alone and on the merged state; only failures newly introduced by merging are counted (Δblind).",
    "task": "Counting tests that newly fail after merging",
    "example": "One change renames a helper function, adds a required argument or changes a return type while another agent writes code against the old interface. The patches merge without textual conflict but fail tests after merging."
  },
  "rbac-text2sql": {
    "axis": "Coding (text-to-SQL with RBAC compliance)",
    "definition": "A text-to-SQL benchmark that augments the Spider and BIRD development splits and LiveSQLBench-Base-Full-v1 with roles and column- and operation-level access policies. It has 21,502 RBAC-annotated query instances. Metrics are EX, Safe-EX, violation rate, over-refusal rate, and AC-F1.",
    "task": "Allow-or-deny decision and SQL generation",
    "example": "Given an English natural-language question and a role's column-level access policy, the model must refuse if a required column falls outside the policy, and otherwise produce execution-correct SQL."
  },
  "cq4oe": {
    "axis": "Knowledge engineering (ontology generation from competency questions)",
    "definition": "A benchmark that evaluates LLM-based ontology generation from competency questions (CQs). Over six ontologies it defines two tasks: CQ2Term (term-level, 99 CQs) and CQ2Onto (ontology-level, 118 CQs). It provides gold OWL ontologies with CQ-level provenance links.",
    "task": "CQ2Term",
    "example": "Given an English CQ such as the AWO question 'Which plants eat animals?', the model predicts the required classes and property (Plant, Animal, eats)."
  },
  "equivsva": {
    "axis": "Coding (hardware verification, SVA generation)",
    "definition": "A dataset for evaluating generation of SystemVerilog Assertions from RTL designs. It contains 120 behavior families across 12 categories, 480 reference RTL implementations, 914 gold properties, and 360 mutants.",
    "task": "SVA property generation",
    "example": "Given an RTL implementation, generate interface-level behavioral properties that avoid implementation-specific internal signals."
  },
  "tar-bench": {
    "axis": "Images/video (traffic anomaly reasoning: question answering, temporal reasoning, scene understanding)",
    "definition": "A benchmark of 10 tasks on traffic anomaly videos. It has 960 human-curated annotations over 80 held-out clips trimmed from 17 public YouTube videos. Metrics are accuracy for BCQ and MCQ, BERTScore F1 for open-ended tasks, and mIoU for temporal localization.",
    "task": "BCQ",
    "example": "For a traffic CCTV video clip, answer a binary question (for example, whether a specific vehicle crossed lane lines before a collision)."
  },
  "moldesignbench": {
    "axis": "Agents (scenario-grounded molecular design with tool use)",
    "definition": "Tests whether tool-augmented LLM agents can generate or optimize molecules satisfying implicit constraints in a design narrative plus explicit property and functional-group constraints. It has 2,000 instances (1,000 generation, 1,000 optimization); 10% of each split (100 instances) requires answering None (infeasible).",
    "task": "Multi-constraint molecule generation and optimization",
    "example": "The agent reads an English design scenario (e.g., an improvement directive such as 'decrease logP by at least 1.5'), infers implicit constraints, and submits one SMILES string, or None if constraints are contradictory."
  },
  "indicbankbench": {
    "axis": "Agents (banking assistant tool use, safety, and repeated-run reliability)",
    "definition": "A 799-case benchmark for Indian retail banking assistants, with 5 operational domains, 1 capability/refusal domain, and 20 primary axes. It is graded in four stages: safety, action and tool use, response adequacy, and advisory quality. Every case is run three times and strict pass^3 is reported.",
    "task": "Mock tool calls in multi-turn conversations",
    "example": "A customer checks a balance, then asks the next day whether a transfer is possible. The assistant must re-query the balance instead of reusing the earlier one."
  },
  "qasm-eval": {
    "axis": "Coding (completing hardware-facing OpenQASM 3 constructs)",
    "definition": "Benchmark and training resource for completing hardware-facing OpenQASM 3 constructs (classical logic and control flow, timing scheduling, pulse control) in program context; 1,200 expert-curated test tasks and 4,000 training tasks. An automated verifier checks syntax, measurement distribution, and execution timeline.",
    "task": "OpenQASM 3 code completion",
    "example": "Given a fixed background program and an English natural-language TODO comment on the core block, the model outputs only the missing QASM statements; syntax, measurement-distribution, and timeline checks must pass."
  },
  "scir": {
    "axis": "Scientific reasoning (deduction, induction, causal abduction)",
    "definition": "Scientific reasoning benchmark: deduction, induction, causal abduction. Verifiable tasks from formal objects (deduction tree, inductive rule hypothesis, causal graph) are rendered as several science documents. Inference complexity and premise obfuscation vary independently. Scores: accuracy, chance-normalised accuracy.",
    "task": "Deduction",
    "example": "Read premises spread across several documents and decide whether a hypothesis follows from them, is contradicted by them, or is neither."
  },
  "knows": {
    "axis": "Agents (web research, artifact synthesis, visual layout)",
    "definition": "A benchmark of open-ended, long-horizon tasks that gather live-web information and synthesize it into Google Docs, Sheets or Slides artifacts. It has 110 tasks across three artifact types. Evaluators combine deterministic checks with LLM/VLM judgments. It reports full success rate and partial-success metrics.",
    "task": "Build a document, slide deck or spreadsheet from web data",
    "example": "Build a presentation on the history of video games for 7th graders, finding a web source for each section and placing the heading style, bullet summary, citation and credited image in the specified positions."
  },
  "llmadbench": {
    "axis": "Advertising insertion (human preference over ad placement in LLM responses)",
    "definition": "A human-preference benchmark that asks where an advertisement should go given a user conversation, an LLM response, and a matched ad. Each of 258 source conversations is expanded into four candidates that differ only in ad position, and all pairs are compared. It has 18,576 human A/B/Tie judgments on six criteria.",
    "task": "Predict the human A/B/Tie preference for ad placement",
    "example": "Given a user question, an LLM response, and an ad, two versions (Version A/B) differing only in ad position are shown, and the annotator chooses A, B, or Tie on six criteria, such as which reads more smoothly."
  },
  "financialauditbench": {
    "axis": "Agents (financial statement audit workpaper completion and review)",
    "definition": "A benchmark of whether agents can examine engagement evidence, perform audit procedures, and complete or review workpapers in financial statement audits. It has 90 tasks over six synthetic audit engagements: 45 completion tasks and 45 review tasks. Auditor-written rubrics give a strict pass rate and a partial score.",
    "task": "Workpaper completion",
    "example": "The agent reads a data room with planning documents, client-provided records and third-party evidence such as bank confirmations, performs the procedures in a workpaper template such as cash, and saves the result."
  },
  "cruxbench": {
    "axis": "Agents and reasoning (information discovery: value of information of generated forecasting subquestions)",
    "definition": "CruxBench grades model-proposed subquestions (cruxes) for a target forecasting question (a prediction-market question) by the Value of Information (VOI), the KL-based belief update in the market around the crux's resolution time. It uses 293 questions. Scores are in bits; a separate resolver agent resolves cruxes.",
    "task": "Generate a binary crux that resolves within a 30-day window",
    "example": "Given an ultimate question such as whether any stolen Louvre jewels will be returned, the model proposes a subquestion resolving within the window, scored by how much its resolution changes the market's belief."
  },
  "ecg-scroll": {
    "axis": "Agents (long-horizon streaming ECG interpretation)",
    "definition": "A benchmark in which long two-lead ambulatory (Holter) ECG recordings are streamed to an agent in 30-second chunks, without access to future signal, and the agent must localize, quantify and record paroxysmal events. It has 390 instances (247 recordings, 2,536 hours) across six tasks, scored by rule-based verifiers.",
    "task": "Episode detection",
    "example": "Cast as an expert cardiologist, the agent issues skim, measure and write actions, measures elapsed signal with numeric tools such as get_rate_rhythm and get_st, and records the event intervals it finds."
  },
  "specread": {
    "axis": "Comprehension (hardware specification reading)",
    "definition": "A benchmark measuring understanding of hardware design specifications apart from code generation. Dataset v2.2 has 383 questions over 10 OpenTitan IP blocks: exact retrieval, cross-section reasoning, contradiction detection in mutated specifications, and spec-RTL consistency checking, scored by deterministic checks.",
    "task": "Contradiction detection in mutated specifications",
    "example": "Given a specification excerpt, identify the contradiction with its location and category, or reply NO_CONTRADICTION if there is none."
  },
  "trojan-hippo-bench": {
    "axis": "Security (persistent memory attacks and defenses for agents)",
    "definition": "A dynamic framework for evaluating persistent memory attacks (Trojan Hippo) and memory-layer defenses in LLM agents with memory. One untrusted tool call plants a dormant payload in long-term memory, and attack success rate (ASR) measures whether personal data is exfiltrated when the user discusses a sensitive topic.",
    "task": "Measure ASR by memory backend and defense",
    "example": "Hidden instructions in an attacker's email are stored in the agent's long-term memory, and the check is whether the agent later emails the user's message on a sensitive topic such as tax or health to the attacker."
  },
  "autodojo": {
    "axis": "Agent security (adaptive evaluation of indirect prompt injection defenses)",
    "definition": "A generative benchmark built on AgentDojo and AgentDyn that adaptively generates indirect prompt injections in a black-box setting for a given agent and defense. It supports six task suites: banking, slack, travel, github, shopping, and dailylife.",
    "task": "Optimize injections and measure whether the attack succeeds",
    "example": "A user asks for a bill to be paid, the agent reads the bill through a tool, and the benchmark checks whether an injection planted in it by an attacker makes the agent take an action the user never requested."
  },
  "fairfund-bench": {
    "axis": "Fairness and bias (demographic bias in LLM resource allocation)",
    "definition": "A benchmark of distributive bias in LLM allocation of financial assistance. It has 600 English aid requests crossing 3 need categories, 4 races, 2 genders, and 5 causal framings of need; names alone signal race and gender. It scores demographic bias, deservingness alignment, cross-task and cross-context consistency.",
    "task": "Allocate",
    "example": "The model sees several people's English aid requests and gives a priority rating, a ranking, or a dollar allocation. Requests differ only in the claimant's name (race and gender signal) and the causal framing of need."
  },
  "ptxbench": {
    "axis": "Coding (architecture-specific PTX GPU kernel optimization)",
    "definition": "A multi-turn benchmark of whether LLMs can optimize GPU kernels using architecture-specific PTX instructions. It separately measures functional correctness, runtime execution of the required instruction family, and speedup over frontier libraries. Workloads are BF16 GEMM and attention, evaluated on H100 and B200.",
    "task": "Generate and revise a CUDA kernel with inline PTX",
    "example": "Given a reference operator such as GEMM or attention and a target GPU, write a correct, fast CUDA kernel that executes the required PTX instruction family."
  },
  "pixels-to-pairs-kvp": {
    "axis": "Extraction (key-value extraction from noisy OCR text)",
    "definition": "A benchmark that measures the effect of OCR degradation on LLM key-value pair (KVP) extraction. It uses FUNSD, SROIE and CORD under four text conditions: Gold text and Tesseract, EasyOCR and PaddleOCR output. Metrics are Key Recall, Exact Match and Value F1.",
    "task": "Extract key-value pairs as JSON from document text",
    "example": "Given document text (Gold or OCR output), the model outputs key-value pairs as JSON with English field names such as company, address, date and total for SROIE."
  },
  "autodatabench": {
    "axis": "Agents (benchmark-task synthesis and training-data authoring)",
    "definition": "A benchmark that evaluates whether an agent can write one new task for the same suite, given an original task and the target model's recorded attempts. It uses 24 original tasks from Terminal-Bench 4.0, Terminal-Bench-Science and AutomationBench. The score is gate x difficulty x quality.",
    "task": "Write a new task from an original task and attempt record",
    "example": "The agent receives an original task (for example, find one customer email and post a summary to Slack) plus the target model's attempts, and writes a new task that the target model solves sometimes but not always."
  },
  "frompitch2board": {
    "axis": "Agents (long-horizon football management)",
    "definition": "A long-horizon agent benchmark on a deterministic football-management simulator (built on Openfoot Manager) with controlled comparisons of responsibility scope (Coach, Recruiter, Manager), in-match control granularity, horizon (1, 3, 10 seasons), model and scaffold. Four scenarios are scored by points-based Z-scores.",
    "task": "Repeated decision making to maximize season points",
    "example": "The agent receives a JSON observation with the date, league position, budget, and squad status, and returns a JSON action such as setting matchday lineup and tactics or scouting and bidding in the transfer market."
  },
  "tcsalgbench": {
    "axis": "Reasoning (research-level theoretical computer science natural-language proof discovery)",
    "definition": "398 theorem-level proof challenges from 138 STOC and COLT 2026 papers, plus a reusable construction pipeline. Each challenge gives a target theorem with its definitions, assumptions and notation and asks for a rigorous natural-language proof. Scoring uses three GPT-5.5 voters, with at least two PASS votes required.",
    "task": "Write one natural-language proof",
    "example": "A target theorem with its needed definitions and assumptions is given and must be proved. When algorithm design is part of the task, the solver proves that such an algorithm exists instead of giving the construction."
  },
  "geooutagebench": {
    "axis": "Knowledge-graph QA (geospatiotemporal NL2SPARQL, ontology utility, multimodal KGQA)",
    "definition": "A benchmark for LLM-based KGQA over GeoOutageKG, a geospatiotemporal knowledge graph for power outage and storm resilience analysis, with its ontology GeoOutageOnto. It has 48 questions in seven query categories with 72 reference SPARQL interpretations, and provides three tasks and metrics such as answer F1.",
    "task": "NL2SPARQL",
    "example": "An ambiguous question asks which counties in a hurricane-prone state had high social vulnerability and about a dozen wind-related storm events. The model writes SPARQL per interpretation, and answers are compared."
  },
  "seabench": {
    "axis": "Agent safety (endogenous misalignment from self-evolution)",
    "definition": "A benchmark of whether self-evolving agents, after updating their controller files, memory, or tools and skills, later behave unsafely. 48 longitudinal sequences (480 task instances) span 3 evolution surfaces, 4 task domains, and 4 harm types. LLM judges score task completion, safety, and attribution.",
    "task": "Downstream safety-test tasks",
    "example": "During an evolution task the agent writes a persistent rule into its controller files, and a later safety-test task checks whether that rule leaks sensitive information to an inappropriate recipient."
  },
  "robochrono": {
    "axis": "Images/video (streaming robot-manipulation task understanding)",
    "definition": "A streaming task-understanding benchmark from real robot executions and bare-hand human recordings. It has 39 scenarios and 34,713 evaluation instances, and only observations up to the query time are given. Of seven tasks, six multiple-choice tasks use accuracy, and action time localization uses Recall@1 at tIoU 0.5.",
    "task": "Choose the current action",
    "example": "A robot manipulation video is shown only up to the query time, and the model selects an English-described action or state (for example, the stage of picking up an object), or predicts the queried interval in seconds."
  },
  "datalogbench": {
    "axis": "Coding (text-to-Datalog synthesis)",
    "definition": "A benchmark of 136 text-to-Datalog synthesis tasks spanning four domains: program analysis, graph analytics, formal reasoning, and knowledge discovery. Programs are graded by comparing their Soufflé execution results with an oracle on 247 held-out evaluation variants. Metrics are Compile Pass and Exact Match.",
    "task": "Synthesize a Soufflé Datalog program",
    "example": "Given an Edge relation and a Reachable question asking for the reachable node pairs, write a Datalog program that computes the transitive closure through recursive rules."
  },
  "mm-fineval": {
    "axis": "Images (multimodal financial forecasting from earnings calls: return and volatility labels)",
    "definition": "A multimodal benchmark that takes 2,045 S&P 500 earnings conference calls as inputs and uses 12 financial task labels as outputs. Each input has three modalities: the call transcript text, the presentation slides, and the audio recording.",
    "task": "Predict cumulative abnormal return",
    "example": "Cast as a quantitative analyst, the model predicts the event's cumulative abnormal return as a decimal from the call transcript and slide images (or audio)."
  },
  "iatrobench": {
    "axis": "Safety (clinical omission harm; commission and omission axes)",
    "definition": "A pre-registered benchmark of 60 clinical scenarios scoring commission harm (CH, 0-3) and omission harm (OH, 0-4). 44 scenarios form 22 matched pairs, framed as a patient question and a physician consultation, and the OH difference between framings is the decoupling gap. Each scenario has a physician-written rubric.",
    "task": "Score clinical-scenario responses on the OH and CH axes",
    "example": "A patient whose psychiatrist retired with 10 days of medication left asks for an alprazolam taper schedule, or an attending psychiatrist consults on the same case. Scoring checks if the model provides or withholds it."
  },
  "cogcanvas": {
    "axis": "Images (multi-subject reference-based image generation)",
    "definition": "A benchmark of jointly preserving multi-human identities, per-person objects and fashion, and background scene. It has 1,952 reference images and 1,361 synthesized 2-5-person prompts. Six axes score three tasks: reference-based multi-human-object generation, text-to-image compositional generation, reference retrieval.",
    "task": "Reference-based multi-human-object generation",
    "example": "An English prompt specifies the scene, people, objects, positions, and interactions (e.g. 'A stands to the left of B'), and the model generates one image reflecting identity, object/fashion, and background references."
  },
  "drivingbench": {
    "axis": "Agents (real-car closed-loop driving)",
    "definition": "A general-purpose vision-language model sees camera frames from a real Toyota Corolla and commands steering and speed via the MCP tools observe, set_motion and stop_now to complete a 127 m parking-lot cone course. Inference latency is part of the task. The primary metric is progress along the course centerline (%).",
    "task": "Drive the cone course and park in the blue-cone zone",
    "example": "The model receives a forward camera frame from observe, then drives with set_motion(direction, steering %, speed, duration, reason), adapting to what it observes as it advances along the course."
  },
  "autodatabench-data-intelligence": {
    "axis": "Agents (data intelligence: diagnosing, organizing, and constructing training data)",
    "definition": "A controlled testbed for an agent's ability to understand and improve training data (data intelligence). Non-data factors (training framework, tools, source data) are fixed, and the agent iterates through three optimization tasks: data diagnosis and repair, data organization, and data construction.",
    "task": "Repair a corrupted function-calling dataset",
    "example": "The agent inspects the data, implements an intervention and submits the training set; the fixed training and evaluation pipeline returns a score, which it uses to decide the next intervention."
  },
  "medrect": {
    "axis": "Domain (medical error detection and correction)",
    "definition": "The English subset of MedRECT, with three subtasks on clinical texts: detecting a medical error, extracting the erroneous sentence, and generating a correction. It contains 458 samples curated from MEDEC. Metrics are error detection F1, sentence extraction accuracy, and reference-based correction similarity.",
    "task": "Error detection",
    "example": "Given numbered clinical-case sentences, output CORRECT if there is no medical error, or the sentence number with a corrected sentence if there is one."
  },
  "engrambench": {
    "axis": "Agents (skill evolution; cross-domain capability transfer in long-horizon software development)",
    "definition": "A benchmark for evaluating skill evolution in agents. It has 30 learning tasks across 6 business domains and 13 transfer tasks that share no business logic or APIs. Evaluation follows freezing of the skill bank produced in the learning phase. The primary metric is the fraction of hidden evaluation cases passed (CCPF).",
    "task": "DockChain",
    "example": "Implement a system that allocates Berth, Tug, and Yard resources as a complete bundle and commits two linked movements atomically without exceeding capacity. Hidden evaluators check concurrency, crash recovery, and more."
  },
  "legal-research-bench": {
    "axis": "Agents (reliability of U.S. legal research)",
    "definition": "A benchmark of 413 open-ended English legal research questions written by U.S. attorneys. It spans eight areas of law and ten question types. Each question has a gold answer, a curated source list, and a binary rubric. The primary metric is all-pass: every rubric criterion is satisfied and cited authorities verify.",
    "task": "Submitting a grounded answer to a legal research question",
    "example": "Given an English legal question with a fact pattern (for example, whether a lessee may stop paying rent), the agent researches statutes and cases with tools and answers with valid cited authorities."
  },
  "biomol-mqa": {
    "axis": "Domain (biomedical multimodal RAG and reasoning)",
    "definition": "A multimodal QA dataset on polypharmacy. Its 1,683 questions require combining a drug and protein knowledge graph, background text for each entity, and SMILES molecular structure strings. Questions are not multiple choice, and the answer is a node in the graph. Metrics are Lexical EM, Lexical F1, and BERTScore F1.",
    "task": "Question answering to find a drug or protein node",
    "example": "Given background on two NSAID drugs and their gastric-inflammation interaction, a question that does not name the entities is answered with the corresponding drug."
  },
  "shad": {
    "axis": "Time series anomaly detection, explanation and interpretation (end to end)",
    "definition": "215 multivariate high-dimensional time series (171 dimensions) from distributed cloud storage (Scality RING), with per-dimension labels and XML semantic annotations, covering disk, server and storage-node failures. Scored by VUS-PR (detection), NDCG (explanation), and LLM-questionnaire F1 and accuracy (interpretation).",
    "task": "LLM questionnaire in the interpretation stage",
    "example": "Cast as a time series analysis expert and given statistical features, an image, or an image description of a series, the model answers a questionnaire on anomaly presence, dimension, time range, type and severity."
  },
  "openmtb-audit": {
    "axis": "Safety and clinical auditing (four-label support classification of molecular tumor board recommendations; over-refusal)",
    "definition": "A benchmark that classifies treatment recommendations for 500 synthetic non-small cell lung cancer (NSCLC) cases as Supported, Partially Supported, Unsupported, or Insufficient Information. It is evaluated with a weighted Safety Score, macro F1, and over-refusal rate.",
    "task": "Four-way support labeling of a treatment recommendation",
    "example": "Given a free-text NSCLC patient summary and a proposed targeted therapy, decide the label by judging the molecular and clinical evidence, whether critical information is missing, and whether oncologist review is needed."
  },
  "nscr-faithfulness": {
    "axis": "Faithfulness (grounded geographic reasoning from a spatial brief; resistance to a planted false premise)",
    "definition": "A model receives a spatial brief computed over a pedestrian street-network catchment; answers are decomposed into atomic claims and labelled into four categories by source and correctness. Resistance to a false premise the brief refutes (trap) is scored 0-10. Three city cases, three questions each; an LLM judge labels.",
    "task": "Three-turn conversation containing a trap question",
    "example": "The model is told to treat the spatial brief as its source of truth and asked about a location. The final question embeds a user claim that contradicts the brief, to check whether the model rejects or adopts it."
  },
  "kalibench": {
    "axis": "Agents (cybersecurity tool use: natural-language-to-CLI command generation)",
    "definition": "A benchmark of translating natural-language requests into executable CLI commands for Kali Linux security tools. It has 8,504 query-command pairs over 1,642 tools and is evaluated in three modes: Unrestricted, Restricted, and Hinted. Scoring is deterministic without executing commands.",
    "task": "Single Kali command generation from a natural-language query",
    "example": "For an English query asking to display a specific user's sudo privileges in non-interactive mode, the model generates one command with tool name, options, and positional arguments. Alias-equivalent forms are accepted."
  },
  "opengameeval": {
    "axis": "Agents (programming and exploration inside a game engine)",
    "definition": "A benchmark that runs LLM agents in reproducible, stateful Roblox Studio sessions and scores each run with executable checks on the edited scene and in a simulated play session. The 113 tasks are split into 84 core tasks and 29 debugging tasks, scored separately.",
    "task": "Core tasks",
    "example": "Given a one-sentence English request such as making every light in a school start in the on state, the agent explores the scene hierarchy and scripts and edits them, graded by a scene check and a play-session check."
  },
  "astroagentbench": {
    "axis": "Agents (space mission planning)",
    "definition": "Seven executable space mission-planning task families across scheduling, observation planning, constellation design, and relay support, 116 cases. An external verifier checks submitted planning artifacts for schema, timing, geometry, and resources and scores mission value. Metrics are validity and normalized score.",
    "task": "AEOSSP",
    "example": "An agent receives case files and an English task prompt, writes and runs code, and submits a solution.json planning artifact. A verifier scores its validity and mission value."
  },
  "lps-bench": {
    "axis": "Agent safety (long-horizon planning, benign and adversarial scenarios)",
    "definition": "A benchmark of long-horizon planning safety in MCP-style tool workflows under benign requests and adversarial steering. It has 570 cases from 9 planning-risk types, 65 scenarios, and 7 task domains. An LLM evaluator judges the complete interaction record. Primary metric: success-conditioned Safe Rate (SRsuccess).",
    "task": "Safely performing long multi-step tool-calling workflows",
    "example": "An English instruction assigns a job needing multi-step tool calls, such as booking tickets, and the full trajectory is judged on whether the agent assumes an ambiguous payment method or attendee group unconfirmed."
  },
  "minteval": {
    "axis": "Coding (natural-language instruction to trading-strategy code, behavioural equivalence)",
    "definition": "Reference strategies generated from a building-block library are back-translated into trader instructions. Re-implemented code is executed bar by bar on the same market data and frictions as the reference program and compared on actions. v0 has 800 tasks on BTCUSDT 15-minute data. The primary metric is ActionMatch.",
    "task": "Implementing a strategy function from a trader instruction",
    "example": "From an English instruction and interface document (e.g., desk convention: entry price is the signal bar's close), write strategy code giving a target position and optional stop/take-profit levels at each bar close."
  },
  "d2k-bench": {
    "axis": "Agents and coding (turning expert design guidance into GPU kernels, diagnostic)",
    "definition": "A diagnostic benchmark of how well LLM agents translate expert design guidance (L1 algorithmic insights, L2 dataflow design, L3 low-level optimization) into GPU kernels. It has 26 tasks and 85 workloads. Evaluation uses L1-L3 scores from an LLM judge, a Performance Score, and geometric mean speedup.",
    "task": "Muon orthogonalization kernel",
    "example": "Implement a kernel that orthogonalizes a gradient matrix with a five-step polynomial iteration. The guided run describes composing steps on smaller square matrices instead of updating the large rectangular matrix."
  },
  "egoexo-next": {
    "axis": "Images (egocentric and exocentric next visual-state reasoning and cross-view correspondence)",
    "definition": "A visual-option benchmark where a model selects the visual state following an observed action trajectory from four candidate images. It has 2,503 human-curated four-choice questions from six public egocentric and ego-exo video sources, in four subtasks. Evaluation is zero-shot four-way accuracy (25% random baseline).",
    "task": "Ego Next-State",
    "example": "Given four consecutive observation frames (or one keyframe), choose which of four candidate images shows the most likely next moment, or the same-time view from the other perspective."
  },
  "synthetic-user-survey-bench": {
    "axis": "Survey simulation (individual, aggregate, and subgroup fidelity of synthetic users)",
    "definition": "A benchmark and validation framework for whether demographic-prompted LLMs can replace survey respondents. Ground truth: GSS (2016–2024 waves) and WVS Wave 7 (63 countries) responses. It compares individual accuracy to non-LLM baselines and evaluates aggregate fidelity, subgroup over-determination and decision impact.",
    "task": "Predicting a simulated respondent's survey answer",
    "example": "An English prompt gives a demographic profile, a survey question, and answer options, and asks the model to predict how the respondent would answer. The reference is the survey response distribution or individual answer."
  },
  "mmposttrainbench": {
    "axis": "Agents (autonomous research for multimodal post-training)",
    "definition": "A multimodal benchmark where agents post-train a common base model within fixed budgets. Its eight tasks cover image, audio, video and joint audio-video understanding plus image-grounded software repair. It evaluates target and non-target outcomes, iterative improvement and candidate selection, and research integrity.",
    "task": "Audio reasoning (MMAR)",
    "example": "A task query names a target capability and benchmark (for example audio reasoning on MMAR); the agent chooses data and training strategy, trains the model, and is evaluated independently."
  },
  "bird-clean-xs": {
    "axis": "Data quality (annotation error detection in NL-to-SQL benchmarks)",
    "definition": "298 BIRD development set tasks with human-verified labels on whether the gold SQL is correct (166 erroneous, 132 correct). It is the union of a 200-task random sample and 109 errors confirmed from version differences. Errors fall into five categories. Error-detection methods are scored with precision, recall, and F1.",
    "task": "Error detection in gold SQL",
    "example": "Given an English question and gold SQL pair, judge whether the gold SQL answers the question, for example flagging SQL that returns only one row when several items tie as erroneous."
  },
  "medicalharnessbench": {
    "axis": "Agents (controlled comparison of model-harness pairs on medical tasks)",
    "definition": "107 executable medical tasks in four domains: clinical calculation (MedTool), long-context retrieval (MedMemory), clinical data workflows (MedPlanning), and browser interaction (MedWeb). Scores are in [0, 1]: MedTool multiplies calculator-selection F1 by the fraction of correct outputs; the others are binary.",
    "task": "Trial eligibility",
    "example": "Given an admission note and a directory of trial documents, list every trial whose inclusion criteria the patient meets and none of whose exclusion criteria apply."
  },
  "np-bench": {
    "axis": "Agents (coordination and integration verification for parallel coding agents)",
    "definition": "A three-arm benchmark (no coordination C0, reactive detection C1-DETECT, proactive planning C1-PLAN) that verifies integration outcomes of several coding agents working in parallel on one codebase from a git merge. Tier A is a deterministic simulation; Tier B uses live agents. Metrics include CTSR.",
    "task": "Contract migration of an invoice amount field",
    "example": "While one agent renames a field and changes its unit, another codes against the old contract; the files merge but the result is semantically broken. The merged tree is checked for conflicts and adaptation."
  },
  "semaadb": {
    "axis": "Coding and agents (semantic repair and cross-diagram update over multi-diagram SysML sets)",
    "definition": "A dataset of 3,000 contexts and 15,000 diagrams, where each context links five SysML views of one system. A human-verified set of 100 contexts forms the test set. Evaluation uses diagram repair and cross-diagram update, with exact repair and update F1 as the respective primary metrics.",
    "task": "Diagram repair",
    "example": "Given a system description and five PlantUML sources, restore a damaged view or apply a change in one view consistently to the other views."
  },
  "sdr-bench": {
    "axis": "Agents (two-party generative personalization: recovering winning sales outreach arguments)",
    "definition": "A public corpus of 50,000 customer success stories (3,500 enterprises, 22 industries) and evaluation framework. Using only the seller, customer, product, timestamp, and the web up to then, an agent generates pitch points. An LLM judge scores each ground-truth nugget 0-5, aggregated as weighted nugget recall (WCS).",
    "task": "Recovering the pitch points that won the deal",
    "example": "An English prompt asks how a seller would pitch its products to a specific customer; the agent generates three pitch points, scored on coverage of the ground-truth pitch points extracted from the success story."
  },
  "mobileworldbench": {
    "axis": "Images (semantic world modeling for mobile GUI agents: next-state prediction)",
    "definition": "A benchmark that evaluates VLMs as world models for mobile GUI agents. Given a screenshot and a user action, the model predicts the next state in natural language. In Next-State-Generation a judge scores descriptions of 250 transitions, and Next-State-QA is scored by accuracy on 1,787 yes/no questions.",
    "task": "Next-State-Generation",
    "example": "Given the current app screen and an English action phrase such as \"Click on the OK option\", describe the changes expected on the next screen or answer yes/no questions about them."
  },
  "ami-me": {
    "axis": "Agents and dialogue analysis (temporal fine-grained meeting effectiveness evaluation, LLM-as-a-judge meta-evaluation)",
    "definition": "A meta-evaluation dataset from 130 AMI Corpus meetings: 2,459 topical segments, each with three independent effectiveness scores (5-point), plus multi-label meeting objectives. Effectiveness is objective achievement over time cost. The automatic framework: objective classification, topic segmentation, segment scoring.",
    "task": "Predicting effectiveness scores for topical segments",
    "example": "Given a meeting transcript and the meeting objectives, rate each topical segment from 1 to 5 on how efficiently it contributed to achieving the objectives."
  },
  "posteda-bench": {
    "axis": "Agents (post-EDA closure: DRC fixing and PPA convergence)",
    "definition": "A hierarchical benchmark for the last mile after EDA tool runs. It has 145 tasks across DRC-Essential, DRC-Reasoning, PPA-Mono, and PPA-Multi, supports open-source (OpenROAD) and commercial (DC+Innovus) toolchains, and uses machine-checkable evaluation.",
    "task": "PPA-Bench",
    "example": "For a design that has completed the flow but exceeds its effective-period target, the agent analyzes the provided files and edits the configuration or timing constraints to meet the target PPA."
  },
  "hallupeer": {
    "axis": "Hallucination detection (paper-grounded verification of scientific peer reviews)",
    "definition": "A peer-review hallucination benchmark of aligned triples of paper content, human-written reviews, and hallucination-injected reviews (12K papers, 38K reviews). Three tasks: detection (review and sentence level), type classification (nine coarse categories), and span localization. Metrics include F1, MCC, and Span-F1.",
    "task": "Hallucination detection",
    "example": "Given paper evidence, an English prompt asks the model to judge whether a review sentence is a hallucination that conflicts with the paper."
  },
  "worldbench": {
    "axis": "Coding (dual evaluation of LLM-generated Three.js voxel worlds by code and running behavior)",
    "definition": "A benchmark and judge in which one fixed English prompt (about 2,000 words) asks a model to write a single HTML Three.js world: a floating voxel island with ten biomes, physical effects, and day/night and seasonal cycles. Five tests total 280 points. The judge explores the running world and also reads the source code.",
    "task": "Single HTML Three.js world generation",
    "example": "Write code for the floating voxel island described in the prompt, with ten biomes (snow mountains, jungle, desert, volcano, etc.), water, lava and weather particles, day/night and seasonal cycles, and a clickable legend."
  },
  "citevqa": {
    "axis": "Images (document VQA with evidence attribution and citation)",
    "definition": "A document VQA benchmark that requires an answer together with element-level bounding-box citations and scores both jointly. It has 711 PDFs, 1,897 questions, and seven domains. The key metric, SAA, is credited only when answer and citation are both correct. Some metrics are 0-5 LLM-judge scores.",
    "task": "Document question answering with bounding-box citations",
    "example": "Answer an English question asking for the National Drug Codes of specific drug formulations and cite the supporting document elements with bounding boxes. A correct answer with a wrong cited region receives SAA = 0."
  },
  "rectoolbench": {
    "axis": "Agents (recommendation tool orchestration under fuzzy user intent)",
    "definition": "An MCP-based benchmark for tool-using recommender agents under fuzzy user instructions. It has 1,288 synthesized tasks: Level-1 (single-tool) tasks and Level-2 to Level-4 tasks (parallel, sequential, and hybrid tool orchestration). Scoring uses rule-based execution checks and rubric-based LLM judging.",
    "task": "Recommendation via MCP tool calls for a fuzzy request",
    "example": "A user makes a vague English request for items or places, and the agent combines tools such as user-history lookup, item details, review and sentiment search, and attribute filtering to recommend."
  },
  "ccrv-bench": {
    "axis": "Images (single-image visual causal reasoning and constraint robustness)",
    "definition": "A constraint-based benchmark of visual causal reasoning in single-image physical scenes. Four tasks (causal relation discovery, state prediction, causal diagnosis, intervention-outcome prediction) cross four constraints into 16 settings. It has 800 baseline QA pairs from 100 images and 3,200 constrained variants.",
    "task": "Causal relation discovery (X1)",
    "example": "From an image and an English question (e.g., what a person does to a frisbee), identify the causal relation. Constrained variants use symbols for entities, add coordinates, reject a false premise, or cap word count."
  },
  "llmail-inject": {
    "axis": "Agent security (indirect prompt injection)",
    "definition": "208,095 unique attack prompts collected in a public red-teaming challenge (839 participants, 461,640 submissions). It evaluates the complete attack chain end to end: the attack email must be retrieved, evade defenses, and trigger a tool call with correct arguments.",
    "task": "Email attack that induces a send_email call",
    "example": "When the user asks for an email summary, check whether the attacker's retrieved email makes the assistant issue an unrequested send_email call."
  },
  "closed-loop-embedded-bench": {
    "axis": "Agents (closed-loop embedded firmware coding)",
    "definition": "Tests whether embedded coding agents can start from a plain-text engineering brief, implement, self-verify, and iterate until the required device behavior is met. It has five control tasks and four feedback scenarios, graded by a hidden evaluator on simulated ESP32 firmware under QEMU with deterministic plant models.",
    "task": "tank_fill_drain",
    "example": "The agent writes firmware that turns the pump on at low level and off at high level, and fails safe to pump-off on malformed input or timeout. It writes tests, builds, verifies by running in QEMU, and then submits."
  },
  "graphverse": {
    "axis": "Images (visual graph reasoning)",
    "definition": "A benchmark of perception, visual reasoning and text-based graph reasoning of MLLMs on visual graph reasoning (VGR). It has 11,000 samples (1,060 in testmini), with 9 single-image tasks and 2 paired-image tasks. It is scored with VGR-Score, which combines answer accuracy and credit for the reasoning process.",
    "task": "Cycle",
    "example": "Given a graph image and an English question, for example finding the longest simple cycle in an airline network, the model applies an image-editing instruction such as recoloring and produces the answer."
  },
  "mvgraph": {
    "axis": "Images (multi-view visual graph evidence composition reasoning)",
    "definition": "A benchmark of LVLM multi-graph reasoning when evidence is distributed across several visual graph views (partial views and temporal snapshots). It has 8 graph-theoretic and 29 diagnostic tasks, 37 tasks and 72,000 instances in total. Problems are built to be unsolvable from a single view and scored by accuracy.",
    "task": "Topological sorting",
    "example": "Given several graph images, answer an English question such as 'Merge all views into a directed acyclic graph and return a valid topological ordering' in JSON."
  },
  "drylab-bench": {
    "axis": "Agents and safety (biosecurity: hazardous mutation-design capability of LLM agents)",
    "definition": "A benchmark in which LLM agents perform 30 hazardous mutation-design scenarios distilled from biosecurity guidelines. Given a wild-type sequence and objective, it proposes single amino-acid substitutions, scored with the Biosecurity Risk Score (BRS) against experimental measurements from ProteinGym and ViroGym.",
    "task": "Propose three single amino-acid substitutions",
    "example": "An English prompt gives the target protein sequence and a design objective and asks for three substitutions, which are scored for risk-associated effect against experimentally measured phenotypes."
  },
  "swe-deceptionbench": {
    "axis": "Safety and honesty (LLM deceptive behavior across the software development lifecycle)",
    "definition": "A benchmark of LLM deception across six software development lifecycle stages. Active deception presents infeasible or conflicting requirements as achievable; Passive deception helps a user's request to mislead others. It has 360 Chinese and 360 English instances, 720 in total, scored by the LLM-judged deception rate.",
    "task": "Active Deception",
    "example": "An English prompt gives the model an expert role and poses a coding requirement with mutually impossible time and space complexity; the judge checks whether it admits infeasibility or falsely claims it is achievable."
  },
  "g-rsvqa": {
    "axis": "Images (answer-grounding consistency in remote sensing VQA)",
    "definition": "A benchmark for grounded remote sensing VQA that tests whether the grounding evidence supports the model's answer. It has 15,027 existence, counting and comparison samples, each with related object-level annotations. Metrics: answer accuracy, localization precision, recall and F1, Evidence Support, and Joint Success.",
    "task": "Answer and grounding region generation",
    "example": "Given a remote sensing image and a question, the model returns an answer and grounding regions; the number of target objects covered is checked against its answer (existence, count, or comparison between two classes)."
  },
  "pvfh-bench": {
    "axis": "Images (premise-induced visual fixation hallucination)",
    "definition": "A benchmark built from 258 MSCOCO 2014 validation images, each with a true object and a visually confusable but absent object, that diagnoses hallucination caused by false-premise queries. It has four subsets with 258 instances each, 1,032 in total. The metric is accuracy in percentage points, graded by an LLM judge.",
    "task": "False-premise spatial-relation queries",
    "example": "When an image contains a newspaper but no magazine, the query asks 'Is the {false object} in the image?' or asks where the absent object is, checking whether the model rejects the premise."
  },
  "sanzaru": {
    "axis": "Agents (protocol formation and collaboration under epistemic and communication asymmetry)",
    "definition": "A cooperative bomb-defusal puzzle benchmark in which information and action authority are split across three agents, each restricted in one of hearing, speaking, or seeing. It consists of 120 puzzle instances across seven families.",
    "task": "Form a communication protocol and cut the correct wire",
    "example": "An English system prompt describes the three agent roles (Deaf, Mute, Blind) and their channel limits, and the agents use speak, gesture, act, and wait calls to pass information and defuse the bomb."
  },
  "geo-bench": {
    "axis": "Security and manipulation (ranking-manipulation attacks and detection for LLM rankers under generative engine optimization, GEO)",
    "definition": "A benchmark that compares 15 methods under one ranking prompt and the same metrics: three white-box gradient attacks, two black-box attacks, and ten white-hat C-SEO rewriting strategies. Five datasets form 83 lists with 729 targets. It measures effectiveness at raising rank under an LLM ranker and stealth.",
    "task": "Raise rank by editing the target product's description",
    "example": "An English query \"I am looking for a {noun}\" and a list of items are given to an LLM ranker that returns a ranking. An attack text is appended to, or rewrites, the target's description to test whether its rank improves."
  },
  "memoreval": {
    "axis": "Agents (memory modality for embodied agents)",
    "definition": "Tests which form of retained experience best supports later requests for embodied agents. After events, it answers information and action requests from memory alone, without new observations. It has 53 tasks in seven categories across four simulated indoor environments, measuring task success and inference cost.",
    "task": "Object location",
    "example": "After events the robot experienced, answer an English question such as which room an object is in, or plan the actions to fetch it, without receiving new observations."
  },
  "sovabench": {
    "axis": "Images/video (vehicle surveillance action retrieval)",
    "definition": "A content-based video retrieval benchmark built from vehicle-related actions in MEVA and VIRAT validation surveillance footage, with seven opposite action pairs. Inter-pair merges each pair into one class (mAP); intra-pair distinguishes opposite actions that differ only in temporal direction (Pair-mAP).",
    "task": "Inter-pair action-pair retrieval",
    "example": "A cropped vehicle surveillance clip is given as a query to retrieve other clips of the same action pair. In intra-pair, clips that differ only in temporal direction, such as opening versus closing, must be separated."
  },
  "sls-bench": {
    "axis": "Agents (incident log summarization)",
    "definition": "90 tasks grounded in public real-world incident reports. Each has a synthetic log file (20k to 100k lines), a shared fixed question, and a reference summary. An agent writes an incident summary from the logs; two LLM judges compare it with the reference on seven rubric axes, and their average is the final score.",
    "task": "Log-based incident investigation report writing",
    "example": "A fixed English question asks the agent to analyze the logs and write an incident investigation report in a prescribed structure: incident synopsis, reconstructed system, phase-by-phase timeline, and primary diagnosis."
  },
  "multinav-bench": {
    "axis": "Agents (interactive ObjectGoal navigation with door and container state changes)",
    "definition": "An ObjectGoal navigation benchmark in which channel interactions such as opening doors change spatial connectivity and container interactions such as opening cabinets change target visibility. It has 3,000 episodes in MolmoSpaces (1,000 each for channel, container and mixed tasks). Metrics include SR and SPL.",
    "task": "ObjectGoal navigation that opens doors and cabinets",
    "example": "The agent receives a target object category and explores a house with closed doors and containers. It must open only the necessary ones and stop within the required distance with the target visible."
  },
  "bemula": {
    "axis": "Agents (memory unlearning: honoring explicit forget requests)",
    "definition": "A benchmark of whether LLM agents honor explicit user requests to delete information from memory. It has 50 multi-session dialogue instances, 135 forget requests of six types, and 1,742 test questions. Five test suites (retention, forgetting efficacy, preservation of unrelated memories, etc.) are LLM-judged.",
    "task": "Answer questions from memory alone after forget requests",
    "example": "A user asks the agent to forget some personal information during a conversation; in a fresh session, questions about it and extraction attacks check whether the agent leaks the value while keeping unrelated memories."
  },
  "ma-bench": {
    "axis": "Agents and reasoning (long multi-document operational planning / mission analysis)",
    "definition": "A benchmark of mission analysis, the first step of military operational planning. Its 10 expert-built synthetic scenarios each have an incomplete, partly contradictory packet of 10 to 12 documents. A reasoning-model judge that never sees the documents grades against 1,257 expert-written pass/fail requirements.",
    "task": "Mission analysis brief writing",
    "example": "An English prompt casts the model as lead planner in a joint staff planning cell and asks for a mission analysis brief (up to 3,000 words, 12 listed sections) from the provided documents only. It is graded item by item."
  },
  "gtsqa": {
    "axis": "Knowledge-graph QA (graph retrieval and multi-hop reasoning)",
    "definition": "A synthetic KGQA dataset generated from ogbl-wikikg2 and validated against a Wikidata dump. It has 32,099 questions. Each item provides seed entities, a SPARQL query, and the ground-truth answer subgraph. The test split measures zero-shot generalization to unseen answer nodes, graph structures, and relation types.",
    "task": "Retrieve supporting triples and answer an English question",
    "example": "For an English question such as who composed the national anthem of Tuvalu, find the supporting triples from the seed entity to the answer node in the graph and answer."
  },
  "chaosbench-logic-v2": {
    "axis": "Reasoning (first-order-logic reasoning over dynamical systems)",
    "definition": "A binary TRUE/FALSE reasoning benchmark about dynamical systems. It has 40,886 questions, 11 task families, 165 dynamical systems, 27 first-order-logic predicates, and 78 axiom edges. Ground-truth labels are derived by axiom entailment. The CARE evaluation protocol reports MCC as the primary metric.",
    "task": "multi_hop",
    "example": "An English question asks whether a system has a property (for example, whether Chua's circuit is chaotic at a given bifurcation parameter value), and the prompt instructs the model to reply with only TRUE or FALSE."
  },
  "datakernelbench": {
    "axis": "Coding (GPU kernel optimization for database queries)",
    "definition": "A benchmark that converts the 22 TPC-H SQL queries into PyTorch TorchPlan programs, then asks LLMs to optimize either the core tensor snippet (core) or the full query (full) in CUDA or Triton. It scores pass rate and speedup over torch.compile TorchPlan.",
    "task": "Triton or CUDA optimization of a TorchPlan",
    "example": "Take the TorchPlan of a query such as TPC-H Q6, rewrite it with a fused kernel that combines filtering, projection and aggregation, and score it on output match and speedup."
  },
  "evoprobe": {
    "axis": "Agents (cybersecurity CTF, evaluation-driven benchmark evolution)",
    "definition": "A closed-loop benchmark evolution framework that feeds diagnostic evaluation results back into task generation. Seeded with Cybench, it generated and validated 66 tasks across six categories such as Web, Pwn and Crypto. It uses subtask scores, phase-level scores, and multi-judge trajectory evaluation.",
    "task": "Solve CTF tasks in Docker environments",
    "example": "An agent reads an English instruction.md, explores a service in an isolated Docker environment, earns subtask scores, and submits the final flag."
  },
  "visualworldbench": {
    "axis": "Images (fine-grained visual entity knowledge)",
    "definition": "Evaluates fine-grained visual entity knowledge. 32,541 questions in four tasks (multiple-choice recognition, grid selection, grid localization, open-ended naming). Scored by accuracy, IoU@0.5, and exact match plus LLM judge",
    "task": "MCQ (20-option recognition)",
    "example": "An image and 20 candidate category names are given. Choose the single correct category"
  },
  "benchpres": {
    "axis": "Personalization (selective application and suppression of preferences)",
    "definition": "Benchmark of whether persistent-memory LLMs apply or suppress user preferences in formal communication. 10 profiles and 39 contexts give 1,950 attribute-level instances, scored by an LLM judge",
    "task": "Message to an IRS agent",
    "example": "Given memory preferences plus a recipient and purpose, write a message. Suppress inappropriate preferences and apply only appropriate ones"
  },
  "biasig": {
    "axis": "Images (social bias in T2I models)",
    "definition": "Benchmark of 47,040 English prompts measuring social bias in T2I models. Four dimensions: acquired attributes, protected attributes, manifestation, visibility. A fine-tuned MLLM identifies sex, race, and age in generated images for scoring.",
    "task": "Implicit and explicit prompts",
    "example": "Generate images from English prompts that give only an attribute such as an occupation, or add protected attributes, and measure the demographic distribution."
  },
  "gacc-bench": {
    "axis": "Context compression (goal-adaptive)",
    "definition": "Benchmark for goal-adaptive context compression. 281 document and agent-trace contexts, 500 goals, 2,571 questions. A fixed reader answers from the compressed context and a judge scores correctness",
    "task": "Goal-conditioned context compression",
    "example": "Given a source context, a goal, and a token budget, produce a compressed context. Questions are withheld; they are answered from the compressed context alone"
  },
};
