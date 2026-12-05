import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  X,
  Menu,
  Sparkles,
  Home as HomeIcon,
  Building2,
  ShieldCheck,
  Copy,
  Send,
  Settings,
  Plus,
  Trash2,
  RotateCcw,
  ExternalLink,
  ChevronRight,
  Eye,
  MessageCircle,
  Users,
  Crown,
  CheckCircle2,
  ChevronDown,
  Compass,
  Feather,
  Gem,
  HeartHandshake,
  Moon,
  Sun
} from 'lucide-react';

// ============================================================================
// DEFAULT CONFIGURATION & ANTI-FABRICATION PLACEHOLDER DATA
// Verified Contact: +91 82529 81279 | Email: ananyaspa3681@gmail.com
// Business Owner can edit all placeholder services & prices live via Editor
// ============================================================================

const STORAGE_KEY = 'ananya_spa_cms_v3';

const DEFAULT_CONFIG = {
  businessName: 'Ananya Day Night Spa & Home Massage Center',
  shortName: 'Ananya Spa',
  email: 'ananyaspa3681@gmail.com',
  addressLine1: 'Unit No. 210A, Bus Stop Area',
  addressLine2: 'Majestic / Chickpet, Bengaluru, Karnataka, India',
  phoneDisplay: '+91 82529 81279',
  phoneDial: '+918252981279',
  whatsappNumber: '918252981279',
  operatingHours: 'Day & Night Appointments · Gentlemen & Ladies Welcome',
  bookingWebhookUrl: '',
  socialLinks: {
    instagram: '',
    facebook: '',
    googleBusiness: ''
  },
  services: [
    {
      id: 'srv-01',
      category: 'In-Spa Day & Night',
      audience: 'Gentlemen & Ladies',
      name: '[Signature Sanctuary Ritual — Placeholder 01]',
      duration: '[Duration TBD · Day / Night]',
      price: '₹ [Price Confirmed Upon Inquiry]',
      description:
        'Customizable placeholder for your signature full-body relaxation ritual at our Majestic / Chickpet sanctuary. Available for both Male and Female guests. Update title, duration, and tariff anytime.',
      image:
        'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=85',
      featured: true
    },
    {
      id: 'srv-02',
      category: 'Home Massage',
      audience: 'Gentlemen & Ladies',
      name: '[Private In-Home Massage Session — Placeholder 02]',
      duration: '[Duration TBD · Bengaluru Home Visit]',
      price: '₹ [Price Confirmed Upon Inquiry]',
      description:
        'Discreet, unhurried home massage service across Bengaluru for both Gentlemen and Ladies—bringing serene 5-star spa hospitality directly to your residence or hotel suite.',
      image:
        'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1400&q=85',
      featured: true
    },
    {
      id: 'srv-03',
      category: 'In-Spa Day & Night',
      audience: 'Gentlemen & Ladies',
      name: '[Warm Stone & Aromatic Essence — Placeholder 03]',
      duration: '[Duration TBD · Private Suite]',
      price: '₹ [Price Confirmed Upon Inquiry]',
      description:
        'Placeholder entry for a tranquil aromatic oil and warm stone relaxation session in our candlelit suites near Majestic & Chickpet. Editable by the business owner.',
      image:
        'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1400&q=85',
      featured: true
    },
    {
      id: 'srv-04',
      category: 'Gentlemen & Ladies',
      audience: 'Gentlemen & Ladies',
      name: '[Day & Night Executive Unwind — Placeholder 04]',
      duration: '[Duration TBD · Day & Night Slots]',
      price: '₹ [Price Confirmed Upon Inquiry]',
      description:
        'Tailored for travelers and professionals seeking calm during late evening or flexible day-night hours. Designed with dedicated hospitality for both Male and Female guests.',
      image:
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=85',
      featured: true
    },
    {
      id: 'srv-05',
      category: 'Home Massage',
      audience: 'Gentlemen & Ladies',
      name: '[Couples or Dual Wellness Ritual — Placeholder 05]',
      duration: '[Duration TBD · In-Spa or Home]',
      price: '₹ [Price Confirmed Upon Inquiry]',
      description:
        'Placeholder listing for synchronized relaxation sessions arranged in private suites or in the comfort of your Bengaluru home. Update specifics once finalized.',
      image:
        'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=85',
      featured: false
    },
    {
      id: 'srv-06',
      category: 'Gentlemen & Ladies',
      audience: 'Gentlemen & Ladies',
      name: '[Head, Neck, Shoulder & Foot Focus — Placeholder 06]',
      duration: '[Duration TBD · Express or Full]',
      price: '₹ [Price Confirmed Upon Inquiry]',
      description:
        'Placeholder for targeted tension-release sessions available for both Male and Female guests. Easily modify title, duration, and pricing via the Owner Editor.',
      image:
        'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85',
      featured: false
    }
  ],
  testimonials: [
    {
      id: 'rev-01',
      guestName: '[Verified Guest Name — Placeholder 01]',
      experienceType: 'In-Spa Sanctuary · Majestic / Chickpet',
      quote:
        '“[Placeholder Guest Impression] Replace this sample review with verified feedback from your guests regarding suite tranquility, hygiene, and warm hospitality.”'
    },
    {
      id: 'rev-02',
      guestName: '[Verified Guest Name — Placeholder 02]',
      experienceType: 'Home Massage Appointment · Bengaluru',
      quote:
        '“[Placeholder Guest Impression] Use this space to highlight authentic client impressions of your punctual home massage service for Gentlemen and Ladies.”'
    },
    {
      id: 'rev-03',
      guestName: '[Verified Guest Name — Placeholder 03]',
      experienceType: 'Night Sanctuary Session · Bengaluru',
      quote:
        '“[Placeholder Guest Impression] Editable testimonial card reserved for confirmed customer experiences at Ananya Day Night Spa.”'
    }
  ],
  faqs: [
    {
      id: 'faq-01',
      question: 'Do you provide spa and home massage services for both Male and Female guests?',
      answer:
        'Yes. Ananya Day Night Spa & Home Massage Center warmly welcomes both Gentlemen (Male guests) and Ladies (Female guests), as well as couples, with dedicated privacy, modesty, and personalized comfort on every session.'
    },
    {
      id: 'faq-02',
      question: 'How do Day & Night appointments and home visits work in Bengaluru?',
      answer:
        'You may reserve a private sanctuary suite at Unit No. 210A, Bus Stop Area, Majestic / Chickpet, or request an in-home massage session across Bengaluru during daytime or evening hours by calling +91 82529 81279 or messaging us on WhatsApp.'
    },
    {
      id: 'faq-03',
      question: 'How can I confirm exact treatment details and pricing before booking?',
      answer:
        'Because each session is tailored to your duration and location preference (in-spa vs. home visit), our concierge shares transparent tariffs directly when you call +91 82529 81279, chat on WhatsApp, or submit our online reservation dossier.'
    },
    {
      id: 'faq-04',
      question: 'What preparation is recommended for an in-home massage booking?',
      answer:
        'Simply choose a quiet, comfortable room at your Bengaluru residence or hotel suite and share your locality and preferred time when booking. Our team coordinates arrival details in advance for a seamless, unhurried experience.'
    }
  ]
};

const BENGALURU_ZONES = [
  'Majestic & Chickpet',
  'MG Road & Brigade Road',
  'Indiranagar & Domlur',
  'Koramangala & HSR Layout',
  'Jayanagar & JP Nagar',
  'Malleshwaram & Rajajinagar',
  'Sadashivanagar & Hebbal',
  'Whitefield & Marathahalli'
];

const GALLERY_ITEMS = [
  {
    id: 'gal-01',
    title: 'Candlelit Private Sanctuary Suite',
    category: 'Treatment Suites',
    caption: 'Warm amber lighting, acoustic stillness, and fresh linens at Unit No. 210A, Majestic / Chickpet.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=85',
    span: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 'gal-02',
    title: 'Aromatic Botanical Elixirs',
    category: 'Ambient Details',
    caption: 'Warm botanical oils curated for unhurried Gentlemen & Ladies sessions.',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=85',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'gal-03',
    title: 'Warm Basalt Stone Preparation',
    category: 'Ambient Details',
    caption: 'Hand-selected smooth stones heated for deep muscular calm.',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'gal-04',
    title: 'Serene Lounge & Reception',
    category: 'Spa Interiors',
    caption: 'Minimalist architectural calm welcoming guests day and night.',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=85',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'gal-05',
    title: 'Dual & Couples Sanctuary Suite',
    category: 'Treatment Suites',
    caption: 'Private suite configured for synchronized relaxation sessions.',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1400&q=85',
    span: 'md:col-span-2 md:row-span-1'
  }
];

// ============================================================================
// ARCHITECTURAL LUXURY BUTTON COMPONENT
// Bespoke double-hairline champagne gold framing, corner filigree & metallic shimmer
// ============================================================================

