import { ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { Product, supabase } from '../lib/supabase';

export default function HomePage() {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('featured', true)
        .limit(4);

      if (error) throw error;
      setFeaturedProducts(data || []);
    } catch (error) {
      console.error('Error fetching featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    {
      name: 'Bags',
      path: '/bags',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD3d9qdfQMC-wuyDs4BkMkvgtr34tsRvXxgVg7YY3lymixynzhne2ry7SteopNj-e2zO9YXQNMsgWus0ZOJMWBZaySYYUd6-hoMfFMjmOs3tYqRB44cJvZFl3lbMAhtWNn-yZyjoLUANte9M8Ly6ZUD9VCYe8hBOXmISYltH_mU_lSHX39eHhrqD6fTCa9kf_myfVNecmglGHtRlNBWi1jsmhMtcjGSmBDMstV2FGH0F3W1ttvYjQXNgWd_VtjVHgUzx8glI47ssig'
    },
    {
      name: 'Hats',
      path: '/hats',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCpgiDqx8SjGo7izwLs1ykjGF0-C3relBUUa1PMPQpFOrH7droR68mc90TQqYVan9y4PbBC_DlvHxvCuTcN8KGTpUJHtV4mFo4qkhSaXaDZdeQGDYKDTy8N-gr0nYnKus1XCHDI1JxqZsAVJupolWtcJlas0PkoN9O1kNZZ6rnGsT94nL0_8dCo914fGwkFg4s1cudJ8P1SWRtBYeh4WaV5I9O3PnT56NWGgXNCk4DynyTenIJkslO7JXCUhbZXp3erg1Fxjo7F3Hw'
    },
    {
      name: 'Crop Tops',
      path: '/croptops',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBeDmDx2K1GBVDDVeKCA9TkSDbX0y45nM7BXzgC2MJ8IsaVPtIQevuG3Auu95Nu4KR3ByLOGmv7kCtXXaoWaC_qc6jun0nxuM6P23onwyCLqUimcRbFwpSLIdaJ6M9l90ZpRRvXxKxmi4Qaqy7bwXcPBKiiYXlNQEzS4qhz3F8zlev5KMS2t2AeCVaePM_btTBtX97I9BvU1oCycXHoX2pNtnWgZTImH8N5Thy5hFZrNslmT_9m3v8lM5dp_68Izm_YRyHseqX9F0Q'
    }
  ];

  return (
    <div className="relative flex flex-col min-h-screen bg-[#E7E5D9] dark:bg-[#5E5946] overflow-x-hidden">

      {/* ========== HERO SECTION ========== */}
      <div className="px-4 md:px-8 lg:px-12 xl:px-24 py-6 lg:py-12 max-w-[1600px] mx-auto w-full">
        <div
          className="flex flex-col items-center justify-center gap-6 md:gap-8 rounded-2xl p-6 md:p-10 lg:p-14 min-h-[450px] md:min-h-[600px] lg:min-h-[700px] bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.55)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuBaT-arMgCTfYfHBtvfVrj6sMM7NCAYpzAYpoKnNyrv0oWiW3vWs3ZHLOgvuITUPcgmGSyILMiVp6g6yLlnRj52Nb1WKSK3ZXa6S2BRLyCjDLD3PbquuDNK4rKQG-jBc7_WjSmFJIlVCzJPRJ2cBabIFtoLdMJIpX3sbTqgT7zpuE5QTl-GS2ymhn9zywdH4-NppCqByLYXubkpY9RWObV7osThnAYm9tB6ul50pJAheYCPHAxoaYqB0-Y1_3spsAXvXUOc4BEnUE')`
          }}
        >
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-center">
            Handcrafted with Heart
          </h1>

          <p className="text-white text-base md:text-lg lg:text-xl text-center">
            Artisan Goods for the Modern Soul
          </p>

          <button
            onClick={() => navigate('/bags')}
            className="px-6 md:px-12 py-3 md:py-4 bg-[#AE887B] text-white rounded-full font-semibold text-sm md:text-lg hover:opacity-90 transition"
          >
            Shop New Arrivals
          </button>
        </div>
      </div>

      {/* ========== CATEGORY SECTION ========== */}
      <div className="px-4 md:px-8 lg:px-12 xl:px-24 py-6 lg:py-12 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-3 gap-3 md:gap-6 lg:gap-10">
          {categories.map((cat) => (
            <div
              key={cat.path}
              onClick={() => navigate(cat.path)}
              className="relative rounded-xl overflow-hidden aspect-square bg-cover bg-center cursor-pointer group hover:scale-[1.03] transition-transform"
              style={{
                backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.55), transparent), url('${cat.image}')`
              }}
            >
              <p className="absolute bottom-4 left-4 text-lg md:text-xl lg:text-2xl font-bold text-white tracking-tight">
                {cat.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ========== FEATURED PRODUCTS ========== */}
      <div className="px-4 md:px-8 lg:px-12 xl:px-24 py-6 lg:py-12 max-w-[1600px] mx-auto w-full">

        <h2 className="text-[#5E5946] dark:text-[#F0DED0] text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-6">
          Our Featured Creations
        </h2>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-[#AE887B] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group flex flex-col gap-3">
                <div
                  className="relative aspect-square rounded-xl overflow-hidden bg-cover bg-center cursor-pointer"
                  style={{ backgroundImage: `url('${product.image}')` }}
                  onClick={() => navigate(`/product/${product.slug}`)}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    className="absolute bottom-3 right-3 bg-[#AE887B]/80 backdrop-blur-md p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition"
                  >
                    <ShoppingCart size={18} />
                  </button>
                </div>

                <p
                  className="text-[#5E5946] dark:text-[#F0DED0] text-base md:text-lg font-semibold cursor-pointer"
                  onClick={() => navigate(`/product/${product.slug}`)}
                >
                  {product.name}
                </p>

                <p className="text-[#AE887B] text-sm md:text-base font-medium">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
