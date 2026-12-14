// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  ShieldCheck,
  Truck,
  CheckCircle,
  ArrowRight,
  Shield,
  Package,
  Camera,
  DoorOpen,
  MapPin,
  Store,
  Phone,
} from 'lucide-react';
import heroImage from '../assets/images/Hero.png';
import ProductArt from '../components/ui/ProductArt';
import { getProducts } from '../api/auth';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const navigate = useNavigate();
  const { addItem } = useCart();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    let active = true;
    setLoadingProducts(true);

    getProducts()
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : [];
        const availableOnly = list.filter((product) => Number(product?.stock ?? 0) > 0);
        setProducts(availableOnly);
      })
      .catch(() => {
        if (!active) return;
        setProducts([]);
      })
      .finally(() => {
        if (active) setLoadingProducts(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Hero Section */}
      <section className="relative min-h-[500px] md:h-[550px] bg-transparent flex flex-col items-center justify-center pt-16 pb-12 md:pt-10 overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center blur-[2px] scale-105"
          style={{ backgroundImage: `url(${heroImage})` }}
        ></div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" aria-hidden="true"></div>

        <div className="relative z-10 flex flex-col items-center px-4 w-full max-w-5xl">
          <div className="bg-orange-500 text-white text-[10px] md:text-[11px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full mb-6 flex items-center gap-2 text-center">
            <MapPin aria-hidden="true" className="h-3 w-3" /> Thompson, Manitoba
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white text-center leading-tight mb-8 md:mb-10">
            Thompson&apos;s local marketplace.
          </h1>

          <div className="mb-8 max-w-2xl text-center text-base leading-relaxed text-white md:text-lg">
            <p>Buy from local sellers in Thompson, Manitoba.</p>
            <p>See a photo of your exact item before delivery.</p>
            <p>Open the box at your door before you accept it.</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate('/marketplace')}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors"
            >
              Shop local
            </button>
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="border border-white bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-xl transition-colors"
            >
              Sell on KuroMart
            </button>
          </div>
          <p className="mt-5 text-center text-xs font-medium text-white/80 md:text-sm">
            Local sellers. Local delivery. Buyer protection on every order.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-gray-100 py-6 md:py-0">
            {[
              { count: 'Now onboarding', label: 'THOMPSON SELLERS', icon: Store },
              { count: 'Photo proof', label: 'ON EVERY ORDER', icon: Camera },
              { count: 'Open the box', label: 'BEFORE YOU ACCEPT', icon: DoorOpen },
              { count: 'Delivered locally', label: 'IN THOMPSON', icon: Truck },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center md:justify-center gap-4 md:py-8 px-4">
                <div className="h-12 w-12 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0">
                  <stat.icon size={24} />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900">{stat.count}</h3>
                  <p className="text-[10px] md:text-[11px] font-bold text-gray-500 uppercase tracking-wider">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Products / Flash Deals */}
      <section className="max-w-7xl mx-auto py-16 md:py-20 px-4 md:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-10 gap-4 sm:gap-0">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Available Marketplace Products</h2>
            <p className="text-sm md:text-base text-gray-500">Live inventory published directly by verified KuroMart vendors.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/marketplace')}
            className="text-green-600 font-bold text-xs md:text-sm uppercase tracking-wide hover:underline flex items-center gap-1 shrink-0"
          >
            VIEW ALL <ArrowRight size={16} />
          </button>
        </div>

        {loadingProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="h-80 rounded-2xl border border-gray-100 bg-gray-50 animate-pulse p-5" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 px-6 py-14 text-center">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-green-50 text-green-600">
              <Package size={22} />
            </div>
            <h3 className="text-base font-bold text-gray-900">No available products yet</h3>
            <p className="mt-1 text-sm text-gray-500">
              Products published with available stock by KuroMart vendors will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product, idx) => (
              <div
                key={product.id ?? idx}
                className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow bg-white flex flex-col group"
              >
                <div onClick={() => navigate(`/products/${product.id}`)} className="relative h-48 cursor-pointer overflow-hidden">
                  <ProductArt product={product} className="h-full w-full" />
                  <div className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded">
                    {product.stock} IN STOCK
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-green-600 text-[10px] font-bold tracking-wider uppercase mb-1">
                    {product.category || 'General'}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(`/products/${product.id}`)}
                    className="text-left font-bold text-gray-900 mb-1 hover:text-green-700"
                  >
                    {product.name}
                  </button>
                  {product.vendorName && (
                    <p className="text-xs text-gray-500 mb-4">By {product.vendorName}</p>
                  )}
                  <div className="flex justify-between items-center mt-auto pt-2">
                    <span className="text-lg font-bold text-gray-900">{formatPrice(Number(product.price || 0))}</span>
                    <button
                      type="button"
                      onClick={() => addItem(product)}
                      aria-label={`Add ${product.name} to cart`}
                      className="h-10 w-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-green-50 hover:text-green-600 hover:border-green-600 transition-colors"
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Trade Protection Section */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="bg-[#fcebb6] rounded-3xl h-[400px] lg:h-[600px] p-8 flex flex-col items-center justify-center relative overflow-hidden shadow-sm order-2 lg:order-1">
            <div className="relative z-10 text-center w-full">
              <div className="w-48 h-56 md:w-64 md:h-72 mx-auto relative flex justify-center">
                <Shield className="w-full h-full text-slate-700/20 absolute" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-2 md:px-8 md:py-3 w-48 md:w-64 text-center font-bold tracking-widest text-sm md:text-lg shadow-xl z-20">
                  INSURANCE
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start order-1 lg:order-2">
            <div className="inline-flex items-center border border-green-200 bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-6 tracking-wide">
              <ShieldCheck size={14} className="mr-1.5" /> TRADE PROTECTION
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-[1.1] mb-4 md:mb-6">
              How KuroMart protects you
            </h2>

            <p className="text-gray-600 text-base md:text-lg mb-8 md:mb-10 max-w-lg leading-relaxed">
              Clear photo proof, a check at your door, and payment only after you accept.
            </p>

            <div className="space-y-4 w-full max-w-lg mb-8 md:mb-10">
              {[
                {
                  title: 'Photo proof first',
                  desc: 'Before we collect your order, the seller sends a photo of your exact item. No photo, no pickup.',
                },
                {
                  title: 'Open the box before you accept',
                  desc: 'We deliver to your door. Open the box. Check the item. Accept it only if it is right.',
                },
                {
                  title: 'Seller paid only on acceptance',
                  desc: 'If you refuse the item at the door, the seller is not paid for that order. That is our buyer protection.',
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 flex items-start gap-4 shadow-sm"
                >
                  <div className="mt-0.5 text-green-600 shrink-0">
                    <Shield size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">{feature.title}</h4>
                    <p className="text-xs md:text-sm text-gray-500 mt-1">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate('/buyer-protection')}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold py-3 md:py-4 px-6 md:px-8 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              Learn about protection <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Why shop local */}
      <section className="py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Why shop on KuroMart?</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              'Real local sellers, not strangers far away.',
              'I deliver orders myself here in Thompson.',
              'You see your exact item before it leaves the seller.',
              'No paying for something you have not checked.',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-700" />
                <p className="font-medium text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sellers */}
      <section className="py-12 md:py-20 px-4 md:px-6 bg-green-700">
        <div className="max-w-5xl mx-auto text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold">Sell on KuroMart</h2>
          <p className="mt-4 text-lg text-green-100">Reach more customers in Thompson. I handle payment and delivery.</p>
          <div className="mx-auto mt-8 grid max-w-3xl gap-3 text-left sm:grid-cols-2">
            {[
              'No joining fee.',
              '0% commission for your first month.',
              'After that, 10% only when you sell. No sale, no fee.',
              'Joining takes about 15 minutes.',
            ].map((item) => (
              <div key={item} className="rounded-xl bg-white/10 px-5 py-4 font-medium">{item}</div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className="mt-8 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg"
          >
            Start selling
          </button>
        </div>
      </section>

      {/* About */}
      <section className="py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900">About KuroMart</h2>
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            I&apos;m Ayomipo. I run KuroMart here in Thompson.
          </p>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            I started KuroMart because buying online should not feel like a gamble.
          </p>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            So we do it differently: photo proof before delivery, open-box inspection at your door, and the seller is paid only when you accept your order.
          </p>
          <a href="tel:+12049394323" className="mt-6 inline-flex items-center gap-2 font-bold text-green-700 hover:underline">
            <Phone className="h-4 w-4" /> Call or text +1 (204) 939-4323
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;