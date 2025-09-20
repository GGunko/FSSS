import NESDialogBox from "./NESDialogBox";
import NESBorder from "./NESBorder";
import PixelButton from "./PixelButton";

interface QuestionSectionProps {
  question: string;
  answer: string;
  icon: string;
  variant?: "default" | "accent" | "primary";
  onNext?: () => void;
  onBack?: () => void;
  showNext?: boolean;
  showBack?: boolean;
  "data-testid"?: string;
}

export default function QuestionSection({ 
  question, 
  answer, 
  icon, 
  variant = "default",
  onNext,
  onBack,
  showNext = false,
  showBack = false,
  "data-testid": testId 
}: QuestionSectionProps) {

  const handleNext = () => {
    onNext?.();
    console.log('Next question clicked');
  };

  const handleBack = () => {
    onBack?.();
    console.log('Previous question clicked');
  };

  return (
    <div data-testid={testId} className="space-y-4">
      <NESBorder variant={variant} className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <h2 className="font-pixel text-sm text-foreground">{question}</h2>
          </div>
          <div className="flex gap-2">
            {showBack && (
              <PixelButton 
                size="sm" 
                variant="secondary"
                onClick={handleBack}
                data-testid={`${testId}-back-button`}
              >
                ◀ BACK
              </PixelButton>
            )}
            {showNext && (
              <PixelButton 
                size="sm" 
                variant="accent"
                onClick={handleNext}
                data-testid={`${testId}-next-button`}
              >
                NEXT ▶
              </PixelButton>
            )}
          </div>
        </div>
        
        <NESDialogBox
          title="ANSWER"
          content={answer}
          typewriter={true}
          data-testid={`${testId}-dialog`}
        />
      </NESBorder>
    </div>
  );
}