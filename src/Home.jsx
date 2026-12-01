import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="home">
        <div className="home-content">
          <h1>S3 DATACOM SOLUTIONS</h1>

          <p className="home-tagline">
            CONNECT · INTEGRATE · TRANSFORM
          </p>

          <p className="home-description">
            AI-driven applications that simplify everyday life for citizens
            and give local businesses the tools to thrive. Built in Hyderabad, India.
          </p>

          <Link to="/contact" className="home-button">
            Talk to us →
          </Link>
        </div>
      </section>

      <style>{`
        .home {
          min-height: calc(100vh - 72px);
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 70px 6%;
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(ellipse at center, rgba(21, 104, 217, .42), transparent 65%);
        }

        .home::before {
          content: "010101001101010010101101001010101001101010010101";
          position: absolute;
          inset: 0;
          display: flex;
          justify-content: center;
          overflow: hidden;
          word-break: break-all;
          font-size: 14px;
          letter-spacing: 12px;
          line-height: 22px;
          color: rgba(114, 181, 255, .13);
          padding: 20px;
          z-index: 0;
        }

        .home-content {
          position: relative;
          z-index: 1;
          max-width: 1050px;
        }

        .home h1 {
          font-size: clamp(35px, 7vw, 76px);
          letter-spacing: 4px;
          line-height: 1.12;
          text-shadow: 0 0 30px rgba(94, 174, 255, .35);
        }

        .home-tagline {
          margin-top: 20px;
          color: #80c6ff;
          letter-spacing: 5px;
          font-size: 12px;
        }

        .home-description {
          max-width: 600px;
          margin: 24px auto;
          color: #c0d4ee;
          font-size: 14px;
          line-height: 1.8;
        }

        .home-button {
          display: inline-block;
          padding: 12px 24px;
          border-radius: 25px;
          color: #08234a;
          background: #f2f8ff;
          font-size: 12px;
          font-weight: bold;
          box-shadow: 0 0 25px rgba(97, 175, 255, .3);
        }
      `}</style>
    </>
  );
}