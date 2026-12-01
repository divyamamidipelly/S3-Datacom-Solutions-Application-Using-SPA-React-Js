import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    consent: false
  });

  function update(event) {
    const name = event.target.name;
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;

    setForm(function (previous) {
      return {
        ...previous,
        [name]: value
      };
    });
  }

  function submit(event) {
    event.preventDefault();

    if (!form.consent) {
      alert("Please accept the consent checkbox.");
      return;
    }

    var subject = encodeURIComponent(
      form.subject || "Website enquiry"
    );

    var message =
      "Name: " + form.name +
      "\nEmail: " + form.email +
      "\nCompany: " + form.company +
      "\n\nMessage: " + form.message;

    var body = encodeURIComponent(message);

    var emailAddress = "info@s3datacomsolutions.com";

    var emailLink =
      "mailto:" + emailAddress +
      "?subject=" + subject +
      "&body=" + body;

    window.location.href = emailLink;
  }

  const pageStyle = {
    minHeight: "100vh",
    padding: "75px 7%",
    color: "#f4f8ff"
  };

  const headingStyle = {
    fontSize: "clamp(36px, 5vw, 60px)",
    lineHeight: 1.15,
    marginBottom: "20px"
  };

  const blueText = {
    color: "#83c5ff"
  };

  const descriptionStyle = {
    color: "#bfd3ec",
    fontSize: "14px",
    lineHeight: 1.8,
    maxWidth: "600px"
  };

  const layoutStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1.1fr",
    gap: "25px",
    marginTop: "50px",
    alignItems: "start"
  };

  const cardStyle = {
    padding: "28px",
    border: "1px solid rgba(127,187,255,0.3)",
    borderRadius: "14px",
    background: "rgba(22,75,140,0.3)"
  };

  const labelStyle = {
    display: "block",
    marginTop: "16px",
    marginBottom: "8px",
    color: "#c4d9f2",
    fontSize: "12px"
  };

  const fieldStyle = {
    display: "block",
    width: "100%",
    padding: "13px",
    color: "white",
    background: "#071b38",
    border: "1px solid rgba(129,186,255,0.4)",
    borderRadius: "6px",
    outline: "none",
    fontSize: "13px"
  };

  const buttonStyle = {
    marginTop: "20px",
    padding: "13px 24px",
    border: "none",
    borderRadius: "25px",
    background: "#eff7ff",
    color: "#09244a",
    fontWeight: "bold",
    cursor: "pointer"
  };

  return (
    <section style={pageStyle}>

      <p style={{
        color: "#83c4ff",
        fontSize: "11px",
        letterSpacing: "3px",
        marginBottom: "25px"
      }}>
        CONTACT · START A CONVERSATION
      </p>

      <h1 style={headingStyle}>
        Let's build
        <br />
        <span style={blueText}>
          something meaningful.
        </span>
      </h1>

      <p style={descriptionStyle}>
        Business owners, partners and investors:
        we'd like to hear from you. Tell us what
        you're working on and let's explore how
        we can build something meaningful together.
      </p>

      <div style={layoutStyle} className="contact-layout">

        {/* Contact Information */}

        <div style={cardStyle}>
          <h2>Talk to the S3 team.</h2>

          <p style={descriptionStyle}>
            Have a product idea, partnership proposal
            or question? Send us a message.
          </p>

          <div style={{ marginTop: "30px" }}>
            <p style={blueText}>LOCATION</p>
            <h4 style={{ marginTop: "8px" }}>
              Hyderabad, India
            </h4>
          </div>

          <div style={{ marginTop: "25px" }}>
            <p style={blueText}>EMAIL</p>
            <h4 style={{
              marginTop: "8px",
              overflowWrap: "anywhere"
            }}>
              info@s3datacomsolutions.com
            </h4>
          </div>

          <div style={{ marginTop: "25px" }}>
            <p style={blueText}>RESPONSE TIME</p>
            <h4 style={{ marginTop: "8px" }}>
              Within one working day
            </h4>
          </div>

          <div style={{
            marginTop: "30px",
            padding: "18px",
            background: "rgba(40,117,200,0.2)",
            borderRadius: "8px"
          }}>
            <p style={blueText}>LET'S CONNECT</p>

            <p style={{
              color: "#c4d8ef",
              fontSize: "12px",
              lineHeight: 1.8,
              marginTop: "10px"
            }}>
              We believe meaningful technology
              begins with a meaningful conversation.
            </p>
          </div>
        </div>

        {/* Contact Form */}

        <form
          style={cardStyle}
          onSubmit={submit}
        >
          <p style={{
            color: "#83c4ff",
            fontSize: "10px",
            letterSpacing: "3px"
          }}>
            PROJECT CONTACT
          </p>

          <h2 style={{ marginTop: "15px" }}>
            Tell us about your project.
          </h2>

          <label style={labelStyle}>
            Your name *
          </label>

          <input
            style={fieldStyle}
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={update}
            required
          />

          <label style={labelStyle}>
            Email address *
          </label>

          <input
            style={fieldStyle}
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={update}
            required
          />

          <label style={labelStyle}>
            Company
          </label>

          <input
            style={fieldStyle}
            type="text"
            name="company"
            placeholder="Your company name"
            value={form.company}
            onChange={update}
          />

          <label style={labelStyle}>
            Subject *
          </label>

          <input
            style={fieldStyle}
            type="text"
            name="subject"
            placeholder="What is this regarding?"
            value={form.subject}
            onChange={update}
            required
          />

          <label style={labelStyle}>
            How can we help? *
          </label>

          <textarea
            style={{
              ...fieldStyle,
              minHeight: "120px",
              resize: "vertical"
            }}
            name="message"
            placeholder="Tell us about your requirements..."
            value={form.message}
            onChange={update}
            required
          />

          <label style={{
            display: "flex",
            gap: "10px",
            alignItems: "flex-start",
            color: "#c4d9f2",
            fontSize: "11px",
            lineHeight: 1.7,
            marginTop: "20px"
          }}>
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={update}
              style={{ marginTop: "3px" }}
            />

            <span>
              I consent to S3 Datacom Solutions storing
              and processing this information to respond
              to my enquiry.
            </span>
          </label>

          <button
            type="submit"
            style={buttonStyle}
          >
            Submit securely →
          </button>

          <p style={{
            color: "#9bb8d9",
            fontSize: "10px",
            marginTop: "15px"
          }}>
            Your information will be used to respond
            to your enquiry.
          </p>
        </form>

      </div>

      <style>{`
        @media (max-width: 750px) {
          .contact-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </section>
  );
}