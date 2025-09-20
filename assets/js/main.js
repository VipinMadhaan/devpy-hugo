// Alpine.js main configuration and components
import Alpine from 'alpinejs';

// Dark mode component
Alpine.data('darkMode', () => ({
  dark: localStorage.getItem('darkMode') === 'true' || 
        (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches),
  
  toggle() {
    this.dark = !this.dark;
    localStorage.setItem('darkMode', this.dark);
    this.updateTheme();
  },
  
  updateTheme() {
    if (this.dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },
  
  init() {
    this.updateTheme();
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('darkMode')) {
        this.dark = e.matches;
        this.updateTheme();
      }
    });
  }
}));

// Mobile menu component
Alpine.data('mobileMenu', () => ({
  open: false,
  
  toggle() {
    this.open = !this.open;
    // Prevent body scroll when menu is open
    if (this.open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  },
  
  close() {
    this.open = false;
    document.body.style.overflow = '';
  },
  
  init() {
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.open) {
        this.close();
      }
    });
    
    // Close menu when route changes (for SPAs)
    window.addEventListener('beforeunload', () => {
      this.close();
    });
  }
}));

// Header scroll behavior
Alpine.data('headerScroll', () => ({
  scrolled: false,
  
  handleScroll() {
    this.scrolled = window.scrollY > 10;
  },
  
  init() {
    window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
    this.handleScroll();
  }
}));

// Reading time calculator
Alpine.data('readingTime', () => ({
  time: 0,
  
  calculateReadingTime(content) {
    const wordsPerMinute = 200;
    const textContent = content.replace(/\s+/g, ' ').trim();
    const wordCount = textContent.split(' ').length;
    this.time = Math.ceil(wordCount / wordsPerMinute);
    return this.time;
  }
}));

// Copy to clipboard functionality
Alpine.data('clipboard', () => ({
  copied: false,
  
  async copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      this.copied = true;
      setTimeout(() => {
        this.copied = false;
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  }
}));

// Start Alpine when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  Alpine.start();
});

// Export for potential use in other scripts
window.Alpine = Alpine;