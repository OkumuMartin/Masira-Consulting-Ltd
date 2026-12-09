import {
  BarChart3,
  BookOpen,
  Briefcase,
  Calculator,
  ClipboardCheck,
  DollarSign,
  FileText,
  GraduationCap,
  Handshake,
  Lightbulb,
  Lock,
  Megaphone,
  Monitor,
  Palette,
  Rocket,
  Server,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface Service {
  id: string;
  /** Short label for chips, tabs and menus. */
  label: string;
  title: string;
  /** One-liner used on cards (home page, footer). */
  summary: string;
  /** Longer intro used on the Services page. */
  description: string;
  icon: LucideIcon;
  benefits: string[];
  items: ServiceItem[];
}

export const services: Service[] = [
  {
    id: "management",
    label: "Management",
    title: "Management Consulting",
    summary: "Strategy development, process improvement and business performance optimisation.",
    description: "Strategic guidance to sharpen decision-making, optimise performance and drive sustainable growth.",
    icon: Briefcase,
    benefits: ["Sharper decision-making", "Increased profitability", "Streamlined operations"],
    items: [
      { icon: Target, title: "Strategy Development", desc: "Actionable roadmaps aligned with your vision and the realities of your market." },
      { icon: BarChart3, title: "Process Improvement", desc: "Streamline workflows, reduce waste and lift operational efficiency." },
      { icon: Rocket, title: "Performance Optimisation", desc: "Data-driven insight to maximise profitability and organisational effectiveness." },
    ],
  },
  {
    id: "hr",
    label: "HR Solutions",
    title: "Human Resource Solutions",
    summary: "Outsourcing, recruitment, payroll, labour relations and occupational safety.",
    description: "End-to-end HR services to build, manage and protect your workforce — fully compliant with Kenyan law.",
    icon: Users,
    benefits: ["Reduced HR overhead", "Better talent retention", "Full statutory compliance"],
    items: [
      { icon: Users, title: "HR Outsourcing", desc: "We run the complete HR function so you can focus on your core business." },
      { icon: Handshake, title: "Recruitment & Talent", desc: "Attract and hire the right people with a proven acquisition process." },
      { icon: DollarSign, title: "Payroll Management", desc: "Accurate, on-time payroll with PAYE, NSSF, SHIF and housing levy handled." },
      { icon: ShieldCheck, title: "Occupational Safety & Health", desc: "OSH compliance audits and policies that create safer workplaces." },
      { icon: ClipboardCheck, title: "Labour Relations", desc: "Navigate the Employment Act and keep employee relations productive." },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    title: "Sales & Marketing",
    summary: "Market research, digital marketing, branding and growth strategy.",
    description: "Grow revenue through evidence-led marketing, a distinctive brand and a disciplined sales engine.",
    icon: Megaphone,
    benefits: ["Stronger brand visibility", "Higher-quality leads", "Measurable ROI"],
    items: [
      { icon: BarChart3, title: "Market Research", desc: "Understand your customers and spot opportunities before competitors do." },
      { icon: Megaphone, title: "Digital Marketing", desc: "Multi-channel campaigns that build visibility and generate qualified leads." },
      { icon: Palette, title: "Branding & Growth", desc: "A compelling identity that resonates with customers and earns loyalty." },
    ],
  },
  {
    id: "accounting",
    label: "Accounting",
    title: "Accounting & Bookkeeping",
    summary: "Financial records, tax preparation and decision-ready financial reporting.",
    description: "Comprehensive financial management that keeps your books clean, KRA-compliant and investor-ready.",
    icon: BookOpen,
    benefits: ["KRA compliance", "Clear financial visibility", "Tax efficiency"],
    items: [
      { icon: BookOpen, title: "Financial Records", desc: "Accurate bookkeeping and record management you can rely on." },
      { icon: Calculator, title: "Tax Preparation", desc: "Expert tax planning and filing to minimise liability and penalties." },
      { icon: FileText, title: "Financial Reporting", desc: "Clear monthly management accounts for confident decision-making." },
    ],
  },
  {
    id: "ict",
    label: "ICT",
    title: "ICT Consultancy",
    summary: "IT infrastructure, system integration, cybersecurity and digital transformation.",
    description: "Modernise your technology landscape and turn it into a lasting competitive advantage.",
    icon: Monitor,
    benefits: ["Modern, scalable infrastructure", "Stronger security posture", "Digital readiness"],
    items: [
      { icon: Server, title: "IT Infrastructure", desc: "Design and implement robust, scalable technology foundations." },
      { icon: Monitor, title: "System Integration", desc: "Connect your systems for unified data flow and fewer manual hand-offs." },
      { icon: Lock, title: "Cybersecurity Advisory", desc: "Protect your assets with practical security frameworks and audits." },
      { icon: Rocket, title: "Digital Transformation", desc: "Use emerging technology to reimagine how your business operates." },
    ],
  },
  {
    id: "training",
    label: "Training",
    title: "Training & Development",
    summary: "Corporate training, leadership development and capacity-building programmes.",
    description: "Upskill your people with practical programmes designed around your business goals.",
    icon: GraduationCap,
    benefits: ["Higher team productivity", "Stronger leadership bench", "Skills aligned to strategy"],
    items: [
      { icon: GraduationCap, title: "Corporate Training", desc: "Tailored workshops that build job-ready skills across your teams." },
      { icon: Lightbulb, title: "Leadership Development", desc: "Equip managers to lead with clarity, accountability and impact." },
      { icon: ClipboardCheck, title: "Skills Assessment", desc: "Identify capability gaps and build a targeted development plan." },
    ],
  },
];
