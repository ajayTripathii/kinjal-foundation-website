export const SITE_INFO = {
  name: 'Kinjal Bharat Foundation',
  tagline: 'Committed To Serve Humanity',
  logoUrl: '/assets/img/logo/kinjal_logo.png',
  faviconUrl: '/assets/img/logo/logo-circule.png',
  footerWatermarkUrl: '/assets/img/footer-vector-img.png',
  phone: '+91 95406 07360',
  phoneHref: 'tel:+919540607360',
  whatsappNumber: '919540607360',
  email: 'info@kinjalbharat.org',
  emailHref: 'mailto:info@kinjalbharat.org',
  secondaryEmail: 'kinjalbharat@gmail.com',
  secondaryEmailHref: 'mailto:kinjalbharat@gmail.com',
  headOffice:
    'D-3/249, SDV, Lakkarpur, Shiv Durga Vihar, Faridabad, Haryana 121009',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3209.967644859667!2d77.28929917500305!3d28.486650590691287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce72c06aaaaab%3A0x351611eaab80c721!2sKinjal%20Bharat%20Foundation!5e1!3m2!1sen!2sin!4v1777358722257!5m2!1sen!2sin',
  socialLinks: [
    { name: 'Facebook', icon: 'fab fa-facebook-f', url: 'https://www.facebook.com/' },
    { name: 'Instagram', icon: 'fab fa-instagram', url: 'https://www.instagram.com/' },
    { name: 'Twitter', icon: 'fab fa-twitter', url: 'https://twitter.com/' },
    { name: 'LinkedIn', icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/' },
    { name: 'YouTube', icon: 'fab fa-youtube', url: 'https://www.youtube.com/' },
  ],
};

export const TOP_BAR_LINKS = {
  left: [
    { label: 'Home', icon: 'las la-home', path: '/' },
    { label: '+91 95406 07360', icon: 'las la-phone', path: '/contact' },
    { label: 'info@kinjalbharat.org', icon: 'las la-envelope', path: '/contact' },
  ],
  right: [
    { label: 'Certificates', icon: 'las la-certificate', path: '/certificates' },
    { label: 'Causes', icon: 'las la-hand-holding-heart', path: '/cause' },
    { label: 'Contact Us', icon: 'las la-map-marker-alt', path: '/contact' },
  ],
};

export const NAV_MENUS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Our programmes',
    items: [
      { label: 'Education', path: '/education' },
      { label: 'Livelihood', path: '/livelihood' },
      { label: 'Disability', path: '/disability' },
      { label: 'Women Empowerment', path: '/women-empowerment' },
      { label: 'Healthcare', path: '/healthcare' },
      { label: 'Agriculture', path: '/agriculture' },
      { label: 'Child Welfare', path: '/child-welfare' },
      { label: 'Food Distribution', path: '/food-distribution' },
    ],
  },
  { label: 'Causes', path: '/causes' },
  {
    label: 'Event',
    items: [
      { label: 'Upcoming Events', path: '/upcoming-events' },
      { label: 'Complete Events', path: '/complete-events' },
    ],
  },
  {
    label: 'Gallery',
    items: [
      { label: 'Images Gallery', path: '/images-gallery' },
      { label: 'Video Gallery', path: '/video-gallery' },
    ],
  },
  { label: 'Certificates', path: '/certificates' },
  { label: 'Blogs', path: '/blogs' },
  { label: 'Contact', path: '/contact' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    badge: 'Empowering Every Life',
    headline: 'Building Stronger Communities Together',
    description:
      'We work to create opportunities and support for those in need, helping them lead better and independent lives.',
    ctaLabel: 'Join With Us',
    path: '/become-a-volunteer',
    image: '/assets/img/hd/banner-2-slide-1.jpg',
  },
  {
    id: 2,
    badge: 'Health & Care',
    headline: 'Caring For Those Who Need It Most',
    description:
      'We provide healthcare, nutrition, and essential support to ensure a healthy and safe life for everyone.',
    ctaLabel: 'Donate Now',
    path: '/donate-now',
    image: '/assets/img/hd/banner-2-slide-2.jpg',
  },
  {
    id: 3,
    badge: 'Make A Difference',
    headline: 'Your Support Can Change Lives',
    description:
      'Every contribution brings hope and happiness. Together, we can make a lasting impact in society.',
    ctaLabel: 'Get Involved',
    path: '/contact',
    image: '/assets/img/hd/banner-2-slide-3.jpg',
  },
];

