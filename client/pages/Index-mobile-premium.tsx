import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { RetroToggle } from "@/components/ui/retro-toggle";
import { useTheme } from "@/hooks/use-theme";
import { useRetroMode } from "@/hooks/use-retro-mode";
import { useUnifiedNotifications } from "@/components/ui/unified-notification";
import { useBrowserDetection } from "@/hooks/use-browser-detection";
import {
  Menu,
  X,
  Home,
  Info,
  Settings,
  Briefcase,
  DollarSign,
  Phone,
  Globe,
  Smartphone,
  Cloud,
  Mail,
  Github,
  Twitter,
  Linkedin,
  ArrowRight,
  Zap,
  Moon,
  Star,
  Users,
  Code,
  Palette,
  Shield,
  Database,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Terminal,
  Instagram,
  MessageCircle,
  Send,
  MapPin,
  Clock,
  TrendingUp,
  Sparkles,
  Hexagon,
  Triangle,
  Circle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

export default function Index() {
  const { theme } = useTheme();
  const { mode } = useRetroMode();
  const { showInfo } = useUnifiedNotifications();
  const { isMobileSafari, isIOS } = useBrowserDetection();
  const prefersReducedMotion = useReducedMotion();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [currentProjectPage, setCurrentProjectPage] = useState(0);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string>("");
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    years: 0,
  });
  const [isCounterVisible, setIsCounterVisible] = useState(false);
  const hasShownWelcomeRef = useRef(false);
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", description: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResultModal, setShowResultModal] = useState<{ open: boolean; success: boolean; message?: string | null }>({ open: false, success: false, message: null });
  const [cooldownUntil, setCooldownUntil] = useState<number>(0);
  const COOLDOWN_SECONDS = 60;

  // Animated counters effect
  useEffect(() => {
    if (isCounterVisible) {
      const animateCounter = (
        target: number,
        key: keyof typeof counters,
        duration: number,
      ) => {
        const start = Date.now();
        const increment = target / (duration / 16);

        const updateCounter = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const current = Math.floor(target * progress);

          setCounters((prev) => ({ ...prev, [key]: current }));

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          }
        };

        updateCounter();
      };

      setTimeout(() => animateCounter(100, "projects", 2000), 200);
      setTimeout(() => animateCounter(50, "clients", 2000), 600);
      setTimeout(() => animateCounter(5, "years", 2000), 1000);
    }
  }, [isCounterVisible]);

  // Welcome notification - shows once
  useEffect(() => {
    if (!hasShownWelcomeRef.current) {
      hasShownWelcomeRef.current = true;
      setTimeout(() => {
        showInfo(
          "Welcome to KOR!",
          "Premium mobile experience ready. Tap X to dismiss.",
          0,
        );
      }, 1000);
    }
  }, [showInfo]);

  // Enhanced mobile animations
  const premiumVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const floatingVariants = {
    hidden: { opacity: 0, y: 50, rotate: 0 },
    visible: {
      opacity: 1,
      y: 0,
      rotate: 360,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 1.2,
        ease: "easeOut",
      },
    },
  };

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "about", label: "About Us", icon: Info },
    { id: "process", label: "Our Process", icon: Settings },
    { id: "services", label: "Services", icon: Settings },
    { id: "portfolio", label: "Portfolio", icon: Briefcase },
    { id: "pricing", label: "Pricing", icon: DollarSign },
    { id: "contact", label: "Contact", icon: Phone },
  ];

  // Content data (same as before but enhanced presentation)
  const processSteps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      category: "ANALYZE",
      description:
        "We conduct comprehensive analysis of your business requirements, market position, and technical needs to develop a strategic roadmap that ensures project success from day one.",
      features: [
        "Business Analysis",
        "Market Research",
        "Technical Planning",
        "Strategy Development",
      ],
      metric: { value: "100%", label: "Requirements Clarity" },
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: "02",
      title: "Design & Innovation",
      category: "CREATE",
      description:
        "Our design team creates intuitive, user-centered interfaces that balance aesthetic excellence with functional efficiency, ensuring optimal user experience across all platforms.",
      features: [
        "UI/UX Design",
        "Brand Integration",
        "Prototype Development",
        "User Testing",
      ],
      metric: { value: "99%", label: "User Satisfaction Rate" },
      color: "from-purple-500 to-pink-500",
    },
    {
      number: "03",
      title: "Development & Engineering",
      category: "BUILD",
      description:
        "We build robust, scalable solutions using industry-leading technologies and best practices, ensuring your application performs flawlessly under any load conditions.",
      features: [
        "Full-Stack Development",
        "Cloud Architecture",
        "Performance Optimization",
        "Security Implementation",
      ],
      metric: { value: "<0.5s", label: "Load Time Average" },
      color: "from-green-500 to-emerald-500",
    },
    {
      number: "04",
      title: "Launch & Support",
      category: "DEPLOY",
      description:
        "We ensure seamless deployment and provide ongoing maintenance, monitoring, and optimization services to keep your solution running at peak performance as your business grows.",
      features: [
        "Production Deployment",
        "Performance Monitoring",
        "24/7 Technical Support",
        "Continuous Optimization",
      ],
      metric: { value: "99.9%", label: "Uptime Guarantee" },
      color: "from-orange-500 to-red-500",
    },
  ];

  const allServices = [
    {
      icon: Globe,
      title: "Web Development",
      description:
        "Modern, responsive websites built with cutting-edge technologies",
      color: "text-blue-400",
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications",
      color: "text-green-400",
      gradient: "from-green-500/20 to-emerald-500/20",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful, intuitive designs that engage and convert",
      color: "text-purple-400",
      gradient: "from-purple-500/20 to-pink-500/20",
    },
    {
      icon: Zap,
      title: "AI Integration",
      description: "Smart solutions powered by artificial intelligence",
      color: "text-yellow-400",
      gradient: "from-yellow-500/20 to-orange-500/20",
    },
    {
      icon: TrendingUp,
      title: "SEO Optimization",
      description: "Boost your search rankings and drive organic traffic",
      color: "text-pink-400",
      gradient: "from-pink-500/20 to-rose-500/20",
    },
    {
      icon: Settings,
      title: "Custom Solutions",
      description: "Tailored software solutions for unique business needs",
      color: "text-cyan-400",
      gradient: "from-cyan-500/20 to-blue-500/20",
    },
    {
      icon: Users,
      title: "Consulting Services",
      description: "Strategic technology consulting and digital transformation",
      color: "text-orange-400",
      gradient: "from-orange-500/20 to-red-500/20",
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description:
        "Comprehensive security solutions to protect your digital assets",
      color: "text-red-400",
      gradient: "from-red-500/20 to-pink-500/20",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services",
      color: "text-indigo-400",
      gradient: "from-indigo-500/20 to-purple-500/20",
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Transform raw data into actionable business insights",
      color: "text-emerald-400",
      gradient: "from-emerald-500/20 to-green-500/20",
    },
    {
      icon: Code,
      title: "API Development",
      description: "Robust APIs for seamless system integrations",
      color: "text-violet-400",
      gradient: "from-violet-500/20 to-purple-500/20",
    },
    {
      icon: Database,
      title: "DevOps & CI/CD",
      description: "Streamlined development and deployment pipelines",
      color: "text-teal-400",
      gradient: "from-teal-500/20 to-cyan-500/20",
    },
  ];

  const portfolioProjects = [
    {
      title: "E-Commerce Platform",
      description: "Modern shopping experience with AI recommendations",
      tech: ["React", "Node.js", "AI/ML"],
      gradient: "from-blue-500/10 to-purple-500/10",
    },
    {
      title: "Healthcare App",
      description: "Telemedicine platform connecting patients and doctors",
      tech: ["React Native", "Firebase", "WebRTC"],
      gradient: "from-green-500/10 to-blue-500/10",
    },
    {
      title: "FinTech Dashboard",
      description: "Real-time financial analytics and trading platform",
      tech: ["Vue.js", "Python", "WebSocket"],
      gradient: "from-yellow-500/10 to-orange-500/10",
    },
    {
      title: "Smart IoT System",
      description: "Connected devices management platform",
      tech: ["Angular", "IoT", "Cloud"],
      gradient: "from-purple-500/10 to-pink-500/10",
    },
    {
      title: "AI Analytics Suite",
      description: "Machine learning powered business intelligence platform",
      tech: ["Python", "TensorFlow", "React"],
      gradient: "from-cyan-500/10 to-blue-500/10",
    },
    {
      title: "Blockchain Wallet",
      description: "Secure cryptocurrency wallet with DeFi integration",
      tech: ["Solidity", "Web3.js", "Next.js"],
      gradient: "from-orange-500/10 to-red-500/10",
    },
    {
      title: "Video Streaming App",
      description: "High-performance video platform with live streaming",
      tech: ["React Native", "WebRTC", "Node.js"],
      gradient: "from-red-500/10 to-pink-500/10",
    },
    {
      title: "Cloud Monitoring Tool",
      description: "Real-time infrastructure monitoring and alerting system",
      tech: ["Go", "Docker", "Kubernetes"],
      gradient: "from-teal-500/10 to-green-500/10",
    },
  ];

  const pricingPlans = [
    {
      name: "Custom Software/Tools",
      price: "$100",
      maxPrice: "Unlimited",
      popular: false,
      gradient: "from-gray-500/10 to-slate-500/10",
      perks: [
        "Tailored to your needs",
        "Full source code",
        "Documentation included",
        "Testing & debugging",
        "Performance optimized",
        "Support & maintenance",
      ],
    },
    {
      name: "Websites",
      price: "$150",
      maxPrice: "Unlimited",
      popular: true,
      gradient: "from-blue-500/20 to-purple-500/20",
      perks: [
        "Fully built & deployed",
        "Professional design",
        "Mobile responsive",
        "SEO optimized",
        "Fast loading times",
        "Contact forms",
      ],
    },
    {
      name: "Discord Bots",
      price: "$50",
      maxPrice: "$500",
      popular: false,
      gradient: "from-indigo-500/10 to-blue-500/10",
      perks: [
        "Custom commands",
        "Database integration",
        "Moderation features",
        "Auto-responses",
        "Activity tracking",
        "24/7 hosting setup",
      ],
    },
  ];

  const interestOptions = [
    "Web Design",
    "Web Development",
    "Software/App Development",
    "E-commerce Solutions",
    "UI/UX Design",
    "Digital Marketing",
    "Other",
  ];

  const budgetOptions = [
    "$0 - $1K",
    "$1K - $5K",
    "$5K - $10K",
    "$10K - $25K",
    "$25K - $50K",
    "$50K+",
  ];

  const projectsPerPage = 4;
  const totalPages = Math.ceil(portfolioProjects.length / projectsPerPage);
  const currentProjects = portfolioProjects.slice(
    currentProjectPage * projectsPerPage,
    (currentProjectPage + 1) * projectsPerPage,
  );

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden mobile-gradient-bg">
      {/* Enhanced Background Effects */}
      <div className="fixed inset-0 mobile-mesh-bg pointer-events-none z-0" />

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 w-80 h-full mobile-premium-card z-50 p-6"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold mobile-premium-text">
                  KOR DIGITAL
                </h2>
                <motion.button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-accent transition-colors mobile-tilt-card"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              <div className="space-y-3">
                {navItems.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-3 p-3 rounded-lg mobile-premium-card hover:bg-accent transition-all duration-300"
                      onClick={() => {
                        setActiveSection(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      whileHover={{ x: 8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <IconComponent className="w-5 h-5 text-blue-400" />
                      <span className="font-medium">{item.label}</span>
                    </motion.a>
                  );
                })}
              </div>

              <div className="absolute bottom-8 left-6 right-6 border-t border-border pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Theme</span>
                  <div className="flex items-center space-x-2">
                    <ThemeToggle />
                    <RetroToggle />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Performance
                  </span>
                  <span className="text-sm text-green-400 font-medium mobile-stat-counter">
                    PREMIUM
                  </span>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Enhanced Mobile Header */}
      <header className="fixed top-0 left-0 right-0 z-30 mobile-premium-card">
        <div className="flex items-center justify-between px-4 py-3">
          <motion.button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded-lg mobile-premium-card mobile-tilt-card"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Menu className="w-6 h-6" />
          </motion.button>

          <h1 className="text-lg font-bold mobile-premium-text">KOR DIGITAL</h1>

          <div className="flex items-center space-x-2">
            <motion.button
              className="p-2 rounded-lg mobile-premium-card mobile-tilt-card"
              whileHover={{ scale: 1.05, rotate: 12 }}
              whileTap={{ scale: 0.95 }}
            >
              <Moon className="w-5 h-5 text-blue-400" />
            </motion.button>
            <motion.button
              className="p-2 rounded-lg mobile-premium-card mobile-tilt-card"
              whileHover={{ scale: 1.05, rotate: -12 }}
              whileTap={{ scale: 0.95 }}
            >
              <Zap className="w-5 h-5 text-green-400" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 relative z-10">
        {/* Enhanced Hero Section */}
        <section
          id="home"
          className="min-h-screen flex items-center justify-center px-4 py-8 relative overflow-hidden"
        >
          {/* Premium Floating Shapes */}
          {!prefersReducedMotion && (
            <>
              <div
                className="mobile-floating-shape mobile-pulse-orb"
                style={{ top: "15%", left: "10%", animationDelay: "0s" }}
              />
              <div
                className="mobile-floating-shape"
                style={{ top: "25%", right: "15%", animationDelay: "2s" }}
              >
                <Hexagon className="w-8 h-8 text-blue-400/60" />
              </div>
              <div
                className="mobile-floating-shape"
                style={{ top: "70%", left: "20%", animationDelay: "4s" }}
              >
                <Triangle className="w-6 h-6 text-green-400/60" />
              </div>
              <div
                className="mobile-floating-shape"
                style={{ top: "60%", right: "25%", animationDelay: "6s" }}
              >
                <Circle className="w-7 h-7 text-purple-400/60" />
              </div>
            </>
          )}

          <motion.div
            variants={premiumVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 text-center max-w-md mx-auto"
          >
            <motion.div
              className="mb-6 inline-block px-6 py-3 mobile-floating-badge rounded-full text-sm font-medium"
              variants={floatingVariants}
            >
              <Sparkles className="w-4 h-4 inline mr-2" />
              Future-Ready Solutions, Custom-Built
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4 mobile-premium-text"
              variants={premiumVariants}
            >
              KOR DIGITAL
            </motion.h1>

            <motion.p
              className="text-xl mb-2 text-muted-foreground font-semibold"
              variants={premiumVariants}
            >
              Development Services
            </motion.p>

            <motion.p
              className="text-base mb-8 text-muted-foreground leading-relaxed"
              variants={premiumVariants}
            >
              Cutting-edge web development, mobile apps, and cloud solutions
              that drive your business forward.
            </motion.p>

            {/* Enhanced Terminal Preview */}
            <motion.div
              className="mb-8 p-6 mobile-terminal-enhanced rounded-xl text-left text-sm font-mono text-green-400"
              variants={premiumVariants}
            >
              <div className="mb-3 text-green-300 font-bold">
                SYSTEM STATUS: OPERATIONAL
              </div>
              <div className="space-y-2 text-xs">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                >
                  [ACTIVE] CUSTOM SOFTWARE SOLUTIONS
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                >
                  [ACTIVE] WEB APPLICATION DEVELOPMENT
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4, duration: 0.5 }}
                >
                  [ACTIVE] AI/ML INTEGRATION SERVICES
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.6, duration: 0.5 }}
                  className="text-yellow-400"
                >
                  [PRIORITY] LEGACY SYSTEM MODERNIZATION
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4"
              variants={premiumVariants}
            >
              <motion.button
                className="mobile-glow-button px-8 py-4 rounded-xl text-primary-foreground font-semibold relative overflow-hidden"
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Get Started</span>
              </motion.button>
              <motion.button
                className="px-8 py-4 rounded-xl mobile-premium-card mobile-tilt-card text-foreground font-semibold"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                View Portfolio
              </motion.button>
            </motion.div>
          </motion.div>
        </section>

        {/* Enhanced About Us Section */}
        <section id="about" className="px-4 py-16 relative">
          <div className="max-w-md mx-auto">
            <motion.h2
              className="text-3xl font-bold text-center mb-4 mobile-premium-text"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              About Us
            </motion.h2>
            <motion.h3
              className="text-xl font-semibold text-center mb-8 text-muted-foreground"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Crafting Digital Excellence
            </motion.h3>

            <motion.div
              className="space-y-6 mb-12"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="text-muted-foreground leading-relaxed">
                We are a cutting-edge software development company dedicated to
                transforming innovative ideas into powerful digital solutions.
                Our team of expert developers, designers, and strategists work
                collaboratively to deliver exceptional results.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With years of experience in modern web development, mobile
                applications, and AI integration, we bring your vision to life
                with precision and creativity.
              </p>
            </motion.div>

            {/* Enhanced Company Stats with Animated Counters */}
            <motion.div
              className="grid grid-cols-3 gap-4 mb-8"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              onViewportEnter={() => setIsCounterVisible(true)}
            >
              <div className="text-center p-6 mobile-premium-card mobile-tilt-card">
                <div className="text-3xl font-bold mobile-stat-counter mb-2">
                  {counters.projects}+
                </div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center p-6 mobile-premium-card mobile-tilt-card">
                <div className="text-3xl font-bold mobile-stat-counter mb-2">
                  {counters.clients}+
                </div>
                <div className="text-sm text-muted-foreground">Clients</div>
              </div>
              <div className="text-center p-6 mobile-premium-card mobile-tilt-card">
                <div className="text-3xl font-bold mobile-stat-counter mb-2">
                  {counters.years}+
                </div>
                <div className="text-sm text-muted-foreground">Years</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Enhanced Process Section */}
        <section id="process" className="px-4 py-16 relative">
          <div className="max-w-md mx-auto">
            <motion.h2
              className="text-3xl font-bold text-center mb-8 mobile-premium-text"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Our Process
            </motion.h2>

            <div className="space-y-6">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  variants={premiumVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="mobile-premium-card mobile-tilt-card p-6 rounded-xl relative overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-5`}
                  />

                  <div className="flex items-start mb-4 relative z-10">
                    <div
                      className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center mr-4 shadow-lg`}
                    >
                      <span className="font-bold text-white">
                        {step.number}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-muted-foreground mb-1 font-semibold tracking-wider">
                        {step.category}
                      </div>
                      <h3 className="text-lg font-semibold mb-2">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed relative z-10">
                    {step.description}
                  </p>

                  <div className="mb-4 relative z-10">
                    <div className="flex flex-wrap gap-2">
                      {step.features.map((feature, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 bg-primary/15 text-primary rounded-full font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border relative z-10">
                    <span className="text-xs text-muted-foreground">
                      {step.metric.label}
                    </span>
                    <span className="text-lg font-bold mobile-stat-counter">
                      {step.metric.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Services Section */}
        <section id="services" className="px-4 py-16 relative">
          <div className="max-w-md mx-auto">
            <motion.h2
              className="text-3xl font-bold text-center mb-8 mobile-premium-text"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Our Services
            </motion.h2>

            <div className="space-y-4">
              {allServices.map((service, index) => {
                const IconComponent = service.icon;
                const isExpanded = expandedService === index;

                return (
                  <motion.div
                    key={service.title}
                    variants={premiumVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="mobile-premium-card mobile-tilt-card rounded-xl overflow-hidden relative"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-50`}
                    />

                    <motion.button
                      onClick={() =>
                        setExpandedService(isExpanded ? null : index)
                      }
                      className="w-full p-4 flex items-center justify-between hover:bg-accent/30 transition-all duration-300 relative z-10"
                      whileHover={{ x: 4 }}
                    >
                      <div className="flex items-center">
                        <IconComponent
                          className={cn("w-6 h-6 mr-3", service.color)}
                        />
                        <h3 className="font-semibold text-left">
                          {service.title}
                        </h3>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </motion.button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.25, 0.46, 0.45, 0.94],
                          }}
                          className="relative z-10"
                          style={{ overflow: "hidden" }}
                        >
                          <div className="px-4 py-3">
                            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                              {service.description}
                            </p>
                            <motion.button
                              className="text-blue-400 text-sm font-medium flex items-center hover:text-blue-300 transition-colors"
                              whileHover={{ x: 4 }}
                            >
                              Learn More <ArrowRight className="w-3 h-3 ml-1" />
                            </motion.button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Enhanced Portfolio Section */}
        <section id="portfolio" className="px-4 py-16 relative">
          <div className="max-w-md mx-auto">
            <motion.h2
              className="text-3xl font-bold text-center mb-8 mobile-premium-text"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Portfolio
            </motion.h2>

            <div className="space-y-6 mb-6">
              {currentProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  variants={premiumVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="mobile-premium-card mobile-tilt-card p-6 rounded-xl relative overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-30`}
                  />

                  <div className="relative z-10">
                    <h3 className="text-lg font-semibold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 bg-primary/15 text-primary rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Enhanced Portfolio Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-4">
                <motion.button
                  onClick={() =>
                    setCurrentProjectPage(Math.max(0, currentProjectPage - 1))
                  }
                  disabled={currentProjectPage === 0}
                  className="px-4 py-2 rounded-lg mobile-premium-card disabled:opacity-50 disabled:cursor-not-allowed mobile-tilt-card"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Previous
                </motion.button>
                <span className="text-sm text-muted-foreground font-medium">
                  {currentProjectPage + 1} of {totalPages}
                </span>
                <motion.button
                  onClick={() =>
                    setCurrentProjectPage(
                      Math.min(totalPages - 1, currentProjectPage + 1),
                    )
                  }
                  disabled={currentProjectPage === totalPages - 1}
                  className="px-4 py-2 rounded-lg mobile-premium-card disabled:opacity-50 disabled:cursor-not-allowed mobile-tilt-card"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next
                </motion.button>
              </div>
            )}
          </div>
        </section>

        {/* Enhanced Pricing Section */}
        <section id="pricing" className="px-4 py-16 relative">
          <div className="max-w-md mx-auto">
            <motion.h2
              className="text-3xl font-bold text-center mb-8 mobile-premium-text"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Pricing
            </motion.h2>

            <div className="space-y-6 mb-6">
              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  variants={premiumVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={cn(
                    "mobile-premium-card mobile-tilt-card p-6 rounded-xl relative overflow-hidden",
                    plan.popular && "ring-2 ring-primary/50",
                  )}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-40`}
                  />

                  {plan.popular && (
                    <motion.div
                      className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                      initial={{ scale: 0, rotate: -12 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.5, type: "spring" }}
                    >
                      <span className="mobile-floating-badge px-4 py-1 rounded-full text-xs font-bold">
                        <Star className="w-3 h-3 inline mr-1" />
                        Most Popular
                      </span>
                    </motion.div>
                  )}

                  <div className="text-center mb-6 relative z-10">
                    <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                    <div className="flex items-baseline justify-center mb-2">
                      <span className="text-3xl font-bold mobile-stat-counter">
                        {plan.price}
                      </span>
                      <span className="text-sm text-muted-foreground ml-1">
                        {" "}
                        - {plan.maxPrice}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6 relative z-10">
                    {plan.perks.map((perk, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                        <span className="text-sm">{perk}</span>
                      </motion.div>
                    ))}
                  </div>

                  <motion.button
                    className={cn(
                      "w-full py-4 rounded-lg font-semibold transition-all duration-300 relative z-10",
                      plan.popular
                        ? "mobile-glow-button text-primary-foreground"
                        : "mobile-premium-card border border-border hover:bg-accent",
                    )}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get Started
                  </motion.button>
                </motion.div>
              ))}
            </div>

            <motion.p
              className="text-xs text-center text-muted-foreground"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              *Note: Final pricing depends on the complexity, features, and
              specific requirements of your project. Contact us for a detailed
              quote tailored to your needs.
            </motion.p>
          </div>
        </section>

        {/* Enhanced Contact Section */}
        <section id="contact" className="px-4 py-16 relative">
          <div className="max-w-md mx-auto">
            <motion.h2
              className="text-3xl font-bold text-center mb-8 mobile-premium-text"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Get In Touch
            </motion.h2>

            {/* Enhanced Quick Contact Options */}
            <motion.div
              className="grid grid-cols-2 gap-4 mb-8"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                {
                  icon: Mail,
                  label: "Email",
                  detail: "contact@kor.dev",
                  href: "mailto:contact@kor.dev",
                  color: "text-blue-400",
                },
                {
                  icon: Instagram,
                  label: "Instagram",
                  detail: "@kor.dev",
                  href: "#",
                  color: "text-pink-400",
                },
                {
                  icon: MessageCircle,
                  label: "Discord",
                  detail: "Join Server",
                  href: "#",
                  color: "text-blue-500",
                },
                {
                  icon: Send,
                  label: "Telegram",
                  detail: "@kor_dev",
                  href: "#",
                  color: "text-blue-400",
                },
              ].map((contact, index) => (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  className="mobile-premium-card mobile-tilt-card p-4 rounded-xl text-center hover:border-primary/50 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                >
                  <contact.icon
                    className={cn("w-6 h-6 mx-auto mb-2", contact.color)}
                  />
                  <div className="text-sm font-medium">{contact.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {contact.detail}
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Enhanced Status Indicators */}
            <motion.div
              className="flex items-center justify-center space-x-6 mb-8 text-sm"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="flex items-center mobile-premium-card px-3 py-2 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span className="text-muted-foreground">Online</span>
              </div>
              <div className="flex items-center mobile-premium-card px-3 py-2 rounded-full">
                <Clock className="w-4 h-4 text-blue-400 mr-1" />
                <span className="text-muted-foreground">
                  Response: &lt; 24h
                </span>
              </div>
            </motion.div>

            {/* Enhanced Contact Form */}
            <motion.form
              className="space-y-4"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-muted-foreground">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-3 rounded-lg mobile-premium-card text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-muted-foreground">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-3 rounded-lg mobile-premium-card text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-3 py-3 rounded-lg mobile-premium-card text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>

              {/* Phone removed per request */}

              {/* Enhanced Interest Selection */}
              <div>
                <label className="block text-sm font-medium mb-3 text-muted-foreground">
                  What interests you?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {interestOptions.map((interest) => (
                    <motion.button
                      key={interest}
                      type="button"
                      onClick={() => {
                        setSelectedInterests((prev) =>
                          prev.includes(interest)
                            ? prev.filter((i) => i !== interest)
                            : [...prev, interest],
                        );
                      }}
                      className={cn(
                        "p-3 rounded-lg text-xs border transition-all duration-300",
                        selectedInterests.includes(interest)
                          ? "mobile-glow-button text-primary-foreground border-primary"
                          : "mobile-premium-card border-border hover:border-primary/50",
                      )}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {interest}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Enhanced Budget Selection */}
              <div>
                <label className="block text-sm font-medium mb-3 text-muted-foreground">
                  Budget Range
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {budgetOptions.map((budget) => (
                    <motion.button
                      key={budget}
                      type="button"
                      onClick={() => setSelectedBudget(budget)}
                      className={cn(
                        "p-3 rounded-lg text-xs border transition-all duration-300",
                        selectedBudget === budget
                          ? "mobile-glow-button text-primary-foreground border-primary"
                          : "mobile-premium-card border-border hover:border-primary/50",
                      )}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {budget}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">
                  Project Description
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-3 rounded-lg mobile-premium-card text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 resize-none"
                  placeholder="Something about your great idea..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <motion.button
                type="submit"
                className="w-full mobile-glow-button px-8 py-4 rounded-xl text-primary-foreground font-semibold flex items-center justify-center relative overflow-hidden"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting || Date.now() < cooldownUntil}
              >
                <span className="relative z-10 flex items-center">
                  {isSubmitting ? 'Sending...' : Date.now() < cooldownUntil ? `Wait ${Math.ceil((cooldownUntil - Date.now())/1000)}s` : 'Submit Your Request'}
                  <Send className="w-4 h-4 ml-2" />
                </span>
              </motion.button>

              <Dialog open={showResultModal.open} onOpenChange={(open) => setShowResultModal(s => ({ ...s, open }))}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{showResultModal.success ? 'Request sent' : 'Submission failed'}</DialogTitle>
                    <DialogDescription>{showResultModal.message || (showResultModal.success ? 'Your request has been successfully sent.' : 'There was an error submitting your request.')}</DialogDescription>
                  </DialogHeader>
                  <div className="flex justify-end mt-4">
                    <button onClick={() => setShowResultModal({ open: false, success: false, message: null })} className="px-4 py-2 rounded-md bg-blue-500 text-white">Close</button>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.form>

            <motion.p
              className="text-center text-sm text-muted-foreground mt-6"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              We typically respond within 24 hours
            </motion.p>
          </div>
        </section>

        {/* Enhanced Footer */}
        <footer className="px-4 py-8 mobile-premium-card border-t border-border relative">
          <div className="max-w-md mx-auto text-center">
            <motion.div
              className="mb-4"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold mobile-premium-text">
                KOR DIGITAL
              </h3>
            </motion.div>

            <motion.div
              className="flex justify-center space-x-6 mb-6"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { Icon: Github, href: "#" },
                { Icon: Twitter, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Mail, href: "mailto:contact@kor.dev" },
                { Icon: Instagram, href: "#" },
                { Icon: MessageCircle, href: "#" },
              ].map(({ Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  className="text-muted-foreground hover:text-blue-400 transition-colors mobile-tilt-card p-2 rounded-lg"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              className="text-xs text-muted-foreground space-y-1"
              variants={premiumVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div>COPYRIGHT (C) 2024 KOR SYSTEMS - ALL RIGHTS RESERVED</div>
              <div>
                contact@kor.dev •{" "}
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Privacy Policy
                </a>
              </div>
            </motion.div>
          </div>
        </footer>
      </main>
    </div>
  );
}
