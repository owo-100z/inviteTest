import ImgCanvas from "@/components/ImgCanvas";

export default function Ending({ wedding_data, imgUrl }) {
    const ending_img = wedding_data?.outro || imgUrl;
    return (
        <div id="ending" className="w-full relative rounded-b-3xl overflow-hidden">
            <h5 className="z-10 w-full pt-15 text-white absolute text-6xl leading-snug px-2 font-loving text-center">
                <p>Thank You</p>
            </h5>
            <ImgCanvas imgUrl={ending_img} type="tuliip" />
        </div>
    )
}