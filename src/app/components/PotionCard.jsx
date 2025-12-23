export default function PotionCard({ name, effect, ingredients, className = "" }) {
    return (
        <div className={`relative w-full max-w-lg aspect-[4/3] overflow-hidden ${className}`}>
            <img src="/images/potion_frame.svg" alt="potion card frame" aria-hidden="true" className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-20" />


            <div className="  absolute z-10 top-[clamp(2.1rem,5vw,3.2rem)] bottom-[clamp(1.4rem,3.2vw,2.2rem)] left-1/2 -translate-x-1/2 w-[88%] flex flex-col items-center justify-start  pt-12 md:pt-10 pb-12  px-4  text-[#47D5A3] drop-shadow-[0_0_4px_#47D5A3 drop-shadow-[0_0_4px_#47D5A3]" >
                {/* Name */}
                <h3 className="font-cinzel tracking-wide leading-tight text-base md:text-xl [text-wrap:balance] max-w-[80%] text-center">
                    {name}
                </h3>

                {/* Effect */}
                <div className="mt-4 text-center">
                    <div className="font-rosarivo opacity-80 text-sm">Effect</div>
                    <div className="font-rosarivo text-sm md:text-base mt-1">
                        {effect || "—"}
                    </div>
                </div>

                {/* Ingredients */}
                <div className="mt-6 w-full flex flex-col min-h-0">
                    <div className="font-rosarivo opacity-80 text-center text-sm">Ingredients</div>
                    <div className=" relative mt-1 px-8 flex-1 overflow-y-auto text-center text-sm md:text-base leading-relaxed overscroll-contain [-webkit-overflow-scrolling:touch] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]
                    ">
                        {ingredients || "—"}
                    </div>
                </div>
            </div>
        </div>
    );
}