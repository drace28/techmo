import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../footer/footer';
import './Products.css';

const placeholderImage = (label, color) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620"><rect width="900" height="620" fill="#edf0ed"/><circle cx="450" cy="280" r="155" fill="${color}" opacity=".17"/><path d="M300 335c0-78 58-141 150-141s150 63 150 141-58 141-150 141-150-63-150-141zm58 0c0 48 39 86 92 86s92-38 92-86-39-86-92-86-92 38-92 86z" fill="${color}"/><text x="450" y="535" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#173f35">${label}</text><text x="450" y="575" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" letter-spacing="3" fill="#68756f">PLACEHOLDER IMAGE</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

class Products extends Component {
  state = {
    sections: [
      {
        name: 'PVC',
        description: 'Versatile, corrosion-resistant piping and fittings for dependable flow across domestic, agriculture and industrial applications.',
        products: [
          { name: 'PVC Pipes', ranges: ['1-inch', '2-inch', '3-inch', '4-inch', '5-inch', '6-inch', '7-inch'], image: require('./assests/pvc_pipe.jpeg') },
          { name: 'PVC Fittings', ranges: ['Elbow', 'Tee', 'Coupler', 'Reducer', 'Union'], image: require('./assests/pvc_fittings.jpeg') }
        ]
      },
      {
        name: 'CPVC',
        description: 'High-temperature-capable piping and fittings for hot-water, process and industrial applications.',
        products: [
          { name: 'CPVC Pipes', ranges: ['1-inch', '2-inch', '3-inch', '4-inch', '5-inch', '6-inch', '7-inch'], image: require('./assests/cpvc_pipe.jpeg') },
          { name: 'CPVC Fittings', ranges: ['Elbow', 'Tee', 'Coupler', 'Reducer', 'Union'], image: placeholderImage('CPVC Fittings', '#d98245') }
        ]
      },
      {
        name: 'uPVC',
        description: 'Rigid, durable pressure piping and fittings designed for consistent water distribution and long service life.',
        products: [
          { name: 'uPVC Pipes', ranges: ['1-inch', '2-inch', '3-inch', '4-inch', '5-inch', '6-inch', '7-inch'], image: require('./assests/upvc_pipe.jpeg') },
          { name: 'uPVC Fittings', ranges: ['Elbow', 'Tee', 'Coupler', 'Reducer', 'Union'], image: placeholderImage('uPVC Fittings', '#397ca5') }
        ]
      },
      {
        name: 'HDPE',
        description: 'Flexible, impact-resistant pipes and fittings for irrigation, water transfer, agricultural and buried installations.',
        products: [
          { name: 'HDPE Pipes', ranges: ['1-inch', '2-inch', '3-inch', '4-inch', '5-inch', '6-inch', '7-inch'], image: placeholderImage('HDPE Pipes', '#2f4f45') },
          { name: 'HDPE Fittings', ranges: ['Elbow', 'Tee', 'Coupler', 'Reducer', 'End Cap'], image: placeholderImage('HDPE Fittings', '#536f64') }
        ]
      }
    ],
    activeSection: 'PVC'
  };

  setActiveSection = (activeSection) => this.setState({ activeSection });

  render() {
    const { sections, activeSection } = this.state;
    const current = sections.find((section) => section.name === activeSection);
    return (
      <>
        <main className="products-page">
          <section className="page-hero products-hero">
            <span className="eyebrow">Products</span>
            <h1>Engineered pipes.<br /><em>Built for the long run.</em></h1>
            <p>Explore our complete PVC, CPVC, uPVC and HDPE range, designed for strength, consistency and reliable performance.</p>
          </section>
          <section className="catalog">
            <div className="catalog-tabs" role="tablist">
              {sections.map((section) => (
                <button key={section.name} className={section.name === activeSection ? 'active' : ''} onClick={() => this.setActiveSection(section.name)} role="tab" aria-selected={section.name === activeSection}>
                  {section.name}
                </button>
              ))}
            </div>
            <div className="catalog-intro">
              <span>{activeSection} range</span>
              <h2>{activeSection} products</h2>
              <p>{current.description}</p>
            </div>
            <div className="product-grid">
              {current.products.map((product, index) => (
                <article className="product-card" key={product.name}>
                  <div className="product-image"><img src={product.image} alt={product.name} /></div>
                  <div className="product-body">
                    <span>0{index + 1}</span>
                    <h3>{product.name}</h3>
                    <ul>{product.ranges.map((range) => <li key={range}>{range}</li>)}</ul>
                    <Link to="/contactus">Enquire about this product →</Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="catalog-cta">
            <div><span className="eyebrow">Need help choosing?</span><h2>Let’s match the right range to your project.</h2></div>
            <Link className="button primary" to="/contactus">Contact our team</Link>
          </section>
        </main>
        <Footer />
      </>
    );
  }
}

export default Products;
