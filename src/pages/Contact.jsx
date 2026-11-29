import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (key) => (event) => {
    setForm({ ...form, [key]: event.target.value });
    if (errors[key]) setErrors({ ...errors, [key]: undefined });
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) nextErrors.message = "Write at least 10 characters.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="contact-page">
      <div className="contact-intro">
        <span className="eyebrow">Get in touch</span>
        <h1>Let’s talk.</h1>
        <p className="contact-copy">
          Have a question, feedback, or an idea for StudyHub? Send us a note and we’ll get back to you.
        </p>

        <div className="contact-details" aria-label="Contact information">
          <div className="contact-detail">
            <span className="contact-icon" aria-hidden="true">@</span>
            <div>
              <span>Email</span>
              <strong>hello@studyhub.app</strong>
            </div>
          </div>
          <div className="contact-detail">
            <span className="contact-icon" aria-hidden="true">◷</span>
            <div>
              <span>Response time</span>
              <strong>Within 1–2 working days</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="contact-form-wrap">
        {sent && (
          <div className="alert alert-success contact-success" role="status">
            <strong>Message sent.</strong> We’ll reply soon.
          </div>
        )}
        <form onSubmit={submit} noValidate>
          {[["name", "Name", "text", "Your name"], ["email", "Email", "email", "you@example.com"]].map(([key, label, type, placeholder]) => (
            <div className="mb-3" key={key}>
              <label className="form-label" htmlFor={key}>{label}</label>
              <input
                id={key}
                type={type}
                placeholder={placeholder}
                className={"form-control contact-input " + (errors[key] ? "is-invalid" : "")}
                value={form[key]}
                onChange={set(key)}
                aria-describedby={errors[key] ? `${key}-error` : undefined}
              />
              <div className="invalid-feedback" id={`${key}-error`}>{errors[key]}</div>
            </div>
          ))}
          <div className="mb-4">
            <label className="form-label" htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="How can we help?"
              className={"form-control contact-input " + (errors.message ? "is-invalid" : "")}
              value={form.message}
              onChange={set("message")}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            <div className="invalid-feedback" id="message-error">{errors.message}</div>
          </div>
          <button type="submit" className="btn btn-accent contact-submit">
            Send message <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>
    </section>
  );
}
