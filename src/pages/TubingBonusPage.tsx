import { useState } from 'react';
import { MapPin, Snowflake, Clock, Users, Ticket, CircleDot, Ruler, Footprints, CloudSnow, Sparkles, Home, Plus, ChevronDown, Quote, Play } from 'lucide-react';
import VideoModal from '../components/VideoModal';
import Modal from '../components/Modal';

interface TubingBonusPageProps {
  onBookNow: () => void;
}

type FeatureKey = 'onsite' | 'snowmaking' | 'experience' | null;

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  theme: 'orange' | 'ice';
}

const testimonials: Testimonial[] = [
  {
    quote: "I've been an owner for almost 20 years and have stayed at these villas everyt year.",
    name: "Theresa G.",
    title: "Vacation Owners",
    theme: "orange"
  },
  {
    quote: "Going to PMV gives my husband & 1 a moment to disconnect from the fast pace of life & truly enjoy ourselves.",
    name: "Kellen O.",
    title: "Vacation Owners",
    theme: "ice"
  },
  {
    quote: "We have been going for 30 years!!! So many fun traditions have been celebrated here. Now I get to take my daughter with her friends. So many fabulous updates. Great job!!!",
    name: "Alida Rizzo",
    title: "Vacation Owners",
    theme: "orange"
  },
  {
    quote: "As an owner of an exploria timeshare in Orlando, I had the privilege to stay a few nights at their pocono resort. Highly recommend! The villas are huge and there's just so much space. There is a lot to do as well. Huge huge resort. Highly recommend. Exploria continues to surprise me",
    name: "Tylar Young",
    title: "Vacation Owners",
    theme: "ice"
  },
  {
    quote: "I have been a Owner for many years and it is always a pleasure to spend time in the Villas. The staff, crew members and accomadations are very nice. I always suggest to friends and family to come either with me or on their own. They would be pleased.",
    name: "black berries",
    title: "Vacation Owners",
    theme: "orange"
  }
];

const truncateText = (text: string, wordLimit: number) => {
  const words = text.split(' ');
  if (words.length <= wordLimit) return text;
  return words.slice(0, wordLimit).join(' ') + '...';
};

const features = {
  onsite: {
    title: 'Right On-Site',
    subtitle: 'Steps From Your Villa',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%201.png',
    badge: 'Convenient',
    badgeIcon: 'mappin',
    description: 'Unlike other Pocono attractions requiring a 20-30 minute drive, White Lightning is located directly at Pocono Mountain Villas. Walk from your villa to the lanes in minutes. No need to pack up the car, navigate unfamiliar roads, or waste precious vacation time. When you\'re ready for thrills, just step outside and go.',
    highlights: [
      'Located directly on property',
      'No driving required',
      'Walk from your villa in minutes',
      'More time for family fun'
    ]
  },
  snowmaking: {
    title: '100% Snowmaking',
    subtitle: 'Perfect Conditions, Guaranteed',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%202.png',
    badge: 'Reliable',
    badgeIcon: 'snowflake',
    description: 'White Lightning features state-of-the-art snowmaking capabilities, ensuring lanes are perfectly groomed from late December through mid-March. No more checking weather forecasts or hoping for natural snow. Our professional snowmaking team maintains optimal conditions throughout the season, so you can plan your tubing adventure with confidence.',
    highlights: [
      'Professional-grade snowmaking',
      'Perfectly groomed lanes daily',
      'Season runs Dec through March',
      'Consistent conditions guaranteed'
    ]
  },
  experience: {
    title: 'The Experience',
    subtitle: 'No Experience Required',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%204.png',
    badge: 'Easy Fun',
    badgeIcon: 'sparkles',
    description: 'Unlike skiing or snowboarding, snow tubing requires zero skill or prior experience. Simply sit down in your tube, hold on tight, and let gravity do all the work. It\'s pure, exhilarating fun that anyone can enjoy regardless of age or athletic ability. All equipment is provided on-site, so there\'s nothing to rent or bring.',
    highlights: [
      'Zero skill required',
      'All equipment provided',
      'Safe for all abilities',
      'Just sit and enjoy the ride'
    ]
  }
};

