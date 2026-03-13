import { useState } from 'react';
import { MapPin, Ship, Clock, Users, Waves, Anchor, Sun, Palmtree, Sparkles, Home, Plus, ChevronDown, Quote, Globe, Play } from 'lucide-react';
import VideoModal from '../components/VideoModal';
import Modal from '../components/Modal';

interface CruiseBonusPageProps {
  onBookNow: () => void;
}

type DestinationKey = 'bahamas' | 'mexico' | 'caribbean' | null;
type CruiseLineKey = 'royal' | 'carnival' | 'norwegian' | null;

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  theme: 'orange' | 'teal';
}

const testimonials: Testimonial[] = [
  {
    quote: "I've been an owner for almost 20 years and Summer Bay is always our favorite place to visit. The cruise voucher was an incredible bonus!",
    name: "Theresa G.",
    title: "Vacation Owners",
    theme: "orange"
  },
  {
    quote: "Going to Summer Bay gives my family a moment to relax and disconnect from the fast pace of life. Adding a cruise made it even better.",
    name: "Kellen O.",
    title: "Vacation Owners",
    theme: "teal"
  },
  {
    quote: "We have been going for years! So many fun traditions have been celebrated here. The cruise package was the cherry on top!",
    name: "Alida Rizzo",
    title: "Vacation Owners",
    theme: "orange"
  },
  {
    quote: "As an owner of an Exploria timeshare, I had the privilege to stay at Summer Bay Orlando. The cruise bonus was amazing. Highly recommend!",
    name: "Tylar Young",
    title: "Vacation Owners",
    theme: "teal"
  },
  {
    quote: "I have been an Owner for many years and it is always a pleasure to spend time at Summer Bay. The cruise voucher made our vacation even more special.",
    name: "B. Berries",
    title: "Verified Owner",
    theme: "orange"
  }
];

const truncateText = (text: string, wordLimit: number) => {
  const words = text.split(' ');
  if (words.length <= wordLimit) return text;
  return words.slice(0, wordLimit).join(' ') + '...';
};

const cruiseLines = {
  royal: {
    name: 'Royal Caribbean',
    logo: 'https://jonburtondesign.com/ORLANDO/Cruise/RoyalCaribbean.svg',
    image: 'https://jonburtondesign.com/ORLANDO/Cruise/RoyalShip.png',
    tagline: 'Adventure Awaits',
    description: 'Royal Caribbean is known for innovative ships featuring world-class entertainment, award-winning dining, and thrilling activities. From the iconic rock climbing walls to the incredible aqua theaters, every voyage is an adventure.',
    excursions: [
      'Perfect Day at CocoCay',
      'Snorkeling crystal-clear waters',
      'Swim with pigs on a private island',
      'Montego Bay',
      'Hikers Playground',
      'Volcano Tour',
      'Party Cove',
      'Chill Beaches'
    ]
  },
  carnival: {
    name: 'Carnival Cruise Line',
    logo: 'https://jonburtondesign.com/ORLANDO/Cruise/Carnival.svg',
    image: 'https://jonburtondesign.com/ORLANDO/Cruise/CarnivalShip.png',
    tagline: 'Choose Fun',
    description: 'Carnival Cruise Line delivers the ultimate fun vacation with exciting entertainment, delicious dining options, and unforgettable shore excursions. Experience the famous Carnival spirit with activities for all ages.',
    excursions: [
      'Explore Mayan ruins',
      'Parasailing adventures',
      'Stingray encounters',
      'Dolphin Cove',
      'Greatest Zip Line adventure',
      'Stingray Sensation',
      'Parasailing',
      'Waterfalls'
    ]
  },
  norwegian: {
    name: 'Norwegian Cruise Line',
    logo: 'https://jonburtondesign.com/ORLANDO/Cruise/Norwegian.svg',
    image: 'https://jonburtondesign.com/ORLANDO/Cruise/NorwegianShip.png',
    tagline: 'Feel Free',
    description: 'Norwegian Cruise Line pioneered Freestyle Cruising, giving you the freedom to dine, dress, and explore on your own schedule. Enjoy innovative ships, world-class entertainment, and incredible destinations.',
    excursions: [
      'Great Stirrup Cay Private Island',
      'Harvest Caye Resort Destination',
      'Dunn\'s River Falls',
      'Snorkeling in Harvest Caye',
      'Catamaran & Snorkel Tours',
      'Stingray City',
      'Beach Breaks at Great Stirrup Cay',
      'Caribbean Adventures'
    ]
  }
};

