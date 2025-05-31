export interface NavLink {
    label: string;
    href: string;
}

export interface Gallery {
    img: string,
    alt: string
}

export interface Features {
    title: string;
    description: string;
    image: string;
}

export interface Testomonial {
    name: string;
    image: string;
    review: string;
    job: string;
}


export const navLinks: NavLink[] = [
    {
        label: "Home",
        href: "/"
    },
    {
        label: "Gallery",
        href: "#gallery"
    },
    {
        label: "About Us",
        href: "#aboutus"
    },
    {
        label: "Features",
        href: "#features"
    },
    {
        label: "Contact",
        href: "#contactus"
    }
];

export const galleryImg: Gallery[] = [
    {
        img: "/image/img1.jpg",
        alt: "vinayak-zym"
    },
    {
        img: "/image/img2.jpg",
        alt: "vinayak-zym"
    },
    {
        img: "/image/img3.jpg",
        alt: "vinayak-zym"
    },
    {
        img: "/image/img4.jpg",
        alt: "vinayak-zym"
    }
]
export const featuresData: Features[] = [
    {
        "title": "Strength & Weight Training",
        "description": "Build muscle and increase strength with our state-of-the-art weightlifting equipment and expert guidance.",
        "image": "🏋️"
    },
    {
        "title": "High-Intensity Cardio",
        "description": "Burn calories and boost endurance with our top-tier treadmills, cycling, and HIIT workout zones.",
        "image": "💓"
    },
    {
        "title": "Fun & Energetic Zumba",
        "description": "Enjoy high-energy Zumba sessions that make fitness fun while improving coordination and stamina.",
        "image": "🕺"
    },
    {
        "title": "Mind & Body Yoga",
        "description": "Relax, stretch, and enhance flexibility with our expert-led yoga sessions, perfect for all levels.",
        "image": "🧘"
    },
    {
        "title": " Combat & Boxing Training",
        "description": "Train like a fighter with our boxing and self-defense classes, designed to build endurance and strength.",
        "image": "🥊"
    },
    {
        "title": "Recovery & Wellness Zoneg",
        "description": "Cool down and relax with our recovery programs, including massage therapy, sauna, and stretching areas.",
        "image": "💆"
    }
]

export const testmonialData: Testomonial[] = [
    {
        "name": "Aarav Patel",
        "image": "/logo.jpeg",
        "job": "Product Designer",
        "review": "The gym’s equipment is excellent, and the trainers are always ready to help. It’s been a fantastic experience working out here!"
    },
    {
        "name": "Priya Sharma",
        "image": "/logo.jpeg",
        "job": "Software Engineer",
        "review": "I was looking for a place to get fit and relieve stress, and this gym has delivered! The sessions have made a real difference in my fitness."
    },
    {
        "name": "Ravi Kumar",
        "image": "/logo.jpeg",
        "job": "Marketing Manager",
        "review": "The motivation I get from the gym community is incredible. Everyone pushes each other to do their best. Highly recommend!"
    },
    {
        "name": "Neha Gupta",
        "image": "/logo.jpeg",
        "job": "HR Specialist",
        "review": "I love how professional the trainers are, and the environment is always welcoming. It’s been amazing for my overall health."
    },
    {
        "name": "Vikram Singh",
        "image": "/logo.jpeg",
        "job": "Chef",
        "review": "This gym has helped me build strength and endurance, and the variety of workouts keeps things exciting every time."
    },
    {
        "name": "Sanya Mehta",
        "image": "/logo.jpeg",
        "job": "Teacher",
        "review": "Joining this gym has been one of the best decisions I’ve made. The trainers are always supportive, and the programs are tailored to my goals."
    },
    {
        "name": "Karan Joshi",
        "image": "/logo.jpeg",
        "job": "Accountant",
        "review": "I’ve seen amazing progress in my fitness journey here. The trainers really care about your goals and make sure you're on track."
    },
    {
        "name": "Ananya Desai",
        "image": "/logo.jpeg",
        "job": "Photographer",
        "review": "The gym has a great community vibe. Everyone is so supportive, and the trainers help you every step of the way in achieving your fitness goals."
    },
    {
        "name": "Aditya Roy",
        "image": "/logo.jpeg",
        "job": "Graphic Designer",
        "review": "This gym has helped me build strength, lose weight, and stay motivated. The results speak for themselves!"
    },
    {
        "name": "Isha Reddy",
        "image": "/logo.jpeg",
        "job": "Nurse",
        "review": "The gym is well-equipped, and the trainers make sure every session is productive. It’s definitely one of the best gyms I’ve joined."
    }
]