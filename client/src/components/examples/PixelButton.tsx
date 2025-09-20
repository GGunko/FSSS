import PixelButton from '../PixelButton';

export default function PixelButtonExample() {
  return (
    <div className="p-8 space-y-4 bg-background">
      <div className="space-y-2">
        <h3 className="font-pixel text-sm">Button Variants</h3>
        <div className="flex flex-wrap gap-4">
          <PixelButton variant="default" onClick={() => console.log('Default clicked')}>
            Default
          </PixelButton>
          <PixelButton variant="primary" onClick={() => console.log('Primary clicked')}>
            Primary
          </PixelButton>
          <PixelButton variant="secondary" onClick={() => console.log('Secondary clicked')}>
            Secondary
          </PixelButton>
          <PixelButton variant="accent" onClick={() => console.log('Accent clicked')}>
            Accent
          </PixelButton>
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="font-pixel text-sm">Button Sizes</h3>
        <div className="flex flex-wrap gap-4 items-end">
          <PixelButton size="sm" variant="primary">Small</PixelButton>
          <PixelButton size="default" variant="primary">Default</PixelButton>
          <PixelButton size="lg" variant="primary">Large</PixelButton>
        </div>
      </div>
    </div>
  );
}