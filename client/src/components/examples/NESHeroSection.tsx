import NESHeroSection from '../NESHeroSection';

export default function NESHeroSectionExample() {
  return (
    <div className="p-8 bg-background">
      <div className="space-y-4">
        <h3 className="font-pixel text-sm">NES Hero Section</h3>
        <NESHeroSection 
          onStartJourney={() => console.log('Journey started from example!')}
        />
      </div>
    </div>
  );
}