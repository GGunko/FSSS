import { useState } from "react";
import PixelButton from "./PixelButton";
import { Card } from "@/components/ui/card";

interface NESHeaderProps {
  onNavigate?: (section: string) => void;
  activeSection?: string;
}

export default function NESHeader({ onNavigate, activeSection = "home" }: NESHeaderProps) {
  const [selectedOption, setSelectedOption] = useState(activeSection);

  const menuItems = [
    { id: "home", label: "HOME", icon: "🏠" },
    { id: "cs", label: "WHY CS?", icon: "💻" },
    { id: "dream", label: "DREAM JOB", icon: "🎮" },
    { id: "future", label: "10 YEARS", icon: "🔮" }
  ];

  const handleNavigate = (section: string) => {
    setSelectedOption(section);
    onNavigate?.(section);
    console.log(`Navigated to: ${section}`);
  };

  return (
    <Card className="border-4 border-primary bg-secondary rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="p-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h1 className="font-pixel text-lg text-secondary-foreground">
              MY NES PORTFOLIO
            </h1>
            <p className="font-pixel text-xs text-muted-foreground mt-1">
              COMPUTER SCIENCE JOURNEY
            </p>
          </div>
          
          <nav className="flex flex-wrap gap-2 justify-center">
            {menuItems.map((item) => (
              <PixelButton
                key={item.id}
                variant={selectedOption === item.id ? "accent" : "default"}
                size="sm"
                onClick={() => handleNavigate(item.id)}
                data-testid={`nav-${item.id}`}
                className="flex items-center gap-1"
              >
                <span className="hidden sm:inline">{item.icon}</span>
                <span>{item.label}</span>
              </PixelButton>
            ))}
          </nav>
        </div>
      </div>
    </Card>
  );
}