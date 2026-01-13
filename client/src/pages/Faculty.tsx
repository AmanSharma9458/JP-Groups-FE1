import { useFaculty } from "@/hooks/use-university-data";
import SectionHeader from "@/components/SectionHeader";
import { Mail, MapPin } from "lucide-react";

export default function Faculty() {
  const { data: facultyMembers, isLoading } = useFaculty();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Faculty</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            World-class researchers, dedicated mentors, and industry leaders shaping the future.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-80 bg-gray-100 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facultyMembers?.map((member) => (
              <div key={member.id} className="group bg-white rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold font-serif text-primary mb-1">{member.name}</h3>
                  <p className="text-secondary font-medium text-sm uppercase tracking-wide mb-4">{member.title}</p>
                  
                  <div className="space-y-2 text-sm text-gray-500 mb-4">
                    <p className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                      Department of {member.department}
                    </p>
                    <p className="flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                      {member.name.split(' ')[0].toLowerCase()}.{member.name.split(' ')[1].toLowerCase()}@kingsbridge.edu
                    </p>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                    {member.bio}
                  </p>

                  <button className="w-full py-2 rounded border border-primary text-primary text-sm font-bold hover:bg-primary hover:text-white transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
