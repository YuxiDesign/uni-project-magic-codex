import Image from "next/image";

export default function CatalogueGrid() {
    return (
        <section className="w-full px-4 md:px-8 py-10 md:py-16">
            {/* Title */}
            <h2 className="font-cinzel text-center text-[#47D5A3] text-2xl md:text-4xl tracking-wide mb-6 md:mb-8 drop-shadow-[0_0_6px_#47D5A3]"> Catalogue of the Arcane </h2>

            <div className="bg-[#47D5A3] p-px">
                <div className="grid gap-px bg-[#47D5A3] grid-cols-2 md:grid-cols-12 md:auto-rows-[minmax(260px,_1fr)]">
                    {/* 01 — Mandrake */}
                    <div className="bg-[#0D180F] relative aspect-square col-span-1 md:aspect-auto md:col-span-6 md:row-span-2">
                        <Image src="/images/Mandrake.svg" alt="Mandrake" fill sizes="(min-width: 768px) 50vw, 50vw" className="object-contain p-6 md:p-6 lg:p-2 transition-all duration-300 ease-in-out hover:scale-105 hover:drop-shadow-[0_0_8px_#47D5A3]" />
                    </div>

                    {/* 02 — Acromantula */}
                    <div className="bg-[#0D180F] relative aspect-square col-span-1 md:aspect-auto md:col-span-3">
                        <div className="absolute top-3 left-4 font-rosarivo text-[#47D5A3] text-sm md:text-base"> 02 . Acromantula </div>
                        <Image src="/images/Acromantula.svg" alt="Acromantula" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-contain p-6 md:p-6 lg:p-4 transition-all duration-300 ease-in-out hover:scale-105 hover:drop-shadow-[0_0_8px_#47D5A3]" />
                    </div>

                    {/* 03 — Gillyweed */}
                    <div className="bg-[#0D180F] relative aspect-square col-span-1 md:aspect-auto md:col-span-3">
                        <div className="absolute top-3 left-4 font-rosarivo text-[#47D5A3] text-sm md:text-base">  03 . Gillyweed </div>
                        <Image src="/images/Gillyweed.svg" alt="Gillyweed" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-contain p-6 md:p-6 lg:p-4 transition-all duration-300 ease-in-out hover:scale-105 hover:drop-shadow-[0_0_8px_#47D5A3]" />
                    </div>

                    {/* 04 — Firefish */}
                    <div className="bg-[#0D180F] relative aspect-square col-span-1 md:aspect-auto md:col-span-6">
                        <div className="absolute top-3 left-4 font-rosarivo text-[#47D5A3] text-sm md:text-base"> 04 . Firefish  </div>
                        <Image src="/images/Firefish_vertical.svg" alt="Firefish" fill sizes="(min-width: 768px) 0, 50vw" className="object-contain p-6 md:hidden transition-all duration-300 ease-in-out hover:scale-105 hover:drop-shadow-[0_0_8px_#47D5A3]" />
                        <Image src="/images/Firefish_horizontal.svg" alt="Firefish" fill sizes="(min-width: 768px) 50vw" className="object-contain p-6 lg:p-0 hidden md:block transition-all duration-300 ease-in-out hover:scale-105 hover:drop-shadow-[0_0_8px_#47D5A3]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
