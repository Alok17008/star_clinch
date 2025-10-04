"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import CircleArrow from '@/assets/icons/CircleArrow.svg';

const imageVariants = {
    enter: { opacity: 0 },
    center: { opacity: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, transition: { duration: 0.5 } },
};

const overlayVariants = {
    initial: { y: "90%" },
    animate: { y: "-90%", transition: { duration: 0.4, ease: "easeInOut" } },
    exit: { y: "-150%", transition: { duration: 0.2, ease: "easeInOut" } },
};

export default function CircularImage({ artist, direction, onAnimationComplete, onNext }) {
    return (
        <>
            <div className="absolute top-[11.1vh] left-[17.4vw] rounded-full [background:linear-gradient(132.67deg,_rgba(241,_102,_51,_0.8),_rgba(253,_45,_125,_0.8))] w-[34.2vw] h-[34.2vw]" />
            <div className="absolute top-[12.3vh] left-[18vw] shadow-[64px_32px_75px_rgba(0,_0,_0,_0.9)_inset] rounded-[678.79px] bg-gray-100 w-[33vw] h-[33vw] overflow-hidden">
                <AnimatePresence initial={false}>
                    <motion.div key={artist.id} variants={imageVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
                        <Image src={artist.image} layout="fill" objectFit="cover" alt={artist.name} />
                    </motion.div>
                </AnimatePresence>
                <AnimatePresence>
                    {direction !== 0 && (
                        <motion.div
                            key="overlay"
                            variants={overlayVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="absolute inset-0 rounded-full [background:linear-gradient(132.67deg,_rgba(255,_253,_253,_0.36),_rgba(255,_227,_226,_0.8),_rgba(241,_102,_51,_0.8)_29.48%,_rgba(253,_45,_125,_0.8)_64.9%,_rgba(21,_18,_18,_0.8)_99.42%)]"
                            onAnimationComplete={onAnimationComplete}
                        />
                    )}
                </AnimatePresence>
            </div>
            <button onClick={onNext} className="absolute top-[37vh] left-[40.55vw] w-[14.7vw] h-[21.5vw] cursor-pointer -rotate-2">
                <Image src={CircleArrow} layout="fill" objectFit="contain" alt="Next" />
            </button>
        </>
    );
}
