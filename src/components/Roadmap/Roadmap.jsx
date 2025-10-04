import Image from "next/image";
import RoadmapSection from "./RoadmapSection";
import Background from "@/assets/icons/RoadmapBg.svg";
import Img1 from "@/assets/images/Roadmapimage.png";

const roadmapData = [
    {
        top: 11.438,
        left: 17.193,
        text: "Late Night Maggie Party for the boost",
        imageUrl: Img1,
        imageAlt: "Image 1",
    },
    {
        top: 47.731,
        left: 42.294,
        text: "Late Night Maggie Party for the boost",
        imageUrl: Img1,
        imageAlt: "Image 2",
    },
    {
        top: 84.024,
        left: 17.193,
        text: "Late Night Maggie Party for the boost",
        imageUrl: Img1,
        imageAlt: "Image 3",
    },
    {
        top: 120.317,
        left: 42.294,
        text: "Late Night Maggie Party for the boost",
        imageUrl: Img1,
        imageAlt: "Image 4",
    },
];

const Roadmap = () => {
  	return (
    		<div className="w-full relative h-[117.42rem] overflow-hidden text-right text-[2.25rem] text-white font-inter">
      			<div className="absolute top-[0rem] left-[21.935rem] w-[49.58rem] h-[113.74rem] overflow-hidden flex items-center justify-center">
        				<Image className="w-full h-full object-cover absolute left-[0rem] top-[0rem] [transform:scale(1.02)]" src={Background} width={793.35} height={1819.875} sizes="100vw" alt="background" />
      			</div>
                {roadmapData.map((section, index) => (
                    <RoadmapSection key={index} {...section} />
                ))}
    		</div>
    );
};

export default Roadmap;