const destinations = {
  bahamas: {
    title: 'The Bahamas',
    subtitle: 'Crystal Clear Waters',
    image: 'https://jonburtondesign.com/ORLANDO/Cruise/Cruise2.webp',
    badge: 'Crystal Waters',
    badgeIcon: 'waves',
    description: 'Crystal-clear turquoise waters and pristine white-sand beaches await you in the Bahamas. Experience world-class snorkeling in vibrant coral reefs teeming with tropical fish, lounge under swaying palm trees on secluded beaches, and explore charming island towns with colorful colonial architecture.',
    highlights: [
      'World-famous clear turquoise waters',
      'Pristine white-sand beaches',
      'Vibrant coral reef snorkeling',
      'Charming Nassau downtown'
    ]
  },
  mexico: {
    title: 'Mexico',
    subtitle: 'Mayan Ruins & Culture',
    image: 'https://jonburtondesign.com/ORLANDO/Cruise/Cruise4.webp',
    badge: 'Ancient Wonders',
    badgeIcon: 'mappin',
    description: 'Discover the vibrant culture and stunning coastal beauty of Mexico. Explore the ancient Mayan ruins of Cozumel, relax on the stunning beaches of the Riviera Maya, swim in magical cenotes hidden in the jungle, and savor authentic Mexican cuisine from street tacos to fine dining.',
    highlights: [
      'Ancient Mayan ruins & history',
      'Stunning Riviera Maya beaches',
      'Magical cenote swimming',
      'Authentic Mexican cuisine'
    ]
  },
  caribbean: {
    title: 'Western Caribbean',
    subtitle: 'Island Hopping Adventure',
    image: 'https://jonburtondesign.com/ORLANDO/Cruise/Cruise5.webp',
    badge: 'Island Hopping',
    badgeIcon: 'palmtree',
    description: 'Explore the wonders of the Western Caribbean. Experience ancient Mayan ruins, snorkel in world-famous coral reefs, or relax on pristine white-sand beaches at popular tropical destinations.',
    highlights: [
      'Jamaica\'s legendary beaches',
      'Grand Cayman\'s Seven Mile Beach',
      'Lush jungle adventures',
      'Diverse island cultures'
    ]
  }
};

