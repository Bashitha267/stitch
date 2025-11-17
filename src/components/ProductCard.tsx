import { ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Product } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
  onViewDetails: (slug: string) => void;
}

const colorMap: Record<string, string> = {
  'Earthy Red': '#AE887B',
  'Sage Green': '#C3C1AB',
  'Warm Beige': '#F0DED0',
  'Light Cream': '#E7E5D9',
  'Soft Pink': '#D9BFB1',
  'Olive Dark': '#5E5946',
};

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div
      className="bg-[#E7E5D9] rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
      onClick={() => onViewDetails(product.slug)}
    >
      <div className="relative aspect-square overflow-hidden bg-[#F0DED0]">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#C3C1AB]">
            No Image
          </div>
        )}
        <div
          className="absolute top-3 right-3 w-6 h-6 rounded-full border-2 border-white shadow-md"
          style={{ backgroundColor: colorMap[product.color] }}
          title={product.color}
        />
      </div>

      <div className="p-4 bg-[#E7E5D9]">
        <h3 className="text-lg font-semibold text-[#5E5946] mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-[#AE887B] font-bold text-xl mb-3">
          ${product.price.toFixed(2)}
        </p>
        <button
          onClick={handleAddToCart}
          className="w-full bg-[#AE887B] text-white py-2 rounded-lg hover:bg-[#9a756b] transition-colors flex items-center justify-center gap-2 font-medium"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
