import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();

    const formattedPrice = new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0
    }).format(product.price);

    return (

        <div className="group relative mt-24 h-full">
            {/* Background Card */}
            <div className="bg-white rounded-[2rem] p-6 pt-40 shadow-lg border border-gray-100 h-full flex flex-col transition-all duration-300 group-hover:shadow-2xl group-hover:border-sage/20 relative">

                {/* Floating Image - Now positioned absolute relative to the card, but shifted up */}
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full shadow-2xl overflow-hidden group-hover:scale-105 transition-transform duration-500 border-4 border-white">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="text-center mt-2 mb-4 flex-grow">
                    <span className="text-xs font-bold tracking-widest text-sage uppercase mb-2 block">
                        {product.category}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-charcoal leading-tight mb-3">
                        {product.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                        {product.description}
                    </p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                    <span className="text-lg font-bold text-charcoal">
                        {formattedPrice}
                    </span>
                    <button
                        onClick={() => addToCart(product)}
                        className="w-10 h-10 rounded-full bg-charcoal text-white flex items-center justify-center hover:bg-sage transition-colors transform hover:rotate-90 shadow-lg"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );

}
