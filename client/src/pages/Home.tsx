import { useNews } from "@/hooks/use-university-data";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/SectionHeader";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Globe, Award, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function Home() {
  const { data: newsItems, isLoading } = useNews();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Academic campus architecture */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1920&auto=format&fit=crop')` 
          }}
        >
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center text-white space-y-8 fade-in-up">
          <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight leading-tight">
            Knowledge for a <br />
            <span className="text-secondary">Changing World</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto text-gray-200 font-light">
            Join a community of scholars dedicated to excellence, innovation, and global impact.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Link href="/admissions">
              <Button size="lg" className="bg-secondary text-primary hover:bg-white hover:text-primary font-bold px-8 h-14 text-lg">
                Start Your Journey
              </Button>
            </Link>
            <Link href="/academics">
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white/20 px-8 h-14 text-lg">
                Explore Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard icon={Users} number="12:1" label="Student-Faculty Ratio" />
            <StatCard icon={BookOpen} number="120+" label="Academic Programs" />
            <StatCard icon={Globe} number="85" label="Countries Represented" />
            <StatCard icon={Award} number="#5" label="Regional Ranking" />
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

function StatCard({ icon: Icon, number, label }: { icon: any, number: string, label: string }) {
  return (
    <div className="text-center p-6 rounded-lg hover:bg-gray-50 transition-colors group">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/5 text-primary mb-4 group-hover:bg-primary group-hover:text-secondary transition-colors duration-300">
        <Icon className="h-8 w-8" />
      </div>
      <div className="text-4xl font-serif font-bold text-primary mb-2">{number}</div>
      <div className="text-muted-foreground font-medium uppercase tracking-wide text-xs">{label}</div>
    </div>
  );
}
