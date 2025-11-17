import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Page, supabase } from '../lib/supabase';

export default function AboutPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState<Page | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAboutPage();
  }, []);

  const fetchAboutPage = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('pages')
        .select('*')
        .eq('slug', 'about-us')
        .maybeSingle();

      if (error) throw error;
      setPage(data);
    } catch (error) {
      console.error('Error fetching about page:', error);
    } finally {
      setLoading(false);
    }
  };

  const defaultContent = {
    title: 'Our Artisan Promise',
    body: `Welcome to our shop, where every item is crafted with passion and care. Our mission is to bring the beauty of handmade goods into your home. We partner with skilled artisans who use sustainable materials and traditional techniques to create unique, high-quality products.

From our hands to yours, we hope you find something you love. Each piece tells a story of dedication and artistry, ensuring that you receive not just a product, but a piece of art that enriches your space and supports a community of creators.`,
  };

  const content = page || defaultContent;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#E7E5D9] dark:bg-[#5E5946] flex items-center justify-center">
        <div className="inline-block w-12 h-12 border-4 border-[#AE887B] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#E7E5D9] dark:bg-[#5E5946]">
      {/* Main Content */}
      <main className="flex-1 px-4 md:px-8 lg:px-12 py-8 md:py-12 lg:py-16">
        <div className="md:max-w-4xl lg:max-w-5xl md:mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-[#5E5946] dark:text-[#F0DED0]">
            {content.title || 'Our Artisan Promise'}
          </h2>

          <div className="mt-6 md:mt-8 lg:mt-10 flex flex-col gap-4 md:gap-6">
            {content.body ? (
              content.body.split('\n\n').map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base md:text-lg lg:text-xl leading-relaxed text-[#5E5946]/90 dark:text-[#F0DED0]/90"
                >
                  {paragraph}
                </p>
              ))
            ) : (
              <>
                <p className="text-base md:text-lg lg:text-xl leading-relaxed text-[#5E5946]/90 dark:text-[#F0DED0]/90">
                  Welcome to our shop, where every item is crafted with passion and care. Our mission is to bring the beauty of handmade goods into your home. We partner with skilled artisans who use sustainable materials and traditional techniques to create unique, high-quality products.
                </p>
                <p className="text-base md:text-lg lg:text-xl leading-relaxed text-[#5E5946]/90 dark:text-[#F0DED0]/90">
                  From our hands to yours, we hope you find something you love. Each piece tells a story of dedication and artistry, ensuring that you receive not just a product, but a piece of art that enriches your space and supports a community of creators.
                </p>
              </>
            )}
          </div>

          {/* Image Gallery Component */}
          <div className="mt-8 md:mt-12 lg:mt-16 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
            <img
              className="aspect-square w-full rounded-xl md:rounded-2xl object-cover"
              alt="Handmade ceramic pots on a wooden shelf, bathed in warm light."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFPeW6RAs_vLnxN-EHy3N23Wx0gElEwoPY65TaGu_6wyX3KU6do7MXN4sj14F7tPaIutWnvn6y-x113TfWpT8emk52p_lKoktVuF0eeUrwY_OpCXmjPJHB5tNDrM6j8DNObvEo9eDAiY5bQyzyJWGpHzJ2CKPMlfiQDnFCSQYpa_ZRqAgYH_uulN1UnI172OEPwE3zVtAlqDAOUt8VjEpfIstQ1kcA3XzdrdiRQbCwV0BGHhIiWOFM6V26mNf3T1DdxIYQuOMXRNE"
            />
            <img
              className="aspect-square w-full rounded-xl md:rounded-2xl object-cover"
              alt="Close-up of a person weaving natural fibers on a traditional loom."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWVaKxkvzgAYdvH2hwTnTaVkDVgcqbP2zYfs9hwNmPz-QbWMXXKrB2q-OPu2-St0XazA00SKvABJbP1qRdb2V5i65-Oj8yXx1_-Ig3O63_91xzSYcr9vefnDeXdQWP_m21ptxiz47td6SARdYRV_ttOuTxCXi8-tR550ESJ7XrevA2_AMAgdQNHZr_dpn0YXVtNEbU7YMnh4go7BS2GYThZ4b8VG3--MlFvLBoeXPbFzVnXlJR34gLEl2w8sOhTZoGH8YMWKBcWUY"
            />
          </div>

          <div className="mt-8 md:mt-12 lg:mt-16 flex justify-center">
            <button
              onClick={() => navigate('/bags')}
              className="flex h-12 md:h-14 lg:h-16 min-w-[84px] w-full md:w-auto md:min-w-[200px] max-w-sm cursor-pointer items-center justify-center overflow-hidden rounded-lg md:rounded-xl bg-[#AE887B] px-5 md:px-8 lg:px-10 text-base md:text-lg lg:text-xl font-bold text-white hover:opacity-90 transition-opacity"
            >
              <span className="truncate">Shop The Collection</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
