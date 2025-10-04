"use client";

import React, { useState } from 'react';
import Image from "next/image";
import { Nanum_Pen_Script } from 'next/font/google'
import Arrowbended from '@/assets/icons/Arrow_bended.svg'

const nanumPen = Nanum_Pen_Script({ subsets: ['latin'], weight: ['400'] })

const GlassTag = ({ text, className, style, topTag }) => {

    return (
        <div
            className={`glass-tag ${className || ''} select-none`}
            style={{
                ...style,
                borderRadius: '9999px',
                border: '1px solid rgba(255,255,255,0.52)',
                background: 'linear-gradient(90deg, rgba(0,0,0,0.7), rgba(40,40,40,0.6))',
                color: '#FFF',
                padding: '0.5rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: topTag ? '1.25rem' : '0.95rem',
                lineHeight: 1,
                boxShadow: topTag
                    ? '0 6px 20px rgba(204,83,163,0.12)'
                    : '0 4px 12px rgba(0,0,0,0.25)',
                transition: 'transform 0.6s cubic-bezier(.2,.9,.2,1), opacity 0.4s ease, filter 0.4s ease',
                backdropFilter: 'blur(6px)'
            }}
        >
            {text}
        </div>
    );
};

const JoinUs = () => {
    const [hover, setHover] = useState(false);

    return (
        <div className="relative w-full h-auto flex items-center justify-center text-center text-white font-inter bg-[#080810] py-20">

            <div
                className="absolute top-[10] left-[0.28rem] w-[21.43rem] h-[31.275rem] rounded-r-[300px] opacity-50 -z-0"
                style={{
                    background:
                        "linear-gradient(167.09deg, rgba(174, 57, 153, 0.99), rgba(213, 80, 80, 0))",
                    transform: "rotate(-0.5deg)",
                    transformOrigin: "0 0",
                }}
            />
            <div
                className="absolute top-[10] right-[0] w-[21.43rem] h-[31.275rem] rounded-l-[300px] opacity-50 -z-0"
                style={{
                    background:
                        "linear-gradient(167.09deg, rgba(204, 83, 163, 0.99), rgba(213, 80, 80, 0))",
                    transform: "rotate(0)",
                    transformOrigin: "0 0",
                }}
            />

            <div
                className="w-full max-w-6xl xl:max-w-[75rem] h-auto relative rounded-[50px] lg:rounded-[800px] border-2 border-solid border-mistyrose/20 flex items-center justify-center z-10 py-24"
                style={{
                    backdropFilter: "blur(130.5px)",
                    background: "linear-gradient(237.45deg, rgba(20, 19, 30, 0.36) 8.11%, rgba(8, 8, 16, 0))",
                }}
            >
                <div className="relative flex flex-col items-center gap-12 z-10">

                    <div className="relative w-full">
                        <h2 className="text-[4.5rem] leading-[4.5rem] font-bold whitespace-nowrap">20+ Talented Folks</h2>
                        <div className="absolute top-[-2rem] left-[-6rem] flex items-center gap-2" style={{ transform: 'rotate(-14.3deg)' }}>
                            <span className={`${nanumPen.className} text-[1.875rem] text-[#FF71A7]`}>We are the team of</span>
                            <Image alt='Arrow pointing' src={Arrowbended} className="w-[30px] h-[30px]" />
                        </div>
                    </div>


                    <div className="flex flex-col items-center gap-8 text-[1.125rem]">
                        <p className="w-full max-w-[38rem] text-white/70 leading-[1.6] text-center">
                            From passion-driven dedication to impactful contribution, we do it all here. We are growing and will be excited to hear from you !
                        </p>
                        <button
                            className="py-[1rem] px-[2.5rem] rounded-[9000px] text-center text-[1.125rem] font-medium cursor-pointer"
                            style={{
                                background: "linear-gradient(132.67deg, rgba(241, 102, 51, 0.8), rgba(253, 45, 125, 0.8))",
                                backdropFilter: "blur(26px)",
                                boxShadow: "0 0 20px rgba(253, 45, 125, 0.3)"
                            }}
                            onMouseEnter={() => setHover(true)}
                            onMouseLeave={() => setHover(false)}
                        >
                            Join our team →
                        </button>
                    </div>
                </div>


                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">

                    <div className="absolute z-30" style={{ left: '14rem', top: '9rem', opacity: 1 }}>
                        <GlassTag text="Fun" topTag style={{ transform: 'rotate(-14deg)', marginRight: '1rem', opacity: 1 }} />
                    </div>
                    <div className="absolute z-30" style={{ right: '13rem', top: '5rem', opacity: 1 }}>
                        <GlassTag text="Inclusive" topTag style={{ transform: 'rotate(8deg)', opacity: 1 }} />
                    </div>


                    <div className="absolute bottom-6 left-0 w-full flex items-end justify-center gap-6">

                        <div style={{ transform: 'rotate(-18deg)' }} className={`transition-all duration-700 ${hover ? 'translate-y-[-18px] opacity-90' : 'translate-y-0 opacity-50'}`}>
                            <GlassTag text="Focused" style={{ padding: '0.5rem 1rem' }} />
                        </div>
                        <div style={{ transform: 'rotate(18deg)' }} className={`transition-all duration-700 ${hover ? 'translate-y-[-18px] opacity-90' : 'translate-y-0 opacity-50'}`}>
                            <GlassTag text="Collaborative" style={{ padding: '0.5rem 1rem' }} />
                        </div>
                        <div style={{ transform: 'rotate(-18deg)' }} className={`transition-all duration-700 ${hover ? 'translate-y-[-18px] opacity-90' : 'translate-y-0 opacity-50'}`}>
                            <GlassTag text="United" style={{ padding: '0.5rem 1rem' }} />
                        </div>
                        <div style={{ transform: 'rotate(18deg)' }} className={`transition-all duration-700 ${hover ? 'translate-y-[-18px] opacity-90' : 'translate-y-0 opacity-50'}`}>
                            <GlassTag text="Vibrant" style={{ padding: '0.5rem 1rem' }} />
                        </div>
                        <div style={{ transform: 'rotate(-18deg)' }} className={`transition-all duration-700 ${hover ? 'translate-y-[-18px] opacity-90' : 'translate-y-0 opacity-50'}`}>
                            <GlassTag text="Dynamic" style={{ padding: '0.5rem 1rem' }} />
                        </div>
                        <div style={{ transform: 'rotate(18deg)' }} className={`transition-all duration-700 ${hover ? 'translate-y-[-18px] opacity-90' : 'translate-y-0 opacity-50'}`}>
                            <GlassTag text="Motivated" style={{ padding: '0.5rem 1rem' }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JoinUs;
