import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../footer/footer';
import './Products.css';

class Products extends Component {
  state = {
    sections: [
      {
        name: 'PVC',
        description: 'Versatile, corrosion-resistant piping and fittings for dependable flow across a wide range of applications.',
        products: [
          { name: 'PVC Pipes', ranges: ['4-inch', '6-inch', '8-inch'], image: require('./assests/pvc_pipe.jpeg') },
          { name: 'PVC Fittings', ranges: ['Elbow', 'Tee', 'Coupler'], image: require('./assests/pvc_fittings.jpeg') }
        ]
      },
      {
        name: 'uPVC',
        description: 'Rigid, durable piping systems designed for consistent pressure performance and long service life.',
        products: [
          { name: 'uPVC Pipes', ranges: ['Class 1', 'Class 2', 'Class 3'], image: require('./assests/upvc_pipe.jpeg') }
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
            <p>Explore our PVC and uPVC range, designed for strength, consistency and reliable performance.</p>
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