export const FOCUS_SECTION = {
  eyebrow: 'Our Programmes',
  title: 'Empowering Lives Through Education, Health & Social Support',
  subtitle:
    'Kinjal Bharat Foundation is dedicated to uplifting underprivileged communities across 8 core welfare programmes.',
  cards: [
    {
      title: 'Education',
      description:
        'We provide quality education support, learning resources, free books, and awareness programs to help children build a brighter future.',
      image: '/assets/img/web/service-1.jpg',
      path: '/education',
      icon: 'las la-graduation-cap',
    },
    {
      title: 'Livelihood',
      description:
        'We empower individuals with skill development, vocational training, and employment opportunities to become self-reliant.',
      image: '/assets/img/web/service-2.jpg',
      path: '/livelihood',
      icon: 'las la-briefcase',
    },
    {
      title: 'Disability',
      description:
        'We support differently-abled individuals with inclusive opportunities, care, assistive resources, and vocational training.',
      image: '/assets/img/web/service-3.jpg',
      path: '/disability',
      icon: 'las la-wheelchair',
    },
    {
      title: 'Women Empowerment',
      description:
        'We empower women through education, skill development, financial literacy, and awareness programs for financial independence.',
      image: '/assets/img/web/service-4.jpg',
      path: '/women-empowerment',
      icon: 'las la-female',
    },
    {
      title: 'Healthcare',
      description:
        'We provide medical assistance, free health checkup camps, medicines, and hygiene awareness for underserved communities.',
      image: '/assets/img/web/donation-3.jpg',
      path: '/healthcare',
      icon: 'las la-heartbeat',
    },
    {
      title: 'Agriculture',
      description:
        'We empower farmers with sustainable farming practices, modern techniques, technical assistance, and rural livelihood support.',
      image: '/assets/img/web/donation-1.jpg',
      path: '/agriculture',
      icon: 'las la-seedling',
    },
    {
      title: 'Child Welfare',
      description:
        'We create a safer and brighter future for children through care, nutrition, education, and child protection initiatives.',
      image: '/assets/img/web/donation-4.jpg',
      path: '/child-welfare',
      icon: 'las la-child',
    },
    {
      title: 'Food Distribution',
      description:
        'We provide timely and nutritious food supplies and ration kits to needy families struggling with hunger and poverty.',
      image: '/assets/img/web/donation-2.jpg',
      path: '/food-distribution',
      icon: 'las la-utensils',
    },
  ],
};

export const SDG_SECTION = {
  eyebrow: 'Core Mission & Vision',
  title: 'Committed To Serve Humanity With Purpose',
  description:
    'At Kinjal Bharat Foundation, we strive to create equal opportunities and build a compassionate, self-reliant society free from poverty, inequality, and lack of basic needs.',
  image: '/assets/img/web/mission-img.jpg',
  goals: [
    {
      num: '01',
      title: 'Quality Education',
      desc: 'Promote quality education, study materials, and digital learning access for underprivileged children and youth.',
      color: '#e5243b',
      icon: 'las la-book-open',
    },
    {
      num: '02',
      title: 'Zero Hunger',
      desc: 'Provide nutritious meals, food packets, and ration distribution drives for needy families.',
      color: '#dda63a',
      icon: 'las la-utensils',
    },
    {
      num: '03',
      title: 'Good Health',
      desc: 'Organize free health checkup camps, medicines, and preventive healthcare awareness in rural communities.',
      color: '#4c9f38',
      icon: 'las la-stethoscope',
    },
    {
      num: '04',
      title: 'Women Equality',
      desc: 'Empower women with vocational training, self-reliance workshops, and entrepreneurship opportunities.',
      color: '#ff3a21',
      icon: 'las la-hands-helping',
    },
    {
      num: '05',
      title: 'Livelihood & Skills',
      desc: 'Equip youth and differently-abled individuals with practical skills for sustainable employment.',
      color: '#a21942',
      icon: 'las la-tools',
    },
    {
      num: '06',
      title: 'Sustainable Rural Growth',
      desc: 'Support farmers and village communities with sustainable agriculture, clean water, and sanitation.',
      color: '#56c02b',
      icon: 'las la-leaf',
    },
  ],
};

