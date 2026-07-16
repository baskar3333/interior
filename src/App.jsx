import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import LoginModal from "./components/LoginModal";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Facebook from "./components/Facebook";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="App">
      {showLogin && (
        <LoginModal
          show={showLogin}
          setShow={setShowLogin}
        />
      )}

      <Header setShowLogin={setShowLogin} />

      <main>
        <Hero />
        <About />
        <Services />
        <Facebook />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;