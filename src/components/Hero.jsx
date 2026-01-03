import { ChevronDown, Sparkles } from 'lucide-react';

export default function Hero() {
    const scrollToMenu = () => {
        const menuSection = document.getElementById('menu');
        if (menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="relative min-h-screen flex items-center overflow-hidden bg-cream pt-20">
            {/* Organic Background Blobs */}
            <div className="absolute top-0 right-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-0 right-[-10%] w-[800px] h-[800px] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
                <div className="absolute top-0 right-[-10%] w-[800px] h-[800px] bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
                <div className="absolute -bottom-32 -left-32 w-[600px] h-[600px] bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />
            </div>

            <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <div className="text-left animate-fade-in-up">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-sage/20 text-sage font-medium text-sm mb-6 animate-float">
                        <Sparkles className="w-4 h-4" />
                        <span>Catering Premium en Concepción</span>
                    </div>

                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif text-charcoal mb-6 leading-[1.1]">
                        El detalle <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage to-emerald-600 italic">
                            perfecto
                        </span> <br />
                        para celebrar
                    </h1>

                    <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                        Dejamos de lado lo convencional. Creamos experiencias gastronómicas que entran por la vista y enamoran al paladar.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={scrollToMenu}
                            className="bg-charcoal text-white px-8 py-4 rounded-full text-lg font-medium transition-all hover:bg-sage hover:shadow-lg hover:-translate-y-1 flex items-center gap-2 group"
                        >
                            Ver Menú
                            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                        </button>
                        <button className="px-8 py-4 rounded-full text-lg font-medium text-charcoal border border-charcoal/20 hover:bg-white hover:border-transparent hover:shadow-lg transition-all">
                            Cómo funciona
                        </button>
                    </div>
                </div>

                {/* Hero Image / Composition */}
                <div className="relative animate-fade-in-up animation-delay-2000">
                    <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
                        <img
                            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
                            alt="Mesa de cóctel elegante"
                            className="w-full h-[600px] object-cover"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>

                    {/* Floating Elements */}
                    <div className="absolute -bottom-10 -left-10 z-20 bg-white p-4 rounded-2xl shadow-xl animate-float-delayed">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">🥑</div>
                            <div>
                                <p className="font-bold text-charcoal">Ingredientes</p>
                                <p className="text-xs text-gray-500">Frescos y Locales</p>
                            </div>
                        </div>
                    </div>

                    <div className="absolute top-10 -right-5 z-20 bg-white p-4 rounded-2xl shadow-xl animate-float">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-xl">⭐</div>
                            <div>
                                <p className="font-bold text-charcoal">4.9/5</p>
                                <p className="text-xs text-gray-500">Valoración</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
