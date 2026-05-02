import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <div className="nav">
        <ul>
          <li className="nav-head"><span>🎓 </span>Student Directory</li>
        </ul>
        <ul className="page">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </div>
    </>
  );
}

export default Header;
