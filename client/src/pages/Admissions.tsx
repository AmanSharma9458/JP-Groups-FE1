import { useCreateInquiry } from "@/hooks/use-university-data";
import SectionHeader from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Calendar, CheckCircle, Clock, FileText } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { type InsertInquiry } from "@shared/schema";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().default("Admission Inquiry"),
  message: z.string().min(10, "Please provide more details"),
  type: z.string().default("admission"),
});

export default function Admissions() {
  const { toast } = useToast();
  const mutation = useCreateInquiry();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "Admission Inquiry",
      message: "",
      type: "admission",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    mutation.mutate(data as InsertInquiry, {
      onSuccess: () => {
        toast({
          title: "Application Inquiry Received",
          description: "An admissions counselor will contact you shortly.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Error",
          description: error.message,
        });
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="relative bg-primary text-white py-24">
        {/* Students walking on campus */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
          style={{ backgroundImage: `url('https://pixabay.com/get/g93069ab23f84adb93e7a2e187b635397d79adc785d95b392bcb461457f0c3447adc3887a000048c02b688d8e08e7914dc18abfa1ba0b79c491e952b005ab153d_1280.jpg')` }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Join Our Community</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            We look for students who are intellectually curious, community-minded, and eager to make a difference.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 -mt-10 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <SectionHeader title="Application Process" subtitle="Your journey to Kingsbridge starts here." />
              
              <div className="space-y-8">
                <Step 
                  number="1" 
                  title="Submit Online Application" 
                  description="Complete the Common Application or our institutional application by the deadline."
                />
                <Step 
                  number="2" 
                  title="Submit Transcripts & Scores" 
                  description="Official high school transcripts and standardized test scores (optional for 2025)."
                />
                <Step 
                  number="3" 
                  title="Letters of Recommendation" 
                  description="Two letters from teachers who can speak to your academic potential."
                />
                <Step 
                  number="4" 
                  title="Personal Essay" 
                  description="Tell us your story. We want to know who you are beyond your grades."
                />
              </div>

              <div className="mt-12 bg-secondary/10 p-6 rounded-xl border border-secondary/30">
                <h3 className="text-xl font-serif font-bold text-primary mb-4 flex items-center">
                  <Clock className="mr-2 h-5 w-5" /> Important Deadlines
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <span className="block text-xs font-bold text-muted-foreground uppercase">Early Decision</span>
                    <span className="block text-lg font-bold text-primary">November 1</span>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <span className="block text-xs font-bold text-muted-foreground uppercase">Regular Decision</span>
                    <span className="block text-lg font-bold text-primary">January 15</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-secondary sticky top-24">
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">Request Info</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Fill out this form to receive our viewbook and application updates.
              </p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="bg-gray-50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" {...field} className="bg-gray-50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Academic Interests</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us what you're interested in studying..." 
                            className="resize-none bg-gray-50 min-h-[100px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-white hover:bg-primary/90 py-6 text-lg"
                    disabled={mutation.isPending}
                  >
                    {mutation.isPending ? "Submitting..." : "Get Information"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function Step({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold font-serif text-lg">
        {number}
      </div>
      <div>
        <h4 className="text-lg font-bold text-primary mb-1">{title}</h4>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
