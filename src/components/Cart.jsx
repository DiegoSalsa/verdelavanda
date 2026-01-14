import { X, ShoppingBag, Send } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Cart() {
    const { isCartOpen, toggleCart, cartItems, removeFromCart, updateQty, cartTotal, cartCount } = useCart();
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        date: ''
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleWhatsAppOrder = () => {
        // 1. Validate (Basic)
        if (!formData.name || !formData.date) {
            alert("Por favor completa tu nombre y la fecha del evento."); // Better UI later
            return;
        }

        // 2. Format Items
        const itemsList = cartItems.map(item => {
            const price = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(item.price * item.qty);
            return `• ${item.qty} x ${item.title} - ${price}`;
        }).join('%0A');

        const total = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(cartTotal);

        // 3. Construct Message
        const message = `Hola Demo Banquetería, quiero hacer un pedido:%0A%0A${itemsList}%0A%0ATotal: ${total}%0A%0ANombre: ${formData.name}%0ADirección: ${formData.address}%0AFecha: ${formData.date}`;

        // 4. Open WhatsApp
        // Replace 569XXXXXXXX with real number
        const phoneNumber = "569XXXXXXXX";
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    };

    if (!isCartOpen) return (
        <button
            onClick={toggleCart}
            className="fixed bottom-6 right-6 z-50 bg-charcoal text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-sage text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                    {cartCount}
                </span>
            )}
        </button>
    );

    return (
        <>
            <div
                className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
                onClick={toggleCart}
            />

            <div className="fixed inset-y-0 right-0 z-50 w-full md:w-[450px] bg-white shadow-2xl flex flex-col animate-slide-in-right">
                {/* Header */}
                <div className="p-6 border-b flex items-center justify-between bg-lavender/30">
                    <h2 className="text-2xl font-serif font-bold text-charcoal">Tu Pedido</h2>
                    <button onClick={toggleCart} className="p-2 hover:bg-black/5 rounded-full">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-grow overflow-y-auto p-6">
                    {cartItems.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                            <ShoppingBag className="w-16 h-16 opacity-50" />
                            <p>Tu carrito está vacío</p>
                            <button
                                onClick={toggleCart}
                                className="text-sage font-semibold hover:underline"
                            >
                                Volver al menú
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex gap-4">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-20 h-20 object-cover rounded-lg"
                                    />
                                    <div className="flex-grow">
                                        <h4 className="font-semibold text-charcoal">{item.title}</h4>
                                        <p className="text-sage font-medium">
                                            {new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(item.price)}
                                        </p>
                                        <div className="flex items-center gap-3 mt-2">
                                            <button
                                                onClick={() => updateQty(item.id, -1)}
                                                className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                                                disabled={item.qty <= 1}
                                            >
                                                -
                                            </button>
                                            <span className="text-sm w-4 text-center">{item.qty}</span>
                                            <button
                                                onClick={() => updateQty(item.id, 1)}
                                                className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                                            >
                                                +
                                            </button>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="ml-auto text-xs text-red-400 hover:text-red-600 underline"
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer / Checkout */}
                {cartItems.length > 0 && (
                    <div className="p-6 border-t bg-gray-50">
                        <div className="space-y-4 mb-6">
                            <input
                                type="text"
                                name="name"
                                placeholder="Tu Nombre"
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sage focus:outline-none"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                            <input
                                type="text"
                                name="address"
                                placeholder="Dirección de Despacho (Opcional)"
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sage focus:outline-none"
                                value={formData.address}
                                onChange={handleInputChange}
                            />
                            <input
                                type="datetime-local"
                                name="date"
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sage focus:outline-none"
                                value={formData.date}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="flex items-center justify-between mb-4">
                            <span className="text-lg font-medium text-gray-600">Total</span>
                            <span className="text-2xl font-bold text-sage">
                                {new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(cartTotal)}
                            </span>
                        </div>

                        <button
                            onClick={handleWhatsAppOrder}
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                        >
                            <Send className="w-5 h-5" />
                            Pedir por WhatsApp
                        </button>
                        <p className="text-xs text-center text-gray-400 mt-3">
                            Al hacer clic serás redirigido a WhatsApp para finalizar tu pedido.
                        </p>
                    </div>
                )}
            </div>
        </>
    );
}
