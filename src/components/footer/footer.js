import React from 'react';
import { Link } from 'react-router-dom';
import Iframe from 'react-iframe';
import './footer.css';

const Footer = () => {
  const logo = `${process.env.PUBLIC_URL}/SBPL_Logo.png`;
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img src={logo} alt="Shree Balaji Poly Pipes" />
          <p>Reliable PVC and uPVC piping solutions manufactured with expertise, precision and care.</p>
        </div>
        <div className="footer-links">
          <span>Navigate</span>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/contactus">Contact</Link>
        </div>
        <div className="footer-address">
          <span>Shree Balaji Poly Pipes & Products Pvt. Ltd.</span>
          <p>C-8, Industrial Area, Banmore,<br />Morena, Madhya Pradesh 476444</p>
          <a href="tel:+919300266525">+91 93002 66525</a>
          <a href="mailto:info@techmopipe.in">info@techmopipe.in</a>
        </div>
        <div className="footer-map">
          <Iframe url="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d981.3437729670544!2d78.08507446107933!3d26.3674953337479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976b715795b60f7%3A0x13059a89cb3e4e3b!2sSHREE%20BALAJI%20POLY%20PIPES%20AND%20PRODUCTS%20PVT%20LTD.!5e0!3m2!1sen!2sin!4v1704552247576!5m2!1sen!2sin" width="100%" height="100%" frameBorder="0" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Shree Balaji Poly Pipes & Products Pvt. Ltd.</span><span>Built for dependable flow.</span></div>
    </footer>
  );
};

export default Footer;
