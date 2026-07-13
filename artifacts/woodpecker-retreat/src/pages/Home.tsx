import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useCreateInquiry } from '@/hooks/use-inquiries';
import { BookingModal } from '@/components/BookingModal';
import {
  MapPin,
  Coffee,
  Droplets,
  Map,
  CheckCircle2,
  Thermometer,
  Flame,
  Sunrise,
  Users,
  Tent,
  Info,
  Calendar,
  UserPlus,
  MessageSquare,
  Quote,
  Instagram,
  Mail,
  Phone,
  Compass,
  ArrowRight,
  Facebook,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

import heroImg from '@assets/IMG-20260303-WA0031_1772845898479.jpg';
import familyRoomImg from '@assets/IMG-20260303-WA0032_1772845898296.jpg';
import plantationRoomImg from '@assets/IMG-20260303-WA0024_1772845898560.jpg';
import groupRoomImg from '@assets/IMG-20260303-WA0030_1772845898342.jpg';
import gazeboImg1 from '@assets/IMG-20260303-WA0034_1772846413394.jpg';
import gazeboImg2 from '@assets/IMG-20260303-WA0035_1772846432370.jpg';

import newHeroImg from '@assets/Screenshot_2026-03-09-09-06-42-62_680d03679600f7af0b4c700c6b27_1773027591337.jpg';

import riverImg1 from '@assets/IMG-20260303-WA0033_1773027616318.jpg';
import riverImg2 from '@assets/IMG-20260303-WA0023_1773027616362.jpg';
import riverImg3 from '@assets/IMG-20260303-WA0021_1773027616385.jpg';

import irpuFallsImg from '@assets/1543954058_44797851_2571112446248834_7097048030569824256_o_257_1772845898083.jpg';
import nagarholeSafariImg from '@assets/karnataka-has-suspended-safaris-at-bandipur-and-nagarhole-tige_1772845898108.jpg';
import brahmagiriTrekImg from '@assets/brahmagiri1_1772845898128.jpg';
import gardenImg from '@assets/IMG-20260303-WA0023_1772845898631.jpg';

import vtImg3 from '@assets/IMG-20260303-WA0034_1772845898216.jpg';
import vtImg4 from '@assets/IMG-20260303-WA0033_1772845898255.jpg';
import vtImg6 from '@assets/IMG-20260303-WA0025_1772845898521.jpg';
import vtImg7 from '@assets/IMG-20260303-WA0022_1772845898594.jpg';
import vtImg8 from '@assets/IMG-20260303-WA0021_1772845898671.jpg';
import vtImg9 from '@assets/IMG-20260303-WA0018_1772845898702.jpg';

import newEstatePath from '@assets/WhatsApp_Image_2026-06-01_at_1.02.04_AM_1780256778188.jpeg';
import newBedroomImg from '@assets/WhatsApp_Image_2026-06-01_at_1.02.04_AM_(1)_1780256861668.jpeg';
import logoImg from '@assets/WhatsApp_Image_2026-06-01_at_1.02.03_AM_1780256908823.jpeg';
import coffeeEstateImg from '@assets/WhatsApp_Image_2026-06-01_at_1.02.03_AM_(1)_1780257200280.jpeg';

const FadeIn = ({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    className={className}
  >
    {children}
  </motion.div>
);

const PanoramicTour = () => {
  const [activeTab, setActiveTab] = useState(0);
  const panoramas = [
    { img: newEstatePath, title: 'Estate Path', desc: 'A walk through our lush coffee plantations.' },
    { img: vtImg3, title: 'Outdoor Seating', desc: 'Perfect for morning coffee and birdwatching.' },
    { img: vtImg4, title: 'Stream View', desc: 'The calming Kutta stream right at our edge.' },
    { img: newBedroomImg, title: 'Bedroom', desc: 'Comfortable and cozy rooms for a restful stay.' },
    { img: vtImg6, title: 'Veranda', desc: 'Relax and enjoy the forest breeze.' },
    { img: vtImg7, title: 'Lush Exteriors', desc: 'Surrounded by nature on all sides.' },
    { img: vtImg8, title: 'River Bank', desc: 'Private access to the natural stream.' },
    { img: vtImg9, title: 'Main Cottage', desc: 'Traditional architecture with modern comfort.' },
  ];

  return (
    <div className="space-y-10">
      <div className="relative aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-white/10 group shadow-2xl bg-black">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full"
        >
          <motion.div
            className="w-[120%] h-full flex"
            animate={{ x: ['-10%', '0%', '-10%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            <img src={panoramas[activeTab].img} className="w-full h-full object-cover" alt="Panorama" />
          </motion.div>
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute bottom-8 left-8 right-8 z-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 bg-accent px-4 py-1.5 rounded-full w-fit">
              <Compass className="w-4 h-4 text-white animate-spin-slow" />
              <span className="text-white font-medium uppercase tracking-[0.2em] text-[10px]">
                360° Immersive Experience
              </span>
            </div>
            <h3 className="font-display text-3xl text-white">{panoramas[activeTab].title}</h3>
            <p className="text-white/70 max-w-lg text-sm">{panoramas[activeTab].desc}</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab((activeTab - 1 + panoramas.length) % panoramas.length)}
              className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-accent transition-all border border-white/20 text-white"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {panoramas.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${activeTab === i ? 'w-12 bg-accent' : 'w-3 bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>
            <button
              onClick={() => setActiveTab((activeTab + 1) % panoramas.length)}
              className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-accent transition-all border border-white/20 text-white"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
        {panoramas.map((p, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`group relative aspect-video rounded-xl overflow-hidden border transition-all duration-500 ${activeTab === i ? 'border-accent ring-2 ring-accent/20' : 'border-white/5 grayscale hover:grayscale-0'}`}
          >
            <img
              src={p.img}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              alt={p.title}
            />
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${activeTab === i ? 'bg-transparent' : 'bg-black/40 group-hover:bg-transparent'}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const contactSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    dates: z.string().optional(),
    guests: z.number().min(1, 'At least 1 guest is required'),
    message: z.string().min(1, 'Message is required'),
  });

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      dates: '',
      guests: 2,
      message: '',
    },
  });

  const createInquiry = useCreateInquiry();

  function onSubmit(values: z.infer<typeof contactSchema>) {
    const inquiryData = {
      name: values.name,
      phone: 'N/A',
      checkIn: values.dates || 'TBD',
      checkOut: 'TBD',
      guests: values.guests,
      message: values.message,
    };
    createInquiry.mutate(
      { data: inquiryData },
      {
        onSuccess: () => form.reset(),
      },
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground woodpecker-gradient overflow-hidden">
      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Sticky Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-background/90 backdrop-blur-md py-4 shadow-xl border-b border-white/5' : 'bg-transparent py-6'}`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3 font-display text-2xl font-medium tracking-wider text-white">
            <img
              src={logoImg}
              alt="The Woodpecker Logo"
              className="w-10 h-10 object-contain rounded-full bg-white/10 p-0.5"
            />
            The Woodpecker
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/70 uppercase tracking-widest">
              <a href="#" className="hover:text-accent transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-accent transition-colors">
                About
              </a>
              <a href="#rooms" className="hover:text-accent transition-colors">
                Rooms
              </a>
              <a href="#tour" className="hover:text-accent transition-colors">
                Virtual Tour
              </a>
              <a href="#experiences" className="hover:text-accent transition-colors">
                Experiences
              </a>
              <a href="#location" className="hover:text-accent transition-colors">
                Location
              </a>
            </div>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-accent hover:bg-accent/80 text-white rounded-full px-6 py-5 shadow-lg hover:shadow-accent/20 transition-all"
            >
              Reserve
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY, opacity: heroOpacity }}>
          <img src={newHeroImg} alt="The Woodpecker Homestay Property" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/90" />
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <FadeIn>
            <span className="inline-block text-accent text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-4 opacity-90">
              Coffee Plantation Retreat • Coorg
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight tracking-tight">
              The Woodpecker Homestay
            </h1>
            <div className="h-[1px] w-32 bg-accent/40 mx-auto mb-8 shadow-[0_0_10px_rgba(180,140,80,0.3)]" />
            <p className="text-xl md:text-2xl text-white/80 font-light tracking-wide mb-12 max-w-2xl mx-auto leading-relaxed">
              Wake up to flowing waters, whispering trees, and the rhythm of the wild.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)}
                className="px-10 py-4 rounded-full bg-accent text-white text-lg font-medium shadow-xl shadow-accent/20 hover:bg-accent/90 transition-all w-full sm:w-auto"
              >
                Reserve Your Stay
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-4 rounded-full border border-white/20 text-white hover:bg-white/5 transition-all text-lg font-medium backdrop-blur-sm w-full sm:w-auto"
              >
                Explore the Retreat
              </motion.button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-8">Where Nature Meets Comfort</h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
              Nestled in the heart of Manchalli Village &amp; Post, South Kodagu (Kutta – 571250), The
              Woodpecker Homestay is surrounded by lush coffee plantations and blessed with a natural
              swimming stream. It is a sanctuary designed for those who seek the authentic Coorg
              experience, undisturbed by the rush of the modern world.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 border-y border-white/5 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Droplets />, title: 'Natural Stream', desc: 'Private access to a flowing stream' },
              { icon: <Tent />, title: 'Peaceful Stay', desc: 'Limited rooms for ultimate privacy' },
              { icon: <Coffee />, title: 'Coorg Food', desc: 'Authentic, home-style local cuisine' },
              { icon: <Map />, title: 'Prime Location', desc: 'Close to major tourist attractions' },
            ].map((item, i) => (
              <FadeIn
                key={i}
                delay={i * 0.1}
                className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-accent mb-6">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl text-white mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tagline Strip */}
      <section className="py-20 bg-primary/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <p className="font-display text-3xl md:text-5xl text-white italic leading-tight">
              "Not just a stay. A pause between the forest and the river."
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stay Options */}
      <section id="rooms" className="py-24 px-6 max-w-7xl mx-auto">
        <FadeIn className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Stay Options</h2>
          <div className="h-px w-16 bg-accent mx-auto" />
        </FadeIn>

        <div className="space-y-32">
          {/* Room 1 */}
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <FadeIn className="w-full lg:w-1/2">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl shadow-black/40 group">
                <img
                  src={familyRoomImg}
                  alt="Cozy Family Room"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 border border-white/10 rounded-3xl" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="w-full lg:w-1/2 space-y-6">
              <h3 className="font-display text-3xl md:text-4xl text-white">Cozy Family Room</h3>
              <p className="text-lg text-muted-foreground">
                Spacious and airy, ideal for families. Located close to the natural stream, this room
                offers comfortable bedding, a constant plantation breeze, and a deeply peaceful
                atmosphere.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Stream proximity
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Family-sized bedding
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Plantation breeze
                </li>
              </ul>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="bg-accent hover:bg-accent/80 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-accent/20 transition-all"
              >
                Reserve Cozy Room
              </Button>
            </FadeIn>
          </div>

          {/* Room 2 */}
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
            <FadeIn className="w-full lg:w-1/2">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl shadow-black/40 group">
                <img
                  src={plantationRoomImg}
                  alt="Plantation View Room"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 border border-white/10 rounded-3xl" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="w-full lg:w-1/2 space-y-6">
              <h3 className="font-display text-3xl md:text-4xl text-white">Plantation View Room</h3>
              <p className="text-lg text-muted-foreground">
                Cozy and greenery-facing, perfectly tailored for couples or small families seeking calm
                mornings and quiet surroundings among the coffee plants.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Lush greenery views
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Ideal for couples
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Quiet &amp; serene
                </li>
              </ul>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="bg-accent hover:bg-accent/80 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-accent/20 transition-all"
              >
                Reserve Plantation Room
              </Button>
            </FadeIn>
          </div>

          {/* Room 3 */}
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <FadeIn className="w-full lg:w-1/2">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl shadow-black/40 group">
                <img
                  src={groupRoomImg}
                  alt="Group Retreat Room"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 border border-white/10 rounded-3xl" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="w-full lg:w-1/2 space-y-6">
              <h3 className="font-display text-3xl md:text-4xl text-white">Group Retreat Room</h3>
              <p className="text-lg text-muted-foreground">
                Designed for friends and larger groups with multiple bedding arrangements.
                Well-ventilated and highly comfortable for shared stays and making memories.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Multiple beds
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Well-ventilated
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Large floor space
                </li>
              </ul>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="bg-accent hover:bg-accent/80 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-accent/20 transition-all"
              >
                Reserve Group Room
              </Button>
            </FadeIn>
          </div>
        </div>

        {/* Capacity Panel */}
        <FadeIn delay={0.4} className="mt-24">
          <div className="glass-panel rounded-3xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/10" />
            <div className="relative z-10">
              <h4 className="font-display text-2xl text-white mb-2">Property Capacity</h4>
              <p className="text-muted-foreground">Exclusive and limited for your peace of mind</p>
            </div>
            <div className="relative z-10 flex flex-wrap justify-center gap-6 md:gap-12">
              <div className="text-center">
                <span className="block text-3xl font-display text-white mb-1">3</span>
                <span className="text-sm text-accent uppercase tracking-wider">Total Rooms</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-display text-white mb-1">12</span>
                <span className="text-sm text-accent uppercase tracking-wider">Standard Beds</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-display text-white mb-1">6</span>
                <span className="text-sm text-accent uppercase tracking-wider">Extra Beds</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-display text-white mb-1">18</span>
                <span className="text-sm text-accent uppercase tracking-wider">Max Guests</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Tariff & Inclusions */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <FadeIn>
          <div className="bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 rounded-3xl p-10 md:p-14 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />

            <h2 className="font-display text-3xl md:text-4xl text-white mb-8">Tariff &amp; Inclusions</h2>

            <div className="text-5xl md:text-6xl font-display text-accent mb-6 flex justify-center items-end gap-2">
              ₹2,500 <span className="text-xl text-muted-foreground font-sans mb-2">/ person</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 text-left max-w-2xl mx-auto mt-12">
              <div className="space-y-4 bg-background/40 p-6 rounded-2xl">
                <h4 className="text-white font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Included
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Breakfast and Dinner</li>
                  <li>• 24-hour hot water</li>
                  <li>• Access to natural stream</li>
                  <li>• Morning/evening coffee/tea &amp; snacks</li>
                </ul>
              </div>

              <div className="space-y-4 bg-background/40 p-6 rounded-2xl">
                <h4 className="text-white font-medium flex items-center gap-2">
                  <Info className="w-5 h-5 text-accent" /> Important Notes
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Kids above 7 fully charged</li>
                  <li>• Lunch available at extra cost</li>
                  <li>• Starters available on pre-order</li>
                </ul>
              </div>
            </div>

            <div className="mt-12">
              <Button
                onClick={() => setIsModalOpen(true)}
                className="bg-accent hover:bg-accent/80 text-white px-10 py-6 text-lg rounded-full"
              >
                Check Availability
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Virtual Tour Section */}
      <section id="tour" className="py-24 px-6 bg-secondary/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Virtual Forest Tour</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Immerse yourself in our forest sanctuary with our interactive panoramic experience.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <PanoramicTour />
          </FadeIn>
        </div>
      </section>

      {/* River Section */}
      <section id="river" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="w-full lg:w-1/2 space-y-8">
              <FadeIn>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
                  <Droplets className="w-4 h-4" />
                  <span>Natural Stream Access</span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
                  The Kutta River
                </h2>
                <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed">
                  Just steps away from the homestay, the gentle Kutta river flows through the landscape,
                  creating a serene natural soundtrack to your stay. This peaceful waterside sanctuary is
                  the perfect place to unwind and reconnect with nature.
                </p>
                <div className="grid sm:grid-cols-2 gap-6 pt-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                      <Droplets className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Crystal Clear Waters</h4>
                      <p className="text-white/40 text-sm">Natural, flowing waters perfect for wading.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                      <Sunrise className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Peaceful Ambiance</h4>
                      <p className="text-white/40 text-sm">Listen to the soothing river sounds.</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="w-full lg:w-1/2">
              <FadeIn delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <img
                        src={riverImg1}
                        alt="Kutta River"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <img
                        src={riverImg3}
                        alt="River Bank"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  <div className="pt-12">
                    <div className="aspect-[4/6] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <img
                        src={riverImg2}
                        alt="Stream View"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Gazebo Section */}
      <section className="py-24 px-6 bg-[#0a1a14] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/dark-wood.png')]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2 space-y-8">
              <FadeIn>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
                  <Coffee className="w-4 h-4" />
                  <span>Estate Sanctuary</span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
                  The Estate Gazebo
                </h2>
                <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed">
                  A peaceful corner tucked away within our coffee plantation. Our traditional gazebo is
                  designed as a quiet retreat for those moments when you want to truly disconnect.
                </p>
                <div className="grid sm:grid-cols-2 gap-6 pt-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                      <Quote className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Read &amp; Reflect</h4>
                      <p className="text-white/40 text-sm">Perfect lighting and silence for your favorite book.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                      <Sunrise className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Morning Coffee</h4>
                      <p className="text-white/40 text-sm">Enjoy your estate brew surrounded by birdsong.</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="w-full lg:w-1/2">
              <FadeIn delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-[4/6] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                    <img
                      src={gazeboImg1}
                      alt="Gazebo Interior"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="aspect-[4/6] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl mt-10">
                    <img
                      src={gazeboImg2}
                      alt="Gazebo View"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Experiences Section */}
      <section id="experiences" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="inline-block text-accent text-sm font-medium tracking-[0.3em] uppercase mb-4">
              Explore Around
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Nearby Experiences</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The Woodpecker is perfectly positioned to explore the best of South Kodagu and the
              surrounding region.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
            {[
              {
                img: irpuFallsImg,
                title: 'Iruppu Falls',
                tag: 'Waterfall',
                distance: '12 km',
                desc: "One of Karnataka's most sacred waterfalls, cascading 170 feet into a holy pool.",
                longDesc:
                  'Iruppu Falls (Lakshmana Tirtha Falls) is a breathtaking 170-foot waterfall on the Lakshmana Tirtha river. It holds deep religious significance — devotees believe bathing in its waters during Shivaratri cleanses sins. The lush forest trek to reach the falls is a serene experience in itself.',
                tall: true,
              },
              {
                img: nagarholeSafariImg,
                title: 'Nagarhole Safari',
                tag: 'Wildlife',
                distance: '25 km',
                desc: 'Spot tigers, leopards, elephants and wild dogs in their natural habitat.',
                longDesc:
                  "Nagarhole National Park (Rajiv Gandhi National Park) is one of India's premier tiger reserves. Morning and evening jeep safaris through the dense deciduous forest offer incredible chances to spot tigers, leopards, wild elephants, gaur, and the elusive Indian wild dog (Dhole).",
                tall: false,
              },
              {
                img: brahmagiriTrekImg,
                title: 'Brahmagiri Trek',
                tag: 'Trekking',
                distance: '18 km',
                desc: 'A thrilling trek through shola forests with panoramic views over three states.',
                longDesc:
                  "Brahmagiri Wildlife Sanctuary offers one of South India's most rewarding high-altitude treks. The trail winds through dense shola forests and grasslands, culminating in sweeping views over Kerala, Karnataka, and Tamil Nadu. The peak stands at 1,608 meters and is home to rare flora and Nilgiri tahrs.",
                tall: false,
              },
              {
                img: coffeeEstateImg,
                title: 'Coffee Estate Walk',
                tag: 'Plantation',
                distance: 'On-site',
                desc: 'Walk through our very own coffee and pepper plantation with a guided tour.',
                longDesc:
                  "Step into the world of Coorg's famous coffee culture right at The Woodpecker. Our guided plantation walk takes you through rows of Arabica and Robusta coffee plants, interspersed with cardamom, pepper, and silver oak. Learn how coffee is grown, harvested, and processed — from bean to cup.",
                tall: false,
              },
              {
                img: gardenImg,
                title: 'Nisargadhama',
                tag: 'Nature Park',
                distance: '32 km',
                desc: 'A forested river island with deer, peacocks, bamboo groves, and elephant rides.',
                longDesc:
                  "Nisargadhama is a forested island on the Kaveri river, connected to the mainland by a bamboo hanging bridge. Inside you'll find spotted deer, rabbits, peacocks, and giant bamboo groves. Elephant rides and boating are available, making it a perfect family excursion.",
                tall: false,
              },
            ].map((exp, idx) => (
              <FadeIn key={idx} delay={idx * 0.08} className={exp.tall ? 'md:row-span-2' : ''}>
                <Dialog>
                  <DialogTrigger asChild>
                    <div
                      className={`group relative rounded-2xl overflow-hidden cursor-pointer border border-white/5 shadow-2xl ${exp.tall ? 'h-full min-h-[420px]' : 'h-64'}`}
                    >
                      <img
                        src={exp.img}
                        alt={exp.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                      <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                        <span className="bg-accent/90 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
                          {exp.tag}
                        </span>
                        <span className="bg-black/50 backdrop-blur-sm text-white/80 text-[10px] px-3 py-1 rounded-full flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5" /> {exp.distance}
                        </span>
                      </div>

                      <div className="absolute bottom-0 left-0 p-5 w-full">
                        <h4 className="font-display text-xl text-white mb-1 group-hover:text-accent transition-colors duration-300">
                          {exp.title}
                        </h4>
                        <p className="text-white/60 text-xs leading-relaxed line-clamp-2 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                          {exp.desc}
                        </p>
                        <div className="flex items-center gap-1.5 text-accent text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span>Read more</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="bg-background/95 backdrop-blur-xl border-white/10 text-white max-w-2xl rounded-3xl">
                    <div className="space-y-6 py-2">
                      <div className="aspect-video rounded-2xl overflow-hidden relative">
                        <img src={exp.img} alt={exp.title} className="w-full h-full object-cover" />
                        <div className="absolute top-4 left-4">
                          <span className="bg-accent/90 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
                            {exp.tag}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-white/40 text-xs mb-3">
                          <MapPin className="w-3 h-3 text-accent" /> {exp.distance} from The Woodpecker
                        </div>
                        <h2 className="font-display text-3xl text-white mb-3">{exp.title}</h2>
                        <p className="text-white/70 leading-relaxed text-base italic mb-4 border-l-2 border-accent/40 pl-4">
                          "{exp.desc}"
                        </p>
                        <p className="text-muted-foreground leading-relaxed text-sm">{exp.longDesc}</p>
                      </div>
                      <Button
                        onClick={() => setIsModalOpen(true)}
                        className="w-full bg-accent hover:bg-accent/90 text-white py-6 rounded-xl"
                      >
                        Plan Your Visit During Stay
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl text-white mb-4">Homestay Facilities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Designed to provide modern comfort while remaining deeply connected to nature.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: <Thermometer />, label: '24-hr Hot Water' },
              { icon: <Droplets />, label: 'Natural Stream' },
              { icon: <Flame />, label: 'Riverside Campfire' },
              { icon: <Tent />, label: 'Plantation Surroundings' },
              { icon: <Sunrise />, label: 'Coffee, Tea & Snacks' },
            ].map((facility, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-background/50 border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 hover:bg-white/5 transition-all aspect-square group cursor-default">
                  <div className="text-accent group-hover:scale-110 transition-transform duration-300">
                    {facility.icon}
                  </div>
                  <span className="text-white text-sm font-medium">{facility.label}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Find Us Section */}
      <section id="location" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Find Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your journey into the wild begins here. We are located in the heart of Manchalli, Kutta.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="w-full aspect-[21/9] min-h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 group">
              <iframe
                title="The Woodpecker Homestay location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3896.782012177341!2d75.92215919999999!3d12.0063234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba5dc4220b33c03%3A0xc47e3379659f0f97!2sThe%20Woodpecker%20homestay!5e0!3m2!1sen!2sin!4v1710156553257!5m2!1sen!2sin"
                className="w-full h-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex justify-center mt-6">
              <a
                href="https://maps.app.goo.gl/nKtvoDsBAzcLCqeD9?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-accent hover:bg-accent/80 text-white px-8 py-4 rounded-full text-base font-medium shadow-lg hover:shadow-accent/20 transition-all"
              >
                <MapPin className="w-5 h-5" />
                Get Directions on Google Maps
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="glass-panel p-8 rounded-3xl text-center">
                <MapPin className="w-8 h-8 text-accent mx-auto mb-4" />
                <h4 className="text-white font-display text-xl mb-2">Address</h4>
                <p className="text-muted-foreground text-sm">
                  Manchalli Village &amp; Post, South Kodagu, Kutta – 571250
                </p>
              </div>
              <div className="glass-panel p-8 rounded-3xl text-center">
                <Coffee className="w-8 h-8 text-accent mx-auto mb-4" />
                <h4 className="text-white font-display text-xl mb-2">Nearby</h4>
                <p className="text-muted-foreground text-sm">
                  Close to Iruppu Falls, Nagarhole Safari, and Brahmagiri Trek
                </p>
              </div>
              <div className="glass-panel p-8 rounded-3xl text-center">
                <Sunrise className="w-8 h-8 text-accent mx-auto mb-4" />
                <h4 className="text-white font-display text-xl mb-2">Atmosphere</h4>
                <p className="text-muted-foreground text-sm">
                  Surrounded by coffee plantations and a natural stream
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section className="py-32 px-6 relative overflow-hidden bg-[#0a1a14]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -ml-64 -mb-64" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 space-y-10">
              <FadeIn>
                <h2 className="font-display text-5xl md:text-6xl text-white mb-6 leading-tight">
                  Start Your Journey
                </h2>
                <p className="text-xl text-white/60 font-light leading-relaxed">
                  We invite you to experience the raw beauty of Kutta. Reach out to us for a personalized
                  stay that blends adventure with serenity.
                </p>
              </FadeIn>

              <div className="space-y-8 pt-4">
                {[
                  {
                    icon: <MapPin />,
                    title: 'The Location',
                    detail: 'Manchalli Village, South Kodagu, Kutta – 571250',
                  },
                  {
                    icon: <Coffee />,
                    title: 'The Experience',
                    detail: 'Surrounded by Coffee & Pepper Plantations',
                  },
                  {
                    icon: <Droplets />,
                    title: 'Natural Stream',
                    detail: 'Private access to the river directly from our property',
                  },
                ].map((item, i) => (
                  <FadeIn key={i} delay={0.1 * i} className="flex gap-6 items-start group">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-display text-xl mb-1">{item.title}</h4>
                      <p className="text-white/50 text-sm leading-relaxed">{item.detail}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <FadeIn delay={0.2}>
                <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel className="text-white/70 text-sm uppercase tracking-widest font-medium flex items-center gap-2">
                              <UserPlus className="w-4 h-4 text-accent" /> Your Name
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter your full name"
                                className="bg-white/5 border-white/10 focus:border-accent/50 transition-all rounded-2xl h-14 text-white text-lg px-6"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid md:grid-cols-2 gap-8">
                        <FormField
                          control={form.control}
                          name="dates"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel className="text-white/70 text-sm uppercase tracking-widest font-medium flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-accent" /> Preferred Dates
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="MM/DD - MM/DD"
                                  className="bg-white/5 border-white/10 focus:border-accent/50 transition-all rounded-2xl h-14 text-white text-lg px-6"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="guests"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel className="text-white/70 text-sm uppercase tracking-widest font-medium flex items-center gap-2">
                                <Users className="w-4 h-4 text-accent" /> Total Guests
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  className="bg-white/5 border-white/10 focus:border-accent/50 transition-all rounded-2xl h-14 text-white text-lg px-6"
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel className="text-white/70 text-sm uppercase tracking-widest font-medium flex items-center gap-2">
                              <MessageSquare className="w-4 h-4 text-accent" /> Message
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Share your preferences or any questions..."
                                className="bg-white/5 border-white/10 focus:border-accent/50 transition-all rounded-2xl min-h-[150px] text-white text-lg p-6 resize-none"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full bg-accent hover:bg-accent/90 text-white h-16 rounded-2xl text-xl font-display shadow-2xl shadow-accent/20 transition-all group"
                        disabled={createInquiry.isPending}
                      >
                        {createInquiry.isPending ? (
                          'Connecting...'
                        ) : (
                          <span className="flex items-center gap-3">
                            Submit Your Enquiry
                            <Sunrise className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </span>
                        )}
                      </Button>
                    </form>
                  </Form>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={logoImg}
                alt="The Woodpecker Logo"
                className="w-16 h-16 object-contain rounded-full bg-white/5 p-1"
              />
              <h3 className="font-display text-3xl text-white">The Woodpecker Homestay</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A premium forest retreat nestled in the coffee heartlands of Kutta, South Kodagu.
              Experience nature in its purest form.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/the_woodpecker_stay_"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/woodpeckerhomestay/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="mailto:thewoodpeckerstay@gmail.com"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-display text-xl">Quick Links</h4>
            <nav className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="#" className="hover:text-accent transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-accent transition-colors">
                About
              </a>
              <a href="#rooms" className="hover:text-accent transition-colors">
                Rooms
              </a>
              <a href="#tour" className="hover:text-accent transition-colors">
                Virtual Tour
              </a>
              <a href="#experiences" className="hover:text-accent transition-colors">
                Experiences
              </a>
              <a href="#location" className="hover:text-accent transition-colors">
                Location
              </a>
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-display text-xl">Contact</h4>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground">
              <a href="tel:+919902230943" className="flex items-center gap-3 hover:text-accent transition-colors">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                +91 99022 30943
              </a>
              <a
                href="https://wa.me/918618212993"
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 text-accent shrink-0" />
                +91 86182 12993
              </a>
              <a
                href="mailto:thewoodpeckerstay@gmail.com"
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" />
                thewoodpeckerstay@gmail.com
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
                <span>Manchalli Village &amp; Post, South Kodagu, Kutta – 571250</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-display text-xl">Reserve Now</h4>
            <p className="text-muted-foreground text-sm">
              Book your stay at The Woodpecker for an unforgettable experience in the wilds of Coorg.
            </p>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-accent hover:bg-accent/90 text-white rounded-xl py-6"
            >
              Book Your Stay
            </Button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">© 2024 The Woodpecker Homestay. All rights reserved.</p>
          <p className="text-muted-foreground text-sm">Manchalli, Kutta, South Kodagu, Karnataka</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918618212993?text=Hi%2C%20I%20am%20interested%20in%20booking%20a%20stay%20at%20The%20Woodpecker%20Homestay!"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-13 h-13 flex items-center justify-center rounded-full bg-[#0a1a14] border border-accent/30 shadow-lg shadow-accent/20 transition-all duration-300 hover:scale-110 hover:shadow-accent/40 hover:border-accent/60"
        style={{ boxShadow: '0 0 18px 4px rgba(155,195,120,0.18), 0 2px 12px rgba(0,0,0,0.4)' }}
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-accent" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
