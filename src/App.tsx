import { useState, useEffect } from 'react';
import { cn } from './utils/cn';

// Types
interface Product {
  id: number;
  name: string;
  nameAr: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  isNew?: boolean;
  isSale?: boolean;
  rating: number;
  reviews: number;
  description: string;
  descriptionAr: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
}

interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
}

// Sample data
const products: Product[] = [
  {
    id: 1,
    name: 'Heritage Collection Watch',
    nameAr: 'ساعة تراث',
    price: 1250,
    originalPrice: 1500,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=800&fit=crop',
    ],
    category: 'Accessories',
    isSale: true,
    rating: 4.8,
    reviews: 124,
    description: 'Exquisite timepiece with Swiss movement, featuring a gold-plated case and genuine leather strap.',
    descriptionAr: 'قطعة ساعة فاخرة حركة سويسرية، علبة مطلية بالذهب وحزام جلدي أصلي.',
    sizes: ['One Size'],
    colors: [{ name: 'Gold/Black', hex: '#c9a962' }, { name: 'Silver/White', hex: '#e8e8e8' }],
  },
  {
    id: 2,
    name: 'Artisan Leather Bag',
    nameAr: 'حقيبة جلدية فاخرة',
    price: 890,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop',
    ],
    category: 'Bags',
    isNew: true,
    rating: 4.9,
    reviews: 89,
    description: 'Handcrafted from premium full-grain leather with brass hardware.',
    descriptionAr: 'مصنوعة يدوياً من جلود عالية الجودة معHardware نحاسية.',
    sizes: ['Small', 'Medium', 'Large'],
    colors: [{ name: 'Cognac', hex: '#8b4513' }, { name: 'Black', hex: '#1a1a1a' }],
  },
  {
    id: 3,
    name: 'Signature Perfume',
    nameAr: 'عطرsignature',
    price: 320,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=800&fit=crop',
    ],
    category: 'Fragrance',
    rating: 4.7,
    reviews: 256,
    description: 'A sophisticated blend of oud, sandalwood, and rare Middle Eastern spices.',
    descriptionAr: 'مزيج متطور من العود والياسمين والتوابل النادرة.',
    sizes: ['50ml', '100ml'],
    colors: [{ name: 'Gold', hex: '#c9a962' }],
  },
  {
    id: 4,
    name: 'Silk Scarf Collection',
    nameAr: 'مجموعة أحراش حرير',
    price: 185,
    originalPrice: 220,
    image: 'https://images.unsplash.com/photo-1601370690183-1c7796ecec61?w=600&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1601370690183-1c7796ecec61?w=600&h=800&fit=crop',
    ],
    category: 'Accessories',
    isSale: true,
    rating: 4.6,
    reviews: 67,
    description: '100% pure silk scarf with hand-rolled edges and exclusive prints.',
    descriptionAr: 'شال حرير 100% بحواف مخيطة يدوياً وطبعات حصرية.',
    sizes: ['One Size'],
    colors: [{ name: 'Navy/Gold', hex: '#0a1628' }, { name: 'Burgundy', hex: '#722f37' }],
  },
  {
    id: 5,
    name: 'Minimalist Wallet',
    nameAr: 'محفظةminimalist',
    price: 145,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=800&fit=crop',
    ],
    category: 'Accessories',
    isNew: true,
    rating: 4.5,
    reviews: 43,
    description: 'Slim design with RFID protection, crafted from Italian leather.',
    descriptionAr: 'تصميم نحيف مع حمايةRFID، مصنوع من جلد إيطالي.',
    sizes: ['One Size'],
    colors: [{ name: 'Brown', hex: '#654321' }, { name: 'Black', hex: '#1a1a1a' }],
  },
  {
    id: 6,
    name: 'Gold Plated Jewelry Set',
    nameAr: 'مجموعة مجوهرات مطلية بالذهب',
    price: 450,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=800&fit=crop',
    ],
    category: 'Jewelry',
    rating: 4.9,
    reviews: 112,
    description: 'Elegant set featuring necklace, earrings, and bracelet.',
    descriptionAr: 'مجموعة أنيقة تشمل قلادة وأقراط وسوار.',
    sizes: ['One Size'],
    colors: [{ name: 'Gold', hex: '#c9a962' }],
  },
];

