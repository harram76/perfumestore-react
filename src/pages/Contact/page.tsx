import { useState } from 'react';

interface FormState {
  name: string;
  email: string;
  message: string;
}

const EMPTY: FormState = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm]       = useState<FormState>(EMPTY);
  const [errors, setErrors]   = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const e: Partial<FormState> = {};
    if (!form.name.trim())                        e.name    = 'Name is required.';
    if (!form.email.trim())                       e.email   = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                                  e.email   = 'Enter a valid email address.';
    if (!form.message.trim())                     e.message = 'Message cannot be empty.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    /* ── In a real app you'd POST to an API here ── */
    setSubmitted(true);
    setForm(EMPTY);
    setErrors({});
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    /* Clear the error for this field as the user types */
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <>
      <h1 className="page-title">Contact Us</h1>

      <div className="page">
        <div className="form-container">

          {/* ── Success banner ── */}
          {submitted && (
            <div className="contact-success">
              ✅ Your message has been sent! We'll get back to you soon.
              <button className="contact-success-close" onClick={() => setSubmitted(false)}>✕</button>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* Name */}
            <div>
              <label>Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={errors.name ? 'input-error' : ''}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            {/* Email */}
            <div>
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            {/* Message */}
            <div>
              <label>Message</label>
              <textarea
                placeholder="Write your message..."
                rows={5}
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                className={errors.message ? 'input-error' : ''}
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <button type="submit" className="link-button">Send Message</button>
          </form>
        </div>

        {/* Office details */}
        <div className="contact-details" style={{ marginTop: '30px' }}>
          <h2>Our Office</h2>
          <p>📍 AromaHub, Lahore, Pakistan</p>
          <p>📞 +92 300 1234567</p>
          <p>📧 support@aromahub.com</p>
        </div>
      </div>
    </>
  );
}
