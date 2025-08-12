// src/components/HomePage.js
import React from "react";
import "./HomePage.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faBullseye, faBrain } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faGithub, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div>
      <header>
        <h2 className="webname">COGNITIVE HOME TRAINER FOR KIDS</h2>
        <a className="logo" href="/"><img src="" alt="" /></a>
        <nav>
          <ul className="nav__links">
            <Link className="cta" to="/about">About</Link>
           <Link className="cta" to="/login">Login</Link>
         
        
        <Link className="cta" to="/Dashboard">Dashboard</Link>

      
       <Link className="cta" to="/signup">Sign Up</Link>
       </ul>
</nav>
        <p className="menu cta">Menu</p>
      </header>

      <div id="mobile__menu" className="overlay">
        <a className="close">&times;</a>
        <div className="overlay__content">
          <a href="#">Services</a>
          <a href="#">Feautres</a>
          <a href="#">About</a>
        </div>
      </div>

      <div className="landing-container">
        <div className="gradient-background">
          <div className="landingtext">
            <h1 className="poppins-text">
              BrainBloom:Your cognitive oasis for nurturing minds and inspiring future.
            </h1>
          </div>
          <div className="main-frame">
            <img src="images/theme.png" alt="Main Frame" />
          </div>
        </div>
      </div>

      <section id="features">
        <div className="row">
          <div className="feature-box col-lg-4">
            <FontAwesomeIcon icon={faCircleCheck} beatFade size="2x" style={{ color: '#b3009b' }} />
            <h3 style={{ color: '#e74c3c' }}><strong>Cognitive Games</strong></h3>
            <p>BrainBloom's cognitive games are carefully curated to stimulate various aspects of a child's cognitive development.</p>
          </div>
          <div className="feature-box col-lg-4">
            <FontAwesomeIcon icon={faBullseye} beatFade size="2x" style={{ color: '#b3009b' }} />
            <h3><strong>EEG Feedback</strong></h3>
            <p>What sets BrainBloom apart is its integration of EEG technology.</p>
          </div>
          <div className="feature-box col-lg-4">
            <FontAwesomeIcon icon={faBrain} beatFade size="2x" style={{ color: '#b3009b' }} />
            <h3><strong>Progress Tracking</strong></h3>
            <p>BrainBloom keeps detailed records of a child's performance and progress throughout their cognitive game journey.</p>
          </div>
        </div>
      </section>

      {/* Game Sections */}
      <h2 style={{ textAlign: 'center', backgroundColor: '#00003a', color: 'white', padding: '20px 0' }}><strong>Explore Our Games</strong></h2>
      <h2 style={{ textAlign: 'center' }}>For Ages 3-5!</h2>
      <div className="container">
        <div className="slider-wrapper">
          <ul className="image-list">
          

            <a href="attention.html"><img className="image-item" src="images/img-1.jpg" alt="img-1" /></a>
            <a href="patterndrop.html"><img className="image-item" src="images/img-2.jpg" alt="img-2" /></a>
            <a href="multiply.html"><img className="image-item" src="images/img-3.jpg" alt="img-3" /></a>
            <a href="bodyparts.html"><img className="image-item" src="images/img-2.jpg" alt="img-2" /></a>
          </ul>
        </div>
        <div className="slider-scrollbar">
          <div className="scrollbar-track">
            <div className="scrollbar-thumb"></div>
          </div>
        </div>
      </div>

      <h2 style={{ textAlign: 'center' }}>For Ages 5-7!</h2>
      <div className="container">
        <div className="slider-wrapper">
          <ul className="image-list">
            <a href="lettermatch.html"><img className="image-item" src="images/img-1.jpg" alt="img-1" /></a>
            <a href="patternmatch.html"><img className="image-item" src="images/img-8.jpg" alt="img-2" /></a>
            <a href="visual-quiz.html"><img className="image-item" src="images/img-4.jpg" alt="img-4" /></a>
            <a href="math-ai-game.html"><img className="image-item" src="images/img-3.jpg" alt="img-3" /></a>
            <a href="fruit-counting.html"><img className="image-item" src="images/img-2.jpg" alt="img-3" /></a>
          </ul>
        </div>
        <div className="slider-scrollbar">
          <div className="scrollbar-track">
            <div className="scrollbar-thumb"></div>
          </div>
        </div>
      </div>

      <h2 style={{ textAlign: 'center' }}>For Ages 7-10!</h2>
      <div className="container">
        <div className="slider-wrapper">
          <ul className="image-list">
            
            <a href="pictoword.html"><img className="image-item" src="images/img-5.jpg" alt="img-5" /></a>
            <a href="multiply-game.html"><img className="image-item" src="images/img-6.jpg" alt="img-6" /></a>
            <a href="reason.html"><img className="image-item" src="images/img-7.jpg" alt="img-7" /></a>
            <a href="patternmatch.html"><img className="image-item" src="images/img-8.jpg" alt="img-8" /></a>
          </ul>
        </div>
        <div className="slider-scrollbar">
          <div className="scrollbar-track">
            <div className="scrollbar-thumb"></div>
          </div>
        </div>
      </div>

      {/* Quotes Section */}
      <div className="skills">
        <div className="skill-row">
          <img className="quote1_pic" src="images/quote1.jpg" alt="Quote1" />
          <span className="scientist-name">❛Brian Herbert❜</span>
          <p class="quote-line">The capacity to learn is a gift, the ability to learn is a skill & the willingness to learn is a choice.</p>
        </div>
        <div className="skill-row">
          <img className="quote2_pic" src="images/quote2.jpg" alt="Quote2" />
          <span className="scientist-name">❝Margaret Mead❞</span>
          <p class="quote-line">Children must be taught how to think, not what to think.</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
  <div className="footer-container">
    <div className="footer-section logo-section">
      <img src="logo.png" alt="Company Logo" className="footer-logo" />
      <p className="company-name">BrainBloom</p>
    </div>

    <div className="footer-section">
      <h3>About</h3>
      <ul>
        <li>FAQ</li>
        <li>Contact Us</li>
      </ul>
    </div>

    <div className="footer-section">
      <h3>Stay Tuned!</h3>
      <ul>
        <li>Discord</li>
        <li>Facebook</li>
        <li>Twitter</li>
        <li>LinkedIn</li>
      </ul>
    </div>

    <div className="footer-section">
      <h3>Follow Us</h3>
      <div className="social-icons">
        <i className="fab fa-facebook-f"></i>
        <i className="fab fa-github"></i>
        <i className="fab fa-instagram"></i>
        <i className="fab fa-linkedin-in"></i>
      </div>
    </div>
  </div>

  <hr />
  <p className="footer-bottom">© 2025 BrainBloom. All rights reserved.</p>
</footer>

    </div>
  );
};

export default HomePage;
