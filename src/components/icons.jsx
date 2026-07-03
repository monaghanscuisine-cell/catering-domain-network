import {
  Briefcase,
  CalendarCheck,
  ChefHat,
  Flame,
  GlassWater,
  Heart,
  MapPin,
  Martini,
  Megaphone,
  Moon,
  PartyPopper,
  Sparkles,
  Sun,
  Users,
  Utensils,
} from "lucide-react";

const registry = {
  briefcase: Briefcase,
  calendar: CalendarCheck,
  chef: ChefHat,
  flame: Flame,
  glass: GlassWater,
  heart: Heart,
  map: MapPin,
  martini: Martini,
  megaphone: Megaphone,
  moon: Moon,
  party: PartyPopper,
  sparkles: Sparkles,
  sun: Sun,
  users: Users,
  utensils: Utensils,
};

export function Icon({ name, size = 22 }) {
  const Component = registry[name] ?? Utensils;
  return <Component size={size} />;
}
