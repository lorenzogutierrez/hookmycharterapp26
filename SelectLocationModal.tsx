'use client';

import React from 'react';
import { X } from 'lucide-react';
import MapboxAutocomplete from './MapboxAutocomplete';

interface Feature {
    id: string;
    place_name: string;
    geometry: {
        coordinates: [number, number];
    };
}

interface Props {
    onClose: () => void;
    onSelect: (location: Feature) => void;
}

const SelectLocationModal: React.FC<Props> = ({ onClose, onSelect }) => {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white w-[90%] max-w-md p-6 shadow-lg min-h-[480px] absolute bottom-0 rounded-t-xl sm:rounded-xl sm:relative">
                <button
                    className="absolute top-4 right-4 text-gray-500 hover:text-black"
                    onClick={onClose}
                >
                    <X className="w-6 h-6" />
                </button>
                <h2 className="text-lg font-semibold mb-4 text-black">Select Location</h2>
                <MapboxAutocomplete
                    onSelect={(place) => {
                        onSelect(place);
                        onClose();
                    }}
                />
            </div>
        </div>
    );
};

export default SelectLocationModal;
