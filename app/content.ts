export type LinkKind = "github" | "site" | "space" | "model" | "release" | "hf";

export type ProjectLink = { kind: LinkKind; label: string; href: string };

export type Category = "music" | "audio" | "physics" | "data" | "ai" | "tools";

export type Project = {
  name: string;
  type: string;
  category: Category;
  description: string;
  stack: string[];
  links: ProjectLink[];
  visibility?: string;
  // `animated` (an animated WebP) plays in the card; `image` is the still shown when the visitor prefers reduced motion.
  featured?: { image: string; animated?: string; alt: string; fit?: "contain" };
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "music", label: "音樂 AI" },
  { id: "audio", label: "音訊 DSP" },
  { id: "physics", label: "Physics AI" },
  { id: "data", label: "資料網站" },
  { id: "ai", label: "AI 應用" },
  { id: "tools", label: "工具" },
];

const GH = "https://github.com/Hikari-Tsai";
const HF = "https://huggingface.co";
const PAGES = "https://hikari-tsai.github.io";

const github = (repo: string): ProjectLink => ({ kind: "github", label: "GitHub", href: `${GH}/${repo}` });
const site = (path: string, label = "網站"): ProjectLink => ({ kind: "site", label, href: `${PAGES}/${path}/` });
const space = (id: string, label: string): ProjectLink => ({ kind: "space", label, href: `${HF}/spaces/aaatmy/${id}` });
const model = (id: string, label: string): ProjectLink => ({ kind: "model", label, href: `${HF}/aaatmy/${id}` });
const release = (repo: string, label = "下載"): ProjectLink => ({ kind: "release", label, href: `${GH}/${repo}/releases/latest` });

