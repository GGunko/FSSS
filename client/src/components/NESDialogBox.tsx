import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

interface NESDialogBoxProps {
  title: string;
  content: string;
  className?: string;
  typewriter?: boolean;
  "data-testid"?: string;
}

export default function NESDialogBox({ 
  title, 
  content, 
  className, 
  typewriter = false,
  "data-testid": testId 
}: NESDialogBoxProps) {
  const [displayedText, setDisplayedText] = useState(typewriter ? "" : content);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!typewriter) return;
    
    if (currentIndex < content.length) {
      const timer = setTimeout(() => {
        setDisplayedText(content.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, content, typewriter]);

  return (
    <Card 
      data-testid={testId}
      className={cn(
        "border-4 border-primary bg-card rounded-none p-6",
        "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
        "font-pixel",
        className
      )}
    >
      <div className="space-y-4">
        <div className="border-b-2 border-primary pb-2">
          <h3 className="text-sm text-primary font-bold">{title}</h3>
        </div>
        <div className="text-xs leading-relaxed text-card-foreground whitespace-pre-wrap">
          {displayedText}
          {typewriter && currentIndex < content.length && (
            <span className="animate-pulse">█</span>
          )}
        </div>
      </div>
    </Card>
  );
}