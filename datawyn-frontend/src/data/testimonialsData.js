import { MAX_TESTIMONIAL_CHARACTERS, validateTestimonialsOrThrow } from './testimonialRules'

const testimonialsData = {
  maxCharacters: MAX_TESTIMONIAL_CHARACTERS,
  cards: [
    {
      id: 1,
      name: 'Amit Sharma',
      role: 'CTO, Fintech Startup',
      image: 'assets/img/person/person-m-11.webp',
      alt: 'Amit Sharma client testimonial for software development',
      message:
        'Datawyn built us a secure, scalable backend. Their microservices expertise and performance tuning improved reliability and launch speed.',
      company: 'FinEdge',
      rating: 5,
      delay: 100,
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'Product Manager, SaaS Company',
      image: 'assets/img/person/person-f-8.webp',
      alt: 'Sarah Johnson testimonial for cloud solutions',
      message:
        'Datawyn delivered a stable cloud solution that improved scalability and uptime. Communication was clear and deadlines were consistently met.',
      company: 'CloudCore',
      rating: 5,
      delay: 200,
    },
    {
      id: 3,
      name: 'Rahul Verma',
      role: 'Founder, E-commerce Platform',
      image: 'assets/img/person/person-m-14.webp',
      alt: 'Rahul Verma testimonial for full stack development',
      message:
        'Their full-stack implementation exceeded expectations. The platform handles high traffic smoothly and remains fast during peak sales.',
      company: 'ShopSphere',
      rating: 5,
      delay: 300,
    },
    {
      id: 4,
      name: 'Emily Carter',
      role: 'VP Engineering, Tech Company',
      image: 'assets/img/person/person-f-5.webp',
      alt: 'Emily Carter testimonial for system design',
      message:
        'Their system design guidance restructured our architecture for better scalability, maintainability, and overall performance.',
      company: 'DevStream',
      rating: 5,
      delay: 100,
    },
    {
      id: 5,
      name: 'Priya Nair',
      role: 'DevOps Lead, SaaS Platform',
      image: 'assets/img/person/person-f-12.webp',
      alt: 'Priya Nair testimonial for DevOps and cloud deployment',
      message:
        'Datawyn streamlined our DevOps pipeline and improved release reliability. Infrastructure is now more efficient, scalable, and easier to manage.',
      company: 'ScaleOps',
      rating: 5,
      delay: 200,
    },
  ],
}

validateTestimonialsOrThrow(testimonialsData.cards, testimonialsData.maxCharacters)

export default testimonialsData
