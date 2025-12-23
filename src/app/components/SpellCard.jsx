export default function SpellCard({ name, category, effect, className = "" }) {
    return (
        <div className={`relative w-full max-w-sm aspect-[3/4] overflow-hidden ${className}`}>

            <img src="/images/card_frame.svg" alt="card frame" aria-hidden="true" className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-20" />


            <div className="  absolute  pt-24 md:pt-14  pb-3 top-[clamp(2.1rem,5vw,3.2rem)] bottom-[clamp(1.4rem,3.2vw,2.2rem)] left-[clamp(0.9rem,2.2vw,1.25rem)]  right-[clamp(0.9rem,2.2vw,1.25rem)] text-[#47D5A3] grid grid-rows-[auto_auto_1fr] min-h-0 z-1 drop-shadow-[0_0_4px_#47D5A3] justify-items-center " >
                {/* Title */}
                <h3 className=" font-cinzel tracking-wide text-center leading-tight text-xl px-5 max-w-[62%] mx-auto break-words hyphens-auto [text-wrap:balance]  "  >
                    {name}
                </h3>

                {/* Category */}
                <div className="mt-5 text-center">
                    <div className="font-rosarivo opacity-80 text-sm">Category</div>
                    <div className="font-rosarivo text-base mt-2 px-4">
                        {category || "—"}
                    </div>
                </div>

                {/* Effect */}
                <div className="mt-5 w-full px-8 flex flex-col min-h-0 pb-14">
                    <div className="font-rosarivo opacity-80 text-center text-sm">Effect</div>
                    <div className="relative mt-2 flex-1 overflow-y-auto px-2 text-center text-base leading-relaxed min-h-0 overscroll-contain [-webkit-overflow-scrolling:touch] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
                        {effect || "—"}
                    </div>
                </div>
            </div>
        </div>
    );
}
