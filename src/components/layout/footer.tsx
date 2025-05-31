import React from "react";
import { v4 as uuidv4 } from "uuid";
import Link from "next/link";
import Image from "next/image";
import { Anek_Bangla } from "next/font/google";
const anek_bangla = Anek_Bangla({
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});
const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1A2nHbmcap/",
    icon: (
      <svg
        className="w-4 h-4 text-[#DDDDDD] group-hover:text-primary"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 8 19"
      >
        <path
          fillRule="evenodd"
          d="M6.135 3H8V0H6.135a4.147 4.147 0 0 0-4.142 4.142V6H0v3h2v9.938h3V9h2.021l.592-3H5V3.591A.6.6 0 0 1 5.592 3h.543Z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/vinayakmultigymunisexcossipore?igsh=a3hlczByMWpkb3M1",
    icon: (
      <span className="w-4 h-4 text-[#DDDDDD] group-hover:text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 448 512"
        >
          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
        </svg>
      </span>
    ),
  },
  {
    name: "Youtube",
    href: "https://youtube.com/@vinayakmultigymunisexcossi8138?si=_SLVHGMKRpuo1OuS",
    icon: (
      <span className="w-4 h-4 text-[#DDDDDD] group-hover:text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 576 512"
        >
          <path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z" />
        </svg>
      </span>
    ),
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-primary">
      <div className="mx-auto w-full max-w-7xl p-4 py-6 lg:py-8 overflow-hidden">
        <div className="w-full flex flex-row justify-between">
          <Link href={`/`} className="flex items-center">
            <Image
              width={100}
              height={100}
              src="/logo.jpeg"
              className="mix-blend-multiply me-3"
              alt="Vinayak Logo"
            />
            <span
              className={`self-center text-2xl md:text-3xl text-secondaryBackground font-bold whitespace-nowrap ${anek_bangla.className}`}
            >
              Vinayak
            </span>
          </Link>

          <div className="flex flex-row space-x-5 ">
            {socialLinks.map((link) => (
              <Link
                href={link.href}
                target="_blank"
                key={uuidv4()}
                className="w-12 h-12 rounded-full flex justify-center items-center border border-background border-opacity-30 border-solid  hover:bg-background group"
              >
                {link.icon}
                <span className="sr-only">{link.name}</span>
              </Link>
            ))}
          </div>
        </div>
        <hr className="my-6 border-background sm:mx-auto lg:my-8 opacity-20" />
        <div className="flex items-center justify-center">
          <span className="text-sm text-[#DDDDDD] text-center ">
            © {currentYear}{" "}
            <Link href="/" className="hover:underline">
              by Vinayak Gym
            </Link>
            . All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
