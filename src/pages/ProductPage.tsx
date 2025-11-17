import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { Product, supabase } from '../lib/supabase';
import { dummyProducts } from './data';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (slug) fetchProduct();
  }, [slug]);

  useEffect(() => {
    if (product) fetchRelatedProducts();
  }, [product]);

  const fetchProduct = async () => {
    if (!slug) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();
      if (error) throw error;

      if (data) setProduct(data);
      else setProduct(dummyProducts.find(p => p.slug === slug) || null);
    } catch {
      setProduct(dummyProducts.find(p => p.slug === slug) || null);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedProducts = async () => {
    if (!product) return;
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('category', product.category)
        .neq('id', product.id)
        .limit(3);
      if (error) throw error;

      if (data && data.length > 0) setRelatedProducts(data);
      else
        setRelatedProducts(
          dummyProducts
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 3)
        );
    } catch {
      setRelatedProducts(
        dummyProducts
          .filter(p => p.category === product.category && p.id !== product.id)
          .slice(0, 3)
      );
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#E7E5D9] flex items-center justify-center">
        <div className="inline-block w-12 h-12 border-4 border-[#AE887B] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#E7E5D9] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#5E5946] mb-4">Product not found</h2>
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

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#E7E5D9] overflow-x-hidden">
      <main className="flex-grow pb-8 md:pb-12 lg:pb-16">
        <div className="md:max-w-6xl lg:max-w-7xl md:mx-auto w-full">
          <div className="md:grid md:grid-cols-2 md:gap-8 lg:gap-10 md:items-start">

            {/* Header Image */}
            <div className="p-4 md:p-0">
              <div
                className="bg-cover bg-center flex flex-col justify-end overflow-hidden bg-[#F0DED0] rounded-xl md:rounded-2xl min-h-80 md:min-h-[400px] lg:min-h-[450px]"
                style={{
                  backgroundImage: product.image
                    ? `linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0,0,0,0) 25%), url("${product.image}")`
                    : 'none',
                  backgroundColor: product.image ? 'transparent' : '#F0DED0',
                }}
              />
            </div>

            {/* Product Info */}
            <div className="md:sticky md:top-16">

              {/* Headline */}
              <h1 className="text-[#5E5946] tracking-light text-[28px] md:text-3xl lg:text-4xl font-bold leading-tight px-4 md:px-0 pb-1 pt-4 md:pt-0">
                {product.name}
              </h1>

              {/* Price */}
              <h2 className="text-[#AE887B] text-[20px] md:text-2xl lg:text-3xl font-bold leading-tight px-4 md:px-0 pb-4 md:pb-6">
                ${product.price.toFixed(2)}
              </h2>

              {/* Quantity Selector */}
              <div className="px-4 md:px-0 py-2 md:py-4">
                <div className="flex items-center gap-4 min-h-14 justify-between">
                  <p className="text-[#5E5946] text-base md:text-sm font-medium leading-normal flex-1 truncate">
                    Quantity
                  </p>
                  <div className="shrink-0">
                    <div className="flex items-center gap-2 text-[#5E5946]">
                      <button
                        onClick={() => handleQuantityChange(-1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0DED0] border border-[#C3C1AB] hover:opacity-80 transition-opacity"
                      >
                        -
                      </button>
                      <span className="text-base font-medium w-8 text-center">{quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0DED0] border border-[#C3C1AB] hover:opacity-80 transition-opacity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description & Materials */}
              <div className="px-4 md:px-0 pt-4 md:pt-6 text-[#5E5946] text-sm md:text-xs lg:text-sm leading-relaxed">
                <p>{product.description || 'No description available.'}</p>
                <br />
                <strong>Materials:</strong> Handcrafted with premium materials
                <br />
                <strong>Care:</strong> Hand wash recommended for best results.
              </div>

              {/* Add to Cart */}
              <div className="px-4 md:px-0 pt-6 md:pt-8 pb-4">
                <button
                  onClick={handleAddToCart}
                  className="flex w-full md:w-auto md:min-w-[300px] items-center justify-center h-14 bg-[#AE887B] text-white rounded-xl hover:opacity-90 transition-opacity gap-2"
                >
                  {added ? <><Check size={20} /> Added to Cart!</> : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>

          <div className="h-px bg-[#C3C1AB]/50 mx-4 md:mx-0 my-6 md:my-12"></div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="px-4 md:px-0">
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-[#5E5946] mb-4 md:mb-8">
                You might also like
              </h3>
              <div className="flex space-x-4 md:space-x-6 lg:space-x-8 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-4 md:gap-6 lg:gap-8">
                {relatedProducts.map((relatedProduct) => (
                  <div
                    key={relatedProduct.id}
                    className="flex-shrink-0 w-36 md:w-full cursor-pointer"
                    onClick={() => navigate(`/product/${relatedProduct.slug}`)}
                  >
                    <div
                      className="w-full h-36 md:h-48 lg:h-52 rounded-lg md:rounded-xl bg-cover bg-center"
                      style={{
                        backgroundImage: relatedProduct.image
                          ? `url("${relatedProduct.image}")`
                          : 'none',
                        backgroundColor: relatedProduct.image ? 'transparent' : '#C3C1AB',
                      }}
                    />
                    <p className="mt-2 text-sm md:text-xs lg:text-sm font-medium truncate text-[#5E5946]">{relatedProduct.name}</p>
                    <p className="text-sm md:text-xs lg:text-sm text-[#AE887B]">${relatedProduct.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