export default function TubingBonusPage({ onBookNow }: TubingBonusPageProps) {
  const [featureLightbox, setFeatureLightbox] = useState<FeatureKey>(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                WHITE LIGHTNING SNOW TUBING
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Get ready for thrills without the skills! White Lightning Snow Tubing at Pocono Mountain Villas is the Poconos' premier winter tubing experience and it's located right on property, steps from your villa. No equipment to rent. No mountain to drive to. Just pure, exhilarating family fun in the snow.
              </p>
              <div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start items-center mb-3">
                  <button
                    onClick={onBookNow}
                    className="w-full sm:w-auto bg-orange-600 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
                  >
                    BOOK NOW
                  </button>
                  <button
                    onClick={() => setIsVideoOpen(true)}
                    className="w-full sm:w-auto bg-transparent border-2 border-orange-600 text-orange-600 p-4 rounded-xl hover:bg-orange-600/10 transition-all flex items-center justify-center"
                    aria-label="Watch video"
                  >
                    <Play size={24} fill="currentColor" />
                  </button>
                </div>
                <p className="text-gray-500 text-sm">
                  Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://jonburtondesign.com/Fire-Ice/images/HOME/Snowtubing.png"
                alt="Family enjoying snow tubing"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 1. Value Breakdown (The Math) */}
      <section className="py-12 sm:py-16 bg-teal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <p className="text-white font-semibold text-lg">4-Day/3-Night Villa Stay</p>
                <p className="text-white/70 text-sm">Up to <span className="line-through">$796</span> Retail Value</p>
              </div>

              <div className="flex items-center justify-center">
                <Plus className="w-10 h-10 text-orange-500" />
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                  <Ticket className="w-7 h-7 text-white" />
                </div>
                <p className="text-white font-semibold text-lg">4 Tubing Passes</p>
                <p className="text-white/70 text-sm">Up to <span className="line-through">$120*</span> Retail Value</p>
              </div>
            </div>

            <div className="hidden lg:block w-px h-24 bg-white/20"></div>
            <div className="lg:hidden w-full h-px bg-white/20"></div>

            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 lg:gap-12">
              <div className="text-center">
                <p className="text-white/70 text-sm mb-1">Total Package Up to <span className="line-through">$916*</span> Retail Value</p>
                <p className="text-white text-3xl sm:text-4xl font-bold">Your Price: $99</p>
                <p className="text-white/70 text-sm mt-1">Refundable Deposit</p>
              </div>

              <button
                onClick={onBookNow}
                className="bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap"
              >
                BOOK NOW
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Makes White Lightning Special
            </h2>
            <p className="text-lg md:text-xl text-gray-700 font-light">
              The Poconos' Premier Tubing Experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-16">
            <div
              onClick={() => setFeatureLightbox('onsite')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={features.onsite.image}
                  alt="On-Site tubing"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <MapPin className="w-4 h-4" />
                    {features.onsite.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{features.onsite.title}</h3>
                  <p className="text-white text-sm drop-shadow-md">{features.onsite.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Located directly at Pocono Mountain Villas. Walk from your villa to the lanes in minutes. No driving required.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <MapPin className="w-4 h-4 text-teal-600" />
                    On-Site
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Clock className="w-4 h-4 text-teal-600" />
                    Quick Access
                  </span>
                </div>
              </div>
            </div>

            <div
              onClick={() => setFeatureLightbox('snowmaking')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={features.snowmaking.image}
                  alt="Snowmaking"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Snowflake className="w-4 h-4" />
                    {features.snowmaking.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{features.snowmaking.title}</h3>
                  <p className="text-white text-sm drop-shadow-md">{features.snowmaking.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  State-of-the-art snowmaking ensures perfectly groomed lanes from late December through mid-March.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Snowflake className="w-4 h-4 text-teal-600" />
                    Guaranteed
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <CloudSnow className="w-4 h-4 text-teal-600" />
                    All Season
                  </span>
                </div>
              </div>
            </div>

            <div
              onClick={() => setFeatureLightbox('experience')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={features.experience.image}
                  alt="Tubing experience"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Sparkles className="w-4 h-4" />
                    {features.experience.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{features.experience.title}</h3>
                  <p className="text-white text-sm drop-shadow-md">{features.experience.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Zero skill required. Sit down, hold on, and let gravity do the work. All equipment provided on-site.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Users className="w-4 h-4 text-teal-600" />
                    All Ages
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Sparkles className="w-4 h-4 text-teal-600" />
                    Easy
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto px-4 sm:px-0">
              <button
                onClick={onBookNow}
                className="w-full sm:w-64 bg-orange-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-xl"
              >
                BOOK NOW
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-3">
              Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. Transparency Section */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-sm font-medium tracking-widest text-gray-400 uppercase mb-4">
                Full Transparency
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                Why is this package only $99?
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  We believe the best way to show you the value of ownership is to let you experience it firsthand.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  In exchange for this promotional rate (saving you over $800), you simply agree to attend a fun, 60-minute resort preview presentation during your stay.
                </p>
                <p className="text-lg text-gray-900 font-medium">
                  There is no obligation to buy—just an obligation to have fun.
                </p>
              </div>
              <div className="mt-10 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm font-semibold ring-2 ring-white">4</div>
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center ring-2 ring-white">
                      <Users className="w-5 h-5 text-gray-600" />
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">
                    <span className="font-semibold text-gray-900">4 guests included</span> in every package
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://jonburtondesign.com/Fire-Ice/images/Accommodations/LivingRoom.webp"
                    alt="Cozy Villa Interior"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-1">
                  <p className="text-xs font-medium tracking-widest text-gray-400 uppercase">Cozy Villa Interior</p>
                  <p className="text-gray-900 font-semibold mt-1">Your Cozy Retreat</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://jonburtondesign.com/Fire-Ice/images/HOME/Snowtubing.png"
                    alt="Family Tubing Action"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-1">
                  <p className="text-xs font-medium tracking-widest text-gray-400 uppercase">Family Tubing Action</p>
                  <p className="text-gray-900 font-semibold mt-1">Your Daily Adventure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium tracking-widest text-teal-600 uppercase mb-4">
              Included With Your Stay
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-800">
              4 Complimentary Tubing Passes
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <Ticket className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">4 Passes Included</p>
                <p className="text-sm text-gray-600 mt-1">Covers up to 4 guests</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Regular Hours</p>
                <p className="text-sm text-gray-600 mt-1">Valid during operating hours</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <CircleDot className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Equipment Provided</p>
                <p className="text-sm text-gray-600 mt-1">Tubes included, nothing to bring</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                <Ruler className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Height Requirement</p>
                <p className="text-sm text-gray-600 mt-1">Must be 40" tall and age 4+</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <Footprints className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Closed-Toe Shoes</p>
                <p className="text-sm text-gray-600 mt-1">Required for safety, no sandals</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                <CloudSnow className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Weather Permitting</p>
                <p className="text-sm text-gray-600 mt-1">Subject to availability</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <button
              onClick={onBookNow}
              className="bg-orange-600 text-white px-10 py-4 rounded-lg text-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              BOOK NOW
            </button>
            <p className="text-gray-600 text-sm mt-4">
              Refundable deposit: <span className="font-semibold text-orange-600">$99</span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-12">
            Perfect For
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="h-56 overflow-hidden">
                <img
                  src="https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%205.png"
                  alt="Family enjoying winter fun"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-1 bg-orange-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-teal-800 mb-3">Families</h3>
                <p className="text-slate-600 leading-relaxed">
                  Safe, supervised fun for all ages.
                </p>
              </div>
            </div>

            <div className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="h-56 overflow-hidden">
                <img
                  src="https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%201.png"
                  alt="Couple enjoying winter together"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-1 bg-orange-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-teal-800 mb-3">Couples</h3>
                <p className="text-slate-600 leading-relaxed">
                  A romantic winter date night.
                </p>
              </div>
            </div>

            <div className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="h-56 overflow-hidden">
                <img
                  src="https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%204.png"
                  alt="Group of friends having fun"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-1 bg-orange-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-teal-800 mb-3">Groups</h3>
                <p className="text-slate-600 leading-relaxed">
                  Perfect for reunions and friend trips.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Owner Testimonials */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              What Guests Are Saying
            </h2>
          </div>
        </div>

        <div className="relative">
          <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-8 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scrollbar-hide touch-scroll">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[280px] sm:w-[350px] bg-white rounded-2xl shadow-lg p-6 sm:p-8 relative snap-start"
              >
                <Quote className={`absolute top-4 sm:top-6 right-4 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 ${testimonial.theme === 'orange' ? 'text-orange-100' : 'text-teal-100'}`} />
                <div className="relative z-10">
                  <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-2">
                    "{truncateText(testimonial.quote, 15)}"
                  </p>
                  <button
                    onClick={() => setSelectedTestimonial(testimonial)}
                    className={`text-sm font-medium mb-4 sm:mb-6 ${testimonial.theme === 'orange' ? 'text-orange-600 hover:text-orange-700' : 'text-teal-600 hover:text-teal-700'} transition-colors`}
                  >
                    Read more
                  </button>
                  <div className="border-t border-gray-100 pt-4">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.title}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex-shrink-0 w-4"></div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-teal-600 uppercase tracking-widest text-sm font-semibold mb-4">Got Questions?</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'Is the $99 really refundable?',
                answer: 'Yes. You receive a $100 Visa Gift card or cash equivalent immediately after your resort preview.'
              },
              {
                question: 'Do I need to bring equipment?',
                answer: 'No! We provide the tubes. Just dress warm and wear closed-toe boots.'
              },
              {
                question: 'Can we choose the dates later?',
                answer: 'Absolutely. You have 12 months to travel with no blackout dates through March 2026.'
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://jonburtondesign.com/Fire-Ice/images/HOME/Hero-Image.png"
            alt="Pocono Mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-teal-900/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Ride?
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Select the Ice Package when you book your Poconos getaway and 4 White Lightning passes are yours.
          </p>
          <button
            onClick={onBookNow}
            className="w-full sm:w-64 bg-orange-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
          >
            BOOK NOW
          </button>
          <p className="text-white/70 text-sm mt-3">
            Your Refundable Deposit Today: <span className="font-bold text-orange-400">$99 Only</span>
          </p>
          <p className="text-sm text-white/70 mt-4">
            No blackout dates during operating season | Book now, pick dates later | 100% refundable deposit
          </p>
        </div>
      </section>

      <Modal
        isOpen={featureLightbox !== null}
        onClose={() => setFeatureLightbox(null)}
        variant="content"
        maxWidth="max-w-4xl"
      >
        {featureLightbox && (
          <div className="max-h-[85vh] overflow-hidden">
            <div className="relative h-64 md:h-80">
              <img
                src={features[featureLightbox].image}
                alt={features[featureLightbox].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-8 right-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg ${featureLightbox === 'snowmaking' ? 'bg-orange-600' : 'bg-teal-600'}`}>
                    {featureLightbox === 'onsite' && <MapPin className="w-6 h-6 text-white" />}
                    {featureLightbox === 'snowmaking' && <Snowflake className="w-6 h-6 text-white" />}
                    {featureLightbox === 'experience' && <Sparkles className="w-6 h-6 text-white" />}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                    {features[featureLightbox].title}
                  </h3>
                </div>
                <p className="text-white/90 text-lg">{features[featureLightbox].subtitle}</p>
              </div>
            </div>
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-20rem)]">
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {features[featureLightbox].description}
              </p>

              <div className="bg-teal-50 border border-teal-100 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Snowflake className="w-5 h-5 text-teal-600" />
                  Feature Highlights
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                  {features[featureLightbox].highlights.map((highlight, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-teal-500 rounded-full" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={selectedTestimonial !== null}
        onClose={() => setSelectedTestimonial(null)}
        variant="content"
        maxWidth="max-w-lg"
      >
        {selectedTestimonial && (
          <>
            <Quote className={`absolute top-6 right-6 w-10 h-10 sm:w-12 sm:h-12 ${selectedTestimonial.theme === 'orange' ? 'text-orange-100' : 'text-teal-100'}`} />
            <div className="relative z-10">
              <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed mb-6 sm:mb-8">
                "{selectedTestimonial.quote}"
              </p>
              <div className="border-t border-gray-100 pt-4 sm:pt-6">
                <p className="text-base sm:text-lg font-semibold text-gray-900">{selectedTestimonial.name}</p>
                <p className="text-sm sm:text-base text-gray-500">{selectedTestimonial.title}</p>
              </div>
            </div>
          </>
        )}
      </Modal>

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl="https://www.youtube.com/embed/PLACEHOLDER_VIDEO_ID"
      />
    </>
  );
}
