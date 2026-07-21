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
          <button
            type="button"
            className="nav-btn"
            onClick={() => scrollToSection("home")}
          >
            Home
          </button>
        </li>

        <li>
          <button
            type="button"
            className="nav-btn"
            onClick={() => scrollToSection("about")}
          >
            About
          </button>
        </li>

        <li>
          <button
            type="button"
            className="nav-btn"
            onClick={() => scrollToSection("service")}
          >
            Services
          </button>
        </li>

        <li>
          <button
            type="button"
            className="nav-btn"
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </button>
        </li>

        <li>
          <button
            type="button"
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
            type="button"
            className="get-started"
            onClick={() => scrollToSection("contact")}
          >
            Get Started
          </button>
        </li>
      </ul>

      <button
        type="button"
        className="menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>
    </header>
  );
};

export default Header;