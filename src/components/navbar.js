import React, { Component } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './navbar.css';

class Navbar extends Component {
  state = { isOpen: false };

  toggleMenu = () => this.setState(({ isOpen }) => ({ isOpen: !isOpen }));
  closeMenu = () => this.setState({ isOpen: false });

  render() {
    const { isOpen } = this.state;
    const logo = `${process.env.PUBLIC_URL}/SBPL_Logo.png`;
    return (
      <header className="site-header">
        <nav className="navbar" aria-label="Main navigation">
          <Link className="brand" to="/" onClick={this.closeMenu}>
            <img src={logo} alt="Shree Balaji Poly Pipes" />
          </Link>
          <button className={`menu-toggle ${isOpen ? 'open' : ''}`} onClick={this.toggleMenu} aria-label="Toggle navigation" aria-expanded={isOpen}>
            <span /><span /><span />
          </button>
          <div className={`nav-panel ${isOpen ? 'open' : ''}`}>
            <NavLink exact to="/" activeClassName="active" onClick={this.closeMenu}>Home</NavLink>
            <NavLink to="/products" activeClassName="active" onClick={this.closeMenu}>Products</NavLink>
            <NavLink to="/contactus" activeClassName="active" onClick={this.closeMenu}>Contact</NavLink>
            <Link className="nav-cta" to="/contactus" onClick={this.closeMenu}>Get a quote</Link>
          </div>
        </nav>
      </header>
    );
  }
}

export default Navbar;
