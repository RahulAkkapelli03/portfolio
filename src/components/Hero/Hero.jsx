import "./Hero.css";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h3>Hello, I'm</h3>

        <h1>Rahul Akkapelli</h1>

        <h2>Front-End Web Developer</h2>
         

        <p>
          Passionate about building responsive web applications and solving
          real-world problems using modern technologies.
        </p>

        <div className="buttons">
          <button className="btn1">Download Resume</button>
          <button className="btn2">Contact Me</button>
        </div>
      </div>

      
    </section>
  );
}

export default Hero;