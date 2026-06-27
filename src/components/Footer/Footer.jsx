import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h2>Rahul Akkapelli</h2>

      <p>Front-End Web Developer</p>

      <p>
        © {new Date().getFullYear()} Rahul Akkapelli. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;