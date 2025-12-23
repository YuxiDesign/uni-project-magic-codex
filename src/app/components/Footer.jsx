export default function Footer() {
    return (

        <footer className="bg-[#0D180F] text-[#47D5A3] mt-10">
            <div className="max-w-6xl mx-auto py-12 text-center">
                <div className="flex flex-col items-center px-4">
                    <img src="/images/slytherin_logo.svg" alt="Slytherin crest" className="w-32 md:w-50 h-auto select-none drop-shadow-[0_0_3px_#47D5A3]" />
                    <p className="font-rosarivo mt-6 md:mt-8 max-w-3xl leading-relaxed">
                        All rights reserved. <br />
                        Unauthorised replication of enchantments strictly forbidden.
                    </p>
                </div>
            </div>

            <div className="border-t border-[#47D5A3]">
                <div className="grid grid-cols-1 md:grid-cols-12 max-w-6xl mx-auto">

                    <div className="col-span-12 md:col-span-3 py-4 md:py-6 text-center">
                        <span className="font-cinzel text-md tracking-wide drop-shadow-[0_0_3px_#47D5A3]">Magic Codex</span>
                    </div>

                    <div className="col-span-12 md:col-span-6 py-4 md:py-6 border-y md:border-y-0 md:border-x border-[#47D5A3] text-center">
                        <span className="font-rosarivo text-sm "> Half-Blood Prince © Archives of the Dungeon </span>
                    </div>

                    <div className="col-span-12 md:col-span-3 py-4 md:py-6 text-center">
                        <span className="font-rosarivo text-sm ">Restored By Yuxi Miao</span>
                    </div>

                </div>
            </div>
        </footer>
    );
}