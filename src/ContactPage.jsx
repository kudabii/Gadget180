import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle,
  Truck,
  HelpCircle,
  RotateCcw,
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));

    setIsSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject ||
      !form.message.trim()
    ) {
      return;
    }

    setIsSubmitted(true);
    setForm(initialForm);
  }

  return (
    <div className="category-page info-page contact-page">

      {/* PAGE INTRODUCTION */}

      <div className="info-hero">
        <span className="info-eyebrow">CONTACT US</span>

        <h1>How can we help you?</h1>

        <p>
          Have a question about a product, delivery or
          your order? We'd love to hear from you.
        </p>
      </div>

      <div className="info-container">

        <div className="contact-layout">

          {/* CONTACT INFORMATION */}

          <div className="contact-information">

            <section className="info-card">
              <h2>Get in touch</h2>

              <p>
                Explore our customer support options
                and find answers to your questions.
              </p>

              <div className="contact-method">
                <Mail size={24} />

                <div>
                  <h3>Email support</h3>
                  <p>Available in the full store version</p>
                </div>
              </div>

              <div className="contact-method">
                <MapPin size={24} />

                <div>
                  <h3>Store location</h3>
                  <p>Abuja, FCT, Nigeria</p>
                  <span>Demonstration pickup location</span>
                </div>
              </div>

              <div className="contact-method">
                <Clock size={24} />

                <div>
                  <h3>Customer support</h3>
                  <p>Online help and information</p>
                </div>
              </div>

              <div className="contact-method">
                <MessageCircle size={24} />

                <div>
                  <h3>General enquiries</h3>
                  <p>Use the contact form on this page.</p>
                </div>
              </div>

            </section>

            {/* HELPFUL LINKS */}

            <section className="info-card">
              <h2>Looking for quick answers?</h2>

              <div className="contact-help-links">

                <Link to="/faq">
                  <HelpCircle size={20} />
                  Frequently asked questions
                </Link>

                <Link to="/delivery">
                  <Truck size={20} />
                  Delivery information
                </Link>

                <Link to="/returns">
                  <RotateCcw size={20} />
                  Returns and refunds
                </Link>

              </div>
            </section>

          </div>

          {/* CONTACT FORM */}

          <section className="info-card contact-form-card">

            <h2>Send us a message</h2>

            <p>
              Fill in the form below with your enquiry.
            </p>

            {isSubmitted && (
              <div
                className="contact-success"
                role="status"
              >
                <CheckCircle size={24} />

                <div>
                  <strong>Form submitted successfully!</strong>

                  <p>
                    This is a demonstration.
                    No actual message has been sent.
                  </p>
                </div>
              </div>
            )}

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <label className="form-label" htmlFor="contact-name">
                Full name
              </label>

              <input
                id="contact-name"
                className="form-input"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label className="form-label" htmlFor="contact-email">
                Email address
              </label>

              <input
                id="contact-email"
                className="form-input"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label className="form-label" htmlFor="contact-subject">
                Subject
              </label>

              <select
                id="contact-subject"
                className="form-input"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
              >
                <option value="">Select a subject</option>
                <option value="Product enquiry">
                  Product enquiry
                </option>
                <option value="Order enquiry">
                  Order enquiry
                </option>
                <option value="Delivery enquiry">
                  Delivery enquiry
                </option>
                <option value="Returns and refunds">
                  Returns and refunds
                </option>
                <option value="Payment issue">
                  Payment issue
                </option>
                <option value="Other">
                  Other
                </option>
              </select>

              <label className="form-label" htmlFor="contact-message">
                Your message
              </label>

              <textarea
                id="contact-message"
                className="form-input contact-textarea"
                name="message"
                placeholder="How can we help you?"
                rows={6}
                value={form.message}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="contact-submit-btn"
              >
                <Send size={18} />
                Send message
              </button>

              <p className="contact-demo-notice">
                This contact form is for demonstration
                purposes. Please do not enter sensitive
                personal information.
              </p>

            </form>

          </section>

        </div>

      </div>
    </div>
  );
}