import QuestionSection from '../QuestionSection';

export default function QuestionSectionExample() {
  const sampleAnswer = `I chose Computer Science as my course because I want to learn how to code and pursue something I truly enjoy. Coding excites me since it feels like a job I would never get tired of, as it combines creativity and problem-solving.

At the same time, the demand for computer-related careers continues to grow, making this course both practical and rewarding for the future. Beyond career opportunities, Computer Science also supports my passion for game development, giving me the skills needed to create interactive experiences.`;

  return (
    <div className="p-8 space-y-8 bg-background">
      <div className="space-y-4">
        <h3 className="font-pixel text-sm">Question Section Variants</h3>
        
        <QuestionSection
          question="Why did you take Computer Science as your course in college?"
          answer={sampleAnswer}
          icon="💻"
          variant="default"
          showNext={true}
          showBack={false}
          onNext={() => console.log('Next from CS question')}
          data-testid="cs-question"
        />
        
        <QuestionSection
          question="What is your Dream Job?"
          answer="My dream job is to become a game developer. Ever since I was a kid, I've been deeply influenced by video games..."
          icon="🎮"
          variant="accent"
          showNext={true}
          showBack={true}
          onNext={() => console.log('Next from Dream question')}
          onBack={() => console.log('Back from Dream question')}
          data-testid="dream-question"
        />
        
        <QuestionSection
          question="How do you see yourself ten years from now?"
          answer="I am still uncertain about the exact path I will take, but if I were to picture myself ten years from now..."
          icon="🔮"
          variant="primary"
          showNext={false}
          showBack={true}
          onBack={() => console.log('Back from Future question')}
          data-testid="future-question"
        />
      </div>
    </div>
  );
}