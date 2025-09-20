import NESBorder from '../NESBorder';

export default function NESBorderExample() {
  return (
    <div className="p-8 space-y-6 bg-background">
      <div className="space-y-4">
        <h3 className="font-pixel text-sm">Border Variants</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <NESBorder variant="default" className="p-4">
            <p className="font-pixel text-xs">Default Border</p>
            <p className="text-xs mt-2">This is the standard border style.</p>
          </NESBorder>
          
          <NESBorder variant="accent" className="p-4">
            <p className="font-pixel text-xs">Accent Border</p>
            <p className="text-xs mt-2">This uses the accent color.</p>
          </NESBorder>
          
          <NESBorder variant="primary" className="p-4">
            <p className="font-pixel text-xs text-primary-foreground">Primary Border</p>
            <p className="text-xs text-primary-foreground mt-2">This uses the primary style.</p>
          </NESBorder>
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="font-pixel text-sm">Border Thickness</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <NESBorder thickness="thin" className="p-4">
            <p className="font-pixel text-xs">Thin Border</p>
            <p className="text-xs mt-2">2px border thickness</p>
          </NESBorder>
          
          <NESBorder thickness="thick" className="p-4">
            <p className="font-pixel text-xs">Thick Border</p>
            <p className="text-xs mt-2">4px border thickness</p>
          </NESBorder>
        </div>
      </div>
    </div>
  );
}