import Divider from '../components/Divider';
import SpellCard from '../components/SpellCard';
import SpellList from '../components/SpellList';

async function getSpells({ page = 1, size = 24 } = {}) {
    const params = new URLSearchParams({
        "page[number]": String(page),
        "page[size]": String(size),
        "fields[spells]": "name,category,effect",
    });
    const res = await fetch(`https://api.potterdb.com/v1/spells?${params.toString()}`, { next: { revalidate: 60 * 60 * 12 } });
    if (!res.ok) { return { data: [], meta: null }; }
    return res.json();
}

const formatCardData = (item) => ({
    name: item.attributes?.name ?? "Unknown",
    category: item.attributes?.category ?? item.attributes?.type ?? null,
    effect: item.attributes?.effect ?? null,
    id: item.id,
});

export default async function Spells() {

    const { data, meta } = await getSpells({ page: 1, size: 24 });

    const initialCards = (data || []).map(formatCardData);

    return (
        <>
            {/* background hero image */}
            <section className="relative w-full min-h-screen overflow-hidden">

                <img src="/images/hero_spell.jpg" alt="Learning Spell" className="absolute inset-0 w-full h-full object-cover object-center [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]" />

                {/* text box */}
                <div className=" absolute w-full top-[60%] -translate-y-1/2 z-10 grid grid-cols-5 md:grid-cols-12 " >
                    <div className=" col-start-2 col-span-3 md:col-start-2 md:col-span-3 drop-shadow-[0_0_6px_#47D5A3]  border border-[#47D5A3] p-5 text-[#47D5A3] font-rosarivo max-w-xs mx-auto leading-relaxed  "  >
                        <p className="text-sm mb-10 tracking-wide">03.</p>
                        <p className="text-[15px] leading-snug">  Concentrate, or be consumed by what you conjure. </p>
                    </div>
                </div>

                <div className="absolute inset-0 bg-black/10" />
            </section>

            {/* Snape Quote */}
            <section className="w-full flex items-center justify-center text-center py-10 md:py-2 px-8 bg-transparent">
                <p className=" font-cinzel text-[#47D5A3] leading-snug text-3xl md:text-4xl lg:text-5xl max-w-5xl mx-auto drop-shadow-[0_0_4px_#47D5A3]  " >
                    “ A spell is not mere sound. <br className="hidden sm:block" />
                    It is will, shaped through language.”
                </p>
            </section>

            <Divider />

            {/* Spell Introduction */}
            <section className="w-full text-[#47D5A3] px-6 py-10 md:py-24">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    <div className="flex justify-center md:justify-left">
                        <img src="/images/goblet.svg" alt="Goblet illustration" className="w-2/3 md:w-[70%] lg:w-[60%] object-contain drop-shadow-[0_0_2px_#47D5A3] transition-all duration-300 ease-in-out hover:scale-105 hover:drop-shadow-[0_0_8px_#47D5A3]" />
                    </div>

                    <div className="text-center md:text-left flex flex-col items-center md:items-start space-y-6">
                        <h2 className="font-cinzel text-2xl md:text-3xl tracking-wide drop-shadow-[0_0_4px_#47D5A3]"> What is a spell? </h2>

                        <p className="font-rosarivo text-base leading-relaxed max-w-md">
                            A spell is a controlled magical act performed with an incantation and a wand movement to produce a specific supernatural effect.
                        </p>

                        <p className="font-rosarivo text-base leading-relaxed max-w-md">
                            The untrained think power lies in the incantation; the wise know it lives in intent, focus, and control. Every charm, curse, and counter-curse is a mirror: it reveals the steadiness of the mind that casts it.
                        </p>
                    </div>
                </div>
            </section>

            {/* Spell Cards */}
            <main className="px-4 md:px-8 py-10">
                <h1 className="font-cinzel text-center text-[#47D5A3] text-3xl md:text-5xl tracking-wide mb-8 drop-shadow-[0_0_4px_#47D5A3]"> Spells </h1>
                <SpellList initialCards={initialCards} initialMeta={meta} />

                {initialCards.length === 0 && (
                    <p className="text-center font-rosarivo text-[#47D5A3] opacity-80 mt-10"> Evanesco! All spell cards.
                    </p>
                )}
            </main>

        </>
    );
}