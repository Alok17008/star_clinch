"use client";
import React, { useState } from "react";
import { artists } from "@/data/data";
import CategoryText from "./CategoryText";
import CircularImage from "./CircularImage";
import RightSideText from "./RightSideText";

export default function HeroSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const handleNext = () => {
        setDirection(1);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % artists.length);
    };

    return (
        <main className="w-full relative h-screen overflow-hidden font-inter text-white">
            <CategoryText category={artists[currentIndex].category} />
            <CircularImage 
                artist={artists[currentIndex]} 
                direction={direction}
                onAnimationComplete={() => setDirection(0)}
                onNext={handleNext}
            />
            <RightSideText />
            <button onClick={handleNext} className="absolute top-[87.1vh] left-[25.2vw] text-[1.2rem] lg:text-[1.75rem] opacity-30 cursor-pointer">
                Click here to view more
            </button>
        </main>
    );
}