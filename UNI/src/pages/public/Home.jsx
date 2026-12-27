
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  const goToLogin = () => {
    navigate('/login');
  };

  const goToRegister = () => {
    navigate('/register');
  };

  return (
    <div className="home-page">

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">

          <a className="navbar-brand fw-bold home-logo" href="#home">
            UNI <span>NETWORK</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#homeNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="homeNavbar">

            <ul className="navbar-nav ms-auto align-items-lg-center">

              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#features">Features</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#community">Community</a>
              </li>

              <li className="nav-item ms-lg-3">
                <button
                  className="btn btn-outline-primary px-4"
                  onClick={goToLogin}
                >
                  Login
                </button>
              </li>

              <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                <button
                  className="btn btn-primary px-4"
                  onClick={goToRegister}
                >
                  Join Now
                </button>
              </li>

            </ul>

          </div>
        </div>
      </nav>


      {/* HERO SECTION */}
      <section className="hero-section" id="home">

        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">

              <span className="hero-label">
                UNIVERSITY COLLABORATION PLATFORM
              </span>

              <h1 className="hero-title mt-3">
                Connect. Collaborate.
                <span> Innovate.</span>
              </h1>

              <p className="hero-description mt-4">
                Bringing students, mentors and researchers together
                across universities to share ideas, build teams and
                develop innovative solutions.
              </p>

              <div className="mt-4 d-flex flex-wrap gap-3">

                <button
                  className="btn btn-primary btn-lg px-4"
                  onClick={goToRegister}
                >
                  Get Started
                </button>

                <a
                  href="#features"
                  className="btn btn-outline-primary btn-lg px-4"
                >
                  Explore Features
                </a>

              </div>

            </div>

            <div className="col-lg-6 mt-5 mt-lg-0">

              <div className="hero-image-box">
                <img
                  src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1000"
                  alt="University students collaborating"
                  className="img-fluid hero-image"
                />
              </div>

            </div>

          </div>
        </div>

      </section>


      {/* ABOUT SECTION */}
      <section className="about-section py-5" id="about">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-5 mb-4 mb-lg-0">

              <h6 className="section-subtitle">
                ABOUT UNI NETWORK
              </h6>

              <h2 className="section-title">
                Connecting Universities Through Innovation
              </h2>

            </div>

            <div className="col-lg-7">

              <p className="about-description">
                UNI NETWORK is a university collaboration platform
                designed to connect students, mentors, researchers
                and innovation communities.
              </p>

              <p className="about-description">
                The platform helps users share ideas, create projects,
                discover collaborators, form teams and access mentorship
                opportunities across participating universities.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* FEATURES SECTION */}
      <section className="features-section py-5" id="features">

        <div className="container">

          <div className="text-center mb-5">

            <h6 className="section-subtitle">
              WHAT WE OFFER
            </h6>

            <h2 className="section-title">
              Explore Our Platform
            </h2>

            <p className="text-muted">
              Everything you need to collaborate and innovate.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-6 col-lg-4">
              <div className="feature-card h-100">
                <div className="feature-icon">01</div>
                <h5>Project Collaboration</h5>
                <p>
                  Create projects, share ideas and work together
                  with people from different universities.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="feature-card h-100">
                <div className="feature-icon">02</div>
                <h5>Find Collaborators</h5>
                <p>
                  Discover people with matching skills,
                  interests and project goals.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="feature-card h-100">
                <div className="feature-icon">03</div>
                <h5>Team Formation</h5>
                <p>
                  Build project teams and collaborate
                  with other members.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="feature-card h-100">
                <div className="feature-icon">04</div>
                <h5>Mentorship</h5>
                <p>
                  Connect with mentors who can guide
                  your academic and innovation journey.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="feature-card h-100">
                <div className="feature-icon">05</div>
                <h5>Research Collaboration</h5>
                <p>
                  Share research projects and connect
                  with other researchers.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="feature-card h-100">
                <div className="feature-icon">06</div>
                <h5>Innovation Communities</h5>
                <p>
                  Join innovation communities and
                  participate in creative activities.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* COMMUNITY SECTION */}
      <section className="community-section py-5" id="community">

        <div className="container text-center">

          <h6 className="section-subtitle">
            JOIN THE COMMUNITY
          </h6>

          <h2 className="section-title">
            Your Ideas Can Make a Difference
          </h2>

          <p className="community-description mx-auto">
            Connect with university communities, discover opportunities
            and turn your ideas into meaningful projects.
          </p>

          <button
            className="btn btn-primary btn-lg px-5 mt-3"
            onClick={goToRegister}
          >
            Join UNI NETWORK
          </button>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="home-footer">

        <div className="container">

          <div className="row py-5">

            <div className="col-lg-5 mb-4">

              <h4 className="footer-logo">
                UNI <span>NETWORK</span>
              </h4>

              <p>
                Connecting universities, people and ideas
                through collaboration and innovation.
              </p>

            </div>

            <div className="col-md-6 col-lg-3 mb-4">

              <h5>Quick Links</h5>

              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#community">Community</a></li>
              </ul>

            </div>

            <div className="col-md-6 col-lg-4 mb-4">

              <h5>Get Started</h5>

              <p>
                Become part of the university collaboration community.
              </p>

              <button
                className="btn btn-primary"
                onClick={goToRegister}
              >
                Create Account
              </button>

            </div>

          </div>

          <div className="footer-bottom text-center py-3">
            © 2026 UNI NETWORK. All rights reserved.
          </div>

        </div>

      </footer>

    </div>
  );
}

export default Home;