const LuxuryButton = ({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'gold', // 'gold' | 'obsidian' | 'outline-gold' | 'outline-dark' | 'whatsapp' | 'ghost'
  className = '',
  type = 'button',
  disabled = false,
  icon: Icon,
  ariaLabel
}) => {
  const base =
    'lux-btn relative inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 sm:px-8 py-3.5 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-semibold transition-all duration-500 active:scale-[0.985] disabled:opacity-50 disabled:pointer-events-none select-none overflow-hidden';

  const variants = {
    gold: 'bg-gradient-to-r from-[#B8945E] via-[#DFC496] to-[#B8945E] text-[#0D0C0B] border border-[#F2DFB9] shadow-[0_14px_38px_-8px_rgba(198,168,124,0.55)] hover:shadow-[0_20px_48px_-6px_rgba(223,196,150,0.75)] hover:-translate-y-[1px]',
    obsidian:
      'bg-gradient-to-b from-[#1A1816] to-[#0D0C0B] text-[#FAF8F5] border border-[#C6A87C]/65 hover:border-[#DFC496] hover:text-[#F2DFB9] shadow-[0_14px_34px_-10px_rgba(13,12,11,0.75)] hover:-translate-y-[1px]',
    'outline-gold':
      'bg-[#0D0C0B]/65 backdrop-blur-md text-[#FAF8F5] border border-[#C6A87C]/80 hover:border-[#F2DFB9] hover:bg-[#C6A87C]/20 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.5)] hover:-translate-y-[1px]',
    'outline-dark':
      'bg-white/70 backdrop-blur-sm text-[#11100F] border border-[#11100F]/45 hover:border-[#11100F] hover:bg-[#11100F] hover:text-[#F2DFB9] hover:-translate-y-[1px]',
    whatsapp:
      'bg-gradient-to-b from-[#162018] to-[#0D130E] text-[#FAF8F5] border border-[#25D366]/70 hover:border-[#25D366] hover:shadow-[0_14px_36px_-8px_rgba(37,211,102,0.3)] hover:-translate-y-[1px]',
    ghost:
      'min-h-[44px] px-0 py-1.5 text-[#8C6D3F] hover:text-[#11100F] tracking-[0.24em]'
  };

  const inner = (
    <>
      {variant !== 'ghost' && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] border border-current opacity-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-2 h-2 border-t border-l border-current opacity-65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-2 h-2 border-b border-r border-current opacity-65"
          />
        </>
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5 text-center">
        {Icon && (
          <Icon
            className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
              variant === 'whatsapp' ? 'text-[#25D366]' : ''
            }`}
          />
        )}
        <span>{children}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {inner}
    </button>
  );
};

// ============================================================================
// BESPOKE ARCHITECTURAL LOTUS & 'A' MONOGRAM CREST
// ============================================================================

const AnanyaCrest = ({ className = 'w-11 h-11', stroke = '#C6A87C' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer Chamfered Diamond Ring */}
    <rect
      x="32"
      y="4"
      width="39.6"
      height="39.6"
      transform="rotate(45 32 4)"
      stroke={stroke}
      strokeWidth="1"
      strokeOpacity="0.65"
    />
    <circle
      cx="32"
      cy="32"
      r="22"
      stroke={stroke}
      strokeWidth="0.75"
      strokeOpacity="0.35"
    />
    {/* Lotus Crown Petals */}
    <path
      d="M32 13C29.5 18 29 22 32 26C35 22 34.5 18 32 13Z"
      stroke={stroke}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M32 26C27.5 23 25 19.5 26 15.5C28.5 17.5 30 21 32 26Z"
      stroke={stroke}
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path
      d="M32 26C36.5 23 39 19.5 38 15.5C35.5 17.5 34 21 32 26Z"
      stroke={stroke}
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    {/* Architectural Serif 'A' Monogram */}
    <path
      d="M24 46L32 29L40 46"
      stroke={stroke}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M27.2 40.5H36.8"
      stroke={stroke}
      strokeWidth="1.1"
      strokeLinecap="round"
    />
  </svg>
);

// ============================================================================
// EDITORIAL SECTION HEADER WITH VERTICAL CHAMPAGNE HAIRLINE
// ============================================================================

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false
}) => (
  <div
    className={`max-w-3xl ${
      align === 'center' ? 'mx-auto text-center' : 'text-left'
    } mb-14 md:mb-20`}
  >
    {align === 'center' && (
      <div className="w-[1px] h-10 bg-gradient-to-b from-transparent via-[#C6A87C] to-transparent mx-auto mb-5" />
    )}
    {eyebrow && (
      <p
        className={`uppercase tracking-[0.3em] text-[10px] sm:text-[11px] font-medium mb-4 ${
          dark ? 'text-[#D8BE94]' : 'text-[#8C6D3F]'
        }`}
      >
        {eyebrow}
      </p>
    )}
    <h2
      className={`font-serif text-3xl sm:text-5xl md:text-[54px] font-light leading-[1.1] tracking-tight ${
        dark ? 'text-[#FAF8F5]' : 'text-[#11100F]'
      }`}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        className={`mt-5 text-sm sm:text-base md:text-lg leading-relaxed font-light ${
          dark ? 'text-[#FAF8F5]/75' : 'text-[#5E5A54]'
        }`}
      >
        {subtitle}
      </p>
    )}
  </div>
);

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_CONFIG,
          ...parsed,
          // Ensure verified mobile number is active if previously empty
          phoneDisplay: parsed.phoneDisplay || DEFAULT_CONFIG.phoneDisplay,
          phoneDial: parsed.phoneDial || DEFAULT_CONFIG.phoneDial,
          whatsappNumber: parsed.whatsappNumber || DEFAULT_CONFIG.whatsappNumber
        };
      }
    } catch {
      // Fallback silently
    }
    return DEFAULT_CONFIG;
  });

  const [activePage, setActivePage] = useState('home');
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [ownerEditorOpen, setOwnerEditorOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  // Inject Luxury Fonts (Cinzel, Cormorant Garamond & Montserrat), Shimmer Animations & Metadata
  useEffect(() => {
    document.title = `${config.businessName} | Luxury Spa & Home Massage (Gentlemen & Ladies) · Bengaluru`;

    const linkId = 'ananya-luxury-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap';
      document.head.appendChild(link);
    }

    const styleId = 'ananya-luxury-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.innerHTML = `
        html, body {
          max-width: 100%;
          overflow-x: hidden;
          scroll-behavior: smooth;
          font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #FAF8F5;
          color: #11100F;
          -webkit-font-smoothing: antialiased;
        }
        .font-display {
          font-family: 'Cinzel', Georgia, serif;
        }
        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans {
          font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        /* Architectural Luxury Button Shimmer Sweep */
        .lux-btn::after {
          content: '';
          position: absolute;
          top: 0;
          left: -120%;
          width: 75%;
          height: 100%;
          background: linear-gradient(
            110deg,
            transparent 0%,
            rgba(255, 255, 255, 0.36) 50%,
            transparent 100%
          );
          transform: skewX(-20deg);
          transition: left 0.75s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }
        .lux-btn:hover::after {
          left: 145%;
        }
      `;
      document.head.appendChild(style);
    }
  }, [config.businessName]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota errors
    }
  }, [config]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 4500);
  };

  const navigateTo = (page, serviceName = '') => {
    if (serviceName) {
      setSelectedServiceForBooking(serviceName);
    }
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getWhatsAppHref = (prefillText = '') => {
    const cleanDigits = (config.whatsappNumber || '').replace(/\D/g, '');
    if (!cleanDigits) return null;
    const text = encodeURIComponent(
      prefillText ||
        `Hello ${config.businessName}, I would like to inquire about booking a Day/Night Spa or Home Massage appointment.`
    );
    return `https://wa.me/${cleanDigits}?text=${text}`;
  };

  const handleWhatsAppAction = (prefillText = '') => {
    const href = getWhatsAppHref(prefillText);
    if (href) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      showToast(
        'Please configure WhatsApp digits in Owner Settings or use our Booking Form.'
      );
      navigateTo('book');
    }
  };

  const handleCallAction = () => {
    const cleanPhone = (config.phoneDial || '').replace(/[^\d+]/g, '');
    if (cleanPhone) {
      window.location.href = `tel:${cleanPhone}`;
    } else {
      navigateTo('contact');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Our Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'book', label: 'Book Appointment' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const isHeroTransparent = activePage === 'home' && !isScrolled;

  return (
    <div className="min-h-screen w-full overflow-x-hidden flex flex-col bg-[#FAF8F5] text-[#11100F] selection:bg-[#C6A87C]/30 selection:text-[#11100F]">
      {/* ====================================================================
          TOP ULTRA-LUXURY CONCIERGE ANNOUNCEMENT RIBBON
      ==================================================================== */}
      <div className="bg-[#080706] text-[#E6DEC8] border-b border-[#C6A87C]/30 text-[10px] sm:text-[11px] tracking-[0.22em] uppercase z-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#DFC496] shrink-0" />
            <span className="text-[#DFC496] truncate font-medium">
              Gentlemen &amp; Ladies · 5-Star Day, Night &amp; Home Sanctuary
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${config.phoneDial}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-semibold"
            >
              <Phone className="w-3 h-3 text-[#DFC496]" />
              <span>{config.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline text-white/20">|</span>
            <button
              onClick={() => handleWhatsAppAction()}
              className="hidden md:inline-flex items-center gap-1.5 text-[#25D366] hover:text-white transition-colors font-medium"
            >
              <MessageCircle className="w-3 h-3" />
              <span>WhatsApp Concierge</span>
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
          STICKY LUXURY NAVIGATION BAR
      ==================================================================== */}
      <header
        className={`sticky top-0 inset-x-0 z-40 transition-all duration-500 ${
          isHeroTransparent
            ? 'bg-[#0D0C0B]/90 backdrop-blur-md py-3.5 sm:py-4 border-b border-[#C6A87C]/25'
            : 'bg-[#0D0C0B]/95 backdrop-blur-xl py-3 sm:py-3.5 border-b border-[#C6A87C]/35 shadow-[0_20px_50px_rgba(0,0,0,0.55)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-10 flex items-center justify-between gap-2">
          {/* Bespoke Crest & Brand Signature */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 sm:gap-3.5 text-left group focus:outline-none min-w-0"
            aria-label="Ananya Day Night Spa Home"
          >
            <AnanyaCrest
              className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 transition-transform duration-500 group-hover:scale-105"
              stroke="#DFC496"
            />
            <div className="min-w-0">
              <span className="block font-display text-base sm:text-xl tracking-[0.14em] uppercase text-[#FAF8F5] leading-none truncate">
                {config.shortName}
              </span>
              <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.28em] text-[#C6A87C] mt-1.5 truncate">
                Day &amp; Night · Home Massage
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-7"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`relative py-2 text-[10px] uppercase tracking-[0.24em] transition-colors duration-300 ${
                    active
                      ? 'text-[#DFC496] font-semibold'
                      : 'text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-[#C6A87C] to-[#F2DFB9] transition-all duration-300 ${
                      active ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={`tel:${config.phoneDial}`}
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 border border-[#C6A87C]/45 hover:border-[#DFC496] text-[#F2DFB9] text-[10px] tracking-[0.18em] font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#DFC496]" />
              <span>{config.phoneDisplay}</span>
            </a>

            <button
              onClick={() => handleWhatsAppAction()}
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 bg-[#141E16] border border-[#25D366]/60 hover:border-[#25D366] text-[#FAF8F5] text-[10px] uppercase tracking-[0.2em] font-medium transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={() => setOwnerEditorOpen(true)}
              title="Owner Content & Pricing Editor"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FAF8F5]/65 hover:text-[#DFC496] transition-colors border border-white/10 hover:border-[#C6A87C]/45"
              aria-label="Open Owner Content Editor"
            >
              <Settings className="w-4 h-4" />
            </button>

            <LuxuryButton
              variant="gold"
              onClick={() => navigateTo('book')}
              className="!px-5 !py-2.5 !min-h-[44px]"
            >
              Reserve Now
            </LuxuryButton>
          </div>

          {/* Mobile Compact Header Controls (min 44px touch targets) */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
            <a
              href={`tel:${config.phoneDial}`}
              aria-label={`Call ${config.phoneDisplay}`}
              className="min-w-[44px] min-h-[44px] px-2.5 flex items-center justify-center gap-1.5 bg-[#181715] text-[#D8BE94] border border-[#C6A87C]/50 active:scale-95 transition-transform"
            >
              <Phone className="w-4 h-4 text-[#C6A87C]" />
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.16em]">
                Call
              </span>
            </a>

            <button
              onClick={() => handleWhatsAppAction()}
              aria-label="WhatsApp Concierge"
              className="min-w-[44px] min-h-[44px] px-2.5 flex items-center justify-center gap-1.5 bg-[#161B17] text-[#FAF8F5] border border-[#25D366]/60 active:scale-95 transition-transform"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.16em]">
                WhatsApp
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FAF8F5] hover:text-[#C6A87C] border border-[#C6A87C]/35 focus:outline-none"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Full-Width Ultra-Luxury Obsidian Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#11100F] border-t border-[#C6A87C]/35 px-5 py-7 space-y-6 shadow-2xl max-h-[calc(100vh-76px)] overflow-y-auto animate-fade-up">
            <div className="flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`text-left min-h-[48px] py-3 text-xs uppercase tracking-[0.22em] border-b border-[#C6A87C]/15 flex items-center justify-between ${
                    activePage === item.id
                      ? 'text-[#D8BE94] font-medium'
                      : 'text-[#FAF8F5]/85'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#C6A87C]" />
                </button>
              ))}
            </div>

            {/* Prominent Direct Call, WhatsApp & Booking Actions Inside Mobile Drawer */}
            <div className="pt-1 flex flex-col gap-3">
              <LuxuryButton
                variant="gold"
                onClick={() => navigateTo('book')}
                icon={ArrowRight}
                className="w-full"
              >
                Book Your Appointment
              </LuxuryButton>

              <LuxuryButton
                variant="outline-gold"
                href={`tel:${config.phoneDial}`}
                icon={Phone}
                className="w-full"
              >
                Call Now ({config.phoneDisplay})
              </LuxuryButton>

              <LuxuryButton
                variant="whatsapp"
                onClick={() => handleWhatsAppAction()}
                icon={MessageCircle}
                className="w-full"
              >
                WhatsApp Booking ({config.phoneDisplay})
              </LuxuryButton>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setOwnerEditorOpen(true);
                }}
                className="min-h-[44px] mt-1 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#C6A87C]/80 hover:text-white border border-white/10"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Owner Content &amp; Price Editor</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          MOBILE FIXED BOTTOM ULTRA-LUXURY CONCIERGE BAR (md:hidden)
          One-tap Call Now, WhatsApp Booking & Quick Reserve
      ==================================================================== */}
      <nav
        aria-label="Mobile Quick Concierge Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B0A09]/95 backdrop-blur-xl border-t border-[#C6A87C]/45 shadow-[0_-12px_35px_rgba(0,0,0,0.65)] px-2.5 py-2"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${config.phoneDial}`}
            aria-label={`Call Now ${config.phoneDisplay}`}
            className="min-h-[46px] flex flex-col items-center justify-center gap-0.5 bg-[#181715] border border-[#C6A87C]/50 text-[#FAF8F5] active:scale-95 transition-transform px-1"
          >
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#D8BE94] font-medium">
              <Phone className="w-3.5 h-3.5 text-[#C6A87C]" />
              Call Now
            </span>
            <span className="text-[9px] text-[#FAF8F5]/75 tracking-wider">
              82529 81279
            </span>
          </a>

          <button
            onClick={() => handleWhatsAppAction()}
            aria-label="WhatsApp Booking"
            className="min-h-[46px] flex flex-col items-center justify-center gap-0.5 bg-[#141E16] border border-[#25D366]/65 text-[#FAF8F5] active:scale-95 transition-transform px-1"
          >
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#FAF8F5] font-medium">
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              WhatsApp
            </span>
            <span className="text-[9px] text-[#25D366] tracking-wider">
              Instant Chat
            </span>
          </button>

          <button
            onClick={() => navigateTo('book')}
            aria-label="Book Appointment"
            className="min-h-[46px] flex flex-col items-center justify-center gap-0.5 bg-gradient-to-r from-[#C6A87C] via-[#D8BE94] to-[#C6A87C] text-[#11100F] border border-[#E5CFA8] active:scale-95 transition-transform px-1"
          >
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] font-semibold">
              Book Now
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <span className="text-[9px] text-[#11100F]/80 tracking-wider">
              Day &amp; Night
            </span>
          </button>
        </div>
      </nav>

      {/* ====================================================================
          DESKTOP FLOATING ULTRA-LUXURY WHATSAPP & CALL CONCIERGE DOCK
      ==================================================================== */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-3">
        <a
          href={`tel:${config.phoneDial}`}
          aria-label={`Call ${config.phoneDisplay}`}
          className="inline-flex items-center gap-2.5 min-h-[48px] bg-[#11100F]/95 hover:bg-[#1E1C19] text-[#FAF8F5] border border-[#C6A87C]/55 px-5 py-3 shadow-[0_14px_35px_rgba(0,0,0,0.45)] transition-all duration-300"
        >
          <Phone className="w-4 h-4 text-[#C6A87C]" />
          <span className="text-[11px] uppercase tracking-[0.18em]">
            Call {config.phoneDisplay}
          </span>
        </a>

        <button
          onClick={() => handleWhatsAppAction()}
          aria-label="Chat via WhatsApp Concierge"
          className="lux-btn relative group flex items-center gap-3 min-h-[48px] bg-gradient-to-r from-[#11100F] to-[#1D1B18] text-[#FAF8F5] border border-[#25D366]/70 px-5 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.5)] transition-all duration-300 overflow-hidden"
        >
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          <MessageCircle className="w-4 h-4 text-[#25D366]" />
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#E6DEC8] group-hover:text-white">
            WhatsApp Concierge
          </span>
        </button>
      </div>

      {/* ====================================================================
          DARK-ROOM LIGHTBOX MODAL FOR GALLERY
      ==================================================================== */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0B0A09]/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#161513] border border-[#C6A87C]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-[#11100F]/85 text-[#FAF8F5] hover:text-[#C6A87C] flex items-center justify-center border border-[#C6A87C]/40"
                aria-label="Close gallery preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C6A87C]/20">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#C6A87C]">
                  {lightboxItem.category}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] mt-1">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#FAF8F5]/70 mt-1 font-light">
                  {lightboxItem.caption}
                </p>
              </div>
              <LuxuryButton
                variant="gold"
                onClick={() => {
                  setLightboxItem(null);
                  navigateTo('book');
                }}
                icon={ArrowRight}
              >
                Reserve Suite
              </LuxuryButton>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          OWNER CONTENT & PLACEHOLDER EDITOR DRAWER
      ==================================================================== */}
      {ownerEditorOpen && (
        <OwnerEditorDrawer
          config={config}
          setConfig={setConfig}
          onClose={() => setOwnerEditorOpen(false)}
          onReset={() => {
            setConfig(DEFAULT_CONFIG);
            localStorage.removeItem(STORAGE_KEY);
            showToast('Restored default luxury template with verified mobile.');
          }}
        />
      )}

      {/* ====================================================================
          TOAST NOTIFICATION BANNER
      ==================================================================== */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#11100F] text-[#E6DEC8] border border-[#C6A87C] px-5 py-3 text-xs tracking-[0.14em] shadow-2xl"
        >
          {toastMessage}
        </div>
      )}

      {/* ====================================================================
          MAIN ACTIVE PAGE ROUTER
      ==================================================================== */}
      <main className="flex-1 w-full">
        {activePage === 'home' && (
          <HomePage
            config={config}
            navigateTo={navigateTo}
            handleCallAction={handleCallAction}
            handleWhatsAppAction={handleWhatsAppAction}
          />
        )}
        {activePage === 'about' && (
          <AboutPage
            config={config}
            navigateTo={navigateTo}
            handleWhatsAppAction={handleWhatsAppAction}
          />
        )}
        {activePage === 'services' && (
          <ServicesPage
            config={config}
            navigateTo={navigateTo}
            openEditor={() => setOwnerEditorOpen(true)}
          />
        )}
        {activePage === 'gallery' && (
          <GalleryPage
            navigateTo={navigateTo}
            onSelectImage={(item) => setLightboxItem(item)}
          />
        )}
        {activePage === 'book' && (
          <BookAppointmentPage
            config={config}
            preselectedService={selectedServiceForBooking}
            handleCallAction={handleCallAction}
            handleWhatsAppAction={handleWhatsAppAction}
            showToast={showToast}
          />
        )}
        {activePage === 'contact' && (
          <ContactPage
            config={config}
            handleCallAction={handleCallAction}
            handleWhatsAppAction={handleWhatsAppAction}
            showToast={showToast}
          />
        )}
      </main>

      {/* ====================================================================
          5-STAR EDITORIAL FOOTER (Includes pb-24 md:pb-0 for mobile bar clearance)
      ==================================================================== */}
      <footer className="bg-[#0B0A09] text-[#FAF8F5] border-t border-[#C6A87C]/30 pb-24 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-4">
                <AnanyaCrest className="w-12 h-12 shrink-0" stroke="#C6A87C" />
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl tracking-wide text-[#FAF8F5]">
                    {config.businessName}
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#C6A87C] mt-1">
                    Gentlemen &amp; Ladies Sanctuary · Bengaluru
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#FAF8F5]/70 leading-relaxed font-light max-w-md">
                An ultra-luxury sanctuary in Majestic / Chickpet, Bengaluru,
                curating private day &amp; night spa suites and discreet in-home
                massage experiences tailored for both Male and Female guests.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <LuxuryButton
                  variant="gold"
                  onClick={() => navigateTo('book')}
                  className="!px-5 !py-3"
                >
                  Book Appointment
                </LuxuryButton>
                <LuxuryButton
                  variant="outline-gold"
                  onClick={() => handleWhatsAppAction()}
                  className="!px-5 !py-3"
                >
                  WhatsApp {config.phoneDisplay}
                </LuxuryButton>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-3 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6A87C]">
                Sanctuary Pages
              </p>
              <ul className="space-y-3 text-sm text-[#FAF8F5]/75 font-light">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => navigateTo(item.id)}
                      className="hover:text-[#D8BE94] transition-colors inline-flex items-center gap-2"
                    >
                      <span className="w-1.5 h-[1px] bg-[#C6A87C]" />
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Concierge Column */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6A87C]">
                Bengaluru Concierge
              </p>
              <div className="space-y-4 text-sm text-[#FAF8F5]/80 font-light">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C6A87C] shrink-0 mt-1" />
                  <span>
                    {config.addressLine1}, {config.addressLine2}
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C6A87C] shrink-0" />
                  <a
                    href={`tel:${config.phoneDial}`}
                    className="text-[#E6DEC8] hover:text-white font-medium tracking-wide"
                  >
                    {config.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C6A87C] shrink-0" />
                  <a
                    href={`mailto:${config.email}`}
                    className="hover:text-[#D8BE94] transition-colors"
                  >
                    {config.email}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-[#C6A87C] shrink-0" />
                  <span>Services Available for Both Male &amp; Female Guests</span>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F5]/50">
            <p>
              © {new Date().getFullYear()} {config.businessName}. All rights
              reserved.
            </p>
            <button
              onClick={() => setOwnerEditorOpen(true)}
              className="inline-flex items-center gap-2 text-[#C6A87C] hover:text-white transition-colors uppercase tracking-[0.18em] text-[10px]"
            >
              <Settings className="w-3.5 h-3.5" />
              Owner Content &amp; Price Editor
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// PAGE 1: ULTRA-LUXURY HOME PAGE
// ============================================================================

function HomePage({
  config,
  navigateTo,
  handleCallAction,
  handleWhatsAppAction
}) {
  const featuredServices = config.services.filter((s) => s.featured).slice(0, 4);

  return (
    <div>
      {/* FULL-BLEED 5-STAR EDITORIAL HERO */}
      <section className="relative min-h-[94vh] flex items-center justify-center bg-[#0B0A09] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2000&q=85"
          alt="Candlelit luxury sanctuary at Ananya Day Night Spa & Home Massage Center"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0A09]/85 via-[#11100F]/55 to-[#0B0A09]/95" />

        {/* Subtle Architectural Gold Frame Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C6A87C]/20"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-24 text-center animate-fade-up">
          <div className="flex justify-center mb-6">
            <AnanyaCrest className="w-16 h-16" stroke="#D8BE94" />
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-[#C6A87C]/40 bg-[#11100F]/60 backdrop-blur-sm mb-6">
            <Crown className="w-3.5 h-3.5 text-[#C6A87C]" />
            <span className="uppercase tracking-[0.28em] text-[10px] sm:text-[11px] text-[#E6DEC8]">
              Gentlemen &amp; Ladies Sanctuary · Day, Night &amp; Home Service
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-[76px] font-light text-[#FAF8F5] leading-[1.06] tracking-tight">
            Experience Luxury.
            <span className="block italic text-[#D8BE94] mt-1">
              Embrace Wellness.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl mx-auto text-base sm:text-lg text-[#FAF8F5]/80 font-light leading-relaxed">
            Welcome to <strong className="font-normal text-[#FAF8F5]">{config.businessName}</strong> in Majestic / Chickpet, Bengaluru—curating private day &amp; night spa suites and discreet in-home massage experiences tailored for both{' '}
            <span className="text-[#E6DEC8] underline decoration-[#C6A87C]/50 underline-offset-4">
              Male &amp; Female guests
            </span>
            .
          </p>
          {/* Ultra-Luxury Primary, Call & WhatsApp CTAs */}
          <div className="mt-9 sm:mt-10 grid grid-cols-1 sm:flex sm:flex-wrap items-center justify-center gap-3.5 sm:gap-4 max-w-3xl mx-auto">
            <LuxuryButton
              variant="gold"
              onClick={() => navigateTo('book')}
              icon={ArrowRight}
              className="w-full sm:w-auto"
            >
              Book Your Appointment
            </LuxuryButton>

            <LuxuryButton
              variant="outline-gold"
              href={`tel:${config.phoneDial}`}
              icon={Phone}
              className="w-full sm:w-auto"
            >
              Call {config.phoneDisplay}
            </LuxuryButton>

            <LuxuryButton
              variant="whatsapp"
              onClick={() => handleWhatsAppAction()}
              icon={MessageCircle}
              className="w-full sm:w-auto"
            >
              WhatsApp Now
            </LuxuryButton>
          </div>

          <div className="mt-6">
            <button
              onClick={() => navigateTo('services')}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 text-[11px] uppercase tracking-[0.24em] text-[#D8BE94] hover:text-white transition-colors"
            >
              <span>Explore Our Services</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4-PILLAR ULTRA-LUXURY TRUST & UNISEX SANCTUARY BAR */}
      <section className="bg-[#11100F] border-y border-[#C6A87C]/30 text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border-l border-[#C6A87C]/40 pl-5">
              <Users className="w-5 h-5 text-[#C6A87C] mb-3" />
              <h2 className="font-serif text-2xl text-[#FAF8F5]">
                Gentlemen &amp; Ladies
              </h2>
              <p className="text-xs text-[#FAF8F5]/70 mt-1.5 leading-relaxed font-light">
                Dedicated wellness &amp; massage hospitality tailored for both
                Male and Female guests.
              </p>
            </div>

            <div className="border-l border-[#C6A87C]/40 pl-5">
              <Clock className="w-5 h-5 text-[#C6A87C] mb-3" />
              <h2 className="font-serif text-2xl text-[#FAF8F5]">
                Day &amp; Night Scheduling
              </h2>
              <p className="text-xs text-[#FAF8F5]/70 mt-1.5 leading-relaxed font-light">
                Flexible daytime and late-evening appointment windows designed
                around your schedule.
              </p>
            </div>

            <div className="border-l border-[#C6A87C]/40 pl-5">
              <HomeIcon className="w-5 h-5 text-[#C6A87C] mb-3" />
              <h2 className="font-serif text-2xl text-[#FAF8F5]">
                In-Spa &amp; Home Visits
              </h2>
              <p className="text-xs text-[#FAF8F5]/70 mt-1.5 leading-relaxed font-light">
                Visit Unit No. 210A, Majestic / Chickpet or request discreet
                home service across Bengaluru.
              </p>
            </div>

            <div className="border-l border-[#C6A87C]/40 pl-5">
              <ShieldCheck className="w-5 h-5 text-[#C6A87C] mb-3" />
              <h2 className="font-serif text-2xl text-[#FAF8F5]">
                Privacy &amp; Serenity
              </h2>
              <p className="text-xs text-[#FAF8F5]/70 mt-1.5 leading-relaxed font-light">
                Crisp linens, sanitized suites, and unhurried personal care on
                every visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED GENTLEMEN & LADIES EDITORIAL SHOWCASE */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="uppercase tracking-[0.28em] text-[11px] text-[#8C6D3F] font-medium">
              Inclusive 5-Star Hospitality
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#11100F] leading-[1.12]">
              Bespoke Sanctuary &amp; Home Care for Both{' '}
              <span className="italic text-[#8C6D3F]">Gentlemen &amp; Ladies</span>
            </h2>
            <p className="text-base text-[#5E5A54] leading-relaxed font-light">
              At {config.businessName}, we extend refined, respectful wellness
              experiences to both Male and Female guests. Whether you unwind in
              our candlelit suites in Majestic / Chickpet or book a private home
              massage anywhere in Bengaluru, every appointment is customized to
              your comfort.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 bg-white border border-[#C6A87C]/35">
                <p className="font-serif text-xl text-[#11100F]">
                  For Gentlemen
                </p>
                <p className="text-xs text-[#5E5A54] mt-1.5 leading-relaxed font-light">
                  Executive relaxation, travel recovery, and full-body unwinding
                  in-spa or at home.
                </p>
              </div>
              <div className="p-5 bg-white border border-[#C6A87C]/35">
                <p className="font-serif text-xl text-[#11100F]">For Ladies</p>
                <p className="text-xs text-[#5E5A54] mt-1.5 leading-relaxed font-light">
                  Serene, private spa suites and discreet in-home wellness
                  sessions with complete comfort.
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <LuxuryButton
                variant="obsidian"
                onClick={() => navigateTo('book')}
                icon={ArrowRight}
              >
                Schedule Private Session
              </LuxuryButton>
              <LuxuryButton
                variant="outline-dark"
                onClick={() => handleWhatsAppAction()}
              >
                Inquire on WhatsApp
              </LuxuryButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative p-3 sm:p-4 border border-[#C6A87C]/45 bg-white shadow-[0_24px_60px_-20px_rgba(17,16,15,0.2)]">
              <div className="aspect-[4/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=85"
                  alt="Luxury spa linen and aromatic oils for Gentlemen and Ladies"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-2 py-1 text-xs text-[#5E5A54]">
                <span className="uppercase tracking-[0.2em] text-[10px] text-[#8C6D3F]">
                  Majestic / Chickpet · Bengaluru
                </span>
                <span className="font-serif italic text-base text-[#11100F]">
                  Day &amp; Night Concierge: {config.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SPA SERVICES */}
      <section className="bg-[#F2EDE4] py-20 md:py-28 px-4 sm:px-6 lg:px-10 border-y border-[#C6A87C]/30">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Curated Offerings"
            title="Sanctuary Rituals & Home Sessions"
            subtitle="Editable service showcase for Male & Female guests. Exact treatment names and tariffs can be confirmed or updated anytime by the business owner."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="group bg-[#FAF8F5] border border-[#C6A87C]/35 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:border-[#C6A87C] hover:shadow-[0_25px_55px_-15px_rgba(17,16,15,0.14)]"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#11100F]">
                    <img
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-95"
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="bg-[#11100F]/90 backdrop-blur-sm text-[#D8BE94] border border-[#C6A87C]/40 text-[10px] uppercase tracking-[0.2em] px-3 py-1.5">
                        {service.category}
                      </span>
                      <span className="bg-[#FAF8F5]/95 backdrop-blur-sm text-[#11100F] border border-[#C6A87C]/40 text-[10px] uppercase tracking-[0.18em] px-3 py-1.5">
                        {service.audience}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-9 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-[#8C6D3F]">
                      <span>{service.duration}</span>
                      <span className="font-medium">{service.price}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#11100F] font-normal">
                      {service.name}
                    </h3>
                    <p className="text-sm text-[#5E5A54] leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-9 pb-7 pt-5 border-t border-[#C6A87C]/20 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <LuxuryButton
                      variant="ghost"
                      onClick={() => navigateTo('services')}
                    >
                      Full Menu Details
                    </LuxuryButton>
                    <LuxuryButton
                      variant="obsidian"
                      onClick={() => navigateTo('book', service.name)}
                      icon={ArrowRight}
                      className="!px-5 !py-3"
                    >
                      Reserve Ritual
                    </LuxuryButton>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <a
                      href={`tel:${config.phoneDial}`}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 border border-[#C6A87C]/45 text-[10px] uppercase tracking-[0.16em] text-[#11100F] hover:bg-[#11100F] hover:text-[#FAF8F5] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#8C6D3F]" />
                      <span>Call Direct</span>
                    </a>
                    <button
                      onClick={() =>
                        handleWhatsAppAction(
                          `Hello ${config.businessName}, I would like to book: ${service.name}`
                        )
                      }
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 border border-[#25D366]/55 bg-[#11100F] text-[10px] uppercase tracking-[0.16em] text-[#FAF8F5] hover:border-[#25D366] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <LuxuryButton
              variant="outline-dark"
              onClick={() => navigateTo('services')}
              icon={ChevronRight}
            >
              Explore Complete Service Directory
            </LuxuryButton>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ANANYA SPA? */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative p-3 border border-[#C6A87C]/40 bg-white">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=85"
                  alt="Refined wellness suite interior at Ananya Spa"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="The Ananya Standard"
              title="Why Discerning Guests Choose Ananya"
              subtitle="Crafted around the pace of Bengaluru—offering a quiet sanctuary near Majestic & Chickpet as well as discreet home appointments."
            />

            <div className="space-y-7">
              {[
                {
                  num: '01',
                  title: 'Tailored for Both Male & Female Guests',
                  desc: 'Inclusive, respectful hospitality designed around individual comfort, modesty, and personal preference—whether visiting solo or as a couple.'
                },
                {
                  num: '02',
                  title: 'Sanctuary Suites & Bengaluru Home Service',
                  desc: 'Experience our serene suites at Unit No. 210A, Majestic / Chickpet, or invite our home massage service directly to your residence or hotel.'
                },
                {
                  num: '03',
                  title: 'Day & Night Appointment Availability',
                  desc: 'Flexible scheduling across daytime and night hours to accommodate business travelers, residents, and evening schedules.'
                },
                {
                  num: '04',
                  title: 'Direct Concierge Access on +91 82529 81279',
                  desc: 'Speak or message directly with our reservation desk via phone, WhatsApp, or email for transparent, unhurried coordination.'
                }
              ].map((pillar) => (
                <div
                  key={pillar.num}
                  className="flex items-start gap-6 pb-6 border-b border-[#C6A87C]/25 last:border-none"
                >
                  <span className="font-serif text-3xl text-[#8C6D3F] italic">
                    {pillar.num}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl text-[#11100F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5E5A54] leading-relaxed font-light">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GUEST IMPRESSIONS (EDITABLE PLACEHOLDERS) */}
      <section className="bg-[#161513] text-[#FAF8F5] py-20 md:py-28 px-4 sm:px-6 lg:px-10 border-t border-[#C6A87C]/25">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            dark
            eyebrow="Guest Impressions"
            title="Reflections of Quiet Renewal"
            subtitle="Editable guest impression cards reserved for verified customer feedback."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {config.testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-[#11100F] border border-[#C6A87C]/30 p-8 sm:p-9 flex flex-col justify-between"
              >
                <p className="font-serif italic text-xl text-[#E6DEC8] leading-relaxed">
                  {item.quote}
                </p>
                <div className="mt-8 pt-5 border-t border-white/10">
                  <p className="text-sm font-medium text-[#FAF8F5]">
                    {item.guestName}
                  </p>
                  <p className="text-xs text-[#C6A87C] mt-1">
                    {item.experienceType}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENGALURU HOME-VISIT COVERAGE & SANCTUARY ETIQUETTE FAQ */}
      <SanctuaryEtiquetteAndZones
        config={config}
        navigateTo={navigateTo}
        handleWhatsAppAction={handleWhatsAppAction}
      />

      {/* BENGALURU LOCATION & DIRECT CONCIERGE BANNER */}
      <section className="bg-[#0B0A09] text-[#FAF8F5] py-20 md:py-24 border-t border-[#C6A87C]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="uppercase tracking-[0.28em] text-[11px] text-[#C6A87C]">
                Majestic / Chickpet · Bengaluru
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-light leading-tight">
                Reserve Your Sanctuary or Home Session
              </h2>
              <p className="text-sm text-[#FAF8F5]/75 leading-relaxed font-light">
                Located at {config.addressLine1}, {config.addressLine2}. Reach
                our concierge anytime by phone, WhatsApp, or online reservation.
              </p>

              <div className="space-y-3.5 pt-2 text-sm text-[#FAF8F5]/85">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C6A87C] shrink-0 mt-1" />
                  <span>
                    {config.addressLine1}, {config.addressLine2}
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C6A87C] shrink-0" />
                  <a
                    href={`tel:${config.phoneDial}`}
                    className="text-[#D8BE94] font-medium hover:underline"
                  >
                    {config.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C6A87C] shrink-0" />
                  <a
                    href={`mailto:${config.email}`}
                    className="hover:text-[#D8BE94] underline underline-offset-4"
                  >
                    {config.email}
                  </a>
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-3.5">
                <LuxuryButton
                  variant="gold"
                  onClick={() => navigateTo('book')}
                  icon={ArrowRight}
                >
                  Book Appointment
                </LuxuryButton>
                <LuxuryButton
                  variant="outline-gold"
                  onClick={handleCallAction}
                  icon={Phone}
                >
                  Call {config.phoneDisplay}
                </LuxuryButton>
                <LuxuryButton
                  variant="outline-gold"
                  onClick={() => handleWhatsAppAction()}
                  icon={MessageCircle}
                >
                  WhatsApp
                </LuxuryButton>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="w-full h-[380px] sm:h-[430px] border border-[#C6A87C]/40 overflow-hidden bg-[#161513] p-2">
                <iframe
                  title="Ananya Day Night Spa & Home Massage Center Location - Majestic Chickpet Bengaluru"
                  src="https://maps.google.com/maps?q=Majestic%20Chickpet%20Bus%20Stop%20Bengaluru%20Karnataka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// PAGE 2: ABOUT US
// ============================================================================

function AboutPage({ config, navigateTo, handleWhatsAppAction }) {
  return (
    <div>
      <section className="bg-[#0B0A09] text-[#FAF8F5] py-24 md:py-32 px-4 sm:px-6 lg:px-10 border-b border-[#C6A87C]/30">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <div className="flex justify-center mb-5">
            <AnanyaCrest className="w-12 h-12" stroke="#C6A87C" />
          </div>
          <p className="uppercase tracking-[0.3em] text-[11px] text-[#C6A87C] mb-4">
            Our Story &amp; Sanctuary Ethos
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light leading-tight">
            Stillness in the Heart of Bengaluru
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#FAF8F5]/75 font-light leading-relaxed max-w-2xl mx-auto">
            {config.businessName} was envisioned as an ultra-calm refuge
            amidst the vibrant pulse of Majestic and Chickpet—offering private
            day &amp; night spa suites and discreet home massage sessions for
            both Male and Female guests.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="uppercase tracking-[0.28em] text-[11px] text-[#8C6D3F]">
              Brand Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#11100F] leading-tight">
              Unhurried Hospitality for Gentlemen &amp; Ladies
            </h2>
            <p className="text-base text-[#5E5A54] leading-relaxed font-light">
              True relaxation begins the moment noise and urgency fade. Whether
              you visit our sanctuary at {config.addressLine1},{' '}
              {config.addressLine2}, or schedule an in-home session anywhere in
              Bengaluru, every detail is shaped around privacy, cleanliness, and
              attentive care for both Male and Female guests.
            </p>
            <p className="text-base text-[#5E5A54] leading-relaxed font-light">
              With flexible Day &amp; Night scheduling and direct concierge
              coordination at{' '}
              <a
                href={`tel:${config.phoneDial}`}
                className="text-[#8C6D3F] font-medium hover:underline"
              >
                {config.phoneDisplay}
              </a>
              , your wellness ritual adapts seamlessly to your day.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <LuxuryButton
                variant="gold"
                onClick={() => navigateTo('services')}
                icon={ArrowRight}
              >
                Explore Services
              </LuxuryButton>
              <LuxuryButton
                variant="outline-dark"
                onClick={() => handleWhatsAppAction()}
              >
                WhatsApp Concierge
              </LuxuryButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-3 border border-[#C6A87C]/40 bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1400&q=85"
                  alt="Serene spa relaxation suite"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F2EDE4] py-20 md:py-24 px-4 sm:px-6 lg:px-10 border-y border-[#C6A87C]/30">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Two Signature Formats"
            title="Sanctuary Suites & In-Home Appointments"
            subtitle="Designed to serve Male and Female guests wherever stillness is most convenient."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FAF8F5] border border-[#C6A87C]/40 p-8 sm:p-10 space-y-5">
              <Building2 className="w-7 h-7 text-[#8C6D3F]" />
              <h3 className="font-serif text-3xl text-[#11100F]">
                The Majestic / Chickpet Sanctuary
              </h3>
              <p className="text-sm text-[#5E5A54] leading-relaxed font-light">
                Situated at {config.addressLine1}, near the Bus Stop area in
                Majestic / Chickpet, our center features private, candlelit
                suites with soft acoustics and dedicated hospitality for both
                Gentlemen and Ladies.
              </p>
              <LuxuryButton
                variant="obsidian"
                onClick={() => navigateTo('book')}
                icon={ArrowRight}
              >
                Reserve Sanctuary Suite
              </LuxuryButton>
            </div>

            <div className="bg-[#FAF8F5] border border-[#C6A87C]/40 p-8 sm:p-10 space-y-5">
              <HomeIcon className="w-7 h-7 text-[#8C6D3F]" />
              <h3 className="font-serif text-3xl text-[#11100F]">
                Discreet Bengaluru Home Massage
              </h3>
              <p className="text-sm text-[#5E5A54] leading-relaxed font-light">
                Prefer the privacy of your residence or hotel suite? Request an
                in-home massage appointment for Male or Female guests across
                Bengaluru during day or night hours.
              </p>
              <LuxuryButton
                variant="obsidian"
                onClick={() => navigateTo('book')}
                icon={ArrowRight}
              >
                Request Home Appointment
              </LuxuryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// PAGE 3: OUR SERVICES
// ============================================================================

function ServicesPage({ config, navigateTo, openEditor }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const whatsappClean = (config.whatsappNumber || '918252981279').replace(/\D/g, '');
  const categories = [
    'All',
    ...Array.from(new Set(config.services.map((s) => s.category)))
  ];

  const filteredServices =
    selectedCategory === 'All'
      ? config.services
      : config.services.filter((s) => s.category === selectedCategory);

  return (
    <div>
      <section className="bg-[#0B0A09] text-[#FAF8F5] py-24 px-4 sm:px-6 lg:px-10 border-b border-[#C6A87C]/30">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <p className="uppercase tracking-[0.3em] text-[11px] text-[#C6A87C] mb-4">
            Gentlemen &amp; Ladies Wellness Menu
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light">
            Our Services &amp; Rituals
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#FAF8F5]/75 font-light max-w-2xl mx-auto leading-relaxed">
            Available for both Male and Female guests in-spa (Day &amp; Night)
            or via home massage. Placeholder titles and prices below can be
            updated anytime by management.
          </p>
          <div className="mt-7">
            <LuxuryButton
              variant="outline-gold"
              onClick={openEditor}
              icon={Settings}
              className="!px-5 !py-2.5"
            >
              Owner: Edit Services &amp; Prices
            </LuxuryButton>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 text-[11px] uppercase tracking-[0.2em] transition-all border ${
                selectedCategory === cat
                  ? 'bg-[#11100F] text-[#D8BE94] border-[#C6A87C]'
                  : 'bg-white text-[#5E5A54] border-[#C6A87C]/35 hover:border-[#11100F] hover:text-[#11100F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group bg-white border border-[#C6A87C]/35 flex flex-col justify-between overflow-hidden hover:border-[#C6A87C] hover:shadow-[0_22px_50px_-15px_rgba(17,16,15,0.12)] transition-all duration-500"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#11100F]">
                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="bg-[#11100F]/90 text-[#D8BE94] text-[10px] uppercase tracking-[0.2em] px-3 py-1 border border-[#C6A87C]/30">
                      {service.category}
                    </span>
                    <span className="bg-[#FAF8F5]/95 text-[#11100F] text-[10px] uppercase tracking-[0.18em] px-3 py-1 border border-[#C6A87C]/30">
                      {service.audience}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-2.5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D3F]">
                    {service.duration}
                  </p>
                  <h3 className="font-serif text-2xl text-[#11100F]">
                    {service.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E5A54] leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-7 pt-4 border-t border-[#F2EDE4] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#5E5A54]">
                    Tariff
                  </span>
                  <span className="text-sm font-medium text-[#8C6D3F]">
                    {service.price}
                  </span>
                </div>
                <LuxuryButton
                  variant="gold"
                  onClick={() => navigateTo('book', service.name)}
                  icon={ArrowRight}
                  className="w-full"
                >
                  Book Now
                </LuxuryButton>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${config.phoneDial}`}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 border border-[#C6A87C]/45 text-[10px] uppercase tracking-[0.16em] text-[#11100F] hover:bg-[#11100F] hover:text-[#FAF8F5] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8C6D3F]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                      `Hello ${config.businessName}, I would like to book: ${service.name}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-[#11100F] border border-[#25D366]/60 text-[10px] uppercase tracking-[0.16em] text-[#FAF8F5] hover:border-[#25D366] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// PAGE 4: GALLERY
// ============================================================================

function GalleryPage({ navigateTo, onSelectImage }) {
  const [filter, setFilter] = useState('All');
  const categories = [
    'All',
    'Treatment Suites',
    'Spa Interiors',
    'Ambient Details'
  ];

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <div>
      <section className="bg-[#0B0A09] text-[#FAF8F5] py-24 px-4 sm:px-6 lg:px-10 border-b border-[#C6A87C]/30">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <p className="uppercase tracking-[0.3em] text-[11px] text-[#C6A87C] mb-4">
            Visual Atmosphere
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light">
            The Sanctuary Lookbook
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#FAF8F5]/75 font-light max-w-2xl mx-auto">
            A glimpse into our warm candlelit aesthetics, serene treatment
            suites, and tactile wellness details.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-3 text-[11px] uppercase tracking-[0.2em] border transition-colors ${
                filter === cat
                  ? 'bg-[#11100F] text-[#D8BE94] border-[#C6A87C]'
                  : 'bg-white text-[#5E5A54] border-[#C6A87C]/35 hover:border-[#11100F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[290px]">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectImage(item)}
              className={`group relative overflow-hidden bg-[#11100F] border border-[#C6A87C]/35 text-left focus:outline-none ${
                filter === 'All' ? item.span : 'md:col-span-1 md:row-span-1'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#11100F]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#D8BE94]">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#FAF8F5] mt-1">
                    {item.title}
                  </h3>
                </div>
                <span className="w-10 h-10 bg-[#11100F]/80 border border-[#C6A87C]/50 flex items-center justify-center text-[#FAF8F5] group-hover:bg-[#C6A87C] group-hover:text-[#11100F] transition-colors">
                  <Eye className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16 text-center">
          <LuxuryButton
            variant="gold"
            onClick={() => navigateTo('book')}
            icon={ArrowRight}
          >
            Reserve Your Experience
          </LuxuryButton>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// REUSABLE SECTION: BENGALURU HOME COVERAGE & SANCTUARY ETIQUETTE FAQ
// ============================================================================

function SanctuaryEtiquetteAndZones({
  config,
  navigateTo,
  handleWhatsAppAction
}) {
  const [openFaqId, setOpenFaqId] = useState(config.faqs?.[0]?.id || 'faq-01');

  return (
    <section className="bg-[#FAF8F5] py-20 md:py-28 px-4 sm:px-6 lg:px-10 border-t border-[#C6A87C]/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Bengaluru Home Massage Coverage */}
        <div className="lg:col-span-5 space-y-6">
          <p className="uppercase tracking-[0.28em] text-[10px] sm:text-[11px] text-[#8C6D3F] font-semibold">
            Bengaluru Concierge Reach
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#11100F] leading-[1.12]">
            Sanctuary &amp; Home Visits Across Bengaluru
          </h2>
          <p className="text-sm sm:text-base text-[#5E5A54] leading-relaxed font-light">
            In addition to our candlelit suites at{' '}
            <strong className="font-medium text-[#11100F]">
              {config.addressLine1}, Majestic / Chickpet
            </strong>
            , we coordinate discreet Day &amp; Night home massage appointments
            for both Male and Female guests across major Bengaluru neighborhoods.
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            {BENGALURU_ZONES.map((zone) => (
              <div
                key={zone}
                className="flex items-center gap-2 px-3.5 py-2.5 bg-white border border-[#C6A87C]/35 text-xs text-[#11100F]"
              >
                <Compass className="w-3.5 h-3.5 text-[#8C6D3F] shrink-0" />
                <span className="truncate">{zone}</span>
              </div>
            ))}
          </div>

          <div className="p-6 bg-[#11100F] text-[#FAF8F5] border border-[#C6A87C]/40 space-y-4">
            <div className="flex items-center gap-3 text-[#DFC496]">
              <Sun className="w-4 h-4" />
              <Moon className="w-4 h-4" />
              <span className="text-[10px] uppercase tracking-[0.24em]">
                Flexible Day &amp; Night Windows
              </span>
            </div>
            <p className="text-xs text-[#FAF8F5]/75 leading-relaxed font-light">
              Call or message our reservation desk directly at{' '}
              <a
                href={`tel:${config.phoneDial}`}
                className="text-[#DFC496] font-semibold underline underline-offset-4"
              >
                {config.phoneDisplay}
              </a>{' '}
              to check real-time suite or home-visit availability.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <LuxuryButton
                variant="gold"
                onClick={() => navigateTo('book')}
                className="!px-5 !py-2.5"
              >
                Reserve Slot
              </LuxuryButton>
              <LuxuryButton
                variant="whatsapp"
                onClick={() =>
                  handleWhatsAppAction(
                    `Hello ${config.businessName}, I would like to check Day/Night availability in Bengaluru.`
                  )
                }
                icon={MessageCircle}
                className="!px-5 !py-2.5"
              >
                Ask on WhatsApp
              </LuxuryButton>
            </div>
          </div>
        </div>

        {/* Right Column: Sanctuary Etiquette & Guest FAQ Accordion */}
        <div className="lg:col-span-7">
          <p className="uppercase tracking-[0.28em] text-[10px] sm:text-[11px] text-[#8C6D3F] font-semibold mb-3">
            Guest Etiquette &amp; Information
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#11100F] mb-8">
            Frequently Asked Questions
          </h3>

          <div className="divide-y divide-[#C6A87C]/30 border-y border-[#C6A87C]/30 bg-white">
            {(config.faqs || DEFAULT_CONFIG.faqs).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-[#11100F] font-normal">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8C6D3F] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#5E5A54] leading-relaxed font-light border-t border-[#F2EDE4] pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-[#F2EDE4] border border-[#C6A87C]/35 flex items-start gap-3">
              <Feather className="w-4 h-4 text-[#8C6D3F] shrink-0 mt-1" />
              <div>
                <p className="font-serif text-lg text-[#11100F]">
                  Fresh Linens
                </p>
                <p className="text-[11px] text-[#5E5A54] font-light">
                  Sanitized suites and fresh textiles prepared for every guest.
                </p>
              </div>
            </div>
            <div className="p-4 bg-[#F2EDE4] border border-[#C6A87C]/35 flex items-start gap-3">
              <HeartHandshake className="w-4 h-4 text-[#8C6D3F] shrink-0 mt-1" />
              <div>
                <p className="font-serif text-lg text-[#11100F]">
                  Male &amp; Female
                </p>
                <p className="text-[11px] text-[#5E5A54] font-light">
                  Dedicated, respectful wellness care for Gentlemen &amp; Ladies.
                </p>
              </div>
            </div>
            <div className="p-4 bg-[#F2EDE4] border border-[#C6A87C]/35 flex items-start gap-3">
              <Gem className="w-4 h-4 text-[#8C6D3F] shrink-0 mt-1" />
              <div>
                <p className="font-serif text-lg text-[#11100F]">
                  Direct Concierge
                </p>
                <p className="text-[11px] text-[#5E5A54] font-light">
                  Instant call or WhatsApp coordination on +91 82529 81279.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// PAGE 5: BOOK APPOINTMENT (MALE & FEMALE PREFERENCE + DIRECT EMAIL/WHATSAPP)
// ============================================================================

function BookAppointmentPage({
  config,
  preselectedService,
  handleCallAction,
  handleWhatsAppAction,
  showToast
}) {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    guestPreference: 'Gentleman (Male Guest)',
    service: preselectedService || (config.services[0]?.name ?? ''),
    locationMode: 'In-Spa Sanctuary (Majestic / Chickpet)',
    preferredDate: '',
    preferredTime: '',
    specialRequests: ''
  });

  const [errors, setErrors] = useState({});
  const [dispatchState, setDispatchState] = useState(null);
  const [preparedSummary, setPreparedSummary] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.customerName.trim()) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please provide a valid contact phone number.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.service) {
      nextErrors.service = 'Please select a service.';
    }
    if (!formData.preferredDate) {
      nextErrors.preferredDate = 'Please select your preferred date.';
    }
    if (!formData.preferredTime) {
      nextErrors.preferredTime = 'Please specify a preferred time.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildBookingText = () => {
    return [
      `APPOINTMENT REQUEST — ${config.businessName}`,
      `--------------------------------------------------`,
      `Guest Name: ${formData.customerName}`,
      `Guest Category: ${formData.guestPreference}`,
      `Phone Number: ${formData.phone}`,
      `Email Address: ${formData.email}`,
      `Appointment Type: ${formData.locationMode}`,
      `Selected Service: ${formData.service}`,
      `Preferred Date: ${formData.preferredDate}`,
      `Preferred Time: ${formData.preferredTime}`,
      `Special Requests / Home Address: ${
        formData.specialRequests.trim() || 'None specified'
      }`,
      `--------------------------------------------------`,
      `Concierge Line: ${config.phoneDisplay} | Email: ${config.email}`
    ].join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please complete all required appointment fields.');
      return;
    }

    const summary = buildBookingText();
    setPreparedSummary(summary);

    if (config.bookingWebhookUrl && config.bookingWebhookUrl.startsWith('http')) {
      setDispatchState('submitting');
      try {
        const res = await fetch(config.bookingWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            businessEmail: config.email,
            ...formData
          })
        });
        if (!res.ok) throw new Error('Webhook returned non-200');
        setDispatchState('dispatched_webhook');
        return;
      } catch {
        setDispatchState('webhook_error');
      }
    }

    const subject = encodeURIComponent(
      `Appointment Request: ${formData.customerName} (${formData.guestPreference}) - ${formData.preferredDate}`
    );
    const body = encodeURIComponent(summary);
    setDispatchState('dispatched_email');
    window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
  };

  const copySummary = () => {
    navigator.clipboard?.writeText(preparedSummary);
    showToast('Appointment dossier copied to clipboard.');
  };

  const todayISO = new Date().toISOString().split('T')[0];

  return (
    <div>
      <section className="bg-[#0B0A09] text-[#FAF8F5] py-24 px-4 sm:px-6 lg:px-10 border-b border-[#C6A87C]/30">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <p className="uppercase tracking-[0.3em] text-[11px] text-[#C6A87C] mb-4">
            Private Concierge Reservations
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light">
            Book Your Appointment
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#FAF8F5]/75 font-light max-w-2xl mx-auto leading-relaxed">
            Tailored Day, Night &amp; Home Massage appointments for both{' '}
            <span className="text-[#E6DEC8]">Male and Female guests</span>.
            Dispatch your request to{' '}
            <span className="text-[#D8BE94]">{config.email}</span> or connect
            directly at <span className="text-[#D8BE94]">{config.phoneDisplay}</span>.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Concierge Dossier */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#11100F] text-[#FAF8F5] border border-[#C6A87C]/40 p-8 sm:p-9 space-y-6">
              <p className="uppercase tracking-[0.26em] text-[10px] text-[#C6A87C]">
                Direct Reservation Desk
              </p>
              <h2 className="font-serif text-3xl text-[#FAF8F5] font-light">
                Personal Suite &amp; Home Coordination
              </h2>
              <p className="text-sm text-[#FAF8F5]/75 leading-relaxed font-light">
                We welcome both Gentlemen and Ladies for in-spa rituals and
                Bengaluru home massage visits. Your request is sent directly to
                our concierge so we can confirm exact availability with you.
              </p>

              <div className="space-y-4 pt-3 border-t border-white/10 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C6A87C] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#FAF8F5]">
                      24/7 Concierge &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:${config.phoneDial}`}
                      className="text-[#D8BE94] hover:underline font-medium"
                    >
                      {config.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C6A87C] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#FAF8F5]">Booking Desk Email</p>
                    <a
                      href={`mailto:${config.email}`}
                      className="text-[#D8BE94] hover:underline"
                    >
                      {config.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C6A87C] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#FAF8F5]">Sanctuary Address</p>
                    <p className="text-[#FAF8F5]/70 font-light">
                      {config.addressLine1}, {config.addressLine2}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-col gap-3">
                <LuxuryButton
                  variant="gold"
                  onClick={() =>
                    handleWhatsAppAction(
                      `Hello ${config.businessName}, I would like to book an appointment (${formData.guestPreference}) for ${formData.service || 'a spa session'}.`
                    )
                  }
                  icon={MessageCircle}
                  className="w-full"
                >
                  Book via WhatsApp ({config.phoneDisplay})
                </LuxuryButton>

                <LuxuryButton
                  variant="outline-gold"
                  onClick={handleCallAction}
                  icon={Phone}
                  className="w-full"
                >
                  Call {config.phoneDisplay}
                </LuxuryButton>
              </div>
            </div>
          </div>

          {/* Right Booking Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#C6A87C]/40 p-8 sm:p-10 space-y-6 shadow-[0_24px_60px_-20px_rgba(17,16,15,0.1)]"
            >
              <div className="border-b border-[#F2EDE4] pb-5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#8C6D3F]">
                  Step-by-Step Reservation
                </p>
                <h2 className="font-serif text-3xl text-[#11100F] mt-1">
                  Appointment Request Details
                </h2>
              </div>

              {/* Guest Preference (Male / Female / Couple) */}
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2.5">
                  Guest Preference (Male &amp; Female Services Available) *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    'Gentleman (Male Guest)',
                    'Lady (Female Guest)',
                    'Couple / Dual Session'
                  ].map((pref) => (
                    <button
                      type="button"
                      key={pref}
                      onClick={() =>
                        setFormData({ ...formData, guestPreference: pref })
                      }
                      className={`py-3 px-3.5 text-left text-xs border transition-all ${
                        formData.guestPreference === pref
                          ? 'bg-[#11100F] text-[#D8BE94] border-[#C6A87C]'
                          : 'bg-[#FAF8F5] text-[#5E5A54] border-[#C6A87C]/35 hover:border-[#11100F]'
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Mode Toggle */}
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2.5">
                  Experience Location *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'In-Spa Sanctuary (Majestic / Chickpet)',
                    'Home Massage Service (Bengaluru)'
                  ].map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      onClick={() =>
                        setFormData({ ...formData, locationMode: mode })
                      }
                      className={`py-3 px-4 text-left text-xs border transition-all ${
                        formData.locationMode === mode
                          ? 'bg-[#11100F] text-[#D8BE94] border-[#C6A87C]'
                          : 'bg-[#FAF8F5] text-[#5E5A54] border-[#C6A87C]/35 hover:border-[#11100F]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={formData.customerName}
                    onChange={(e) =>
                      setFormData({ ...formData, customerName: e.target.value })
                    }
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                  />
                  {errors.customerName && (
                    <p className="text-xs text-red-700 mt-1">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2"
                  >
                    Select Service *
                  </label>
                  <select
                    id="booking-service"
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                  >
                    {config.services.map((srv) => (
                      <option key={srv.id} value={srv.name}>
                        {srv.name}
                      </option>
                    ))}
                    <option value="Custom Consultation / Unlisted Request">
                      Custom Consultation / Unlisted Request
                    </option>
                  </select>
                  {errors.service && (
                    <p className="text-xs text-red-700 mt-1">{errors.service}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayISO}
                    value={formData.preferredDate}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredDate: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                  />
                  {errors.preferredDate && (
                    <p className="text-xs text-red-700 mt-1">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2"
                  >
                    Preferred Time (Day or Night) *
                  </label>
                  <input
                    id="booking-time"
                    type="time"
                    value={formData.preferredTime}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredTime: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                  />
                  {errors.preferredTime && (
                    <p className="text-xs text-red-700 mt-1">
                      {errors.preferredTime}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-requests"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2"
                >
                  Special Requests / Home Address (If Home Massage)
                </label>
                <textarea
                  id="booking-requests"
                  rows={4}
                  value={formData.specialRequests}
                  onChange={(e) =>
                    setFormData({ ...formData, specialRequests: e.target.value })
                  }
                  placeholder="Share any comfort preferences or your Bengaluru area/address if booking a home massage..."
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                />
              </div>

              <LuxuryButton
                type="submit"
                variant="gold"
                disabled={dispatchState === 'submitting'}
                icon={Send}
                className="w-full"
              >
                {dispatchState === 'submitting'
                  ? 'Dispatching Request...'
                  : 'Submit Booking Request'}
              </LuxuryButton>

              {dispatchState && (
                <div
                  role="region"
                  aria-live="polite"
                  className="mt-6 p-6 bg-[#FAF8F5] border border-[#C6A87C] space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#8C6D3F] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-xl text-[#11100F]">
                        {dispatchState === 'dispatched_webhook'
                          ? 'Booking Request Transmitted to Backend'
                          : 'Booking Request Prepared for Dispatch'}
                      </h3>
                      <p className="text-xs text-[#5E5A54] mt-1 leading-relaxed">
                        {dispatchState === 'dispatched_webhook'
                          ? `Your request has been forwarded to the configured endpoint. Our team at ${config.email} / ${config.phoneDisplay} will confirm availability shortly.`
                          : `Your email client has been triggered to send this request to ${config.email}. You may also send this exact dossier instantly via WhatsApp (${config.phoneDisplay}).`}
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 bg-white border border-[#C6A87C]/30 text-[11px] text-[#11100F] whitespace-pre-wrap font-mono">
                    {preparedSummary}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    <LuxuryButton
                      variant="obsidian"
                      onClick={() => handleWhatsAppAction(preparedSummary)}
                      icon={MessageCircle}
                      className="!px-4 !py-2.5"
                    >
                      Send via WhatsApp
                    </LuxuryButton>
                    <LuxuryButton
                      variant="outline-dark"
                      onClick={copySummary}
                      icon={Copy}
                      className="!px-4 !py-2.5"
                    >
                      Copy Dossier
                    </LuxuryButton>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// PAGE 6: CONTACT US
// ============================================================================

function ContactPage({
  config,
  handleCallAction,
  handleWhatsAppAction,
  showToast
}) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [sentNotice, setSentNotice] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.message.trim()) {
      showToast('Please enter your name and inquiry message.');
      return;
    }

    const subject = encodeURIComponent(
      `Website Inquiry from ${contactForm.name} — ${config.businessName}`
    );
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\nPhone: ${contactForm.phone}\n\nMessage:\n${contactForm.message}`
    );
    setSentNotice(true);
    window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div>
      <section className="bg-[#0B0A09] text-[#FAF8F5] py-24 px-4 sm:px-6 lg:px-10 border-b border-[#C6A87C]/30">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <p className="uppercase tracking-[0.3em] text-[11px] text-[#C6A87C] mb-4">
            Bengaluru Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light">
            Contact &amp; Location
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#FAF8F5]/75 font-light max-w-2xl mx-auto">
            Reach our Majestic / Chickpet sanctuary desk by phone at{' '}
            <span className="text-[#D8BE94]">{config.phoneDisplay}</span>,
            WhatsApp, or email for Male &amp; Female spa and home massage
            inquiries.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-[#11100F] text-[#FAF8F5] border border-[#C6A87C]/40 p-8 sm:p-9 space-y-6">
              <div>
                <p className="uppercase tracking-[0.24em] text-[10px] text-[#C6A87C]">
                  Sanctuary Directory
                </p>
                <h2 className="font-serif text-3xl text-[#FAF8F5] mt-1 font-light">
                  {config.businessName}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#FAF8F5]/80">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C6A87C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F5]">Address Reference</p>
                    <p className="font-light text-[#FAF8F5]/75">
                      {config.addressLine1}, {config.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#C6A87C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F5]">
                      Direct Mobile &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:${config.phoneDial}`}
                      className="text-[#D8BE94] font-medium hover:underline"
                    >
                      {config.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#C6A87C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F5]">Official Email</p>
                    <a
                      href={`mailto:${config.email}`}
                      className="text-[#D8BE94] hover:underline"
                    >
                      {config.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Users className="w-5 h-5 text-[#C6A87C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F5]">Guest Hospitality</p>
                    <p className="font-light text-[#FAF8F5]/75">
                      Day &amp; Night Spa + Home Massage for Male &amp; Female
                      Guests
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3.5">
                <LuxuryButton
                  variant="gold"
                  onClick={handleCallAction}
                  icon={Phone}
                >
                  Call {config.phoneDisplay}
                </LuxuryButton>
                <LuxuryButton
                  variant="outline-gold"
                  onClick={() => handleWhatsAppAction()}
                  icon={MessageCircle}
                >
                  WhatsApp Booking
                </LuxuryButton>
              </div>
            </div>

            <div className="h-[330px] border border-[#C6A87C]/40 bg-[#F2EDE4] p-2">
              <iframe
                title="Google Map - Majestic Chickpet Bengaluru"
                src="https://maps.google.com/maps?q=Majestic%20Chickpet%20Bus%20Stop%20Bengaluru%20Karnataka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleContactSubmit}
              className="bg-white border border-[#C6A87C]/40 p-8 sm:p-10 space-y-6 shadow-[0_24px_60px_-20px_rgba(17,16,15,0.1)]"
            >
              <div>
                <p className="uppercase tracking-[0.24em] text-[10px] text-[#8C6D3F]">
                  Direct Message
                </p>
                <h2 className="font-serif text-3xl text-[#11100F] mt-1">
                  Send an Inquiry
                </h2>
                <p className="text-xs text-[#5E5A54] mt-1">
                  Messages are addressed directly to {config.email}.
                </p>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, phone: e.target.value })
                    }
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#11100F] mb-2">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, message: e.target.value })
                  }
                  placeholder="How may our concierge assist you?"
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#C6A87C]/45 focus:border-[#11100F] focus:outline-none text-sm"
                />
              </div>

              <LuxuryButton
                type="submit"
                variant="obsidian"
                icon={Send}
                className="w-full"
              >
                Compose Email to {config.email}
              </LuxuryButton>

              {sentNotice && (
                <p className="text-xs text-[#8C6D3F] bg-[#FAF8F5] border border-[#C6A87C]/45 p-4 leading-relaxed">
                  Your email client has been opened with your inquiry addressed
                  to <strong>{config.email}</strong>. You can also reach us
                  immediately on WhatsApp at{' '}
                  <strong>{config.phoneDisplay}</strong>.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// OWNER CONTENT & PLACEHOLDER EDITOR DRAWER
// ============================================================================

function OwnerEditorDrawer({ config, setConfig, onClose, onReset }) {
  const [tab, setTab] = useState('business');

  const updateService = (id, field, value) => {
    setConfig((prev) => ({
      ...prev,
      services: prev.services.map((s) =>
        s.id === id ? { ...s, [field]: value } : s
      )
    }));
  };

  const addService = () => {
    const newItem = {
      id: `srv-${Date.now()}`,
      category: 'In-Spa Day & Night',
      audience: 'Gentlemen & Ladies',
      name: '[New Confirmed Service]',
      duration: '[Duration]',
      price: '₹ [Confirmed Price]',
      description: 'Enter confirmed service description here.',
      image:
        'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85',
      featured: true
    };
    setConfig((prev) => ({
      ...prev,
      services: [newItem, ...prev.services]
    }));
  };

  const removeService = (id) => {
    setConfig((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id)
    }));
  };

  const updateTestimonial = (id, field, value) => {
    setConfig((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t) =>
        t.id === id ? { ...t, [field]: value } : t
      )
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-2xl bg-[#FAF8F5] text-[#11100F] h-full flex flex-col border-l border-[#C6A87C]/45 shadow-2xl">
        <div className="bg-[#11100F] text-[#FAF8F5] px-6 py-5 flex items-center justify-between border-b border-[#C6A87C]/35">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#C6A87C]">
              Live Site Management
            </p>
            <h2 className="font-serif text-2xl">
              Owner Content &amp; Placeholder Editor
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#FAF8F5]/70 hover:text-white"
            aria-label="Close Editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex border-b border-[#C6A87C]/35 bg-[#F2EDE4] px-6">
          {[
            { id: 'business', label: 'Contact & Hours' },
            { id: 'services', label: 'Services & Prices' },
            { id: 'reviews', label: 'Testimonials' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`py-3.5 px-4 text-xs uppercase tracking-[0.16em] border-b-2 transition-colors ${
                tab === t.id
                  ? 'border-[#11100F] text-[#11100F] font-medium'
                  : 'border-transparent text-[#5E5A54]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {tab === 'business' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] mb-1">
                  Display Phone Number
                </label>
                <input
                  type="text"
                  value={config.phoneDisplay}
                  onChange={(e) =>
                    setConfig({ ...config, phoneDisplay: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#C6A87C]/45 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] mb-1">
                  Click-to-Call Dial Number
                </label>
                <input
                  type="text"
                  value={config.phoneDial}
                  onChange={(e) =>
                    setConfig({ ...config, phoneDial: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#C6A87C]/45 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] mb-1">
                  WhatsApp Number (Country Code + Digits)
                </label>
                <input
                  type="text"
                  value={config.whatsappNumber}
                  onChange={(e) =>
                    setConfig({ ...config, whatsappNumber: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#C6A87C]/45 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] mb-1">
                  Operating Hours &amp; Availability
                </label>
                <input
                  type="text"
                  value={config.operatingHours}
                  onChange={(e) =>
                    setConfig({ ...config, operatingHours: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#C6A87C]/45 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] mb-1">
                  Optional Booking Webhook URL (HTTPS)
                </label>
                <input
                  type="url"
                  value={config.bookingWebhookUrl}
                  onChange={(e) =>
                    setConfig({ ...config, bookingWebhookUrl: e.target.value })
                  }
                  placeholder="https://your-booking-endpoint.example.com/webhook"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#C6A87C]/45 text-sm"
                />
              </div>
            </div>
          )}

          {tab === 'services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#5E5A54]">
                  Update service names, durations, descriptions, and prices.
                </p>
                <button
                  onClick={addService}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#11100F] text-[#FAF8F5] text-xs uppercase tracking-[0.14em]"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Service
                </button>
              </div>

              {config.services.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-white border border-[#C6A87C]/40 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={srv.name}
                      onChange={(e) =>
                        updateService(srv.id, 'name', e.target.value)
                      }
                      className="font-serif text-lg font-medium flex-1 px-2.5 py-1 border border-[#C6A87C]/35"
                    />
                    <button
                      onClick={() => removeService(srv.id)}
                      className="p-2 text-red-700 hover:bg-red-50"
                      title="Remove Service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={srv.category}
                      onChange={(e) =>
                        updateService(srv.id, 'category', e.target.value)
                      }
                      placeholder="Category"
                      className="px-2.5 py-1.5 border border-[#C6A87C]/35 text-xs"
                    />
                    <input
                      type="text"
                      value={srv.duration}
                      onChange={(e) =>
                        updateService(srv.id, 'duration', e.target.value)
                      }
                      placeholder="Duration"
                      className="px-2.5 py-1.5 border border-[#C6A87C]/35 text-xs"
                    />
                    <input
                      type="text"
                      value={srv.price}
                      onChange={(e) =>
                        updateService(srv.id, 'price', e.target.value)
                      }
                      placeholder="Price (e.g. ₹ 2,500)"
                      className="px-2.5 py-1.5 border border-[#C6A87C]/35 text-xs font-medium text-[#8C6D3F]"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={srv.description}
                    onChange={(e) =>
                      updateService(srv.id, 'description', e.target.value)
                    }
                    className="w-full px-2.5 py-1.5 border border-[#C6A87C]/35 text-xs"
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-5">
              {config.testimonials.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white border border-[#C6A87C]/40 p-4 space-y-3"
                >
                  <input
                    type="text"
                    value={rev.guestName}
                    onChange={(e) =>
                      updateTestimonial(rev.id, 'guestName', e.target.value)
                    }
                    className="w-full px-2.5 py-1.5 border border-[#C6A87C]/35 text-xs font-medium"
                  />
                  <input
                    type="text"
                    value={rev.experienceType}
                    onChange={(e) =>
                      updateTestimonial(
                        rev.id,
                        'experienceType',
                        e.target.value
                      )
                    }
                    className="w-full px-2.5 py-1.5 border border-[#C6A87C]/35 text-xs text-[#8C6D3F]"
                  />
                  <textarea
                    rows={3}
                    value={rev.quote}
                    onChange={(e) =>
                      updateTestimonial(rev.id, 'quote', e.target.value)
                    }
                    className="w-full px-2.5 py-1.5 border border-[#C6A87C]/35 text-xs"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-[#F2EDE4] border-t border-[#C6A87C]/35 flex items-center justify-between">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs text-[#5E5A54] hover:text-red-700"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
          </button>
          <LuxuryButton
            variant="obsidian"
            onClick={onClose}
            className="!px-6 !py-2.5"
          >
            Save &amp; Close
          </LuxuryButton>
        </div>
      </div>
    </div>
  );
}