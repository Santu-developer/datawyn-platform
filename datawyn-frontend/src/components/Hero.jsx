
function Hero() {
  return (
    <section id="hero" className="hero section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6" data-aos="fade-right" data-aos-delay="100">
            <div className="hero-content">
              <h1>Building Modern IT Solutions for Growing Businesses</h1>
              <p>
                Datawyn delivers reliable software development, scalable backend systems, and cloud-based solutions. 
                We help businesses build secure, high-performance applications using modern technologies and best practices.
              </p>
              <div className="hero-buttons">
                <a href="#" className="btn btn-primary">
                  Get Started
                </a>
                <a href="#" className="btn btn-outline">
                  View Projects
                </a>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <span
                    className="stat-number purecounter"
                    data-purecounter-start="0"
                    data-purecounter-end="120"
                    data-purecounter-duration="1"
                  ></span>
                  <span className="stat-label">Projects Delivered</span>
                </div>
                <div className="stat-item">
                  <span
                    className="stat-number purecounter"
                    data-purecounter-start="0"
                    data-purecounter-end="98"
                    data-purecounter-duration="1"
                  ></span>
                  <span className="stat-label">Client Satisfaction (%)</span>
                </div>
                <div className="stat-item">
                  <span
                    className="stat-number purecounter"
                    data-purecounter-start="0"
                    data-purecounter-end="20"
                    data-purecounter-duration="1"
                  ></span>
                  <span className="stat-label">Team Members</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
            <div className="hero-visual">
              <div className="hero-image">
                <img src="assets/img/misc/misc-16.webp" alt="Datawyn IT Solutions" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-bg-elements">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-particles"></div>
      </div>
    </section>
  )
}

export default Hero