export const ABOUT_SECTION = {
  eyebrow: 'About Us · 15+ Years Of Experience',
  title: 'Kinjal Bharat Foundation – Committed To Serve Humanity',
  paragraphs: [
    'Kinjal Bharat Foundation is a non-profit organization dedicated to supporting underprivileged communities through education, healthcare, and social welfare initiatives. Our mission is to bring positive change by empowering individuals and creating opportunities for a better and brighter future.',
    'What started as a small initiative has grown into a dedicated effort to bring positive change in the lives of many. With the support of volunteers and donors, we organize awareness campaigns, medical camps, child education programs, food distribution drives, and livelihood workshops across India.',
  ],
  image: '/assets/img/web/about-2-img.jpg',
  missionIcon: '/assets/img/mission.svg',
  visionIcon: '/assets/img/vision.svg',
  missionText:
    'To uplift underprivileged communities through education, healthcare, and social support, empowering them to lead a better and dignified life.',
  visionText:
    'To build a compassionate and self-reliant society where every individual has equal opportunities to grow, learn, and thrive.',
  badges: [
    '12A & 80G Certified NGO',
    '100% Transparency',
    '15+ Years Of Experience',
    'Grassroots Impact',
  ],
  ctaLabel: 'Explore More',
  ctaPath: '/about',
};

export const IMPACT_STATS = [
  { value: '260+', numericTarget: 260, suffix: '+', label: 'Total Happy Children', icon: 'las la-child' },
  { value: '110+', numericTarget: 110, suffix: '+', label: 'Total Our Volunteer', icon: 'las la-hands-helping' },
  { value: '190+', numericTarget: 190, suffix: '+', label: 'Our Products & Gifts', icon: 'las la-gift' },
  { value: '560+', numericTarget: 560, suffix: '+', label: 'Worldwide Donor', icon: 'las la-globe-asia' },
];

export const CSR_BANNER = {
  eyebrow: 'Join As A Volunteer',
  title: 'Be a part of Kinjal Bharat Foundation and help us create a positive impact.',
  subtitle:
    'Your time, skills, and support can bring real change to the lives of those in need. Support Community Programs, Help in Education & Awareness, Contribute Your Time & Skills, and Participate in Social Welfare Activities.',
  image: '/assets/img/web/why-join.jpg',
  points: [
    'Support Community Programs',
    'Help in Education & Awareness',
    'Contribute Your Time & Skills',
    'Participate in Social Welfare Activities',
  ],
  ctaLabel: 'Become A Volunteer',
  ctaPath: '/become-a-volunteer',
};

export const PROJECTS_LIST = [
  {
    id: 'education',
    category: 'education',
    categoryLabel: 'Education Programme',
    title: 'Education Support',
    shortDesc:
      'We provide quality education support, learning resources, and awareness programs to help children build a brighter and successful future.',
    image: '/assets/img/web/service-1.jpg',
    detailImage: '/assets/img/web/project-details-img-1.jpg',
    path: '/education',
    beneficiaries: 'Underprivileged Children',
    focusArea: 'Child Education & Development',
    startDate: '2024',
  },
  {
    id: 'livelihood',
    category: 'livelihood',
    categoryLabel: 'Livelihood Programme',
    title: 'Livelihood Support',
    shortDesc:
      'We empower individuals with skill development, training, and employment opportunities to help them become self-reliant and improve their quality of life.',
    image: '/assets/img/web/service-2.jpg',
    detailImage: '/assets/img/web/project-details-img-1.jpg',
    path: '/livelihood',
    beneficiaries: 'Underprivileged Individuals',
    focusArea: 'Sustainable Livelihoods',
    startDate: '2024',
  },
  {
    id: 'disability',
    category: 'disability',
    categoryLabel: 'Disability Programme',
    title: 'Disability Support',
    shortDesc:
      'We support differently-abled individuals by providing care, assistive resources, and opportunities to help them live with dignity and independence.',
    image: '/assets/img/web/service-3.jpg',
    detailImage: '/assets/img/web/project-details-img-1.jpg',
    path: '/disability',
    beneficiaries: 'Individuals with Disabilities',
    focusArea: 'Inclusive Development',
    startDate: '2024',
  },
  {
    id: 'women-empowerment',
    category: 'women-empowerment',
    categoryLabel: 'Women Empowerment',
    title: 'Women Empowerment',
    shortDesc:
      'We empower women through education, skill development, and awareness programs, helping them become confident, independent, and self-reliant.',
    image: '/assets/img/web/service-4.jpg',
    detailImage: '/assets/img/web/project-details-img-1.jpg',
    path: '/women-empowerment',
    beneficiaries: 'Rural & Urban Women',
    focusArea: 'Women Self-Reliance',
    startDate: '2024',
  },
  {
    id: 'healthcare',
    category: 'healthcare',
    categoryLabel: 'Healthcare Programme',
    title: 'Healthcare Support',
    shortDesc:
      'We provide medical assistance, health checkups, and awareness programs to ensure better health and well-being for underprivileged communities.',
    image: '/assets/img/web/donation-3.jpg',
    detailImage: '/assets/img/web/project-details-img-1.jpg',
    path: '/healthcare',
    beneficiaries: 'Underserved Communities',
    focusArea: 'Preventive Care & Medical Aid',
    startDate: '2024',
  },
  {
    id: 'agriculture',
    category: 'agriculture',
    categoryLabel: 'Agriculture Programme',
    title: 'Agriculture Support',
    shortDesc:
      'Empowering farmers with sustainable farming practices, modern techniques, and technical assistance.',
    image: '/assets/img/web/donation-1.jpg',
    detailImage: '/assets/img/web/project-details-img-1.jpg',
    path: '/agriculture',
    beneficiaries: 'Farmers & Rural Communities',
    focusArea: 'Sustainable Agriculture',
    startDate: '2024',
  },
  {
    id: 'child-welfare',
    category: 'child-welfare',
    categoryLabel: 'Child Welfare Programme',
    title: 'Child Welfare',
    shortDesc:
      'Creating a safer and brighter future for children through care, nutrition, education, and protection.',
    image: '/assets/img/web/donation-4.jpg',
    detailImage: '/assets/img/web/project-details-img-1.jpg',
    path: '/child-welfare',
    beneficiaries: 'Children in Need',
    focusArea: 'Child Care & Protection',
    startDate: '2024',
  },
  {
    id: 'food-distribution',
    category: 'food-distribution',
    categoryLabel: 'Food Distribution Programme',
    title: 'Food Distribution',
    shortDesc:
      'Providing timely and nutritious food supplies and ration kits to families struggling with hunger and poverty.',
    image: '/assets/img/web/donation-2.jpg',
    detailImage: '/assets/img/web/project-details-img-1.jpg',
    path: '/food-distribution',
    beneficiaries: 'Needy & Homeless Families',
    focusArea: 'Food Security & Nutrition',
    startDate: '2024',
  },
];

