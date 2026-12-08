import CoreScene from "./core-scene";
import AudioLab from "./audio-lab";
import Image from "next/image";
import ProjectExplorer, { LinkChips } from "./project-explorer";
import { experience, projects, skills } from "./content";

const certifications = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    badgeUrl: "https://www.credly.com/badges/406f8ed0-c2f1-48b9-8fef-21bac421a9e8/public_url",
    imageUrl: "aws-solutions-architect-associate.png",
    description: "具備在 AWS 上設計安全、具韌性、高效能且符合成本效益架構的能力。",
  },
  {
    name: "AWS Certified Machine Learning – Specialty",
    badgeUrl: "https://www.credly.com/badges/b3d97b71-ae01-41a0-bb13-a3bfd11a27ec/public_url",
    imageUrl: "aws-machine-learning-specialty.png",
    description: "具備在 AWS 上建置、訓練、調校及部署機器學習解決方案的專業能力。",
  },
  {
    name: "AWS Certified Data Analytics – Specialty",
    badgeUrl: "https://www.credly.com/badges/354046b5-a2fb-4f22-92a9-eb032d9e1d16/public_url",
    imageUrl: "aws-data-analytics-specialty.png",
    description: "具備以 AWS 資料服務設計、建置、保護及維運分析解決方案的專業能力。",
  },
];

const awards = [
  ["2024", "National Dong Hwa University Distinguished Alumnus"],
  ["2023", "1st TAICCA Cultural Entrepreneurship Accelerator"],
  ["2022", "CES Innovation Award"],
  ["2021", "Taiwan Excellence Award"],
];

