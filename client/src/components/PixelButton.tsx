import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PixelButtonProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "secondary" | "accent";
  size?: "sm" | "default" | "lg";
  onClick?: () => void;
  className?: string;
  "data-testid"?: string;
}

export default function PixelButton({ 
  children, 
  variant = "default", 
  size = "default", 
  onClick, 
  className,
  "data-testid": testId
}: PixelButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-primary text-primary-foreground border-2 border-secondary";
      case "secondary": 
        return "bg-secondary text-secondary-foreground border-2 border-primary";
      case "accent":
        return "bg-accent text-accent-foreground border-2 border-secondary";
      default:
        return "bg-card text-card-foreground border-2 border-primary";
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "sm":
        return "text-xs px-3 py-1 min-h-8";
      case "lg":
        return "text-sm px-6 py-3 min-h-12";
      default:
        return "text-xs px-4 py-2 min-h-10";
    }
  };

  return (
    <Button
      onClick={onClick}
      data-testid={testId}
      className={cn(
        "font-pixel rounded-none",
        "shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
        "active:shadow-none active:translate-x-[2px] active:translate-y-[2px]",
        "transition-all duration-75",
        getVariantStyles(),
        getSizeStyles(),
        className
      )}
    >
      {children}
    </Button>
  );
}