export const APPEALS_LIST = [
  {
    slug: 'support-education',
    category: 'Education',
    title: 'Support Education for Underprivileged Children',
    summary:
      'Help children continue their education by providing books, school kits, uniforms, and learning opportunities.',
    raised: '₹75,000',
    goal: '₹1,00,000',
    percent: 75,
    image: '/assets/img/web/donation-1.jpg',
    path: '/cause/support-education',
  },
  {
    slug: 'food-nutrition-support',
    category: 'Food',
    title: 'Food & Nutrition Support for Needy Families',
    summary:
      'Your support helps provide healthy meals and nutrition to families struggling with hunger and poverty.',
    raised: '₹90,000',
    goal: '₹1,00,000',
    percent: 90,
    image: '/assets/img/web/donation-2.jpg',
    path: '/cause/food-nutrition-support',
  },
  {
    slug: 'emergency-medical',
    category: 'Medical',
    title: 'Emergency Medical Assistance Program',
    summary:
      'Help provide medicines, treatments, and healthcare support for patients and underprivileged communities.',
    raised: '₹60,000',
    goal: '₹1,00,000',
    percent: 60,
    image: '/assets/img/web/donation-3.jpg',
    path: '/cause/emergency-medical',
  },
  {
    slug: 'women-empowerment-skill',
    category: 'Women',
    title: 'Women Empowerment & Skill Development',
    summary:
      'Support women through skill training, employment programs, and self-reliance initiatives.',
    raised: '₹70,000',
    goal: '₹1,00,000',
    percent: 70,
    image: '/assets/img/web/donation-4.jpg',
    path: '/cause/women-empowerment-skill',
  },
  {
    slug: 'child-care-protection',
    category: 'Children',
    title: 'Child Care & Protection Initiative',
    summary:
      'Help us create a safer and brighter future for children through care, education, and protection programs.',
    raised: '₹85,000',
    goal: '₹1,00,000',
    percent: 85,
    image: '/assets/img/web/service-1.jpg',
    path: '/cause/child-care-protection',
  },
  {
    slug: 'rural-development',
    category: 'Rural',
    title: 'Rural Development & Community Welfare',
    summary:
      'Support village communities with clean water, sanitation, education, and livelihood opportunities.',
    raised: '₹55,000',
    goal: '₹1,00,000',
    percent: 55,
    image: '/assets/img/web/service-2.jpg',
    path: '/cause/rural-development',
  },
  {
    slug: 'senior-care',
    category: 'Senior Care',
    title: 'Care & Support for Elderly People',
    summary:
      'Help senior citizens receive food, shelter, medical assistance, and emotional support.',
    raised: '₹68,000',
    goal: '₹1,00,000',
    percent: 68,
    image: '/assets/img/web/service-3.jpg',
    path: '/cause/senior-care',
  },
  {
    slug: 'disaster-relief',
    category: 'Relief',
    title: 'Disaster & Emergency Relief Support',
    summary:
      'Help families affected by natural disasters with emergency food, shelter, and medical aid.',
    raised: '₹78,000',
    goal: '₹1,00,000',
    percent: 78,
    image: '/assets/img/web/service-4.jpg',
    path: '/cause/disaster-relief',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Rahul Sharma',
    role: 'Founder',
    image: '/assets/img/web/member-2.jpg',
    bio: 'Leading Kinjal Bharat Foundation with a commitment to uplift underprivileged communities through education, healthcare, and social welfare.',
  },
  {
    name: 'Priya Verma',
    role: 'Program Manager',
    image: '/assets/img/web/member-1.jpg',
    bio: 'Overseeing grassroots education, women empowerment, and livelihood development initiatives across communities.',
  },
  {
    name: 'Amit Singh',
    role: 'Volunteer Coordinator',
    image: '/assets/img/web/member-4.jpg',
    bio: 'Mobilizing volunteers, organizing food distribution drives, and coordinating community outreach camps.',
  },
  {
    name: 'Neha Gupta',
    role: 'Healthcare Coordinator',
    image: '/assets/img/web/member-3.jpg',
    bio: 'Managing free medical checkup camps, medicine distribution, and preventive health awareness programs.',
  },
];

