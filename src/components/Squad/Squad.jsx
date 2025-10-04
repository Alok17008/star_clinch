"use client";
import { useState } from "react";
import Image from "next/image";
import { squadData } from "@/data/squadData";
import { motion, AnimatePresence } from "framer-motion";
import Doublearrow from '@/assets/icons/DoubbleArow.svg';

const Squad = () => {
    const [index, setIndex] = useState(2);
    const [direction, setDirection] = useState(0);

    const next = () => {
        if (index < squadData.length - 1) {
            setDirection(1);
            setIndex(index + 1);
        }
    };

    const prev = () => {
        if (index > 0) {
            setDirection(-1);
            setIndex(index - 1);
        }
    };

    const activeSquad = squadData[index];

    const textVariants = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
    };

    const positions = {
        main: { top: "10rem", left: "calc(50% - 112.5px)", width: "14.063rem", height: "14.063rem", opacity: 1, zIndex: 5, scale: 1.667 },
        left: { top: "18.794rem", left: "8.531rem", width: "11.663rem", height: "11.663rem", opacity: 0.5, zIndex: 2, scale: 1 },
        back_left: { top: "37.126rem", left: "0rem", width: "11.663rem", height: "11.663rem", opacity: 0.2, zIndex: 1, scale: 1 },
        right: { top: "19.234rem", right: "8.531rem", left: "auto", width: "10.781rem", height: "10.781rem", opacity: 0.5, zIndex: 2, scale: 1 },
        back_right: { top: "37.126rem", right: "0rem", left: "auto", width: "11.663rem", height: "11.663rem", opacity: 0.2, zIndex: 1, scale: 1 },
        hidden: { opacity: 0, zIndex: 0, scale: 0.8 }
    };

    const imageVariants = {
        initial: ({ direction }) => ({
            x: direction > 0 ? 300 : -300,
            y: "20%",
            opacity: 0,
        }),
        animate: ({ position }) => ({
            ...positions[position],
            x: 0,
            opacity: positions[position]?.opacity ?? 1,
            transition: { duration: 0.5, ease: "easeInOut" },
        }),
        exit: ({ direction }) => ({
            x: direction > 0 ? -300 : 300,
            y: "20%",
            opacity: 0,
            transition: { duration: 0.5, ease: "easeInOut" },
        }),
    };

    const getPosition = (i) => {
        if (i === index) return "main";
        if (i === index + 1) return "right";
        if (i === index + 2) return "back_right";
        if (i === index - 1) return "left";
        if (i === index - 2) return "back_left";

        return "hidden";
    };

    return (
        <div className="w-full relative shadow-[0px_-60px_67.5px_#080810_inset] h-[50.625rem] overflow-hidden text-center text-[2.25rem] text-white font-inter">
            <div className="absolute top-[5.625rem] left-[calc(50%_-_630px)] w-[78.75rem] h-[91.547rem]">
                <div className="absolute top-[14.905rem] left-[calc(50%_-_601.95px)] shadow-[0px_51.595px_45.8625px_rgba(34,33,100,0.12)_inset] rounded-[50%] bg-[rgba(217,217,217,0.01)] border-[rgba(34,33,100,0.5)] border-solid border-[0.75px] box-border w-[75.244rem] h-[75.244rem]" />

                <AnimatePresence initial={false} custom={{ direction }}>
                    {squadData.map((squad, i) => {
                        const position = getPosition(i);
                        if (position === "hidden") return null;
                        return (
                            <motion.div
                                key={squad.id}
                                custom={{ direction, position }}
                                variants={imageVariants}
                                initial="initial"
                                animate="animate"
                                exit="exit"
                                className="absolute rounded-[24px] overflow-hidden"
                            >
                                <Image
                                    className="w-full h-full object-cover"
                                    src={squad.image}
                                    alt={squad.title}
                                    layout="fill"
                                />
                                {position !== 'main' && <div className="absolute inset-0 bg-black/50" />}
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
            <div className="absolute top-[5.625rem] left-[calc(50%_-_237.75px)]">Meet Our Starclinch Squads</div>

            <div className="absolute top-[calc(13.969rem_+_7.0315rem_-_1.289rem)] left-1/2 -translate-x-1/2 w-[calc(14.063rem_+_10rem)] flex justify-between items-center z-30">
                <button onClick={prev} className="[backdrop-filter:blur(44.25px)] rounded-[63px] bg-[rgba(237,237,237,0.1)] w-[2.578rem] h-[2.578rem] flex items-center justify-center p-[0.375rem] box-border disabled:opacity-50" disabled={index === 0}>
                    <div className="relative text-[1.313rem]">{`<-`}</div>
                </button>
                <button onClick={next} className="[backdrop-filter:blur(44.25px)] rounded-[63px] bg-[rgba(237,237,237,0.1)] w-[2.578rem] h-[2.578rem] flex items-center justify-center p-[0.375rem] box-border disabled:opacity-50" disabled={index === squadData.length - 1}>
                    <div className="relative text-[1.313rem]">{`->`}</div>
                </button>
            </div>

            <div className="absolute top-[31.969rem] left-[calc(50%_-_286.125px)] w-[35.766rem] flex flex-col items-center">
                <div className="rounded-[44.25px] [background:linear-gradient(180deg,_#205f5f,_rgba(8,_8,_16,_0))] flex items-center py-[0.375rem] px-[1.125rem]">
                    <div className="relative text-[1.125rem]">{activeSquad.members}</div>
                </div>
                <div className="w-full flex flex-col items-center gap-[0.75rem] text-[2.25rem]">
                    <div className="self-stretch relative">{activeSquad.title}</div>
                    <div className="self-stretch relative text-[1.125rem] opacity-[0.5]">{activeSquad.description}</div>
                </div>
            </div>

            <div className="absolute top-[44rem] left-[calc(50%_-_286.125px)] w-[35.766rem] flex justify-center">
                <div className="flex items-center gap-[0.469rem] text-[#58d1d3] text-[1.125rem]">
                    <div className="relative">Our design team is growing. Apply Now</div>
                    <Image className="w-[1.313rem] relative h-[1.313rem] object-contain" width={21} height={21} sizes="100vw" alt="" src={Doublearrow} />
                </div>
            </div>
        </div>
    );
};

export default Squad;
