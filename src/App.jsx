import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <div className="app">
      <CustomCursor />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Services />

        <section className="local-seo" aria-labelledby="local-seo-title">
          <div className="local-seo-container">
            <p className="local-seo-label">Local Web Development</p>

            <h2 id="local-seo-title">
              Web Developer in Karimganj, Assam
            </h2>

            <p>
              Dev with Prantik provides professional website design and web
              development services in Karimganj (Sribhumi), Assam. I build
              responsive websites, business websites, portfolios and custom
              web applications using React, PHP and MySQL.
            </p>

            <a
              href="mailto:contact@prantik.online"
              className="local-seo-contact"
            >
              Discuss Your Website
            </a>
          </div>
        </section>

        <Journey />
        <Contact />
      </main>
    </div>
  );
}

export default App;
