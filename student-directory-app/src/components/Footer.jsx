import React from "react";

function Footer() {
  return (
    <>
      <div
        className="footer"
        style={{
          background: "#1E1E2E",
          color: "#79777F",
          textAlign: "center",
          padding: "5px",

        }}
      >
        <p className="footer-con" style={{ fontWeight: "700" }}>
          React Fundamentals Class Work © 2026 - Student Directory App
        </p>
        <p className="footer-con">
          Built by:<span style={{ fontWeight: "700" }}> Babushan</span>
        </p>
      </div>
    </>
  );
}

export default Footer;
