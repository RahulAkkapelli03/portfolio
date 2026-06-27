import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <h2>About Me</h2>

      <div className="about-content">
        <p>
          I'm <span>Rahul Akkapelli</span>, a Computer Science Engineering
          student passionate about Front-End Web Development.
        </p>

        <p>
          I enjoy building responsive, modern, and user-friendly web
          applications using HTML, CSS, JavaScript, and React.js.
        </p>

        <p>
          I am continuously improving my technical skills by developing
          real-world projects and learning new technologies.
        </p>
      </div>

      <div className="about-info">
        <div className="card">
          <h3>Education</h3>
          <p>B.Tech - Computer Science Engineering</p>
        </div>

        <div className="card">
          <h3>Projects</h3>
          <p>Portfolio Website & Student Management System</p>
        </div>

        <div className="card">
          <h3>Goal</h3>
          <p>Front-End Web Developer</p>
        </div>
      </div>
    </section>
  );
}

export default About;