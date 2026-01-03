export default function CharterFilterBar() {
    return (
        <div className="flex flex-col md:flex-row gap-4">
            <select className="border px-3 py-2 rounded w-full md:w-auto">
                <option>All Locations</option>
                <option>San Diego</option>
                <option>Monterey Bay</option>
                <option>Half Moon Bay</option>
            </select>
            <input
                type="text"
                placeholder="Search by species"
                className="border px-3 py-2 rounded w-full md:w-auto"
            />
        </div>
    );
}
