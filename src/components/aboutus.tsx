"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3, // Adjust this value for different delays
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutUs = ({ t }: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="aboutus"
      className="w-full max-w-7xl mx-auto flex md:flex-row flex-col items-center justify-center px-4 py-12 md:py-16 overflow-hidden"
    >
      <motion.div
        ref={ref}
        className="w-full md:w-1/2 flex justify-center items-center"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={itemVariants}>
          <Image
            src={"/assets/about.png"}
            alt="crowplan aboutus"
            className="h-96 object-contain"
            width={500}
            height={500}
          />
        </motion.div>
      </motion.div>
      <motion.div
        className="flex-1 flex flex-col p-5"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h1
          className="text-primary text-sm tracking-wide font-bold"
          variants={itemVariants}
        >
          ABOUT US
        </motion.h1>
        <motion.h1
          className="text-3xl md:text-4xl lg:text-5xl font-semibold text-black mt-5 leading-snug"
          variants={itemVariants}
        >
          Planning a trip should be very exciting adventure
        </motion.h1>
        <motion.p
          className="text-secondary font-medium my-5"
          variants={itemVariants}
        >
          Hold tight as we get our working robots together and product the most
          astonishing product ever
        </motion.p>
        <motion.div
          className="flex flex-row items-center space-x-5"
          variants={itemVariants}
        >
          <div className="shrink-0">
            <Image
              src={"/assets/about-icon1.png"}
              alt="crowplan - aboutus"
              width={50}
              height={50}
            />
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl md:text-2xl text-black font-semibold">
              International Tours
            </h2>
            <p className="text-sm md:text-base text-secondary font-medium">
              Our team of travel professional brings a wealth of knowledge and
              expertise to the table.
            </p>
          </div>
        </motion.div>
        <motion.div
          className="flex flex-row items-center space-x-5 mt-5"
          variants={itemVariants}
        >
          <div className="shrink-0">
            <Image
              src={"/assets/about-icon2.png"}
              alt="crowplan - aboutus"
              width={50}
              height={50}
            />
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl md:text-2xl text-black font-semibold">
              Multiple Options to Choose
            </h2>
            <p className="text-sm md:text-base text-secondary font-medium">
              Planning trip should be an exciting adventure, not stressful
              ordeal. Let us handle the logistics.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutUs;
