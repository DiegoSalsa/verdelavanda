import { Building2, Users, CalendarCheck } from 'lucide-react';

export default function CorporateEvents() {
    return (
        <section className="py-24 bg-sage/5 relative overflow-hidden">
            {/* Decorative Texture */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1">
                        <span className="text-sage font-bold tracking-widest uppercase text-sm mb-4 block">
                            Soluciones para Empresas
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6 leading-tight">
                            Catering Corporativo & Eventos
                        </h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Elevamos los estándares de tus reuniones de empresa. Desde desayunos corporativos hasta lanzamientos de marca, nos encargamos de que la experiencia gastronómica sea impecable.
                        </p>

                        <ul className="space-y-6 mb-10">
                            <li className="flex items-start gap-4">
                                <div className="p-3 bg-white rounded-xl shadow-sm text-sage">
                                    <Building2 className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-charcoal">Coffee Breaks & Desayunos</h4>
                                    <p className="text-sm text-gray-500 mt-1">Opciones variadas para iniciar el día con energía.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="p-3 bg-white rounded-xl shadow-sm text-sage">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-charcoal">Eventos Masivos</h4>
                                    <p className="text-sm text-gray-500 mt-1">Capacidad para atender grandes aglomeraciones con eficiencia.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="p-3 bg-white rounded-xl shadow-sm text-sage">
                                    <CalendarCheck className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-charcoal">Facturación Mensual</h4>
                                    <p className="text-sm text-gray-500 mt-1">Convenios especiales para empresas recurrentes.</p>
                                </div>
                            </li>
                        </ul>

                        <a
                            href="mailto:empresas@verdelavanda.cl"
                            className="inline-flex items-center gap-2 bg-charcoal text-white px-8 py-4 rounded-full font-medium hover:bg-sage transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-300"
                        >
                            Cotizar Evento Corporativo
                        </a>
                    </div>

                    <div className="order-1 lg:order-2 relative">
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
                            <img
                                src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1000&auto=format&fit=crop"
                                alt="Evento Corporativo"
                                className="w-full h-[600px] object-cover"
                            />
                            <div className="absolute inset-0 bg-black/10"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
