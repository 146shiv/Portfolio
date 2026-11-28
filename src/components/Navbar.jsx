import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    if (location.pathname === '/') return null;

    return (
        <nav className="fixed z-50 w-full border-b border-line bg-paper/95 backdrop-blur-sm">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link to="/" className="text-lg font-bold text-ink">
                    Shivendra Yadav
                </Link>
                <Link to="/" className="text-sm font-bold text-accent underline decoration-accent underline-offset-4 transition-colors hover:text-ink">
                    Back to Home
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
