/**
 * iconResolver.js — Maps Lucide icon name strings (stored in the DB)
 * to actual Lucide React component references.
 *
 * The backend stores icon names as strings (e.g. 'ShieldAlert').
 * This utility returns the matching component — falling back to Scale if unknown.
 */
import {
  ShieldAlert, Briefcase, Gavel, Baby, Scale, Home,
  Shield, Heart, HeartPulse, Monitor, PhoneCall,
  FileText, Users, Building, Zap, Wrench, PiggyBank,
  GraduationCap, HeartHandshake, Flame, Phone, Info,
  AlertTriangle, Bot, Globe, Star, BookOpen, ScrollText,
  CheckCircle2, XCircle, ArrowRight, ExternalLink,
  ChevronDown, ChevronRight, ChevronLeft, ChevronUp,
  Search, Filter, Lock, Unlock,
} from 'lucide-react'

const ICON_MAP = {
  ShieldAlert,
  Briefcase,
  Gavel,
  Baby,
  Scale,
  Home,
  Shield,
  Heart,
  HeartPulse,
  Monitor,
  PhoneCall,
  FileText,
  Users,
  Building,
  Zap,
  Wrench,
  PiggyBank,
  GraduationCap,
  HeartHandshake,
  Flame,
  Phone,
  Info,
  AlertTriangle,
  Bot,
  Globe,
  Star,
  BookOpen,
  ScrollText,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ExternalLink,
  Lock,
  Unlock,
}

/**
 * resolveIcon — Returns the Lucide component for a given icon name string.
 * Falls back to Scale (the default 'rights' icon) if name is unknown.
 *
 * @param {string} name  - Lucide icon name as stored in DB
 * @returns {React.ComponentType}
 */
export function resolveIcon(name) {
  return ICON_MAP[name] ?? Scale
}

export default resolveIcon
