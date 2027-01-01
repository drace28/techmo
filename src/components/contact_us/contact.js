import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import Footer from '../footer/footer';
import './contact.css';

const Contact = () => {
  const [state, handleSubmit] = useForm('xqpbjjvl');

  return (
    <>
      <main className="contact-page">
        <section className="page-hero contact-hero">
          <span className="eyebrow">Contact</span>
          <h1>Let’s find the right<br /><em>solution together.</em></h1>
          <p>Questions about ranges, specifications or project requirements? Our team is ready to help.</p>
        </section>
        <section className="contact-layout">
          <div className="contact-details">
            <span className="eyebrow dark">Get in touch</span>
            <h2>Start a conversation.</h2>
            <p>Reach us directly or send a project enquiry through the form.</p>
            <div className="detail-list">
              <a href="tel:+919300266525"><span>Phone</span><strong>+91 93002 66525</strong></a>
              <a href="mailto:info@techmopipe.in"><span>Email</span><strong>info@techmopipe.in</strong></a>
              <div><span>Address</span><strong>C-8, Industrial Area, Banmore,<br />Morena, Madhya Pradesh 476444</strong></div>
            </div>
          </div>
          {state.succeeded ? (
            <div className="form-success" role="status">
              <span>Enquiry sent</span>
              <h2>Thank you.</h2>
              <p>Your message has been delivered. Our team will contact you shortly.</p>
              <a className="button primary" href="/">Return home</a>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>Project enquiry</span><h2>Tell us what you need.</h2></div>
              <label>Name<input type="text" name="name" required /></label>
              <ValidationError prefix="Name" field="name" errors={state.errors} />
              <div className="form-row">
                <label>Email<input type="email" name="email" required /></label>
                <label>Phone<input type="tel" name="phone" required /></label>
              </div>
              <ValidationError prefix="Email" field="email" errors={state.errors} />
              <ValidationError prefix="Phone" field="phone" errors={state.errors} />
              <label>Message<textarea name="message" required /></label>
              <ValidationError prefix="Message" field="message" errors={state.errors} />
              {state.errors && state.errors.length > 0 && (
                <p className="form-error" role="alert">The form could not be submitted. Please review the fields and try again.</p>
              )}
              <button type="submit" className="button primary" disabled={state.submitting}>
                {state.submitting ? 'Sending…' : 'Send enquiry'}
              </button>
            </form>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
