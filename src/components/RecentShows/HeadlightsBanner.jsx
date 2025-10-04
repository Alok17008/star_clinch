import React from 'react';
import Image from 'next/image';
import starIcon from '@/assets/icons/Star.svg';
import './HeadlightsBanner.css';

const MarqueeContent = () => {
    const text = "HEADLIGHTS OF TODAY";
    const items = Array(10).fill(text); 

    return (
        <div className="marquee-content">
            {items.map((item, index) => (
                <div key={index} className="marquee-item">
                    <Image src={starIcon} alt="star" width={20} height={20} className="mx-3" />
                    {item}
                </div>
            ))}
        </div>
    );
};

const HeadlightsBanner = () => {
    return (
        <>
            <div className="marquee marquee-top-left">
                <MarqueeContent />
            </div>
            <div className="marquee marquee-bottom-right">
                <MarqueeContent />
            </div>
        </>
    );
};

export default HeadlightsBanner;
