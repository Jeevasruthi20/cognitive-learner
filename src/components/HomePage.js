// src/components/HomePage.js
import React from "react";
import "./HomePage.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faBullseye, faBrain } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faGithub, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router-dom';
import SessionTimer from './SessionTimer';

const HomePage = () => {
  return (
    <div>
      <SessionTimer />
      <header>
        <h2 className="webname">COGNITIVE HOME TRAINER FOR KIDS</h2>
        <a className="logo" href="/"><img src="" alt="" /></a>
        <nav>
          <ul className="nav__links">
            <Link className="cta" to="/about">About</Link>
           <Link className="cta" to="/login">Login</Link>
         
        
        <Link className="cta" to="/dashboard">Dashboard</Link>

      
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
            <img src="images/1.jpg" alt="Main Frame" />
          </div>
        </div>
      </div>

      <section id="features">
        <div className="row">
          <div className="feature-box col-lg-4">
            <FontAwesomeIcon icon={faCircleCheck} beatFade size="2x" style={{ color: '#e74c3c' }} />
            <h3 style={{ color: '#e74c3c' }}><strong>Cognitive Games</strong></h3>
            <p>BrainBloom's cognitive games are carefully curated to stimulate various aspects of a child's cognitive development.</p>
          </div>
          <div className="feature-box col-lg-4">
            <FontAwesomeIcon icon={faBullseye} beatFade size="2x" style={{ color: '#e74c3c' }} />
            <h3 style={{ color: '#e74c3c' }}><strong>EEG Feedback</strong></h3>
            <p>What sets BrainBloom apart is its integration of EEG technology.</p>
          </div>
          <div className="feature-box col-lg-4">
            <FontAwesomeIcon icon={faBrain} beatFade size="2x" style={{ color: '#e74c3c' }} />
            <h3 style={{ color: '#e74c3c' }}><strong>Progress Tracking</strong></h3>
            <p>BrainBloom keeps detailed records of a child's performance and progress throughout their cognitive game journey.</p>
          </div>
        </div>
      </section>

      {/* Game Sections */}
      <h2 style={{ textAlign: 'center', backgroundColor: '#D6A99D', color: 'white', padding: '20px 0' }}><strong>Explore Our Games</strong></h2>
      <h2 style={{ textAlign: 'center' }}>For Ages 3-5!</h2>
      <div className="container">
        <div className="slider-wrapper">
          <ul className="image-list">
            <Link className="game-link" to="/play/attention">
              <img className="image-item" src="images/2.jpg" alt="Attention" />
              <div className="game-overlay">
                <div className="game-title">Attention</div>
                <div className="game-desc">Boost focus by popping balloons before they disappear.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/patterndrop">
              <img className="image-item" src="images/3.jpg" alt="Pattern Drop" />
              <div className="game-overlay">
                <div className="game-title">Pattern Drop</div>
                <div className="game-desc">Catch and match patterns as they fall.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/multiply">
              <img className="image-item" src="images/6.jpg" alt="Multiply" />
              <div className="game-overlay">
                <div className="game-title">Learn Counting</div>
                <div className="game-desc">Practice Counting along</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/bodyparts">
              <img className="image-item" src="images/5.jpg" alt="Body Parts" />
              <div className="game-overlay">
                <div className="game-title">Body Parts</div>
                <div className="game-desc">Learn and identify body parts interactively.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/maze">
              <img className="image-item" src="images/7.jpg" alt="Maze" />
              <div className="game-overlay">
                <div className="game-title">Maze</div>
                <div className="game-desc">Find the path through fun mazes.</div>
              </div>
            </Link>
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
            <Link className="game-link" to="/play/lettermatch">
              <img className="image-item" src="images/8.jpg" alt="Letter Match" />
              <div className="game-overlay">
                <div className="game-title">Letter Match</div>
                <div className="game-desc">Pair letters and sounds to build phonics.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/patternmatch">
              <img className="image-item" src="images/14.jpg" alt="Pattern Match" />
              <div className="game-overlay">
                <div className="game-title">Pattern Match</div>
                <div className="game-desc">Spot and complete repeating patterns.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/visualquiz">
              <img className="image-item" src="images/12.jpg" alt="Visual Quiz" />
              <div className="game-overlay">
                <div className="game-title">Visual Quiz</div>
                <div className="game-desc">Answer image‑based questions quickly.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/mathai">
              <img className="image-item" src="images/11.jpg" alt="Math AI" />
              <div className="game-overlay">
                <div className="game-title">Math Addition</div>
                <div className="game-desc">Practice math with adaptive questions.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/fruitcounting">
              <img className="image-item" src="images/13.jpg" alt="Fruit Counting" />
              <div className="game-overlay">
                <div className="game-title">Fruit Counting</div>
                <div className="game-desc">Count fruits to build early numeracy.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/spot-the-difference">
              <img className="image-item" src="images/10.jpg" alt="Spot the Difference" />
              <div className="game-overlay">
                <div className="game-title">Spot the Difference</div>
                <div className="game-desc">Find differences to sharpen attention.</div>
              </div>
            </Link>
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
            <Link className="game-link" to="/play/pictoword">
              <img className="image-item" src="images/15.jpg" alt="Pictoword" />
              <div className="game-overlay">
                <div className="game-title">Identify the colours</div>
                <div className="game-desc">Match colours with words to build vocabulary.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/multiplygame">
              <img className="image-item" src="images/16.jpg" alt="Multiplication Game" />
              <div className="game-overlay">
                <div className="game-title">Multiplication Game</div>
                <div className="game-desc">Timed multiplication challenges for speed.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/reason">
              <img className="image-item" src="images/17.jpg" alt="Reasoning" />
              <div className="game-overlay">
                <div className="game-title">Reasoning</div>
                <div className="game-desc">Solve logic puzzles to train reasoning.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/patternmatch">
              <img className="image-item" src="images/18.jpg" alt="Pattern Match" />
              <div className="game-overlay">
                <div className="game-title">Pattern Match</div>
                <div className="game-desc">Spot sequences and predict the next tile.</div>
              </div>
            </Link>
            <Link className="game-link" to="/play/suduko">
              <img className="image-item" src="images/7.jpg" alt="Sudoku" />
              <div className="game-overlay">
                <div className="game-title">Sudoku</div>
                <div className="game-desc">Fill 1–9 without repeats in rows, cols, blocks.</div>
              </div>
            </Link>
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
          <img className="quote1_pic" src="f1.jpg" alt="Quote1" />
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
