import { cn } from "@/lib/utils";

interface NESBorderProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "primary";
  thickness?: "thin" | "thick";
  className?: string;
}

export default function NESBorder({ 
  children, 
  variant = "default", 
  thickness = "thick",
  className 
}: NESBorderProps) {
  const getBorderStyles = () => {
    const baseStyles = "border-solid rounded-none";
    
    const variantStyles = {
      default: "border-primary bg-background",
      accent: "border-accent bg-card", 
      primary: "border-secondary bg-primary"
    };

    const thicknessStyles = {
      thin: "border-2",
      thick: "border-4"
    };

    return cn(
      baseStyles,
      variantStyles[variant],
      thicknessStyles[thickness]
    );
  };

  return (
    <div className={cn(getBorderStyles(), className)}>
      {children}
    </div>
  );
}