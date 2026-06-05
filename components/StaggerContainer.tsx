"use client";

import {motion} from "framer-motion";
import React from "react";

export default function StaggerContainer({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true}}
        variants={{
            hidden: {},
            show: {
                transition: {
                    staggerChildren: 0.15,
                },
            },
        }}
    >
        {children}
    </motion.div>
    );
}





