'use client';

import { useState } from 'react';
import PotionCard from './PotionCard.jsx';

async function getPotions({ page = 1, size = 16 } = {}) {
    const params = new URLSearchParams({
        "page[number]": String(page),
        "page[size]": String(size),
        "fields[potions]": "name,effect,ingredients",
    });
    const res = await fetch(`https://api.potterdb.com/v1/potions?${params.toString()}`);
    if (!res.ok) { return { data: [], meta: null }; }
    return res.json();
}

const formatCardData = (item) => ({
    name: item.attributes?.name ?? "Unknown Potion",
    effect: item.attributes?.effect ?? null,
    ingredients: item.attributes?.ingredients ?? null,
    id: item.id,
});

export default function PotionList({ initialPotions, initialMeta }) {
    const [potions, setPotions] = useState(initialPotions);
    const [page, setPage] = useState(2); // The next page to fetch
    const [hasMore, setHasMore] = useState(initialMeta?.pagination?.next !== null);
    const [isLoading, setIsLoading] = useState(false);

    const loadMorePotions = async () => {
        setIsLoading(true);
        const { data, meta } = await getPotions({ page });

        if (data && data.length > 0) {
            const newPotions = data.map(formatCardData);
            setPotions(prevPotions => [...prevPotions, ...newPotions]);
            setPage(prevPage => prevPage + 1);
            setHasMore(meta?.pagination?.next !== null);
        } else {
            setHasMore(false);
        }
        setIsLoading(false);
    };

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
                {potions.map((p) => (
                    <PotionCard key={p.id} name={p.name} effect={p.effect} ingredients={p.ingredients} />))}
            </div>

            {hasMore && (
                <div className="text-center mt-12">
                    <button onClick={loadMorePotions} disabled={isLoading} className="font-cinzel text-[#47D5A3] tracking-wide text-lg border border-[#47D5A3] px-6 py-2 rounded-md transition-colors hover:bg-[#47D5A3] drop-shadow-[0_0_4px_#47D5A3] hover:text-black disabled:opacity-50 disabled:cursor-not-allowed" >
                        {isLoading ? 'Brewing...' : 'View More Potions'}
                    </button>
                </div>
            )}
        </>
    );
}