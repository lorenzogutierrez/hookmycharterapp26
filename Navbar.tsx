// Navbar.tsx
export default function Navbar() {
    return (
        <nav className="flex justify-between items-center px-4 py-4 border-b">
            <div className="font-bold text-xl">🎣 HookMyCharter</div>
            <a href="/signup" className="text-blue-600 font-medium">
                Become a Guide
            </a>
        </nav>
    );
}