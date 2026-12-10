import ImgCanvas from "@/components/ImgCanvas";

export default function Cover({ wedding_data, imgUrl, isTextShow }) {
    return (
        <div id="cover" className="w-full relative lg:rounded-t-3xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-transparent z-10"></div>
            <ImgCanvas imgUrl={imgUrl} type="sakura" />
        </div>
    )
}