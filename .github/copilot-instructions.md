# GitHub Copilot Instructions - Ambica Industries Website

## 🎯 Project Context

This is the **Ambica Industries** website project - a professional industrial manufacturing company specializing in bearing rings, brake drums, textile gears, and CNC machining services. The website should reflect a strong, professional, and industrial aesthetic.

## 🎨 MANDATORY Color System Usage

### Primary Color Palette (ALWAYS USE THESE)

When suggesting any UI components, styling, or design elements, **STRICTLY FOLLOW** this color system:

#### Primary Colors

- **Industrial Blue**: `#1F3A93`

  - Tailwind: `bg-ambica-primary`, `text-ambica-primary`, `bg-industrial-blue`
  - Use for: Headers, navigation, primary buttons, brand elements

- **Steel Gray**: `#4A4A4A`
  - Tailwind: `bg-ambica-neutral`, `text-ambica-neutral`, `bg-steel-gray`, `text-body`
  - Use for: Body text, secondary headings, neutral content

#### Secondary Colors

- **Energy Orange**: `#F39C12`

  - Tailwind: `bg-ambica-secondary`, `text-ambica-secondary`, `bg-energy-orange`
  - Use for: CTA buttons, highlights, links, important notices

- **Machine Silver**: `#B0BEC5`
  - Tailwind: `bg-ambica-light`, `text-ambica-light`, `bg-machine-silver`
  - Use for: Borders, dividers, subtle backgrounds, disabled states

#### Backgrounds & Neutrals

- **Off-White**: `#F5F7FA`

  - Tailwind: `bg-ambica-background`, `bg-body`, `bg-off-white`
  - Use for: Main backgrounds, card backgrounds, clean sections

- **Dark Charcoal**: `#212121`
  - Tailwind: `bg-ambica-dark`, `text-heading`, `bg-footer`, `bg-dark-charcoal`
  - Use for: Footer, headings, high contrast text

#### Accent Color

- **Industrial Green**: `#2ECC71`
  - Tailwind: `bg-ambica-accent`, `text-ambica-accent`, `bg-industrial-green`
  - Use for: Success states, sustainability highlights, eco-friendly messaging

## 🚀 Code Generation Rules

### 1. Component Styling Guidelines

When generating React components or HTML/CSS:

```jsx
// ✅ CORRECT - Use industrial color system
<header className="bg-ambica-primary text-white">
<button className="bg-ambica-secondary hover:bg-opacity-90 text-white px-6 py-3 rounded">
<main className="bg-ambica-background text-ambica-neutral">
<h1 className="text-heading text-3xl font-bold">
<footer className="bg-footer text-white">

// ❌ WRONG - Don't use generic colors
<header className="bg-blue-500 text-white">
<button className="bg-orange-500 text-white">
<main className="bg-gray-100 text-gray-800">
```

### 2. Preferred Tailwind Classes (USE THESE FIRST)

- Headers/Navigation: `bg-header` or `bg-ambica-primary`
- Footer: `bg-footer` or `bg-ambica-dark`
- Body background: `bg-body` or `bg-ambica-background`
- Body text: `text-body` or `text-ambica-neutral`
- Headings: `text-heading` or `text-ambica-dark`
- CTA buttons: `bg-ambica-secondary` (Energy Orange)
- Primary buttons: `bg-ambica-primary` (Industrial Blue)
- Success states: `bg-ambica-accent` (Industrial Green)

### 3. Design Patterns to Follow

#### Button Patterns

```jsx
// Primary action button
<button className="bg-ambica-primary hover:bg-opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all">

// Secondary/CTA button
<button className="bg-ambica-secondary hover:bg-opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all">

// Outline button
<button className="border-2 border-ambica-primary text-ambica-primary hover:bg-ambica-primary hover:text-white px-6 py-3 rounded-lg font-semibold transition-all">
```

#### Card/Section Patterns

```jsx
// Standard card
<div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6">

// Hero section
<section className="bg-ambica-primary text-white py-16">

// Content section
<section className="bg-ambica-background py-12">
```

#### Navigation Patterns

```jsx
// Header navigation
<nav className="bg-header text-white">
<a className="text-white hover:text-ambica-secondary transition-colors">

// Footer navigation
<footer className="bg-footer text-white">
```

