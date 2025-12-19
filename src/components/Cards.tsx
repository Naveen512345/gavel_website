import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="card-gavel group">
      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors">
        <Icon className="w-6 h-6 text-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}

interface ValueCardProps {
  title: string;
  description: string;
  number?: string;
}

export function ValueCard({ title, description, number }: ValueCardProps) {
  return (
    <div className="card-gavel">
      {number && (
        <span className="text-4xl md:text-5xl font-bold text-muted-foreground/30 mb-4 block">
          {number}
        </span>
      )}
      <h3 className="text-xl font-semibold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

interface ProcessStepProps {
  step: string;
  title: string;
  description: string;
  isLast?: boolean;
}

export function ProcessStep({ step, title, description, isLast = false }: ProcessStepProps) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">
          {step}
        </div>
        {!isLast && <div className="w-px h-full bg-border mt-2" />}
      </div>
      <div className="pb-8">
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
