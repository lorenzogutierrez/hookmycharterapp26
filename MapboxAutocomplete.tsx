'use client';

import React, { useState, useEffect, useRef } from 'react';

const MAPBOX_TOKEN =
    'pk.eyJ1IjoiaG9va215Y2hhcnRlciIsImEiOiJjbWNqOGoyc3cwMWRmMm1vazUxeXRhcTJuIn0.PTJgTm7S0XmGXnnzyYANuA';

interface Feature {
    id: string;
    place_name: string;
    geometry: {
        coordinates: [number, number];
    };
}

interface MapboxAutocompleteProps {
    onSelect?: (feature: Feature) => void;
}

export default function MapboxAutocomplete({ onSelect }: MapboxAutocompleteProps) {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Feature[]>([]);
    const timeoutRef = useRef<number | null>(null);

    useEffect(() => {
        if (!query) {
            setSuggestions([]);
            return;
        }

        if (timeoutRef.current !== null) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = window.setTimeout(() => {
            fetch(
                `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
                    query
                )}.json?access_token=${MAPBOX_TOKEN}&autocomplete=true&country=us&types=address,place,postcode`
            )
                .then((res) => res.json())
                .then((data) => {
                    setSuggestions(data.features || []);
                })
                .catch(() => {
                    setSuggestions([]);
                });
        }, 300);

        return () => {
            if (timeoutRef.current !== null) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [query]);

    const handleSelect = (feature: Feature) => {
        setQuery(feature.place_name);
        setSuggestions([]);
        if (onSelect) onSelect(feature);
    };

    return (
        <div className="relative w-full">
            <input
                type="text"
                placeholder="Enter your location"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full px-4 py-2 text-base text-111111 border border-cecece placeholder-gray-600 focus:outline-none"
            />
            {suggestions.length > 0 && (
                <ul className="absolute z-50 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {suggestions.map((feature) => (
                        <li
                            key={feature.id}
                            onClick={() => handleSelect(feature)}
                            onMouseDown={(e) => e.preventDefault()}
                            className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer transition"
                        >
                            {feature.place_name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}