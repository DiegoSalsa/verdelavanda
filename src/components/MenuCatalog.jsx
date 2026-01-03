import { useState } from 'react';
import ProductCard from './ProductCard';

const SAMPLE_PRODUCTS = [
    {
        id: 1,
        title: "Caja Salada Premium",
        description: "12 Tapaditos surtidos (Ave Pimentón, Queso Crema Ciboulette), 6 Mini Quiche, 6 Brochetas Caprese.",
        price: 35000,
        category: "Saladas",
        image: "https://images.unsplash.com/photo-1625937751876-4515cd8e78bd?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Caja Dulce Tentación",
        description: "10 Mini Brownies, 10 Alfajores de Maicena, 10 Cachitos con Manjar.",
        price: 32000,
        category: "Dulces",
        image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Tabla Mixta Celebration",
        description: "Quesos variados, frutos secos, charcutería fina, galletas crackers y frutas de estación.",
        price: 45000,
        category: "Mixtas",
        image: "https://images.unsplash.com/photo-1631857455684-a54a2f03665f?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Desayuno Sorpresa",
        description: "Jugo natural, sándwich gourmet, yogurt con granola, fruta picada y pastelito del día.",
        price: 28000,
        category: "Mixtas",
        image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "Caja Tapaditos XL",
        description: "24 Tapaditos en pan de miga: Pollo Pimentón, Huevo Ciboulette, Jamón Queso, Palmito.",
        price: 26000,
        category: "Saladas",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "Candy Bar Box",
        description: "Surtido de dulces chilenos y mini postres en vasito (Suspiro, Mousse).",
        price: 38000,
        category: "Dulces",
        image: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=800&auto=format&fit=crop"
    }
];

const CATEGORIES = ["Todas", "Saladas", "Dulces", "Mixtas"];

export default function MenuCatalog() {
    const [activeCategory, setActiveCategory] = useState("Todas");

    const filteredProducts = activeCategory === "Todas"
        ? SAMPLE_PRODUCTS
        : SAMPLE_PRODUCTS.filter(p => p.category === activeCategory);

    return (
        <section id="menu" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-sage font-medium tracking-widest uppercase text-sm mb-2 block">
                        Nuestro Catálogo
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">
                        Sabores que Enamoran
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
                        Explora nuestra selección gourmet diseñada para hacer brillar tus eventos.
                    </p>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-3 mt-10">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat
                                    ? 'bg-charcoal text-white shadow-lg transform scale-105'
                                    : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-charcoal border border-gray-100'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
