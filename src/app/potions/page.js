import Divider from '../components/Divider';
import PotionList from '../components/PotionList';
import PotionCard from '../components/PotionCard';

async function getPotions({ page = 1, size = 16 } = {}) {
    const params = new URLSearchParams({
        "page[number]": String(page),
        "page[size]": String(size),
        "fields[potions]": "name,effect,ingredients",
    });
    const res = await fetch(`https://api.potterdb.com/v1/potions?${params.toString()}`, { next: { revalidate: 60 * 60 * 12 } });
    if (!res.ok) { return { data: [], meta: null }; }
    return res.json();
}

const formatCardData = (item) => ({
    name: item.attributes?.name ?? "Unknown Potion",
    effect: item.attributes?.effect ?? null,
    ingredients: item.attributes?.ingredients ?? null,
    id: item.id,
});

export default async function Potions() {

    const { data, meta } = await getPotions({ page: 1, size: 16 });
    const initialPotions = (data || []).map(formatCardData);

    return (

        <>
            {/* background hero image */}
            <section className="relative w-full min-h-screen overflow-hidden">

                <img src="/images/hero_potion.jpg" alt="Potion Making" className="absolute inset-0 w-full h-full object-cover object-center [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]" />

                {/* text box */}
                <div className=" absolute w-full top-[40%] -translate-y-1/2 z-10 grid grid-cols-5 md:grid-cols-12 " >
                    <div className=" col-start-2 col-span-3 md:col-start-8 md:col-span-3 drop-shadow-[0_0_6px_#47D5A3]  border border-[#47D5A3] p-5 text-[#47D5A3] font-rosarivo max-w-xs mx-auto leading-relaxed  "  >
                        <p className="text-sm mb-10 tracking-wide">02.</p>
                        <p className="text-[15px] leading-snug">  Measure. Stir. Endure. </p>
                    </div>
                </div>

                <div className="absolute inset-0 bg-black/10" />
            </section>

            {/* Snape Quote */}
            <section className="w-full flex items-center justify-center text-center py-16 md:py-2 px-8 bg-transparent">
                <p className=" font-cinzel text-[#47D5A3] leading-snug text-3xl md:text-4xl lg:text-5xl max-w-5xl mx-auto drop-shadow-[0_0_4px_#47D5A3]  " >
                    &quot;The art of potion-making is the<br className="hidden sm:block" />alchemy of discipline.&quot;
                </p>
            </section>

            <Divider />

            {/* Potion Introduction */}
            <section className="w-full text-[#47D5A3] px-6 py-10 md:py-24">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    <div className="flex justify-center md:justify-left">
                        <img src="/images/felicis.svg" alt="Goblet illustration" className="w-2/3 md:w-[70%] lg:w-[60%] object-contain drop-shadow-[0_0_2px_#47D5A3] transition-all duration-300 ease-in-out hover:scale-105 hover:drop-shadow-[0_0_8px_#47D5A3]" />
                    </div>

                    <div className="text-center md:text-left flex flex-col items-center md:items-start space-y-6">
                        <h2 className="font-cinzel text-2xl md:text-3xl tracking-wide drop-shadow-[0_0_4px_#47D5A3]">
                            What is potion?
                        </h2>

                        <p className="font-rosarivo text-base leading-relaxed max-w-md">
                            A potion is a magical mixture, often brewed in a cauldron, that creates a specific effect on the drinker or those who come into contact with it.
                        </p>

                        <p className="font-rosarivo text-base leading-relaxed max-w-md">
                            Each draught is a binding of essence and intent, powdered roots, ground scales, distilled moonlight, AND fused under heat and will.A true potioneer knows that magic need not shout. It simmers, steeps, and waits, obeying only those who command it with precision. One mismeasured drop, and mastery turns to ruin.
                        </p>
                    </div>
                </div>
            </section>

            {/* Potion Cards */}
            <main className="px-4 md:px-8 py-10">
                <h1 className="font-cinzel text-center text-[#47D5A3] text-3xl md:text-5xl tracking-wide mb-8 drop-shadow-[0_0_4px_#47D5A3]">
                    Potions
                </h1>

                <PotionList initialPotions={initialPotions} initialMeta={meta} />
                {initialPotions.length === 0 && (
                    <p className="text-center font-rosarivo text-[#47D5A3] opacity-80 mt-10">
                        The cauldron is empty. No potions found.
                    </p>
                )}
            </main>

        </>
    )
}