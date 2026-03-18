import { MAX_PORTFOLIO_DESCRIPTION_CHARACTERS, validatePortfolioDescriptionsOrThrow } from './portfolioRules'

export const portfolioFilters = [
  { id: 1, label: 'All Projects', filter: '*', active: true },
  { id: 2, label: 'Web Design', filter: '.filter-web' },
  { id: 3, label: 'Mobile Apps', filter: '.filter-mobile' },
  { id: 4, label: 'Branding', filter: '.filter-branding' },
  { id: 5, label: 'UI/UX', filter: '.filter-ui' },
]

const portfolioData = [
  {
    id: 1,
    title: 'Digital Innovation Platform',
    description: 'Enterprise web platform for business process automation, and scalable multi-team collaboration.',
    category: 'filter-web',
    image: 'assets/img/portfolio/portfolio-7.webp',
    alt: 'Creative Web Project',
    tech: ['React', 'Node.js', 'AWS'],
    type: 'Web Design',
    rating: '4.8',
  },
  {
    id: 2,
    title: 'Smart Productivity App',
    description: 'Mobile-first enterprise solution for productivity, workflow automation, and secure real-time collaboration.',
    category: 'filter-mobile',
    image: 'assets/img/portfolio/portfolio-8.webp',
    alt: 'Mobile App Project',
    tech: ['Flutter', 'Firebase', 'AI'],
    type: 'Mobile App',
    rating: '4.9',
  },
  {
    id: 3,
    title: 'Modern Brand Identity',
    description: 'Branding system for enterprise product suites with consistent visual language and reusable campaign assets.',
    category: 'filter-branding',
    image: 'assets/img/portfolio/portfolio-9.webp',
    alt: 'Branding Project',
    tech: ['Illustrator', 'Figma', 'Brand'],
    type: 'Branding',
    rating: '5.0',
  },
  {
    id: 4,
    title: 'SaaS Dashboard Design',
    description: 'Enterprise analytics interface for KPIs, reporting, and operational insights across departments.',
    category: 'filter-ui',
    image: 'assets/img/portfolio/portfolio-10.webp',
    alt: 'UI/UX Project',
    tech: ['Figma', 'Prototyping', 'UX'],
    type: 'UI/UX',
    rating: '4.7',
  },
  {
    id: 5,
    title: 'E-commerce Platform',
    description: 'Scalable commerce system with catalog management, checkout flows, and high-traffic API integration.',
    category: 'filter-web',
    image: 'assets/img/portfolio/portfolio-11.webp',
    alt: 'E-commerce Platform',
    tech: ['Shopify', 'React', 'API'],
    type: 'E-commerce',
    rating: '4.6',
  },
  {
    id: 6,
    title: 'Fintech Mobile Solution',
    description: 'Mobile fintech product for secure payments, transaction history, and compliance-focused wallet workflows.',
    category: 'filter-mobile',
    image: 'assets/img/portfolio/portfolio-12.webp',
    alt: 'Fintech Mobile App',
    tech: ['Swift', 'Kotlin', 'Blockchain'],
    type: 'Fintech',
    rating: '4.8',
  },
]

validatePortfolioDescriptionsOrThrow(portfolioData, MAX_PORTFOLIO_DESCRIPTION_CHARACTERS)

export default portfolioData