export const TEAM_OPPORTUNITIES = [
  {
    title: 'Become A Volunteer',
    subtitle: 'Give Your Time & Skills',
    desc: 'Join our volunteer network to support education, food drives, and community welfare camps.',
    icon: 'las la-hands-helping',
    path: '/become-a-volunteer',
  },
  {
    title: 'Partner With Us',
    subtitle: 'Institutional Collaboration',
    desc: 'Collaborate with Kinjal Bharat Foundation to expand social impact across rural and urban communities.',
    icon: 'las la-handshake',
    path: '/partner-with-us',
  },
  {
    title: 'CSR Collaboration',
    subtitle: 'Corporate Social Responsibility',
    desc: 'Partner under CSR initiatives for measurable impact in education, healthcare, and skill development.',
    icon: 'las la-building',
    path: '/csr-collaboration',
  },
  {
    title: 'Support A Child',
    subtitle: 'Sponsor Education & Care',
    desc: 'Provide books, uniforms, nutrition, and learning resources for a child in need.',
    icon: 'las la-child',
    path: '/support-a-child',
  },
];

export const TESTIMONIALS_LIST = [
  {
    name: 'Rohit Sharma',
    role: 'Donor',
    image: '/assets/img/web/member-2.jpg',
    quote:
      'Kinjal Bharat Foundation is doing amazing work for children’s education. I am proud to be associated and support their mission.',
  },
  {
    name: 'Pooja Verma',
    role: 'Volunteer',
    image: '/assets/img/web/member-1.jpg',
    quote:
      'Their healthcare camps have helped many families in our area. Truly a great initiative for society.',
  },
  {
    name: 'Amit Kumar',
    role: 'Supporter',
    image: '/assets/img/web/member-4.jpg',
    quote:
      'I have seen real change through their food distribution programs. They are making a big difference.',
  },
  {
    name: 'Neha Singh',
    role: 'Community Member',
    image: '/assets/img/web/member-3.jpg',
    quote:
      'Women empowerment programs by this foundation are very inspiring and helpful for rural communities.',
  },
  {
    name: 'Sandeep Yadav',
    role: 'Donor',
    image: '/assets/img/web/member-2.jpg',
    quote:
      'I appreciate the transparency and dedication of Kinjal Bharat Foundation. Every donation truly reaches those in need.',
  },
];

