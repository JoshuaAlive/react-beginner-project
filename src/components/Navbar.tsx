
function Navbar() {
    return (
        <nav className="bg-blue-600 text-white px-8 py-4">
            <div className="max-w-6xl mx-auto flex justify-between">
                <h1 className="text-xl font-bold">
                    Beginner Landing Page
                </h1>

                <ul className="flex gap-6">
                    <li>Home</li>
                    <li>About</li>
                    <li>Services</li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;