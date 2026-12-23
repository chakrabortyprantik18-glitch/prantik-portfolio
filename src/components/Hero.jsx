import { useState } from "react";
import "./Hero.css";

function Hero() {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  });

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    if (!centerX || !centerY) return;

    const percentX = (mouseX - centerX) / centerX;
    const percentY = (mouseY - centerY) / centerY;

    setRotation({
      x: percentY * -10,
      y: percentX * 12,
    });
  };

  const handlePointerLeave = () => {
    setRotation({
      x: 0,
      y: 0,
    });
  };

  return (
    <section id="home" className="hero-section">

      {/* FLOATING SYMBOLS */}

      <div className="floating-symbol symbol-1" aria-hidden="true">+</div>
      <div className="floating-symbol symbol-2" aria-hidden="true">?</div>

      <div className="floating-symbol symbol-3" aria-hidden="true">
        &lt;/&gt;
      </div>

      <div className="floating-symbol symbol-4" aria-hidden="true">@</div>
      <div className="floating-symbol symbol-5" aria-hidden="true">*</div>
      <div className="floating-symbol symbol-6" aria-hidden="true">#</div>

      <div className="floating-symbol symbol-7" aria-hidden="true">
        {"{}"}
      </div>

      <div className="floating-symbol symbol-8" aria-hidden="true">+</div>

      <div className="floating-symbol symbol-9" aria-hidden="true">
        &lt;&gt;
      </div>

      <div className="floating-symbol symbol-10" aria-hidden="true">//</div>
      <div className="floating-symbol symbol-11" aria-hidden="true">$</div>
      <div className="floating-symbol symbol-12" aria-hidden="true">?</div>

      {/* HERO CONTENT */}

      <div className="hero-content">

        <p className="hero-eyebrow">
          HEY, I'M
        </p>

        <h1>
          PRANTIK
          <br />
          <span className="hero-name-blue">
            CHAKRABARTY
          </span>
        </h1>

        <p className="hero-role">
          WEB DEVELOPER
          <span aria-hidden="true">|</span>
          CREATIVE PROBLEM SOLVER
        </p>

        <p className="hero-description">
          I'm <strong>Prantik Chakrabarty</strong>, a web developer
          and website designer based in{" "}
          <strong>Sribhumi (Karimganj), Assam</strong>.
          {" "}I build modern, responsive websites and custom web
          applications for businesses, startups and professionals
          across India. I serve clients in Silchar, Badarpur,
          Hailakandi, Hojai, Tripura and throughout India using
          React, PHP, JavaScript and MySQL.
        </p>

        {/* ACTION BUTTONS */}

        <div className="hero-buttons">

          <a
            href="#contact"
            className="hero-primary-button"
          >
            Let's Work Together →
          </a>

          <a
            href="#skills"
            className="hero-secondary-button"
          >
            Explore My Skills
          </a>

        </div>

        {/* HERO TAGS */}

        <div className="hero-tags">

          <span className="tag-pink">
            &lt;/&gt; CODE
          </span>

          <span className="tag-blue">
            WEB
          </span>

          <span className="tag-yellow">
            CREATIVE
          </span>

        </div>

      </div>

      {/* 3D DEVELOPER CARD */}

      <div
        className="hero-3d"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
      >

        <div className="hero-glow" aria-hidden="true"></div>

        <div className="floating-badge badge-react">
          ⚛
          <span>React</span>
        </div>

        <div className="floating-badge badge-js">
          JS
          <span>JavaScript</span>
        </div>

        <div className="floating-badge badge-node">
          ◈
          <span>Node.js</span>
        </div>

        <div
          className="developer-card"
          style={{
            transform: `
              perspective(1200px)
              rotateX(${rotation.x}deg)
              rotateY(${rotation.y}deg)
              scale3d(1.02, 1.02, 1.02)
            `,
          }}
        >

          <div className="developer-card-inner">

            <img
              src="/developer-avatar.png?v=3"
              alt="Prantik Chakrabarty, Web Developer"
              className="developer-image"
              fetchPriority="high"
            />

            <div className="card-shine" aria-hidden="true"></div>

          </div>

        </div>

        <div className="developer-label">
          <span>&lt;/&gt;</span>
          WEB
          <br />
          DEVELOPER
        </div>

      </div>

    </section>
  );
}

export default Hero;
