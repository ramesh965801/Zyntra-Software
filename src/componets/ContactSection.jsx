import React from "react";
import "./contact.css";

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-header">
          <h1>Get in Touch</h1>
          <p>
            Ready to transform your business with custom software solutions?
            Contact us today to discuss your project.
          </p>
        </div>

        <div className="contact-grid">

          {/* LEFT CARD */}
          <div className="contact-card info-card">
            <h3>Contact Information</h3>
            <p className="sub">Reach out to us through any of these channels</p>

            <div className="info-item">
              <span className="icon">📍</span>
              <div>
                <h4>Headquarters</h4>
                <p>
                  House 4,Block 1, Plot no 2, Kalinga vihar , Bhubaneswar, Odisha, India - 751002
                </p>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">✉️</span>
              <div>
                <h4>Email</h4>
                <p>Support: rameshraja1011@gmail.com</p>
                <p>Careers: careers@infocore.com</p>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p>Main: 8144344530</p>
              </div>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="contact-card form-card">
            <h3>Project Inquiry</h3>
            <p className="sub">
              Fill out the form below to discuss your project needs
            </p>

            <form className="contact-form">

              <div className="row">
                <div className="input-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" />
                </div>

                <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="email@example.com" />
                </div>
              </div>

              <div className="row">
                <div className="input-group">
                  <label>Company</label>
                  <input type="text" placeholder="Your Company" />
                </div>

                <div className="input-group">
                  <label>Department</label>
                  <select>
                    <option>Sales</option>
                    <option>Support</option>
                    <option>Development</option>
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label>Project Details</label>
                <textarea rows="5" placeholder="Tell us about your project..." />
              </div>

              <button className="submit-btn">Submit Inquiry</button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}