export const projects: Project[] = [
  {
    name: "PIE",
    type: "PHYSICS INFORMS EVERYTHING",
    category: "physics",
    description:
      "以 PhysicsNeMo 與 MCP 串接物理研究流程，協助 AI Agent 整理方程式、查找模型與文獻、處理 CAD／網格輸入，並驗證模型與追蹤實驗。組織內部專案，僅展示已公開的摘要。",
    stack: ["PhysicsNeMo", "MCP", "Research Skills"],
    links: [],
    visibility: "PRIVATE WORK",
  },
  {
    name: "karaoke-battle",
    type: "LOCAL MUSIC AI · LIVE PITCH",
    category: "music",
    description:
      "以 Flutter 與 C++ 原生引擎在本機完成人聲分離、旋律轉譜、即時音高與演唱評分。2.0 加入 Whisper 歌詞對時、合唱模式、伴奏對齊、OBS 歌單與直播應援；對戰功能尚未開放。使用上游預訓練模型，GAME 權重受非商業授權限制。",
    stack: ["Flutter / Dart", "C++ / FFI", "ONNX Runtime"],
    featured: { image: "featured/karaoke-battle.webp", animated: "featured/karaoke-battle-anim.webp", alt: "Karaoke Battle 演唱畫面：捲動音符、即時音高曲線、判定文字與歌詞字幕" },
    links: [
      github("karaoke-battle"),
      site("karaoke-battle"),
      release("karaoke-battle"),
      space("lyrics-aligner", "歌詞對時 Space"),
      space("karaoke-scoring", "演唱評分 Space"),
    ],
  },
  {
    name: "TrackMate",
    type: "AI-ASSISTED PRO TOOLS WORKFLOW",
    category: "music",
    description:
      "結合檔名規則與本機 ONNX 模型（上游 Qwen3-Embedding、Meta PE-AV、Beat This!）辨識 stems，整理軌名、分類與顏色，偵測假立體聲及 BPM。可先試聽再透過 Avid PTSL 匯入 Pro Tools 並核對；Windows 僅有 CI 建置，仍待實機驗證。",
    stack: ["Flutter", "Python / ONNX", "Pro Tools PTSL"],
    featured: { image: "featured/trackmate.webp", animated: "featured/trackmate-anim.webp", alt: "TrackMate 辨識示範：拖入音檔後逐軌辨識，列出建議軌名、分類、顏色、信心度與 BPM" },
    links: [github("TrackMate"), release("TrackMate"), space("pe-av-instrument-recognition", "樂器辨識 Space")],
  },
  {
    name: "Hugging Face Spaces",
    type: "BROWSER MUSIC AI · ONNX MODELS",
    category: "music",
    description:
      "12 個靜態 Space，在瀏覽器內做 BPM、調性、歌聲轉 MIDI、歌詞對時、伴奏分離比較與演唱評分，音檔不上傳。多數模型是上游作品的 ONNX 轉換或鏡像並註明出處；GAME、Essentia 權重限非商業使用。",
    stack: ["ONNX Runtime Web", "WebGPU / WASM", "Model Cards"],
    links: [
      { kind: "hf", label: "HF 個人頁", href: `${HF}/aaatmy` },
      { kind: "space", label: "全部 Spaces", href: `${HF}/spaces/aaatmy` },
      { kind: "model", label: "全部模型", href: `${HF}/aaatmy/models` },
      space("separation-compare", "伴奏分離比較"),
      space("backing-align", "伴奏對齊"),
      space("world-voice-changer", "WORLD 變聲"),
      space("vocal-range-test", "音域測試"),
    ],
  },
  {
    name: "ktv-charts",
    type: "KARAOKE CHART DATA · DAILY",
    category: "data",
    description:
      "每日彙整台灣與日本 KTV、KKBOX 及 VTuber 翻唱排行，補上試聽、ISRC 出版資訊、BPM、曲風標籤與副歌音域。BPM 與標籤為模型對 30 秒試聽的估計；與各平台無關，Essentia、GAME 權重限非商業使用。",
    stack: ["Python", "GitHub Actions", "ONNX"],
    featured: { image: "featured/ktv-charts.webp", alt: "KTV 點歌排行榜網站：好樂迪國語點播排行，含 BPM、副歌音域與試聽連結" },
    links: [github("ktv-charts"), site("ktv-charts"), space("essentia-music-tagger", "曲風標籤 Space")],
  },
  {
    name: "duet-arranger",
    type: "LYRICS ML · DUET SPLITTING",
    category: "music",
    description:
      "把獨唱歌詞分成 A／B／合唱三部並匯出 KTV 字幕，以自行訓練的梯度提升樹搭配動態規劃平衡兩人演唱時間。只看歌詞與時間、不看音高；與原唱分配的一致度有限，訓練資料不公開。",
    stack: ["scikit-learn", "ONNX", "Dynamic Programming"],
    featured: { image: "featured/duet-arranger.webp", alt: "對唱分配器網站：範例歌詞分成 A／B／合唱，顯示兩人秒數與換人次數" },
    links: [github("duet-arranger"), site("duet-arranger"), space("duet-arranger", "HF Space"), model("duet-arranger", "模型")],
  },
  {
    name: "Semitone",
    type: "MUSIC THEORY · MICROTONAL",
    category: "music",
    description:
      "依 LΛMPLIGHT 的 Shasavistic 樂理產生和弦進行，可用純律、41edo 或 12edo 試聽，匯出含 pitch bend 的 MIDI，並說明 12 平均律樂器的彈法。非官方實作，理論歸原作者，商業使用需先聯繫原作者。",
    stack: ["JavaScript", "Tone.js", "MIDI"],
    featured: { image: "featured/semitone.webp", alt: "Semitone 網站：和弦進行參數設定與 Shasavistic 進行圖" },
    links: [github("Semitone"), site("Semitone")],
  },
  {
    name: "svs-video",
    type: "SINGING SYNTH · LYRIC VIDEO",
    category: "music",
    description:
      "把 OpenUtau 專案（.ustx）與匯出的人聲自動做成鋼琴捲簾、唱法 F0 曲線與逐字卡拉 OK 歌詞影片，含分軌混音與人聲殘響，以 HyperFrames 與 FFmpeg 輸出橫式或直式 MP4，也提供網頁介面。目前只在 macOS 上測試。",
    stack: ["Node.js", "HyperFrames / GSAP", "FFmpeg"],
    featured: { image: "featured/svs-video.webp", animated: "featured/svs-video-anim.webp", alt: "svs-video 輸出畫面：鋼琴捲簾音符、發光的唱法曲線與逐字填色的日文歌詞" },
    links: [github("svs-video")],
  },
  {
    name: "plugin-analyzer",
    type: "AUDIO PLUG-IN MEASUREMENT",
    category: "audio",
    description:
      "量測 VST3／AU 外掛的頻率響應、THD／IMD、aliasing、動態、殘響與 CPU，並提供 CLI 與 MCP 介面。依公開 DSP 方法撰寫；二進位檔含 JUCE（AGPLv3），AAX 未簽署，部分動態量測為近似值。",
    stack: ["C++20 / JUCE", "DSP Measurement", "MCP"],
    featured: { image: "featured/plugin-analyzer.webp", animated: "featured/plugin-analyzer-anim.webp", alt: "Plugin Analyzer 量測流程示意動畫：測試訊號同時送進兩條插件 chain，頻譜與 THD 並排比較", fit: "contain" },
    links: [github("plugin-analyzer"), release("plugin-analyzer")],
  },
  {
    name: "HT-76",
    type: "FET COMPRESSOR · AUDIO PLUG-IN",
    category: "audio",
    description:
      "基於 JUCE 與開源 fetcomp-dsp 核心開發 1176 風格壓縮器，提供 Rack／Dynamic 介面、電平計量與參數自動化。Rev H 為未經實機校準的實驗模型，AAX 發行與宿主驗證仍有限制。",
    stack: ["C++ / JUCE", "FET DSP", "VST3 / AU / AAX"],
    featured: { image: "featured/ht-76.webp", animated: "featured/ht-76-anim.webp", alt: "HT-76 Rev D Dynamic 介面：輸入、輸出與增益衰減波形，電平表與 Attack／Release、Ratio 控制", fit: "contain" },
    links: [github("HT-76"), release("HT-76")],
  },
  {
    name: "HT-1B",
    type: "PHYSICS AI · AUDIO MODELING",
    category: "physics",
    description:
      "研究 CL 1B 縮減電路求解與 PhysicsNeMo 參數辨識，並以公開 CL-1B 資料集訓練 S4／S6 + Temporal FiLM 神經音訊模型。單一 seed、自訂切分下 S6 較佳；加入電路 PINN 後對未見設定泛化不足，尚不宣稱整機復刻或即時外掛效能。",
    stack: ["PhysicsNeMo", "PyTorch", "PINN / SSM"],
    links: [
      github("HT-1B"),
      site("HT-1B", "研究網站"),
      model("cl1b-s6-tfilm-onnx", "S6 模型"),
      model("cl1b-s6-tfilm-pinn-onnx", "S6 + PINN 模型"),
    ],
  },
  {
    name: "music-detection",
    type: "MUSIC ANALYSIS · KEY & TEMPO",
    category: "music",
    description:
      "整合 Beat This!、S-KEY 與 GAME，分析 BPM、拍號、調性與歌聲音高，支援片段試聽及 Tempo + Lead Vocal MIDI 匯出。瀏覽器模式音訊不上傳；GAME 權重限非商業使用。",
    stack: ["ONNX", "WebGPU / WASM", "Vocal MIDI"],
    featured: { image: "featured/music-detection.webp", alt: "Key & Tempo 網站首頁：音訊上傳區與 BPM、拍號、調性分析結果面板" },
    links: [
      github("music-detection"),
      site("music-detection"),
      space("bpm-detector", "BPM Space"),
      space("key-detector", "調性 Space"),
      space("pitch-to-midi", "歌聲轉 MIDI Space"),
    ],
  },
  {
    name: "JS_Inflator",
    type: "AUDIO DSP · CUSTOMIZED FORK",
    category: "audio",
    description:
      "基於 JS Inflator 開源核心，維護 AAX 適配、音訊電平表同步、跨平台建置與回歸測試。macOS AAX 已通過 PACE 簽章驗證，尚未實測標準版 Pro Tools；Windows 目前提供 VST3。",
    stack: ["C++", "VST3 / AUv2 / AAX", "VSTGUI", "CMake"],
    links: [github("JS_Inflator"), release("JS_Inflator")],
  },
  {
    name: "ai-interview",
    type: "RECALL · MULTILINGUAL KNOWLEDGE",
    category: "ai",
    description:
      "將上游 Outcome School 面試題庫整理成中、英、日文學習卡，保留原始來源與 AI 輔助解答，透過 GitHub Actions 增量更新。AI 解答可能有誤，許多題目仍待補；以 Astro／TypeScript 建立靜態網站。",
    stack: ["Astro", "TypeScript", "Structured Outputs"],
    featured: { image: "featured/ai-interview.webp", alt: "Recall AI 面試題卡網站：主題篩選、598 道題目與第一題的題卡" },
    links: [github("ai-interview"), site("ai-interview")],
  },
  {
    name: "software-salary",
    type: "SALARY DATA · CAREER INSIGHT",
    category: "data",
    description:
      "整理社群自填的台灣軟體工程師薪資問卷，依年資、職務與公司類型比較年薪分布，並提供公司排行與面試建議。資料匿名且未經查證，排行是本站自訂權重，不代表公司優劣。",
    stack: ["React / TypeScript", "Python ETL", "Data Viz"],
    featured: { image: "featured/software-salary.webp", alt: "軟工薪資透視網站首頁：台灣軟體工程師年薪中位數與百分位分布" },
    links: [github("software-salary"), site("software-salary")],
  },
  {
    name: "ai-career",
    type: "AI JOB RADAR · DAILY",
    category: "data",
    description:
      "每天從各公司官方招募頁抓取台灣 AI／ML／LLM 職缺，以關鍵字規則加上選用的 LLM 分類排序。不繞過反爬蟲，無法抓取的公司只保留招募頁連結；分數僅供篩選參考。",
    stack: ["Python", "LLM Classification", "GitHub Pages"],
    links: [github("ai-career"), site("ai-career")],
  },
  {
    name: "ai-werewolf",
    type: "LLM PARTY GAME",
    category: "ai",
    description:
      "反向圖靈測試派對遊戲：真人與 AI 玩家在同一聊天室對話，每輪投票放逐疑似 AI 的人。以 FastAPI／WebSocket 本機架設，需自備 Claude 或 OpenAI API 金鑰，每房設有花費上限。",
    stack: ["FastAPI", "WebSocket", "LLM Agents"],
    links: [github("ai-werewolf")],
  },
  {
    name: "qlib-tw",
    type: "QUANT RESEARCH · EXPERIMENT",
    category: "data",
    description:
      "以 Microsoft Qlib（Alpha158）與 LightGBM 每日排序台股成交量前 100 檔在多個週期的相對表現，並追蹤樣本外結果。排序能力偏弱，績效未計手續費；僅供研究，非投資建議。",
    stack: ["Qlib", "LightGBM", "GitHub Actions"],
    links: [github("qlib-tw"), site("qlib-tw")],
  },
  {
    name: "auto-mr",
    type: "DEVELOPER AUTOMATION",
    category: "tools",
    description:
      "集中管理多個 GitHub 專案的 staging → main 流程，自動建立或沿用 PR，依各專案的 CI、review 與分支保護條件推進合併。",
    stack: ["TypeScript", "GitHub API", "GitHub Actions"],
    links: [github("auto-mr")],
  },
  {
    name: "web-pinn",
    type: "PRIVATE PHYSICS AI",
    category: "physics",
    description: "為物理資訊神經網路（PINN）應用開發前端展示介面，整理模型操作與結果呈現流程。",
    stack: ["HTML", "PINN", "Scientific ML"],
    links: [],
    visibility: "PRIVATE WORK",
  },
  {
    name: "rag",
    type: "PRIVATE KNOWLEDGE AI",
    category: "ai",
    description: "整合文件處理、語意搜尋與 LLM 回答流程，讓企業內部知識可供檢索，並保留回答的來源脈絡。",
    stack: ["Python", "RAG", "LLM"],
    links: [],
    visibility: "PRIVATE REPO",
  },
  {
    name: "dc-manager",
    type: "AI × DISCORD",
    category: "ai",
    description: "以 LLM 協助 Discord 內容審核、話題整理與頻道分析，支援繁體中文的社群管理流程。",
    stack: ["Python", "LLM", "Discord API"],
    links: [github("dc-manager")],
  },
  {
    name: "twitch-bot",
    type: "CREATOR AI",
    category: "ai",
    description: "以 LLM 與實況主人設設定回覆 Twitch 聊天室，結合對話脈絡、回覆規則與冷卻控制，支援直播互動。",
    stack: ["Python", "LLM", "Twitch"],
    links: [github("twitch-bot")],
  },
  {
    name: "opencart-newebpay",
    type: "COMMERCE",
    category: "tools",
    description: "開發 OpenCart 藍新金流支付模組，串接購物網站的付款流程與交易回應。",
    stack: ["PHP", "OpenCart", "Payment API"],
    links: [github("opencart-newebpay")],
  },
];

