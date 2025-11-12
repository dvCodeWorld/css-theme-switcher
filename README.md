# CSS Theme Switcher

A professional, responsive theme system built with modern CSS custom properties and JavaScript. This project demonstrates dynamic theme switching with multiple color schemes, dark mode support, and a comprehensive component library.

## 🌟 Features

- **5 Built-in Themes**: Default, Blue, Green, Red, and Yellow
- **Color Scheme Control**: Auto (system preference), Light Mode, and Dark Mode
- **Dual Persistence**: Saves both theme and color scheme preferences in localStorage
- **Modern CSS**: Uses OKLCH color space and CSS custom properties
- **Responsive Design**: Mobile-friendly layout with intuitive dual selectors
- **Component Library**: Buttons, cards, alerts, and form elements
- **Smooth Transitions**: Elegant animations between theme and color scheme changes

## 🚀 Demo

The theme switcher includes:
- **Theme Selector**: Dropdown to choose between 5 different themes
- **Color Scheme Selector**: Choose Auto (system), Light Mode, or Dark Mode
- **Button Showcase**: Primary, accent, and warning button styles
- **Card System**: Feature cards with hover effects
- **Alert Components**: Styled notification messages
- **Form Elements**: Themed select dropdowns and inputs

## 🎨 Available Themes

| Theme | Primary Color | Accent Color | Warning Color | Preview |
|-------|---------------|--------------|---------------|----------|
| Default | `#333` | `#666` | `#f57c00` | Neutral gray with orange accents |
| Blue | `#1976d2` | `#ff4081` | `#ff9800` | Professional blue with pink accents |
| Green | `#388e3c` | `#e91e63` | `#ff5722` | Nature green with magenta accents |
| Red | `#d32f2f` | `#00bcd4` | `#ffc107` | Bold red with cyan accents |
| Yellow | `#f57c00` | `#9c27b0` | `#f44336` | Warm orange with purple accents |

## 🌙 Color Scheme Modes

| Mode | Description | Behavior |
|------|-------------|----------|
| **Auto** | System preference | Automatically switches based on OS setting |
| **Light** | Force light mode | Always uses light theme regardless of system |
| **Dark** | Force dark mode | Always uses dark theme regardless of system |

## 🛠️ Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/css-theme-switcher.git
   cd css-theme-switcher
   ```

2. **Open in browser**:
   ```bash
   # Simply open index.html in your browser
   open index.html
   # or
   python -m http.server 8000  # For local development server
   ```

## 📁 Project Structure

```
css-theme-switcher/
├── assets/
│   ├── css/
│   │   ├── styles.css      # Main stylesheet with component styles
│   │   └── themes.css      # Theme definitions and CSS custom properties
│   └── js/
│       └── theme-switcher.js # Theme switching functionality
├── index.html              # Main HTML file
├── README.md               # Project documentation
└── .gitignore              # Git ignore rules
```

## 🔧 Technical Details

### CSS Architecture
- **CSS Custom Properties**: Extensive use of CSS variables for theme management
- **OKLCH Color Space**: Modern color definitions for better color manipulation
- **Component-Based**: Modular CSS with reusable component classes
- **Smart Dark Mode**: Automatic detection with manual override capability
- **Cascade Priority**: Manual color scheme settings override system preferences
- **Performance Optimized**: Minimal repaints with efficient CSS transitions

### JavaScript Features
- **Modular Architecture**: Clean ES6 class-based theme and color scheme switcher
- **Dual Persistence**: Uses localStorage to remember theme and color scheme preferences
- **Dynamic Class Management**: Efficient switching without page reload
- **Event Handling**: Responsive selectors with immediate visual feedback
- **Public API**: Programmatic control via `window.themeSwitcher`
- **System Integration**: Respects system color scheme preferences when set to Auto

### Browser Support
- Modern browsers supporting CSS custom properties
- OKLCH color space (Chrome 111+, Firefox 113+, Safari 15.4+)
- Fallback support for older browsers

## 🎯 Usage

### Basic Usage
```javascript
// Programmatically change theme using the public API
window.themeSwitcher.setTheme('blue');

// Programmatically change color scheme
window.themeSwitcher.setColorScheme('dark'); // 'auto', 'light', or 'dark'

// Get current settings
const currentTheme = window.themeSwitcher.getCurrentTheme();
const currentColorScheme = window.themeSwitcher.getCurrentColorScheme();

// Manual theme switching (alternative method)
document.body.classList.remove('theme-blue', 'theme-green', 'theme-red', 'theme-yellow');
document.body.classList.add('theme-blue');

// Manual color scheme switching (alternative method)
document.documentElement.classList.remove('color-scheme-light', 'color-scheme-dark');
document.documentElement.classList.add('color-scheme-dark');
```

### Adding Custom Themes
Add new theme definitions in `assets/css/themes.css`:
```css
.theme-purple {
  --primary-color: #673ab7;
  --accent-color: #ff5722;
  --warning-color: #ffc107;
}
```

Then update the HTML dropdown:
```html
<select id="theme-select">
  <!-- existing options -->
  <option value="purple">Purple</option>
</select>
```

### Using Components
```html
<!-- Buttons -->
<button class="btn btn-primary">Primary Button</button>
<button class="btn btn-accent">Accent Button</button>
<button class="btn btn-warning">Warning Button</button>

<!-- Cards -->
<div class="card">
  <h3>Card Title</h3>
  <p>Card content</p>
</div>

<!-- Alerts -->
<div class="alert alert-primary">
  <strong>Info:</strong> This is an info message.
</div>
```

## 🚀 Quick Start

1. **Download**: Clone or download the repository
2. **Open**: Open `index.html` in your browser
3. **Customize**: Modify themes in `assets/css/themes.css`
4. **Extend**: Add new components using the existing CSS classes

## 🎮 Live Demo

Try the theme switcher:
1. Use the **Theme** dropdown to switch between color themes
2. Use the **Color Scheme** dropdown to control light/dark mode
3. Notice how settings persist when you reload the page
4. Test different combinations of themes and color schemes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing CSS architecture patterns
- Use OKLCH color space for new color definitions
- Maintain backward compatibility with existing themes
- Test across different browsers and color schemes

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with modern CSS features and best practices
- Inspired by Material Design color principles
- Uses system fonts for optimal performance
- OKLCH color space for future-proof color management
- Responsive design principles for mobile-first development

## 📊 Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|---------|
| CSS Custom Properties | ✅ 49+ | ✅ 31+ | ✅ 9.1+ | ✅ 16+ |
| OKLCH Color Space | ✅ 111+ | ✅ 113+ | ✅ 15.4+ | ✅ 111+ |
| CSS Grid | ✅ 57+ | ✅ 52+ | ✅ 10.1+ | ✅ 16+ |
| localStorage | ✅ 4+ | ✅ 3.5+ | ✅ 4+ | ✅ 8+ |

## 🐛 Troubleshooting

**Colors not changing?**
- Check browser console for JavaScript errors
- Ensure `theme-switcher.js` is loaded correctly
- Verify localStorage is enabled in your browser

**OKLCH colors not working?**
- Update to a modern browser version
- Colors will fallback gracefully in older browsers

**Dark mode not respecting system preference?**
- Ensure color scheme is set to "Auto"
- Check if manual override is applied

---

**Made with ❤️ for the web development community**
