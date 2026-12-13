import "./Contact.css";
import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaPaperPlane, FaPhone } from "react-icons/fa6";
import { profile } from "../../data/profile";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);

    // Without a form service, open the visitor's email app instead.
    if (!profile.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("Your email app should open with the message ready to send.");
      return;
    }

    setStatus("Sending...");
    try {
      const res = await fetch(profile.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus("Message not sent. Please email me directly.");
    }
  }

  const contacts = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: FaEnvelope },
    { label: "Phone", value: profile.phone || "Add your number", href: profile.phone && `tel:${profile.phone}`, icon: FaPhone },
    { label: "LinkedIn", value: "Connect with me", href: profile.linkedin, icon: FaLinkedinIn },
    { label: "GitHub", value: profile.github, href: `https://github.com/${profile.github}`, icon: FaGithub },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2>Contact</h2>
        <p className="contact-intro">I am open to developer jobs and internships. Reach out any time.</p>

        <div className="contact-grid">
          <ul className="contact-list">
            {contacts.map(({ label, value, href, icon: Icon }) => (
              <li key={label}>
                <a className="contact-card" href={href || undefined} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  <span className="contact-icon"><Icon aria-hidden="true" /></span>
                  <span>
                    <strong>{label}</strong>
                    <span className="contact-value">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a message</h3>
            <div className="form-row">
              <label>Name<input name="name" placeholder="Your name" required /></label>
              <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
            </div>
            <label>Message<textarea name="message" rows="5" placeholder="Write your message" required /></label>
            <button className="button primary">
              <FaPaperPlane aria-hidden="true" /> Send message
            </button>
            <p role="status">{status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}