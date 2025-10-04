import Image from "next/image";
import Image1 from '@/assets/images/Arijit2.png';
import Image3 from '@/assets/images/Comadien.png';
import Image4 from '@/assets/images/image88.png';
import Image5 from '@/assets/images/Katrina.png';

const PhotoGallery = () => {
    return (
        <div className="w-[53.86rem] overflow-hidden flex items-start">
            <div className="flex-1 flex flex-col items-end gap-[1.42rem]">
                <div className="self-stretch flex items-start justify-between gap-[0rem]">
                    <Image src={Image5} className="w-[12.67rem] relative rounded-t-full rounded-br-none rounded-bl-full h-[12.67rem] object-cover" width={202.7} height={202.7} sizes="100vw" alt="" />
                    <Image src={Image1} className="w-[12.67rem] relative rounded-[12.17px] h-[12.67rem] object-cover" width={202.7} height={202.7} sizes="100vw" alt="" />
                    <Image src={Image5} className="w-[12.67rem] relative rounded-t-full rounded-br-none rounded-bl-full h-[12.67rem] object-cover" width={202.7} height={202.7} sizes="100vw" alt="" />
                    <Image src={Image1} className="w-[12.67rem] relative rounded-[12.17px] h-[12.67rem] object-cover" width={202.7} height={202.7} sizes="100vw" alt="" />
                </div>
                <div className="self-stretch flex items-start justify-between gap-[0rem]">
                    <Image src={Image4} className="w-[12.67rem] relative rounded-[12.17px] h-[12.67rem] object-cover" width={202.7} height={202.7} sizes="100vw" alt="" />
                    <Image src={Image3} className="w-[12.67rem] relative h-[12.67rem] object-cover" width={202.7} height={202.7} sizes="100vw" alt="" />
                    <Image src={Image4} className="w-[12.67rem] relative rounded-[12.17px] h-[12.67rem] object-cover" width={202.7} height={202.7} sizes="100vw" alt="" />
                    <Image src={Image3} className="w-[12.67rem] relative h-[12.67rem] object-cover" width={202.7} height={202.7} sizes="100vw" alt="" />
                </div>

            </div>
        </div>
    );
};

export default PhotoGallery;
