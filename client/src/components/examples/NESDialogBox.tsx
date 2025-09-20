import NESDialogBox from '../NESDialogBox';

export default function NESDialogBoxExample() {
  const sampleContent = `I chose Computer Science as my course because I want to learn how to code and pursue something I truly enjoy. Coding excites me since it feels like a job I would never get tired of, as it combines creativity and problem-solving.

At the same time, the demand for computer-related careers continues to grow, making this course both practical and rewarding for the future.`;

  return (
    <div className="p-8 space-y-6 bg-background">
      <div className="space-y-4">
        <h3 className="font-pixel text-sm">Regular Dialog Box</h3>
        <NESDialogBox 
          title="Why Computer Science?"
          content={sampleContent}
          className="max-w-2xl"
        />
      </div>
      <div className="space-y-4">
        <h3 className="font-pixel text-sm">Typewriter Effect</h3>
        <NESDialogBox 
          title="Typewriter Demo"
          content="This text appears with a typewriter effect, just like in classic NES RPG games!"
          className="max-w-xl"
          typewriter={true}
        />
      </div>
    </div>
  );
}