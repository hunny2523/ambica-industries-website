# Ambica Industries - Color Palette & Tailwind Usage Instructions

## 🎨 Industrial Color Palette

### 1. Primary Colors

**Industrial Blue** - `#1F3A93`

- Usage: Headers, navigation, primary buttons, brand identity
- Tailwind classes: `bg-industrial-blue`, `text-industrial-blue`, `border-industrial-blue`
- Alternative: `bg-ambica-primary`, `text-ambica-primary`

**Steel Gray** - `#4A4A4A`

- Usage: Body text, secondary headings, neutral elements
- Tailwind classes: `bg-steel-gray`, `text-steel-gray`, `border-steel-gray`
- Alternative: `bg-ambica-neutral`, `text-ambica-neutral`

### 2. Secondary Colors

**Machine Silver** - `#B0BEC5`

- Usage: Borders, dividers, subtle backgrounds, disabled states
- Tailwind classes: `bg-machine-silver`, `text-machine-silver`, `border-machine-silver`
- Alternative: `bg-ambica-light`, `text-ambica-light`

**Energy Orange** - `#F39C12`

- Usage: Call-to-action buttons, highlights, links, important notices
- Tailwind classes: `bg-energy-orange`, `text-energy-orange`, `border-energy-orange`
- Alternative: `bg-ambica-secondary`, `text-ambica-secondary`

### 3. Background & Neutrals

**Off-White / Light Gray** - `#F5F7FA`

- Usage: Main background, card backgrounds, clean sections
- Tailwind classes: `bg-off-white`, `text-off-white`
- Alternative: `bg-ambica-background`, `bg-body`

**Dark Charcoal** - `#212121`

- Usage: Footer backgrounds, headings, high contrast text
- Tailwind classes: `bg-dark-charcoal`, `text-dark-charcoal`
- Alternative: `bg-ambica-dark`, `text-heading`, `bg-footer`

### 4. Optional Accent

**Industrial Green** - `#2ECC71`

- Usage: Success states, sustainability highlights, eco-friendly focus
- Tailwind classes: `bg-industrial-green`, `text-industrial-green`, `border-industrial-green`
- Alternative: `bg-ambica-accent`, `text-ambica-accent`

---

## 🚀 Tailwind CSS Usage Examples

### Headers & Navigation

```html
<!-- Header with Industrial Blue background -->
<header class="bg-header text-white">
  <header class="bg-ambica-primary text-white">
    <header class="bg-industrial-blue text-white">
      <!-- Navigation links -->
      <nav class="text-white hover:text-energy-orange">
        <nav class="text-white hover:text-ambica-secondary"></nav>
      </nav>
    </header>
  </header>
</header>
```

### Body & Content

```html
<!-- Main content area -->
<main class="bg-body text-body">
  <main class="bg-ambica-background text-ambica-neutral">
    <main class="bg-off-white text-steel-gray">
      <!-- Headings -->
      <h1 class="text-heading text-3xl font-bold">
        <h1 class="text-ambica-dark text-3xl font-bold">
          <h1 class="text-dark-charcoal text-3xl font-bold"></h1>
        </h1>
      </h1>
    </main>
  </main>
</main>
```

### Buttons

```html
<!-- Primary button -->
<button
  class="bg-ambica-primary hover:bg-opacity-90 text-white px-6 py-3 rounded"
>
  <button
    class="bg-industrial-blue hover:bg-opacity-90 text-white px-6 py-3 rounded"
  >
    <!-- Secondary/CTA button -->
    <button
      class="bg-ambica-secondary hover:bg-opacity-90 text-white px-6 py-3 rounded"
    >
      <button
        class="bg-energy-orange hover:bg-opacity-90 text-white px-6 py-3 rounded"
      >
        <!-- Outline button -->
        <button
          class="border-2 border-ambica-primary text-ambica-primary hover:bg-ambica-primary hover:text-white px-6 py-3 rounded"
        ></button>
      </button>
    </button>
  </button>
</button>
```

### Cards & Sections

```html
<!-- Card with subtle background -->
<div class="bg-white border border-ambica-light rounded-lg shadow-lg p-6">
  <div class="bg-white border border-machine-silver rounded-lg shadow-lg p-6">
    <!-- Section with light background -->
    <section class="bg-ambica-background py-16">
      <section class="bg-off-white py-16"></section>
    </section>
  </div>
</div>
```

### Footer

```html
<!-- Footer with dark background -->
<footer class="bg-footer text-white">
  <footer class="bg-ambica-dark text-white">
    <footer class="bg-dark-charcoal text-white"></footer>
  </footer>
</footer>
```

### Status & Alerts

```html
<!-- Success message -->
<div
  class="bg-ambica-accent bg-opacity-10 border border-ambica-accent text-ambica-accent p-4 rounded"
>
  <div
    class="bg-industrial-green bg-opacity-10 border border-industrial-green text-industrial-green p-4 rounded"
  >
    <!-- Warning/Important -->
    <div
      class="bg-ambica-secondary bg-opacity-10 border border-ambica-secondary text-ambica-secondary p-4 rounded"
    >
      <div
        class="bg-energy-orange bg-opacity-10 border border-energy-orange text-energy-orange p-4 rounded"
      ></div>
    </div>
  </div>
</div>
```

---

## 📋 Design Guidelines

### Color Combinations

- **Header & Footer**: Industrial Blue (`#1F3A93`) + Dark Charcoal (`#212121`)
- **Body Background**: Off-White (`#F5F7FA`)
- **Text**: Steel Gray (`#4A4A4A`) for body, Dark Charcoal (`#212121`) for headings
- **Buttons/Links/Highlights**: Energy Orange (`#F39C12`)
- **Hover States/Secondary Highlights**: Industrial Green (`#2ECC71`)

### Accessibility Notes

- Ensure sufficient contrast ratios for text readability
- Use Industrial Green sparingly as an accent color
- Dark Charcoal on Off-White provides excellent readability
- Energy Orange should be used for interactive elements and calls-to-action

### Brand Consistency

- Primary brand color is Industrial Blue (`#1F3A93`)
- Secondary brand color is Energy Orange (`#F39C12`)
- Always maintain the industrial, professional aesthetic
- Use Machine Silver for subtle UI elements and borders

---

## 🔧 Development Tips

1. **Use the `ambica-*` color classes** for brand consistency
2. **Combine colors thoughtfully** - avoid too many colors in one component
3. **Test color combinations** for accessibility compliance
4. **Use hover states** with `hover:` prefix for interactive elements
5. **Consider dark mode** - Industrial Blue and Dark Charcoal work well as dark backgrounds

---

## 📱 Responsive Considerations

- Colors should work across all device sizes
- Ensure touch targets (buttons) have sufficient contrast
- Consider color blindness accessibility when using red/green combinations
- Test color combinations in different lighting conditions