export const FAQ_LIST = [
  {
    question: 'What is Kinjal Bharat Foundation?',
    answer:
      'Kinjal Bharat Foundation is a non-profit organization working to uplift underprivileged communities through education, healthcare, and social welfare initiatives.',
  },
  {
    question: 'How can I donate?',
    answer:
      'You can donate through our website using secure payment options. Every contribution helps us support those in need and create a positive impact.',
  },
  {
    question: 'How can I become a volunteer?',
    answer:
      'You can join us as a volunteer by filling out the volunteer form on our website. Your time and skills can make a real difference in people’s lives.',
  },
  {
    question: 'Where do your funds go?',
    answer:
      'All funds are utilized for education programs, healthcare support, food distribution, and other social welfare initiatives for underprivileged communities.',
  },
  {
    question: 'How can I support your mission?',
    answer:
      'You can support us by donating, volunteering, spreading awareness, or partnering with us to create a bigger impact in society.',
  },
];

export const INDIAN_FESTIVALS = [
  { title: 'Support Education', path: '/cause/support-education' },
  { title: 'Food & Nutrition Support', path: '/cause/food-nutrition-support' },
  { title: 'Emergency Medical Aid', path: '/cause/emergency-medical' },
  { title: 'Women Empowerment', path: '/cause/women-empowerment-skill' },
  { title: 'Child Care & Protection', path: '/cause/child-care-protection' },
  { title: 'Rural Development', path: '/cause/rural-development' },
  { title: 'Elderly Care Support', path: '/cause/senior-care' },
  { title: 'Disaster Relief', path: '/cause/disaster-relief' },
];

export const SPECIAL_OCCASIONS = [
  { title: 'Donate Now', path: '/donate-now', icon: 'las la-heart' },
  { title: 'Become A Volunteer', path: '/become-a-volunteer', icon: 'las la-hands-helping' },
  { title: 'Partner With Us', path: '/partner-with-us', icon: 'las la-handshake' },
  { title: 'CSR Collaboration', path: '/csr-collaboration', icon: 'las la-building' },
  { title: 'Become A Sponsor', path: '/become-a-sponsor', icon: 'las la-award' },
  { title: 'Donate In Kind', path: '/donate-in-kind', icon: 'las la-box-open' },
  { title: 'Join Our Campaigns', path: '/join-campaigns', icon: 'las la-bullhorn' },
  { title: 'Support A Child', path: '/support-a-child', icon: 'las la-child' },
];

export const EVENTS_LIST = [
  {
    slug: 'free-education-awareness-camp',
    title: 'Free Education Awareness Camp',
    date: '15 August',
    location: 'Lucknow, Uttar Pradesh, India',
    status: 'upcoming',
    image: '/assets/img/web/event-img.jpg',
    description:
      'Spreading awareness about the importance of education and enrolling underprivileged children in schools.',
  },
  {
    slug: 'health-checkup-awareness-camp',
    title: 'Health Checkup & Awareness Camp',
    date: '10 September',
    location: 'Kanpur, Uttar Pradesh, India',
    status: 'upcoming',
    image: '/assets/img/web/blog-b-1.jpg',
    description:
      'Providing free health checkups, medicines, and spreading awareness about hygiene and healthy living for local communities.',
  },
  {
    slug: 'food-distribution-drive',
    title: 'Food Distribution Drive',
    date: '05 October',
    location: 'Delhi, India',
    status: 'completed',
    image: '/assets/img/web/blog-2.jpg',
    description:
      'Distributed food packets and essential supplies to hundreds of needy and homeless families, ensuring support during difficult times.',
  },
  {
    slug: 'women-empowerment-workshop',
    title: 'Women Empowerment Workshop',
    date: '20 November',
    location: 'Varanasi, Uttar Pradesh, India',
    status: 'completed',
    image: '/assets/img/web/blog-b-3.jpg',
    description:
      'Conducted a successful workshop focusing on skill development, awareness, and self-reliance to empower women towards financial independence.',
  },
];

