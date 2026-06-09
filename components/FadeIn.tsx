"use client";

import {motion} from "framer-motion";
import React from "react";

export default function FadeIn({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <motion.div
            variants={{
                hidden: {
                    opacity: 0,
                    y: 40,
                },
                show: {
                    opacity: 1,
                    y: 0,
                },
            }}
            transition={{
                duration: 0.6,
                ease: "easeOut",
            }}
        >
            {children}
        </motion.div>
    );
}






