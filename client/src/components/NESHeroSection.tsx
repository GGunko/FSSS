import { Card } from "@/components/ui/card";
import PixelButton from "./PixelButton";
import NESBorder from "./NESBorder";

interface NESHeroSectionProps {
  onStartJourney?: () => void;
}

export default function NESHeroSection({ onStartJourney }: NESHeroSectionProps) {
  const handleStartJourney = () => {
    onStartJourney?.();
    console.log('Journey started!');
  };

  const handleViewCredits = () => {
    console.log('Credits viewed!');
  };

  return (
    <div className="space-y-6">
      <NESBorder variant="primary" className="p-8 text-center">
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="text-6xl mb-4">🎮</div>
            <h1 className="font-pixel text-xl text-primary-foreground">
              WELCOME TO MY
            </h1>
            <h2 className="font-pixel text-2xl text-primary-foreground">
              NES PORTFOLIO
            </h2>
            <div className="max-w-md mx-auto">
              <p className="font-pixel text-xs text-primary-foreground leading-relaxed">
                A RETRO GAMING INSPIRED JOURNEY THROUGH MY COMPUTER SCIENCE STORY
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <PixelButton 
              variant="accent" 
              size="lg"
              onClick={handleStartJourney}
              data-testid="button-start-journey"
            >
              ▶ START JOURNEY
            </PixelButton>
            <PixelButton 
              variant="secondary" 
              size="lg"
              onClick={handleViewCredits}
              data-testid="button-view-credits"
            >
              ★ CREDITS
            </PixelButton>
          </div>
        </div>
      </NESBorder>

      <Card className="border-2 border-muted bg-muted/50 rounded-none p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="space-y-2">
            <div className="text-2xl">💻</div>
            <p className="font-pixel text-xs">CS JOURNEY</p>
            <p className="text-xs">Why I chose Computer Science</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">🎮</div>
            <p className="font-pixel text-xs">DREAM JOB</p>
            <p className="text-xs">My passion for game development</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">🔮</div>
            <p className="font-pixel text-xs">FUTURE VISION</p>
            <p className="text-xs">Where I see myself in 10 years</p>
          </div>
        </div>
      </Card>
    </div>
  );
}