### 4. Industrial Theme Elements

When suggesting design elements, incorporate:

- **Professional typography** (clean, sans-serif fonts)
- **Industrial imagery** references (gears, machinery, precision tools)
- **Strong geometric shapes** (rectangles, clean lines)
- **Minimal, functional design** approach
- **High contrast** for readability
- **Consistent spacing** and alignment

### 5. Content Tone & Messaging

- **Professional and technical** language
- **Quality and precision** focused messaging
- **Experience and expertise** emphasis (established 1989, 20+ years experience)
- **Industrial capabilities** highlighting (CNC machines, precision instruments)
- **B2B focused** content (targeting other manufacturers)

## 📋 Component Examples

### Header Component Pattern

```jsx
const Header = () => (
  <header className="bg-header text-white shadow-lg">
    <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold">Ambica Industries</div>
      <ul className="flex space-x-6">
        <li>
          <a href="/" className="hover:text-ambica-secondary transition-colors">
            Home
          </a>
        </li>
        <li>
          <a
            href="/about"
            className="hover:text-ambica-secondary transition-colors"
          >
            About
          </a>
        </li>
        <li>
          <a
            href="/services"
            className="hover:text-ambica-secondary transition-colors"
          >
            Services
          </a>
        </li>
        <li>
          <a
            href="/contact"
            className="hover:text-ambica-secondary transition-colors"
          >
            Contact
          </a>
        </li>
      </ul>
    </nav>
  </header>
);
```

### Hero Section Pattern

```jsx
const Hero = () => (
  <section className="bg-ambica-primary text-white py-20">
    <div className="container mx-auto px-4 text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Precision Manufacturing Since 1989
      </h1>
      <p className="text-xl mb-8 text-opacity-90">
        Professional CNC machining, bearing rings, and industrial components
      </p>
      <button className="bg-ambica-secondary hover:bg-opacity-90 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all">
        View Our Capabilities
      </button>
    </div>
  </section>
);
```

### Card Component Pattern

```jsx
const ServiceCard = ({ title, description, image }) => (
  <div className="bg-white border border-ambica-light rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
    <img src={image} alt={title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="text-heading text-xl font-bold mb-3">{title}</h3>
      <p className="text-body mb-4">{description}</p>
      <button className="bg-ambica-secondary hover:bg-opacity-90 text-white px-4 py-2 rounded font-semibold transition-all">
        Learn More
      </button>
    </div>
  </div>
);
```

## 🔧 Technical Requirements

### React/JSX Preferences

- Use **functional components** with hooks
- Implement **responsive design** (mobile-first approach)
- Include **accessibility** attributes (alt tags, ARIA labels)
- Use **semantic HTML** elements
- Apply **smooth transitions** for interactive elements

### Styling Preferences

- **Tailwind CSS** classes only (no custom CSS unless absolutely necessary)
- **Consistent spacing** using Tailwind's spacing scale
- **Responsive breakpoints** (sm, md, lg, xl)
- **Hover effects** for interactive elements
- **Shadow and border** effects for depth

### Performance Considerations

- **Optimize images** for web
- **Lazy loading** for images below the fold
- **Minimal JavaScript** for better loading times
- **Semantic markup** for SEO

## 🎯 Key Business Information to Reference

- **Established**: 1989 (35+ years experience)
- **Certification**: ISO 9001:2000 Certified
- **Specialties**: CNC machining, bearing rings, brake drums, textile gears
- **Location**: GIDC Makarpura, Vadodara, Gujarat, India
- **Key Equipment**: 10+ CNC machines, VMC machines, precision instruments
- **Target Market**: B2B manufacturing, automotive, industrial sectors

## ❌ What NOT to Use

- Generic color schemes (blue-500, gray-600, etc.)
- Bright, flashy colors that don't fit industrial theme
- Comic or playful fonts
- Consumer-focused messaging
- Overly complex animations or effects
- Non-professional imagery or icons

---

**Remember**: Always prioritize the industrial, professional aesthetic while maintaining modern web design standards. Every suggestion should reflect Ambica Industries' reputation for precision, quality, and technical expertise.