export default function CruiseBonusPage({ onBookNow }: CruiseBonusPageProps) {
  const [destinationLightbox, setDestinationLightbox] = useState<DestinationKey>(null);
  const [cruiseLineLightbox, setCruiseLineLightbox] = useState<CruiseLineKey>(null);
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
               5-DAY CARIBBEAN CRUISE VOUCHER
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Dreaming of the ocean? We're making your Florida vacation even better. When you book your Summer Bay Orlando stay and attend the Owner Update, you automatically receive a 5-Day/4-Night Complimentary Cruise Vacation for Two Adults. This isn't an upgrade—it's included in your $99 package.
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
                    className="w-full sm:w-auto bg-transparent border-2 border-teal-600 text-teal-600 p-4 rounded-xl hover:bg-teal-600/10 transition-all flex items-center justify-center"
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
                src="https://jonburtondesign.com/ORLANDO/Cruise/CruiseCardImage.webp"
                alt="Cruise ship sailing in the Caribbean"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-teal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <p className="text-white font-semibold text-lg">4-Day/3-Night Condo Stay</p>
                <p className="text-white/70 text-sm">Up to <span className="line-through">$796</span> Retail Value</p>
              </div>

              <div className="flex items-center justify-center">
                <Plus className="w-10 h-10 text-orange-500" />
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                  <Ship className="w-7 h-7 text-white" />
                </div>
                <p className="text-white font-semibold text-lg">5-Day Cruise Voucher</p>
                <p className="text-white/70 text-sm">Up to <span className="line-through">$1,975*</span> Retail Value</p>
              </div>
            </div>

            <div className="hidden lg:block w-px h-24 bg-white/20"></div>
            <div className="lg:hidden w-full h-px bg-white/20"></div>

            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 lg:gap-12">
              <div className="text-center">
                <p className="text-white/70 text-sm mb-1">Total Package Up to <span className="line-through">$2,771*</span> Retail Value</p>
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
              Three Stunning Destinations
            </h2>
            <p className="text-lg md:text-xl text-gray-700 font-light">
              Choose Your Caribbean Paradise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-16">
            <div
              onClick={() => setDestinationLightbox('bahamas')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={destinations.bahamas.image}
                  alt="The Bahamas"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Waves className="w-4 h-4" />
                    {destinations.bahamas.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{destinations.bahamas.title}</h3>
                  <p className="text-white text-sm drop-shadow-md">{destinations.bahamas.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Crystal clear waters. World-class snorkeling in vibrant coral reefs.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Waves className="w-4 h-4 text-teal-600" />
                    Snorkeling
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Sun className="w-4 h-4 text-teal-600" />
                    Beaches
                  </span>
                </div>
              </div>
            </div>

            <div
              onClick={() => setDestinationLightbox('mexico')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={destinations.mexico.image}
                  alt="Mexico"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <MapPin className="w-4 h-4" />
                    {destinations.mexico.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{destinations.mexico.title}</h3>
                  <p className="text-white text-sm drop-shadow-md">{destinations.mexico.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Ancient wonders. Discover vibrant culture and the Mayan ruins of Cozumel.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <MapPin className="w-4 h-4 text-teal-600" />
                    Ruins
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Globe className="w-4 h-4 text-teal-600" />
                    Culture
                  </span>
                </div>
              </div>
            </div>

            <div
              onClick={() => setDestinationLightbox('caribbean')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={destinations.caribbean.image}
                  alt="Western Caribbean"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Palmtree className="w-4 h-4" />
                    {destinations.caribbean.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{destinations.caribbean.title}</h3>
                  <p className="text-white text-sm drop-shadow-md">{destinations.caribbean.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Island hopping. Jamaica's vibes and Grand Cayman's Seven Mile Beach.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Palmtree className="w-4 h-4 text-teal-600" />
                    Islands
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Sparkles className="w-4 h-4 text-teal-600" />
                    Adventure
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
                  We believe the best way to show you the value of ownership is to let you experience it firsthand. In exchange for this promotional rate, you simply agree to attend a fun, 60-minute Owner Update resort preview presentation during your stay at Summer Bay Orlando.
                </p>
                <p className="text-lg text-gray-900 font-medium">
                  There is no obligation to buy—just an obligation to have fun.
                </p>
              </div>
              <div className="mt-10 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm font-semibold ring-2 ring-white">2</div>
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center ring-2 ring-white">
                      <Users className="w-5 h-5 text-gray-600" />
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">
                    <span className="font-semibold text-gray-900">2 adults included</span> on cruise voucher
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://jonburtondesign.com/ORLANDO/Accomodations/LivingRoom1.webp"
                    alt="Your Florida Base"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <p className="absolute bottom-4 left-4 text-white font-semibold text-lg drop-shadow-lg">Your Florida Base</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://jonburtondesign.com/ORLANDO/Cruise/CruiseCardImage.webp"
                    alt="Your Ocean Escape"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <p className="absolute bottom-4 left-4 text-white font-semibold text-lg drop-shadow-lg">Your Ocean Escape</p>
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
              Included With Your Cruise
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-800">
              Your Florida Base + Your Ocean Escape
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <Ship className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">5-Day/4-Night Cruise</p>
                <p className="text-sm text-gray-600 mt-1">For two adults</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">3 Destinations</p>
                <p className="text-sm text-gray-600 mt-1">Bahamas, Mexico, or Caribbean</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <Anchor className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Premium Cruise Lines</p>
                <p className="text-sm text-gray-600 mt-1">Carnival, Norwegian, or Royal Caribbean</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Stateroom Included</p>
                <p className="text-sm text-gray-600 mt-1">Comfortable accommodations</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Dining & Entertainment</p>
                <p className="text-sm text-gray-600 mt-1">Main dining & shows included</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Flexible Scheduling</p>
                <p className="text-sm text-gray-600 mt-1">Redeem up to 18 months later</p>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8 max-w-2xl mx-auto">
            Note: Port fees, taxes, and onboard activities (drinks, spa, excursions) are not included.
          </p>

          <div className="flex flex-col items-center mt-8">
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

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://jonburtondesign.com/ORLANDO/Cruise/CruiseCardImage.webp"
            alt="Caribbean cruise ship"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900/80" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-2">
                Explore the
              </h2>
              <p className="text-5xl sm:text-6xl lg:text-7xl font-light text-white italic mb-8" style={{ fontFamily: 'Georgia, serif' }}>
                Caribbean
              </p>
              <p className="text-lg sm:text-xl text-white/90 leading-relaxed max-w-md">
                With over 5,000 islands and cays in the Caribbean, there's no shortage of paradise to discover.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  Western Caribbean
                </h3>
                <p className="text-white/80 leading-relaxed">
                  Explore the wonders of the Western Caribbean. Experience ancient Mayan ruins, snorkel in world-famous coral reefs, or relax on pristine white-sand beaches at popular tropical destinations.
                </p>
                <div className="h-px bg-white/20 mt-6"></div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  Southern Caribbean
                </h3>
                <p className="text-white/80 leading-relaxed">
                  Bask in Aruba's pristine beaches, explore the rainforests of Martinique, or unwind in Barbados.
                </p>
                <div className="h-px bg-white/20 mt-6"></div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  Eastern Caribbean
                </h3>
                <p className="text-white/80 leading-relaxed">
                  Swim in the turquoise waters of the Bahamas, stroll through the streets of San Juan, Puerto Rico, or dive in the Virgin Islands.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 text-center uppercase tracking-wide mb-12 sm:mb-16">
            Shore Excursions
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div
              onClick={() => setCruiseLineLightbox('royal')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="relative">
                <div className="h-48 overflow-hidden">
                  <img
                    src="https://jonburtondesign.com/ORLANDO/Cruise/RoyalShip.png"
                    alt="Royal Caribbean cruise ship"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute -bottom-11 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-white rounded-full px-6 py-3 shadow-lg">
                    <img
                      src="https://jonburtondesign.com/ORLANDO/Cruise/RoyalCaribbean.svg"
                      alt="Royal Caribbean"
                      className="h-16 w-auto"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-14 pb-8 px-6">
                <ul className="space-y-2 text-gray-700">
                  {cruiseLines.royal.excursions.slice(0, 4).map((excursion, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-900 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{excursion}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-teal-600 text-sm font-medium mt-4 group-hover:text-teal-700 transition-colors">
                  Click to see all excursions
                </p>
              </div>
            </div>

            <div
              onClick={() => setCruiseLineLightbox('carnival')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="relative">
                <div className="h-48 overflow-hidden">
                  <img
                    src="https://jonburtondesign.com/ORLANDO/Cruise/CarnivalShip.png"
                    alt="Carnival cruise ship"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute -bottom-11 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-white rounded-full px-6 py-3 shadow-lg">
                    <img
                      src="https://jonburtondesign.com/ORLANDO/Cruise/Carnival.svg"
                      alt="Carnival"
                      className="h-16 w-auto"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-14 pb-8 px-6">
                <ul className="space-y-2 text-gray-700">
                  {cruiseLines.carnival.excursions.slice(0, 4).map((excursion, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-900 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{excursion}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-teal-600 text-sm font-medium mt-4 group-hover:text-teal-700 transition-colors">
                  Click to see all excursions
                </p>
              </div>
            </div>

            <div
              onClick={() => setCruiseLineLightbox('norwegian')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="relative">
                <div className="h-48 overflow-hidden">
                  <img
                    src="https://jonburtondesign.com/ORLANDO/Cruise/NorwegianShip.png"
                    alt="Norwegian cruise ship"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute -bottom-11 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-white rounded-full px-6 py-3 shadow-lg">
                    <img
                      src="https://jonburtondesign.com/ORLANDO/Cruise/Norwegian.svg"
                      alt="Norwegian"
                      className="h-16 w-auto"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-14 pb-8 px-6">
                <ul className="space-y-2 text-gray-700">
                  {cruiseLines.norwegian.excursions.slice(0, 4).map((excursion, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-900 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{excursion}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-teal-600 text-sm font-medium mt-4 group-hover:text-teal-700 transition-colors">
                  Click to see all excursions
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center mt-12">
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
                answer: 'Yes! 100% refundable after attending the Owner Update.'
              },
              {
                question: 'What cruise lines are included?',
                answer: 'Carnival Cruise Line, Norwegian Cruise Line, and Royal Caribbean International.'
              },
              {
                question: 'Are port fees included?',
                answer: 'The cruise fare is covered. You are responsible for port taxes and government fees.'
              },
              {
                question: 'Can we choose our dates later?',
                answer: 'Yes. Book the package now to lock in the price, then choose your dates later.'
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
            src="https://jonburtondesign.com/ORLANDO/Cruise/Cruise6.webp"
            alt="Caribbean cruise"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-teal-900/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Set Sail?
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Book your Summer Bay Orlando getaway today! This $1,975 cruise voucher is included subject to attendance at the Owner Update.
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
        </div>
      </section>

      <Modal
        isOpen={destinationLightbox !== null}
        onClose={() => setDestinationLightbox(null)}
        variant="content"
        maxWidth="max-w-4xl"
      >
        {destinationLightbox && (
          <div className="max-h-[85vh] overflow-hidden">
            <div className="relative h-64 md:h-80">
              <img
                src={destinations[destinationLightbox].image}
                alt={destinations[destinationLightbox].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-8 right-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg ${destinationLightbox === 'mexico' ? 'bg-orange-600' : 'bg-teal-600'}`}>
                    {destinationLightbox === 'bahamas' && <Waves className="w-6 h-6 text-white" />}
                    {destinationLightbox === 'mexico' && <MapPin className="w-6 h-6 text-white" />}
                    {destinationLightbox === 'caribbean' && <Palmtree className="w-6 h-6 text-white" />}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                    {destinations[destinationLightbox].title}
                  </h3>
                </div>
                <p className="text-white/90 text-lg">{destinations[destinationLightbox].subtitle}</p>
              </div>
            </div>
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-20rem)]">
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {destinations[destinationLightbox].description}
              </p>

              <div className="bg-teal-50 border border-teal-100 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Sun className="w-5 h-5 text-teal-600" />
                  Destination Highlights
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                  {destinations[destinationLightbox].highlights.map((highlight, index) => (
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

      <Modal
        isOpen={cruiseLineLightbox !== null}
        onClose={() => setCruiseLineLightbox(null)}
        variant="content"
        maxWidth="max-w-4xl"
      >
        {cruiseLineLightbox && (
          <div className="max-h-[85vh] overflow-hidden">
            <div className="relative h-64 md:h-80">
              <img
                src={cruiseLines[cruiseLineLightbox].image}
                alt={cruiseLines[cruiseLineLightbox].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-8 right-8">
                <div className="flex items-center gap-4 mb-2">
                  <div className="bg-white rounded-full px-4 py-2 shadow-lg">
                    <img
                      src={cruiseLines[cruiseLineLightbox].logo}
                      alt={cruiseLines[cruiseLineLightbox].name}
                      className="h-10 w-auto"
                    />
                  </div>
                </div>
                <p className="text-white/90 text-lg">{cruiseLines[cruiseLineLightbox].tagline}</p>
              </div>
            </div>
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-20rem)]">
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {cruiseLines[cruiseLineLightbox].description}
              </p>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Anchor className="w-5 h-5 text-blue-600" />
                  Shore Excursions
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                  {cruiseLines[cruiseLineLightbox].excursions.map((excursion, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full" />
                      {excursion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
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
