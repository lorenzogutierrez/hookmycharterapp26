'use client';

import { X } from 'lucide-react';
import React, { useState } from 'react';
import "../app/globals.css";

interface Props {
    onClose: () => void;
    onSelect: (size: number) => void;
}

const SelectPartySizeModal: React.FC<Props> = ({ onClose, onSelect }) => {
    const [partySize, setPartySize] = useState<number>(1);

    const handleIncrement = () => {
        if (partySize < 20 ) setPartySize((prev: number) => prev + 1);
    };

    const handleDecrement = () => {
        if (partySize > 1 ) setPartySize((prev: number) => prev - 1);
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white w-[90%] max-w-md p-6 shadow-lg min-h-[480px] absolute bottom-0 rounded-t-xl sm:rounded-xl sm:relative">
                <div className="flex justify-between items-center mb-4">
                    <button
                        className="absolute top-4 right-4 text-gray-500 hover:text-black"
                        onClick={onClose}
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <h2 className="text-lg font-semibold mb-4 text-black">Select Party Size</h2>
                </div>
                <div className="flex items-center justify-center gap-4 mt-8">
                    <button
                        onClick={handleDecrement}
                        className="w-10 h-11 text-xs rounded-lg bg-white text-blue-600 border border-blue-600"
                    >
                        −
                    </button>
                    <div className="h-11 flex-1 flex justify-center items-center text-sm text-111111 border border-cecece">
                        {partySize} {partySize === 1 ? 'person' : 'persons'}
                    </div>
                    <button
                        onClick={handleIncrement}
                        className="w-10 h-11 text-xs rounded-lg bg-white text-blue-600 border border-blue-600"
                    >
                        +
                    </button>
                </div>

                <div className="flex justify-end space-x-2 mt-4 absolute bottom-6 right-6">
                    <button
                        className="h-[60px] px-4 py-2 rounded text-black text-sm"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="h-[60px] px-4 py-2 rounded bg-blue-600 text-white text-sm"
                        onClick={() => {
                            onSelect(partySize);
                            onClose();
                        }}
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SelectPartySizeModal;
