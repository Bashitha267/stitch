import { Facebook, Instagram, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="px-5 md:px-8 lg:px-12 py-6 md:py-8 text-center bg-[#F0DED0] dark:bg-[#5E5946]/80 shadow-lg border-t border-[#C3C1AB] dark:border-[#AE887B]">
      <div className="md:max-w-6xl lg:max-w-7xl md:mx-auto w-full flex flex-col items-center gap-3 md:gap-4">
        {/* Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 md:gap-x-8 lg:gap-x-10">
          <a
            className="text-sm md:text-base font-medium text-[#5E5946] dark:text-[#F0DED0] hover:text-[#AE887B] dark:hover:text-[#D9BFB1] transition-colors cursor-pointer"
            onClick={() => navigate('/about')}
          >
            FAQ
          </a>
          <a className="text-sm md:text-base font-medium text-[#5E5946] dark:text-[#F0DED0] hover:text-[#AE887B] dark:hover:text-[#D9BFB1] transition-colors cursor-pointer">
            Contact
          </a>
          <a className="text-sm md:text-base font-medium text-[#5E5946] dark:text-[#F0DED0] hover:text-[#AE887B] dark:hover:text-[#D9BFB1] transition-colors cursor-pointer">
            Terms of Service
          </a>
        </div>

        {/* Shipping Policy Link - Centered below */}
        <a className="text-sm md:text-base font-medium text-[#5E5946] dark:text-[#F0DED0] hover:text-[#AE887B] dark:hover:text-[#D9BFB1] transition-colors cursor-pointer">
          Shipping Policy
        </a>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 md:gap-8">
          <a className="text-[#5E5946] dark:text-[#F0DED0] hover:text-[#AE887B] dark:hover:text-[#D9BFB1] transition-colors cursor-pointer">
            <Instagram size={24} />
          </a>
          <a className="text-[#5E5946] dark:text-[#F0DED0] hover:text-[#AE887B] dark:hover:text-[#D9BFB1] transition-colors cursor-pointer">
            <Facebook size={24} />
          </a>
          <a className="text-[#5E5946] dark:text-[#F0DED0] hover:text-[#AE887B] dark:hover:text-[#D9BFB1] transition-colors cursor-pointer">
            <Share2 size={24} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm md:text-base text-[#5E5946] dark:text-[#F0DED0]">© primexstudio 2025 allrights reserved</p>
      </div>
    </footer>
  );
}
