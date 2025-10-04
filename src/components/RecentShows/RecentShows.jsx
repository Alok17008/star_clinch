"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { recentShows } from "@/data/recentShowsData";
import calendarIcon from "@/assets/icons/fluent_calendar-16-filled.svg";
import leftArrow from "@/assets/icons/prev.svg";
import rightArrow from "@/assets/icons/next.svg";
import HeadlightsBanner from "./HeadlightsBanner";
import "./HeadlightsBanner.css";

const RecentShows = () => {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         setDirection(1);
    //         setIndex((prevIndex) => (prevIndex + 1) % recentShows.length);
    //     }, 4000); // Auto-play every 4 seconds
    //     return () => clearInterval(interval);
    // }, []);

    const handleNext = () => {
        setDirection(1);
        setIndex((prevIndex) => (prevIndex + 1) % recentShows.length);
    };

    const handlePrev = () => {
        setDirection(-1);
        setIndex((prevIndex) => (prevIndex - 1 + recentShows.length) % recentShows.length);
    };

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? "100%" : "-100%",
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? "100%" : "-100%",
            opacity: 0,
        }),
    };

    const textVariants = {
        enter: { opacity: 0, y: 20 },
        center: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
    };

    return (
        <div className="w-full relative overflow-hidden flex items-start justify-center p-[4.42rem] box-border text-center text-white font-inter">
            <HeadlightsBanner />

            <div className="w-full max-w-6xl flex flex-col items-center gap-[4.42rem] z-10">
                <h2 className="text-5xl font-light max-w-4xl leading-tight">
                    Recent shows made star-studded via StarClinch
                </h2>

                <div className="w-3xl flex items-center justify-center gap-[1.47rem] relative text-left">
                    <motion.button
                        onClick={handlePrev}
                        className="absolute left-[-6rem] top-1/2 -translate-y-1/2 z-20"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Image src={leftArrow} alt="Previous" width={60} height={60} />
                    </motion.button>

                    <div className="w-[30.5rem] h-[31rem] relative rounded-t-[900px] bg-black overflow-hidden shrink-0">
                        <AnimatePresence initial={false} custom={direction}>
                            <motion.div
                                key={index}
                                className="w-full h-full absolute top-0 left-0"
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.2 },
                                }}
                            >
                                <Image
                                    src={recentShows[index].image}
                                    alt={recentShows[index].name}
                                    layout="fill"
                                    objectFit="cover"
                                />
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="w-[24rem] h-[31rem] flex flex-col items-start justify-center gap-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={index}
                                variants={textVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="flex flex-col gap-6"
                            >
                                <h3 className="text-4xl font-light leading-snug">
                                    <span className="font-semibold">{recentShows[index].name} </span>
                                    <span className="text-gray-400">{recentShows[index].description} </span>
                                    <span>{recentShows[index].location}</span>
                                </h3>
                                <div className="flex items-center gap-3 opacity-60 text-base">
                                    <Image src={calendarIcon} alt="calendar" width={20} height={20} />
                                    <span>{recentShows[index].date}</span>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <motion.button
                        onClick={handleNext}
                        className="absolute right-[-6rem] top-1/2 -translate-y-1/2 z-20"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Image src={rightArrow} alt="Next" width={60} height={60} />
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default RecentShows;

