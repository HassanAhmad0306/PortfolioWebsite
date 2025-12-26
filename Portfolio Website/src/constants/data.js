export const personalInfo = {
  name: 'Hassan Ahmad',
  title: 'Web Developer',
  email: 'hassali0306@gmail.com',
  phoneNo: '+92 302-3876550',
  location: 'Lahore, Punjab, Pakistan',
  bio: 'Passionate Web Developer with expertise in building scalable web applications. I specialize in creating modern, responsive, and user-friendly solutions using cutting-edge technologies. Always eager to learn and implement new ideas to solve real-world problems.',
  socialLinks: {
    github: 'https://github.com/HassanAhmad0306',
    linkedin: 'https://www.linkedin.com/in/hassan-ahmad-651525311/',
    // twitter: 'https://twitter.com',
  },
};

export const skills = [
  { name: 'HTML', level: 100, icon: 'FileCode' },
  { name: 'CSS', level: 92, icon: 'Palette' },
  { name: 'Bootstrap', level: 97, icon: 'Box' },
  { name: 'JavaScript', level: 93, icon: 'Code2' },
  { name: 'React', level: 92, icon: 'Atom' },
  { name: 'Tailwind CSS', level: 95, icon: 'Sparkles' },
  { name: 'MongoDB', level: 85, icon: 'Database' },
  { name: 'Node.js', level: 90, icon: 'CircleDot' },
  { name: 'Express.js', level: 70, icon: 'Server' },
  { name: 'Git', level: 92, icon: 'GitBranch' },
  { name: 'GitHub', level: 92, icon: 'Github' },
];

export const projects = [
  {
    id: 1,
    title: 'Privacy-and-Security-Risk-Assessment',
    description: "The Privacy & Security Risk Assessment Tool is an interactive web application designed to help users evaluate, understand, and improve their digital security posture. In an era of increasing data breaches and online tracking, this tool serves as a personal 'security consultant,' providing a structured way to measure how vulnerable an individual's digital life is to external threats.",
    technologies: ['HTML', 'CSS', 'JavaScript'],
  
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
    github: 'https://github.com/HassanAhmad0306/Privacy-and-Security-Risk-Assessment.git',
    demo: 'https://privacyriskassessment.netlify.app/dashboard.html',
  },
  {
    id: 2,
    title: 'University Website (Edusity)',
    description: 'Edusity is a modern, high-performance educational portal built with React and Tailwind CSS. It features a clean, professional interface designed to help students navigate complex academic data, including course catalogs, international scholarships, and global alliances. The project emphasizes responsive design and intuitive UX, ensuring a seamless experience across all devices while being hosted on Netlify for fast, reliable delivery.',
    technologies: ['HTML', 'CSS', 'JavaScript','Bootstrap'],
image: 'https://picsum.photos/seed/university-campus/800/600',
    // image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    github: 'https://github.com/HassanAhmad0306/Restaurant-Project.git',
    demo: 'https://universityeduwebsite.netlify.app/',
  },
  {
    id: 3,
    title: 'Restaurant Website',
    description: 'NiceRestaurant is a modern, responsive landing page built with Bootstrap 5 and Font Awesome to provide a premium digital experience for diners. The project features a high-impact hero section with an integrated image carousel, a brand storytelling area, and a statistical "trust" grid to highlight culinary awards. Key functionalities include a specialized table reservation form and a comprehensive contact interface, all optimized for seamless navigation across mobile and desktop devices.',
    technologies: ['HTML', 'CSS', 'JavaScript','Bootstrap'],
    // image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',

    github: 'https://github.com/HassanAhmad0306/Restaurant-Project.git',
    demo: 'https://demo.com',
  },
  {
    id: 4,
    title: 'Tic-Tac-Toe-Game',
    description: 'This Tic Tac Toe Game is a responsive web application built with HTML, CSS, and vanilla JavaScript featuring a dynamic $3 \times 3$ grid. The logic employs a 9-element array to track moves, accurately detecting all winning combinations and draw scenarios. It features a custom-built alert system and a results display for a polished, seamless user experience. Efficient DOM manipulation enables a restart function that resets the board instantly without a page refresh. This project demonstrates core skills in event handling, state management, and algorithmic win-logic.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Tic_tac_toe.svg/800px-Tic_tac_toe.svg.png',
    github: 'https://github.com/HassanAhmad0306/Tic-Tac-Toe-Game.git',
    demo: 'https://demo.com',
  },
  {
    id: 5,
    title: 'Number Guessing Game',
    description: "This Number Guessing Game is a logic-driven web application where players attempt to find a randomly generated number within a limited set of tries. It utilizes vanilla JavaScript to provide instant feedback, guiding users with 'higher' or 'lower' hints after every attempt. The project features dynamic DOM updates to track remaining lives and display win/loss results without requiring a page refresh. By combining event handling with conditional logic, the game offers a smooth, interactive experience that tests a player's strategic thinking.",
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&h=600&fit=crop',

    github: 'https://github.com/HassanAhmad0306/Number_Guessing_Game.git',
    demo: 'https://demo.com',
  },
];

export const experience = [
  {
    company: 'Self-Learning & Projects',
    position: 'Web Developer',
    period: '2022 - 2023',
    description: 'Built multiple projects including healthcare platforms, e-commerce sites, and blogging websites. Continuously learning and implementing modern web development practices.',
  },
];
