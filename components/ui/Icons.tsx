import {
  Award, Atom, Baby, Banknote, BookOpen, BookOpenCheck, Briefcase, Building2, CalendarCheck2, Flag,
  FlaskConical, GraduationCap, HeartHandshake, HeartPulse, CircleHelp, Home, Landmark, Layers, Medal,
  MessageCircle, PencilLine, Plane, Presentation, Scale, School, Shield, ShieldCheck, Sparkles, Star,
  Stethoscope, Target, TrainFront, Trophy, Users, Bell, Brain, Dumbbell, Calculator, type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/lib/courses";

export const courseIcons: Record<IconKey, LucideIcon> = {
  ssc: Landmark,
  haryana: Building2,
  dsssb: Building2,
  bank: Banknote,
  railway: TrainFront,
  police: Shield,
  kvs: BookOpenCheck,
  teaching: Presentation,
  civil: Scale,
  defence: ShieldCheck,
  airforce: Plane,
  agniveer: Medal,
  junior: BookOpen,
  secondary: Calculator,
  senior: FlaskConical,
  engineering: Atom,
  medical: Stethoscope,
  school: School,
  sports: Dumbbell,
  nursing: HeartPulse,
};

export const uiIcons: Record<string, LucideIcon> = {
  calendar: CalendarCheck2,
  users: Users,
  target: Target,
  heart: HeartHandshake,
  award: Award,
  graduation: GraduationCap,
  pencil: PencilLine,
  help: CircleHelp,
  quiz: Brain,
  layers: Layers,
  home: Home,
  message: MessageCircle,
  flag: Flag,
  trophy: Trophy,
  bell: Bell,
  book: BookOpen,
  briefcase: Briefcase,
  atom: Atom,
  star: Star,
  sparkles: Sparkles,
  baby: Baby,
};

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.94 12.94 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.62c-2.04 0-4.03-.55-5.77-1.58l-.41-.25-3.96 1.04 1.06-3.86-.27-.4A10.6 10.6 0 0 1 5.42 16c0-5.86 4.77-10.62 10.62-10.62 5.85 0 10.6 4.76 10.6 10.62 0 5.86-4.75 10.62-10.6 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.44 4.8.76.33 1.35.53 1.82.68.76.24 1.46.2 2.01.12.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}
