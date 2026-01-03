export default function Hero() {
    return (
        <section className="text-center py-12 px-4 bg-blue-50">
            <h1 className="text-3xl font-bold mb-2">Book California&#39;s Best Fishing Charters</h1>
            <p className="text-gray-600 mb-6">San Diego, Monterey Bay, and Half Moon Bay</p>
            <input
                type="text"
                placeholder="Search location or species (coming soon)"
                className="px-4 py-2 w-full max-w-md rounded border"
                disabled
            />
        </section>
    );
}