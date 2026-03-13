import { useState } from 'react';
import { Droplets, ShoppingBag, Flag, Anchor, Bus, Sparkles, Film, Fish, Palmtree, Store, Waves, ChevronLeft, ChevronRight, Ship, Target, Circle, Dumbbell, Users } from 'lucide-react';
import Modal from '../components/Modal';

interface ThingsToDoPageProps {
  onBookNow: () => void;
}

const featureItems = [
  { icon: Sparkles, label: 'World-Class Theme Parks' },
  { icon: Droplets, label: 'Water Parks Nearby' },
  { icon: ShoppingBag, label: 'Premium Outlet Shopping' },
  { icon: Anchor, label: 'On-Site Lake Activities' },
  { icon: Bus, label: 'Free Resort Shuttle' },
  { icon: Palmtree, label: 'Adventure Park' },
];

const attractions = [
  {
    id: 'disney',
    icon: Sparkles,
    title: 'Stay Close to the Magic: Just 6.5 Miles & 15 Minutes Away',
    description: 'Experience the enchantment of Magic Kingdom® Park, EPCOT®, Disney\'s Hollywood Studios®, and Disney\'s Animal Kingdom® Theme Park. Whether it\'s fireworks or fairytales, the magic is just a short drive from your resort.',
    image: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/DisneyImage1.webp',
    imageAlt: 'Walt Disney World® Resort',
    heading: 'Walt Disney World® Resort',
  },
  {
    id: 'universal',
    icon: Film,
    title: 'Cinematic Thrills',
    description: 'Immerse yourself in the Wizarding World of Harry Potter™, face dinosaurs in Jurassic Park at Universal\'s Islands of Adventure®, and meet the Minions. Universal Studios Florida® and Universal\'s Islands of Adventure® offer action-packed fun for everyone.',
    image: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/UniversalStudio1.webp',
    imageAlt: 'Universal Orlando Resort',
    heading: 'Universal Orlando Resort™',
  },
  {
    id: 'seaworld',
    icon: Fish,
    title: 'Aquatic Adventures',
    description: 'Get up close with marine life, ride the Mako® hypercoaster, or splash down at Aquatica®. SeaWorld combines education with adrenaline-pumping thrills.',
    image: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/Aquarium.webp',
    imageAlt: 'SeaWorld Orlando',
    heading: 'SeaWorld® Orlando',
  },
  {
    id: 'gatorland',
    icon: Palmtree,
    title: 'The Real Florida Wild',
    description: 'Visit the \'Alligator Capital of the World.\' See thousands of gators and crocs, watch the jumper show, or zip line over the breeding marsh for a truly unique Florida experience.',
    image: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/GatorlandImage.webp',
    imageAlt: 'Gatorland',
    heading: 'Gatorland®',
  },
  {
    id: 'shopping',
    icon: Store,
    title: 'Retail Therapy',
    description: 'Orlando is a shopper\'s paradise. Explore the Orlando International Premium Outlets or the Mall at Millenia for world-class brands at unbeatable prices.',
    image: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/OutletsImage.webp',
    imageAlt: 'Shopping and Dining',
    heading: 'Shopping & Dining',
  },
];

const resortActivities = [
  { icon: Ship, label: 'Buccaneer Bay Adventure Park' },
  { icon: Waves, label: '64-Acre Private Lake' },
  { icon: Target, label: 'Tennis Courts' },
  { icon: Circle, label: 'Basketball Court' },
  { icon: Dumbbell, label: 'Fitness Trail' },
  { icon: Users, label: 'Activities Center' },
];

