import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Wifi,
  Tv,
  Wind,
  ShieldCheck,
  MapPin,
  Coffee,
  CheckCircle2,
  Car,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Grid,
} from "lucide-react";
import { BookingForm } from "../components/BookingForm";

// Real uploaded Fuchor City images
import heroImg from "../assets/real images/fuchor city.jpg";
import livingRoomImg from "../assets/real images/living room 1.jpg";
import bedroomImg from "../assets/real images/bedroom 1.jpg";
import kitchenSleekImg from "../assets/real images/kitchen 1.jpg";
import yardCompoundImg from "../assets/real images/compound.jpg";

// Host/Persona images
import fuchorThroneImg from "../assets/real images/machine2.jpg";
import fuchorTrophiesImg from "../assets/real images/multi awards.jpg";
import fuchorTraditionalImg from "../assets/real images/machine1.jpg";

// Awards thumbnails
import natAwardImg from "../assets/real images/heroes impact 1.jpg";
import humAwardImg from "../assets/real images/humanitarian award.jpg";
import musicAwardImg from "../assets/real images/music award.jpg";
import youthAwardImg from "../assets/real images/youth award.jpg";

// Corporate / Bluebells Empire images
import bluebellsImg from "../assets/real images/blue bells1.jpg";

// Black box placeholders for missing images
const bathroomImg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='black'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-family='sans-serif' font-size='24' text-anchor='middle' dy='.3em'%3EBathroom (Image Pending)%3C/text%3E%3C/svg%3E";
const amenitiesImg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='black'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-family='sans-serif' font-size='24' text-anchor='middle' dy='.3em'%3EAmenities (Image Pending)%3C/text%3E%3C/svg%3E";

type GalleryItemType = {
  src: string;
  category: "Exterior" | "Living Room" | "Bedroom" | "Bathroom" | "Kitchen" | "Yard" | "Amenities";
  title: string;
  description: string;
  alt: string;
};

