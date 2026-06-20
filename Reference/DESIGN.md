---
name: Lullaby & Bloom
colors:
  surface: '#faf9f6'
  surface-dim: '#dbdad7'
  surface-bright: '#faf9f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f1'
  surface-container: '#efeeeb'
  surface-container-high: '#e9e8e5'
  surface-container-highest: '#e3e2e0'
  on-surface: '#1a1c1a'
  on-surface-variant: '#514345'
  inverse-surface: '#2f312f'
  inverse-on-surface: '#f2f1ee'
  outline: '#837375'
  outline-variant: '#d6c2c4'
  surface-tint: '#864e5a'
  primary: '#864e5a'
  on-primary: '#ffffff'
  primary-container: '#ffb7c5'
  on-primary-container: '#7b4551'
  inverse-primary: '#fbb3c1'
  secondary: '#42617d'
  on-secondary: '#ffffff'
  secondary-container: '#bddefe'
  on-secondary-container: '#43627e'
  tertiary: '#616207'
  on-tertiary: '#ffffff'
  tertiary-container: '#cfcf6e'
  on-tertiary-container: '#575800'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9df'
  primary-fixed-dim: '#fbb3c1'
  on-primary-fixed: '#360c19'
  on-primary-fixed-variant: '#6b3743'
  secondary-fixed: '#cde5ff'
  secondary-fixed-dim: '#aacaea'
  on-secondary-fixed: '#001d32'
  on-secondary-fixed-variant: '#294964'
  tertiary-fixed: '#e8e883'
  tertiary-fixed-dim: '#cbcb6a'
  on-tertiary-fixed: '#1d1d00'
  on-tertiary-fixed-variant: '#494900'
  background: '#faf9f6'
  on-background: '#1a1c1a'
  surface-variant: '#e3e2e0'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: auto
  max-width: 1200px
---

## Brand & Style

The design system is centered on the concepts of **nurturing, safety, and joy**. It is tailored for parents and caregivers seeking reliable information within a calming digital environment. The visual language balances a "cute" playfulness with professional clarity to ensure users feel both supported and reassured.

The style is a blend of **Soft Minimalism** and **Glassmorphism**. It utilizes generous whitespace, organic shapes, and subtle translucent layers to create a sense of lightness. The interface should feel "cloud-like"—soft to the touch and visually soothing, avoiding any harsh edges or jarring transitions.

## Colors

The palette is inspired by warm, morning nursery light and soft gradients.
- **Primary (Petal Pink):** Used for primary actions and key brand moments.
- **Secondary (Sky Blue):** Used for informational elements and secondary CTAs.
- **Tertiary (Soft Mimosas):** Used for highlights, badges, and cheerful accents.
- **Neutral (Warm Cotton):** The foundation of the UI, providing a warmer, more inviting alternative to pure white.

Gradients should be used sparingly for backgrounds or large containers, transitioning softly between the primary and secondary hues with high transparency.

## Typography

This design system uses **Plus Jakarta Sans** for headlines to provide a friendly, optimistic, and modern appearance. The geometric but rounded terminals of the font family reinforce the "soft" brand personality. 

For body text and labels, **Be Vietnam Pro** is used for its exceptional readability and contemporary warmth. To maintain the gentle aesthetic, avoid pure black (#000000) for text; instead, use the defined `text_main` (a deep charcoal) to reduce visual strain and maintain the soft contrast.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a maximum container width to maintain legibility on ultra-wide displays. 
- **Desktop:** 12-column grid with 24px gutters. Content is centered.
- **Tablet:** 8-column grid with 24px gutters and 32px side margins.
- **Mobile:** 4-column grid with 16px gutters and 16px side margins.

The spacing rhythm is generous, favoring "breathing room" over information density. Elements are grouped using organic proximity, with larger vertical gaps (80px+) between major sections to emphasize a calm, unhurried browsing experience.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and **Ambient Shadows** rather than stark borders.
- **Level 0 (Floor):** The `neutral_color_hex` background.
- **Level 1 (Cards/Surface):** White surfaces with a very soft, diffused shadow (Blur: 20px, Y: 4, Opacity: 4% of Primary Color).
- **Level 2 (Floating/Interactive):** Increased shadow spread and a slight backdrop blur (8px) to create a "frosted glass" effect on top of pastel background gradients.

Outlines are rarely used. When necessary, use a 1px solid stroke in a color only 5% darker than the surface it sits on.

## Shapes

The shape language is dominated by **high-radius curves and organic blobs**. Rectilinear elements are strictly avoided. Standard containers use a 1rem (16px) radius, while interactive elements like buttons and chips often utilize fully rounded "pill" shapes. 

Decorative background elements should use irregular, hand-drawn "blob" shapes with soft gradients to reinforce the playful, baby-friendly theme.

## Components

### Buttons
Primary buttons are pill-shaped, using the Primary Pink with white text. They feature a subtle "squishy" hover effect—a slight scale increase (1.02x) and a deepened shadow. Secondary buttons use a Sky Blue ghost style with a thick 2px border.

### Input Fields
Inputs are large (56px height) with a background of `accent_cream`. The focus state should transition the border to Sky Blue and add a soft outer glow in the same color.

### Cards
Cards must have a `rounded-lg` (16px) or `rounded-xl` (24px) radius. They should use a white background to pop against the pastel tinted pages. Content within cards should have a minimum padding of `md` (24px).

### Chips & Tags
Used for categories like "Health," "Sleep," or "Nutrition." These are small pill shapes with a 10% opacity fill of their respective category color and high-contrast text of the same hue.

### Progress Indicators
Progress bars (for developmental milestones) should be thick (12px) with fully rounded caps, using a gradient transition from Tertiary Yellow to Primary Pink.