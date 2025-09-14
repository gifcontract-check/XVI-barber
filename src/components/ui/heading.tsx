import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type HeadingProps = {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  children: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function Heading({
  as: Comp = "h2",
  children,
  description,
  className,
}: HeadingProps) {
  return (
    <div className={cn("text-center space-y-3", className)}>
      <Comp className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-headline text-primary">
        {children}
      </Comp>
      {description && (
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
