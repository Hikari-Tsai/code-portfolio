# 作品集內容核對紀錄

最近核對日期：2026-12-02（Asia/Taipei）。依 GitHub README、Hugging Face 模型卡／Space 說明、提交紀錄與使用者提供的經歷更新網站文字，不代表重新執行過各專案的產品測試。

## 2026-12-07 精選卡片改用動畫

有 GIF 的 5 個 repo 改用 README 中的 GIF，轉成動態 WebP（`*-anim.webp`，fps 12–15，寬 640–800px），從 2–6MB 降到 0.5–1.1MB，延遲載入。訪客開啟「減少動態效果」時改顯示同一段動畫的靜態影格。music-detection、ktv-charts、duet-arranger、Semitone、ai-interview、software-salary 的 repo 沒有 GIF，維持網站截圖。

| 動畫 | 來源（固定版本） | 靜態影格 |
| --- | --- | --- |
| karaoke-battle-anim.webp | [karaoke-battle @ b22b61f](https://github.com/Hikari-Tsai/karaoke-battle/blob/b22b61f/README.md) `docs/media/sing.gif`（示範歌曲為 Josh Woodward〈Swansong〉，CC BY） | 沿用第 5.4 秒影格 |
| trackmate-anim.webp | [TrackMate @ 30a5e1b](https://github.com/Hikari-Tsai/TrackMate/blob/30a5e1b/README.md) `docs/images/demo-recognise.gif`，裁掉左側 Finder，只留 TrackMate 視窗 | 第 14 秒（辨識完成） |
| ht-76-anim.webp | [HT-76 @ 6b771d4](https://github.com/Hikari-Tsai/HT-76/blob/6b771d4/README.md) `docs/images/dynamic-revd.gif`（Rev D Dynamic 介面） | 第 4 秒 |
| plugin-analyzer-anim.webp | [plugin-analyzer @ 5117fbb](https://github.com/Hikari-Tsai/plugin-analyzer/blob/5117fbb/README.md) `docs/images/measure.gif`。這是 README 的流程示意動畫，不是實際介面錄影，alt 標明「示意動畫」；取代原本的 App 圖示 | 第 5 秒 |
| svs-video-anim.webp | [svs-video @ 3931fa6](https://github.com/Hikari-Tsai/svs-video/blob/3931fa6/README.md) `assets/demo.gif`（原創示範曲） | 沿用第 3 秒影格 |

## 2026-12-06 新增 svs-video

svs-video 於 2026-12-03 公開，晚於 12-02 的爬取，本次補進作品並列為精選（作品 24 項、精選 11 張）。描述依 [README @ 3931fa6](https://github.com/Hikari-Tsai/svs-video/blob/3931fa6eff5e405f9fe4af8684437f937da44080/README.md)：讀 .ustx 的音符、音高與曲速，輸出鋼琴捲簾、F0 唱法曲線與逐字歌詞影片，含分軌音量與 Hall 殘響，以 HyperFrames 與 FFmpeg 輸出 MP4，另有網頁介面。README 寫明只在 macOS + M1 Pro 測試，Windows／Linux 未驗證，卡片照實標註。它是 OpenUtau 的影片渲染工具，不是歌聲合成模型，因此不連到經歷中的「SVS 歌聲合成」卡片。無 GitHub Pages 與 Release，只連 GitHub。

## 2026-12-06 精選作品截圖

作品區精選卡片共 10 張：karaoke-battle、TrackMate、HT-76、plugin-analyzer、music-detection、ktv-charts、duet-arranger、Semitone、ai-interview、software-salary（後 4 項於同日追加）。其餘作品留在可篩選的「更多作品」列表。圖片位於 `public/featured/`，轉為 1200px 寬 WebP 並延遲載入，共約 350KB。

| 圖片 | 來源 |
| --- | --- |
| karaoke-battle.webp | karaoke-battle README 的 `docs/media/sing.gif`，取第 5.4 秒影格（示範歌曲為 Josh Woodward〈Swansong〉，CC BY） |
| trackmate.webp | TrackMate README 的 `docs/images/track_list.png` |
| ht-76.webp | HT-76 README 的 `docs/images/rack.png`（Rev D 黑色 Rack） |
| music-detection.webp | 2026-12-06 截取 https://hikari-tsai.github.io/music-detection/ 首頁 |
| ktv-charts.webp | 2026-12-06 截取 https://hikari-tsai.github.io/ktv-charts/ 首頁（當日排行資料） |
| semitone.webp | 2026-12-06 截取 https://hikari-tsai.github.io/Semitone/ 首頁 |
| ai-interview.webp | 2026-12-06 截取 https://hikari-tsai.github.io/ai-interview/ 首頁 |
| software-salary.webp | 2026-12-06 截取 https://hikari-tsai.github.io/software-salary/ 首頁，等數字動畫結束後擷取（顯示網站當日資料） |
| duet-arranger.webp | 2026-12-06 在 https://hikari-tsai.github.io/duet-arranger/ 按「範例」載入內建歌詞再按「分配」，以該結果畫面重新渲染截圖（首頁未操作時只有空白表單） |
| svs-video.webp | [svs-video README](https://github.com/Hikari-Tsai/svs-video/blob/3931fa6eff5e405f9fe4af8684437f937da44080/README.md) 的 `assets/demo.gif`，取第 3 秒影格（720px 原尺寸，未放大；示範曲為專案自寫的原創曲） |
| plugin-analyzer.webp | plugin-analyzer repo 的 `Resources/icon.png`（App 圖示）。目前沒有公開的介面截圖，有正式畫面後應替換 |

HF Space 頁面截圖只有空白上傳表單，無法呈現功能，因此 Hugging Face Spaces 不列為精選，維持在列表中以連結呈現。桌面 App 與外掛只用 README 中已公開的畫面，不另行製作示意圖。

## 2026-12-02 前端改版與連結

- 作品資料移到 `app/content.ts`，每項作品列出所有公開連結：GitHub、GitHub Pages 網站、最新 Release 下載、相關 HF Space 與 HF 模型。私有作品維持無連結。所有連結於 2026-12-02 以 HTTP 檢查皆回應 200。
- 經歷卡片附上所提作品的連結（含 Roformer 微調模型、opencart-tcat）。
- 作品區提前到第 03 段，新增分類篩選（音樂 AI／音訊 DSP／Physics AI／資料網站／AI 應用／工具），預設顯示全部。
- 導覽列改為 sticky 並加入「經歷」，新增「跳到作品」略過連結。
- HF 模型連結只連到模型頁，不改變先前「多數為上游轉換或鏡像」的說明。

## 2026-12-02 更新

爬取 GitHub（Hikari-Tsai）與 Hugging Face（[aaatmy](https://huggingface.co/aaatmy)）後更新。作品由 14 項增為 23 項，新增 HF Spaces、ktv-charts、duet-arranger、Semitone、plugin-analyzer、software-salary、ai-career、ai-werewolf、qlib-tw；更新 karaoke-battle、TrackMate、HT-1B、ai-interview 描述，新增「瀏覽器音樂 AI 與模型發佈」「每日更新的資料網站」兩項經驗，技能補上 BROWSER INFERENCE 與 DATA PRODUCTS，聯絡區加上 Hugging Face 連結。未引用任何 README 內的準確率、AUC、SDR、ESR、Rank IC 或樣本數。

| 公開來源（固定版本） | 採用內容與邊界 |
| --- | --- |
| [GitHub 個人介紹](https://github.com/Hikari-Tsai/Hikari-Tsai/blob/24216f1d5f08c9c65853876020719bcfd6e2a7be/README.md) | Featured Work 新增 Semitone、ktv-charts、software-salary 與 HF Spaces 連結，作為本次選件依據。 |
| [Hugging Face aaatmy](https://huggingface.co/aaatmy)（2026-12-02 API 快照：12 Spaces、16 Models） | Spaces 均為靜態頁、瀏覽器內推論。多數模型是上游 ONNX 轉換或原樣鏡像（Beat This!、S-KEY、GAME、UVR MDX-Net、SwiftF0、Whisper、Qwen3-Embedding、PE-AV），不寫成自行訓練。GAME 與 Essentia 為 CC BY-NC-SA 4.0。自行訓練／微調的僅 roformer-instrumental-ft（16 首留出歌曲）、cl1b-s6-tfilm（單一設備）與 duet-arranger，經驗卡只提 Roformer 並註明評測範圍。music-detection-enhanced 是鏡像而非訓練成果。backing-align、vocal-range-test 不使用 ML 模型。 |
| [karaoke-battle v2.0.0](https://github.com/Hikari-Tsai/karaoke-battle/blob/6dabc190dad12957e3812c75acbed1a7dfe3cbae/README.md) | 新增 Whisper large-v3 歌詞對時、合唱模式、伴奏對齊、OBS 歌單與直播應援。README 明示對戰按鈕仍未開放，網頁標註「對戰功能尚未開放」。評分不辨識歌詞。 |
| [TrackMate v0.99.11](https://github.com/Hikari-Tsai/TrackMate/blob/30a5e1b35ea8d372350ab5f06141492839084d83/README.md) | 新增試聽與資料夾選項；補上 Qwen3-Embedding、PE-AV、Beat This! 上游出處。Windows 仍僅 CI 建置；不引用 README 首段準確率。 |
| [HT-1B](https://github.com/Hikari-Tsai/HT-1B/blob/add77f5e250b90c4b96e6a750448f2e128c2d00d/README.md)、[S6 研究摘要](https://github.com/Hikari-Tsai/HT-1B/blob/add77f5e250b90c4b96e6a750448f2e128c2d00d/s6/RESEARCH_SUMMARY.md) | S6 在自訂切分、單一 seed 下優於 S4；S6 + PINN 對未見 Threshold 設定泛化較差。資料集為 Riccardo Simionato 的 CL-1B（CC BY-SA 4.0）。不宣稱權重釋出、整機復刻或即時外掛效能。 |
| [ai-interview](https://github.com/Hikari-Tsai/ai-interview/blob/240a78ab94146f6d44b2ba740b5888a0c94b716d/README.md) | 題庫上游為 Outcome School（Apache-2.0）；補上「AI 解答可能有誤、許多題仍待補」。 |
| [ktv-charts](https://github.com/Hikari-Tsai/ktv-charts/blob/62ac8fdab4f57a24ede2bec98404e338fdc02bae/README.md) | 抓取公開排行頁；BPM、標籤、音域為 30 秒試聽的模型估計；與各 KTV、KKBOX、Spotify 等平台無關。 |
| [duet-arranger](https://github.com/Hikari-Tsai/duet-arranger/blob/48455662f8136d31923f86e179bbc1d5c2bda5ba/README.md) | 自行訓練的 GBT + 動態規劃；只用歌詞與時間、不看音高；與原唱分配一致度有限；訓練資料不公開。 |
| [Semitone](https://github.com/Hikari-Tsai/Semitone/blob/e6a44e7c84d5e9b60051f1caf5a317f56ca6e0b5/README.md) | 非官方實作，理論屬 LΛMPLIGHT；MIT 只涵蓋程式碼，商業使用需先聯繫原作者。 |
| [plugin-analyzer](https://github.com/Hikari-Tsai/plugin-analyzer/blob/85798b178b49bcc2eaa7bfd22f5c14316d07c96a/README.md) | 依公開文獻方法撰寫（clean-room 為 README 自述，未另行查證）；二進位含 JUCE（AGPLv3），AAX 未簽署，部分量測為近似值。 |
| [software-salary](https://github.com/Hikari-Tsai/software-salary/blob/5d51d5edd1cf35737eb9fd782a0fc77b3461b522/README.md) | 社群自填、匿名、未經查證；公司排行為自訂權重。README 內樣本數 753／761 前後不一，網頁不寫樣本數。 |
| [ai-career](https://github.com/Hikari-Tsai/ai-career/blob/e073e42b34a66071190c4e9273aa540f8484b6ee/README.md) | 只抓官方招募頁，不繞過反爬蟲；無法抓取者僅列連結；LLM 分類為選用。 |
| [ai-werewolf](https://github.com/Hikari-Tsai/ai-werewolf/blob/07a054459c22a9c75c251ba94f89499297785352/README.md) | 本機架設、需自備 API 金鑰、每房有花費上限；無公開託管服務。 |
| [qlib-tw](https://github.com/Hikari-Tsai/qlib-tw/blob/d07039f7c93b985fcebf0b4ad13fbec1dbd9ddd4/README.md) | 排序能力偏弱、績效未計手續費；網頁保留「僅供研究，非投資建議」，不呈現回測報酬。 |

### 未納入

- warranty-form（群彩保固表單）、megaforce（強力錄音室官網）屬客戶網站，未取得授權前不放入作品集。
- mitake-sms-tool 為私有 repo；megaforce-blog-redirect、Hikari-Tsai.github.io 等為轉址頁。
- music-detection、auto-mr 自上次核對後無功能變動，維持原文。

## 2026-11-02 更新

保留既有版型、3D Piano Roll、Audio Signal Lab、四項榮譽與三張 AWS 認證。本次更新首頁簡介、作品、開發經驗、技能與 metadata，未新增年資、使用者數、模型準確率或效能百分比。

| 公開來源（固定版本） | 採用內容與邊界 |
| --- | --- |
| [GitHub 個人介紹](https://github.com/Hikari-Tsai/Hikari-Tsai/blob/4a371dce817b34e26a2660c864afd6406512d619/README.md) | 個人定位、PIE 的公開摘要。PIE 是 Physics Informs Everything，包含 PhysicsNeMo MCP 橋接、研究 Skills、物理問題形式化、模型／文獻查找、CAD／網格輸入、模型驗證與可追溯實驗。 |
| [TrackMate](https://github.com/Hikari-Tsai/TrackMate/blob/7af2dbf02169cf07745f7bbef858c249feb39114/README.md) | Flutter + Python、本機 ONNX、stem 辨識、假立體聲分析、tempo map 與 Avid PTSL 匯入後核對。文字與音訊模型來自上游；Windows 有 CI 建置但尚待實機驗證，不引用辨識率作一般保證。 |
| [Karaoke Battle](https://github.com/Hikari-Tsai/karaoke-battle/blob/ae356d004bb3f1849c058bff3df397ffe2537be4/README.md) | Flutter／Dart、C++ FFI、本機人聲分離、旋律轉譜、即時 F0、評分、移調、音符修正與回放。使用預訓練模型；GAME 權重受 CC BY-NC-SA 非商業限制，不將專案程式碼 MIT 等同整套產品可自由商用。 |
| [HT-76](https://github.com/Hikari-Tsai/HT-76/blob/6b771d480a92bd0bcd175fe0653e447c1e1fc454/README.md) | JUCE／fetcomp-dsp 整合、Rack／Dynamic 介面、計量與自動化。歸屬上游 FET 核心；Rev H 尚未實機校準。保留 AAX 發行與宿主驗證限制，不泛稱所有平台均支援所有格式。 |
| [HT-1B](https://github.com/Hikari-Tsai/HT-1B/blob/e41e31f293a2c6b13b475751576b57b1057a5908/README.md)、[神經音訊流程](https://github.com/Hikari-Tsai/HT-1B/blob/e41e31f293a2c6b13b475751576b57b1057a5908/s6/README.md) | 縮減電路求解／PINN 參數辨識，與 S4／S6 + Temporal FiLM 的資料驅動流程分開。描述訓練程式實作，不宣稱新序列模型已完成訓練、重現論文指標、整機復刻或即時外掛效能。 |
| [music-detection](https://github.com/Hikari-Tsai/music-detection/blob/7627f3f41f1b5990d3e0d1f89146e1c7e8091074/README.md) | 更新為 Beat This!／S-KEY／GAME 整合；支援估計歌聲音高及 Tempo + Lead Vocal MIDI，不再沿用九月初「僅 Tempo」的描述。GAME 權重限非商業；估計音高不代表歌手完整音域，也不保證分離主唱或辨識正確。 |
| [JS_Inflator](https://github.com/Hikari-Tsai/JS_Inflator/blob/fdb04b512814407ab9f077f8f3ad42d5be72ab6f/README.zh-TW.md) | 更新 AAX 狀態：macOS 指定附件已通過 PACE 簽章驗證，仍是本地自簽測試憑證，未公證且標準版 Pro Tools 尚未實測。Windows 未簽署 AAX 附件已下架，現提供 VST3。簽章通過不等於宿主相容性通過。 |
| [Recall / ai-interview](https://github.com/Hikari-Tsai/ai-interview/blob/3684a5646ae048a63f638e4140318b7bb3c0925a/README.md) | Astro／TypeScript 多語系卡片、來源追溯、結構化 AI 解答與增量更新。題庫來自上游，不宣稱題目原創、企業官方答案或所有題目均已作答；模型呼叫發生在內容生成階段。 |

### 組織專案的公開邊界

依使用者要求核對組織專案與 PIE 文件。網頁僅採用上表公開個人介紹已揭露的 PIE 能力，不複製私有 README、內部實驗資訊、服務設定、路徑或組織 repository 連結。PIE、web-pinn、RAG 以不可點擊的 private work 卡片呈現；也不將組織內其他成員的專案列為個人成果。

公開自介與內部文件的 Skills 數量並非同一時間點，因此網頁不寫死數量。新增能力若僅見於內部文件，留待使用者確認可公開範圍後再納入。

## 2026-09-17 歷史紀錄

以下保留先前核對依據；music-detection 與 JS_Inflator 的現況以上方 2026-11-02 更新為準。

- [music-detection README](https://github.com/Hikari-Tsai/music-detection/blob/53f1141/README.md)：Key & Tempo；整合 Beat This! 與 S-KEY，以 Browser ONNX／Local Python 分析 BPM、拍號與調性，支援片段、波形試聽與 MIDI Tempo。瀏覽器路徑使用 Web Worker、WebGPU／WASM、SHA-256 驗證及模型快取。
  - 不宣稱自行原創或訓練 Beat This!／S-KEY；此處呈現的是整合、移植與應用開發。
  - MIDI 匯出是速度與可判定的拍號，不是音符轉錄、和弦辨識或音訊轉 MIDI。
  - 「音訊留在裝置」限定 Browser ONNX 模式；不宣稱初次載入完全離線。
- [JS_Inflator 中文 README](https://github.com/Hikari-Tsai/JS_Inflator/blob/40016bc/README.zh-TW.md)：基於 yg331／Kiriki-liszt 的 JS Inflator，維護 Hikari AAX 適配與跨平台建置；C++、Steinberg VST3 SDK、VSTGUI 與 CMake。
  - Hikari 的工作包含 AAX 整合、電表及 editor 同步修復、音訊／介面回歸測試和 CI 封裝；不將上游 DSP 核心或 oversampling 演算法寫成自行原創。
  - macOS 提供 VST3、AUv2、AAX；Windows 提供 VST3、AAX，不宣稱 Windows AU。
  - AAX 是測試版本，未經 Avid／PACE 簽章，只能用於 Pro Tools Developer。Windows 宿主、automation 錄製、session 重載及 AudioSuite 仍有待驗證。
- [auto-mr README](https://github.com/Hikari-Tsai/auto-mr/blob/1730b68/README.md)：集中管理設定名單中的專案，建立／沿用 staging → main PR，尊重 CI、review 與 branch protection，不宣稱繞過檢查或無條件合併。
- [GitHub 個人介紹](https://github.com/Hikari-Tsai/Hikari-Tsai)：核對資深生成式 AI 研發工程師、音訊外掛開發者與獨立音樂人定位；另核對 Twitch Bot 的人設、上下文、回覆規則與冷卻控制，以及音樂作品集連結。

## 保留的使用者經歷

Music Gen、SVS 及藝人／VTuber 合作、PhysicsNeMo／PINN、RAG、CES 獲獎智慧音箱、OpenCart 與金流來自本任務先前使用者說明。此次不新增未提供的年資、成效數據或合作對象。

四項榮譽、三張 AWS 個人 Credly 驗證連結保持不變。既有 private RAG／web-pinn 只保留已公開的摘要，不加入私有 repo 連結或內部實作細節。

移除首頁寫死的 repository 數量，避免把會變動的數值長期留在靜態文案。沒有新增星數、使用量或模型準確率等行銷數字。
