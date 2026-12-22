import { Map, Ruler, GraduationCap, Sun, HardHat, Leaf, Droplets, Satellite, Code2, Wheat, Building2, Pickaxe, Factory, Monitor, Plane, Radar, Waves, Compass, MapPin, Phone, Mail, Clock, ImagePlus, ArrowRight, ArrowLeft, ArrowUpRight, ArrowUp, ChevronDown, ChevronLeft, ChevronRight, Check, X, Menu, Circle, Linkedin, Facebook, Youtube, Instagram } from "lucide-react";

export const Icons = { Map, Ruler, GraduationCap, Sun, HardHat, Leaf, Droplets, Satellite, Code2, Wheat, Building2, Pickaxe, Factory, Monitor, Plane, Radar, Waves, Compass, MapPin, Phone, Mail, Clock, ImagePlus, ArrowRight, ArrowLeft, ArrowUpRight, ArrowUp, ChevronDown, ChevronLeft, ChevronRight, Check, X, Menu, Circle, Linkedin, Facebook, Youtube, Instagram };

// <Icon name="Sun" /> : résout le nom venant de data.js
export default function Icon({ name, size = 24 }) {
  const C = Icons[name] || Icons.Circle;
  return <C size={size} strokeWidth={1.7} />;
}
