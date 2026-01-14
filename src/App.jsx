import Hero from './components/Hero';
import ValueProposition from './components/ValueProposition';
import MenuCatalog from './components/MenuCatalog';
import Cart from './components/Cart';
import Navbar from './components/Navbar';
import CorporateEvents from './components/CorporateEvents';
import { CartProvider } from './context/CartContext';
import { Instagram, Mail, Phone } from 'lucide-react';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen font-sans bg-gray-50 selection:bg-sage selection:text-white">
        <Navbar />
        <Hero />
        <ValueProposition />
        <MenuCatalog />
        <CorporateEvents />

        {/* Footer */}
        <footer className="bg-charcoal text-white pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 lg:col-span-2">
                <h2 className="text-4xl font-serif mb-6 text-lavender">Demo Banquetería</h2>
                <p className="text-gray-400 max-w-sm leading-relaxed">
                  Creando momentos inolvidables a través de sabores únicos y presentaciones excepcionales en Concepción.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-6 text-sage">Contacto</h3>
                <ul className="space-y-4 text-gray-400">
                  <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
                    <Mail className="w-5 h-5" />
                    hola@demobanqueteria.cl
                  </li>
                  <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
                    <Phone className="w-5 h-5" />
                    +56 9 1234 5678
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-6 text-sage">Síguenos</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sage hover:text-white transition-all transform hover:scale-110">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
              <p>© {new Date().getFullYear()} Demo Banquetería. Todos los derechos reservados.</p>
            </div>
          </div>
        </footer>

        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;
