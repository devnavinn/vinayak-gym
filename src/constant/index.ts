export interface NavLink {
    label: string;
    href: string;
}

export interface Gallery {
    img: string,
    alt: string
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
        img: "/gallery-img1.jpeg",
        alt: "vinayak-zym"
    },
    {
        img: "/gallery-img2.jpeg",
        alt: "vinayak-zym"
    },
    {
        img: "/gallery-img1.jpeg",
        alt: "vinayak-zym"
    },
    {
        img: "/gallery-img2.jpeg",
        alt: "vinayak-zym"
    }
]