const GALLERY_ITEMS: GalleryItemType[] = [
  {
    src: heroImg,
    category: "Exterior",
    title: "Fuchor City Facade",
    description: "The white multi-story exterior of Fuchor City Guest House with its prominent sign.",
    alt: "Exterior view of Fuchor City Guest House in Buea",
  },
  {
    src: livingRoomImg,
    category: "Living Room",
    title: "Exclusive Parlor Lounge",
    description: "Expansive relaxation space crafted with dark blue tufted sofas and electric fireplace.",
    alt: "Living room with blue tufted sofas and an electric fireplace",
  },
  {
    src: bedroomImg,
    category: "Bedroom",
    title: "Prestige Master Suite",
    description: "A peaceful sleep sanctuary featuring a large bed, brown headboard, and blue LED lighting.",
    alt: "Master bedroom at Fuchor City Guest House with large bed and blue LED lighting",
  },
  {
    src: kitchenSleekImg,
    category: "Kitchen",
    title: "Functional Kitchen",
    description: "A compact, functional kitchen setup featuring a gas stove and organized shelving.",
    alt: "Kitchen setup with gas stove and shelves",
  },
  {
    src: bathroomImg,
    category: "Bathroom",
    title: "Bespoke En-suite Shower",
    description: "Glass-enclosed luxury rain shower cabinet, pristine tiled walls, and endless hot water supply.",
    alt: "Contemporary en-suite guest bathroom with clear glass rain shower cabin, elegant marble texture tiling and modern fixtures",
  },
  {
    src: yardCompoundImg,
    category: "Yard",
    title: "Secured Compound Yard",
    description: "Paved courtyard and exterior view with metal railings and blue security gate.",
    alt: "Paved courtyard and exterior of Fuchor City Guest House",
  },
  {
    src: amenitiesImg,
    category: "Amenities",
    title: "Elite Utility Collage",
    description: "Unmatched connections including high-speed Starlink networks, soundless generator, and climate backup systems.",
    alt: "Fuchor City amenities visual collage displaying Starlink satellite internet router, 24/7 backup power, and climate control units",
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  const [activeCategory, setActiveCategory] = React.useState<string>("All");
  const [selectedImageIdx, setSelectedImageIdx] = React.useState<number | null>(null);
  const [hostTab, setHostTab] = React.useState<"throne" | "trophies" | "traditional">("throne");

  const filteredItems = activeCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx === null) return;
    const currentSrc = filteredItems[selectedImageIdx].src;
    const globalIdx = GALLERY_ITEMS.findIndex((item) => item.src === currentSrc);
    const prevGlobalIdx = (globalIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    
    // Find back appropriate index in filtered list
    const newFilteredIdx = filteredItems.findIndex((item) => item.src === GALLERY_ITEMS[prevGlobalIdx].src);
    if (newFilteredIdx !== -1) {
      setSelectedImageIdx(newFilteredIdx);
    } else {
      setSelectedImageIdx(prevGlobalIdx % filteredItems.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx === null) return;
    const currentSrc = filteredItems[selectedImageIdx].src;
    const globalIdx = GALLERY_ITEMS.findIndex((item) => item.src === currentSrc);
    const nextGlobalIdx = (globalIdx + 1) % GALLERY_ITEMS.length;
    
    // Find back appropriate index in filtered list
    const newFilteredIdx = filteredItems.findIndex((item) => item.src === GALLERY_ITEMS[nextGlobalIdx].src);
    if (newFilteredIdx !== -1) {
      setSelectedImageIdx(newFilteredIdx);
    } else {
      setSelectedImageIdx(nextGlobalIdx % filteredItems.length);
    }
  };

  const categories = ["All", "Exterior", "Living Room", "Bedroom", "Bathroom", "Kitchen", "Yard", "Amenities"];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Fuchor City Guest House Exterior view in Buea"
            className="w-full h-full object-cover transform scale-102 transition-transform duration-1000"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-black/90 via-primary-black/60 to-primary-black/95"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-12">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <div className="inline-flex items-center space-x-2 bg-primary-gold/10 border border-primary-gold/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse"></span>
              <span className="text-primary-gold font-bold tracking-widest uppercase text-xs">
                Your Peaceful Luxury Home in Buea
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold mb-6 leading-tight text-white drop-shadow-xl tracking-tight">
              A Class of <span className="text-primary-gold font-extrabold">True Peace</span> & Comfort
            </h1>
            
            <p className="text-md sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Experience a sleek, modern retreat styled to match Fuchor's personal flair. 
              Equipped with high-speed Starlink, 24/7 power backup, and quiet en-suite comfort.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#book"
                className="w-full sm:w-auto bg-primary-gold text-primary-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 active:scale-95 transition-all shadow-lg hover:shadow-primary-gold/25"
              >
                Reserve Your Stay
              </a>
              <a
                href="#gallery"
                className="w-full sm:w-auto bg-primary-black/40 backdrop-blur-md border border-primary-gold/45 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-black hover:border-primary-gold active:scale-95 transition-all"
              >
                Explore Rooms
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Subtle decorative bottom bar */}
        <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-gold to-transparent"></div>
      </section>

      {/* Intro / The House Section */}
      <section
        id="about"
        className="py-24 bg-white dark:bg-rich-black transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="space-y-6"
            >
              <div className="inline-block border-l-4 border-primary-gold pl-3">
                <span className="text-xs uppercase tracking-widest text-primary-gold font-bold">Concept & Dedication</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary-black dark:text-primary-gold tracking-tight">
                Welcome to Fuchor City
              </h2>
              
              <blockquote className="relative p-4 border-l-2 border-primary-gold/45 bg-gray-50 dark:bg-dark-gray/30 rounded-r-xl italic text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                "As someone who travels frequently for business and leisure, I
                understand the value of a calm, well-equipped, and truly
                comfortable space. Fuchor City Guest House was built to offer
                just that—a premium retreat right in the heart of Bomaka, Buea."
                <cite className="block text-right mt-3 text-sm font-bold font-display text-primary-gold not-italic">
                  — Fuchor (@WsMachine)
                </cite>
              </blockquote>

              <p className="text-gray-600 dark:text-gray-400">
                Designed with a luxurious "boss" vibe consisting of sleek black backdrops, gorgeous gold accents, and a touch of Cameroon's national pride. Fully privatized and secluded for maximum tranquility and comfort.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="border border-gray-100 dark:border-dark-gray/50 bg-gray-50/50 dark:bg-dark-gray/30 p-4 rounded-xl shadow-sm">
                  <p className="font-bold text-3xl text-primary-black dark:text-primary-gold">
                    1 Parlor
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1">
                    Spacious & Ambient
                  </p>
                </div>
                <div className="border border-gray-100 dark:border-dark-gray/50 bg-gray-50/50 dark:bg-dark-gray/30 p-4 rounded-xl shadow-sm">
                  <p className="font-bold text-3xl text-primary-black dark:text-primary-gold">
                    1 Bedroom
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1">
                    En-Suite Luxury Setup
                  </p>
                </div>
                <div className="border border-gray-100 dark:border-dark-gray/50 bg-gray-50/50 dark:bg-dark-gray/30 p-4 rounded-xl shadow-sm">
                  <p className="font-bold text-3xl text-primary-black dark:text-primary-gold">
                    2 Toilets
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1">
                    Hot Water System
                  </p>
                </div>
                <div className="border border-gray-100 dark:border-dark-gray/50 bg-gray-50/50 dark:bg-dark-gray/30 p-4 rounded-xl shadow-sm">
                  <p className="font-bold text-3xl text-primary-black dark:text-primary-gold">
                    1 Kitchen
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1">
                    Fully Stocked & Sleek
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group rounded-2xl overflow-hidden shadow-2xl border-2 border-primary-gold/15 dark:border-primary-gold/10 hover:border-primary-gold/40 transition-all duration-300"
            >
              <img
                src={livingRoomImg}
                alt="Beautifully styled parlor at Fuchor City Guest House with custom gold accents"
                className="w-full h-auto object-cover transform duration-500 hover:scale-102"
                loading="lazy"
                id="about_living_room_image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-primary-gold font-semibold text-lg flex items-center gap-2">
                  <ZoomIn size={18} /> Click below to view the entire tour
                </span>
              </div>
              {/* Cameroon mini flag tag on corner border style */}
              <div className="absolute top-4 right-4 flex space-x-1.5 bg-black/60 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest text-[#00a651] items-center text-xs">
                <span className="w-2.5 h-1.5 bg-[#00a651] rounded-sm"></span>
                <span className="w-2.5 h-1.5 bg-[#e31b23] rounded-sm"></span>
                <span className="w-2.5 h-1.5 bg-[#ffcc29] rounded-sm"></span>
                <span className="ml-1 text-white text-[10px]">Buea, CMR</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet Your Host & Achievements Section */}
      <section
        id="host"
        className="py-24 bg-rich-black text-white relative overflow-hidden transition-colors border-t border-b border-primary-gold/15"
      >
        {/* Subtle glowing absolute positioning light flares in the back */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-900/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-primary-gold/10 border border-primary-gold/30 rounded-full px-4 py-1.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-primary-gold animate-pulse"></span>
              <span className="text-primary-gold font-bold tracking-widest uppercase text-[10px]">
                The Visionary Behind Fuchor City
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              Meet Your Host & Accolades
            </h2>
            <div className="w-16 h-1 bg-primary-gold mx-auto mt-4 mb-4 rounded-full"></div>
            <p className="text-lg text-gray-400">
              Discover Fuchor's outstanding recognition as a young Cameroonian leader, philanthropist, and hospitality visionary.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Interactive Tabbed Photographic Showcase (5 Cols) */}
            <div className="lg:col-span-12 xl:col-span-5 space-y-6">
              <div className="relative group rounded-2xl overflow-hidden border border-primary-gold/20 shadow-2xl bg-black">
                <AnimatePresence mode="wait">
                  {hostTab === "throne" && (
                    <motion.div
                      key="throne"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="relative h-[480px] w-full"
                    >
                      <img
                        src={fuchorThroneImg}
                        alt="Fuchor sitting on a golden throne representing leadership"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <span className="text-[10px] uppercase bg-primary-gold text-black font-extrabold px-3 py-1 rounded-full tracking-widest">
                          Visionary Style
                        </span>
                        <h3 className="text-xl font-bold text-white mt-3 font-display">
                          Modern Leader Persona
                        </h3>
                        <p className="text-xs text-gray-300 mt-1">
                          Reflecting Fuchor's custom-tailored "boss" design concept inside Fuchor City.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {hostTab === "trophies" && (
                    <motion.div
                      key="trophies"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="relative h-[480px] w-full"
                    >
                      <img
                        src={fuchorTrophiesImg}
                        alt="Fuchor showcasing physical awards and crystal trophies"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <span className="text-[10px] uppercase bg-primary-gold text-black font-extrabold px-3 py-1 rounded-full tracking-widest">
                          Trophy Showcase
                        </span>
                        <h3 className="text-xl font-bold text-white mt-3 font-display">
                          Honored Excellence
                        </h3>
                        <p className="text-xs text-gray-300 mt-1">
                          A visual record of prestigious local and national Cameroonian awards.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {hostTab === "traditional" && (
                    <motion.div
                      key="traditional"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="relative h-[480px] w-full"
                    >
                      <img
                        src={fuchorTraditionalImg}
                        alt="Fuchor in high-class traditional Toghu blue and silver attire with staff of honor"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <span className="text-[10px] uppercase bg-[#ffcc29] text-black font-extrabold px-3 py-1 rounded-full tracking-widest">
                          Cameroon Pride
                        </span>
                        <h3 className="text-xl font-bold text-white mt-3 font-display">
                          Heritage & Eminence
                        </h3>
                        <p className="text-xs text-gray-300 mt-1">
                          Standing tall in premium traditional blue and silver Toghu wear holding a staff of power.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Slider Controller Buttons */}
              <div className="grid grid-cols-3 gap-2 bg-black/40 border border-white/5 p-1 rounded-xl">
                <button
                  onClick={() => setHostTab("throne")}
                  className={`py-2 px-1 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                    hostTab === "throne"
                      ? "bg-primary-gold text-primary-black shadow-md font-extrabold"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  The Persona
                </button>
                <button
                  onClick={() => setHostTab("trophies")}
                  className={`py-2 px-1 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                    hostTab === "trophies"
                      ? "bg-primary-gold text-primary-black shadow-md font-extrabold"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  Trophies
                </button>
                <button
                  onClick={() => setHostTab("traditional")}
                  className={`py-2 px-1 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                    hostTab === "traditional"
                      ? "bg-primary-gold text-primary-black shadow-md font-extrabold"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  Tradition
                </button>
              </div>
            </div>

            {/* Right Column: Achievements & Credentials Details (7 Cols) */}
            <div className="lg:col-span-12 xl:col-span-7 space-y-8">
              <div className="border-l-4 border-primary-gold pl-4 animate-fadeIn">
                <h3 className="text-xs uppercase tracking-widest text-primary-gold font-bold">
                  National Honors & Humanitarian Merits
                </h3>
                <h4 className="text-2xl sm:text-3xl font-display font-medium text-white mt-1">
                  A Life of Service & Entertainment Excellence
                </h4>
              </div>

              <p className="text-gray-400 leading-relaxed text-sm">
                Fuchor is a prominent enterprise director, social influencer, and high-impact advocate in Buea. 
                His philanthropic operations and massive contribution to youth development have garnered numerous awards across Cameroon.
              </p>

              {/* Award Items grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-black/40 border border-white/5 p-5 rounded-xl transition-all hover:border-primary-gold/15 hover:bg-black/60 shadow-lg flex flex-col">
                  <div className="h-24 w-full mb-3 rounded-lg overflow-hidden border border-white/10">
                    <img src={natAwardImg} alt="National Award" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-primary-gold font-bold font-mono text-[10px] uppercase tracking-wider mb-2">
                    🏆 National Award
                  </div>
                  <h5 className="font-bold text-md text-white">
                    Outstanding Young Cameroonian
                  </h5>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Awarded by the Cameroon Heroes Impact Panel for significant community leadership & entrepreneurial growth.
                  </p>
                </div>

                <div className="bg-black/40 border border-white/5 p-5 rounded-xl transition-all hover:border-primary-gold/15 hover:bg-black/60 shadow-lg flex flex-col">
                  <div className="h-24 w-full mb-3 rounded-lg overflow-hidden border border-white/10">
                    <img src={humAwardImg} alt="Humanitarian Award" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-primary-gold font-bold font-mono text-[10px] uppercase tracking-wider mb-2">
                    🌟 Humanitarian Merit
                  </div>
                  <h5 className="font-bold text-md text-white">
                    Humanitarian of the Year
                  </h5>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Presented to Fuchor in recognition of active philanthropic support, youth empowerment, and donation modules.
                  </p>
                </div>

                <div className="bg-black/40 border border-white/5 p-5 rounded-xl transition-all hover:border-primary-gold/15 hover:bg-black/60 shadow-lg flex flex-col">
                  <div className="h-24 w-full mb-3 rounded-lg overflow-hidden border border-white/10">
                    <img src={musicAwardImg} alt="Music Award" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-primary-gold font-bold font-mono text-[10px] uppercase tracking-wider mb-2">
                    🎧 Music & Entertainment
                  </div>
                  <h5 className="font-bold text-md text-white">
                    Best Entertainment Promoter
                  </h5>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Cameroon Music Evolution Award for high-impact curation of local artists, live networks, and elite events.
                  </p>
                </div>

                <div className="bg-black/40 border border-white/5 p-5 rounded-xl transition-all hover:border-primary-gold/15 hover:bg-black/60 shadow-lg flex flex-col">
                  <div className="h-24 w-full mb-3 rounded-lg overflow-hidden border border-white/10">
                    <img src={youthAwardImg} alt="Youth Award" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-primary-gold font-bold font-mono text-[10px] uppercase tracking-wider mb-2">
                    📱 Digital Influence
                  </div>
                  <h5 className="font-bold text-md text-white">
                    Prize for Social Media
                  </h5>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    The Cameroon Youth Award acknowledging exemplary community contribution, massive reach and visionary advocacy.
                  </p>
                </div>
              </div>

              {/* Bluebells Empire Brand link section */}
              <div className="bg-gradient-to-r from-primary-gold/5 via-black/40 to-primary-gold/5 border border-primary-gold/20 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 mt-4 relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 pointer-events-none">
                  <img src={bluebellsImg} alt="Bluebells Empire" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1 relative z-10">
                  <div className="text-xs tracking-wider uppercase text-primary-gold font-extrabold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-green"></span>
                    Corporate Leadership
                  </div>
                  <h5 className="font-display font-medium text-lg text-white">
                    Bluebells Empire & Partners Co-Ltd
                  </h5>
                  <p className="text-xs text-gray-400 leading-relaxed max-w-md">
                    Coordinating luxury private residential suites, local corporate ventures, and premium client services in Buea.
                  </p>
                </div>
                <div className="flex-shrink-0 bg-primary-gold/10 border border-primary-gold/20 px-4 py-2 rounded-xl text-center text-xs text-primary-gold font-bold uppercase tracking-wider relative z-10">
                  directorate
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section
        id="amenities"
        className="py-24 bg-off-white dark:bg-primary-black border-t border-gray-250 dark:border-gray-800 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold text-primary-black dark:text-primary-gold mb-4 tracking-tight">
              Unmatched Amenities
            </h2>
            <div className="w-16 h-1 bg-primary-gold mx-auto mb-4 rounded-full"></div>
            <p className="text-xl text-gray-500 dark:text-gray-400">
              Everything you need for a premium, frictionless stay in Buea.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-dark-gray p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary-gold/20 dark:hover:border-primary-gold/15 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-primary-gold/10 dark:bg-primary-gold/5 rounded-xl flex items-center justify-center text-primary-gold mb-6 group-hover:scale-110 transition-transform">
                <Wifi size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                Starlink Internet
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Blazing fast, high-integrity satellite internet perfect for remote productivity, heavy streaming, and video calls.
              </p>
            </div>
            
            <div className="bg-white dark:bg-dark-gray p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary-gold/20 dark:hover:border-primary-gold/15 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-primary-gold/10 dark:bg-primary-gold/5 rounded-xl flex items-center justify-center text-primary-gold mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                24/7 Power Backup
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Never experience blackouts. Our automatic backup power systems seamlessly keep lights and heavy equipment running.
              </p>
            </div>

            <div className="bg-white dark:bg-dark-gray p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary-gold/20 dark:hover:border-primary-gold/15 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-primary-gold/10 dark:bg-primary-gold/5 rounded-xl flex items-center justify-center text-primary-gold mb-6 group-hover:scale-110 transition-transform">
                <Tv size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                Double Smart TVs
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Fully tuned Smart TVs with pre-logged premium Netflix and Youtube accounts inside both the bedroom and parlor.
              </p>
            </div>

            <div className="bg-white dark:bg-dark-gray p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary-gold/20 dark:hover:border-primary-gold/15 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-primary-gold/10 dark:bg-primary-gold/5 rounded-xl flex items-center justify-center text-primary-gold mb-6 group-hover:scale-110 transition-transform">
                <Wind size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                Silent Climate Control
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Ultra-quiet, multi-mode air conditioning units to match your comfort and easily beat the warm Buea climate.
              </p>
            </div>

            <div className="bg-white dark:bg-dark-gray p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary-gold/20 dark:hover:border-primary-gold/15 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-primary-gold/10 dark:bg-primary-gold/5 rounded-xl flex items-center justify-center text-primary-gold mb-6 group-hover:scale-110 transition-transform">
                <Car size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                Concierge Pickup
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Safe, complimentary airport or local point pickup service available on advanced request for hassle-free arrivals.
              </p>
            </div>

            <div className="bg-white dark:bg-dark-gray p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary-gold/20 dark:hover:border-primary-gold/15 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-primary-gold/10 dark:bg-primary-gold/5 rounded-xl flex items-center justify-center text-primary-gold mb-6 group-hover:scale-110 transition-transform">
                <Coffee size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                Extended Services
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Prerecorded toiletries provided, plus proactive laundry services and local courier dinner coordination instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Gallery Section */}
      <section
        id="gallery"
        className="py-24 bg-white dark:bg-rich-black transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-block border-l-4 border-primary-gold pl-3 mb-1">
                <span className="text-xs uppercase tracking-widest text-primary-gold font-bold">Real Property Images</span>
              </div>
              <h2 className="text-4xl font-display font-bold text-primary-black dark:text-primary-gold tracking-tight">
                Tour the Luxury Chambers
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">
                Real photos capturing the genuine, high-craft ambiance of our rooms.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-gray-50 dark:bg-dark-gray/30 p-1.5 rounded-2xl border border-gray-100 dark:border-gray-850">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs uppercase font-bold tracking-wider rounded-xl transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-primary-gold text-primary-black shadow-md font-extrabold"
                      : "text-gray-500 dark:text-gray-400 hover:text-primary-black dark:hover:text-white"
                  }`}
                  id={`gallery_filter_btn_${cat.replace(/\s+/g, "_").toLowerCase()}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -6 }}
                  onClick={() => {
                    // Global index check
                    const globalIdx = GALLERY_ITEMS.findIndex((gi) => gi.src === item.src);
                    setSelectedImageIdx(globalIdx !== -1 ? globalIdx : index);
                  }}
                  className="group relative rounded-2xl overflow-hidden shadow-md cursor-pointer border border-gray-150 dark:border-dark-gray hover:border-primary-gold/45 transition-colors h-72 bg-gray-50 dark:bg-dark-gray"
                  id={`gallery_card_item_${index}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transform duration-500 group-hover:scale-104"
                    loading="lazy"
                  />
                  
                  {/* Cameroon national color highlight theme thin border on top */}
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#00a651] via-[#d4af37] to-[#e31b23] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Luxury Overlay details */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-black/95 via-primary-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                    <span className="text-[10px] text-primary-gold uppercase tracking-widest font-extrabold mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-white font-display font-semibold text-lg flex items-center justify-between">
                      {item.title}
                      <ZoomIn size={16} className="text-primary-gold ml-2" />
                    </h3>
                    <p className="text-xs text-gray-300 mt-1.5 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Booking and Location Section */}
      <section
        id="book"
        className="py-24 bg-off-white dark:bg-primary-black border-t border-gray-150 dark:border-gray-850 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="space-y-6"
            >
              <div className="inline-block border-l-4 border-primary-gold pl-3">
                <span className="text-xs uppercase tracking-widest text-primary-gold font-bold">Secure Location</span>
              </div>
              <h2 className="text-4xl font-display font-bold text-primary-black dark:text-primary-gold tracking-tight">
                Location & Details
              </h2>
              <h3 className="text-xl font-bold flex items-center text-gray-800 dark:text-gray-200">
                <MapPin className="text-primary-gold mr-3 flex-shrink-0 animate-bounce" />
                Chief Street, Bomaka, Buea
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-md">
                Located in structured, quiet residential neighborhoods in Bomaka, offering exquisite safety, privacy and peace while remaining a short bypass to essential Buea shopping malls and business hubs.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="text-accent-green mr-3 flex-shrink-0" size={20} />
                  <span>Instant reservation confirmation & prompt support</span>
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="text-accent-green mr-3 flex-shrink-0" size={20} />
                  <span>Local Cameroon Mobile Money (MTN & Orange) accepted</span>
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="text-accent-green mr-3 flex-shrink-0" size={20} />
                  <span>Real-time help directly through standard WhatsApp Messenger</span>
                </div>
              </div>

              <div className="bg-primary-black text-white p-8 rounded-2xl shadow-xl border border-primary-gold/15">
                <h4 className="font-bold text-xl mb-2 text-primary-gold font-display tracking-tight">
                  Have urgent inquiries?
                </h4>
                <p className="mb-6 text-sm text-gray-400">
                  Speak directly with representative hosts for prompt support.
                </p>
                <a
                  href="https://wa.me/237653207528"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] text-white px-8 py-3.5 rounded-full font-bold inline-flex items-center text-md shadow-lg hover:bg-[#1da851] active:scale-95 transition-all hover:shadow-[#25D366]/20"
                >
                  Message Host on WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
            >
              <BookingForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ultra-Premium Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImageIdx(null)}
            className="fixed inset-0 bg-primary-black/95 z-90 px-4 flex flex-col justify-center items-center backdrop-blur-md"
            id="gallery_lightbox_modal"
          >
            {/* Modal Controls */}
            <div className="absolute top-6 right-6 flex items-center space-x-4 z-95">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImageIdx(null);
                }}
                className="bg-white/10 text-white hover:bg-white/20 p-3 rounded-full hover:scale-105 active:scale-95 transition-all border border-white/10"
                title="Close"
                aria-label="Close"
                id="lightbox_close_button"
              >
                <X size={24} />
              </button>
            </div>

            {/* Main Stage */}
            <div className="relative max-w-5xl w-full max-h-[75vh] flex items-center justify-center pointer-events-none px-4 sm:px-12">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-0 bg-black/60 text-white hover:bg-primary-gold hover:text-black p-3.5 rounded-full border border-white/10 pointer-events-auto transition-transform hover:scale-105 active:scale-95 cursor-pointer ml-1 sm:ml-4"
                title="Previous"
                id="lightbox_prev_button"
              >
                <ChevronLeft size={24} />
              </button>

              <motion.img
                key={selectedImageIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={GALLERY_ITEMS[selectedImageIdx].src}
                alt={GALLERY_ITEMS[selectedImageIdx].alt}
                className="max-w-full max-h-[75vh] object-contain rounded-xl border border-primary-gold/15 pointer-events-auto shadow-2xl"
              />

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-0 bg-black/60 text-white hover:bg-primary-gold hover:text-black p-3.5 rounded-full border border-white/10 pointer-events-auto transition-transform hover:scale-105 active:scale-95 cursor-pointer mr-1 sm:mr-4"
                title="Next"
                id="lightbox_next_button"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Captions Detail Panel */}
            <div className="max-w-xl text-center mt-6 text-white pointer-events-auto px-4">
              <span className="text-primary-gold text-xs uppercase tracking-widest font-extrabold mb-1 block">
                {GALLERY_ITEMS[selectedImageIdx].category}
              </span>
              <h3 className="font-display font-semibold text-xl text-white">
                {GALLERY_ITEMS[selectedImageIdx].title}
              </h3>
              <p className="text-gray-400 text-sm mt-2 font-light leading-relaxed">
                {GALLERY_ITEMS[selectedImageIdx].description}
              </p>
              
              {/* Bottom counter index */}
              <div className="inline-flex items-center space-x-1.5 bg-white/5 border border-white/10 rounded-full px-2.5 py-1 text-[11px] text-gray-400 mt-4 font-mono">
                <span>{selectedImageIdx + 1}</span>
                <span className="text-gray-600">/</span>
                <span>{GALLERY_ITEMS.length}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
