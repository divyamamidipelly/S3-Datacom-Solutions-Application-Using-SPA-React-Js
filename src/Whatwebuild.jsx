import { Link } from "react-router-dom";

const cards = [
  {
    number: "01",
    title: "Intelligent Services",
    text: "AI-powered services designed to simplify everyday tasks and improve the experience of citizens and communities."
  },
  {
    number: "02",
    title: "Intelligent Platforms",
    text: "Connected digital platforms that help independent businesses manage operations, customers and growth."
  },
  {
    number: "03",
    title: "Intelligent Products",
    text: "Practical technology products that bring useful digital experiences closer to people."
  }
];

export default function Whatwebuild() {
  return (
    <>
      <section className="what-page">
        <div className="what-top">
          <div>
            <p className="eyebrow">WHAT WE BUILD · SIX COMMITMENTS</p>
            <h1>Technology that<br />brings people and<br />business closer.</h1>
          </div>

          <p className="intro-text">
            S3 Datacom Solutions builds its own AI-driven applications that
            simplify everyday life for citizens and give local businesses
            the tools to thrive. We connect communities, consumers and
            independent businesses through useful digital experiences.
          </p>
        </div>

        <div className="what-cards">
          {cards.map(card => (
            <article className="glass-card" key={card.number}>
              <span>{card.number} / 03</span>
              <h2>{card.title}</h2>
              <p>{card.text}</p>
              <Link to="/solutions">Explore more →</Link>
            </article>
          ))}
        </div>
      </section>

      <style>{`
        .what-page { min-height:100vh; padding:90px 7%; }
        .eyebrow { color:#80c2ff; font-size:10px; letter-spacing:3px; margin-bottom:25px; }
        .what-top { display:grid; grid-template-columns:1fr 1fr; gap:55px; align-items:center; margin-bottom:55px; }
        .what-top h1 { font-size:clamp(34px,4.5vw,58px); line-height:1.12; }
        .intro-text { color:#c2d5ed; font-size:13px; line-height:1.9; max-width:500px; }
        .what-cards { display:grid; grid-template-columns:repeat(3,1fr); gap:17px; }
        .glass-card { padding:27px; min-height:240px; border:1px solid rgba(127,187,255,.3); border-radius:13px; background:linear-gradient(140deg,rgba(51,126,216,.28),rgba(8,35,77,.48)); transition:.3s; }
        .glass-card:hover { transform:translateY(-5px); border-color:#64b1ff; box-shadow:0 12px 35px rgba(0,80,190,.2); }
        .glass-card span { color:#8fc9ff; font-size:10px; letter-spacing:2px; }
        .glass-card h2 { font-size:20px; margin:30px 0 15px; }
        .glass-card p { color:#bfd1e9; font-size:12px; line-height:1.8; }
        .glass-card a { display:inline-block; color:#8fc9ff; margin-top:20px; font-size:11px; }
        @media(max-width:750px) { .what-top,.what-cards { grid-template-columns:1fr; } }
      `}</style>
    </>
  );
}