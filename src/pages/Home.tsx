import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Globe,
  Building,
  Users,
  MapPin,
  Smartphone,
  Paintbrush,
  TrendingUp,
  Code,
  CheckCircle2,
  Phone,
  Mail,
  MessageSquare,
  Menu,
  X,
  ExternalLink,
  Star,
  Quote,
  Rocket,
  ArrowRight,
  ChevronDown,
  Zap,
  Shield,
  Clock,
  Award
} from 'lucide-react';
import { FaWhatsapp, FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

/* ─────────────── Flying Bird Flock ─────────────── */
interface BirdConfig {
  id: number;
  startX: number;
  startY: number;
  startDelay: number;
  flyDuration: number;
  landDuration: number;
  bubbleColor: string;
  size: number;
  hasVoice: boolean;
}

const BIRD_CONFIGS: BirdConfig[] = [
  { id: 0, startX: 300, startY: 200, startDelay: 1200, flyDuration: 2000, landDuration: 4000, bubbleColor: '#FF6B00', size: 56, hasVoice: false },
  { id: 5, startX: 700, startY: 300, startDelay: 2800, flyDuration: 2200, landDuration: 4800, bubbleColor: '#7C3AED', size: 58, hasVoice: true  },
];

/* Bird SVG renderers */
const OrangeBird: React.FC<{ isFlying: boolean }> = ({ isFlying }) => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
    <path d="M8 36 L0 30 L4 40 Z" fill="#C44E00" />
    <path d="M10 38 L2 38 L7 44 Z" fill="#E05500" />
    <motion.g style={{ originX: '26px', originY: '27px' }}
      animate={{ scaleY: isFlying ? [0.25, 1.3, 0.25] : 0.5 }}
      transition={isFlying ? { duration: 0.26, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
      <ellipse cx="26" cy="27" rx="13" ry="6" fill="#E05500" />
    </motion.g>
    <ellipse cx="25" cy="37" rx="17" ry="11" fill="#FF6B00" />
    <circle cx="39" cy="25" r="11" fill="#FF6B00" />
    <path d="M39 14 Q41 8 43 12 Q41 10 39 14Z" fill="#E05500" />
    <path d="M37 15 Q36 9 40 11 Q38 10 37 15Z" fill="#FF8C30" />
    <circle cx="43" cy="23" r="3.5" fill="white" />
    <circle cx="44" cy="23" r="2" fill="#1A1A2E" />
    <circle cx="44.8" cy="22.2" r="0.7" fill="white" />
    <path d="M50 24 L56 22 L50 28 Z" fill="#FFB800" />
    <circle cx="41" cy="27" r="2.5" fill="#FF9050" opacity="0.5" />
    <ellipse cx="22" cy="39" rx="9" ry="5" fill="#FF8C30" opacity="0.4" />
  </svg>
);

/* Peacock — teal body, fan tail, crown */
const PeacockBird: React.FC<{ isFlying: boolean }> = ({ isFlying }) => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
    {/* Fan tail feathers */}
    <path d="M6 42 Q0 30 6 20" stroke="#009B8D" strokeWidth="2" fill="none" />
    <path d="M8 44 Q-2 36 4 24" stroke="#0EA5E9" strokeWidth="2" fill="none" />
    <path d="M10 46 Q2 42 6 30" stroke="#22D3EE" strokeWidth="2" fill="none" />
    <circle cx="6" cy="20" r="3" fill="#0EA5E9" />
    <circle cx="4" cy="24" r="3" fill="#22D3EE" />
    <circle cx="6" cy="30" r="3" fill="#009B8D" />
    <circle cx="6" cy="20" r="1.5" fill="#1A1A2E" />
    <circle cx="4" cy="24" r="1.5" fill="#1A1A2E" />
    <circle cx="6" cy="30" r="1.5" fill="#1A1A2E" />
    {/* Wing */}
    <motion.g style={{ originX: '28px', originY: '28px' }}
      animate={{ scaleY: isFlying ? [0.2, 1.2, 0.2] : 0.45 }}
      transition={isFlying ? { duration: 0.3, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
      <ellipse cx="28" cy="28" rx="14" ry="6" fill="#00897B" />
    </motion.g>
    {/* Body */}
    <ellipse cx="27" cy="39" rx="17" ry="11" fill="#009B8D" />
    <ellipse cx="23" cy="41" rx="9" ry="5" fill="#4DD0C4" opacity="0.5" />
    {/* Head */}
    <circle cx="41" cy="26" r="11" fill="#009B8D" />
    {/* Crown */}
    <line x1="38" y1="15" x2="36" y2="8" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="36" cy="7" r="2" fill="#0EA5E9" />
    <line x1="41" y1="14" x2="41" y2="7" stroke="#009B8D" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="41" cy="6" r="2" fill="#22D3EE" />
    <line x1="44" y1="15" x2="46" y2="8" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="46" cy="7" r="2" fill="#0EA5E9" />
    {/* Eye */}
    <circle cx="45" cy="24" r="3.5" fill="white" />
    <circle cx="46" cy="24" r="2" fill="#1A1A2E" />
    <circle cx="46.8" cy="23.2" r="0.7" fill="white" />
    {/* Beak */}
    <path d="M52 25 L58 23 L52 29 Z" fill="#FFB800" />
    <circle cx="43" cy="28" r="2" fill="#4DD0C4" opacity="0.5" />
  </svg>
);

/* Blue Sparrow */
const BlueBird: React.FC<{ isFlying: boolean }> = ({ isFlying }) => (
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
    <path d="M7 32 L0 27 L3 36 Z" fill="#1D4ED8" />
    <motion.g style={{ originX: '23px', originY: '24px' }}
      animate={{ scaleY: isFlying ? [0.2, 1.3, 0.2] : 0.45 }}
      transition={isFlying ? { duration: 0.22, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
      <ellipse cx="23" cy="24" rx="12" ry="5" fill="#1D4ED8" />
    </motion.g>
    <ellipse cx="22" cy="33" rx="15" ry="10" fill="#3B82F6" />
    <ellipse cx="18" cy="35" rx="8" ry="4.5" fill="#93C5FD" opacity="0.6" />
    <circle cx="35" cy="22" r="10" fill="#3B82F6" />
    <path d="M35 12 Q37 7 39 11 Q37 9 35 12Z" fill="#1D4ED8" />
    <circle cx="39" cy="20" r="3" fill="white" />
    <circle cx="40" cy="20" r="1.8" fill="#1A1A2E" />
    <circle cx="40.7" cy="19.3" r="0.6" fill="white" />
    <path d="M45 21 L50 19 L45 25 Z" fill="#FCD34D" />
    <circle cx="37" cy="24" r="2" fill="#93C5FD" opacity="0.5" />
  </svg>
);

/* Gold Canary */
const GoldBird: React.FC<{ isFlying: boolean }> = ({ isFlying }) => (
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
    <path d="M8 34 L0 28 L4 38 Z" fill="#D97706" />
    <path d="M9 37 L1 37 L6 42 Z" fill="#F59E0B" />
    <motion.g style={{ originX: '24px', originY: '25px' }}
      animate={{ scaleY: isFlying ? [0.2, 1.3, 0.2] : 0.45 }}
      transition={isFlying ? { duration: 0.25, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
      <ellipse cx="24" cy="25" rx="13" ry="6" fill="#D97706" />
    </motion.g>
    <ellipse cx="23" cy="35" rx="16" ry="10" fill="#F59E0B" />
    <ellipse cx="19" cy="37" rx="8" ry="4" fill="#FDE68A" opacity="0.6" />
    <circle cx="37" cy="23" r="10" fill="#F59E0B" />
    <path d="M36 13 Q38 8 40 11 Q38 10 36 13Z" fill="#D97706" />
    <circle cx="41" cy="21" r="3.5" fill="white" />
    <circle cx="42" cy="21" r="2" fill="#1A1A2E" />
    <circle cx="42.7" cy="20.3" r="0.7" fill="white" />
    <path d="M47 22 L52 20 L47 26 Z" fill="#FB923C" />
    <line x1="47" y1="24" x2="52" y2="23" stroke="#EA580C" strokeWidth="0.8" />
    <circle cx="39" cy="25" r="2.5" fill="#FDE68A" opacity="0.5" />
  </svg>
);

/* Pink Parrot */
const PinkBird: React.FC<{ isFlying: boolean }> = ({ isFlying }) => (
  <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
    {/* Long tail */}
    <path d="M6 38 L-2 30 L0 42 Z" fill="#BE185D" />
    <path d="M5 42 L-3 42 L2 50 Z" fill="#EC4899" />
    <motion.g style={{ originX: '25px', originY: '26px' }}
      animate={{ scaleY: isFlying ? [0.2, 1.2, 0.2] : 0.5 }}
      transition={isFlying ? { duration: 0.24, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
      <ellipse cx="25" cy="26" rx="13" ry="6" fill="#BE185D" />
    </motion.g>
    <ellipse cx="24" cy="36" rx="16" ry="10" fill="#EC4899" />
    <ellipse cx="20" cy="38" rx="8" ry="4" fill="#FBCFE8" opacity="0.6" />
    <circle cx="37" cy="23" r="11" fill="#EC4899" />
    <path d="M37 12 Q40 6 43 10 Q40 8 37 12Z" fill="#BE185D" />
    <path d="M35 13 Q33 7 37 10 Q35 9 35 13Z" fill="#F472B6" />
    <circle cx="41" cy="21" r="3.5" fill="white" />
    <circle cx="42" cy="21" r="2" fill="#1A1A2E" />
    <circle cx="42.7" cy="20.3" r="0.7" fill="white" />
    <path d="M48 22 L54 20 L48 26 Z" fill="#FCD34D" />
    <line x1="48" y1="23.5" x2="54" y2="22.5" stroke="#F59E0B" strokeWidth="0.8" />
    <circle cx="39" cy="25" r="2.5" fill="#FBCFE8" opacity="0.5" />
  </svg>
);

/* Purple Owl */
const PurpleBird: React.FC<{ isFlying: boolean }> = ({ isFlying }) => (
  <svg width="58" height="58" viewBox="0 0 58 58" fill="none">
    {/* Ear tufts */}
    <path d="M30 10 Q28 4 26 8 Q28 7 30 10Z" fill="#5B21B6" />
    <path d="M36 10 Q38 4 40 8 Q38 7 36 10Z" fill="#5B21B6" />
    {/* Wings */}
    <motion.g style={{ originX: '29px', originY: '30px' }}
      animate={{ scaleY: isFlying ? [0.2, 1.2, 0.2] : 0.5 }}
      transition={isFlying ? { duration: 0.32, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
      <ellipse cx="29" cy="30" rx="18" ry="8" fill="#5B21B6" />
    </motion.g>
    {/* Body */}
    <ellipse cx="29" cy="40" rx="16" ry="13" fill="#7C3AED" />
    <ellipse cx="29" cy="43" rx="9" ry="6" fill="#DDD6FE" opacity="0.7" />
    {/* Round owl head */}
    <circle cx="33" cy="22" r="14" fill="#7C3AED" />
    {/* Big owl eyes */}
    <circle cx="28" cy="20" r="6" fill="#DDD6FE" />
    <circle cx="40" cy="20" r="6" fill="#DDD6FE" />
    <circle cx="28" cy="20" r="3.5" fill="#1A1A2E" />
    <circle cx="40" cy="20" r="3.5" fill="#1A1A2E" />
    <circle cx="29.5" cy="18.5" r="1.2" fill="white" />
    <circle cx="41.5" cy="18.5" r="1.2" fill="white" />
    {/* Beak triangle */}
    <path d="M32 25 L34 30 L36 25 Z" fill="#F59E0B" />
    {/* Forehead stripe */}
    <ellipse cx="34" cy="13" rx="5" ry="2" fill="#5B21B6" opacity="0.6" />
  </svg>
);

/* Generic single-bird component */
interface SingleBirdProps {
  config: BirdConfig;
}
const MESSAGES = [
  'Sir! Website banani hai aapko? 🌐',
  'To form bhar dijiye sir! 📝',
  'Thank you! Hum jaroor contact karenge 🙏',
];
const HINDI_SPEECH = [
  'सर! वेबसाइट बनानी है आपको?',
  'तो फॉर्म भर दीजिए सर!',
  'थैंक यू! हम जरूर कॉन्टैक्ट करेंगे!',
];
const WA_URL = 'https://wa.me/918460564996?text=Hello%20Rakshify%2C%20website%20banani%20hai%20mujhe!';

/* Chota Bhim style — high pitch, energetic, childlike */
const speakChotaBhim = (text: string) => {
  if (!('speechSynthesis' in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'hi-IN';
  utter.rate = 1.15;
  utter.pitch = 2.0;
  utter.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const hindi = voices.find(v => v.lang === 'hi-IN' || v.lang.startsWith('hi'));
  if (hindi) utter.voice = hindi;
  window.speechSynthesis.speak(utter);
};

const SingleBird: React.FC<SingleBirdProps> = ({ config }) => {
  const [pos, setPos] = useState({ x: config.startX, y: config.startY });
  const [isLanded, setIsLanded] = useState(false);
  const [flipX, setFlipX] = useState(false);
  const [isFlying, setIsFlying] = useState(false);
  const [msgIdx, setMsgIdx] = useState(0);
  const prevX = useRef(config.startX);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const msgRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    /* preload voices */
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }, []);

  useEffect(() => {
    const move = () => {
      if (msgRef.current) clearInterval(msgRef.current);
      if (config.hasVoice) window.speechSynthesis.cancel();
      const newX = 80 + Math.random() * (window.innerWidth - 160);
      const newY = 80 + Math.random() * (window.innerHeight - 200);
      setFlipX(newX < prevX.current);
      prevX.current = newX;
      setIsLanded(false);
      setIsFlying(true);
      setPos({ x: newX, y: newY });
      timerRef.current = setTimeout(() => {
        setIsFlying(false);
        setIsLanded(true);
        setMsgIdx(0);
        if (config.hasVoice) speakChotaBhim(HINDI_SPEECH[0]);
        let idx = 0;
        msgRef.current = setInterval(() => {
          idx = (idx + 1) % MESSAGES.length;
          setMsgIdx(idx);
          if (config.hasVoice) speakChotaBhim(HINDI_SPEECH[idx]);
        }, 2200);
        timerRef.current = setTimeout(() => {
          if (msgRef.current) clearInterval(msgRef.current);
          move();
        }, config.landDuration + Math.random() * 1500);
      }, config.flyDuration);
    };
    timerRef.current = setTimeout(move, config.startDelay);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (msgRef.current) clearInterval(msgRef.current);
    };
  }, [config.startDelay, config.flyDuration, config.landDuration]);

  const birdSvg = () => {
    switch (config.id) {
      case 0:  return <OrangeBird isFlying={isFlying} />;
      case 5:  return <PurpleBird isFlying={isFlying} />;
      default: return <OrangeBird isFlying={isFlying} />;
    }
  };

  return (
    <motion.div
      className="fixed z-[9998] pointer-events-none select-none"
      style={{ left: 0, top: 0 }}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ duration: config.flyDuration / 1000, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Speech bubble */}
      <AnimatePresence>
        {isLanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 10 }}
            transition={{ duration: 0.25 }}
            className="absolute -top-20 left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-auto cursor-pointer"
            onClick={() => window.open(WA_URL, '_blank')}
          >
            <div
              className="relative bg-white rounded-2xl px-5 py-2.5 shadow-xl hover:scale-105 transition-transform"
              style={{ border: `3px solid ${config.bubbleColor}` }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={msgIdx}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.3 }}
                  className="text-base font-extrabold tracking-wide"
                  style={{ color: config.bubbleColor }}
                >
                  {MESSAGES[msgIdx]}
                </motion.p>
              </AnimatePresence>
              <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-0 h-0"
                style={{ borderLeft:'8px solid transparent', borderRight:'8px solid transparent', borderTop:`12px solid ${config.bubbleColor}` }} />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0"
                style={{ borderLeft:'6px solid transparent', borderRight:'6px solid transparent', borderTop:'10px solid white' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bird — clickable, opens WhatsApp */}
      <motion.div
        className="pointer-events-auto cursor-pointer"
        style={{ scaleX: flipX ? -1 : 1, originX: '50%' }}
        onClick={() => window.open(WA_URL, '_blank')}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        title="Click to chat on WhatsApp!"
      >
        {birdSvg()}
      </motion.div>
    </motion.div>
  );
};

const BirdMascot: React.FC = () => (
  <>
    {BIRD_CONFIGS.map(cfg => <SingleBird key={cfg.id} config={cfg} />)}
  </>
);

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();
  
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappNumber = "918460564996";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Contact', id: 'contact' },
  ];

  const services = [
    { title: 'Website Development', icon: <Globe className="w-8 h-8 text-primary" />, desc: 'Modern, fast, and responsive websites tailored to your business needs.' },
    { title: 'Real Estate Websites', icon: <Building className="w-8 h-8 text-primary" />, desc: 'Premium property listing platforms with advanced search features.' },
    { title: 'HRMS Software', icon: <Users className="w-8 h-8 text-primary" />, desc: 'Efficient human resource management to streamline your operations.' },
    { title: 'GPS Child Safety', icon: <MapPin className="w-8 h-8 text-primary" />, desc: 'Real-time tracking solutions ensuring peace of mind for parents.' },
    { title: 'Mobile App Development', icon: <Smartphone className="w-8 h-8 text-primary" />, desc: 'Native and cross-platform applications for iOS and Android.' },
    { title: 'Business Branding', icon: <Paintbrush className="w-8 h-8 text-primary" />, desc: 'Logos, UI/UX, and complete identity design for modern brands.' },
    { title: 'Meta Ads Management', icon: <TrendingUp className="w-8 h-8 text-primary" />, desc: 'High-converting social media campaigns to drive massive growth.' },
    { title: 'Custom Software', icon: <Code className="w-8 h-8 text-primary" />, desc: 'Tailored digital solutions engineered for your specific challenges.' },
  ];

  const pricing = [
    {
      name: 'Starter',
      price: '₹9,999',
      features: ['Single Page Website', 'Mobile Responsive', 'Contact Form', '5 Days Delivery', 'Basic SEO Setup'],
      popular: false
    },
    {
      name: 'Business',
      price: '₹14,999',
      features: ['Up to 5 Pages', 'Custom UI Design', 'WhatsApp Integration', 'Payment Gateway', 'Advanced SEO', '10 Days Delivery'],
      popular: true
    },
    {
      name: 'Premium',
      price: '₹24,999',
      features: ['Unlimited Pages', 'E-Commerce / Custom App', 'Admin Dashboard', 'Priority Support', 'Full Optimization', '21 Days Delivery'],
      popular: false
    }
  ];

  const faqs = [
    { q: "Which is the best website development company in Surat?", a: "Rakshify Technologies is one of Surat's most trusted website and software development companies. We provide premium solutions with modern design and fast delivery." },
    { q: "Do you provide mobile app development services?", a: "Yes, we develop high-performance Android and iOS applications tailored to your business requirements." },
    { q: "What is the cost of website development?", a: "Our pricing starts at ₹9,999 for a Starter plan, offering incredible value with a mobile-responsive design and basic SEO." },
    { q: "Do you offer real estate website development?", a: "Absolutely. We specialize in creating premium real estate platforms for builders, agents, and developers with property listings and inquiry forms." },
    { q: "What is HRMS software?", a: "HRMS (Human Resource Management System) helps manage employee records, attendance, payroll, and performance seamlessly." },
    { q: "How much time does it take to build a website?", a: "A standard business website takes around 5 to 10 days, while custom software or e-commerce platforms may take 3 weeks or more depending on complexity." }
  ];

  const testimonials = [
    { quote: "Rakshify delivered an outstanding website for our business. The team is highly professional and the delivery was incredibly fast!", author: "Rajesh Patel", location: "Surat" },
    { quote: "Exceptional service! Our new real estate platform looks premium and functions perfectly across all devices.", author: "Mehul Shah", location: "Ahmedabad" },
    { quote: "Their GPS child safety solution is a game-changer. I highly recommend Rakshify for their innovative technology.", author: "Priya Mehta", location: "Surat" }
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    business: '',
    city: '',
    requirement: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Rakshify!%0A%0A*Name*: ${formData.name}%0A*Phone*: ${formData.phone}%0A*Business*: ${formData.business}%0A*City*: ${formData.city}%0A*Requirement*: ${formData.requirement}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#1A1A2E] overflow-x-hidden font-sans">
      
      {/* 1. STICKY NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm border-b border-gray-100' : 'bg-white/90 backdrop-blur-md border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 cursor-pointer flex items-center" onClick={() => scrollToSection('home')} data-testid="nav-logo">
              <img src="/rakshify-logo.jpeg" alt="Rakshify" className="h-12 w-auto" />
              <span className="ml-3 font-bold text-2xl tracking-wide text-[#FF6B00] font-display hidden sm:block">RAKSHIFY</span>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className="text-[#2D3748] hover:text-[#FF6B00] font-medium transition-colors text-sm uppercase tracking-wide"
                  data-testid={`nav-link-${link.id}`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              <a href="tel:+918460564996" className="text-[#1A1A2E] hover:text-[#FF6B00] font-semibold flex items-center gap-2 text-sm" data-testid="nav-call">
                <Phone className="w-4 h-4" /> +91 8460564996
              </a>
              <Button 
                onClick={() => window.open(whatsappUrl, '_blank')}
                className="bg-gradient-to-r from-[#FF6B00] to-[#FF9500] hover:from-[#E66000] hover:to-[#E68600] text-white shadow-md border-0 transition-all duration-300 rounded-md px-6 font-medium"
                data-testid="nav-quote-btn"
              >
                Get Quote
              </Button>
            </div>

            <div className="lg:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-[#1A1A2E] p-2" data-testid="mobile-menu-toggle">
                {isMobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-gray-100 overflow-hidden shadow-lg"
              data-testid="mobile-menu"
            >
              <div className="px-4 py-6 space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.id)}
                    className="block w-full text-left px-4 py-3 text-base font-semibold text-[#2D3748] hover:text-[#FF6B00] hover:bg-gray-50 rounded-lg uppercase tracking-wide"
                    data-testid={`mobile-nav-link-${link.id}`}
                  >
                    {link.name}
                  </button>
                ))}
                <div className="pt-6 mt-4 border-t border-gray-100 space-y-4">
                  <a href="tel:+918460564996" className="flex items-center justify-center w-full py-3 text-[#1A1A2E] bg-gray-50 font-bold rounded-lg" data-testid="mobile-nav-call">
                    <Phone className="w-5 h-5 mr-2" /> +91 8460564996
                  </a>
                  <Button 
                    onClick={() => window.open(whatsappUrl, '_blank')}
                    className="w-full bg-gradient-to-r from-[#FF6B00] to-[#FF9500] text-white shadow-md border-0 py-6 text-lg rounded-lg font-semibold"
                    data-testid="mobile-quote-btn"
                  >
                    Get Quote
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* 2. HERO SECTION */}
        <section id="home" className="relative min-h-[100dvh] flex items-center pt-28 pb-20 overflow-hidden bg-[#F8F9FA]">
          {/* Subtle Orange Gradient Blob */}
          <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-gradient-to-bl from-[#FF6B00]/10 to-transparent rounded-full blur-[100px] pointer-events-none transform translate-x-1/3 -translate-y-1/3" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              
              <div className="text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mb-6 inline-flex"
                >
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-gray-200 text-[#FF6B00] font-semibold text-sm shadow-sm">
                    <Rocket className="w-4 h-4 mr-2" />
                    Surat No.1 Website Development Company
                  </span>
                </motion.div>

                <motion.h1 
                  className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1] font-display text-[#1A1A2E]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                >
                  Smart Digital Solutions <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B00] to-[#FF9500]">
                    For Modern Businesses
                  </span>
                </motion.h1>

                <motion.p 
                  className="text-lg md:text-xl text-[#4A5568] mb-10 max-w-2xl leading-relaxed"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  Rakshify is one of the leading IT companies in Surat providing premium website development, mobile application development, HRMS software and digital business solutions.
                </motion.p>

                <motion.div 
                  className="flex flex-col sm:flex-row items-center gap-4 mb-12"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                >
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto h-14 px-8 text-base bg-gradient-to-r from-[#FF6B00] to-[#FF9500] hover:from-[#E66000] hover:to-[#E68600] text-white shadow-lg border-0 rounded-full transition-all font-semibold"
                    onClick={() => scrollToSection('pricing')}
                    data-testid="hero-start-btn"
                  >
                    Start Project
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="w-full sm:w-auto h-14 px-8 text-base border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00]/5 rounded-full transition-all font-semibold bg-white"
                    onClick={() => window.open(whatsappUrl, '_blank')}
                    data-testid="hero-whatsapp-btn"
                  >
                    <FaWhatsapp className="mr-2 h-5 w-5" /> WhatsApp Inquiry
                  </Button>
                  <Button 
                    size="lg" 
                    variant="ghost"
                    className="w-full sm:w-auto h-14 px-8 text-base text-[#4A5568] hover:bg-gray-100 hover:text-[#1A1A2E] rounded-full transition-all font-semibold"
                    onClick={() => scrollToSection('contact')}
                    data-testid="hero-contact-btn"
                  >
                    Contact Now
                  </Button>
                </motion.div>

                <motion.div 
                  className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gray-200"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                >
                  {[
                    { label: 'Projects', value: '50+' },
                    { label: 'Clients', value: '30+' },
                    { label: 'Years', value: '3+' },
                    { label: 'Satisfaction', value: '100%' },
                  ].map((stat, i) => (
                    <div key={i} className="text-left">
                      <div className="text-3xl font-bold text-[#FF6B00] font-display">{stat.value}</div>
                      <div className="text-xs text-[#4A5568] font-semibold uppercase tracking-wider mt-1">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>
              </div>

              <div className="hidden lg:block relative h-full min-h-[500px]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: 50 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {/* Mockup Card */}
                  <div className="relative w-full max-w-md aspect-[4/5] bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 p-8 flex flex-col items-center justify-center overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#FF6B00] to-[#FF9500]" />
                    <img src="/rakshify-logo.jpeg" alt="Rakshify Mark" className="w-24 h-24 object-contain mb-6" />
                    <h3 className="text-2xl font-bold text-[#1A1A2E] font-display text-center mb-2">Rakshify Technologies</h3>
                    <p className="text-[#4A5568] text-center font-medium">Premium Digital Agency</p>
                    
                    {/* Decorative Elements */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#FF6B00]/5 rounded-full" />
                    <div className="absolute top-20 -left-10 w-20 h-20 bg-[#FF9500]/10 rounded-full" />
                  </div>

                  {/* Floating Badges */}
                  <motion.div 
                    className="absolute top-10 right-10 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#1A1A2E]">Fast Delivery</div>
                      <div className="text-xs text-gray-500">100% On-time</div>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="absolute bottom-20 -left-10 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  >
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                      <Star className="w-5 h-5 text-[#FF6B00]" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#1A1A2E]">Top Rated</div>
                      <div className="text-xs text-gray-500">5.0 Google Reviews</div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* 3. ABOUT / WHO WE ARE SECTION */}
        <section id="about" className="py-24 bg-[#F8F9FA] relative border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-block px-3 py-1 bg-orange-100 text-[#FF6B00] font-bold text-xs uppercase tracking-widest rounded-md mb-6">
                  About Rakshify
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display text-[#1A1A2E]">
                  Surat's Trusted Digital Agency
                </h2>
                <div className="space-y-6 text-[#4A5568] text-lg leading-relaxed">
                  <p>
                    Rakshify is Surat's leading website and application development company. We deliver world-class digital platforms, combining modern technology with beautiful design to help local and global businesses dominate their market.
                  </p>
                  <p>
                    Whether you are looking for the best website developer in Dindoli or need a complex enterprise HRMS system, we provide fast, scalable, and SEO-optimized solutions. As a premium IT company in Gujarat, our focus is entirely on your growth.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-6 mt-10">
                  {[
                    { title: 'Premium Quality', icon: <Award className="w-6 h-6 text-[#FF6B00]" /> },
                    { title: 'Fast Delivery', icon: <Clock className="w-6 h-6 text-[#FF6B00]" /> },
                    { title: 'Local Support', icon: <MapPin className="w-6 h-6 text-[#FF6B00]" /> },
                    { title: 'Affordable Pricing', icon: <TrendingUp className="w-6 h-6 text-[#FF6B00]" /> },
                  ].map((badge, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                        {badge.icon}
                      </div>
                      <span className="font-bold text-[#1A1A2E]">{badge.title}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden"
              >
                <div className="p-8 border-b border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <img src="/rakshify-logo.jpeg" alt="Rakshify" className="w-16 h-16 object-contain rounded-md" />
                    <div>
                      <h3 className="text-xl font-bold text-[#1A1A2E] font-display">Rakshify Technologies</h3>
                      <p className="text-[#FF6B00] font-medium">Headquarters</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-[#4A5568]">
                    <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                    <p>32, 4th Floor, Madhuram Arcade 1,<br/>Dindoli, Surat – 394210, Gujarat</p>
                  </div>
                </div>
                <div className="h-[250px] w-full bg-gray-100">
                  <iframe 
                    src="https://maps.google.com/maps?q=21.13965652728322,72.88293948536902&z=15&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    loading="lazy" 
                    title="Rakshify Location"
                  ></iframe>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. SERVICES SECTION */}
        <section id="services" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.h2 
                className="text-4xl md:text-5xl font-bold font-display text-[#1A1A2E] inline-block relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Our Services
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#FF6B00] rounded-full"></div>
              </motion.h2>
              <motion.p 
                className="mt-10 text-xl text-[#4A5568]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                Best Website Development Company in Surat
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  data-testid={`service-card-${index}`}
                >
                  <div className="w-16 h-16 rounded-xl bg-orange-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 font-display">{service.title}</h3>
                  <p className="text-[#4A5568] leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WHY CHOOSE US — KEYWORD SECTION */}
        <section className="py-24 bg-[#FFF8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] font-display mb-6 leading-tight">
                  Best Website Developer in Surat & Dindoli
                </h2>
                <div className="space-y-6 text-[#4A5568] text-lg leading-relaxed mb-8">
                  <p>
                    Finding a reliable tech partner is crucial. We bring enterprise-grade development standards to local businesses. Our focus is on clean code, fast load times, and conversion-optimized designs that actually grow your revenue.
                  </p>
                  <p>
                    From specialized real estate portals to custom mobile apps, we have a proven track record. We don't just build websites; we build digital assets that act as your best salesperson 24/7.
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  {['Fast Delivery', 'Affordable Pricing', 'Premium Quality', 'Local Support'].map((trust, i) => (
                    <span key={i} className="flex items-center text-sm font-bold text-[#1A1A2E] bg-white px-4 py-2 rounded-full shadow-sm border border-orange-100">
                      <Shield className="w-4 h-4 text-[#FF6B00] mr-2" />
                      {trust}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {[
                  'Surat No.1 Website Company',
                  'Real Estate Website Surat',
                  'Mobile App Development Surat',
                  'HRMS Software Solutions',
                  'Best Website Builder Gujarat',
                  'E-Commerce Developer',
                  'Dindoli IT Company',
                  'SEO Services Surat'
                ].map((kw, i) => (
                  <div 
                    key={i}
                    className="bg-white border border-orange-100 p-4 rounded-xl shadow-sm text-center font-semibold text-[#FF6B00] text-sm"
                  >
                    {kw}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* 6. PORTFOLIO SECTION */}
        <section id="portfolio" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block text-sm font-bold text-[#FF6B00] uppercase tracking-widest mb-3">Our Work</span>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-[#1A1A2E] mb-4">Completed Projects</h2>
              <p className="text-xl text-[#4A5568]">Real websites we built for real businesses in Surat</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

              {/* Project 1 — Manthan Developers */}
              <motion.div
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.07)] group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                {/* Browser chrome */}
                <div className="bg-gray-100 px-4 py-2.5 border-b border-gray-200 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 mx-2 bg-white rounded px-3 py-1 text-xs text-gray-500 font-medium truncate">
                    manthan-developers.com
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                </div>

                {/* Preview area */}
                <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 aspect-video overflow-hidden">
                  {/* Simulated screenshot of manthan-developers.com */}
                  <div className="absolute inset-0 flex flex-col">
                    <div className="h-8 bg-black/30 flex items-center px-4 gap-4">
                      <div className="w-6 h-6 rounded bg-white/20" />
                      <div className="flex gap-3 ml-auto">
                        {['About','Projects','Plots','Gallery','Why Us'].map(l => (
                          <span key={l} className="text-white/60 text-xs">{l}</span>
                        ))}
                        <span className="text-xs bg-orange-500 text-white px-2 py-0.5 rounded">Enquire Now</span>
                      </div>
                    </div>
                    <div className="flex-1 relative p-6 flex flex-col justify-end">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="relative z-10">
                        <span className="text-orange-400 text-xs font-medium">Building Dindoli, Surat</span>
                        <h3 className="text-white text-xl font-bold mt-1">Best Builders in <span className="text-orange-400 italic">Dindoli, Surat</span></h3>
                        <p className="text-gray-300 text-xs mt-1">Luxury 2 & 3 BHK Bungalows, Row Houses & Plots</p>
                        <div className="flex gap-2 mt-3">
                          <span className="bg-white/20 text-white text-xs px-2 py-1 rounded">Starting ₹23 Lakh</span>
                          <span className="bg-white/20 text-white text-xs px-2 py-1 rounded">860+ Families</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <Button
                      onClick={() => window.open('https://manthan-developers.com/', '_blank')}
                      className="bg-[#FF6B00] hover:bg-[#E66000] text-white rounded-full font-bold px-8"
                    >
                      Visit Website <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-[#1A1A2E] font-display">Manthan Developers</h3>
                    <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-full">Live</span>
                  </div>
                  <p className="text-[#4A5568] text-sm mb-4 leading-relaxed">
                    A premium real estate portal for a leading builder in Dindoli, Surat. Features property listings, 3D gallery, plot details, and a seamless inquiry system. Built to rank on Google for "Best Builders in Surat".
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {['Real Estate', 'SEO Optimized', 'Mobile Responsive', 'WhatsApp Inquiry', 'Property Gallery'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-orange-50 text-orange-700 text-xs font-semibold rounded-full border border-orange-100">{tag}</span>
                    ))}
                  </div>
                  <a
                    href="https://manthan-developers.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[#FF6B00] font-semibold text-sm hover:underline"
                  >
                    manthan-developers.com <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>

              {/* Project 2 — Dream Kailasha Palace */}
              <motion.div
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.07)] group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                {/* Browser chrome */}
                <div className="bg-gray-100 px-4 py-2.5 border-b border-gray-200 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 mx-2 bg-white rounded px-3 py-1 text-xs text-gray-500 font-medium truncate">
                    dreamkailashapalace.com
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                </div>

                {/* Preview area */}
                <div className="relative bg-gradient-to-br from-amber-900 to-stone-900 aspect-video overflow-hidden">
                  <div className="absolute inset-0 flex flex-col">
                    <div className="h-8 bg-black/20 flex items-center px-4 gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-600/50 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">DK</span>
                      </div>
                      <span className="text-white/80 text-xs font-semibold">Dream Kailasha Palace</span>
                      <div className="flex gap-3 ml-auto">
                        {['HOME','HALLS','SERVICES','GALLERY'].map(l => (
                          <span key={l} className="text-white/60 text-xs">{l}</span>
                        ))}
                        <span className="text-xs bg-amber-600 text-white px-2 py-0.5 rounded">BOOK NOW</span>
                      </div>
                    </div>
                    <div className="flex-1 relative p-6 flex flex-col justify-center items-center text-center">
                      <div className="absolute inset-0 bg-black/40" />
                      <div className="relative z-10">
                        <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Luxury Banquet Hall & Rooms</span>
                        <h3 className="text-white text-2xl font-bold mt-2">Dream Kailasha Palace</h3>
                        <p className="text-amber-300 italic text-sm mt-1">Banquet Hall & Rooms</p>
                        <p className="text-white/70 text-xs mt-1">Make Your Celebration Grand & Memorable</p>
                        <div className="flex gap-3 mt-3 justify-center">
                          <span className="bg-amber-700/60 text-white text-xs px-3 py-1 rounded">Book Now</span>
                          <span className="bg-white/10 border border-white/30 text-white text-xs px-3 py-1 rounded">WhatsApp Inquiry</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <Button
                      onClick={() => window.open('https://dreamkailashapalace.com/', '_blank')}
                      className="bg-[#FF6B00] hover:bg-[#E66000] text-white rounded-full font-bold px-8"
                    >
                      Visit Website <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-[#1A1A2E] font-display">Dream Kailasha Palace</h3>
                    <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-full">Live</span>
                  </div>
                  <p className="text-[#4A5568] text-sm mb-4 leading-relaxed">
                    A luxury banquet hall & rooms booking website with full-screen image slideshow, hall gallery, online booking integration, and WhatsApp inquiry. Ranks on Google for banquet halls in Surat.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {['Banquet Hall', 'Image Slideshow', 'Online Booking', 'WhatsApp Inquiry', 'SEO Ranked'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-orange-50 text-orange-700 text-xs font-semibold rounded-full border border-orange-100">{tag}</span>
                    ))}
                  </div>
                  <a
                    href="https://dreamkailashapalace.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[#FF6B00] font-semibold text-sm hover:underline"
                  >
                    dreamkailashapalace.com <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>

            </div>

            {/* CTA below portfolio */}
            <motion.div
              className="text-center mt-14"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-[#4A5568] mb-4">Want a website like these? Let's build yours.</p>
              <Button
                onClick={() => window.open('https://wa.me/918460564996?text=Hi%20Rakshify%2C%20I%20saw%20your%20portfolio%20and%20want%20a%20website%20like%20this!', '_blank')}
                className="bg-[#FF6B00] hover:bg-[#E66000] text-white rounded-full font-bold px-10 py-3 text-base"
              >
                <FaWhatsapp className="w-5 h-5 mr-2" /> Get Your Website Built
              </Button>
            </motion.div>

          </div>
        </section>

        {/* 7. PRICING SECTION */}
        <section id="pricing" className="py-24 bg-[#F8F9FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold font-display text-[#1A1A2E] mb-4">Transparent Pricing</h2>
              <p className="text-xl text-[#4A5568]">High-quality development that fits your budget.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
              {pricing.map((plan, index) => (
                <motion.div
                  key={index}
                  className={`bg-white rounded-2xl p-8 relative flex flex-col h-full ${
                    plan.popular 
                      ? 'border-2 border-[#FF6B00] shadow-[0_10px_40px_rgba(255,107,0,0.15)] md:-mt-8 md:mb-8' 
                      : 'border border-gray-200 shadow-md'
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF6B00] text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-[#1A1A2E] font-display mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-[#FF6B00] mb-8">{plan.price}</div>
                  
                  <ul className="space-y-4 mb-8 flex-grow">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-[#4A5568]">
                        <CheckCircle2 className="w-5 h-5 text-[#FF6B00] mr-3 flex-shrink-0" />
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className={`w-full py-6 text-lg rounded-xl font-bold transition-all ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-[#FF6B00] to-[#FF9500] text-white hover:shadow-lg' 
                        : 'bg-orange-50 text-[#FF6B00] hover:bg-orange-100'
                    }`}
                    onClick={() => window.open(`${whatsappUrl}?text=Hi, I am interested in the ${plan.name} package.`, '_blank')}
                  >
                    Get Started via WhatsApp
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FAQ SECTION */}
        <section className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-[#1A1A2E] mb-4">Frequently Asked Questions</h2>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="group bg-white border border-gray-200 rounded-xl p-6 shadow-sm [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer font-bold text-lg text-[#1A1A2E]">
                    {faq.q}
                    <span className="relative ml-4 flex-shrink-0 w-6 h-6 flex items-center justify-center">
                      <span className="absolute w-4 h-0.5 bg-[#FF6B00]"></span>
                      <span className="absolute w-0.5 h-4 bg-[#FF6B00] transition-transform duration-300 group-open:rotate-90"></span>
                    </span>
                  </summary>
                  <p className="mt-4 text-[#4A5568] leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. TESTIMONIALS */}
        <section className="py-24 bg-[#F8F9FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold font-display text-[#1A1A2E] mb-4">Client Success Stories</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((test, index) => (
                <motion.div 
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100 relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Quote className="absolute top-6 right-6 w-10 h-10 text-orange-100" />
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FF6B00] text-[#FF6B00]" />
                    ))}
                  </div>
                  <p className="text-[#4A5568] text-lg mb-8 italic">"{test.quote}"</p>
                  <div>
                    <h4 className="font-bold text-[#1A1A2E]">{test.author}</h4>
                    <p className="text-sm text-gray-500">{test.location}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. INQUIRY FORM / CONTACT SECTION */}
        <section id="contact" className="py-24 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold font-display text-[#1A1A2E] mb-4">Get In Touch</h2>
              <p className="text-xl text-[#4A5568]">Let's Build Something Amazing</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* LEFT COLUMN - Contact Info */}
              <div>
                <div className="bg-[#F8F9FA] rounded-2xl p-8 border border-gray-200 mb-8">
                  <h3 className="text-2xl font-bold text-[#1A1A2E] mb-6 font-display">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-[#FF6B00]">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#1A1A2E] mb-1">Our Office</h4>
                        <p className="text-[#4A5568]">32, 4th Floor, Madhuram Arcade 1,<br/>Dindoli, Surat – 394210, Gujarat</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-[#FF6B00]">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#1A1A2E] mb-1">Phone</h4>
                        <a href="tel:+918460564996" className="block text-[#4A5568] hover:text-[#FF6B00]">+91 8460564996</a>
                        <a href="tel:+918460364996" className="block text-[#4A5568] hover:text-[#FF6B00]">+91 8460364996</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-[#FF6B00]">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#1A1A2E] mb-1">Email</h4>
                        <a href="mailto:info@rakshify.in" className="text-[#4A5568] hover:text-[#FF6B00]">info@rakshify.in</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-[#FF6B00]">
                        <FaWhatsapp className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#1A1A2E] mb-1">WhatsApp</h4>
                        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="text-[#4A5568] hover:text-[#FF6B00]">wa.me/918460564996</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-64 rounded-2xl overflow-hidden border border-gray-200">
                  <iframe 
                    src="https://maps.google.com/maps?q=21.13965652728322,72.88293948536902&z=15&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    loading="lazy" 
                    title="Rakshify Office Location"
                  ></iframe>
                </div>
              </div>

              {/* RIGHT COLUMN - Form */}
              <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-[0_10px_40px_rgba(0,0,0,0.06)] h-fit">
                {formSubmitted ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#1A1A2E] mb-2 font-display">Thank You!</h3>
                    <p className="text-[#4A5568] text-lg">Our Team Will Contact You Soon.</p>
                    <Button 
                      className="mt-8 bg-gray-100 text-[#1A1A2E] hover:bg-gray-200"
                      onClick={() => setFormSubmitted(false)}
                    >
                      Send Another Inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <h3 className="text-2xl font-bold text-[#1A1A2E] mb-6 font-display">Send Inquiry</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-[#1A1A2E] mb-1">Full Name *</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-[#1A1A2E] mb-1">Mobile Number *</label>
                          <input 
                            type="tel" 
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all"
                            placeholder="+91 00000 00000"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-[#1A1A2E] mb-1">City</label>
                          <input 
                            type="text" 
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all"
                            placeholder="Surat"
                            value={formData.city}
                            onChange={(e) => setFormData({...formData, city: e.target.value})}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[#1A1A2E] mb-1">Business Name</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all"
                          placeholder="Your Company"
                          value={formData.business}
                          onChange={(e) => setFormData({...formData, business: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[#1A1A2E] mb-1">Project Requirement *</label>
                        <textarea 
                          required
                          rows={4}
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all resize-none"
                          placeholder="I need a website for..."
                          value={formData.requirement}
                          onChange={(e) => setFormData({...formData, requirement: e.target.value})}
                        ></textarea>
                      </div>
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full py-6 text-lg bg-[#FF6B00] hover:bg-[#E66000] text-white rounded-xl shadow-lg border-0 font-bold transition-all"
                      data-testid="contact-submit-btn"
                    >
                      Send Inquiry
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer className="bg-[#1A1A2E] pt-20 pb-8 border-t-[4px] border-[#FF6B00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-6 bg-white w-fit p-2 rounded-lg">
                <img src="/rakshify-logo.jpeg" alt="Rakshify" className="h-10 w-auto rounded" />
                <span className="font-bold text-xl tracking-wider text-[#FF6B00] font-display pr-2">RAKSHIFY</span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Smart Digital Solutions For Modern Businesses. Premium website and application development in Surat.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#FF6B00] transition-colors">
                  <FaFacebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#FF6B00] transition-colors">
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#FF6B00] transition-colors">
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#25D366] transition-colors">
                  <FaWhatsapp className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 font-display">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <button onClick={() => scrollToSection(link.id)} className="text-gray-400 hover:text-white transition-colors flex items-center">
                      <ChevronDown className="w-4 h-4 mr-2 -rotate-90 text-[#FF6B00]" />
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 font-display">Services</h4>
              <ul className="space-y-3">
                <li><span className="text-gray-400 flex items-center"><ChevronDown className="w-4 h-4 mr-2 -rotate-90 text-[#FF6B00]" />Website Development</span></li>
                <li><span className="text-gray-400 flex items-center"><ChevronDown className="w-4 h-4 mr-2 -rotate-90 text-[#FF6B00]" />Real Estate Websites</span></li>
                <li><span className="text-gray-400 flex items-center"><ChevronDown className="w-4 h-4 mr-2 -rotate-90 text-[#FF6B00]" />Mobile App Development</span></li>
                <li><span className="text-gray-400 flex items-center"><ChevronDown className="w-4 h-4 mr-2 -rotate-90 text-[#FF6B00]" />HRMS Software</span></li>
                <li><span className="text-gray-400 flex items-center"><ChevronDown className="w-4 h-4 mr-2 -rotate-90 text-[#FF6B00]" />GPS Child Safety</span></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 font-display">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-[#FF6B00] mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-400 leading-relaxed">32, 4th Floor, Madhuram Arcade 1, Dindoli, Surat – 394210</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 text-[#FF6B00] mr-3 flex-shrink-0" />
                  <div className="flex flex-col">
                    <a href="tel:+918460564996" className="text-gray-400 hover:text-white transition-colors">+91 8460564996</a>
                    <a href="tel:+918460364996" className="text-gray-400 hover:text-white transition-colors">+91 8460364996</a>
                  </div>
                </li>
                <li className="flex items-center">
                  <Mail className="w-5 h-5 text-[#FF6B00] mr-3 flex-shrink-0" />
                  <a href="mailto:info@rakshify.in" className="text-gray-400 hover:text-white transition-colors">info@rakshify.in</a>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Rakshify Technologies. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <button onClick={() => setLocation('/privacy-policy')} className="text-gray-500 hover:text-white transition-colors">Privacy Policy</button>
              <button onClick={() => setLocation('/terms')} className="text-gray-500 hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      {/* 12. FLOATING WHATSAPP BUTTON */}
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 group"
        aria-label="Chat on WhatsApp"
        data-testid="floating-whatsapp"
      >
        <FaWhatsapp className="w-8 h-8" />
        <span className="absolute inset-0 rounded-full border-[3px] border-[#25D366] animate-ping opacity-75"></span>
      </a>

      {/* 13. FLYING BIRD MASCOT */}
      <BirdMascot />

    </div>
  );
}