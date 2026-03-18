// function About() {
//   return (
//     <section id="about" className="about section">
//       <div className="container" data-aos="fade-up" data-aos-delay="100">
//         <div className="row gy-5 align-items-center">
//           <div className="col-lg-5" data-aos="fade-right" data-aos-delay="200">
//             <div className="content">
//               <h6 className="subtitle">Discover Our Story</h6>
//               <h2>Innovative Solutions for a Digital-First World</h2>
//               <p>
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
//                 dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
//                 aliquip ex ea commodo consequat.
//               </p>

//               <ul className="features-list">
//                 <li>
//                   <i className="bi bi-check-circle-fill"></i>
//                   <span>Excepteur sint occaecat cupidatat non proident.</span>
//                 </li>
//                 <li>
//                   <i className="bi bi-check-circle-fill"></i>
//                   <span>Nemo enim ipsam voluptatem quia voluptas sit.</span>
//                 </li>
//                 <li>
//                   <i className="bi bi-check-circle-fill"></i>
//                   <span>Duis aute irure dolor in reprehenderit in voluptate velit.</span>
//                 </li>
//               </ul>

//               <a href="#" className="btn btn-primary">
//                 Discover More
//               </a>
//             </div>
//           </div>

//           <div className="col-lg-7" data-aos="fade-left" data-aos-delay="300">
//             <div className="image-composition">
//               <div className="image-main">
//                 <img
//                   src="assets/img/about/about-9.webp"
//                   alt="Modern office with a team working"
//                   className="img-fluid"
//                   loading="lazy"
//                 />
//               </div>
//               <div className="image-secondary">
//                 <img
//                   src="assets/img/about/about-square-8.webp"
//                   alt="Collaborative discussion"
//                   className="img-fluid"
//                   loading="lazy"
//                 />
//               </div>
//               <div className="stats-card">
//                 <div className="stats-item">
//                   <h3>20+</h3>
//                   <p>Years of Expertise</p>
//                 </div>
//                 <div className="stats-item">
//                   <h3>500+</h3>
//                   <p>Happy Clients</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default About





function About() {
  return (
    <section id="about" className="about section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-5 align-items-center">
          <div className="col-lg-5" data-aos="fade-right" data-aos-delay="200">
            <div className="content">
              <h6 className="subtitle">About Datawyn</h6>
              <h2>Building Scalable Software and Reliable IT Solutions</h2>
              <p>
                Datawyn is a technology-driven IT company focused on delivering high-quality software development,
                cloud solutions, and scalable web applications. We help businesses design, build, and deploy secure,
                high-performance systems using modern technologies and industry best practices.
              </p>

              <ul className="features-list">
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Expertise in full-stack development using modern technologies.</span>
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Scalable backend systems and microservices architecture.</span>
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Cloud-ready solutions with focus on performance and security.</span>
                </li>
              </ul>

              <a href="#" className="btn btn-primary">
                Learn More
              </a>
            </div>
          </div>

          <div className="col-lg-7" data-aos="fade-left" data-aos-delay="300">
            <div className="image-composition">
              <div className="image-main">
                <img
                  src="assets/img/about/about-9.webp"
                  alt="Datawyn software development team working on modern IT solutions"
                  className="img-fluid"
                  loading="lazy"
                />
              </div>
              <div className="image-secondary">
                <img
                  src="assets/img/about/about-square-8.webp"
                  alt="Team collaboration on scalable software and cloud applications"
                  className="img-fluid"
                  loading="lazy"
                />
              </div>
              <div className="stats-card">
                <div className="stats-item">
                  <h3>5+</h3>
                  <p>Years of Expertise</p>
                </div>
                <div className="stats-item">
                  <h3>150+</h3>
                  <p>Projects Delivered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About