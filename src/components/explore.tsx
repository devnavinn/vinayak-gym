"use client";
import React, { useRef } from "react";
import { v4 as uuidv4 } from "uuid";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { galleryImg, Gallery } from "@/constant";
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // Adjust this value for different delays
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Explore = () => {
  return (
    <section
      id="gallery"
      className="w-full max-w-7xl mx-auto px-4 py-12 md:py-16 overflow-hidden"
    >
      <h1 className="text-primary text-sm tracking-wide text-center font-bold ">
        Gallery
      </h1>
      <h1 className="text-3xl md:text-4xl lg:text-5xl text-center font-semibold text-black my-5">
        Discover Your Ultimate Fitness Destination
      </h1>
      <ExploreCard data={galleryImg} />
    </section>
  );
};

export default Explore;

const ExploreCard = ({ data }: Gallery) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 my-5 md:my-10"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {data?.map((item: any) => (
        <motion.div
          key={uuidv4()}
          className="h-80 md:h-96 relative rounded-3xl overflow-hidden md:even:mt-7"
          variants={cardVariants}
        >
          <img
            src={item.img}
            alt={item.alt}
            className="w-full h-full object-cover"
            layout="responsive"
          />
        </motion.div>
      ))}
    </motion.div>
  );
};
