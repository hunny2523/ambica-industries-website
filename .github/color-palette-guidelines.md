# Ambica Industries Website - Color Palette Guidelines

## Primary Color Palette

### Industrial Blue Theme
- **Primary Blue**: `#1e40af` (blue-800)
- **Secondary Blue**: `#3b82f6` (blue-500)
- **Light Blue**: `#dbeafe` (blue-100)
- **Dark Blue**: `#1e3a8a` (blue-900)

### Accent Colors
- **Orange Accent**: `#ea580c` (orange-600)
- **Light Orange**: `#fed7aa` (orange-200)
- **Success Green**: `#16a34a` (green-600)
- **Warning Yellow**: `#eab308` (yellow-500)

### Neutral Colors
- **Dark Gray**: `#374151` (gray-700)
- **Medium Gray**: `#6b7280` (gray-500)
- **Light Gray**: `#f3f4f6` (gray-100)
- **White**: `#ffffff`
- **Black**: `#000000`

## Usage Guidelines

### Backgrounds
- **Primary Background**: `bg-white` or `bg-gray-50`
- **Section Backgrounds**: `bg-blue-50` or `bg-gray-100`
- **Hero Sections**: `bg-gradient-to-r from-blue-800 to-blue-900`
- **Cards**: `bg-white` with `shadow-lg`

### Text Colors
- **Primary Text**: `text-gray-800` or `text-gray-900`
- **Secondary Text**: `text-gray-600`
- **Headings**: `text-blue-800` or `text-gray-900`
- **Links**: `text-blue-600 hover:text-blue-800`
- **White Text**: `text-white` (on dark backgrounds)

### Buttons
- **Primary Button**: `bg-blue-600 hover:bg-blue-700 text-white`
- **Secondary Button**: `bg-orange-600 hover:bg-orange-700 text-white`
- **Outline Button**: `border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white`

### Borders and Dividers
- **Default Border**: `border-gray-200`
- **Accent Border**: `border-blue-200`
- **Focus Border**: `border-blue-500`

### Status Colors
- **Success**: `bg-green-100 text-green-800 border-green-200`
- **Warning**: `bg-yellow-100 text-yellow-800 border-yellow-200`
- **Error**: `bg-red-100 text-red-800 border-red-200`
- **Info**: `bg-blue-100 text-blue-800 border-blue-200`

## Tailwind CSS Custom Configuration

Add these custom colors to your `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'ambica-blue': {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        'ambica-orange': {
          200: '#fed7aa',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        }
      }
    }
  }
}