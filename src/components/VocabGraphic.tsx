import React from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Camera,
  Car,
  Clock,
  CloudRain,
  Coffee,
  Compass,
  CreditCard,
  Gift,
  Globe,
  Heart,
  Home,
  Laptop,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Music,
  Package,
  Phone,
  Plane,
  Recycle,
  ShieldCheck,
  ShoppingBag,
  Shirt,
  Snowflake,
  Sparkles,
  Stethoscope,
  Sun,
  Train,
  Trees,
  Tv,
  Users,
  Utensils,
  Wallet,
  Wind,
} from 'lucide-react';
import { ILLUSTRATIONS } from '../assets/illustrations';

interface VocabGraphicProps {
  visualTag: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
}

const PHOTO_MAP: Record<string, string> = {
  train: ILLUSTRATIONS.studyWorkMedia,
  travel: ILLUSTRATIONS.vocabTravelStation,
  station: ILLUSTRATIONS.studyWorkMedia,
  food: ILLUSTRATIONS.vocabCafeFood,
  coffee: ILLUSTRATIONS.vocabCafeFood,
  restaurant: ILLUSTRATIONS.vocabCafeFood,
  shopping: ILLUSTRATIONS.vocabShoppingStore,
  supermarket: ILLUSTRATIONS.vocabShoppingStore,
  greeting: ILLUSTRATIONS.germanyBerlinHero,
  book: ILLUSTRATIONS.vocabAlphabetCards,
  home: ILLUSTRATIONS.studyHomeCity,
  city: ILLUSTRATIONS.studyHomeCity,
  map: ILLUSTRATIONS.studyHomeCity,
  work: ILLUSTRATIONS.studyWorkMedia,
  laptop: ILLUSTRATIONS.studyWorkMedia,
  grammar: ILLUSTRATIONS.studyGrammarDesk,
  exam: ILLUSTRATIONS.heroGoetheStudy,
};

