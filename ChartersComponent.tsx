'use client';

import { useSearchParams } from 'next/navigation';
import {useEffect, useState} from 'react';
import Image from "next/image";
import BottomBar from "@/components/BottomBar";
import { FaMapMarked, FaRegCalendarAlt, FaSlidersH } from 'react-icons/fa';
import "../app/globals.css";
import {getAuth, User} from "firebase/auth";
import {app} from "@/lib/firebase";

const charters = [
    {
        id: 1,
        name: "Fin Chaser",
        rating: 6.5,
        stars: 5,
        duration: "6 Hour Trip",
        price: 600,
        image: "/images/charter-01.webp",
    },
    {
        id: 2,
        name: "Real Scramer",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 750,
        image: "/images/charter-02.webp",
    },
    {
        id: 3,
        name: "Pacific Breeza",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 500,
        image: "/images/charter-03.webp",
    },
    {
        id: 4,
        name: "Pacific Test",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 600,
        image: "/images/charter-04.webp",
    },
    {
        id: 5,
        name: "Fin Chaser II",
        rating: 6.5,
        stars: 5,
        duration: "6 Hour Trip",
        price: 600,
        image: "/images/charter-01.webp",
    },
    {
        id: 6,
        name: "Real Scramer Plus",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 750,
        image: "/images/charter-02.webp",
    },
    {
        id: 7,
        name: "Pacific Breeza Max",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 500,
        image: "/images/charter-03.webp",
    },
    {
        id: 8,
        name: "Pacific Test Pro",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 600,
        image: "/images/charter-04.webp",
    },
    {
        id: 9,
        name: "Fin Chaser X",
        rating: 6.5,
        stars: 5,
        duration: "6 Hour Trip",
        price: 600,
        image: "/images/charter-01.webp",
    },
    {
        id: 10,
        name: "Real Scramer X",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 750,
        image: "/images/charter-02.webp",
    },
    {
        id: 11,
        name: "Pacific Breeza X",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 500,
        image: "/images/charter-03.webp",
    },
    {
        id: 12,
        name: "Pacific Test X",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 600,
        image: "/images/charter-04.webp",
    },
    {
        id: 13,
        name: "Fin Chaser XL",
        rating: 6.5,
        stars: 5,
        duration: "6 Hour Trip",
        price: 600,
        image: "/images/charter-01.webp",
    },
    {
        id: 14,
        name: "Real Scramer XL",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 750,
        image: "/images/charter-02.webp",
    },
    {
        id: 15,
        name: "Pacific Breeza XL",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 500,
        image: "/images/charter-03.webp",
    },
    {
        id: 16,
        name: "Pacific Test XL",
        rating: 8.5,
        stars: 5,
        duration: "4 Hour Trip",
        price: 600,
        image: "/images/charter-04.webp",
    },
];

const ChartersComponent = () => {
    const params = useSearchParams();
    const [user, setUser] = useState<User | null>(null);
    const location = params.get('location');
    const lat = params.get('lat');
    const lng = params.get('lng');
    const start = params.get('start');
    const end = params.get('end');
    const date = params.get('date');
    const partySize = params.get('partySize');

    useEffect(() => {
        const auth = getAuth(app);
        auth.onAuthStateChanged(user => {
            if (user) {
                setUser(user);
            }
        });
        console.log({
            location,
            lat,
            lng,
            start,
            end,
            date,
            partySize,
        });
    }, [location, lat, lng, start, end, partySize]);

    return (
        <div className="min-h-screen bg-cover bg-center bg-container relative">
            <div
                className={`w-full flex flex-col px-4 pt-6 absolute z-10 h-full ${
                    user ? 'pb-[80px]' : ''
                }`}
            >
                {/* Heading */}
                <div className="text-white mb-2 flex flex-col items-center">
                    <div className="text-2xl font-semibold text-center">{location}</div>
                    <div className="text-sm mt-1">35 Charters Found</div>
                </div>

                {/* Filters – moved up, reduced spacing (client request #2) */}
                <div className="w-full flex gap-2 justify-start mb-4 mt-2">
                    <button className="flex flex-1 items-center gap-2 bg-white text-black px-3 py-2 rounded-lg text-sm justify-between min-w-0">
                        <FaMapMarked className="flex-shrink-0" />
                        <span className="truncate whitespace-nowrap">{location}</span>
                    </button>

                    <button className="flex flex-1 items-center gap-2 bg-white text-black px-3 py-2 rounded-lg text-sm justify-between min-w-0">
                        <FaRegCalendarAlt className="flex-shrink-0" />
                        <span className="whitespace-nowrap">{date}</span>
                    </button>

                    <button className="flex flex-1 items-center gap-2 bg-white text-black px-3 py-2 rounded-lg text-sm justify-between min-w-0">
                        <FaSlidersH className="flex-shrink-0" />
                        <span className="whitespace-nowrap">Filters</span>
                    </button>
                </div>

                {/* Charter list – edge-to-edge, spacing between cards (client requests #3 & #4) */}
                <div className="flex-1 overflow-y-auto pb-2 space-y-4"> {/* Increased space between cards from 3 to 4 (12px to 16px) */}
                    {charters.map((charter, index) => (
                        <div
                            key={index}
                            className="bg-white text-black rounded-xl flex p-4 shadow-md cursor-pointer" // padding increased from p-3 to p-4 (16px)
                            onClick={() => alert(`Navigate to details for ${charter.name}`)}
                        >
                            {/* Image with standard 4:3 ratio (client request #7) */}
                            <div className="w-[120px] h-[90px] relative flex-shrink-0">
                                <Image
                                    src={charter.image}
                                    alt={charter.name}
                                    fill
                                    className="object-cover rounded-md"
                                />
                            </div>

                            {/* Info Section */}
                            <div className="flex flex-col justify-between ml-4 flex-grow">
                                <div>
                                    <div className="font-bold capitalize text-sm mb-1">{charter.name}</div>
                                    <div className="text-yellow-500 text-sm leading-none">{"★".repeat(charter.stars)}</div>
                                    <div className="text-xs text-gray-600 italic">{charter.rating} Arator</div>
                                    <div className="text-xs text-gray-600 italic">{charter.duration}</div>
                                    <div className="text-sm font-semibold mt-1">From ${charter.price}</div>
                                </div>
                            </div>

                            {/* CTA aligned right (client request #4) */}
                            <div className="ml-auto flex items-end">
                                <button
                                    className="h-[44px] min-w-[44px] px-4 text-xs font-semibold border border-[#007bff] text-[#007bff] bg-white rounded-md flex items-center justify-center"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        alert(`Book ${charter.name}`);
                                    }}
                                    aria-label={`Book ${charter.name}`}
                                >
                                    Book Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <BottomBar />
        </div>
    );
};

export default ChartersComponent;
