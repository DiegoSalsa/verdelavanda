import { Leaf, Award, Smartphone, ArrowRight } from 'lucide-react';

export default function ValueProposition() {
    const features = [
        {
            icon: <Leaf className="w-6 h-6 text-emerald-600" />,
            title: "Fresco & Local",
            description: "Priorizamos insumos de la zona, apoyando a productores locales y asegurando sabor real.",
            bg: "bg-emerald-50",
            offset: "md:translate-y-8"
        },
        {
            icon: <Award className="w-6 h-6 text-purple-600" />,
            title: "Diseño que Enamora",
            description: "Cada caja es un regalo. Cuidamos cada detalle estético para que tu mesa luzca increíble.",
            bg: "bg-purple-50",
            offset: "md:-translate-y-8"
        },
        {
            icon: <Smartphone className="w-6 h-6 text-blue-600" />,
            title: "100% Digital",
            description: "Olvídate de las llamadas. Cotiza, agenda y paga desde tu celular en minutos.",
            bg: "bg-blue-50",
            offset: "md:translate-y-4"
        }
    ];

    return (
        <section className="py-32 bg-white relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-20">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">
                            Más que comida, <br />
                            <span className="italic text-gray-400">una experiencia.</span>
                        </h2>
                    </div>
                    <button className="hidden md:flex items-center gap-2 text-sage font-medium hover:gap-4 transition-all">
                        Conoce nuestra historia <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`p-8 rounded-[2rem] hover:bg-gray-50 transition-colors duration-300 ${feature.offset}`}
                        >
                            <div className={`w-12 h-12 ${feature.bg} rounded-2xl flex items-center justify-center mb-6`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-serif text-charcoal mb-4">
                                {feature.title}
                            </h3>
                            <p className="text-gray-500 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
