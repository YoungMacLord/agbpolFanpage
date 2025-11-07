import { Link } from "react-router-dom";
import leafLogo from "/leafLogo.png";
import "./navbar.css";

function Navbar() {
  return (
    <header>
      <nav>
        <Link to="/">
          <img src={leafLogo} alt="Leaf Logo" />
          <span className="agbpolText">a great big pile of leaves</span>
        </Link>

        <div className="menu-container">
          <button className="menu-button">☰</button>
          <ul className="dropdown-menu">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/support">Support</Link></li>
            <li><Link to="/albums">Albums</Link></li>
            <li><Link to="/blog">Blog</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
