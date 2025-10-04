"use client";
import { motion, AnimatePresence } from "framer-motion";

const categoryVariants = {
    enter: { opacity: 0, rotate: 90 },
    center: { opacity: 1, rotate: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, rotate: -90, transition: { duration: 0.5 } },
};

export default function CategoryText({ category }) {
    return (
        <div className="absolute top-1/2 -translate-y-1/2 left-[4.7vw] text-left h-[8rem] flex items-center text-[4.5vw] lg:text-[6.5rem] z-10">
            <AnimatePresence>
                <motion.div
                    key={category}
                    variants={categoryVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    style={{ transformOrigin: "left" }}
                    className="absolute"
                >
                    {category}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