export const skills: [string, string][] = [
  ["AUDIO & DSP", "C++ 音訊處理、FET 壓縮器整合、oversampling、立體聲分析、電平計量與回歸測試"],
  ["MUSIC ANALYSIS", "人聲分離、旋律轉譜、即時 F0、BPM／調性分析、歌詞對時、Tempo + Vocal MIDI、ONNX"],
  ["MUSIC & VOICE AI", "符號音樂生成、可編輯多軌音樂、SVS 歌聲合成、模型訓練與音樂製作流程"],
  ["PHYSICS & RESEARCH", "PhysicsNeMo、PINN、電路參數辨識、MCP、模型驗證與可追溯研究流程"],
  ["AUDIO PLUG-INS", "JUCE、VSTGUI、VST3／AU／AAX 整合、CMake、跨平台封裝、簽署驗證與外掛量測"],
  ["DAW WORKFLOWS", "Pro Tools PTSL、stem 辨識與命名、假立體聲偵測、mono 轉換與 tempo map 匯入"],
  ["DESKTOP & INFERENCE", "Flutter／Dart、C++ FFI、Python 引擎、ONNX Runtime、本機模型管理與桌面應用封裝"],
  ["BROWSER INFERENCE", "ONNX 模型轉換與一致性校驗、WebGPU／WASM、Hugging Face Spaces 與模型卡授權標示"],
  ["NEURAL AUDIO", "PyTorch、S4／S6 狀態空間模型、Temporal FiLM、分離模型微調與音訊訓練流程"],
  ["KNOWLEDGE SYSTEMS", "RAG、Agent 工作流程、結構化輸出、來源追溯、多語系知識內容與增量更新"],
  ["DATA PRODUCTS", "排程爬蟲、GitHub Actions 每日更新、排行與薪資資料整理、靜態資料網站"],
  ["WEB & AUTOMATION", "TypeScript、JavaScript、Python、FastAPI、WebSocket、Web Worker 與 PR 自動化"],
  ["CREATOR SYSTEMS", "獨立音樂創作、藝人／VTuber 合作、Discord / Twitch Bot、直播互動與 OBS 疊加"],
  ["COMMERCE", "OpenCart 模組、藍新金流串接、購物車與後台營運流程"],
  ["AIoT", "智慧音箱、嬰兒哭聲辨識、聲音事件與裝置動作整合"],
];