export default function ThingsToDoPage({ onBookNow }: ThingsToDoPageProps) {
  const [galleryLightboxIndex, setGalleryLightboxIndex] = useState<number | null>(null);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const galleryImages = [
    { src: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/DisneyImage1.webp', label: 'Walt Disney World®' },
    { src: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/UniversalStudio1.webp', label: 'Universal Orlando' },
    { src: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/Aquarium.webp', label: 'SeaWorld Orlando' },
    { src: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/GatorlandImage.webp', label: 'Gatorland' },
    { src: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/OutletsImage.webp', label: 'Shopping & Dining' },
    { src: 'https://jonburtondesign.com/ORLANDO/ThingsToDo/Pool1.webp', label: 'Resort Pools' },
  ];

  const handlePrevImage = () => {
    setGalleryLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setGalleryLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryImages.length
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-20 sm:pt-32 pb-12 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://jonburtondesign.com/ORLANDO/ThingsToDo/Rollercoaster.webp"
            alt="Orlando Theme Parks"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-6 sm:p-8 lg:p-10">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 uppercase tracking-wide leading-tight">
                  Orlando Adventures<br />
                  Await
                </h1>

                <div className="sm:hidden">
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    {isDescriptionExpanded
                      ? `Located just 6.5 miles from Walt Disney World® Resort, Summer Bay Orlando puts you in the heart of the world's greatest theme parks and attractions. From the enchantment of Walt Disney World® to the thrills of Universal Orlando, your Florida adventure starts here. Enjoy world-class entertainment, dining, and shopping—all while relaxing in resort-style comfort.`
                      : `Located just 6.5 miles from Walt Disney World® Resort, Summer Bay Orlando puts you in the heart of the world's greatest theme parks and attractions.`
                    }
                  </p>
                  <button
                    onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                    className="text-[#0E827A] font-semibold text-sm hover:underline mb-5"
                  >
                    {isDescriptionExpanded ? 'Show less' : 'Read more'}
                  </button>
                </div>

                <p className="hidden sm:block text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
                  Located just 6.5 miles from Walt Disney World® Resort, Summer Bay Orlando puts you in the heart of the world's greatest theme parks and attractions. From the enchantment of Walt Disney World® to the thrills of Universal Orlando, your Florida adventure starts here. Enjoy world-class entertainment, dining, and shopping—all while relaxing in resort-style comfort.
                </p>
                <button
                  onClick={onBookNow}
                  className="w-full sm:w-auto bg-orange-600 text-white py-4 px-6 rounded-lg text-base font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg mt-3 sm:mt-0"
                >
                  BOOK NOW
                </button>
                <p className="text-gray-500 text-sm mt-3">
                  Your Refundable Deposit Today: <span className="font-bold text-[#0E827A]">$99 Only</span>
                </p>
              </div>

              <div className="flex flex-col bg-white/40 backdrop-blur-lg border-l border-white/30 p-6 sm:p-8 lg:p-10">
                <div className="mb-6 sm:mb-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                    Endless Entertainment
                  </h3>
                  <div className="h-1 w-20 bg-orange-500 rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 sm:gap-y-6 gap-x-6 sm:gap-x-8">
                  {featureItems.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <div key={index} className="flex items-center space-x-4 group">
                        <div className="w-12 h-12 flex-shrink-0 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                          <IconComponent className="w-6 h-6 text-orange-500" />
                        </div>
                        <span className="text-gray-800 font-medium">{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white overflow-hidden">
        <div className="relative">
          <div className="flex space-x-6 overflow-x-auto pb-8 px-4 sm:px-6 lg:px-8 scrollbar-hide scroll-smooth snap-x snap-mandatory touch-scroll">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                onClick={() => setGalleryLightboxIndex(index)}
                className="flex-shrink-0 w-72 md:w-80 lg:w-96 snap-start group cursor-pointer"
              >
                <div className="relative h-56 md:h-64 lg:h-72 rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={image.src}
                    alt={image.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white font-semibold text-lg">{image.label}</p>
                    <div className="h-1 w-12 bg-orange-500 mt-2 group-hover:w-20 transition-all duration-300"></div>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/30">
                    <span className="text-white text-sm font-bold">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute left-0 top-0 bottom-8 w-16 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-8 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center mt-12">
            <button
              onClick={onBookNow}
              className="w-full sm:w-auto bg-orange-600 text-white py-4 px-6 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
            >
              BOOK NOW
            </button>
            <p className="text-gray-500 text-sm mt-3">
              Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {attractions.map((attraction, index) => {
            const IconComponent = attraction.icon;
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={attraction.id}
                className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 lg:gap-12 py-12 sm:py-16 ${
                  index !== attractions.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl group">
                    <img
                      src={attraction.image}
                      alt={attraction.imageAlt}
                      className="w-full h-64 sm:h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="w-full lg:w-1/2 text-center lg:text-left">
                  <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-teal-100 rounded-2xl mb-4 sm:mb-6 ${isReversed ? 'lg:ml-0' : ''}`}>
                    <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-teal-700" />
                  </div>
                  <p className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-2">{attraction.heading}</p>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                    {attraction.title}
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
                    {attraction.description}
                  </p>
                  <div className="flex flex-col items-center lg:items-start">
                    <button
                      onClick={onBookNow}
                      className="w-full sm:w-auto bg-orange-600 text-white py-3 px-6 rounded-lg text-sm sm:text-base font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
                    >
                      BOOK NOW
                    </button>
                    <p className="text-gray-500 text-xs mt-2">
                      Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 sm:py-20 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Fun Without Leaving the Resort
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mb-6"></div>
              <p className="text-lg text-gray-600 mb-8">
                You don't have to leave the property to have a blast.
              </p>
              <ul className="space-y-4">
                {resortActivities.map((activity, index) => {
                  const IconComponent = activity.icon;
                  return (
                    <li key={index} className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-teal-600" />
                      </div>
                      <span className="text-gray-800 font-medium text-lg">{activity.label}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-10">
                <button
                  onClick={onBookNow}
                  className="w-full sm:w-auto bg-orange-600 text-white py-4 px-6 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  BOOK NOW
                </button>
                <p className="text-gray-500 text-sm mt-3">
                  Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
                </p>
              </div>
            </div>
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/image copy copy.png"
                alt="Resort Pool"
                className="w-full h-80 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://jonburtondesign.com/ORLANDO/ThingsToDo/Rollercoaster.webp"
            alt="Orlando Theme Parks"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 md:mb-6 drop-shadow-lg">
            Ready for Your Orlando Escape?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto drop-shadow-md">
            Lock in your $99 refundable deposit and start planning your itinerary.
          </p>
          <button
            onClick={onBookNow}
            className="w-full sm:w-auto bg-orange-600 text-white py-4 sm:py-5 px-8 rounded-lg text-base sm:text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-xl mb-4 sm:mb-6"
          >
            BOOK NOW
          </button>
          <p className="text-xs sm:text-sm md:text-base text-white/90 drop-shadow-md">
            Your Refundable Deposit Today: <span className="font-bold text-white">$99 Only</span>
          </p>
        </div>
      </section>

      <Modal
        isOpen={galleryLightboxIndex !== null}
        onClose={() => setGalleryLightboxIndex(null)}
        variant="media"
        maxWidth="max-w-5xl"
      >
        {galleryLightboxIndex !== null && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImage();
              }}
              className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 backdrop-blur-sm rounded-full p-2 sm:p-3 hover:bg-black/70 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 backdrop-blur-sm rounded-full p-2 sm:p-3 hover:bg-black/70 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            <div className="relative w-full">
              <img
                src={galleryImages[galleryLightboxIndex].src}
                alt={galleryImages[galleryLightboxIndex].label}
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 sm:p-6 rounded-b-xl">
                <p className="text-white text-base sm:text-xl font-semibold text-center">{galleryImages[galleryLightboxIndex].label}</p>
                <p className="text-white/70 text-xs sm:text-sm text-center mt-1">{galleryLightboxIndex + 1} / {galleryImages.length}</p>
              </div>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
