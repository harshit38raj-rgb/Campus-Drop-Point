import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Flame, ArrowRight, Check } from 'lucide-react';
import { MealDrop } from '../types';
import { DietDot } from './DietDot';

type CinematicVideoSectionProps = {
  onJoinDrop: (drop: MealDrop) => void;
};

export const CinematicVideoSection: React.FC<CinematicVideoSectionProps> = ({ onJoinDrop }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay prevented:", err);
      });
    }
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const lunchDrop: MealDrop = {
    id: 'drop-rajma-chawal',
    title: 'Homestyle Rajma Chawal & Special Salad Bowl',
    restaurantName: 'Campus Kitchen & Mess Co.',
    restaurantRating: 4.8,
    category: 'Lunch',
    originalPrice: 159,
    dropPrice: 99,
    savingsPercent: 38,
    currentParticipants: 28,
    targetParticipants: 30,
    closingTimeMinutes: 18,
    pickupPoint: 'Hostel Vindhyachal Lobby',
    pickupSlot: '1:00 PM - 1:15 PM',
    image: '/assets/aistudio/image_2402bd91.png',
    imageAlt: 'Homestyle rajma chawal bowl served with sliced red onions, fresh lemon wedge, and side bhindi',
    imageCategory: 'thali',
    description: 'Ultimate student hostel comfort food: slow-simmered kidney beans in thick tomato gravy served over steaming basmati rice with onions and lemon.',
    ingredients: ['Rajma', 'Basmati Rice', 'Onions', 'Lemon', 'Papad'],
    dietType: 'Veg',
    allergens: ['Dairy'],
    campusId: 'iit-delhi',
    status: 'Active',
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-orange-950 rounded-3xl p-6 sm:p-10 text-white shadow-2xl border-2 border-orange-500/50 relative overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-600/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-600/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Side: Copy & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/50 px-4 py-1.5 rounded-full text-orange-400 text-xs font-extrabold shadow-md">
              <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
              <span>🍛 CAMPUS HOSTEL FAVORITE • LUNCH DROP</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none text-white">
                "Craving Ghar Jaisa <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-400">
                  Rajma Chawal?
                </span>"
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 font-medium">
                "The ultimate student lunch comfort food. Hot, wholesome, and delivered right to your campus quad!"
              </p>
            </div>

            {/* Featured Dish Box */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="bg-orange-700 text-white font-extrabold text-[11px] px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  ⭐ HOSTEL SPECIAL LUNCH
                </span>
                <span className="text-xs text-orange-200 font-bold">Campus Kitchen &amp; Mess Co.</span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <DietDot dietType={lunchDrop.dietType} showLabel={false} />
                  <h3 className="font-extrabold text-white text-lg sm:text-xl">Homestyle Rajma Chawal Bowl</h3>
                </div>
                <p className="text-xs text-orange-200 mt-1 font-semibold">&ldquo;GHAR KA KHANA, HOSTEL MEIN!&rdquo;</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <div className="tabular-nums">
                  <span className="text-xs text-zinc-300 line-through">₹159</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-orange-300">₹99</span>
                    <span className="text-xs text-zinc-200 font-medium">/ campus drop</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAddedToCart(true);
                      window.setTimeout(() => setAddedToCart(false), 2600);
                    }}
                    className={`min-h-[44px] font-bold px-4 py-2.5 rounded-xl text-xs border transition-all inline-flex items-center gap-1.5 active:scale-95 ${
                      addedToCart
                        ? 'bg-emerald-700 border-emerald-500 text-white'
                        : 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-600'
                    }`}
                  >
                    {addedToCart ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added to Drop</span>
                      </>
                    ) : (
                      <span>+ Add to Cart</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onJoinDrop(lunchDrop)}
                    className="min-h-[44px] bg-orange-700 hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-orange-900/40 text-xs flex items-center gap-1.5 transition-all active:scale-95"
                  >
                    <span>Join Meal Drop</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Cinematic Video Player with Rajma Image Poster */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-orange-500/50 bg-black aspect-video sm:aspect-[4/3] group">
              
              {/* Real HTML5 Video Element with Rajma Chawal Poster */}
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/assets/aistudio/image_2402bd91.png"
                className="w-full h-full object-cover"
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-chef-cooking-delicious-food-in-a-pan-43093-large.mp4" type="video/mp4" />
                <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Overlay Label with Rajma Chawal */}
              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-orange-500/50 text-orange-400 font-black text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-xl flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping"></span>
                <span>FRESH LUNCH DROP. STEAMING HOT! 🍛</span>
              </div>

              {/* Video Controls overlay on hover */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
                  className="w-11 h-11 rounded-full bg-black/80 hover:bg-black text-white flex items-center justify-center border border-white/30 shadow-lg backdrop-blur-xs transition-colors"
                  title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-orange-300" /> : <Volume2 className="w-4 h-4 text-emerald-300" />}
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="w-11 h-11 rounded-full bg-black/80 hover:bg-black text-white flex items-center justify-center border border-white/30 shadow-lg backdrop-blur-xs transition-colors"
                  title={isPlaying ? 'Pause Video' : 'Play Video'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