const reviews: Review[] = [
  {
    id: 1,
    name: 'Ahmed Al-Rashid',
    rating: 5,
    date: 'December 2024',
    comment: 'Exceptional quality and beautiful packaging. The watch exceeded all my expectations.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 2,
    name: 'Fatima Abdullah',
    rating: 5,
    date: 'November 2024',
    comment: 'The leather bag is stunning. True to size and the leather is so soft.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 3,
    name: 'Mohammed Hasan',
    rating: 4,
    date: 'October 2024',
    comment: 'Great customer service and the perfume has amazing longevity.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  },
];

// Components
function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 5C25 5 15 15 15 25C15 35 25 45 25 45C25 45 35 35 35 25C35 15 25 5 25 5Z" stroke="#c9a962" strokeWidth="2" fill="none"/>
          <path d="M25 10V40" stroke="#c9a962" strokeWidth="2"/>
          <path d="M20 20H30" stroke="#c9a962" strokeWidth="2"/>
          <circle cx="25" cy="25" r="3" fill="#c9a962"/>
        </svg>
      </div>
      <div>
        <h1 className="font-[family-name:var(--font-arabic)] text-2xl font-bold tracking-wider text-navy">
          <span className="text-gold-gradient">نزال</span>
        </h1>
        <p className="text-xs tracking-[0.3em] text-gray-500 uppercase">Nazzal Store</p>
      </div>
    </div>
  );
}

