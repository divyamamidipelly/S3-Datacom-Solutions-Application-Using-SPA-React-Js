import { useState } from "react";

const stages = [
  ["Listen", "Understand the real problem.", "We listen to citizens, businesses and communities before deciding what to build.", "A clearly understood problem."],
  ["Imagine", "Turn problems into possibilities.", "We explore ideas and design experiences that make technology useful and accessible.", "A practical product concept."],
  ["Build", "Create something useful.", "Our engineers build AI-first products in small releases, with privacy and security designed in from day one.", "A working product, ready for validation."],
  ["Prove", "Test what works.", "We test our solutions with real users, measure outcomes and improve based on evidence.", "A validated product."],
  ["Launch", "Put the product to work.", "We release the product carefully and support people as they begin using it.", "A product people can use."],
  ["Evolve", "Keep making it better.", "We keep listening and improving, so every release makes the product smarter and more useful.", "A product that grows with its users."]
];

export default function Howwebuild() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <>
      <section className="how-page">
        <div className="how-left">
          <p className="eyebrow">HOW WE BUILD · SIX STAGES</p>
          <h1>From a real problem to<br />a product people use.</h1>
          <div className="radar">
            <div className="radar-ring ring-one" />
            <div className="radar-ring ring-two" />
            <div className="radar-ring ring-three" />
            <div className="radar-center" />
          </div>
        </div>

        <div className="how-right">
          <p className="how-intro">
            Every S3 product follows the same path. The dial turns one notch
            at a time, and nothing moves forward until the people it's built
            for say it works.
          </p>

          <div className="stage-list">
            {stages.map((item, index) => (
              <button
                key={item[0]}
                className={active === index ? "stage-button selected" : "stage-button"}
                onClick={() => setActive(index)}
              >
                0{index + 1} {item[0]}
              </button>
            ))}
          </div>

          <article className="stage-card">
            <span>STAGE 0{active + 1} / 06</span>
            <h2>{stage[0]}</h2>
            <h3>{stage[1]}</h3>
            <p>{stage[2]}</p>
            <div className="stage-output">
              <b>OUTPUT</b>
              <span>{stage[3]}</span>
            </div>
            <div className="stage-navigation">
              <button onClick={() => setActive((active + 5) % 6)}>← Previous</button>
              <button onClick={() => setActive((active + 1) % 6)}>Next →</button>
            </div>
          </article>
        </div>
      </section>

      <style>{`
        .how-page { min-height:100vh; padding:80px 7%; display:grid; grid-template-columns:1fr 1.1fr; gap:55px; align-items:center; }
        .eyebrow { color:#83c5ff; font-size:10px; letter-spacing:3px; margin-bottom:25px; }
        .how-left h1 { font-size:clamp(32px,4vw,49px); line-height:1.17; }
        .radar { height:340px; position:relative; display:grid; place-items:center; }
        .radar-ring { position:absolute; border:1px solid rgba(80,170,255,.55); border-radius:50%; box-shadow:0 0 20px rgba(30,125,255,.1); }
        .ring-one { width:110px;height:110px; }
        .ring-two { width:190px;height:190px; }
        .ring-three { width:270px;height:270px; }
        .radar-center { width:30px;height:30px;border-radius:50%;background:#54b5ff;box-shadow:0 0 30px #269bff; }
        .how-intro { color:#c2d6ef; font-size:12px; line-height:1.8; margin-bottom:24px; }
        .stage-list { display:flex; flex-wrap:wrap; gap:7px; margin-bottom:16px; }
        .stage-button { padding:9px 11px; border:1px solid rgba(123,183,255,.3); background:rgba(13,50,99,.4); border-radius:20px; color:#c6dcf7; font-size:10px; }
        .stage-button.selected { background:#2d8ee9; color:white; box-shadow:0 0 18px rgba(54,147,255,.4); }
        .stage-card { padding:27px; min-height:265px; border:1px solid rgba(128,189,255,.35); border-radius:14px; background:linear-gradient(140deg,rgba(53,126,217,.28),rgba(9,37,80,.5)); }
        .stage-card>span { color:#88c6ff; font-size:10px; letter-spacing:2px; }
        .stage-card h2 { font-size:29px; margin:15px 0 7px; }
        .stage-card h3 { font-size:13px; color:#a8d5ff; margin-bottom:12px; }
        .stage-card p { color:#c3d5eb; font-size:12px; line-height:1.8; }
        .stage-output { border-top:1px solid rgba(139,190,255,.2); margin-top:18px; padding-top:15px; display:flex; gap:12px; font-size:11px; }
        .stage-output b { color:#86c4ff; }
        .stage-output span { color:#d1e2f6; }
        .stage-navigation { display:flex; justify-content:space-between; margin-top:23px; }
        .stage-navigation button { border:0; background:transparent; color:#91c9ff; font-size:11px; }
        @media(max-width:800px) { .how-page { grid-template-columns:1fr; } }
      `}</style>
    </>
  );
}