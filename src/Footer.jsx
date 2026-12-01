import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">S3</div>
            <h3>S3 DATACOM SOLUTIONS</h3>
            <small>CONNECT · INTEGRATE · TRANSFORM</small>
            <p>
              AI-driven applications that simplify everyday life and help
              businesses build a smarter future.
            </p>
            <Link to="/contact" className="footer-button">Talk to us →</Link>
          </div>

          <div>
            <h4>COMPANY</h4>
            <Link to="/">About us</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/insights">Insights</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div>
            <h4>BUILD</h4>
            <Link to="/whatwebuild">What we build</Link>
            <Link to="/howwebuild">How we build</Link>
            <Link to="/solutions">Technologies</Link>
          </div>

          <div>
            <h4>CAREERS</h4>
            <Link to="/careers">Open positions</Link>
            <Link to="/careers">Training programme</Link>
            <Link to="/contact">Apply as a trainee</Link>
          </div>

          <div>
            <h4>LOCATION</h4>
            <p>Hyderabad, India</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 S3 Datacom Solutions. All rights reserved.</span>
          <span>Privacy · Terms · Cookie Policy</span>
        </div>
      </footer>

      <style>{`
        .footer { padding:45px 7% 20px; border-top:1px solid rgba(128,186,255,.25); background:rgba(1,9,25,.78); }
        .footer-main { display:grid; grid-template-columns:2fr repeat(4,1fr); gap:28px; }
        .footer-logo { display:inline-block; padding:5px 8px; border:1px solid #3d9dff; border-radius:5px; color:#5db2ff; font-weight:bold; font-size:19px; }
        .footer-brand h3 { font-size:11px; margin-top:12px; letter-spacing:1px; }
        .footer-brand small { display:block; color:#7dbfff; font-size:8px; letter-spacing:1px; margin-top:5px; }
        .footer-brand p { max-width:230px; color:#a9c3e3; font-size:10px; line-height:1.8; margin:17px 0; }
        .footer-button { display:inline-block; padding:9px 15px; border-radius:20px; background:#edf6ff; color:#09254d; font-size:10px; }
        .footer-main h4 { color:#83c4ff; font-size:9px; letter-spacing:2px; margin-bottom:17px; }
        .footer-main>div:not(:first-child) a,.footer-main>div:not(:first-child) p { display:block; color:#b6cce7; font-size:10px; margin:12px 0; }
        .footer-main a:hover { color:white; }
        .footer-bottom { border-top:1px solid rgba(125,180,255,.17); margin-top:35px; padding-top:17px; display:flex; justify-content:space-between; gap:15px; color:#8da9ca; font-size:9px; }
        @media(max-width:800px) { .footer-main { grid-template-columns:repeat(2,1fr); } .footer-brand { grid-column:1/-1; } }
        @media(max-width:450px) { .footer-main { grid-template-columns:1fr 1fr; } .footer-bottom { flex-direction:column; } }
      `}</style>
    </>
  );
}