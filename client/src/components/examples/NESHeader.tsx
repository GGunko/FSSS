import NESHeader from '../NESHeader';

export default function NESHeaderExample() {
  return (
    <div className="p-8 bg-background">
      <div className="space-y-4">
        <h3 className="font-pixel text-sm">Interactive NES Header</h3>
        <NESHeader 
          onNavigate={(section) => console.log(`Navigation clicked: ${section}`)}
          activeSection="home"
        />
      </div>
    </div>
  );
}