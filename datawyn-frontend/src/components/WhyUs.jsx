// function Clients() {
//   return (
//     <section id="why-us" className="why-us section">
//       <div className="container section-title" data-aos="fade-up">
//         <h2>Why Us</h2>
//         <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
//       </div>

//       <div className="container" data-aos="fade-up" data-aos-delay="100">
//         <div className="row g-4">
//           <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
//             <div className="feature-card">
//               <div className="icon-wrapper">
//                 <i className="bi bi-palette-fill"></i>
//               </div>
//               <h4>Creative Excellence</h4>
//               <p>
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
//                 dolore magna aliqua ut enim ad minim veniam.
//               </p>
//               <div className="feature-stats">
//                 <span className="stat-number" data-purecounter-start="0" data-purecounter-end="95" data-purecounter-duration="2">
//                   95
//                 </span>
//                 <span className="stat-label">% Client Satisfaction</span>
//               </div>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
//             <div className="feature-card">
//               <div className="icon-wrapper">
//                 <i className="bi bi-graph-up-arrow"></i>
//               </div>
//               <h4>Proven Results</h4>
//               <p>
//                 Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
//                 consequat duis aute irure dolor in reprehenderit.
//               </p>
//               <div className="feature-stats">
//                 <span className="stat-number" data-purecounter-start="0" data-purecounter-end="200" data-purecounter-duration="2">
//                   200
//                 </span>
//                 <span className="stat-label">% ROI Increase</span>
//               </div>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="400">
//             <div className="feature-card">
//               <div className="icon-wrapper">
//                 <i className="bi bi-award-fill"></i>
//               </div>
//               <h4>Expert Team</h4>
//               <p>
//                 Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
//                 laborum sed ut perspiciatis unde omnis.
//               </p>
//               <div className="feature-stats">
//                 <span className="stat-number" data-purecounter-start="0" data-purecounter-end="50" data-purecounter-duration="2">
//                   50
//                 </span>
//                 <span className="stat-label">+ Awards Won</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="row mt-5">
//           <div className="col-lg-6" data-aos="fade-right" data-aos-delay="200">
//             <div className="feature-showcase">
//               <img src="assets/img/illustration/illustration-14.webp" alt="Creative Process" className="img-fluid" />
//             </div>
//           </div>

//           <div className="col-lg-6" data-aos="fade-left" data-aos-delay="300">
//             <div className="feature-content">
//               <h3>Why Leading Brands Choose Us</h3>
//               <p className="lead">
//                 Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur
//                 excepteur sint occaecat.
//               </p>

//               <div className="feature-list">
//                 <div className="feature-item">
//                   <div className="feature-icon">
//                     <i className="bi bi-check-circle-fill"></i>
//                   </div>
//                   <div className="feature-text">
//                     <h5>Strategic Thinking</h5>
//                     <p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.</p>
//                   </div>
//                 </div>

//                 <div className="feature-item">
//                   <div className="feature-icon">
//                     <i className="bi bi-check-circle-fill"></i>
//                   </div>
//                   <div className="feature-text">
//                     <h5>Data-Driven Approach</h5>
//                     <p>Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.</p>
//                   </div>
//                 </div>

//                 <div className="feature-item">
//                   <div className="feature-icon">
//                     <i className="bi bi-check-circle-fill"></i>
//                   </div>
//                   <div className="feature-text">
//                     <h5>24/7 Support</h5>
//                     <p>Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit.</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="cta-wrapper">
//                 <a href="#" className="btn btn-primary">
//                   Start Your Project
//                 </a>
//                 <a href="#" className="btn btn-outline">
//                   View Portfolio
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Clients



import whyUsData from '../data/whyUsData'

function WhyUs() {
  const { cards, showcaseImage, content, ctaButtons } = whyUsData

  return (
    <section id="why-us" className="why-us section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Why Choose Datawyn</h2>
        <p>
          Delivering reliable IT solutions with a focus on performance, scalability, and real-world business impact.
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-4">
          {cards.map((card) => (
            <div key={card.id} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={card.delay}>
              <div className="feature-card">
                <div className="icon-wrapper">
                  <i className={card.icon}></i>
                </div>
                <h4>{card.title}</h4>
                <p>{card.description}</p>
                <div className="feature-stats">
                  <span
                    className="stat-number"
                    data-purecounter-start="0"
                    data-purecounter-end={card.statEnd}
                    data-purecounter-duration="2"
                  >
                    {card.statEnd}
                  </span>
                  <span className="stat-label">{card.statLabel}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-5">
          <div className="col-lg-6" data-aos="fade-right" data-aos-delay="200">
            <div className="feature-showcase">
              <img
                src={showcaseImage.src}
                alt={showcaseImage.alt}
                className="img-fluid"
              />
            </div>
          </div>

          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="300">
            <div className="feature-content">
              <h3>{content.heading}</h3>
              <p className="lead">{content.lead}</p>

              <div className="feature-list">
                {content.checklist.map((item) => (
                  <div key={item.id} className="feature-item">
                    <div className="feature-icon">
                      <i className="bi bi-check-circle-fill"></i>
                    </div>
                    <div className="feature-text">
                      <h5>{item.title}</h5>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cta-wrapper">
                {ctaButtons.map((button) => (
                  <a key={button.id} href={button.href} className={button.className}>
                    {button.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUs