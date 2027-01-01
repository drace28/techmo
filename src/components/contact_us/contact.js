import React, { Component } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { Snackbar } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import emailjs from '@emailjs/browser';
import Footer from '../footer/footer';
import './contact.css';

class Contact extends Component {
  state = { open: false, error: false, name: '', email: '', phone: '', message: '', captcha: '' };
  formRef = React.createRef();

  handleInputChange = (event) => this.setState({ [event.target.name]: event.target.value });
  handleCaptchaChange = (captcha) => this.setState({ captcha });
  handleClose = () => this.setState({ open: false });

  handleSubmit = async (event) => {
    event.preventDefault();
    const fields = ['name', 'email', 'phone', 'message', 'captcha'];
    if (fields.some((field) => !this.state[field])) {
      this.setState({ error: true, open: true });
      return;
    }
    try {
      await emailjs.sendForm('service_uwbmnm6', 'template_7tjjhcb', this.formRef.current, '9Yz0WO07qCbYKioV9');
      this.setState({ open: true, error: false, name: '', email: '', phone: '', message: '', captcha: '' });
      this.formRef.current.reset();
    } catch (error) {
      console.error('Email send error:', error);
      this.setState({ error: true, open: true });
    }
  };

  render() {
    const { open, error } = this.state;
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
            <form className="contact-form" onSubmit={this.handleSubmit} ref={this.formRef}>
              <div className="form-heading"><span>Project enquiry</span><h2>Tell us what you need.</h2></div>
              <label>Name<input type="text" name="name" value={this.state.name} onChange={this.handleInputChange} required /></label>
              <div className="form-row">
                <label>Email<input type="email" name="email" value={this.state.email} onChange={this.handleInputChange} required /></label>
                <label>Phone<input type="tel" name="phone" value={this.state.phone} onChange={this.handleInputChange} required /></label>
              </div>
              <label>Message<textarea name="message" value={this.state.message} onChange={this.handleInputChange} required /></label>
              <ReCAPTCHA className="captcha" sitekey="6LfzgEgpAAAAAGE34GHY-SgsUu9Y1GvuAGZaPtIF" onChange={this.handleCaptchaChange} />
              <button type="submit" className="button primary">Send enquiry</button>
            </form>
          </section>
          {open && (
            <Snackbar open={open} autoHideDuration={6000} onClose={this.handleClose} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
              <MuiAlert elevation={6} variant="filled" onClose={this.handleClose} severity={error ? 'error' : 'success'}>
                {error ? 'Please complete all fields and try again.' : 'Your enquiry was sent successfully.'}
              </MuiAlert>
            </Snackbar>
          )}
        </main>
        <Footer />
      </>
    );
  }
}

export default Contact;
