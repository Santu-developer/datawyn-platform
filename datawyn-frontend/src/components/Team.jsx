// import { Swiper, SwiperSlide } from 'swiper/react'
// import { Autoplay, Pagination } from 'swiper/modules'

// function Pricing() {
//   return (
//     <section id="team" className="team section">
//       <div className="container section-title" data-aos="fade-up">
//         <h2>Team</h2>
//         <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
//       </div>

//       <div className="container" data-aos="fade-up" data-aos-delay="100">
//         <div className="row g-4">
//           <div className="col-lg-6">
//             <div className="team-intro" data-aos="fade-right" data-aos-delay="150">
//               <div className="intro-content">
//                 <h3>Meet Our Exceptional Team</h3>
//                 <p>
//                   Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et
//                   voluptates repudiandae sint et molestiae non recusandae.
//                 </p>
//                 <div className="stats-row">
//                   <div className="stat-item">
//                     <span className="stat-number">50+</span>
//                     <span className="stat-label">Team Members</span>
//                   </div>
//                   <div className="stat-item">
//                     <span className="stat-number">8</span>
//                     <span className="stat-label">Departments</span>
//                   </div>
//                   <div className="stat-item">
//                     <span className="stat-number">15+</span>
//                     <span className="stat-label">Countries</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="col-lg-6">
//             <div className="team-grid" data-aos="fade-left" data-aos-delay="200">
//               <div className="member-hexagon" data-aos="zoom-in" data-aos-delay="250">
//                 <div className="hexagon-inner">
//                   <img src="assets/img/person/person-f-3.webp" alt="Team member" />
//                   <div className="member-overlay">
//                     <h5>Sarah Chen</h5>
//                     <span>Creative Director</span>
//                     <div className="social-icons">
//                       <a href="#">
//                         <i className="bi bi-linkedin"></i>
//                       </a>
//                       <a href="#">
//                         <i className="bi bi-twitter"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="member-hexagon" data-aos="zoom-in" data-aos-delay="300">
//                 <div className="hexagon-inner">
//                   <img src="assets/img/person/person-m-4.webp" alt="Team member" />
//                   <div className="member-overlay">
//                     <h5>Marcus Johnson</h5>
//                     <span>Tech Lead</span>
//                     <div className="social-icons">
//                       <a href="#">
//                         <i className="bi bi-github"></i>
//                       </a>
//                       <a href="#">
//                         <i className="bi bi-linkedin"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="member-hexagon" data-aos="zoom-in" data-aos-delay="350">
//                 <div className="hexagon-inner">
//                   <img src="assets/img/person/person-f-8.webp" alt="Team member" />
//                   <div className="member-overlay">
//                     <h5>Emma Rodriguez</h5>
//                     <span>Product Manager</span>
//                     <div className="social-icons">
//                       <a href="#">
//                         <i className="bi bi-instagram"></i>
//                       </a>
//                       <a href="#">
//                         <i className="bi bi-dribbble"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="member-hexagon" data-aos="zoom-in" data-aos-delay="400">
//                 <div className="hexagon-inner">
//                   <img src="assets/img/person/person-m-6.webp" alt="Team member" />
//                   <div className="member-overlay">
//                     <h5>David Kim</h5>
//                     <span>UX Architect</span>
//                     <div className="social-icons">
//                       <a href="#">
//                         <i className="bi bi-behance"></i>
//                       </a>
//                       <a href="#">
//                         <i className="bi bi-linkedin"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="row mt-5">
//           <div className="col-12">
//             <div className="team-carousel-wrapper" data-aos="fade-up" data-aos-delay="200">
//               <h4 className="carousel-title">Leadership Team</h4>

//               <Swiper
//                 modules={[Autoplay, Pagination]}
//                 loop={true}
//                 speed={600}
//                 autoplay={{ delay: 4000 }}
//                 slidesPerView={1}
//                 spaceBetween={0}
//                 pagination={{ clickable: true }}
//                 breakpoints={{
//                   768: {
//                     slidesPerView: 2,
//                   },
//                   1024: {
//                     slidesPerView: 3,
//                   },
//                 }}
//                 className="leadership-slider swiper init-swiper"
//               >
//                 <SwiperSlide>
//                     <div className="leader-card">
//                       <div className="leader-image">
//                         <img src="assets/img/person/person-f-14.webp" alt="Leader" />
//                       </div>
//                       <div className="leader-info">
//                         <h5>Jennifer Walsh</h5>
//                         <span className="position">Chief Executive Officer</span>
//                         <p>
//                           Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit
//                           anim id.
//                         </p>
//                         <div className="leader-contact">
//                           <a href="#" className="contact-btn">
//                             <i className="bi bi-envelope"></i>
//                           </a>
//                           <a href="#" className="contact-btn">
//                             <i className="bi bi-linkedin"></i>
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                 </SwiperSlide>

//                 <SwiperSlide>
//                     <div className="leader-card">
//                       <div className="leader-image">
//                         <img src="assets/img/person/person-m-13.webp" alt="Leader" />
//                       </div>
//                       <div className="leader-info">
//                         <h5>Robert Martinez</h5>
//                         <span className="position">Chief Technology Officer</span>
//                         <p>
//                           Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam
//                           quis.
//                         </p>
//                         <div className="leader-contact">
//                           <a href="#" className="contact-btn">
//                             <i className="bi bi-envelope"></i>
//                           </a>
//                           <a href="#" className="contact-btn">
//                             <i className="bi bi-github"></i>
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                 </SwiperSlide>

