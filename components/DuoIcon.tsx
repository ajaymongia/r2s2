import { brandIcon } from "./Icon";
/* App icons: the brand book set first (page 52), then Phosphor at its regular weight, which is the same 1.5 px line on a 24 px grid.
   Same API as components/Icon so app screens can swap the import. The website keeps its line icons. */
import type { Icon as PhIcon, IconWeight } from "@phosphor-icons/react";
import {
  MagnifyingGlass, Handbag, Heart, User, List, X, CaretDown, CaretRight, CaretLeft, ArrowRight, ArrowLeft, Plus, Minus, Check,
  Ruler, Truck, ShieldCheck, ArrowsClockwise, HandHeart, Globe, Gift, ChatCircleText, CalendarBlank, House, SquaresFour, Play, Eye,
  SlidersHorizontal, Star, Export, FlowerLotus, Scissors, Camera, Bell, VideoCamera, CreditCard, Money, Bank, Lock, Sparkle, MapPin,
  Leaf, Package, DotsThree, Sun, Moon, UserCircle, WhatsappLogo, Flame, Receipt, Question, Briefcase, Crosshair, Drop, QrCode,
} from "@phosphor-icons/react/dist/ssr";

const MAP: Record<string, PhIcon> = {
  search: MagnifyingGlass, bag: Handbag, heart: Heart, user: User, menu: List, close: X,
  chevronDown: CaretDown, chevronRight: CaretRight, chevronLeft: CaretLeft, arrowRight: ArrowRight, arrowLeft: ArrowLeft,
  plus: Plus, minus: Minus, check: Check, ruler: Ruler, truck: Truck, shield: ShieldCheck, refresh: ArrowsClockwise,
  hand: HandHeart, globe: Globe, gift: Gift, chat: ChatCircleText, whatsapp: WhatsappLogo, calendar: CalendarBlank, home: House,
  grid: SquaresFour, play: Play, eye: Eye, filter: SlidersHorizontal, star: Star, share: Export, diya: Flame, lotus: FlowerLotus,
  scissors: Scissors, camera: Camera, bell: Bell, video: VideoCamera, upi: QrCode, card: CreditCard, cash: Money, bank: Bank,
  lock: Lock, sparkles: Sparkle, pin: MapPin, leaf: Leaf, box: Package, more: DotsThree, sun: Sun, moon: Moon,
  account: UserCircle, receipt: Receipt, help: Question, work: Briefcase, locate: Crosshair, ittar: Drop,
};

/* Small glyphs (chevrons, close, plus, check) read better as plain bold lines; everything else is a 1.5 px line. */
const PLAIN = new Set(["chevronDown", "chevronRight", "chevronLeft", "arrowRight", "arrowLeft", "close", "plus", "minus", "check", "more", "menu"]);

export function Icon({ name, size = 20, stroke, className, fill, weight }: {
  name: string; size?: number; stroke?: number; className?: string; fill?: string; weight?: IconWeight;
}) {
  const b = !fill || fill === "none" ? brandIcon(name) : undefined;
  if (b) return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d={b} fillRule="evenodd" /></svg>;
  const C = MAP[name] ?? Sparkle;
  const w: IconWeight = weight ?? (fill && fill !== "none" ? "fill" : PLAIN.has(name) ? ((stroke ?? 1.5) >= 2 ? "bold" : "regular") : "regular");
  return <C size={size} weight={w} className={className} aria-hidden="true" />;
}
