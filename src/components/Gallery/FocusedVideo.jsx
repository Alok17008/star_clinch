import Image from "next/image";
import { useEffect } from "react";

const FocusedVideo = ({ video, onClose }) => {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div className="fixed inset-0 z-50 w-full h-full flex items-center justify-center">
            <div 
                className="absolute inset-0 w-full h-full [backdrop-filter:blur(27px)] bg-black/60"
                onClick={onClose}
            />
            <Image 
                className="relative rounded-[12.6px] w-[30.92rem] h-[36.94rem] object-cover" 
                src={video.src} 
                width={494.7} 
                height={591} 
                sizes="100vw" 
                alt={video.alt} 
            />
        </div>
    );
};

export default FocusedVideo;
