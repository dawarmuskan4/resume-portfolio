"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "motion/react";
import Link from "next/link";

const GetInTouch = () => {
  return (
    <div className="shadow-section-inset dark:shadow-section-inset-dark border-t border-neutral-100 px-4 pb-6 pt-20 dark:border-neutral-800 mt-0">
      <SectionHeading value={"Get in touch"} />

      <motion.p
        initial={{
          opacity: 0,
          y: 10,
          filter: "blur(10px)",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{
          type: "tween",
          duration: 0.35,
          delay: 0.5,
        }}
        viewport={{ once: true, amount: 0.5 }}
        className="text-neutral-500 max-w-lg pt-4 text-sm md:text-base"
      >
        Your Next Great Hire/Collaborator Awaits!
      </motion.p>

      <motion.div
        initial={{
          opacity: 0,
          y: 10,
          filter: "blur(10px)",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 10,
          duration: 0.35,
          delay: 0.65,
        }}
        viewport={{ once: true, amount: 0.5, margin: "120px" }}
        className="mt-8 max-w-lg"
      >
        {/* <input
                    type="email"
                    placeholder="Your email"
                    className="w-full rounded-lg bg-white px-4 py-3 pr-[120px] text-sm text-neutral-700 shadow-[var(--shadow-aceternity)] focus:ring-2 focus:ring-neutral-300 focus:outline-none dark:bg-neutral-800 dark:text-neutral-200"
                /> */}
        <Link
          href="/contact"
          className="rounded-md border border-neutral-200 bg-neutral-100 px-4 py-1.5 text-sm text-neutral-700 shadow-[0px_4px_8px_0px_var(--color-neutral-200)_inset] transition-all hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:shadow-[0px_4px_8px_0px_var(--color-neutral-700)_inset] hover:dark:shadow-[0px_2px_12px_0px_var(--color-neutral-500)_inset] ease-in-out duration-300 w-full"
        >
          Contact Me
        </Link>
      </motion.div>
    </div>
  );
};

export default GetInTouch;
