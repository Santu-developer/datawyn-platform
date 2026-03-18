const teamData = {
  intro: {
    heading: 'Driven by Engineering Excellence',
    description:
      'At Datawyn, our team focuses on building reliable software, scalable backend systems, and cloud-native applications that solve real business challenges.',
    stats: [
      { id: 1, number: '25+', label: 'Team Members' },
      { id: 2, number: '6', label: 'Core Domains' },
      { id: 3, number: '10+', label: 'Industries Served' },
    ],
  },
  members: [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Frontend Engineer',
      image: 'assets/img/person/person-f-3.webp',
      alt: 'Priya Sharma frontend developer',
      socialIcons: ['bi bi-linkedin', 'bi bi-twitter'],
      delay: 250,
    },
    {
      id: 2,
      name: 'Rahul Mehta',
      role: 'Backend Engineer',
      image: 'assets/img/person/person-m-4.webp',
      alt: 'Rahul Mehta backend developer',
      socialIcons: ['bi bi-github', 'bi bi-linkedin'],
      delay: 300,
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      role: 'Product Manager',
      image: 'assets/img/person/person-f-8.webp',
      alt: 'Sarah Johnson product manager',
      socialIcons: ['bi bi-instagram', 'bi bi-dribbble'],
      delay: 350,
    },
    {
      id: 4,
      name: 'Arjun Patel',
      role: 'DevOps Engineer',
      image: 'assets/img/person/person-m-6.webp',
      alt: 'Arjun Patel devops engineer',
      socialIcons: ['bi bi-behance', 'bi bi-linkedin'],
      delay: 400,
    },
  ],
  leadershipTitle: 'Leadership Team',
  leaders: [
    {
      id: 1,
      name: 'Anita Verma',
      position: 'Chief Executive Officer',
      description:
        'Leads Datawyn with a focus on building scalable technology solutions and delivering long-term business value.',
      image: 'assets/img/person/person-f-14.webp',
      alt: 'Anita Verma CEO Datawyn',
      contactIcons: ['bi bi-envelope', 'bi bi-linkedin'],
    },
    {
      id: 2,
      name: 'Daniel Lee',
      position: 'Chief Technology Officer',
      description: 'Drives technical strategy, system architecture, and engineering excellence across all projects.',
      image: 'assets/img/person/person-m-13.webp',
      alt: 'Daniel Lee CTO software architect',
      contactIcons: ['bi bi-envelope', 'bi bi-github'],
    },
    {
      id: 3,
      name: 'Neha Iyer',
      position: 'Head of Operations',
      description: 'Ensures efficient delivery processes and seamless coordination across development and client teams.',
      image: 'assets/img/person/person-f-5.webp',
      alt: 'Neha Iyer operations head',
      contactIcons: ['bi bi-envelope', 'bi bi-twitter'],
    },
    {
      id: 4,
      name: 'Michael Brown',
      position: 'Head of Growth',
      description: 'Focuses on scaling business reach, partnerships, and market expansion strategies globally.',
      image: 'assets/img/person/person-m-9.webp',
      alt: 'Michael Brown marketing lead',
      contactIcons: ['bi bi-envelope', 'bi bi-instagram'],
    },
  ],
  cta: {
    icon: 'bi bi-rocket-takeoff',
    title: 'Join Our Team at Datawyn',
    description:
      'Be part of a team building modern software solutions, scalable systems, and innovative technology products.',
    actions: [
      { id: 1, href: '#', label: 'View Open Roles', className: 'btn btn-primary' },
      { id: 2, href: '#', label: 'Explore Culture', className: 'btn btn-outline' },
    ],
  },
}

export default teamData