export type Experience = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  links?: ProjectLink[];
};

export const experience: Experience[] = [
  {
    code: "PIE",
    title: "PIE 物理研究 Agent",
    description: "開發 PhysicsNeMo MCP 橋接與研究 Skills，串起物理問題形式化、模型與文獻查找、CAD／網格處理，以及模型驗證與實驗追蹤。此處僅呈現公開自介已揭露的能力範圍。",
    tags: ["PhysicsNeMo", "MCP", "Research Workflow"],
  },
  {
    code: "DAW_TOOLS",
    title: "TrackMate 與 Pro Tools 整合",
    description: "開發 Flutter 桌面介面與 Python 推論引擎，結合規則、文字嵌入與音訊模型辨識音軌。處理立體聲分析、軌名與分類、速度圖匯入，並以 PTSL 讀回結果核對。",
    tags: ["Flutter / Python", "Local ONNX", "Pro Tools PTSL"],
    links: [{ ...github("TrackMate"), label: "TrackMate" }],
  },
  {
    code: "LIVE_PITCH",
    title: "Karaoke Battle 演唱分析",
    description: "以 Flutter／Dart 與 C++ FFI 整合人聲分離、旋律轉譜及即時音高追蹤。開發演唱評分、移調、音符修正、歌詞對時與合唱模式，並加入 OBS 歌單與直播應援；處理本機模型下載、校驗與跨平台封裝。",
    tags: ["C++ / FFI", "Pitch Tracking", "Lyrics Alignment"],
    links: [{ ...github("karaoke-battle"), label: "karaoke-battle" }, site("karaoke-battle")],
  },
  {
    code: "BROWSER_AI",
    title: "瀏覽器音樂 AI 與模型發佈",
    description: "將 Beat This!、S-KEY、GAME、UVR 等上游模型轉成 ONNX 並做一致性校驗，在 Hugging Face 發佈附出處與授權的模型卡及 12 個瀏覽器 Space。另微調 Roformer 去人聲模型，僅以 16 首留出歌曲評測。",
    tags: ["ONNX Conversion", "Hugging Face", "WebGPU / WASM"],
    links: [
      { kind: "space", label: "Spaces", href: `${HF}/spaces/aaatmy` },
      { kind: "model", label: "模型", href: `${HF}/aaatmy/models` },
      model("roformer-instrumental-ft", "Roformer 微調"),
    ],
  },
  {
    code: "MUSIC_ANALYSIS",
    title: "音樂分析與瀏覽器推論",
    description: "整合 Beat This!、S-KEY 與 GAME，處理 Web Worker 推論、模型來源校驗與快取。支援全曲或片段的節拍、調性與歌聲音高分析，匯出 Tempo／Lead Vocal MIDI；瀏覽器模式音訊不離開裝置。",
    tags: ["Music Information Retrieval", "WebGPU / WASM", "Vocal MIDI"],
    links: [{ ...github("music-detection"), label: "music-detection" }, site("music-detection")],
  },
  {
    code: "AUDIO_DSP",
    title: "音訊 DSP 與外掛整合",
    description: "在 JS Inflator 開源核心上進行 AAX 適配與電平表同步修復；另以 JUCE 與 fetcomp-dsp 開發 HT-76 的 Rack／Dynamic 介面、參數自動化與計量，並開發 plugin-analyzer 量測外掛頻響、失真與 aliasing。",
    tags: ["C++ / JUCE", "AAX Integration", "Plug-in Measurement"],
    links: [
      { ...github("JS_Inflator"), label: "JS_Inflator" },
      { ...github("HT-76"), label: "HT-76" },
      { ...github("plugin-analyzer"), label: "plugin-analyzer" },
    ],
  },
  {
    code: "PHY_AI",
    title: "HT-1B 電路與神經音訊建模",
    description: "以 PhysicsNeMo 研究縮減電路的參數辨識與直接求解，另以公開 CL-1B 資料集訓練 S4／S6 + Temporal FiLM 模型並在完整測試切分評估。分開處理物理殘差與資料誤差，不將神經模型等同於 PINN，也不把訓練誤差當成實機還原度。",
    tags: ["PINN / Circuit Solver", "S4 / S6", "Temporal FiLM"],
    links: [{ ...github("HT-1B"), label: "HT-1B" }, model("cl1b-s6-tfilm-onnx", "S6 模型")],
  },
  {
    code: "DATA_SITES",
    title: "每日更新的資料網站",
    description: "以 Python 與 GitHub Actions 排程更新 KTV 排行、AI 職缺、薪資問卷與台股排序實驗，輸出靜態網站。標明資料來源、估計值與限制；不繞過反爬蟲，金融頁面僅供研究。",
    tags: ["Scheduled Scrapers", "GitHub Actions", "Static Data Sites"],
    links: [
      site("ktv-charts", "ktv-charts"),
      site("ai-career", "ai-career"),
      site("software-salary", "software-salary"),
      site("qlib-tw", "qlib-tw"),
    ],
  },
  {
    code: "KNOWLEDGE",
    title: "RAG 與多語系知識工具",
    description: "開發文件處理、知識檢索與 LLM 回答流程。公開專案 Recall 則將上游面試題庫整理為多語系學習卡，保留來源與社群答案，透過增量更新與內容檢查維護 AI 輔助解答。",
    tags: ["RAG / Agents", "Structured Outputs", "Astro / TypeScript"],
    links: [{ ...github("ai-interview"), label: "Recall" }, site("ai-interview")],
  },
  {
    code: "EDGE_AI",
    title: "CES 獲獎 AIoT 智慧音箱",
    description: "參與 CES Innovation Award 獲獎智慧音箱開發，以 AI 偵測與識別嬰兒哭聲，並觸發對應的裝置動作。",
    tags: ["CES Award", "Cry Recognition", "Smart Speaker"],
  },
  {
    code: "MUSIC_GEN",
    title: "Music Gen 模型",
    description: "開發符號表象的音樂生成模型，讓生成結果保留可編輯的音樂結構，並支援多軌分軌，供後續編曲與製作使用。",
    tags: ["Music Generation", "Symbolic Music", "Multi-track"],
  },
  {
    code: "SVS",
    title: "SVS 歌聲合成",
    description: "開發 Singing Voice Synthesizer，負責資料準備、模型訓練與應用整合。曾與 Kimberly、黃明志、芒果醬、VERBAL（m-flo）及 VTuber 多帕合作開發。",
    tags: ["Singing Voice", "Model Training", "Artist Collaboration"],
  },
  {
    code: "E_COMMERCE",
    title: "OpenCart 電商與金流",
    description: "以 OpenCart 架設購物網站並開發客製模組，串接藍新金流，以及物流匯出與後台營運流程。",
    tags: ["OpenCart", "Payment Gateway", "E-commerce Module"],
    links: [
      { ...github("opencart-newebpay"), label: "藍新金流模組" },
      { ...github("opencart-tcat"), label: "黑貓匯出" },
    ],
  },
  {
    code: "DEV_AUTOMATION",
    title: "CI 與多專案發佈自動化",
    description: "開發 auto-mr，集中檢查多個專案的 staging 與 main 差異，自動建立 PR 並等待既有 CI 與審查條件。另為音訊外掛建立跨平台建置、封裝驗證與測試版發佈流程。",
    tags: ["GitHub Actions", "TypeScript", "Release Engineering"],
    links: [{ ...github("auto-mr"), label: "auto-mr" }],
  },
];
