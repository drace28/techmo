import "./App.css";
import React, { Component, useEffect } from "react";
import LoadingBar from 'react-top-loading-bar'

import NavBar from "./components/navbar";
import Home from "./components/home/home";
import Slider from "./components/products/Products.js";
import Contact from "./components/contact_us/contact";
import { Analytics } from "@vercel/analytics/react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  useLocation,
} from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const previousBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = previousBehavior;
  }, [pathname]);

  return null;
};

export default class App extends Component {

  state = {
    progress: 0
  }

  pageSize = 15;

  setProgress = (progress) => {
    this.setState({ progress: progress })
  }

  render() {
    return (
      <>
        <div>
          <div style={{ display: "flex" }}> </div>
          <Router>
            <ScrollToTop />
            <NavBar />
            <Switch>
              <Route path="/products">
                <Slider
                  pageSize={this.pageSize}
                  setProgress={this.setProgress}
                />
              </Route>
              {/* <Route path="/aboutus">
                <AboutUs />
              </Route> */}
              <Route path="/contactus">
                <Contact />
              </Route>
              <Route path="/">
                <Home />
              </Route>
            </Switch>
            <LoadingBar
              color='#7c8dd9'
              height={4}
              progress={this.state.progress} />
          </Router>
        </div>
        <Analytics />
      </>
    );
  }
}