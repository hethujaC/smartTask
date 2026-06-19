import { useState } from "react";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = ["Home", "Features", "Pricing", "Contact"];

    return (
        <header className="sticky top-0 z-50 w-full bg-gray-500 shadow-md">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">

                    {/* Logo */}
                    <h1 className="text-xl font-bold text-white">
                        Smart Task
                    </h1>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center flex-1">
                        <div className="flex-1 flex justify-center">
                            <nav className="flex gap-8">
                                {navLinks.map((link) => (
                                    <a
                                        key={link}
                                        href="#"
                                        className="text-white hover:text-gray-900 transition-colors"
                                    >
                                        {link}
                                    </a>
                                ))}

                            </nav>
                        </div>
                        <button className="bg-gray-700 text-white px-5 py-2 rounded-lg hover:bg-gray-700 transition">
                            Sign Up
                        </button>
                    </div>


                    {/* Mobile & Tablet Hamburger */}
                    <button
                        className="lg:hidden p-2"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle Menu"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-7 w-7"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {isOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 py-4" : "max-h-0"
                        }`}
                >
                    <nav className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href="#"
                                className="px-2 py-2 rounded-md hover:bg-gray-100"
                            >
                                {link}
                            </a>
                        ))}

                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                            Sign Up
                        </button>
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Navbar;