function Navbar({ cartCount, onCartClick }: { cartCount: number; onCartClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', nameAr: 'الرئيسية', href: '#home' },
    { name: 'Shop', nameAr: 'المتجر', href: '#shop' },
    { name: 'Our Story', nameAr: 'قصتنا', href: '#about' },
    { name: 'Contact', nameAr: 'اتصل بنا', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-24">
          <Logo />
          
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link text-sm font-medium tracking-wider uppercase transition-colors hover:text-gold"
                style={{ color: isScrolled ? '#0a1628' : '#0a1628' }}
              >
                {link.nameAr}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <button className="relative group" aria-label="Search">
              <svg className="w-5 h-5 transition-colors group-hover:text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            
            <button 
              className="relative group" 
              onClick={onCartClick}
              aria-label="Cart"
            >
              <svg className="w-5 h-5 transition-colors group-hover:text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-gold text-navy text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container-custom py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-sm font-medium tracking-wider uppercase py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.nameAr}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/95 to-ivory/80 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop)'
          }}
        />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 border border-gold/20 rounded-full animate-pulse" />
      <div className="absolute bottom-20 left-10 w-40 h-40 border border-gold/10 rounded-full" />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-gold rounded-full animate-ping" />

      <div className="container-custom relative z-20 pt-24">
        <div className={cn(
          "max-w-2xl transition-all duration-1000",
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <span className="inline-block badge-gold mb-6 animate-fade-in-up">
           Collection 2024
          </span>
          
          <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-7xl font-medium text-navy leading-tight mb-6 animate-fade-in-up delay-100">
            الفخامة في
            <br />
            <span className="text-gold-gradient">كل تفصيل</span>
          </h2>
          
          <p className="font-[family-name:var(--font-body)] text-xl text-gray-600 mb-10 leading-relaxed animate-fade-in-up delay-200">
            اكتشف مجموعاتنا الحصرية من المنتجات الفاخرة المصممة给您带来极致的优雅体验
          </p>
          
          <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
            <a href="#shop" className="btn-gold px-10 py-4 text-sm tracking-wider uppercase rounded-none">
              تسوق الآن
            </a>
            <a href="#about" className="btn-outline-gold px-10 py-4 text-sm tracking-wider uppercase rounded-none">
              قصتنا
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-gold rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onQuickView }: { product: Product; onQuickView: (product: Product) => void }) {
  return (
    <div className="product-card group">
      <div className="relative overflow-hidden bg-ivory-dark mb-4">
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.isNew && <span className="badge-gold">جديد</span>}
          {product.isSale && <span className="bg-terracotta text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider">تخفيض</span>}
        </div>

        {/* Image */}
        <div className="aspect-[3/4] overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Quick View Overlay */}
        <div className="product-overlay absolute inset-0 bg-navy/40 opacity-0 transition-opacity duration-300 flex items-center justify-center">
          <button 
            onClick={() => onQuickView(product)}
            className="btn-gold px-8 py-3 text-sm tracking-wider uppercase transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
          >
            عرض سريع
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-2">
        <p className="text-xs text-gold uppercase tracking-wider">{product.category}</p>
        <h3 className="font-[family-name:var(--font-arabic)] text-lg font-semibold text-navy">{product.nameAr}</h3>
        <p className="text-sm text-gray-500">{product.name}</p>
        
        <div className="flex items-center gap-2 pt-1">
          <span className="text-lg font-semibold text-navy">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
          )}
        </div>

        <div className="flex items-center gap-1 pt-1">
          {[...Array(5)].map((_, i) => (
            <svg 
              key={i} 
              className={cn("w-4 h-4", i < Math.floor(product.rating) ? "star-filled" : "star-empty")} 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>
      </div>
    </div>
  );
}

function ProductsSection({ onQuickView }: { onQuickView: (product: Product) => void }) {
  return (
    <section id="shop" className="section-padding bg-ivory">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="inline-block text-gold text-sm tracking-[0.3em] uppercase mb-4">المجموعة</span>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-navy mb-6">منتجاتنا المميزة</h2>
          <div className="decoration-line-center mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id}
              className={cn(
                "opacity-0 animate-fade-in-up",
                `delay-${(index + 1) * 100}`
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard product={product} onQuickView={onQuickView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section-padding bg-navy relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <span className="inline-block text-gold text-sm tracking-[0.3em] uppercase mb-4">قصتنا</span>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-ivory mb-8 leading-tight">
              تراث من
              <br />
              <span className="text-gold-gradient">التميز والأناقة</span>
            </h2>
            <div className="space-y-6 text-gray-300 font-[family-name:var(--font-body)] text-lg leading-relaxed">
              <p>
                تأسس متجر نزال بهدف تقديم أجود المنتجات الفاخرة التي تجمع بين الأصالة والمعاصرة. 
                نفخر بتقديم تشكيلة مختارة بعناية من المنتجات العالمية التي تعكس ذوقكم الرفيع.
              </p>
              <p>
                كل منتج في مجموعتنا يحمل قصة من الحرفية والتميز، مصمم ليرافقكم في كل لحظة خاصة.
                نحن نؤمن بأن الفخامة ليست مجرد منتج، بل هي تجربة متكاملة تبدأ من اختياركم.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-gold/20">
              <div>
                <span className="block text-3xl font-semibold text-gold">10+</span>
                <span className="text-sm text-gray-400">سنوات الخبرة</span>
              </div>
              <div>
                <span className="block text-3xl font-semibold text-gold">50+</span>
                <span className="text-sm text-gray-400">علامة تجارية</span>
              </div>
              <div>
                <span className="block text-3xl font-semibold text-gold">10k+</span>
                <span className="text-sm text-gray-400">عميل سعيد</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=800&fit=crop"
                alt="About Nazzal Store"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-gold/10 border border-gold/30" />
              <div className="absolute -top-8 -right-8 w-32 h-32 border border-gold/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('شكراً لتواصلكم! سنرد على رسالتكم قريباً.');
  };

  return (
    <section id="contact" className="section-padding bg-ivory-dark">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="inline-block text-gold text-sm tracking-[0.3em] uppercase mb-4">اتصل بنا</span>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-navy mb-6">نحن هنا لمساعدتكم</h2>
          <div className="decoration-line-center mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h3 className="font-[family-name:var(--font-arabic)] text-xl font-semibold text-navy mb-4">معلومات التواصل</h3>
              <p className="text-gray-600">يسعدنا تواصلكم معنا لأي استفسار أو سؤال.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-navy">الموقع</h4>
                  <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-navy">البريد الإلكتروني</h4>
                  <p className="text-gray-600">info@nazzalstore.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-navy">الهاتف</h4>
                  <p className="text-gray-600">+966 50 123 4567</p>
                </div>
              </div>
            </div>
          </div>

          <div className="luxury-card p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-navy mb-2">الاسم</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="luxury-input w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="luxury-input w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-2">الرسالة</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="luxury-input w-full h-32 resize-none"
                  required
                />
              </div>
              <button type="submit" className="btn-gold w-full py-4 text-sm tracking-wider uppercase">
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white pt-20 pb-8">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-6 text-gray-400 leading-relaxed">
              متجركم المفضل للمنتجات الفاخرة والراقية. نقدم أجود المنتجات من أشهر العلامات التجارية العالمية.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6 text-gold">روابط سريعة</h4>
            <ul className="space-y-3">
              {['الرئيسية', 'المتجر', 'قصتنا', 'اتصل بنا'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6 text-gold">خدمة العملاء</h4>
            <ul className="space-y-3">
              {['سياسة الشحن', 'سياسة الاستبدال', 'الأسئلة الشائعة', 'الخصوصية'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6 text-gold">النشرة البريدية</h4>
            <p className="text-gray-400 mb-4">اشتركوا للحصول على آخر العروض وال novedades</p>
            <form className="flex">
              <input
                type="email"
                placeholder="بريدكم الإلكتروني"
                className="flex-1 bg-navy-light border border-gray-700 px-4 py-3 text-white focus:outline-none focus:border-gold"
              />
              <button type="submit" className="btn-gold px-6 py-3 text-sm uppercase">
                اشتراك
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 Nazzal Store. جميع الحقوق محفوظة.</p>
          
          <div className="flex items-center gap-6">
            {['instagram', 'twitter', 'facebook', 'snapchat'].map((social) => (
              <a 
                key={social}
                href="#" 
                className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
              >
                <span className="sr-only">{social}</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-8 opacity-60" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8 opacity-60" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-8 opacity-60" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function QuickViewModal({ product, onClose, onAddToCart }: { 
  product: Product; 
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedImage, setSelectedImage] = useState(0);

  // Get reviews for this product (simulated - using sample reviews)
  const productReviews = reviews.slice(0, 2);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor.name);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white flex items-center justify-center hover:bg-gold hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="grid md:grid-cols-2">
          <div className="bg-ivory-dark">
            <div className="aspect-square overflow-hidden">
              <img 
                src={product.images[selectedImage] || product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 p-4">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      "w-20 h-20 overflow-hidden border-2 transition-colors",
                      selectedImage === i ? "border-gold" : "border-transparent"
                    )}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-8">
            <span className="text-gold text-sm tracking-wider uppercase">{product.category}</span>
            <h3 className="font-[family-name:var(--font-arabic)] text-2xl font-semibold text-navy mt-2">{product.nameAr}</h3>
            <p className="text-gray-500 mt-1">{product.name}</p>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-2xl font-semibold text-navy">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
              )}
            </div>

            <p className="mt-6 text-gray-600 leading-relaxed">{product.description}</p>

            <div className="mt-6">
              <p className="text-sm font-medium text-navy mb-3">المقاس</p>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "px-4 py-2 border transition-colors",
                      selectedSize === size ? "border-gold bg-gold text-navy" : "border-gray-300 hover:border-gold"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-navy mb-3">اللون</p>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center",
                      selectedColor.name === color.name ? "border-gold scale-110" : "border-gray-300"
                    )}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {selectedColor.name === color.name && (
                      <svg className="w-4 h-4" fill="none" stroke={color.hex === '#e8e8e8' ? '#000' : '#fff'} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleAddToCart} className="btn-gold w-full mt-8 py-4 text-sm tracking-wider uppercase">
              أضف إلى السلة
            </button>

            {/* Reviews Section */}
            <div className="mt-8 pt-6 border-t">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i} 
                      className={cn("w-4 h-4", i < Math.floor(product.rating) ? "star-filled" : "star-empty")} 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-gray-500">({product.reviews} تقييم)</span>
              </div>
              
              {/* Sample Reviews */}
              <div className="space-y-4">
                {productReviews.map((review) => (
                  <div key={review.id} className="bg-ivory-dark p-4">
                    <div className="flex items-start gap-3">
                      <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-sm text-navy">{review.name}</h4>
                          <span className="text-xs text-gray-400">{review.date}</span>
                        </div>
                        <div className="flex items-center mt-1">
                          {[...Array(5)].map((_, i) => (
                            <svg 
                              key={i} 
                              className={cn("w-3 h-3", i < review.rating ? "star-filled" : "star-empty")} 
                              fill="currentColor" 
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <p className="text-sm text-gray-600 mt-2">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartSidebar({ isOpen, onClose, cart, onRemove, onCheckout }: {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: number) => void;
  onCheckout: () => void;
}) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <div 
        className={cn(
          "fixed inset-0 bg-navy/50 backdrop-blur-sm z-50 transition-opacity",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      <div className={cn(
        "fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transition-transform duration-300 flex flex-col",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="font-[family-name:var(--font-arabic)] text-xl font-semibold text-navy">سلتك</h2>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center hover:bg-gold/10 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-gray-500">سلتك فارغة</p>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-24 h-24 bg-ivory-dark flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-[family-name:var(--font-arabic)] font-semibold text-navy">{item.nameAr}</h4>
                    <p className="text-sm text-gray-500">{item.selectedSize} / {item.selectedColor}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-semibold text-navy">${item.price}</span>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors text-sm"
                      >
                        إزالة
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t bg-ivory-dark">
            <div className="flex justify-between mb-4">
              <span className="text-gray-600">المجموع</span>
              <span className="text-xl font-semibold text-navy">${total}</span>
            </div>
            <button onClick={onCheckout} className="btn-gold w-full py-4 text-sm tracking-wider uppercase">
              إتمام الشراء
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function CheckoutModal({ isOpen, onClose, cart, onComplete }: {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onComplete: () => void;
}) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', country: '', zip: '',
    cardNumber: '', expiry: '', cvv: '', cardName: ''
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up">
        <div className="sticky top-0 bg-white p-6 border-b flex items-center justify-between">
          <h2 className="font-[family-name:var(--font-arabic)] text-xl font-semibold text-navy">إتمام الشراء</h2>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center hover:bg-gold/10">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-4 p-6 bg-ivory-dark">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                step >= s ? "bg-gold text-navy" : "bg-gray-200 text-gray-500"
              )}>
                {s}
              </div>
              {s < 3 && <div className={cn("w-12 h-0.5 mx-2", step > s ? "bg-gold" : "bg-gray-200")} />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-navy">المعلومات الشخصية</h3>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="الاسم الأول"
                  className="luxury-input"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  required
                />
                <input 
                  type="text" 
                  placeholder="اسم العائلة"
                  className="luxury-input"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  required
                />
              </div>
              <input 
                type="email" 
                placeholder="البريد الإلكتروني"
                className="luxury-input w-full"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
              <input 
                type="tel" 
                placeholder="رقم الهاتف"
                className="luxury-input w-full"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-navy">عنوان التوصيل</h3>
              <input 
                type="text" 
                placeholder="العنوان"
                className="luxury-input w-full"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="المدينة"
                  className="luxury-input"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  required
                />
                <input 
                  type="text" 
                  placeholder="الرمز البريدي"
                  className="luxury-input"
                  value={formData.zip}
                  onChange={(e) => setFormData({...formData, zip: e.target.value})}
                  required
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-navy">بيانات البطاقة</h3>
              <input 
                type="text" 
                placeholder="رقم البطاقة"
                className="luxury-input w-full"
                value={formData.cardNumber}
                onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="تاريخ الانتهاء (MM/YY)"
                  className="luxury-input"
                  value={formData.expiry}
                  onChange={(e) => setFormData({...formData, expiry: e.target.value})}
                  required
                />
                <input 
                  type="text" 
                  placeholder="CVV"
                  className="luxury-input"
                  value={formData.cvv}
                  onChange={(e) => setFormData({...formData, cvv: e.target.value})}
                  required
                />
              </div>
              <input 
                type="text" 
                placeholder="الاسم على البطاقة"
                className="luxury-input w-full"
                value={formData.cardName}
                onChange={(e) => setFormData({...formData, cardName: e.target.value})}
                required
              />
              
              <div className="mt-6 p-4 bg-ivory-dark border-t">
                <div className="flex justify-between text-lg font-semibold">
                  <span>المجموع</span>
                  <span className="text-gold">${total}</span>
                </div>
              </div>
            </div>
          )}

          <button type="submit" className="btn-gold w-full py-4 text-sm tracking-wider uppercase">
            {step === 3 ? 'دفع الآن' : 'التالي'}
          </button>
        </form>
      </div>
    </div>
  );
}

function SuccessModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white max-w-md w-full p-8 text-center animate-fade-in-up">
        <div className="w-20 h-20 mx-auto mb-6 bg-gold/10 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h2 className="font-[family-name:var(--font-arabic)] text-2xl font-semibold text-navy mb-4">شكراً لطلبك!</h2>
        <p className="text-gray-600 mb-6">
          تم تقديم طلبك بنجاح. سنرسل لك رسالة تأكيد قريباً.
        </p>
        
        <button onClick={onClose} className="btn-gold px-10 py-3 text-sm tracking-wider uppercase">
          إغلاق
        </button>
      </div>
    </div>
  );
}

// Main App
export function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const addToCart = (product: Product, size: string, color: string) => {
    const existingItem = cart.find(
      item => item.id === product.id && item.selectedSize === size && item.selectedColor === color
    );

    if (existingItem) {
      setCart(cart.map(item => 
        item.id === existingItem.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1, selectedSize: size, selectedColor: color }]);
    }
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleComplete = () => {
    setIsCheckoutOpen(false);
    setCart([]);
    setIsSuccessOpen(true);
  };

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <Hero />
      <ProductsSection onQuickView={setQuickViewProduct} />
      <AboutSection />
      <ContactSection />
      <Footer />

      {quickViewProduct && (
        <QuickViewModal 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onComplete={handleComplete}
      />

      <SuccessModal 
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
      />
    </div>
  );
}
