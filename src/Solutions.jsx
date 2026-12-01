const capabilities = [
  ["01", "Predict", "Read patterns in behaviour and demand before they happen."],
  ["02", "Personalise", "Make every service and experience feel relevant."],
  ["03", "Automate", "Remove repetitive work and connect processes."],
  ["04", "Optimise", "Find the best route, price and next decision."],
  ["05", "Protect", "Build trust through responsible and secure technology."]
];

const industries = [
  ["COMMUNITY SERVICES & CARE", "Care that knows who needs it, and who can help.", "Connect people with verified providers and useful services."],
  ["FOOD & RETAIL", "Shelves that restock themselves.", "Forecast demand, manage stock and reduce waste."],
  ["REAL VALUE & TRUST", "Farming guided by data, not guesswork.", "Connect producers, markets and supply chains."],
  ["LOGISTICS & MOBILITY", "Every kilometre, optimised.", "Improve routes, delivery and operational visibility."],
  ["FINTECH & TRUST", "Money that is protected the moment it moves.", "Make financial experiences more secure and transparent."],
  ["REAL ESTATE", "Property decisions with full visibility.", "Make property information easier to understand and use."]
];

export default function Solutions() {
  return (
    <>
      <section className="solutions-page">
        <p className="eyebrow">INTELLIGENCE INSIDE EVERY SOLUTION</p>

        <div className="solution-heading">
          <h1>Five things our AI does — in<br />every industry we touch.</h1>
          <p>
            Every S3 solution carries the same intelligent core. Whatever the
            sector, it gives each solution the capabilities that conventional
            systems simply cannot have.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map(item => (
            <article className="solution-card" key={item[0]}>
              <span>{item[0]}</span>
              <h2>{item[1]}</h2>
              <p>{item[2]}</p>
            </article>
          ))}
        </div>

        <div className="industry-heading">
          <h2>Eleven industries. One intelligence running through them all.</h2>
          <p>
            In every sector, we take a system people struggle with today
            and rebuild it with intelligence at its core.
          </p>
        </div>

        <div className="industry-grid">
          {industries.map(item => (
            <article className="industry-card" key={item[0]}>
              <span>{item[0]}</span>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </article>
          ))}
        </div>

        <div className="solution-principle">
          <h2>Every solution makes every<br />other solution smarter.</h2>
          <p>
            Our AI doesn't learn in silos. Patterns from one solution can
            improve another. One trusted experience moves between services
            without starting over.
          </p>
          <ul>
            <li>One data foundation: every solution learns from the whole ecosystem.</li>
            <li>One intelligent core: an improvement made once reaches every sector.</li>
            <li>One trusted experience: people move between services without starting over.</li>
          </ul>
          <em>“Most companies build products that age. We build intelligence that grows.”</em>
        </div>
      </section>

      <style>{`
        .solutions-page { padding:80px 7%; }
        .eyebrow { color:#81c3ff; font-size:10px; letter-spacing:3px; margin-bottom:24px; }
        .solution-heading,.industry-heading { display:grid; grid-template-columns:1.1fr 1fr; gap:45px; align-items:center; margin-bottom:32px; }
        .solution-heading h1 { font-size:clamp(30px,4vw,46px); line-height:1.15; }
        .solution-heading p,.industry-heading p { color:#bfd2eb; font-size:12px; line-height:1.8; }
        .capability-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
        .solution-card,.industry-card { padding:22px; border:1px solid rgba(125,184,255,.3); border-radius:12px; background:linear-gradient(140deg,rgba(56,126,211,.27),rgba(8,35,78,.45)); }
        .solution-card span,.industry-card span { color:#8bcaff; font-size:10px; letter-spacing:2px; }
        .solution-card h2 { font-size:21px; margin:15px 0 9px; }
        .solution-card p,.industry-card p { color:#c1d3e9; font-size:11px; line-height:1.7; }
        .industry-heading { margin-top:75px; }
        .industry-heading h2 { font-size:clamp(25px,3.5vw,39px); line-height:1.2; }
        .industry-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
        .industry-card h3 { font-size:16px; margin:16px 0 10px; }
        .solution-principle { margin-top:70px; padding:30px; border:1px solid rgba(129,190,255,.35); border-radius:14px; background:rgba(34,94,163,.2); }
        .solution-principle h2 { font-size:28px; margin-bottom:15px; }
        .solution-principle p,.solution-principle li { color:#c5d8ee; font-size:12px; line-height:1.8; }
        .solution-principle ul { margin:20px 0; padding-left:20px; }
        .solution-principle em { color:#91caff; font-size:12px; }
        @media(max-width:750px) { .solution-heading,.industry-heading { grid-template-columns:1fr; } .capability-grid,.industry-grid { grid-template-columns:1fr; } }
      `}</style>
    </>
  );
}