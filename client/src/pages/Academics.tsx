import { usePrograms } from "@/hooks/use-university-data";
import SectionHeader from "@/components/SectionHeader";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Book, GraduationCap, Microscope } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Academics() {
  const { data: programs, isLoading } = usePrograms();
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Undergraduate", "Graduate", "Doctoral"];

  const filteredPrograms = filter === "All" 
    ? programs 
    : programs?.filter(p => p.degreeLevel === filter);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-primary text-white py-20 relative overflow-hidden">
        {/* Library shelves pattern */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://pixabay.com/get/g33c8a4095457abfd035f1f97a2da8346d7596f16ca4a3963fb3465eeaaed703f427e85a44b85382aa5102bf52c65d42db1052891084e8f4f7b58ccaebd9d80b4_1280.jpg')` }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Academic Programs</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Rigorous programs designed to challenge, inspire, and prepare you for a lifetime of achievement.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 flex-shrink-0 space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border">
              <h3 className="font-serif font-bold text-lg mb-4 text-primary">Degree Level</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                      filter === cat 
                        ? "bg-primary text-white font-medium" 
                        : "text-muted-foreground hover:bg-gray-100"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-secondary/10 p-6 rounded-xl border border-secondary/20">
              <h3 className="font-serif font-bold text-lg mb-2 text-primary">Need Guidance?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Our academic advisors are here to help you choose the right path.
              </p>
              <button className="text-sm font-bold text-primary hover:underline">
                Contact Advising →
              </button>
            </div>
          </div>

          {/* Program List */}
          <div className="flex-1">
            <SectionHeader 
              title={filter === "All" ? "All Programs" : `${filter} Programs`} 
              subtitle={`Explore our ${filter.toLowerCase()} offerings across diverse disciplines.`}
            />

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-40 bg-gray-200 animate-pulse rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="grid gap-6">
                {filteredPrograms?.map((program) => (
                  <Card key={program.id} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary group">
                    <CardHeader className="flex flex-row items-start justify-between pb-2">
                      <div>
                        <Badge variant="outline" className="mb-2 border-secondary text-primary bg-secondary/10">
                          {program.degreeLevel}
                        </Badge>
                        <CardTitle className="text-2xl font-serif text-primary group-hover:text-secondary transition-colors">
                          {program.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                          Department of {program.department}
                        </p>
                      </div>
                      <div className="hidden sm:flex bg-gray-100 p-3 rounded-full text-primary">
                        {program.department.includes("Science") ? <Microscope className="h-6 w-6" /> : 
                         program.department.includes("Arts") ? <Book className="h-6 w-6" /> : 
                         <GraduationCap className="h-6 w-6" />}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {program.description}
                      </p>
                      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-sm text-gray-500">4 Year Program</span>
                        <button className="text-primary font-bold text-sm hover:text-secondary transition-colors">
                          View Curriculum →
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
