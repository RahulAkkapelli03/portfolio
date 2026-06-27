import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <p>
        Feel free to reach out for internships, collaborations, or freelance
        opportunities.
      </p>

      <div className="contact-info">

        <div className="contact-card">
          <h3>Email</h3>
          <p>rahulakkapelli@gmail.com</p>
        </div>

        <div className="contact-card">
          <h3>Phone</h3>
          <p>+91 8309559351</p>
        </div>

        <div className="contact-card">
          <h3>Location</h3>
          <p>Hyderabad, Telangana</p>
        </div>

      </div>
    </section>
  );
}

export default Contact;