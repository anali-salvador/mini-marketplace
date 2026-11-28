import {
  Gamepad2,
  Headphones,
  Laptop,
  Monitor,
  Mouse,
  Smartphone,
  Tag,
  type LucideIcon,
} from 'lucide-react';
import { normalizeText } from './format';

const icons: Record<string, LucideIcon> = {
  laptops: Laptop,
  celulares: Smartphone,
  audio: Headphones,
  monitores: Monitor,
  accesorios: Mouse,
  gaming: Gamepad2,
};

export function getCategoryIcon(nombre: string): LucideIcon {
  return icons[normalizeText(nombre)] ?? Tag;
}
