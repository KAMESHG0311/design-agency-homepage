"use client";

import { useState } from "react";

export default function Contact() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <section id="contact" className="section">
      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit} className="contact-form">
        <input type="text" placeholder="Name" required />

        <input type="email" placeholder="Email" required />

        <textarea
          rows="5"
          placeholder="Message"
          required
        ></textarea>

        <button type="submit">Send Message</button>
      </form>

      {success && <p>Message sent successfully!</p>}
    </section>
  );
}