import { useState } from "react";
import NESHeader from "@/components/NESHeader";
import NESHeroSection from "@/components/NESHeroSection";
import QuestionSection from "@/components/QuestionSection";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [showQuestions, setShowQuestions] = useState(false);

  // Your actual answers from the file
  const questions = [
    {
      id: "cs",
      question: "Why did you take Computer Science as your course in college?",
      answer: `I chose Computer Science as my course because I want to learn how to code and pursue something I truly enjoy. Coding excites me since it feels like a job I would never get tired of, as it combines creativity and problem-solving. At the same time, the demand for computer-related careers continues to grow, making this course both practical and rewarding for the future. Beyond career opportunities, Computer Science also supports my passion for game development, giving me the skills needed to create interactive experiences.`,
      icon: "💻",
      variant: "default" as const
    },
    {
      id: "dream",
      question: "What is your \"Dream Job\"?",
      answer: `My dream job is to become a game developer. Ever since I was a kid, I've been deeply influenced by video games. It all started when I was gifted a Family Computer as my first console, where I spent countless hours playing Super Mario Bros. and Contra. Later on, when I got my first personal computer, I discovered even more games that fueled my passion. The thought of creating games that people could enjoy, remember, and talk about for years has always inspired me. More than anything, I want to contribute to the gaming industry by developing experiences that bring joy and excitement to players around the world.`,
      icon: "🎮",
      variant: "accent" as const
    },
    {
      id: "future",
      question: "How do you see yourself ten years from now?",
      answer: `I am still uncertain about the exact path I will take, but if I were to picture myself ten years from now, I see myself pursuing a career in software engineering with a stable and fulfilling income. Software engineering appeals to me because it offers both security and opportunities for growth, while also allowing me to apply the skills I am currently developing in my course. At the same time, I hope to continue nurturing my passion for game development as a hobby, creating projects that showcase my creativity and technical abilities. Whether professionally or personally, I want to remain connected to the world of technology and continue learning new skills that keep me engaged and excited about my future.`,
      icon: "🔮",
      variant: "primary" as const
    }
  ];

  const handleNavigation = (section: string) => {
    setActiveSection(section);
    if (section === "home") {
      setShowQuestions(false);
    } else {
      setShowQuestions(true);
      // Scroll to the specific question section
      setTimeout(() => {
        const element = document.getElementById(`section-${section}`);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleStartJourney = () => {
    setShowQuestions(true);
    setActiveSection("cs");
    // Scroll to first question
    setTimeout(() => {
      const element = document.getElementById('section-cs');
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleNext = (currentId: string) => {
    const currentIndex = questions.findIndex(q => q.id === currentId);
    if (currentIndex < questions.length - 1) {
      const nextQuestion = questions[currentIndex + 1];
      setActiveSection(nextQuestion.id);
      setTimeout(() => {
        const element = document.getElementById(`section-${nextQuestion.id}`);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleBack = (currentId: string) => {
    const currentIndex = questions.findIndex(q => q.id === currentId);
    if (currentIndex > 0) {
      const prevQuestion = questions[currentIndex - 1];
      setActiveSection(prevQuestion.id);
      setTimeout(() => {
        const element = document.getElementById(`section-${prevQuestion.id}`);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const getFilteredQuestions = () => {
    if (activeSection === "home") {
      return showQuestions ? questions : [];
    }
    return questions.filter(q => q.id === activeSection);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 space-y-8">
        <NESHeader 
          onNavigate={handleNavigation}
          activeSection={activeSection}
        />
        
        {!showQuestions && (
          <NESHeroSection onStartJourney={handleStartJourney} />
        )}
        
        <div className="space-y-8">
          {getFilteredQuestions().map((question, index) => {
            const currentIndex = questions.findIndex(q => q.id === question.id);
            return (
              <div key={question.id} id={`section-${question.id}`}>
                <QuestionSection
                  question={question.question}
                  answer={question.answer}
                  icon={question.icon}
                  variant={question.variant}
                  onNext={() => handleNext(question.id)}
                  onBack={() => handleBack(question.id)}
                  showNext={currentIndex < questions.length - 1}
                  showBack={currentIndex > 0}
                  data-testid={`question-${question.id}`}
                />
              </div>
            );
          })}
        </div>
        
        {showQuestions && (
          <div className="text-center py-8">
            <div className="font-pixel text-xs text-muted-foreground">
              ★ END OF PORTFOLIO ★
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Thanks for reading my NES-style journey!
            </div>
          </div>
        )}
      </div>
    </div>
  );
}