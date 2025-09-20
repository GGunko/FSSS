# NES Retro Gaming Portfolio Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from classic NES game interfaces, particularly menu screens from iconic titles like Super Mario Bros., The Legend of Zelda, and Mega Man. The design emphasizes nostalgic 8-bit aesthetics while maintaining modern usability.

## Core Design Elements

### Color Palette
**Primary Colors (Dark Mode Default):**
- Background: Deep navy blue (220 15% 12%)
- UI Elements: Classic NES blue (220 100% 40%)
- Text Primary: Bright white (0 0% 95%)
- Accent: NES red for highlights (0 85% 55%)

**Light Mode (Optional):**
- Background: Light cream (45 20% 92%)
- UI Elements: Darker blue (220 80% 25%)
- Text: Dark navy (220 90% 15%)

### Typography
**Primary Font**: Press Start 2P (Google Fonts) - authentic 8-bit pixel font
**Fallback**: Courier New, monospace
**Sizes**: Use rem units - 0.75rem for body, 1rem for headings, 1.25rem for main titles

### Layout System
**Spacing**: Tailwind units of 4, 8, and 16 (p-4, m-8, gap-16)
**Grid**: 8px base grid system mimicking pixel-perfect NES graphics
**Containers**: Max-width containers with pixel-border styling

### Component Library

**Navigation:**
- Pixel-perfect button design with 2px black borders
- Hover states with subtle color shifts (no animations)
- Menu resembling NES game selection screens

**Content Sections:**
- Three main question blocks styled as game dialogue boxes
- Pixel borders and corner decorations
- Text boxes with typewriter-style reveals (minimal animation)

**Interactive Elements:**
- Buttons with pressed/unpressed 8-bit styling
- Form inputs styled as retro terminal interfaces
- Hover effects limited to color changes only

**Visual Decorations:**
- Subtle pixel patterns as background textures
- 8-bit style dividers between sections
- Corner ornaments reminiscent of game UI frames

### Images
**No large hero image required** - the design focuses on authentic NES interface recreation rather than hero imagery. Small decorative pixel art elements or icons may be used sparingly to enhance the retro gaming theme.

### Animations
**Minimal approach**: Limited to subtle typewriter text reveals and simple color transitions on hover states. No complex animations to maintain authentic retro feel.

### Responsive Design
Mobile-first approach ensuring pixel fonts remain readable across devices while maintaining the authentic 8-bit aesthetic proportions.