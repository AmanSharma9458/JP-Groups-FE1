import { useNews } from "@/hooks/use-university-data";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/SectionHeader";
import { Link } from "wouter";
import {
  ArrowRight,
  BookOpen,
  Users,
  Globe,
  Award,
  Calendar,
  School,
  Building2,
  Microscope,
  Library,
  Dumbbell,
  Wifi,
  Briefcase,
  TrendingUp,
  GraduationCap,
  Building,
  Camera,
  Music,
  Palette,
  Trophy,
  Users2,
} from "lucide-react";
import { format } from "date-fns";
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useEffect, useMemo, useState, useRef } from "react";
import { cn } from "@/lib/utils";

export default function Home() {
  const { data: newsItems, isLoading } = useNews();
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);

  const heroSlides = useMemo(
    () => [
      {
        imageUrl:
          "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2400&auto=format&fit=crop",
        kicker: "Admissions Open",
        title: "Knowledge for a Changing World",
        subtitle:
          "Join a community of scholars dedicated to excellence, innovation, and global impact.",
        ctaPrimary: { label: "Apply Now", href: "/admissions" },
        ctaSecondary: { label: "Explore Programs", href: "/academics" },
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2400&auto=format&fit=crop",
        kicker: "Career & Placements",
        title: "Industry-ready learning",
        subtitle:
          "Strong industry partnerships, hands-on projects, and dedicated career support from day one.",
        ctaPrimary: { label: "Career Centre", href: "/campus-life" },
        ctaSecondary: { label: "Contact Us", href: "/contact" },
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2400&auto=format&fit=crop",
        kicker: "Research & Innovation",
        title: "Rising through the ranks",
        subtitle:
          "A culture of research with modern labs, global collaborations, and impactful publications.",
        ctaPrimary: { label: "Explore Academics", href: "/academics" },
        ctaSecondary: { label: "News & Events", href: "/news" },
      },
    ],
    []
  );

  useEffect(() => {
    if (!carouselApi) return;
    const interval = window.setInterval(() => {
      carouselApi.scrollNext();
    }, 6500);
    return () => window.clearInterval(interval);
  }, [carouselApi]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] overflow-hidden -mt-20">
        <Carousel
          setApi={setCarouselApi}
          opts={{ loop: true, align: "start" }}
          className="h-full"
        >
          <CarouselContent className="h-full">
            {heroSlides.map((slide) => (
              <CarouselItem key={slide.title} className="h-[85vh]">
                <div className="relative h-full">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${slide.imageUrl}')` }}
                  >
                    <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/25 to-transparent" />
                  </div>

                  <div className="relative z-10 h-full container mx-auto px-4 flex items-end pb-12 md:pb-16">
                    <div className="w-full grid md:grid-cols-12 gap-8 items-end">
                      {/* Left content panel (requested "carousel-content row align-items-end") */}
                      <div
                        className={cn(
                          "carousel-content row align-items-end",
                          "md:col-span-5 lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 md:p-7 text-white shadow-2xl"
                        )}
                      >
                        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-secondary font-semibold">
                          <span className="h-2 w-2 rounded-full bg-secondary" />
                          {slide.kicker}
                        </div>
                        <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-tight text-white">
                          {slide.title.split(" ").slice(0, 2).join(" ")}{" "}
                          <span className="text-secondary">
                            {slide.title.split(" ").slice(2).join(" ")}
                          </span>
                        </h1>
                        <p className="mt-4 text-base md:text-lg text-gray-200 leading-relaxed">
                          {slide.subtitle}
                        </p>
                        <div className="mt-6 flex flex-col sm:flex-row gap-3">
                          <Link href={slide.ctaPrimary.href}>
                            <Button
                              size="lg"
                              className="w-full sm:w-auto bg-secondary text-primary hover:bg-white hover:text-primary font-bold px-7 h-12"
                            >
                              {slide.ctaPrimary.label}
                            </Button>
                          </Link>
                          <Link href={slide.ctaSecondary.href}>
                            <Button
                              variant="outline"
                              size="lg"
                              className="w-full sm:w-auto text-white border-white/60 hover:bg-white/10 px-7 h-12"
                            >
                              {slide.ctaSecondary.label}
                            </Button>
                          </Link>
                        </div>
                      </div>

                      {/* Right: subtle slide indicator / space for future */}
                      <div className="hidden md:block md:col-span-7 lg:col-span-8">
                        <div className="flex justify-end">
                          <div className="bg-black/20 backdrop-blur border border-white/10 rounded-full px-4 py-2 text-white/90 text-xs">
                            Swipe / Drag for more
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* Floating Buttons (right side) - Vertical Tab Style */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 hidden sm:flex flex-col gap-0">
        <FloatingTabButton
          label="Admission Enquiry"
          href="/contact"
        />
        <FloatingTabButton
          label="Apply Now"
          href="/admissions"
        />
      </div>

      {/* Animated Statistics Section */}
      <section className="py-20 bg-gradient-to-b from-white to-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              Our Achievements
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence and student success
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <AnimatedStatCard
              icon={Briefcase}
              targetValue={27500}
              suffix="+"
              label="Students Placed"
              duration={2000}
            />
            <AnimatedStatCard
              icon={TrendingUp}
              targetValue={1.8}
              suffix="Cr"
              prefix="₹"
              label="Maximum Package"
              duration={2000}
              isDecimal={true}
            />
            <AnimatedStatCard
              icon={Building}
              targetValue={1200}
              suffix="+"
              label="Companies Visiting"
              duration={2000}
            />
            <AnimatedStatCard
              icon={GraduationCap}
              targetValue={45000}
              suffix="+"
              label="Successful Alumni"
              duration={2000}
            />
          </div>
        </div>
      </section>

      {/* Accreditation & Affiliation */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between gap-6 mb-8">
            <SectionHeader
              title="Accreditation & Affiliation"
              subtitle="A quick look at the recognitions and affiliations that reinforce our commitment to quality education."
              className="mb-0"
            />
        </div>

          <div className="marquee rounded-xl border bg-white">
            <div className="marquee-track py-6 px-6 gap-8">
              {Array.from({ length: 2 }).map((_, dupIdx) => (
                <div key={dupIdx} className="flex items-center gap-8">
                  <AccreditationPill label="NAAC A++" />
                  <AccreditationPill label="NBA" />
                  <AccreditationPill label="AICTE" />
                  <AccreditationPill label="UGC" />
                  <AccreditationPill label="NIRF" />
                  <AccreditationPill label="QS Rankings" />
                  <AccreditationPill label="ISO Certified" />
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Tip: hover to pause.
          </p>
        </div>
      </section>

      {/* Company Tie-up Partners */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <SectionHeader
              title="Our Recruiting Partners"
              subtitle="Leading companies that frequently recruit from our campus"
              className="mb-0"
            />
            <Link href="/campus-life">
              <Button variant="outline" className="w-fit">
                View All Partners <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {[
  { name: "TCS", domain: "tcs.com", iconSlug: "tcs" },
  { name: "Infosys", domain: "infosys.com", iconSlug: "infosys" },
  { name: "Wipro", domain: "wipro.com", iconSlug: "wipro" },
  { name: "Accenture", domain: "accenture.com", iconSlug: "accenture" },
  { name: "Microsoft", domain: "microsoft.com", iconSlug: "microsoft" },
  { name: "Google", domain: "google.com", iconSlug: "google" },
  { name: "Amazon", domain: "amazon.com", iconSlug: "amazon" },
  { name: "IBM", domain: "ibm.com", iconSlug: "ibm" },
  { name: "Cognizant", domain: "cognizant.com", iconSlug: "cognizant" },
  { name: "Capgemini", domain: "capgemini.com", iconSlug: "capgemini" },
  { name: "Tech Mahindra", domain: "techmahindra.com", iconSlug: "techmahindra" },
  { name: "HCL", domain: "hcl.com", iconSlug: "hcl" },
].map((company) => (
  <CompanyLogoCard
    key={company.name}
    name={company.name}
    domain={company.domain}
    iconSlug={company.iconSlug}
  />
))}

          </div>
        </div>
      </section>

      {/* College Activities Sneak-peak */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <SectionHeader
              title="Campus Activities"
              subtitle="A glimpse into the vibrant student life and events on campus"
              className="mb-0"
            />
            <Link href="/campus-life">
              <Button variant="outline" className="w-fit">
                Explore All Activities <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ActivityCard
              icon={Trophy}
              title="Sports & Competitions"
              description="Annual sports meet, inter-college tournaments, and fitness programs"
              imageUrl="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop"
            />
            <ActivityCard
              icon={Music}
              title="Cultural Events"
              description="Music festivals, dance performances, drama, and cultural celebrations"
              imageUrl="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop"
            />
            <ActivityCard
              icon={Palette}
              title="Arts & Exhibitions"
              description="Art galleries, photography contests, and creative showcases"
              imageUrl="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=800&auto=format&fit=crop"
            />
            <ActivityCard
              icon={Users2}
              title="Student Clubs"
              description="Tech clubs, debate society, entrepreneurship cell, and more"
              imageUrl="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop"
            />
          </div>
        </div>
      </section>

      {/* Campus / Infrastructure */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <SectionHeader
              title="Campus & Infrastructure"
              subtitle="A sneak-peek into facilities designed for learning, research, community, and well-being."
              className="mb-0"
            />
            <Link href="/campus-life">
              <Button variant="outline" className="w-fit">
                Explore Campus Life <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FacilityCard
              icon={Building2}
              title="Smart Classrooms"
              description="Modern teaching spaces with hybrid-ready audio/visual."
            />
            <FacilityCard
              icon={Microscope}
              title="Advanced Labs"
              description="Hands-on, research-driven labs for core disciplines."
            />
            <FacilityCard
              icon={Library}
              title="Library & E-Resources"
              description="Extensive collections, journals, and digital access."
            />
            <FacilityCard
              icon={Dumbbell}
              title="Sports & Wellness"
              description="Fitness, recreation, and student well-being facilities."
            />
            <FacilityCard
              icon={Wifi}
              title="Connected Campus"
              description="High-speed Wi‑Fi and secure digital services campus-wide."
            />
            <FacilityCard
              icon={Globe}
              title="International Exposure"
              description="Collaborations, guest lectures, and global opportunities."
            />
          </div>
        </div>
      </section>

      {/* President's Message */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
              {/* Mature academic portrait */}
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
                alt="University President" 
                className="rounded-lg shadow-2xl relative z-10 w-full max-w-md mx-auto"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-xl border-l-4 border-secondary max-w-xs hidden md:block z-20">
                <p className="font-serif font-bold text-primary">Dr. Eleanor Sterling</p>
                <p className="text-sm text-muted-foreground">President</p>
              </div>
            </div>
            <div className="lg:w-1/2 space-y-6">
              <SectionHeader 
                title="Welcome from the President" 
                subtitle="At Kingsbridge, we believe education is not just about acquiring knowledge, but about shaping character and fostering a spirit of inquiry that lasts a lifetime."
              />
              <p className="text-muted-foreground leading-relaxed">
                Our historic campus has been a beacon of learning for over a century. Today, we continue that tradition by embracing innovation while honoring our roots. We invite you to explore what makes our community unique—from our world-class faculty to our diverse student body.
              </p>
              <Button variant="link" className="text-primary font-bold p-0 h-auto hover:text-secondary transition-colors">
                Read Full Message <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <SectionHeader title="Latest News & Events" className="mb-0" />
            <Link href="/news">
              <Button variant="ghost" className="hidden md:flex">View All News</Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 bg-gray-100 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {newsItems?.slice(0, 3).map((item) => (
                <div key={item.id} className="group bg-white rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 bg-secondary text-primary px-3 py-1 text-xs font-bold uppercase tracking-wider rounded">
                      {item.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center text-sm text-muted-foreground mb-3">
                      <Calendar className="h-4 w-4 mr-2" />
                      {format(new Date(item.date), 'MMMM d, yyyy')}
                    </div>
                    <h3 className="text-xl font-bold font-serif mb-3 group-hover:text-secondary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
                      {item.content}
                    </p>
                    <Link href={`/news/${item.id}`}>
                      <span className="inline-flex items-center mt-4 text-primary font-semibold text-sm hover:underline cursor-pointer">
                        Read More <ArrowRight className="ml-1 h-3 w-3" />
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Ready to Define Your Future?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Applications for the Fall 2025 semester are now open. Join a legacy of excellence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/admissions">
              <Button size="lg" className="bg-secondary text-primary hover:bg-white hover:text-primary font-bold shadow-lg shadow-black/20">
                Apply Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white/30 hover:bg-white/10 text-white">
                Contact Admissions
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// Floating Tab Button Component
function FloatingTabButton({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <Link href={href}>
      <div
        className={cn(
          "flex items-center justify-center",
          "w-12 h-36 cursor-pointer",
          "bg-secondary text-primary",
          "rounded-l-md shadow-md hover:shadow-lg transition-shadow"
        )}
      >
        <span
          className="font-bold text-[11px] uppercase tracking-widest"
          style={{
            writingMode: "vertical-rl",
            textOrientation: "upright",
            transform: "rotate(180deg)",
          }}
        >
          {label}
        </span>
      </div>
    </Link>
  );
}

// Animated Stat Card Component
function AnimatedStatCard({
  icon: Icon,
  targetValue,
  label,
  suffix = "",
  prefix = "",
  duration = 2000,
  isDecimal = false,
}: {
  icon: any;
  targetValue: number;
  label: string;
  suffix?: string;
  prefix?: string;
  duration?: number;
  isDecimal?: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateValue(0, targetValue, duration);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [targetValue, duration, hasAnimated]);

  const animateValue = (start: number, end: number, duration: number) => {
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = start + (end - start) * easeOutQuart;
      setDisplayValue(current);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  };

  const formatValue = () => {
    if (isDecimal) {
      return displayValue.toFixed(1);
    }
    return Math.floor(displayValue).toLocaleString("en-IN");
  };

  return (
    <div
      ref={cardRef}
      className="text-center p-6 rounded-xl bg-white border border-border hover:shadow-lg transition-all duration-300 group"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/5 text-primary mb-4 group-hover:bg-primary group-hover:text-secondary transition-colors duration-300">
        <Icon className="h-8 w-8" />
      </div>
      <div className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
        {prefix}
        {formatValue()}
        {suffix}
      </div>
      <div className="text-muted-foreground font-medium uppercase tracking-wide text-xs">
        {label}
      </div>
    </div>
  );
}

// Company Logo Card Component
function CompanyLogoCard({
  name,
  domain,
  iconSlug,
}: {
  name: string;
  domain: string;
  iconSlug?: string;
}) {
  const sources = [
    iconSlug ? `https://cdn.simpleicons.org/${iconSlug}` : null,
    `https://logo.clearbit.com/${domain}`,
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
  ].filter(Boolean) as string[];

  const [srcIndex, setSrcIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  const src = sources[srcIndex];

  return (
    <div className="group relative aspect-square rounded-xl border border-border bg-white p-4 flex items-center justify-center shadow-sm hover:shadow-lg transition-all duration-300">
      {!failed ? (
        <img
          src={src}
          alt={name}
          className={cn(
            "w-full h-full object-contain",
            "p-4",
            "opacity-90 group-hover:opacity-100 transition-opacity"
          )}
          onError={() => {
            const next = srcIndex + 1;
            if (next < sources.length) setSrcIndex(next);
            else setFailed(true);
          }}
        />
      ) : (
        <div className="text-center px-2">
          <div className="text-sm md:text-base font-bold text-primary">
            {name}
          </div>
        </div>
      )}

      {/* subtle hover background like the screenshot tiles */}
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-primary/0 group-hover:bg-primary/5 transition-colors" />
    </div>
  );
}


// Activity Card Component
function ActivityCard({
  icon: Icon,
  title,
  description,
  imageUrl,
}: {
  icon: any;
  title: string;
  description: string;
  imageUrl: string;
}) {
  return (
    <div className="group relative rounded-xl overflow-hidden border border-border bg-white shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        <div className="absolute top-4 left-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white/20 backdrop-blur-sm text-white">
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-serif font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>
    </div>
  );
}

function AccreditationPill({ label }: { label: string }) {
  return (
    <div className="shrink-0 rounded-full border border-border bg-white px-5 py-3 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-secondary font-bold">
          {label.slice(0, 2).toUpperCase()}
        </span>
        <div className="font-semibold text-primary">{label}</div>
      </div>
    </div>
  );
}

function FacilityCard({
  icon: Icon,
  title,
  description,
}: {
  icon: any;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-xl border border-border bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/5 text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
          <Icon className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-serif font-bold">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}
