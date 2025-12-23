
import Image from "next/image";
import Divider from './components/Divider';
import CatalogueGrid from "./components/CatalogueGrid";
import PromoCard from "./components/PromoCard";


export default function Home() {

  return (
    <>
      {/* background hero image */}
      <section className="relative w-full min-h-screen overflow-hidden">

        <img src="/images/hero_snape.jpg" alt="Professor Snape in his potion study" className=" absolute inset-0 w-full h-full object-cover object-center [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]" />

        {/* text box */}
        <div className=" absolute w-full top-[60%] -translate-y-1/2 z-10 grid grid-cols-5 md:grid-cols-12 " >
          <div className=" col-start-2 col-span-3 md:col-start-7 md:col-span-3 drop-shadow-[0_0_6px_#47D5A3]  border border-[#47D5A3] p-5 text-[#47D5A3] font-rosarivo max-w-xs mx-auto leading-relaxed  "  >
            <p className="text-sm mb-10 tracking-wide">01.</p>
            <p className="text-[15px] leading-snug">  You’ve entered my dungeon.<br />Tread carefully. </p>
          </div>
        </div>

        <div className="absolute inset-0 bg-black/10" />
      </section>

      {/* Snape Quote */}
      <section className="w-full flex items-center justify-center text-center py-16 md:py-2 px-8 bg-transparent">
        <p className=" font-cinzel text-[#47D5A3] leading-snug text-3xl md:text-4xl lg:text-5xl max-w-5xl mx-auto drop-shadow-[0_0_4px_#47D5A3]  " >
          “ There will be no <br className="hidden sm:block" />
          foolish wand-waving or silly <br className="hidden md:block" />
          incantations in this class.”
        </p>
      </section>

      <Divider />

      {/* Snape Introduction */}
      <section className="w-full px-8 md:px-12 py-8 md:py-16">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">

          {/* Portrait */}
          <div className="md:col-span-6 flex justify-center md:justify-start self-center">
            <Image src="/images/snape_profile.png" alt="Professor Severus Snape portrait"
              width={600}
              height={800}
              priority
              className="h-auto w-full max-w-[420px] md:max-w-none drop-shadow-[0_0_3px_#47D5A3]"
            />
          </div>

          {/* Text and Signature */}
          <div className="md:col-span-6 text-center md:text-left self-center">
            <div className="text-[#47D5A3] font-rosarivo leading-relaxed text-sm md:text-base space-y-4">
              <p>I am Professor Severus Snape.</p>
              <p>
                Master of Potions, former Defence Against the Dark Arts instructor, and Head of Slytherin House.
              </p>
              <p>
                Some have called me the Half-Blood Prince, a name born not of vanity, but of necessity.
              </p>
              <p>
                My craft lies in precision, in the measured drop, the calculated word, the silence between spells.
              </p>
              <p>
                Within these pages you will find my private records: experiments in potion-making,
                explorations of the spoken art, and fragments of what others might call magic.
              </p>
              <p>
                To me, it is discipline and the relentless pursuit of mastery.
              </p>
            </div>

            <div className="mt-8 md:mt-10 flex justify-center md:justify-end">
              <Image src="/images/signature.png" alt="S. Snape signature"
                width={150}
                height={60}
                className="h-auto drop-shadow-[0_0_3px_#47D5A3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* potion Image Divider */}
      <section className="relative w-full border-y mt-2 border-[#47D5A3] overflow-hidden">
        <div className="relative w-full h-[220px] md:h-[360px] lg:h-[420px]">
          <Image src="/images/potion_divider.jpg" alt="Potion jars divider" fill priority sizes="100vw" className="object-cover object-center" />
        </div>
      </section>

      <CatalogueGrid />

      {/* Potions and Spells */}
      <section className="relative text-[#47D5A3]">

        <div className="max-w-3xl mx-auto px-6 pb-6 pt-14 md:pt-16 text-center">
          <p className="font-rosarivo leading-relaxed text-[17px] md:text-lg">
            Potions and spells — one brewed, one spoken. Both demand discipline few possess and patience even fewer endure.
            <br />
            A potion teaches precision. A spell, control. Together, they form the foundation of true magic — quiet, deliberate, and mercilessly exact.
          </p>
        </div>

        <div className="relative mt-8 md:mt-10">
          <img src="/images/bg.jpg" alt="Dungeon background" className="h-[620px] md:h-[520px] w-full object-cover" />
          <div className=" pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0D180F] to-transparent" />
          <div className=" pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D180F] to-transparent" />

          <div className="pointer-events-none md:pointer-events-auto absolute inset-0 px-6 md:px-10 flex flex-col gap-6 md:gap-8 md:grid md:grid-cols-12 md:items-start " >
            <div className="md:col-span-6">
              <PromoCard href="/potions" imageSrc="/images/potions_small.jpg" label="View more potions" className="pointer-events-auto" aspect="aspect-[16/10]" />
            </div>

            <div className="md:col-span-6 md:mt-14">
              <PromoCard href="/spells" imageSrc="/images/spell_small.jpg" label="View more spells" className="pointer-events-auto" aspect="aspect-[16/10]" />
            </div>

          </div>
        </div>

      </section>

    </>
  );
}