export const NEWS_BLOGS = [
  {
    slug: 'empowering-children-through-quality-education',
    title: 'Empowering Children Through Quality Education',
    date: '15 Jan',
    author: 'Kinjal Bharat Foundation',
    category: 'Education',
    image: '/assets/img/web/blog-1.jpg',
    excerpt:
      'Bridging the gap between resources and opportunities by providing free study materials, guidance, and digital learning access to underprivileged children.',
    content: [
      'Kinjal Bharat Foundation is committed to creating a better future by providing quality education and essential support to underprivileged children. Our initiatives focus on bridging the gap between resources and opportunities for those who need them the most.',
      'Through our education programs, we provide free study materials, guidance, and digital learning access. Our goal is to ensure that every child gets a chance to learn, grow, and build a successful future.',
      '“Education is not just learning—it is the foundation of a brighter future. Together, we can transform lives and build a better society.”',
    ],
  },
  {
    slug: 'free-health-camps-bringing-care-to-communities',
    title: 'Free Health Camps Bringing Care to Communities',
    date: '28 Feb',
    author: 'Kinjal Bharat Foundation',
    category: 'Health',
    image: '/assets/img/web/blog-2.jpg',
    excerpt:
      'Organizing free medical camps with health checkups, essential medicines, and preventive hygiene awareness in rural and underserved areas.',
    content: [
      'Access to basic healthcare remains a challenge for many underserved families. Our free medical camps bring doctors, diagnostic checkups, and essential medicines directly to rural and urban slum communities.',
      'Along with treatment, our healthcare volunteers conduct awareness sessions on nutrition, sanitation, and preventive care to build healthier families.',
    ],
  },
  {
    slug: 'feeding-hope-food-distribution-drives',
    title: 'Feeding Hope: Food Distribution Drives Impact Lives',
    date: '10 Mar',
    author: 'Kinjal Bharat Foundation',
    category: 'Food Support',
    image: '/assets/img/web/blog-3.jpg',
    excerpt:
      'Delivering nutritious meals and ration kits to daily wage earners, homeless families, and elderly citizens across Delhi NCR and Uttar Pradesh.',
    content: [
      'Hunger and malnutrition prevent children from learning and families from thriving. Through our regular food distribution drives, we provide fresh meals and monthly ration kits to vulnerable households.',
      'With the support of generous donors and dedicated volunteers, we continue to expand our reach so no family goes to sleep hungry.',
    ],
  },
  {
    slug: 'empowering-women-through-skills-and-opportunities',
    title: 'Empowering Women Through Skills & Opportunities',
    date: '22 Apr',
    author: 'Kinjal Bharat Foundation',
    category: 'Women Empowerment',
    image: '/assets/img/web/blog-1.jpg',
    excerpt:
      'Vocational training, financial literacy, and self-help workshops enabling women to achieve financial independence and dignity.',
    content: [
      'When women are empowered, entire communities flourish. Our women empowerment centers offer practical vocational training, entrepreneurship guidance, and financial literacy workshops.',
      'Many participants have successfully launched small enterprises and are contributing to their household income with confidence.',
    ],
  },
  {
    slug: 'supporting-orphaned-children-with-care-protection',
    title: 'Supporting Orphaned Children with Care & Protection',
    date: '05 May',
    author: 'Kinjal Bharat Foundation',
    category: 'Child Care',
    image: '/assets/img/web/blog-2.jpg',
    excerpt:
      'Ensuring safe environments, emotional support, healthcare, and schooling for orphaned and vulnerable children.',
    content: [
      'Every child deserves safety, care, and equal opportunities. Our Child Welfare Programme provides holistic support including nutrition, schooling, mentorship, and protection.',
    ],
  },
  {
    slug: 'skill-training-programs-for-youth-employment',
    title: 'Skill Training Programs for Youth Employment',
    date: '18 Jun',
    author: 'Kinjal Bharat Foundation',
    category: 'Skill Development',
    image: '/assets/img/web/blog-3.jpg',
    excerpt:
      'Preparing youth and differently-abled individuals for sustainable livelihoods through career guidance and vocational training.',
    content: [
      'Our Livelihood and Disability Programmes equip youth with industry-relevant skills, career counseling, and placement support so they can build independent, dignified lives.',
    ],
  },
];

export const DONATION_FOCUS_AREAS = [
  { id: 'food', label: 'Food Donation' },
  { id: 'education', label: 'Education Support' },
  { id: 'medical', label: 'Medical Help' },
  { id: 'child-welfare', label: 'Child Welfare' },
  { id: 'women-empowerment', label: 'Women Empowerment' },
  { id: 'general', label: 'General Welfare Fund' },
];

export const DONATION_AMOUNTS = [100, 500, 1000, 5000];

export const JOURNEY_TIMELINE = [
  {
    year: 'Foundation',
    title: 'A Small Initiative With A Big Vision',
    desc: 'Kinjal Bharat Foundation was established with a vision to serve society and uplift underprivileged communities through grassroots welfare.',
  },
  {
    year: 'Growth',
    title: 'Expanding Education & Food Drives',
    desc: 'Launched regular child education support, study kit distribution, and food & ration drives for needy families.',
  },
  {
    year: 'Healthcare & Skills',
    title: 'Medical Camps & Women Empowerment',
    desc: 'Started free health checkup camps, women skill development workshops, and livelihood training programs.',
  },
  {
    year: 'Today',
    title: '15+ Years Of Serving Humanity',
    desc: '260+ happy children, 110+ active volunteers, 190+ products & gifts distributed, and 560+ worldwide donors supporting our mission.',
  },
];


