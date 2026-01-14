import { ShoppingBag, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const { toggleCart, cartCount } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                <a href="#" className={`text-2xl font-serif font-bold tracking-tighter ${isScrolled ? 'text-charcoal' : 'text-charcoal'
                    }`}>
                    Demo Banquetería
                </a>

                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleCart}
                        className={`relative p-2 rounded-full transition-colors ${isScrolled ? 'text-charcoal hover:bg-gray-100' : 'text-charcoal hover:bg-black/5'
                            }`}
                    >
                        <ShoppingBag className="w-6 h-6" />
                        {cartCount > 0 && (
                            <span className="absolute top-0 right-0 w-4 h-4 bg-sage text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </nav>
    );
}
