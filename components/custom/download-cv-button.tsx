"use client"

import React from 'react'
import { motion } from 'motion/react'
import { Button } from '../ui/button'

const DownloadCVButton = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
                duration: 0.35,
                delay: 0.50,
            }}
            className="mx-4 mt-8">
            <Button size={"lg"} className="cursor-pointer">
                Download CV
            </Button>
        </motion.div>
    )
}

export default DownloadCVButton