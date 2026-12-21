
import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./ProjectEnquiry.css";

function ProjectEnquiry() {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    from_phone: "",
    business_name: "",
    website_type: "",
    budget: "",
    project_details: "",
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSending(true);
    setStatus("");

    try {
      // STEP 1: Send project enquiry to Ramya
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      // STEP 2: Send confirmation email to the client
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        "template_io1au3g",
        formData,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      // STEP 3: Show success message
      setStatus("success");

      // STEP 4: Clear form after successful submission
      setFormData({
        from_name: "",
        from_email: "",
        from_phone: "",
        business_name: "",
        website_type: "",
        budget: "",
        project_details: "",
      });

    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="enquiry-section" id="enquiry">
      <div className="enquiry-container">

        {/* ENQUIRY HEADING */}
        <div className="enquiry-heading">
          <p className="eyebrow">LET'S WORK TOGETHER</p>

          <h2>
            Have a Project
            <br />
            <span>In Mind?</span>
          </h2>

          <p>
            Tell me a little about your business and your
            website goals. Let's create something meaningful
            together.
          </p>
        </div>

        {/* ENQUIRY FORM */}
        <form className="enquiry-form" onSubmit={handleSubmit}>

          <div className="enquiry-form-grid">

            {/* CLIENT NAME */}
            <div className="enquiry-field">
              <label htmlFor="from_name">Your Name *</label>

              <input
                id="from_name"
                type="text"
                name="from_name"
                placeholder="Enter your name"
                value={formData.from_name}
                onChange={handleChange}
                required
              />
            </div>

            {/* CLIENT EMAIL */}
            <div className="enquiry-field">
              <label htmlFor="from_email">Email Address *</label>

              <input
                id="from_email"
                type="email"
                name="from_email"
                placeholder="you@example.com"
                value={formData.from_email}
                onChange={handleChange}
                required
              />
            </div>

            {/* CLIENT PHONE */}
            <div className="enquiry-field">
              <label htmlFor="from_phone">Phone Number *</label>

              <input
                id="from_phone"
                type="tel"
                name="from_phone"
                placeholder="Enter your phone number"
                value={formData.from_phone}
                onChange={handleChange}
                minLength="7"
                maxLength="20"
                pattern="[+]?[0-9\s()-]{7,20}"
                title="Enter a valid phone number, including country code if applicable."
                required
              />
            </div>

            {/* BUSINESS NAME */}
            <div className="enquiry-field">
              <label htmlFor="business_name">Business Name</label>

              <input
                id="business_name"
                type="text"
                name="business_name"
                placeholder="Your business or brand"
                value={formData.business_name}
                onChange={handleChange}
              />
            </div>

            {/* WEBSITE TYPE */}
            <div className="enquiry-field">
              <label htmlFor="website_type">Website Type *</label>

              <select
                id="website_type"
                name="website_type"
                value={formData.website_type}
                onChange={handleChange}
                required
              >
                <option value="">Select website type</option>
                <option value="Business Website">Business Website</option>
                <option value="Portfolio Website">Portfolio Website</option>
                <option value="E-commerce Website">E-commerce Website</option>
                <option value="Landing Page">Landing Page</option>
                <option value="Website Redesign">Website Redesign</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* PROJECT BUDGET */}
            <div className="enquiry-field enquiry-full">
              <label htmlFor="budget">
                Estimated Project Budget *
              </label>

              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                required
              >
                <option value="">Select your budget</option>
                <option value="Below ₹10,000">Below ₹10,000</option>
                <option value="₹10,000 – ₹25,000">
                  ₹10,000 – ₹25,000
                </option>
                <option value="₹25,000 – ₹50,000">
                  ₹25,000 – ₹50,000
                </option>
                <option value="₹50,000+">₹50,000+</option>
                <option value="Not decided yet">Not decided yet</option>
              </select>
            </div>

            {/* PROJECT DETAILS */}
            <div className="enquiry-field enquiry-full">
              <label htmlFor="project_details">
                Tell Me About Your Project *
              </label>

              <textarea
                id="project_details"
                name="project_details"
                rows="5"
                placeholder="Describe your business, website requirements and goals..."
                value={formData.project_details}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* SUCCESS MESSAGE */}
          {status === "success" && (
            <p
              className="enquiry-message success-message"
              role="status"
            >
              Thank you! Your enquiry has been sent successfully.
              A confirmation email has also been sent to you.
              I'll get back to you soon.
            </p>
          )}

          {/* ERROR MESSAGE */}
          {status === "error" && (
            <p
              className="enquiry-message error-message"
              role="alert"
            >
              Sorry, something went wrong while sending your enquiry.
              Please try again.
            </p>
          )}

          {/* SUBMIT BUTTON */}
          <button
            className="enquiry-submit"
            type="submit"
            disabled={sending}
          >
            {sending ? "Sending..." : "Send Project Enquiry ↗"}
          </button>

          <p className="enquiry-note">
            Your details will only be used to respond to your enquiry.
          </p>

        </form>
      </div>
    </section>
  );
}

export default ProjectEnquiry;
