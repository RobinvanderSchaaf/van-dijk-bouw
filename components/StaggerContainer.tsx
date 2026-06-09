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
        animate="show"
        viewport={{ once: true, amount: 0.1, margin: "0px 0px -80px 0px"}}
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





