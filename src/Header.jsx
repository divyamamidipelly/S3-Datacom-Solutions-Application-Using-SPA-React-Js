import { NavLink, Link } from "react-router-dom";

export default function Header() {
  const links = [
    ["Home", "/"],
    ["What we build", "/whatwebuild"],
    ["How we build", "/howwebuild"],
    ["Solutions", "/solutions"],
    ["Insights", "/insights"],
    ["Careers", "/careers"]
  ];

  return (
    <>
      <header className="header">
        <Link to="/" className="brand">
          <span className="brand-logo">S3</span>
          <span>
            <b>S3 DATACOM SOLUTIONS</b>
            <small>CONNECT · INTEGRATE · TRANSFORM</small>
          </span>
        </Link>

        <nav>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              {label}
            </NavLink>
          ))}

          <Link to="/contact" className="talk-link">Talk to us</Link>
        </nav>
      </header>

      <style>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
          min-height: 72px;
          padding: 12px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background: rgba(2, 10, 29, .91);
          border-bottom: 1px solid rgba(117, 177, 255, .18);
          backdrop-filter: blur(18px);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .brand-logo {
          color: #48a4ff;
          border: 1px solid #328dff;
          border-radius: 5px;
          padding: 5px 7px;
          font-size: 20px;
          font-weight: 800;
        }

        .brand b {
          display: block;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .brand small {
          display: block;
          color: #78baff;
          font-size: 8px;
          letter-spacing: 1.5px;
          margin-top: 4px;
        }

        .header nav {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 5px;
        }

        .nav-item {
          padding: 9px 12px;
          border-radius: 22px;
          font-size: 11px;
          color: #c4d7f0;
          transition: .25s;
        }

        .nav-item:hover,
        .nav-item.active {
          color: white;
          background: rgba(39, 124, 229, .35);
          box-shadow: 0 0 15px rgba(39, 124, 229, .2);
        }

        .talk-link {
          background: #eef6ff;
          color: #08234a;
          border-radius: 25px;
          padding: 10px 17px;
          font-size: 11px;
          font-weight: bold;
          margin-left: 7px;
        }

        @media(max-width: 850px) {
          .header {
            flex-direction: column;
            align-items: flex-start;
          }

          .header nav {
            justify-content: flex-start;
          }
        }

        @media(max-width: 520px) {
          .nav-item {
            font-size: 10px;
            padding: 8px;
          }
        }
      `}</style>
    </>
  );
}