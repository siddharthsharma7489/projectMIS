import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color?: string;
}

export function FeatureCard({ icon: Icon, title, description, color = "bg-primary" }: FeatureCardProps) {
  return (
    <div className="gov-card bg-white p-5 reveal group cursor-default">
      <div
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center text-white mb-4 transition-transform duration-200 group-hover:scale-[1.04]",
          color
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-semibold text-secondary text-base mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}
