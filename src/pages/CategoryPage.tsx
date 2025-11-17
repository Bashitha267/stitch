import { Check, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { Product, supabase } from '../lib/supabase';
import { dummyProducts } from './data';

const colors = [
  { name: 'All Colors', value: '', hex: '#5E5946' },
  { name: 'Earthy Red', value: 'Earthy Red', hex: '#AE887B' },
  { name: 'Sage Green', value: 'Sage Green', hex: '#C3C1AB' },
  { name: 'Warm Beige', value: 'Warm Beige', hex: '#F0DED0' },
  { name: 'Light Cream', value: 'Light Cream', hex: '#E7E5D9' },
  { name: 'Soft Pink', value: 'Soft Pink', hex: '#D9BFB1' },
  { name: 'Olive Dark', value: 'Olive Dark', hex: '#5E5946' },
];

const categoryTitles = {
  bags: 'Handmade Bags',
  hats: 'Handmade Hats',
  croptops: 'Handmade Crop Tops',
};

export default function CategoryPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedColor, setSelectedColor] = useState('#5E5946');
  const [loading, setLoading] = useState(true);

  const category = location.pathname.replace('/', '') as
    | 'bags'
    | 'hats'
    | 'croptops'
    | '';

  useEffect(() => {
    if (category && ['bags', 'hats', 'croptops'].includes(category)) {
      fetchProducts();
    }
  }, [category]);

  useEffect(() => {
    const colorName = colors.find((c) => c.hex === selectedColor)?.value;
    if (colorName && colorName !== 'All Colors') {
      setFilteredProducts(
        products.filter((product) => product.color === colorName)
      );
    } else {
      setFilteredProducts(products);
    }
  }, [selectedColor, products]);

  const fetchProducts = async () => {
    if (!category) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('category', category)
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        setProducts(data);
        setFilteredProducts(data);
      } else {
        const fallbackData = dummyProducts.filter(
          (p: Product) => p.category === category
        );
        setProducts(fallbackData);
        setFilteredProducts(fallbackData);
      }
    } catch (error) {
      const fallbackData = dummyProducts.filter(
        (p: Product) => p.category === category
      );
      setProducts(fallbackData);
      setFilteredProducts(fallbackData);
    } finally {
      setLoading(false);
    }
  };

  if (!category || !['bags', 'hats', 'croptops'].includes(category)) {
    return (
      <div className="min-h-screen bg-[#E7E5D9] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#5E5946] mb-4">
            Category not found
          </h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-[#AE887B] text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#E7E5D9] text-[#5E5946] overflow-x-hidden">
      {/* Title */}
      <div className="bg-[#F0DED0]/80 backdrop-blur-sm p-4 md:p-6 lg:p-8 pb-2 md:pb-4">
        <div className="md:max-w-6xl lg:max-w-7xl md:mx-auto">
          <h1 className="text-[#5E5946] text-lg md:text-2xl lg:text-3xl font-bold text-center">
            {categoryTitles[category]}
          </h1>
        </div>
      </div>

      <main className="flex-grow">
        <div className="md:max-w-6xl lg:max-w-7xl md:mx-auto w-full">
          {/* Color Selector */}
          <div className="p-4 md:p-6 lg:p-8 pt-2 md:pt-4">
            <div className="md:border md:border-[#C3C1AB] md:rounded-lg md:p-4 lg:p-5 md:bg-[#F0DED0]/50">
              <p className="text-[#5E5946]/80 text-xs md:text-sm font-medium mb-3 md:mb-4 md:text-left">Filter by Color</p>
              <div className="flex items-center gap-3 md:gap-3 overflow-x-auto pb-2 -mb-2 p-1 md:justify-start md:overflow-x-visible">
                {colors.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedColor(color.hex)}
                    className={`relative flex h-8 w-8 md:h-7 md:w-7 shrink-0 items-center justify-center rounded-full transition-all hover:scale-105 ${
                      selectedColor === color.hex
                        ? 'ring-2 ring-offset-2 ring-[#AE887B] ring-offset-[#F0DED0] shadow-md'
                        : 'hover:ring-1 hover:ring-[#C3C1AB]'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {selectedColor === color.hex && (
                      <Check
                        size={14}
                        className="md:w-3.5 md:h-3.5 text-white"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="text-center py-20 md:py-32">
              <div className="inline-block w-12 h-12 md:w-16 md:h-16 border-4 border-[#AE887B] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 p-4 md:p-6 lg:p-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-2 md:gap-3 pb-3 cursor-pointer group"
                  onClick={() => navigate(`/product/${product.slug}`)}
                >
                  <div className="relative w-full">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl md:rounded-2xl overflow-hidden group-hover:scale-105 transition-transform duration-300"
                      style={{
                        backgroundImage: product.image
                          ? `url("${product.image}")`
                          : 'none',
                        backgroundColor: product.image
                          ? 'transparent'
                          : '#C3C1AB',
                      }}
                    />
                    <button
                      onClick={(e) => handleAddToCart(e, product)}
                      className="absolute bottom-2 right-2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-[#AE887B] text-white shadow-lg hover:opacity-90 transition-opacity"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                  <div>
                    <p className="text-[#5E5946] text-base md:text-lg font-bold">
                      {product.name}
                    </p>
                    <p className="text-[#AE887B] text-sm md:text-base font-medium">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg text-[#5E5946] mb-2">No products found</p>
              {selectedColor !== '#5E5946' && (
                <button
                  onClick={() => setSelectedColor('#5E5946')}
                  className="mt-4 px-6 py-2 bg-[#AE887B] text-white rounded-lg hover:opacity-90"
                >
                  Clear Filter
                </button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
