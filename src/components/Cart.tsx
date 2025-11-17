import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    // Format cart items for WhatsApp message
    const itemsText = cart
      .map(
        (item) =>
          `• ${item.name} (${item.quantity}x) - $${(item.price * item.quantity).toFixed(2)}`
      )
      .join('\n');

    const message = `Hello! I would like to place an order:\n\n${itemsText}\n\nTotal: $${cartTotal.toFixed(2)}`;

    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    
    // WhatsApp business number (replace with your actual number)
    const whatsappNumber = '1234567890'; // Replace with your WhatsApp business number
    
    // Open WhatsApp with the message
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      '_blank'
    );

    // Clear cart after placing order
    clearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />

      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full md:w-[400px] lg:w-[420px] max-w-md md:max-w-none bg-[#E7E5D9] dark:bg-[#5E5946] z-50 shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#C3C1AB] dark:border-[#AE887B]">
          <h2 className="text-xl font-bold text-[#5E5946] dark:text-[#F0DED0]">
            Shopping Cart
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F0DED0] dark:hover:bg-[#5E5946]/80 rounded-full transition-colors"
          >
            <X size={24} className="text-[#5E5946] dark:text-[#F0DED0]" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-lg text-[#5E5946] dark:text-[#F0DED0] mb-4">
                Your cart is empty
              </p>
              <button
                onClick={() => {
                  onClose();
                  navigate('/');
                }}
                className="px-6 py-3 bg-[#AE887B] text-white rounded-lg hover:bg-[#9a756b] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 border border-[#C3C1AB] dark:border-[#AE887B] rounded-lg bg-[#F0DED0] dark:bg-[#5E5946]/50"
                >
                  {/* Product Image */}
                  <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-[#E7E5D9] dark:bg-[#5E5946]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#C3C1AB] dark:text-[#D9BFB1]">
                        No Image
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#5E5946] dark:text-[#F0DED0] mb-1 truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#AE887B] dark:text-[#D9BFB1] mb-2">
                      ${item.price.toFixed(2)} each
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 border border-[#C3C1AB] dark:border-[#AE887B] rounded-lg bg-[#E7E5D9] dark:bg-[#5E5946]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-[#F0DED0] dark:hover:bg-[#5E5946]/80 transition-colors"
                        >
                          <Minus size={16} className="text-[#5E5946] dark:text-[#F0DED0]" />
                        </button>
                        <span className="px-3 py-1 text-sm font-medium text-[#5E5946] dark:text-[#F0DED0]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-[#F0DED0] dark:hover:bg-[#5E5946]/80 transition-colors"
                        >
                          <Plus size={16} className="text-[#5E5946] dark:text-[#F0DED0]" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1 hover:bg-[#F0DED0] dark:hover:bg-[#5E5946]/80 rounded transition-colors"
                      >
                        <Trash2 size={16} className="text-[#AE887B] dark:text-[#D9BFB1]" />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-[#5E5946] dark:text-[#F0DED0] mt-2">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Total and Place Order Button */}
        {cart.length > 0 && (
          <div className="border-t border-[#C3C1AB] dark:border-[#AE887B] p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-[#5E5946] dark:text-[#F0DED0]">
                Total:
              </span>
              <span className="text-xl font-bold text-[#AE887B] dark:text-[#D9BFB1]">
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#AE887B] hover:bg-[#9a756b] text-white rounded-lg font-semibold transition-colors"
            >
              <MessageCircle size={20} />
              Place Order via WhatsApp
            </button>
          </div>
        )}
      </div>
    </>
  );
}

