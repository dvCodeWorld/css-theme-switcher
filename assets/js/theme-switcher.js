/**
 * Theme Switcher Module
 * Handles dynamic theme switching and color scheme switching with localStorage persistence
 */
class ThemeSwitcher {
  constructor() {
    this.themeSelect = document.getElementById("theme-select");
    this.colorSchemeSelect = document.getElementById("color-scheme-select");
    this.body = document.body;
    this.html = document.documentElement;
    this.THEME_STORAGE_KEY = "selectedTheme";
    this.COLOR_SCHEME_STORAGE_KEY = "selectedColorScheme";
    
    this.init();
  }

  /**
   * Initialize the theme switcher
   */
  init() {
    this.loadSavedTheme();
    this.loadSavedColorScheme();
    this.attachEventListeners();
  }

  /**
   * Remove all theme classes efficiently
   */
  removeAllThemes() {
    this.body.className = this.body.className.replace(/\btheme-\w+/g, "");
  }

  /**
   * Remove all color scheme classes efficiently
   */
  removeAllColorSchemes() {
    this.html.className = this.html.className.replace(/\bcolor-scheme-\w+/g, "");
  }

  /**
   * Apply a theme to the body element
   * @param {string} theme - Theme name (default, blue, green, red, yellow)
   */
  applyTheme(theme) {
    this.removeAllThemes();
    if (theme && theme !== "default") {
      this.body.classList.add(`theme-${theme}`);
    }
  }

  /**
   * Apply a color scheme to the html element
   * @param {string} colorScheme - Color scheme (auto, light, dark)
   */
  applyColorScheme(colorScheme) {
    this.removeAllColorSchemes();
    if (colorScheme && colorScheme !== "auto") {
      this.html.classList.add(`color-scheme-${colorScheme}`);
    }
  }

  /**
   * Load and apply saved theme from localStorage
   */
  loadSavedTheme() {
    const savedTheme = localStorage.getItem(this.THEME_STORAGE_KEY);
    if (savedTheme) {
      this.applyTheme(savedTheme);
      if (this.themeSelect) {
        this.themeSelect.value = savedTheme;
      }
    }
  }

  /**
   * Load and apply saved color scheme from localStorage
   */
  loadSavedColorScheme() {
    const savedColorScheme = localStorage.getItem(this.COLOR_SCHEME_STORAGE_KEY);
    if (savedColorScheme) {
      this.applyColorScheme(savedColorScheme);
      if (this.colorSchemeSelect) {
        this.colorSchemeSelect.value = savedColorScheme;
      }
    }
  }

  /**
   * Save theme preference to localStorage
   * @param {string} theme - Theme name to save
   */
  saveTheme(theme) {
    localStorage.setItem(this.THEME_STORAGE_KEY, theme);
  }

  /**
   * Save color scheme preference to localStorage
   * @param {string} colorScheme - Color scheme to save
   */
  saveColorScheme(colorScheme) {
    localStorage.setItem(this.COLOR_SCHEME_STORAGE_KEY, colorScheme);
  }

  /**
   * Handle theme change event
   * @param {Event} event - Change event from select element
   */
  handleThemeChange(event) {
    const selectedTheme = event.target.value;
    this.applyTheme(selectedTheme);
    this.saveTheme(selectedTheme);
  }

  /**
   * Handle color scheme change event
   * @param {Event} event - Change event from select element
   */
  handleColorSchemeChange(event) {
    const selectedColorScheme = event.target.value;
    this.applyColorScheme(selectedColorScheme);
    this.saveColorScheme(selectedColorScheme);
  }

  /**
   * Attach event listeners
   */
  attachEventListeners() {
    if (this.themeSelect) {
      this.themeSelect.addEventListener("change", (e) => this.handleThemeChange(e));
    }
    if (this.colorSchemeSelect) {
      this.colorSchemeSelect.addEventListener("change", (e) => this.handleColorSchemeChange(e));
    }
  }

  /**
   * Programmatically set theme
   * @param {string} theme - Theme name to apply
   */
  setTheme(theme) {
    this.applyTheme(theme);
    this.saveTheme(theme);
    if (this.themeSelect) {
      this.themeSelect.value = theme;
    }
  }

  /**
   * Programmatically set color scheme
   * @param {string} colorScheme - Color scheme to apply (auto, light, dark)
   */
  setColorScheme(colorScheme) {
    this.applyColorScheme(colorScheme);
    this.saveColorScheme(colorScheme);
    if (this.colorSchemeSelect) {
      this.colorSchemeSelect.value = colorScheme;
    }
  }

  /**
   * Get current active theme
   * @returns {string} Current theme name
   */
  getCurrentTheme() {
    return localStorage.getItem(this.THEME_STORAGE_KEY) || "default";
  }

  /**
   * Get current active color scheme
   * @returns {string} Current color scheme
   */
  getCurrentColorScheme() {
    return localStorage.getItem(this.COLOR_SCHEME_STORAGE_KEY) || "auto";
  }
}

// Initialize theme switcher when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.themeSwitcher = new ThemeSwitcher();
});
