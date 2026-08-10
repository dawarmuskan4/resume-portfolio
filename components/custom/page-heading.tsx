"use client"

import { motion } from 'motion/react'
import React from 'react'
import { AuroraText } from '../magicui/aurora-text'




const PageHeading = ({ title, titleChildren, description, children }: any) => {
    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center">
                <div className="">
                    <motion.h1
                        initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{
                            duration: 0.35,
                        }}
                        className="text-primary px-4 text-2xl font-bold tracking-tighter drop-shadow-lg md:text-4xl">
                        <AuroraText>{title}</AuroraText>
                    </motion.h1>
                </div>
                {titleChildren}

            </div>

            <motion.h2
                initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                    duration: 0.35,
                    delay: 0.35
                }}
                className="text-neutral-500 max-w-lg px-4 pt-4 text-sm md:text-base">
                {description}
            </motion.h2>

            {children}
        </div>
    )
}

export default PageHeading