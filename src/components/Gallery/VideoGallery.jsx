import Image from "next/image";

const VideoGallery = ({ videoGallery, onVideoClick }) => {
    return (
        <div className="w-full h-full relative flex items-center justify-center gap-[3.75rem]">
           {videoGallery.slice(0, 3).map(video => (
               <Image 
                   key={video.id} 
                   className="w-[22.406rem] relative rounded-[9.13px] h-[26.766rem] object-cover cursor-pointer" 
                   src={video.src} 
                   width={358.5} 
                   height={428.25} 
                   sizes="100vw" 
                   alt={video.alt}
                   onClick={() => onVideoClick(video)}
               />
           ))}
       </div>
    );
};

export default VideoGallery;
