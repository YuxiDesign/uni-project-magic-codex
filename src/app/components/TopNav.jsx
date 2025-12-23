'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function TopNav() {
    const pathname = usePathname();

    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handle = () => setScrolled(window.scrollY >= window.innerHeight);
        handle();
        window.addEventListener('scroll', handle, { passive: true });
        window.addEventListener('resize', handle);
        return () => {
            window.removeEventListener('scroll', handle);
            window.removeEventListener('resize', handle);
        };
    }, []);

    const linkBase =
        'font-rosarivo text-[#47D5A3] hover:drop-shadow-[0_0_6px_#47D5A3] transition-colors duration-200';

    return (
        <div className="fixed top-0 left-0 right-0 z-50">
            {/* Top title bar */}
            <header className="bg-[#0D180F] border-b border-[#47D5A3] w-full text-center py-3">
                <h1 className="font-cinzel text-[#47D5A3] drop-shadow-[0_0_6px_#47D5A3] text-2xl md:text-3xl tracking-wide">
                    Magic Codex
                </h1>
            </header>

            {/* Navigation bar */}
            <nav
                className={
                    `grid grid-cols-3 md:grid-cols-12 border-b border-[#47D5A3] md:divide-x md:divide-[#47D5A3] ${scrolled ? 'bg-[#0D180F]' : 'bg-transparent'} transition-colors duration-300`} >
                {/* Prologue (Home) */}
                <div className="col-span-1 md:col-span-8 border-r border-[#47D5A3] -ml-px first:ml-0 md:ml-0 md:border-r-1 flex items-center justify-center md:justify-start py-2 md:py-3 px-2 md:pl-8">
                    <Link href="/" className={`${linkBase} ${pathname === '/' ? 'drop-shadow-[0_0_6px_#47D5A3]' : ''}`}  >
                        Prologue
                    </Link>
                    <p className="hidden md:block text-sm text-[#47D5A3] ml-4 md:justify-end">
                        Fame is nothing. Mastery is everything.
                    </p>
                </div>

                {/* Potion */}
                <div className="col-span-1 md:col-span-2 border-r border-[#47D5A3] -ml-px first:ml-0 md:ml-0 md:border-r-1 flex items-center justify-center py-2 md:py-3">
                    <Link href="/potions" className={`${linkBase} ${pathname === '/potions' ? 'drop-shadow-[0_0_6px_#47D5A3]' : ''}`} > Potion </Link>
                </div>

                {/* Spell */}
                <div className="col-span-1 md:col-span-2 -ml-px first:ml-0 md:ml-0 flex items-center justify-center py-2 md:py-3">
                    <Link href="/spells" className={`${linkBase} ${pathname === '/spells' ? 'drop-shadow-[0_0_6px_#47D5A3]' : ''}`} >
                        Spell
                    </Link>
                </div>
            </nav>
        </div>
    );
}
