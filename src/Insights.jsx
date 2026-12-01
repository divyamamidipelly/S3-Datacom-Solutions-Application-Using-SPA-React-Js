import { useState } from "react";

const articles = [
  {
    category: "TECHNOLOGY INSIGHT",
    type: "Technology Insight",
    title: "Useful AI starts with strong foundations.",
    description: "A practical framework for moving from an AI idea to an accountable production system."
  },
  {
    category: "TECHNOLOGY INSIGHT",
    type: "Technology Insight",
    title: "From automated tasks to connected operations.",
    description: "Why the next generation of intelligent systems will connect workflows rather than just automate individual tasks."
  },
  {
    category: "PROJECT KNOWLEDGE",
    type: "Project Knowledge",
    title: "Building products around real problems.",
    description: "How listening, testing and learning can help teams build products people actually use."
  }
];

export default function Insights() {
  const [filter, setFilter] = useState("All insights");

  const filtered = filter === "All insights"
    ? articles
    : articles.filter(article => article.type === filter);

  return (
    <>
      <section className="insights-page">
        <div className="insights-hero">
          <p className="eyebrow">INSIGHTS · SIGNALS AND THINKING</p>
          <h1>Ideas for a simpler,<br /><span>smarter everyday.</span></h1>
          <p>Technology articles, practical product thinking and delivery guidance from the S3 team.</p>
        </div>

        <div className="insights-heading">
          <h2>Thinking in progress.</h2>
          <p>Practical notes from the S3 team on AI, connected operations and building products that work in the real world.</p>
        </div>

        <div className="insight-filters">
          {["All insights", "Technology Insight", "Project Knowledge"].map(item => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={filter === item ? "filter active-filter" : "filter"}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="insight-grid">
          {filtered.map(article => (
            <article className="insight-card" key={article.title}>
              <span>{article.category}</span>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <small>01 Dec 2026 · Read article →</small>
            </article>
          ))}
        </div>
      </section>

      <style>{`
        .insights-page { min-height:100vh; padding:75px 7%; }
        .eyebrow { color:#80c3ff; font-size:10px; letter-spacing:3px; margin-bottom:24px; }
        .insights-hero h1 { font-size:clamp(38px,6vw,67px); line-height:1.1; }
        .insights-hero h1 span { color:#83c5ff; }
        .insights-hero>p:last-child { color:#bdd2ed; font-size:12px; margin-top:20px; }
        .insights-heading { display:grid; grid-template-columns:1fr 1fr; gap:35px; align-items:center; margin-top:95px; }
        .insights-heading h2 { font-size:clamp(26px,4vw,42px); }
        .insights-heading p { color:#c1d4ec; font-size:12px; line-height:1.8; }
        .insight-filters { display:flex; flex-wrap:wrap; gap:9px; margin:28px 0; }
        .filter { background:transparent; border:1px solid rgba(131,189,255,.3); color:#c8ddf6; border-radius:22px; padding:10px 15px; font-size:10px; }
        .active-filter { background:#247fdb; color:white; }
        .insight-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:15px; }
        .insight-card { padding:24px; min-height:220px; border:1px solid rgba(130,187,255,.3); border-radius:12px; background:rgba(35,95,163,.22); }
        .insight-card span { color:#8dcaff; font-size:9px; letter-spacing:2px; }
        .insight-card h3 { font-size:19px; margin:22px 0 12px; }
        .insight-card p { color:#bfd2e9; font-size:12px; line-height:1.7; }
        .insight-card small { display:block; color:#87bfff; margin-top:20px; font-size:10px; }
        @media(max-width:650px) { .insights-heading,.insight-grid { grid-template-columns:1fr; } }
      `}</style>
    </>
  );
}