const assetBasePath = process.env.GITHUB_PAGES === "true" ? "/code-portfolio" : "";

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#work">跳到作品</a>
      <div className="noise" aria-hidden="true" />
      <header className="nav shell">
        <a className="brand" href="#top" aria-label="Hikari Tsai 首頁">
          HIKARI<span>_</span>TSAI
        </a>
        <nav aria-label="主要導覽">
          <a href="#work">作品</a>
          <a href="#experience">經歷</a>
          <a href="#skills">技能</a>
          <a href="#credentials">成就</a>
          <a href="#contact">合作</a>
        </nav>
        <div className="status"><i /> AVAILABLE</div>
      </header>

      <section className="hero shell" id="top">
        <CoreScene />
        <div className="eyebrow"><span>01</span> AI · AUDIO DSP · MUSIC</div>
        <div className="hero-name">HIKARI TSAI <span>AI & AUDIO ENGINEER · INDEPENDENT MUSICIAN</span></div>
        <h1>
          I BUILD <em>AI & AUDIO</em>
          <br />TOOLS FOR
          <br /><span className="outline">MUSIC.</span>
        </h1>
        <div className="hero-bottom">
          <p>
            我是 Hikari，獨立音樂人與資深生成式 AI 研發工程師。
            開發本機與瀏覽器音樂 AI、Pro Tools 工具與 DSP 外掛，也以 PhysicsNeMo、MCP 與研究 Skills 建立可驗證的物理研究流程。
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">探索作品 <b>↘</b></a>
            <a className="button" href="https://www.linkedin.com/in/hikari-tsai/" target="_blank" rel="noreferrer">查看履歷 ↗</a>
          </div>
        </div>
        <div className="system-line"><span>TAIPEI / GMT+8</span><span>AI · CODE · MUSIC</span><span>SYSTEM ONLINE</span></div>
      </section>

      <section className="manifesto shell" aria-label="專業定位">
        <div className="section-label"><span>02</span> FIELD NOTES</div>
        <div className="manifesto-copy">
          <p>用音樂人的經驗，思考軟體怎麼被使用。</p>
          <h2>訓練模型，也做音樂。<br />關注<span>AI、DSP 與創作流程</span>的每個環節。</h2>
        </div>
      </section>

      <section className="work shell" id="work">
        <div className="section-head">
          <div className="section-label"><span>03</span> SELECTED WORK</div>
          <p>桌面與瀏覽器音樂 AI、Physics AI、每日資料網站與持續維護的工程專案。有公開的 GitHub、網站或 Hugging Face 都附上連結。</p>
        </div>
        <ProjectExplorer projects={projects} basePath={assetBasePath} />
        <div className="all-projects">
          <a href="https://github.com/Hikari-Tsai?tab=repositories" target="_blank" rel="noreferrer">ALL GITHUB REPOSITORIES <span>→</span></a>
          <a href="https://huggingface.co/aaatmy" target="_blank" rel="noreferrer">HUGGING FACE · AAATMY <span>→</span></a>
        </div>
      </section>

      <section className="experience shell" id="experience" aria-label="AI、音訊與音樂開發經歷">
        <div className="section-head">
          <div className="section-label"><span>04</span> AUDIO, MUSIC & AI EXPERIENCE</div>
          <p>音訊軟體、本機推論與物理研究工具。</p>
        </div>
        <div className="experience-grid">
          {experience.map((item, index) => (
            <article key={item.code}>
              <div className="experience-meta"><span>{String(index + 1).padStart(2, "0")}</span><small>{item.code}</small></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.links ? <LinkChips links={item.links} owner={item.title} /> : null}
              <ul className="tag-list">{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="skills shell" id="skills">
        <div className="section-label light"><span>05</span> CAPABILITIES</div>
        <div className="skills-intro">
          <h2>AUDIO.<br /><i>MUSIC.</i><br />ENGINEERING.</h2>
          <p>我用 C++ 處理音訊、以 Flutter 製作桌面工具，將 ONNX 模型接進瀏覽器與 DAW 工作流程。科研應用則結合 PhysicsNeMo、MCP 與實驗追蹤；模型來源、測試條件和未驗證的部分，都需要說清楚。</p>
        </div>
        <div className="skill-grid">
          {skills.map(([title, text], index) => (
            <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="credentials shell" id="credentials">
        <div className="section-head">
          <div className="section-label"><span>06</span> AWARDS & CERTIFICATIONS</div>
          <p>專業能力與創作成果。</p>
        </div>
        <div className="credentials-layout">
          <div className="credential-column awards-column">
            <div className="credential-title"><span>A</span><h2>HONORS<br />& AWARDS</h2></div>
            <div className="award-list">
              {awards.map(([rank, event], index) => (
                <article key={`${rank}-${event}`}><small>0{index + 1}</small><strong>{rank}</strong><p>{event}</p></article>
              ))}
            </div>
          </div>
          <div className="credential-column cert-column">
            <div className="credential-title"><span>C</span><h2>CERTIFICATIONS</h2></div>
            <div className="cert-grid">
              {certifications.map((certification, index) => (
                <a
                  className="cert-card"
                  href={certification.badgeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`在 Credly 驗證 ${certification.name}`}
                  key={certification.name}
                >
                  <span className="cert-index">0{index + 1}</span>
                  <Image
                    src={`${assetBasePath}/${certification.imageUrl}`}
                    alt={`${certification.name} 證書徽章`}
                    width={600}
                    height={600}
                    unoptimized
                  />
                  <h3>{certification.name}</h3>
                  <p>{certification.description}</p>
                  <small>VERIFY ON CREDLY ↗</small>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact shell" id="contact">
        <div className="section-label"><span>07</span> START A CONVERSATION</div>
        <h2>一起開發下一個<br /><span>MUSIC TOOL.</span></h2>
        <AudioLab />
        <p>開放 AI／音訊軟體相關職缺與專案合作：本機音樂 AI、Pro Tools 整合、歌聲合成與 DSP 外掛，也承接 Physics AI、MCP／Agent 與 RAG 工具開發。</p>
        <div className="contact-links">
          <a className="button primary" href="https://www.linkedin.com/in/hikari-tsai/" target="_blank" rel="noreferrer">在 LinkedIn 聯絡我 <b>↗</b></a>
          <a className="button dark" href="https://github.com/Hikari-Tsai" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a className="button dark" href="https://huggingface.co/aaatmy" target="_blank" rel="noreferrer">Hugging Face ↗</a>
          <a className="button" href="https://hikari-tsai.github.io/homepage/" target="_blank" rel="noreferrer">音樂作品 ↗</a>
        </div>
      </section>

      <footer className="shell">
        <a className="brand" href="#top">HIKARI<span>_</span>TSAI</a>
        <p>AI & AUDIO ENGINEER · INDEPENDENT MUSICIAN</p>
        <p>© 2026 HIKARI TSAI</p>
      </footer>
    </main>
  );
}
