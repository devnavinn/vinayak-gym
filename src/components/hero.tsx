"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "./ui/button";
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

const Hero = () => {
  return (
    <section
      id="hero"
      className="max-w-7xl mx-auto flex flex-col max-md:gap-5 md:flex-row items-center justify-between w-full px-4 py-8 md:px-16 md:py-24 overflow-hidden"
    >
      <motion.div
        className="w-full md:w-1/2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl font-semibold text-black md:text-5xl lg:text-6xl leading-snug lg:leading-snug"
          variants={itemVariants}
        >
          Transform Your Body, Elevate Your Mind.
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-gray-600"
          variants={itemVariants}
        >
          More Than a Gym – A Community Focused on Strength, Health, and
          Wellness.
        </motion.p>
        <motion.div
          className="flex flex-row space-x-2 items-center mt-8"
          variants={itemVariants}
        >
          <Button className="bg-primary hover:bg-primary">
            Book a appointment
          </Button>
          <Button variant={"outline"} className="flex flex-row items-center">
            <Image
              src="/play.png"
              alt="Play"
              width={50}
              height={50}
              className="mr-2 w-4 h-4 shrink-0"
            />
            Watch Video
          </Button>
        </motion.div>
      </motion.div>
      <motion.div
        className="flex-1 order-first md:order-last"
        variants={itemVariants}
        initial="hidden"
        animate="visible"
      >
        <Image
          src="/hero.jpeg"
          alt="Hero"
          width={600}
          height={600}
          className="w-full h-full object-cover md:object-contain"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
