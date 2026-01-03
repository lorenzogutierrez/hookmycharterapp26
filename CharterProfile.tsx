type Charter = {
    id: string;
    name: string;
    imageUrl: string;
    captain: string;
    bio: string;
    location: string;
    tripTypes: string[];
    price: number;
    species: string[];
};

export default function CharterProfile({ charter }: { charter: Charter }) {
    return (
        <div className="max-w-3xl mx-auto space-y-6">
            {/*<img src={charter.imageUrl} alt={charter.name} className="w-full h-60 object-cover rounded-lg" />*/}

            <div>
                <h1 className="text-3xl font-bold">{charter.name}</h1>
                <p className="text-gray-600">📍 {charter.location}</p>
            </div>

            <div>
                <h2 className="font-semibold text-lg">Captain: {charter.captain}</h2>
                <p className="text-gray-700">{charter.bio}</p>
            </div>

            <div>
                <h3 className="font-semibold">Trip Types:</h3>
                <ul className="list-disc list-inside">
                    {charter.tripTypes.map((trip) => (
                        <li key={trip}>{trip}</li>
                    ))}
                </ul>
            </div>

            <div>
                <h3 className="font-semibold">Species Targeted:</h3>
                <p>{charter.species.join(', ')}</p>
            </div>

            <div>
                <p className="text-xl font-bold">From ${charter.price}</p>
                <a
                    href={`/book/${charter.id}`}
                    className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded"
                >
                    Book Now
                </a>
            </div>
        </div>
    );
}