export const VocabGraphic: React.FC<VocabGraphicProps> = ({
  visualTag,
  alt = 'Illustration',
  size = 'md',
}) => {
  const tag = visualTag.toLowerCase();
  const photoUrl = PHOTO_MAP[tag];

  const boxClass =
    size === 'sm'
      ? 'w-12 h-12 rounded-xl'
      : size === 'lg'
      ? 'w-24 h-24 rounded-2xl'
      : 'w-16 h-16 rounded-2xl';

  if (photoUrl && size === 'lg') {
    return (
      <div className={`${boxClass} overflow-hidden border-2 border-slate-200 bg-slate-100 shrink-0 shadow-xs`}>
        <img
          src={photoUrl}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const renderIconAndTheme = () => {
    switch (tag) {
      case 'sun':
        return { bg: 'bg-amber-100 text-amber-600 border-amber-200', icon: <Sun className="w-7 h-7" /> };
      case 'moon':
        return { bg: 'bg-indigo-100 text-indigo-600 border-indigo-200', icon: <Moon className="w-7 h-7" /> };
      case 'rain':
        return { bg: 'bg-sky-100 text-sky-600 border-sky-200', icon: <CloudRain className="w-7 h-7" /> };
      case 'snow':
        return { bg: 'bg-cyan-100 text-cyan-600 border-cyan-200', icon: <Snowflake className="w-7 h-7" /> };
      case 'wind':
        return { bg: 'bg-teal-100 text-teal-600 border-teal-200', icon: <Wind className="w-7 h-7" /> };
      case 'train':
        return { bg: 'bg-sky-100 text-[#1CB0F6] border-sky-200', icon: <Train className="w-7 h-7" /> };
      case 'plane':
      case 'travel':
        return { bg: 'bg-blue-100 text-blue-600 border-blue-200', icon: <Plane className="w-7 h-7" /> };
      case 'car':
        return { bg: 'bg-slate-100 text-slate-700 border-slate-200', icon: <Car className="w-7 h-7" /> };
      case 'food':
        return { bg: 'bg-orange-100 text-[#FF9600] border-orange-200', icon: <Utensils className="w-7 h-7" /> };
      case 'coffee':
        return { bg: 'bg-amber-100 text-amber-700 border-amber-200', icon: <Coffee className="w-7 h-7" /> };
      case 'shopping':
        return { bg: 'bg-emerald-100 text-[#58CC02] border-emerald-200', icon: <ShoppingBag className="w-7 h-7" /> };
      case 'clothing':
        return { bg: 'bg-purple-100 text-purple-600 border-purple-200', icon: <Shirt className="w-7 h-7" /> };
      case 'health':
        return { bg: 'bg-rose-100 text-[#FF4B4B] border-rose-200', icon: <Stethoscope className="w-7 h-7" /> };
      case 'home':
        return { bg: 'bg-emerald-100 text-emerald-600 border-emerald-200', icon: <Home className="w-7 h-7" /> };
      case 'city':
        return { bg: 'bg-indigo-100 text-indigo-600 border-indigo-200', icon: <Landmark className="w-7 h-7" /> };
      case 'map':
        return { bg: 'bg-teal-100 text-teal-600 border-teal-200', icon: <MapPin className="w-7 h-7" /> };
      case 'work':
        return { bg: 'bg-blue-100 text-blue-700 border-blue-200', icon: <Briefcase className="w-7 h-7" /> };
      case 'laptop':
        return { bg: 'bg-sky-100 text-sky-700 border-sky-200', icon: <Laptop className="w-7 h-7" /> };
      case 'phone':
        return { bg: 'bg-violet-100 text-violet-600 border-violet-200', icon: <Phone className="w-7 h-7" /> };
      case 'tv':
        return { bg: 'bg-slate-100 text-slate-700 border-slate-200', icon: <Tv className="w-7 h-7" /> };
      case 'camera':
        return { bg: 'bg-pink-100 text-pink-600 border-pink-200', icon: <Camera className="w-7 h-7" /> };
      case 'mail':
        return { bg: 'bg-sky-100 text-sky-600 border-sky-200', icon: <Mail className="w-7 h-7" /> };
      case 'post':
        return { bg: 'bg-amber-100 text-amber-700 border-amber-200', icon: <Package className="w-7 h-7" /> };
      case 'bank':
        return { bg: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: <CreditCard className="w-7 h-7" /> };
      case 'money':
        return { bg: 'bg-lime-100 text-lime-700 border-lime-200', icon: <Wallet className="w-7 h-7" /> };
      case 'pass':
        return { bg: 'bg-rose-100 text-rose-600 border-rose-200', icon: <ShieldCheck className="w-7 h-7" /> };
      case 'book':
        return { bg: 'bg-indigo-100 text-indigo-600 border-indigo-200', icon: <BookOpen className="w-7 h-7" /> };
      case 'family':
      case 'child':
        return { bg: 'bg-pink-100 text-pink-600 border-pink-200', icon: <Users className="w-7 h-7" /> };
      case 'heart':
        return { bg: 'bg-rose-100 text-rose-500 border-rose-200', icon: <Heart className="w-7 h-7" /> };
      case 'gift':
        return { bg: 'bg-purple-100 text-[#CE82FF] border-purple-200', icon: <Gift className="w-7 h-7" /> };
      case 'star':
        return { bg: 'bg-yellow-100 text-amber-500 border-yellow-200', icon: <Sparkles className="w-7 h-7" /> };
      case 'clock':
        return { bg: 'bg-sky-100 text-sky-600 border-sky-200', icon: <Clock className="w-7 h-7" /> };
      case 'calendar':
        return { bg: 'bg-orange-100 text-orange-600 border-orange-200', icon: <Calendar className="w-7 h-7" /> };
      case 'music':
        return { bg: 'bg-fuchsia-100 text-fuchsia-600 border-fuchsia-200', icon: <Music className="w-7 h-7" /> };
      case 'nature':
        return { bg: 'bg-green-100 text-green-600 border-green-200', icon: <Trees className="w-7 h-7" /> };
      case 'recycle':
        return { bg: 'bg-emerald-100 text-emerald-600 border-emerald-200', icon: <Recycle className="w-7 h-7" /> };
      case 'sport':
        return { bg: 'bg-amber-100 text-amber-600 border-amber-200', icon: <Award className="w-7 h-7" /> };
      case 'globe':
        return { bg: 'bg-cyan-100 text-cyan-600 border-cyan-200', icon: <Globe className="w-7 h-7" /> };
      case 'chat':
        return { bg: 'bg-blue-100 text-blue-600 border-blue-200', icon: <MessageCircle className="w-7 h-7" /> };
      default:
        return { bg: 'bg-emerald-100 text-[#58CC02] border-emerald-200', icon: <Compass className="w-7 h-7" /> };
    }
  };

  const theme = renderIconAndTheme();

  return (
    <div
      className={`${boxClass} ${theme.bg} border-2 flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      {theme.icon}
    </div>
  );
};
