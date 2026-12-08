import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { portfolioData } from '../data/portfolioData';
import Reveal from '../components/Reveal';

const initialForm = { name: '', email: '', subject: '', message: '' };

function Contact() {
  const { personalInfo } = portfolioData;
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (status.message) setStatus({ type: '', message: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: personalInfo.email,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setFormData(initialForm);
      setStatus({ type: 'success', message: 'Message sent successfully. I’ll get back to you soon.' });
    } catch {
      setStatus({ type: 'error', message: 'Your message could not be sent. Please try again or email me directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactLinks = [
    { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, '')}` },
    { label: 'LinkedIn', value: 'View profile', href: `https://www.linkedin.com/in/${personalInfo.linkedin.replace(/^\/+|\/+$/g, '')}`, external: true },
    { label: 'GitHub', value: 'View profile', href: `https://github.com/${personalInfo.github}`, external: true },
  ];
  const collaborationNotes = [
    ['Full-Stack Expertise', 'End-to-end development with modern technologies'],
    ['Fast Delivery', 'Efficient workflow with Agile methodologies'],
    ['Quality Focus', 'Clean code and best practices always'],
    ['Great Communication', 'Clear updates and collaborative approach'],
  ];

  return (
    <div className="page page-contact">
      <section className="page-intro contact-intro site-container">
        <Reveal>
          <p className="eyebrow">Contact&nbsp; / &nbsp;Casablanca, Maroc</p>
          <h1 className="page-title">Let’s talk<br /><em>about what’s next.</em></h1>
          <p className="page-lede">Have a project, a role or an idea to discuss? Send a note and I’ll be glad to hear from you.</p>
        </Reveal>
        <div className="contact-intro-stamp"><span>Currently</span><strong>Open to<br />opportunities</strong><i aria-hidden="true" /></div>
      </section>

      <section className="section contact-content">
        <div className="site-container contact-grid">
          <Reveal className="contact-details">
            <p className="eyebrow">Find me here</p>
            <div className="contact-link-list">
              {contactLinks.map((item, index) => (
                <a className="contact-link-row" href={item.href} key={item.label} target={item.external ? '_blank' : undefined} rel={item.external ? 'noreferrer' : undefined}>
                  <span className="contact-link-index">0{index + 1}</span>
                  <span className="contact-link-label">{item.label}</span>
                  <span className="contact-link-value">{item.value}</span>
                  <span className="contact-link-arrow" aria-hidden="true">↗</span>
                  {item.external && <span className="sr-only">Opens in a new tab</span>}
                </a>
              ))}
            </div>
            <div className="contact-location"><span>Location</span><strong>{personalInfo.location}</strong></div>
            <p className="contact-aside-copy">{personalInfo.title}</p>
            <div className="collaboration-notes">
              {collaborationNotes.map(([title, description], index) => (
                <div className="collaboration-note" key={title}>
                  <span>0{index + 1}</span><div><strong>{title}</strong><p>{description}</p></div>
                </div>
              ))}
            </div>
            <div className="response-note"><span aria-hidden="true">◷</span><div><strong>Quick Response</strong><p>Usually within 24 hours</p></div></div>
          </Reveal>

          <Reveal as="section" className="contact-form-panel" delay={100}>
            <div className="contact-form-heading">
              <p className="eyebrow">A direct line</p>
              <h2>Send a message.</h2>
              <p>Share a few details and I’ll follow up by email.</p>
            </div>

            {status.message && (
              <p className={`form-status form-status-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'} aria-live="polite">
                <span aria-hidden="true">{status.type === 'success' ? '✓' : '!'}</span>{status.message}
              </p>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email address</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text" value={formData.subject} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows="5" value={formData.message} onChange={handleChange} required />
              </div>
              <button className="button contact-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
              </button>
              <p className="form-privacy-note">Your details are used only to reply to your message.</p>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Contact;
