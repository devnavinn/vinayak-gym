"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { v4 as uuidv4 } from "uuid";
import { motion, useInView } from "framer-motion";

interface FeatureItem {
  title: string;
  description: string;
  image: string;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3, // Adjust this value for different delays
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Features = ({ t }: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="features"
      className="w-full max-w-7xl mx-auto px-4 py-12 md:py-16 overflow-hidden"
    >
      <div className="mb-5 md:mb-10">
        <h1 className="text-primary text-sm tracking-wide text-center font-bold">
          {t.h1}
        </h1>
        <h1 className="text-3xl md:text-4xl lg:text-5xl text-center font-semibold text-black my-5">
          {t.h2}
        </h1>
      </div>
      <motion.div
        ref={ref}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {t.items.map((item: FeatureItem) => (
          <motion.div
            key={uuidv4()}
            className="flex flex-col items-start px-5 py-10 bg-secondaryBackground hover:scale-105 transform transition duration-300 ease-in-out cursor-pointer rounded-xl md:rounded-2xl lg:rounded-3xl"
            variants={itemVariants}
          >
            <div className="w-30 h-30">
              <Image
                src={item.image}
                alt={item.title}
                width={120}
                height={120}
                className="w-full h-full object-cover mix-blend-multiply"
              />
            </div>

            <h2 className="text-xl md:text-2xl text-black font-semibold mt-5">
              {item.title}
            </h2>
            <p className="text-sm md:text-base text-secondary font-medium mt-5">
              {item.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Features;