export const LEGAL_CERTIFICATES = [
  {
    title: "12A Certificate",
    subtitle: "Income Tax Exemption Registration u/s 12A",
    status: "Demo Sample Document",
    file: "/assets/pdf/12A.pdf",
    preview: "/assets/pdf/previews/12A.png",
    icon: "las la-file-contract",
  },
  {
    title: "80G Certificate",
    subtitle: "Tax Exemption Approval u/s 80G for Donors",
    status: "Demo Sample Document",
    file: "/assets/pdf/80G.pdf",
    preview: "/assets/pdf/previews/80G.png",
    icon: "las la-certificate",
  },
  {
    title: "Registration Certificate",
    subtitle: "Official Non-Profit Trust / Society Registration",
    status: "Demo Sample Document",
    file: "/assets/pdf/registration-certificate.pdf",
    preview: "/assets/pdf/previews/registration-certificate.png",
    icon: "las la-landmark",
  },
  {
    title: "PAN Card",
    subtitle: "Permanent Account Number — Kinjal Bharat Foundation",
    status: "Demo Sample Document",
    file: "/assets/pdf/pan-card.pdf",
    preview: "/assets/pdf/previews/pan-card.png",
    icon: "las la-id-card",
  },
];


export const GALLERY_IMAGES = [
  { id: 1, src: '/assets/img/web/donation-1.jpg', title: 'Kinjal Bharat Foundation' },
  { id: 2, src: '/assets/img/web/donation-2.jpg', title: 'Kinjal Bharat Foundation' },
  { id: 3, src: '/assets/img/web/donation-3.jpg', title: 'Kinjal Bharat Foundation' },
  { id: 4, src: '/assets/img/web/donation-4.jpg', title: 'Kinjal Bharat Foundation' },
  { id: 5, src: '/assets/img/web/donation-1.jpg', title: 'Kinjal Bharat Foundation' },
  { id: 6, src: '/assets/img/web/donation-2.jpg', title: 'Kinjal Bharat Foundation' },
];

export const VIDEO_GALLERY = [];

export const STORIES_OF_CHANGE = [
  {
    name: 'Child Education Impact',
    location: 'Faridabad & Delhi NCR',
    quote:
      'Through free study materials, uniforms, and mentorship, school drop-out children are returning to classrooms with renewed confidence.',
    image: '/assets/img/web/blog-1.jpg',
  },
  {
    name: 'Women Self-Reliance',
    location: 'Varanasi & Lucknow',
    quote:
      'Women trained in our skill development workshops are now earning independently and supporting their families with dignity.',
    image: '/assets/img/web/blog-b-1.jpg',
  },
  {
    name: 'Rural Health & Nutrition',
    location: 'Kanpur & Rural UP',
    quote:
      'Regular health checkup camps and food distribution drives have brought timely medical care and nutrition to hundreds of families.',
    image: '/assets/img/web/blog-2.jpg',
  },
];

export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'About Us', path: '/about' }, { label: 'Contact Us', path: '/contact' },
    { label: 'Images Gallery', path: '/images-gallery' }, { label: 'Video Gallery', path: '/video-gallery' },
    { label: 'Terms & Conditions', path: '/terms' }, { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Refund Policy', path: '/refund-policy' }, { label: 'CSR Policy', path: '/csr-policy' },
  ],
  ourProjects: [
    { label: 'Education', path: '/education' }, { label: 'Livelihood', path: '/livelihood' },
    { label: 'Disability', path: '/disability' }, { label: 'Women Empowerment', path: '/women-empowerment' },
    { label: 'Healthcare', path: '/healthcare' }, { label: 'Agriculture', path: '/agriculture' },
    { label: 'Child Welfare', path: '/child-welfare' }, { label: 'Food Distribution', path: '/food-distribution' },
  ],
  supportUs: [
    { label: 'Donate Now', path: '/donate-now' }, { label: 'Become A Volunteer', path: '/become-a-volunteer' },
    { label: 'Partner With Us', path: '/contact' }, { label: 'CSR Collaboration', path: '/contact' },
    { label: 'Become A Sponsor', path: '/contact' }, { label: 'Donate In Kind', path: '/contact' },
    { label: 'Join Our Campaigns', path: '/contact' }, { label: 'Support A Child', path: '/contact' },
  ],
};
