type Charter = {
    id: string;
    name: string;
    location: string;
    species: string[];
    price: number;
    imageUrl: string;
};

export default function CharterCard({ charter }: { charter: Charter }) {
    return (
        <div className="rounded-lg shadow border overflow-hidden">
            {/*<img src={charter.imageUrl} alt={charter.name} className="w-full h-40 object-cover" />*/}
            <div className="p-4">
                <h3 className="text-lg font-semibold">{charter.name}</h3>
                <p className="text-sm text-gray-500">{charter.location}</p>
                <p className="text-sm text-gray-600">Species: {charter.species.join(', ')}</p>
                <p className="font-bold mt-2">${charter.price}</p>
            </div>
        </div>
    );
}
