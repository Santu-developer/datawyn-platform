// function Features() {
//   return (
//     <section id="services" className="services section">
//       <div className="container section-title" data-aos="fade-up">
//         <h2>Services</h2>
//         <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
//       </div>

//       <div className="container" data-aos="fade-up" data-aos-delay="100">
//         <div className="row gy-4">
//           <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
//             <div className="service-card">
//               <div className="service-icon">
//                 <i className="bi bi-palette"></i>
//               </div>
//               <h4>
//                 <a href="service-details.html">Brand Identity Design</a>
//               </h4>
//               <p>Donec vel sapien augue integer urna vel turpis cursus porta aliquam ligula eget ultricies.</p>
//               <div className="service-badge">Most Popular</div>
//               <a href="service-details.html" className="service-link">
//                 <span>Learn More</span>
//                 <i className="bi bi-arrow-right"></i>
//               </a>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
//             <div className="service-card">
//               <div className="service-icon">
//                 <i className="bi bi-layout-text-window-reverse"></i>
//               </div>
//               <h4>
//                 <a href="service-details.html">UI/UX Design</a>
//               </h4>
//               <p>Mauris blandit aliquet elit eget tincidunt nibh pulvinar rutrum tellus pellentesque eu.</p>
//               <a href="service-details.html" className="service-link">
//                 <span>Learn More</span>
//                 <i className="bi bi-arrow-right"></i>
//               </a>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="400">
//             <div className="service-card">
//               <div className="service-icon">
//                 <i className="bi bi-code-slash"></i>
//               </div>
//               <h4>
//                 <a href="service-details.html">Web Development</a>
//               </h4>
//               <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>
//               <a href="service-details.html" className="service-link">
//                 <span>Learn More</span>
//                 <i className="bi bi-arrow-right"></i>
//               </a>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="500">
//             <div className="service-card">
//               <div className="service-icon">
//                 <i className="bi bi-phone"></i>
//               </div>
//               <h4>
//                 <a href="service-details.html">Mobile App Design</a>
//               </h4>
//               <p>Nulla facilisi morbi tempus iaculis urna id volutpat lacus laoreet non curabitur gravida.</p>
//               <a href="service-details.html" className="service-link">
//                 <span>Learn More</span>
//                 <i className="bi bi-arrow-right"></i>
//               </a>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
//             <div className="service-card">
//               <div className="service-icon">
//                 <i className="bi bi-megaphone"></i>
//               </div>
//               <h4>
//                 <a href="service-details.html">Digital Marketing</a>
//               </h4>
//               <p>Sed porttitor lectus nibh donec sollicitudin molestie malesuada proin eget tortor risus.</p>
//               <a href="service-details.html" className="service-link">
//                 <span>Learn More</span>
//                 <i className="bi bi-arrow-right"></i>
//               </a>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
//             <div className="service-card">
//               <div className="service-icon">
//                 <i className="bi bi-search"></i>
//               </div>
//               <h4>
//                 <a href="service-details.html">SEO Optimization</a>
//               </h4>
//               <p>Curabitur arcu erat accumsan id imperdiet et porttitor at sem pellentesque habitant morbi.</p>
//               <a href="service-details.html" className="service-link">
//                 <span>Learn More</span>
//                 <i className="bi bi-arrow-right"></i>
//               </a>
//             </div>
//           </div>
//         </div>

//         <div className="row mt-5">
//           <div className="col-12 text-center" data-aos="fade-up" data-aos-delay="400">
//             <div className="services-cta">
//               <h3>Ready to Transform Your Digital Presence?</h3>
//               <p>Let&apos;s discuss your project and create something amazing together</p>
//               <a href="service-details.html" className="btn btn-primary">
//                 Get Started Today
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Features






import servicesData from '../data/servicesData'

function Services() {
  const { cards, cta } = servicesData

  return (
    <section id="services" className="services section">
      <div className="container section-title" data-aos="fade-up">
        <h2>IT Services</h2>
        <p>
          Comprehensive software development and technology solutions designed to help businesses build, scale, and optimize modern applications.
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">
          {cards.map((card) => (
            <div key={card.id} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={card.delay}>
              <div className="service-card">
                <div className="service-icon">
                  <i className={card.icon}></i>
                </div>
                <h4>
                  <a href={card.href}>{card.title}</a>
                </h4>
                <p>{card.description}</p>
                {card.badge ? <div className="service-badge">{card.badge}</div> : null}
                <a href={card.href} className="service-link">
                  <span>Learn More</span>
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-5">
          <div className="col-12 text-center" data-aos="fade-up" data-aos-delay="400">
            <div className="services-cta">
              <h3>{cta.title}</h3>
              <p>{cta.description}</p>
              <a href={cta.href} className="btn btn-primary">
                {cta.buttonLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services