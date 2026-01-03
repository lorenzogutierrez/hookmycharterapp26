'use client';

import { useState } from 'react';
import { DateRange, RangeKeyDict } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

interface DateRangeType {
    start: Date;
    end: Date;
}

interface SelectDatesModalProps {
    onClose: () => void;
    onSelect: (range: DateRangeType) => void;
}

export default function SelectDatesModal({ onClose, onSelect }: SelectDatesModalProps) {
    const [range, setRange] = useState([
        {
            startDate: new Date(),
            endDate: new Date(),
            key: 'selection'
        }
    ]);

    const handleSelect = (ranges: RangeKeyDict) => {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        setRange([ranges.selection]);
    };

    const handleConfirm = () => {
        const startDate = range[0].startDate;
        const endDate = range[0].endDate;

        if (startDate && endDate) {
            onSelect({
                start: startDate,
                end: endDate,
            });
        } else {
            // You could alert or prevent closing modal here if needed
            console.warn('Please select a valid date range');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white w-[90%] max-w-md p-6 shadow-lg min-h-[480px] absolute bottom-0 rounded-t-xl sm:rounded-xl sm:relative">
                <DateRange
                    editableDateInputs={true}
                    onChange={handleSelect}
                    moveRangeOnFirstSelection={false}
                    ranges={range}
                    months={1}
                    direction="horizontal"
                />
                <div className="flex justify-end space-x-2 mt-4">
                    <button
                        className="h-[60px] px-4 py-2 rounded text-black text-sm"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="h-[60px] px-4 py-2 rounded bg-blue-600 text-white text-sm"
                        onClick={handleConfirm}
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
}
