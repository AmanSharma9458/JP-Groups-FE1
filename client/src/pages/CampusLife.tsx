import SectionHeader from "@/components/SectionHeader";
import { Home, Users, Trophy, Music } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CampusLife() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="h-[60vh] relative overflow-hidden flex items-center justify-center">
        {/* Students socializing on quad */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1920&auto=format&fit=crop')` }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white p-4 fade-in-up">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4">Life at Kingsbridge</h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto font-light">
            More than a campus. It's a community where you belong.
          </p>
        </div>
      </div>

      {/* Intro */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold text-primary mb-6">A Vibrant Community</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With over 200 student organizations, 18 varsity sports teams, and countless arts and cultural events, 
              there is always something happening on campus. We believe that learning happens everywhere—in the residence 
              halls, on the playing fields, and in the student center.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div className="order-2 md:order-1">
              {/* Dorm room / lounge */}
              <img 
                src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=800&auto=format&fit=crop" 
                alt="Student Housing" 
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center text-primary mb-4">
                <Home className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-primary">Residential Living</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our residential college system creates smaller communities within the university. 
                You'll live, eat, and learn alongside peers from diverse backgrounds, fostering lifelong friendships.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><span className="w-2 h-2 bg-secondary rounded-full mr-2" /> 12 Residential Halls</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-secondary rounded-full mr-2" /> Guaranteed Housing for 4 Years</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-secondary rounded-full mr-2" /> Faculty-in-Residence Program</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div className="space-y-6">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center text-primary mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-primary">Clubs & Organizations</h3>
              <p className="text-muted-foreground leading-relaxed">
                From the Debate Society to the Robotics Club, find your niche or start something new. 
                Leadership opportunities abound for students ready to take initiative.
              </p>
            </div>
            <div>
              {/* Student club meeting */}
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop" 
                alt="Student Organizations" 
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              {/* Sports field */}
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop" 
                alt="Athletics" 
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center text-primary mb-4">
                <Trophy className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-primary">Athletics & Recreation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cheer on the Kingsbridge Knights or join an intramural league. 
                Our state-of-the-art fitness center and athletic fields are open to all students.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
