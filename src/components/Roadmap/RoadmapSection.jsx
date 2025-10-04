"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const RoadmapSection = ({ top, left, text, imageUrl, imageAlt }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-40% 0px -40% 0px" });

    const containerStyle = {
        top: `${top * 0.75}rem`,
        left: `${left * 0.75}rem`,
    };

    const imageContainerVariants = {
        initial: {
            rotate: 7.58,
            width: "21.62rem",
            height: "21.596rem",
            top: "0rem",
            left: "23.34rem",
            borderRadius: "26.39px",
        },
        animate: {
            rotate: -10,
            width: "24.06rem",
            height: "24.06rem",
            top: "-1.25rem",
            left: "22.18rem",
            borderRadius: "40px",
        },
    };

    const textVariants = {
        initial: { opacity: 0.37 },
        animate: { opacity: 1 },
    };

    const overlayVariants = {
        initial: { opacity: 0.5 },
        animate: { opacity: 0 },
    };

    return (
        <div ref={ref} className="absolute w-[44.967rem] h-[21.596rem]" style={containerStyle}>
            <motion.div
                className="absolute top-[12.61rem] left-[0.329rem] inline-block w-[20.95rem]"
                variants={textVariants}
                initial="initial"
                animate={isInView ? "animate" : "initial"}
                transition={{ duration: 0.5, ease: "easeInOut" }}
            >
                {text}
            </motion.div>
            <motion.div
                className="absolute overflow-hidden"
                variants={imageContainerVariants}
                initial="initial"
                animate={isInView ? "animate" : "initial"}
                transition={{ duration: 0.5, ease: "easeInOut" }}
            >
                <div className="relative w-full h-full">
                    <Image
                        className="w-full h-full object-contain"
                        width={346}
                        height={345.5}
                        sizes="100vw"
                        src={imageUrl}
                        alt={imageAlt}
                    />
                    <motion.div
                        className="absolute inset-0 bg-black"
                        variants={overlayVariants}
                        initial="initial"
                        animate={isInView ? "animate" : "initial"}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default RoadmapSection;
