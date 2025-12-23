'use client';

import { useState } from 'react';
import SpellCard from './SpellCard';


async function getSpells({ page = 1, size = 24 } = {}) {
    const params = new URLSearchParams({
        "page[number]": String(page),
        "page[size]": String(size),
        "fields[spells]": "name,category,effect",
    });
    const res = await fetch(`https://api.potterdb.com/v1/spells?${params.toString()}`);
    if (!res.ok) { return { data: [], meta: null }; }
    return res.json();
}

const formatCardData = (item) => ({
    name: item.attributes?.name ?? "Unknown",
    category: item.attributes?.category ?? item.attributes?.type ?? null,
    effect: item.attributes?.effect ?? null,
    id: item.id,
});

export default function SpellList({ initialCards, initialMeta }) {
    const [cards, setCards] = useState(initialCards);
    const [page, setPage] = useState(2);
    const [hasMore, setHasMore] = useState(initialMeta?.pagination?.next !== null);
    const [isLoading, setIsLoading] = useState(false);

    const loadMoreSpells = async () => {
        setIsLoading(true);
        const { data, meta } = await getSpells({ page });

        if (data && data.length > 0) {
            const newCards = data.map(formatCardData);
            setCards(prevCards => [...prevCards, ...newCards]);
            setPage(prevPage => prevPage + 1);
            setHasMore(meta?.pagination?.next !== null);
        } else {
            setHasMore(false);
        }
        setIsLoading(false);
    };

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
                {cards.map((c) => (
                    <SpellCard key={c.id} name={c.name} category={c.category} effect={c.effect} />
                ))}
            </div>

            {hasMore && (
                <div className="text-center mt-12">
                    <button onClick={loadMoreSpells} disabled={isLoading} className="font-cinzel text-[#47D5A3] tracking-wide text-lg border border-[#47D5A3] px-6 py-2 rounded-md transition-colors drop-shadow-[0_0_4px_#47D5A3] hover:bg-[#47D5A3] hover:text-black disabled:opacity-50 disabled:cursor-not-allowed" >
                        {isLoading ? 'Conjuring...' : 'View More Spells'}
                    </button>
                </div>
            )}
        </>
    );
}