import { useState } from "react";
import logo from "../assets/images/img.png";

const Header = ({ setShowLogin }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setMenuOpen(false);

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="menu-bar">
      <div className="icon">
        <img
          src={logo}
          alt="Logo"
          className="home-icon"
        />
        <h2>ElegantInteriors</h2>
      </div>
      

      <ul className={menuOpen ? "menu-list show-menu" : "menu-list"}>
        <li>
          <a
            className="nav-btn"
            onClick={() => scrollToSection("home")}
          >
            Home
          </a>
        </li>

        <li>
          <a
            className="nav-btn"
            onClick={() => scrollToSection("about")}
          >
            About
          </a>
        </li>

        <li>
          <a
            className="nav-btn"
            onClick={() => scrollToSection("service")}
          >
            Services
          </a>
        </li>

        <li>
          <a
            className="nav-btn"
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </a>
        </li>

        <li>
          <button
            className="login"
            onClick={() => {
              setShowLogin(true);
              setMenuOpen(false);
            }}
          >
            Login
          </button>
        </li>

        <li>
          <button
            className="get-started"
            onClick={() => scrollToSection("contact")}
          >
            Get Started
          </button>
        </li>
      </ul>

      <div
        className="menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>
    </header>
  );
};

export default Header;