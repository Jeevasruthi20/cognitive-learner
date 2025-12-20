import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  useEffect(() => {
    // Animate stats on scroll
    const observerOptions = {
      threshold: 0.5,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe all stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'all 0.6s ease';
      observer.observe(card);
    });

    // Add hover effects to feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.borderLeftColor = '#4facfe';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.borderLeftColor = '#667eea';
      });
    });

    // Cleanup function
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="about-page">
      <Link to="/" className="back-btn">← Back to Home</Link>
      
      <div className="container">
        <div className="header">
          <h1>🧠 BrainBloom</h1>
          <p>Empowering minds through interactive educational gaming</p>
        </div>

        <div className="content-section mission-section">
          <h2>Our Mission</h2>
          <p>
            BrainBloom is dedicated to making learning engaging, accessible, and fun for everyone. 
            We believe that education should be an adventure, not a chore. Through our carefully crafted 
            games and interactive experiences, we help develop critical thinking, problem-solving skills, 
            and cognitive abilities while keeping users entertained and motivated.
          </p>
        </div>

        <div className="content-section">
          <h2 className="section-title">What We Offer</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Targeted Learning</h3>
              <p>Our games are designed to target specific cognitive skills including attention, memory, reasoning, and visual processing.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Progress Tracking</h3>
              <p>Monitor your improvement with detailed analytics and progress reports that show your cognitive development over time.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎮</div>
              <h3>Engaging Gameplay</h3>
              <p>Enjoy a variety of game types that keep learning fresh and exciting, from puzzles to pattern recognition challenges.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔬</div>
              <h3>Science-Based</h3>
              <p>All our games are built on cognitive science principles and designed to provide real cognitive benefits.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Accessible Anywhere</h3>
              <p>Play on any device, anytime, anywhere. Your progress syncs across all your devices for seamless learning.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🌟</div>
              <h3>Adaptive Difficulty</h3>
              <p>Our games automatically adjust to your skill level, ensuring you're always challenged but never overwhelmed.</p>
            </div>
          </div>
        </div>

        <div className="content-section games-section">
          <h2>Our Game Collection</h2>
          
          <div className="games-grid">
            <div className="game-card">
              <div className="game-icon">🔍</div>
              <h4>Spot the Difference</h4>
              <p>Enhance visual attention and detail recognition skills by finding subtle differences between images.</p>
            </div>
            
            <div className="game-card">
              <div className="game-icon">🧩</div>
              <h4>Jigsaw Puzzles</h4>
              <p>Improve spatial reasoning and visual memory with engaging puzzle challenges.</p>
            </div>
            
            <div className="game-card">
              <div className="game-icon">🎯</div>
              <h4>Attention Training</h4>
              <p>Boost focus and concentration through targeted attention exercises and games.</p>
            </div>
            
            <div className="game-card">
              <div className="game-icon">🔢</div>
              <h4>Math Challenges</h4>
              <p>Strengthen mathematical thinking and problem-solving abilities with fun math games.</p>
            </div>
            
            <div className="game-card">
              <div className="game-icon">🔤</div>
              <h4>Letter Matching</h4>
              <p>Develop language skills and pattern recognition through letter and word games.</p>
            </div>
            
            <div className="game-card">
              <div className="game-icon">🎨</div>
              <h4>Pattern Recognition</h4>
              <p>Enhance logical thinking and pattern identification skills with engaging challenges.</p>
            </div>
            
            <div className="game-card">
              <div className="game-icon">🏃</div>
              <h4>Maze Navigation</h4>
              <p>Improve spatial awareness and planning skills through maze-solving adventures.</p>
            </div>
            
            <div className="game-card">
              <div className="game-icon">👁️</div>
              <h4>Visual Quizzes</h4>
              <p>Test and improve visual processing and memory with interactive visual challenges.</p>
            </div>
          </div>
        </div>

        <div className="content-section">
          <div className="stats-section">
            <div className="stat-card">
              <div className="stat-number">10+</div>
              <div className="stat-label">Game Types</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Levels</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Availability</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Free Access</div>
            </div>
          </div>
        </div>

        <div className="content-section team-section">
          <h2>Who We Are</h2>
          <p>
            BrainBloom is created by a team passionate about education technology and cognitive development. 
            We combine expertise in game design, cognitive psychology, and educational theory to create 
            experiences that are not only fun but genuinely beneficial for brain health and learning.
          </p>
          <p>
            Our platform is designed to be inclusive and accessible to learners of all ages and abilities. 
            Whether you're a student looking to improve your academic performance, a professional wanting 
            to maintain cognitive sharpness, or someone simply interested in brain training, BrainBloom 
            has something for you.
          </p>
        </div>

        <div className="content-section contact-section">
          <h2>Get Started Today</h2>
          <p>
            Ready to boost your cognitive abilities and have fun while doing it? 
            Start your BrainBloom journey today and discover the power of educational gaming.
          </p>
          <Link to="/" className="btn">Start Playing</Link>
          <Link to="/dashboard" className="btn">View Dashboard</Link>
        </div>
      </div>
    </div>
  );
};

export default About;
