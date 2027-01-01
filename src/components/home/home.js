import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import banner from './assests/banner.jpg';
import expertise from './assests/expertise.jpg';
import quality from './assests/quality.jpg';
import Footer from '../footer/footer';
import './home.css';

class Home extends Component {
  render() {
    return (
      <>
        <main className="home-page">
          <section className="hero">
            <img className="hero-image" src={banner} alt="Industrial pipe manufacturing facility" />
            <div className="hero-shade" />
            <div className="hero-content">
              <span className="eyebrow">Engineered for lasting performance</span>
              <h1>Reliable pipes for <em>every flow.</em></h1>
              <p>High-performance PVC, CPVC, uPVC and HDPE pipes and fittings manufactured with precision, consistency and 18+ years of industry expertise.</p>
              <div className="hero-actions">
                <Link className="button primary" to="/products">Explore products</Link>
                <Link className="button ghost" to="/contactus">Request a quote</Link>
              </div>
            </div>
          </section>

          <section className="trust-strip" aria-label="Company highlights">
            <div><strong>18+</strong><span>Years of expertise</span></div>
            <div><strong>PVC / CPVC</strong><span>Versatile pipe systems</span></div>
            <div><strong>uPVC / HDPE</strong><span>Durable pipe systems</span></div>
            <div><strong>Pan-India</strong><span>Customer reach</span></div>
            <div><strong>Quality</strong><span>Built into every product</span></div>
          </section>

          <section className="about-section">
            <div className="section-heading">
              <span className="eyebrow dark">About Shree Balaji Poly Pipes</span>
              <h2>Made with purpose.<br />Delivered with confidence.</h2>
              <p>For nearly two decades, Shree Balaji Poly Pipes has manufactured dependable piping systems for infrastructure, agriculture, housing, irrigation and industrial applications. We combine manufacturing experience, material knowledge and practical project understanding to deliver products that perform consistently in demanding environments.</p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <img src={expertise} alt="Pipe manufacturing expertise" />
                <div>
                  <span>01</span>
                  <h3>Deep expertise</h3>
                  <p>Our experienced team understands the requirements of different flow systems, installation conditions and applications. We use that knowledge to manufacture pipes and fittings with consistent dimensions, reliable joins and dependable day-to-day performance.</p>
                </div>
              </article>
              <article className="feature-card">
                <img src={quality} alt="Quality pipe products" />
                <div>
                  <span>02</span>
                  <h3>Quality first</h3>
                  <p>Quality is built into every stage of production. Controlled raw-material selection, process monitoring and careful inspection help our pipes and fittings maintain strength, durability and long service life.</p>
                </div>
              </article>
            </div>
            <div className="manufacturing-overview">
              <div>
                <span className="eyebrow dark">Manufacturing capability</span>
                <h3>One trusted source for complete piping ranges.</h3>
              </div>
              <div>
                <p>We manufacture a broad range of pipes and fittings for projects that require different material properties and applications. Our range includes PVC, CPVC, uPVC and HDPE pipes, together with compatible fittings for complete system installation.</p>
                <p>PVC pipes and fittings are suitable for versatile flow and distribution applications. CPVC products support higher-temperature and hot-water requirements. uPVC pipes provide rigid, durable pressure systems, while HDPE pipes offer flexibility, impact resistance and excellent suitability for water transfer, irrigation and buried installations.</p>
                <p>Our standard pipe size range covers <strong>1-inch through 7-inch</strong>, helping customers select the right diameter for domestic, agricultural, infrastructure and industrial requirements. Project-specific sizes, classes and quantities can be discussed with our team.</p>
              </div>
            </div>
          </section>

          <section className="product-preview">
            <div>
              <span className="eyebrow">Our product range</span>
              <h2>Solutions for demanding applications.</h2>
            </div>
            <div className="range-list">
              <div><span>PVC</span><p>Versatile pipes and fittings for reliable flow and distribution applications.</p></div>
              <div><span>CPVC</span><p>High-temperature-capable pipes and fittings for hot-water and industrial use.</p></div>
              <div><span>uPVC</span><p>Rigid, durable pipes and fittings for pressure and water distribution systems.</p></div>
              <div><span>HDPE</span><p>Flexible, impact-resistant pipes and fittings for irrigation, transfer and buried systems.</p></div>
            </div>
            <Link className="text-link" to="/products">View all products <b>→</b></Link>
          </section>

          <section className="cta-section">
            <div>
              <span className="eyebrow">Let’s build something reliable</span>
              <h2>Need the right pipe solution?</h2>
              <p>Tell us about your project and our team will help you find the right product range.</p>
            </div>
            <Link className="button light" to="/contactus">Talk to our team</Link>
          </section>
        </main>
        <Footer />
      </>
    );
  }
}

export default Home;