//                 <SwiperSlide>
//                     <div className="leader-card">
//                       <div className="leader-image">
//                         <img src="assets/img/person/person-f-5.webp" alt="Leader" />
//                       </div>
//                       <div className="leader-info">
//                         <h5>Lisa Thompson</h5>
//                         <span className="position">Head of Operations</span>
//                         <p>
//                           Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
//                           pariatur.
//                         </p>
//                         <div className="leader-contact">
//                           <a href="#" className="contact-btn">
//                             <i className="bi bi-envelope"></i>
//                           </a>
//                           <a href="#" className="contact-btn">
//                             <i className="bi bi-twitter"></i>
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                 </SwiperSlide>

//                 <SwiperSlide>
//                     <div className="leader-card">
//                       <div className="leader-image">
//                         <img src="assets/img/person/person-m-9.webp" alt="Leader" />
//                       </div>
//                       <div className="leader-info">
//                         <h5>Alex Garcia</h5>
//                         <span className="position">VP of Marketing</span>
//                         <p>
//                           Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut
//                           labore.
//                         </p>
//                         <div className="leader-contact">
//                           <a href="#" className="contact-btn">
//                             <i className="bi bi-envelope"></i>
//                           </a>
//                           <a href="#" className="contact-btn">
//                             <i className="bi bi-instagram"></i>
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                 </SwiperSlide>
//               </Swiper>
//             </div>
//           </div>
//         </div>

//         <div className="row mt-4">
//           <div className="col-lg-8 offset-lg-2">
//             <div className="join-team-cta" data-aos="fade-up" data-aos-delay="300">
//               <div className="cta-icon">
//                 <i className="bi bi-rocket-takeoff"></i>
//               </div>
//               <div className="cta-content">
//                 <h4>Ready to Join Our Mission?</h4>
//                 <p>
//                   At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum
//                   deleniti atque corrupti quos dolores.
//                 </p>
//                 <div className="cta-actions">
//                   <a href="#" className="btn btn-primary">
//                     View Open Roles
//                   </a>
//                   <a href="#" className="btn btn-outline">
//                     Learn Our Culture
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Pricing









import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import teamData from '../data/teamData'

function Team() {
  const { intro, members, leadershipTitle, leaders, cta } = teamData

  return (
    <section id="team" className="team section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Team</h2>
        <p>
          Meet the skilled professionals behind Datawyn, delivering scalable software solutions, cloud systems, and modern IT services.
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="team-intro" data-aos="fade-right" data-aos-delay="150">
              <div className="intro-content">
                <h3>{intro.heading}</h3>
                <p>{intro.description}</p>
                <div className="stats-row">
                  {intro.stats.map((stat) => (
                    <div key={stat.id} className="stat-item">
                      <span className="stat-number">{stat.number}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="team-grid" data-aos="fade-left" data-aos-delay="200">
              {members.map((member) => (
                <div key={member.id} className="member-hexagon" data-aos="zoom-in" data-aos-delay={member.delay}>
                  <div className="hexagon-inner">
                    <img src={member.image} alt={member.alt} />
                    <div className="member-overlay">
                      <h5>{member.name}</h5>
                      <span>{member.role}</span>
                      <div className="social-icons">
                        {member.socialIcons.map((icon, index) => (
                          <a key={`${member.id}-${index}`} href="#"><i className={icon}></i></a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-12">
            <div className="team-carousel-wrapper" data-aos="fade-up" data-aos-delay="200">
              <h4 className="carousel-title">{leadershipTitle}</h4>

              <Swiper
                modules={[Autoplay, Pagination]}
                loop={true}
                speed={600}
                autoplay={{ delay: 4000 }}
                slidesPerView={1}
                spaceBetween={0}
                pagination={{ clickable: true }}
                breakpoints={{
                  768: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                }}
                className="leadership-slider swiper init-swiper"
              >
                {leaders.map((leader) => (
                  <SwiperSlide key={leader.id}>
                    <div className="leader-card">
                      <div className="leader-image">
                        <img src={leader.image} alt={leader.alt} />
                      </div>
                      <div className="leader-info">
                        <h5>{leader.name}</h5>
                        <span className="position">{leader.position}</span>
                        <p>{leader.description}</p>
                        <div className="leader-contact">
                          {leader.contactIcons.map((icon, index) => (
                            <a key={`${leader.id}-${index}`} href="#" className="contact-btn"><i className={icon}></i></a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}

              </Swiper>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-lg-8 offset-lg-2">
            <div className="join-team-cta" data-aos="fade-up" data-aos-delay="300">
              <div className="cta-icon">
                <i className={cta.icon}></i>
              </div>
              <div className="cta-content">
                <h4>{cta.title}</h4>
                <p>{cta.description}</p>
                <div className="cta-actions">
                  {cta.actions.map((action) => (
                    <a key={action.id} href={action.href} className={action.className}>{action.label}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Team