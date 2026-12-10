import { UI } from "../model/ui.js";

export default function Contact() {
  return `
    <div class="contact-container" style="margin-top: 80px; min-height: calc(100vh - 80px); padding: 40px 20px; background: linear-gradient(135deg, var(--light-bg) 0%, #e8dcc8 100%);">
      <div class="contact-content" style="max-width: 600px; margin: 0 auto;">
        <h1 style="font-size: 36px; margin-bottom: 10px; text-align: center;">Get in Touch</h1>
        <p style="text-align: center; color: var(--text-light); margin-bottom: 30px;">We'd love to hear from you. Send us a message!</p>

        <form id="contactForm" style="background: white; border-radius: 12px; padding: 30px; box-shadow: var(--shadow-lg);">
          <div class="form-group" style="margin-bottom: 20px;">
            <label for="name" style="display: block; margin-bottom: 8px; font-weight: 600;">Name *</label>
            <input 
              type="text" 
              id="name" 
              placeholder="Your name"
              required
              style="width: 100%; padding: 12px 15px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem;"
            />
          </div>

          <div class="form-group" style="margin-bottom: 20px;">
            <label for="email" style="display: block; margin-bottom: 8px; font-weight: 600;">Email *</label>
            <input 
              type="email" 
              id="email" 
              placeholder="your@email.com"
              required
              style="width: 100%; padding: 12px 15px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem;"
            />
          </div>

          <div class="form-group" style="margin-bottom: 20px;">
            <label for="subject" style="display: block; margin-bottom: 8px; font-weight: 600;">Subject *</label>
            <input 
              type="text" 
              id="subject" 
              placeholder="How can we help?"
              required
              style="width: 100%; padding: 12px 15px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem;"
            />
          </div>

          <div class="form-group" style="margin-bottom: 25px;">
            <label for="message" style="display: block; margin-bottom: 8px; font-weight: 600;">Message *</label>
            <textarea 
              id="message" 
              placeholder="Your message..."
              required
              style="width: 100%; padding: 12px 15px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem; min-height: 150px; resize: vertical;"
            ></textarea>
          </div>

          <button type="submit" style="width: 100%; padding: 12px 20px; background-color: var(--primary-color); color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer;">
            Send Message
          </button>
        </form>

        <div style="margin-top: 40px; text-align: center;">
          <h3 style="margin-bottom: 20px;">Other Ways to Reach Us</h3>
          <p style="margin: 10px 0; color: var(--text-light);">📧 Email: info@junglecook.com</p>
          <p style="margin: 10px 0; color: var(--text-light);">📱 Phone: +1 (555) 123-4567</p>
          <p style="margin: 10px 0; color: var(--text-light);">📍 Address: 123 Jungle Lane, Tropical City, TC 12345</p>
        </div>
      </div>
    </div>
  `;
}

// Handle contact form submission
export function init() {
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !subject || !message) {
        UI.showError("Please fill in all fields");
        return;
      }

      // Simulate form submission
      UI.showLoading();
      setTimeout(() => {
        UI.hideLoading();
        UI.showSuccess("Message sent successfully! We'll get back to you soon.");
        contactForm.reset();
      }, 1500);
    });
  }
}
