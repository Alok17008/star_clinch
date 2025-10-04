import Image from "next/image";
import Arrow from "@/assets/icons/Arrow.svg";

export default function RightSideText() {
    return (
        <div className="absolute top-[55%] -translate-y-1/2 right-[5vw] flex flex-col items-start ">
            <div className="relative w-full flex flex-col items-start text-start text-[3rem] text-gray font-inter">
                <div className="w-[15rem] relative inline-block">
                    <span className="text-white/50">Choose from</span>
                    <span className="text-white"> 100+ Categories</span>
                </div>
                <div className="rounded-[900px] overflow-hidden flex items-center justify-center py-[1rem] px-[0rem] gap-[0.625rem] text-[2rem]">
                    <div className="relative text-transparent !bg-clip-text [background:linear-gradient(86.31deg,_rgba(114,_114,_114,_0),_#ff8db9_30.06%,_#f86e42)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">Explore all categories</div>
                    <div className="w-[2.75rem] relative max-h-full overflow-hidden flex items-center justify-center">
                        <Image src={Arrow} alt="arrow" className="w-auto h-5" />
                    </div>
                </div>
            </div>
        </div>
    );
}
