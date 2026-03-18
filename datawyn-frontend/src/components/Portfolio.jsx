import { useEffect } from 'react'
import portfolioData, { portfolioFilters } from '../data/portfolioData'

function Portfolio() {
  useEffect(() => {
    const triggerLayoutRefresh = () => {
      window.dispatchEvent(new Event('resize'))
    }

    const timer1 = setTimeout(triggerLayoutRefresh, 50)
    const timer2 = setTimeout(triggerLayoutRefresh, 300)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <section id="portfolio" className="portfolio section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Portfolio</h2>
        <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="isotope-layout" data-default-filter="*" data-layout="masonry" data-sort="original-order">
          <ul className="portfolio-filters isotope-filters" data-aos="fade-up" data-aos-delay="200">
            {portfolioFilters.map((filter) => (
              <li key={filter.id} data-filter={filter.filter} className={filter.active ? 'filter-active' : undefined}>
                {filter.label}
              </li>
            ))}
          </ul>

          <div className="row gy-4 isotope-container" data-aos="fade-up" data-aos-delay="300">
            {portfolioData.map((project) => (
              <div key={project.id} className={`col-xl-4 col-lg-6 portfolio-item isotope-item ${project.category}`}>
                <div className="portfolio-wrapper">
                  <div className="portfolio-image">
                    <img src={project.image} alt={project.alt} className="img-fluid" loading="lazy" />
                    <div className="portfolio-hover">
                      <div className="portfolio-actions">
                        <a href={project.image} className="glightbox action-btn preview-btn" title="Preview Project">
                          <i className="bi bi-eye"></i>
                        </a>
                        <a href="#" className="action-btn details-btn" title="View Details">
                          <i className="bi bi-arrow-up-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="portfolio-content">
                    <div className="portfolio-meta">
                      <span className="project-type">{project.type}</span>
                      <div className="project-rating">
                        <i className="bi bi-star-fill"></i>
                        <span>{project.rating}</span>
                      </div>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="portfolio-description">{project.description}</p>
                    <div className="portfolio-tech">
                      {project.tech.map((t, i) => (
                        <span key={i} className="tech-badge">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="portfolio-cta text-center" data-aos="fade-up" data-aos-delay="400">
          <h4>Ready to start your next project?</h4>
          <p>Let&apos;s work together to bring your digital vision to life</p>
          <div className="cta-buttons">
            <a href="#contact" className="btn btn-primary">
              Start a Project
            </a>
            <a href="#portfolio" className="btn btn-outline">
              View All Work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Portfolio