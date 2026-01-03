import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="main-header">
      <ul>
        <li>
          <Link to="/" className="headerlink-title">
            Posts
          </Link>
        </li>

        <li>
          <Link to="addPost">Add</Link>
        </li>
      </ul>
    </div>
  );
}

export default Header;
