export const navLinks = [
    {
        id: 1,
        name: 'Home',
        href: '#home',
    },
    {
        id: 2,
        name: 'About',
        href: '#about',
    },
    {
        id: 3,
        name: 'Work',
        href: '#work',
    },
    {
        id: 4,
        name: 'Contact',
        href: '#contact',
    },
];

export const clientReviews = [
    {
        id: 1,
        name: 'Emily Johnson',
        position: 'Marketing Director at GreenLeaf',
        img: 'assets/review1.png',
        review:
            'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
    },
    {
        id: 2,
        name: 'Mark Rogers',
        position: 'Founder of TechGear Shop',
        img: 'assets/review2.png',
        review:
            'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
    },
    {
        id: 3,
        name: 'John Dohsas',
        position: 'Project Manager at UrbanTech ',
        img: 'assets/review3.png',
        review:
            'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
    },
    {
        id: 4,
        name: 'Ether Smith',
        position: 'CEO of BrightStar Enterprises',
        img: 'assets/review4.png',
        review:
            'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
    },
];

export const myProjects = [
    {
        title: 'KISA Official Website',
        desc: 'A website for KISA(Korean Student Association) in The University of Texas at Dallas.',
        subdesc:
            'Led a team of 10+ members to develop a website for a Korean student organization with over 100 members. Built as a unique web application using React.js, Tailwind CSS, and JavaScript, and hosted on Firebase.',
        href: 'https://https://utdkisa.org/',
        texture: '/textures/project/project6.mp4',
        logo: '/assets/project-logo1.png',
        logoStyle: {
            backgroundColor: '#2A1816',
            border: '0.2px solid #36201D',
            boxShadow: '0px 0px 60px 0px #AA3C304D',
        },
        spotlight: '/assets/spotlight1.png',
        tags: [
            {
                id: 1,
                name: 'React.js',
                path: '/assets/react.svg',
            },
            {
                id: 2,
                name: 'TailwindCSS',
                path: 'assets/tailwindcss.png',
            },
            {
                id: 3,
                name: 'Javascript',
                path: '/assets/javascript.png',
            },
            {
                id: 4,
                name: 'Firebase',
                path: '/assets/firebase.png',
            },
        ],
    },
    {
        title: 'Youtube Clone',
        desc: 'A cloud-native video platform built with Next.js and Google Cloud, enabling video uploads, transcoding, and playback in a seamless web interface.',
        subdesc:
            'This project features an automated video processing pipeline using Cloud Run, Docker, and FFmpeg. Videos uploaded to Google Cloud Storage are transcoded to 720p via Pub/Sub-triggered Cloud Run jobs. User metadata is stored with Firestore, and Firebase Functions enable secure uploads and account management.',
        // href: 'https://www.youtube.com/watch?v=y5vE8y_f_OM',
        texture: '/textures/project/project7.mp4',
        logo: '/assets/project-logo2.png',
        logoStyle: {
            backgroundColor: '#13202F',
            border: '0.2px solid #17293E',
            boxShadow: '0px 0px 60px 0px #2F6DB54D',
        },
        spotlight: '/assets/spotlight2.png',
        tags: [
            {
                id: 1,
                name: 'Next.js',
                path: '/assets/nextjs.png',
            },
            {
                id: 3,
                name: 'Docker',
                path: '/assets/docker.png',
            },
            {
                id: 4,
                name: 'Google Cloud',
                path: '/assets/gcp.png',
            },
            {
                id: 5,
                name: 'FFmpeg',
                path: '/assets/ffmpeg.png',
            },
        ],
    },
    {
        title: 'Library Management System',
        desc: 'A relational database system built with MySQL to manage book loans, returns, and fines across multiple library branches.',
        subdesc:
            'This project involved designing a normalized schema using ER modeling to ensure data integrity, implementing SQL queries to simulate real-world transactions, and optimizing search performance with indexing. Prebuilt reports enabled real-time visibility into book availability and overdue fines.',
        // href: 'https://www.youtube.com/watch?v=lEflo_sc82g',
        texture: '/textures/project/project8.mp4',
        logo: '/assets/project-logo3.png',
        logoStyle: {
            backgroundColor: '#60f5a1',
            background:
                'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
            border: '0.2px solid rgba(208, 213, 221, 1)',
            boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
        },
        spotlight: '/assets/spotlight3.png',
        tags: [
            {
                id: 1,
                name: 'MySQL',
                path: '/assets/mysql.png',
            },
            {
                id: 2,
                name: 'Node.js',
                path: 'assets/nodejs.png',
            }
        ],
    },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
    return {
        deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
        deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
        cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
        reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
        ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
        targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
    };
};

export const workExperiences = [
    {
        id: 1,
        name: 'TraxID',
        pos: 'Full Stack Developer Intern',
        duration: 'May 2024 - January 2025',
        title: "• Frontend Development using React: Led the frontend team, guiding the entire process from page specification and web application design using Figma to development with React.\n" +
            "• REST API using Java Spring Boot: Designed and implemented RESTful APIs with Spring Boot and Spring Data JPA with Hibernate for managing quotes in an oil and gas equipment web application.\n" +
            "• API Testing using JUnit: Developed comprehensive unit and integration tests using JUnit to ensure API reliability, correctness, and maintainability.",
        icon: '/assets/traxid.png',
        animation: 'victory',
    },
    {
        id: 2,
        name: 'Flash 21',
        pos: 'Software Engineer Intern',
        duration: 'July 2023 - August 2023',
        title: "• REST API using Node.js: Led a team of interns to design and develop RESTful APIs that enabled client\n" +
            "companies to efficiently manage employee training progress records.\n" +
            "• MySQL Database Optimization: Inspected and optimized the clients’ database. Utilized table normalization\n" +
            "techniques and indexing strategies to increase the memory efficiency by 30% and the speed by 70%.",
        icon: '/assets/flash21.png',
        animation: 'clapping',
    }
];