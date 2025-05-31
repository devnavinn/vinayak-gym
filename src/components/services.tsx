// "use client";
// import React, { useRef } from "react";
// import Image from "next/image";
// import { v4 as uuidv4 } from "uuid";
// import { motion, useInView } from "framer-motion";

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.3, // Adjust this value for different delays
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 50 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// const textVariants = {
//   hidden: { opacity: 0, y: -50 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// const Services = () => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true });

//   return (
//     <section
//       id="services"
//       className="w-full max-w-7xl mx-auto px-4 py-12 md:py-16 overflow-hidden"
//     >
//       <motion.h1
//         className="text-primary text-sm tracking-wide text-center font-bold"
//         variants={textVariants}
//         initial="hidden"
//         animate={isInView ? "visible" : "hidden"}
//       >
//         {t.h1}
//       </motion.h1>
//       <motion.h1
//         className="text-3xl md:text-4xl lg:text-5xl text-center font-semibold text-black my-5"
//         variants={textVariants}
//         initial="hidden"
//         animate={isInView ? "visible" : "hidden"}
//       >
//         {t.h2}
//       </motion.h1>
//       <motion.div
//         ref={ref}
//         className="mt-5 md:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5"
//         variants={containerVariants}
//         initial="hidden"
//         animate={isInView ? "visible" : "hidden"}
//       >
//         {t.items.map((item: any) => (
//           <motion.div
//             key={uuidv4()}
//             className="flex flex-col items-start p-5 md:p-10 hover:bg-primary bg-secondaryBackground transform transition duration-300 ease-in-out cursor-pointer rounded-xl md:rounded-2xl lg:rounded-3xl group"
//             variants={itemVariants}
//           >
//             <Image src={item.image} alt={item.title} width={70} height={70} />
//             <h2 className="text-xl md:text-2xl group-hover:text-secondaryBackground text-black font-semibold mt-5">
//               {item.title}
//             </h2>
//             <p className="text-sm md:text-base group-hover:text-secondaryBackground text-secondary font-medium mt-5">
//               {item.description}
//             </p>
//           </motion.div>
//         ))}
//       </motion.div>
//     </section>
//   );
// };

// export default Services;
