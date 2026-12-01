import { Link } from "react-router-dom";

const values = [
  ["01", "Learning by building", "Engineers learn by shipping real features with review and guidance, not by watching from the side."],
  ["02", "Clear feedback", "Good reviews, regular check-ins and honest feedback help everyone improve quality."],
  ["03", "Ownership", "Each person owns their work from requirement to release, with support when they need it."]
];

export default function Careers() {
  return (
    <>
      <section className="careers-page">
        <p className="eyebrow">CAREERS AT S3 DATACOM</p>

        <h1>Don't just start a career.<br />
          Build what's next.<br />
          <span>With us.</span>
        </h1>

        <p className="career-intro">
          At S3 Datacom, you won't wait years to work on something real.
          You'll build AI-native platforms that people across industries use
          every day, with a team that invests in your growth from day one.
        </p>

        <div className="career-buttons">
          <a href="#positions" className="career-primary">View open positions →</a>
          <a href="#training" className="career-secondary">Training programme →</a>
        </div>

        <div className="career-values">
          {values.map(item => (
            <article key={item[0]}>
              <span>{item[0]}</span>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </article>
          ))}
        </div>

        <div id="positions" className="career-section">
          <p className="eyebrow">OPEN OPPORTUNITIES</p>
          <h2>Build your future with us.</h2>
          <p>For current opportunities and application details, contact our team.</p>
          <Link to="/contact">Contact the team →</Link>
        </div>

        <div id="training" className="training-box">
          <p className="eyebrow">FRESHERS · SIX-MONTH PROGRAMME</p>
          <h2>Starting out? Train with us.</h2>
          <p>
            Our six-month training programme takes you from the fundamentals
            of technology into a real product engineering environment.
          </p>
          <Link to="/contact" className="career-primary">Explore the programme →</Link>
          <Link to="/contact" className="career-secondary">Apply as a trainee →</Link>
        </div>
      </section>

      <style>{`
        .careers-page { padding:85px 7%; }
        .eyebrow { color:#83c4ff; font-size:10px; letter-spacing:3px; margin-bottom:25px; }
        .careers-page>h1 { font-size:clamp(40px,6vw,68px); line-height:1.1; }
        .careers-page>h1 span { color:#83c5ff; }
        .career-intro { color:#c0d3ec; font-size:13px; line-height:1.8; max-width:570px; margin-top:23px; }
        .career-buttons { display:flex; flex-wrap:wrap; gap:12px; margin-top:25px; }
        .career-primary,.career-secondary { display:inline-block; padding:12px 18px; border-radius:24px; font-size:11px; }
        .career-primary { background:#f0f7ff; color:#08254d; }
        .career-secondary { border:1px solid rgba(140,194,255,.55); color:#c8e2ff; }
        .career-values { display:grid; grid-template-columns:repeat(3,1fr); gap:15px; margin-top:90px; }
        .career-values article { padding:25px; border:1px solid rgba(126,186,255,.3); border-radius:12px; background:rgba(36,94,163,.22); }
        .career-values span { color:#8bc8ff; font-size:11px; }
        .career-values h3 { font-size:17px; margin:18px 0 10px; }
        .career-values p { color:#c1d4ec; font-size:11px; line-height:1.8; }
        .career-section { margin-top:80px; padding:30px; border:1px solid rgba(130,190,255,.3); border-radius:12px; }
        .career-section h2 { font-size:29px; margin-bottom:12px; }
        .career-section p:not(.eyebrow) { color:#c0d4ec; font-size:12px; margin-bottom:20px; }
        .career-section a { color:#8dcaff; font-size:12px; }
        .training-box { margin-top:40px; padding:40px 25px; text-align:center; border:1px solid rgba(128,188,255,.35); border-radius:15px; background:linear-gradient(120deg,rgba(29,111,210,.35),rgba(9,42,91,.4)); }
        .training-box h2 { font-size:clamp(25px,4vw,38px); margin-bottom:14px; }
        .training-box>p:not(.eyebrow) { color:#c2d7ef; font-size:12px; line-height:1.8; max-width:620px; margin:0 auto 24px; }
        .training-box .career-secondary { margin-left:10px; }
        @media(max-width:700px) { .career-values { grid-template-columns:1fr; } }
      `}</style>
    </>
  );
}

