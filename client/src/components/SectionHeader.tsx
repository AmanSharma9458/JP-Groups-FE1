import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({ title, subtitle, className, centered = false, light = false }: SectionHeaderProps) {
  return (
    <div className={cn("mb-12 space-y-4", centered && "text-center", className)}>
      <h2 className={cn(
        "text-3xl md:text-4xl font-serif font-bold tracking-tight",
        light ? "text-white" : "text-primary"
      )}>
        {title}
      </h2>
      {subtitle && (
        <div className="flex flex-col items-center">
          <div className={cn(
            "h-1 w-20 mb-4 bg-secondary", 
            !centered && "self-start"
          )} />
          <p className={cn(
            "max-w-2xl text-lg leading-relaxed",
            light ? "text-gray-300" : "text-muted-foreground",
            !centered && "mr-auto"
          )}>
            {subtitle}
          </p>
        </div>
      )}
    </div>
  );
}
