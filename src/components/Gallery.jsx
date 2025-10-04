"use client";
import { useState } from "react";
import { photoGallery, videoGallery } from "../data/galleryData";
import PhotoGallery from "./Gallery/PhotoGallery";
import VideoGallery from "./Gallery/VideoGallery";
import FocusedVideo from "./Gallery/FocusedVideo";

const Gallery = () => {
    const [activeGallery, setActiveGallery] = useState('photos');
    const [focusedVideo, setFocusedVideo] = useState(null);

    const handleVideoClick = (video) => {
        setFocusedVideo(video);
    };

    const handleCloseFocus = () => {
        setFocusedVideo(null);
    };

    const handleTabClick = (gallery) => {
        setActiveGallery(gallery);
        setFocusedVideo(null); 
    };

  	return (
    		<div className="relative w-full flex flex-col items-start justify-center pt-[2.8125rem] px-[0rem] pb-[0rem] box-border text-left text-[1.125rem] text-[#000] font-inter">
      			<div className="w-full shadow-[0px_42px_49.5px_8.25px_#000_inset] rounded-t-[6750px] rounded-b-none [background:linear-gradient(180deg,_rgba(13,_13,_25,_0.82),_rgba(13,_13,_25,_0))] border-[rgba(34,33,100,0.5)] border-solid border-[1.5px] box-border overflow-hidden flex flex-col items-center pt-[3.89rem] px-[2.8125rem] pb-[5.625rem] gap-[3.75rem]">
        				<div className="shadow-[0px_18px_35px_rgba(0,_0,_0,_0.9)] [backdrop-filter:blur(14px)] rounded-[35px] bg-[rgba(98,99,106,0.03)] flex items-start justify-center p-[0.75rem] gap-[1.5rem]">
          					<button
                                onClick={() => handleTabClick('photos')}
                                className={`rounded-[46px] overflow-hidden flex items-center justify-center py-[0.84rem] px-[2.25rem] ${activeGallery === 'photos' ? 'bg-[#e4e7ff] text-black' : 'bg-transparent text-white'}`}
                            >
            						<div className="relative">Photos</div>
          					</button>
          					<button
                                onClick={() => handleTabClick('videos')}
                                className={`[backdrop-filter:blur(39px)] rounded-[46px] overflow-hidden flex items-center justify-center py-[0.84rem] px-[2.25rem] ${activeGallery === 'videos' ? 'bg-[#e4e7ff] text-black' : 'bg-transparent text-white'}`}
                            >
            						<div className="relative">Videos</div>
          					</button>
        				</div>
                        {activeGallery === 'photos' ? <PhotoGallery/> : <VideoGallery videoGallery={videoGallery} onVideoClick={handleVideoClick} />}
        				<div className="flex items-start gap-[0.42rem]">
          					<div className="w-[6.5rem] relative rounded-[28.4px] bg-[#d9d9d9] h-[0.42rem] opacity-[0.9]" />
          					<div className="w-[3.62rem] relative rounded-[28.4px] bg-[#d9d9d9] h-[0.42rem] opacity-[0.1]" />
          					<div className="w-[3.62rem] relative rounded-[28.4px] bg-[#d9d9d9] h-[0.42rem] opacity-[0.1]" />
          					<div className="w-[3.62rem] relative rounded-[28.4px] bg-[#d9d9d9] h-[0.42rem] opacity-[0.1]" />
        				</div>
      			</div>
                {focusedVideo && <FocusedVideo video={focusedVideo} onClose={handleCloseFocus} />}
    		</div>);
};

export default Gallery;
