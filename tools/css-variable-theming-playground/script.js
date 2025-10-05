document.addEventListener('DOMContentLoaded', function() {
    // Get all control elements
    const controls = {
        primaryColor: document.getElementById('primary-color'),
        secondaryColor: document.getElementById('secondary-color'),
        accentColor: document.getElementById('accent-color'),
        backgroundColor: document.getElementById('background-color'),
        surfaceColor: document.getElementById('surface-color'),
        textColor: document.getElementById('text-color'),
        textSecondaryColor: document.getElementById('text-secondary-color'),
        borderRadius: document.getElementById('border-radius'),
        spacing: document.getElementById('spacing')
    };

    // Get themed content element
    const themedContent = document.getElementById('themed-content');
    const cssCodeElement = document.getElementById('css-code');
    const copyButton = document.getElementById('copy-css');

    // Range value displays
    const borderRadiusValue = document.getElementById('border-radius-value');
    const spacingValue = document.getElementById('spacing-value');

    // Preset theme definitions
    const presetThemes = {
        default: {
            primary: '#3498db',
            secondary: '#2ecc71',
            accent: '#e74c3c',
            background: '#ffffff',
            surface: '#f8f9fa',
            text: '#2c3e50',
            textSecondary: '#7f8c8d',
            borderRadius: 8,
            spacing: 16
        },
        dark: {
            primary: '#bb86fc',
            secondary: '#03dac6',
            accent: '#cf6679',
            background: '#121212',
            surface: '#1e1e1e',
            text: '#ffffff',
            textSecondary: '#b3b3b3',
            borderRadius: 12,
            spacing: 20
        },
        ocean: {
            primary: '#0077be',
            secondary: '#00a8cc',
            accent: '#0066cc',
            background: '#f0f8ff',
            surface: '#e6f3ff',
            text: '#003d5b',
            textSecondary: '#5a8ab0',
            borderRadius: 16,
            spacing: 18
        },
        forest: {
            primary: '#2d5016',
            secondary: '#4a7c59',
            accent: '#8fbc8f',
            background: '#f5f5dc',
            surface: '#e6ffe6',
            text: '#1a3d0f',
            textSecondary: '#556b2f',
            borderRadius: 6,
            spacing: 14
        },
        sunset: {
            primary: '#ff6b35',
            secondary: '#f7931e',
            accent: '#ffc72c',
            background: '#fff5f0',
            surface: '#ffe6d9',
            text: '#8b4513',
            textSecondary: '#cd853f',
            borderRadius: 20,
            spacing: 22
        },
        purple: {
            primary: '#6a5acd',
            secondary: '#9370db',
            accent: '#da70d6',
            background: '#f8f4ff',
            surface: '#ede7f6',
            text: '#4b0082',
            textSecondary: '#8a2be2',
            borderRadius: 10,
            spacing: 16
        }
    };

    // Update theme function
    function updateTheme() {
        const theme = {
            primary: controls.primaryColor.value,
            secondary: controls.secondaryColor.value,
            accent: controls.accentColor.value,
            background: controls.backgroundColor.value,
            surface: controls.surfaceColor.value,
            text: controls.textColor.value,
            textSecondary: controls.textSecondaryColor.value,
            borderRadius: controls.borderRadius.value,
            spacing: controls.spacing.value
        };

        // Update CSS variables
        themedContent.style.setProperty('--theme-primary', theme.primary);
        themedContent.style.setProperty('--theme-secondary', theme.secondary);
        themedContent.style.setProperty('--theme-accent', theme.accent);
        themedContent.style.setProperty('--theme-background', theme.background);
        themedContent.style.setProperty('--theme-surface', theme.surface);
        themedContent.style.setProperty('--theme-text', theme.text);
        themedContent.style.setProperty('--theme-text-secondary', theme.textSecondary);
        themedContent.style.setProperty('--theme-border-radius', theme.borderRadius + 'px');
        themedContent.style.setProperty('--theme-spacing', theme.spacing + 'px');
        
        // Calculate shadow based on current theme
        const shadowOpacity = isLightColor(theme.background) ? '0.1' : '0.3';
        themedContent.style.setProperty('--theme-shadow', `0 2px 10px rgba(0,0,0,${shadowOpacity})`);

        // Update range value displays
        borderRadiusValue.textContent = theme.borderRadius + 'px';
        spacingValue.textContent = theme.spacing + 'px';

        // Generate CSS code
        generateCSSCode(theme);

        // Add smooth transition effect
        themedContent.style.transition = 'all 0.3s ease';
    }

    // Generate CSS code display
    function generateCSSCode(theme) {
        const cssCode = `/* CSS Custom Properties - Theme Variables */
:root {
  /* Colors */
  --theme-primary: ${theme.primary};
  --theme-secondary: ${theme.secondary};
  --theme-accent: ${theme.accent};
  --theme-background: ${theme.background};
  --theme-surface: ${theme.surface};
  --theme-text: ${theme.text};
  --theme-text-secondary: ${theme.textSecondary};
  
  /* Spacing & Layout */
  --theme-border-radius: ${theme.borderRadius}px;
  --theme-spacing: ${theme.spacing}px;
  --theme-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

/* Usage Examples */
.button {
  background: var(--theme-primary);
  color: var(--theme-background);
  padding: var(--theme-spacing);
  border-radius: var(--theme-border-radius);
  box-shadow: var(--theme-shadow);
}

.card {
  background: var(--theme-surface);
  border: 2px solid var(--theme-primary);
  border-radius: var(--theme-border-radius);
  padding: var(--theme-spacing);
}

.text-primary { color: var(--theme-text); }
.text-secondary { color: var(--theme-text-secondary); }`;

        // Add syntax highlighting
        const highlightedCode = cssCode
            .replace(/(\/\*.*?\*\/)/g, '<span class="css-comment">$1</span>')
            .replace(/(--[\w-]+):/g, '<span class="css-property">$1</span>:')
            .replace(/:\s*([^;]+);/g, ': <span class="css-value">$1</span>;');

        cssCodeElement.innerHTML = highlightedCode;
    }

    // Check if color is light (for shadow calculation)
    function isLightColor(color) {
        const hex = color.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        const brightness = ((r * 299) + (g * 587) + (b * 114)) / 1000;
        return brightness > 128;
    }

    // Apply preset theme
    function applyPresetTheme(themeName) {
        const theme = presetThemes[themeName];
        if (!theme) return;

        // Update control values
        controls.primaryColor.value = theme.primary;
        controls.secondaryColor.value = theme.secondary;
        controls.accentColor.value = theme.accent;
        controls.backgroundColor.value = theme.background;
        controls.surfaceColor.value = theme.surface;
        controls.textColor.value = theme.text;
        controls.textSecondaryColor.value = theme.textSecondary;
        controls.borderRadius.value = theme.borderRadius;
        controls.spacing.value = theme.spacing;

        // Update theme
        updateTheme();

        // Add visual feedback
        showToast(`Applied ${themeName.charAt(0).toUpperCase() + themeName.slice(1)} theme!`);
    }

    // Show toast notification
    function showToast(message) {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        // Create new toast
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--primary-color);
            color: white;
            padding: 1rem 2rem;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            animation: toastIn 0.3s ease;
        `;

        document.body.appendChild(toast);

        // Add animation keyframes
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                @keyframes toastIn {
                    from { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                    to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                }
                @keyframes toastOut {
                    from { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    to { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                }
            `;
            document.head.appendChild(style);
        }

        // Remove toast after 2 seconds
        setTimeout(() => {
            toast.style.animation = 'toastOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    // Copy CSS to clipboard
    async function copyCSSToClipboard() {
        try {
            await navigator.clipboard.writeText(cssCodeElement.textContent);
            
            // Update button text temporarily
            const originalHTML = copyButton.innerHTML;
            copyButton.innerHTML = '<i class="fas fa-check"></i> Copied!';
            copyButton.style.background = 'var(--success-color)';
            
            setTimeout(() => {
                copyButton.innerHTML = originalHTML;
                copyButton.style.background = 'var(--primary-color)';
            }, 2000);
            
            showToast('CSS copied to clipboard!');
        } catch (err) {
            console.error('Failed to copy CSS:', err);
            showToast('Failed to copy CSS. Please try again.');
        }
    }

    // Add event listeners
    Object.values(controls).forEach(control => {
        control.addEventListener('input', updateTheme);
        control.addEventListener('change', updateTheme);
    });

    // Preset theme buttons
    document.querySelectorAll('.preset-theme').forEach(button => {
        button.addEventListener('click', () => {
            const theme = button.dataset.theme;
            applyPresetTheme(theme);
            
            // Add visual feedback to button
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
        });
    });

    // Copy button
    copyButton.addEventListener('click', copyCSSToClipboard);

    // Demo button interactions
    document.querySelectorAll('.demo-button').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);
            
            // Add ripple animation if not exists
            if (!document.querySelector('#ripple-styles')) {
                const style = document.createElement('style');
                style.id = 'ripple-styles';
                style.textContent = `
                    @keyframes ripple {
                        to { transform: scale(4); opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
            
            setTimeout(() => ripple.remove(), 600);
            showToast('Button clicked! This is just a demo.');
        });
    });

    // Navigation item interactions
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all items
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            showToast(`Navigated to ${item.textContent}!`);
        });
    });

    // Auto-focus on first color input
    controls.primaryColor.focus();

    // Initialize with default theme
    updateTheme();

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'c':
                    if (e.target.closest('.css-output')) {
                        e.preventDefault();
                        copyCSSToClipboard();
                    }
                    break;
                case '1':
                    e.preventDefault();
                    applyPresetTheme('default');
                    break;
                case '2':
                    e.preventDefault();
                    applyPresetTheme('dark');
                    break;
                case '3':
                    e.preventDefault();
                    applyPresetTheme('ocean');
                    break;
                case '4':
                    e.preventDefault();
                    applyPresetTheme('forest');
                    break;
                case '5':
                    e.preventDefault();
                    applyPresetTheme('sunset');
                    break;
                case '6':
                    e.preventDefault();
                    applyPresetTheme('purple');
                    break;
            }
        }
    });

    // Performance optimization: debounce rapid changes
    let updateTimeout;
    function debouncedUpdate() {
        clearTimeout(updateTimeout);
        updateTimeout = setTimeout(updateTheme, 16); // ~60fps
    }

    // Replace immediate update with debounced version for better performance
    Object.values(controls).forEach(control => {
        if (control.type === 'range') {
            control.removeEventListener('input', updateTheme);
            control.addEventListener('input', debouncedUpdate);
        }
    });

    // Add helpful tooltips on hover
    const tooltips = {
        'primary-color': 'Primary brand color - used for main buttons and highlights',
        'secondary-color': 'Secondary color - used for secondary actions',
        'accent-color': 'Accent color - used for hover states and emphasis',
        'background-color': 'Main background color of the page',
        'surface-color': 'Color for cards and elevated surfaces',
        'text-color': 'Primary text color',
        'text-secondary-color': 'Secondary text color for less important content',
        'border-radius': 'Roundness of corners for all elements',
        'spacing': 'Base spacing unit used throughout the design'
    };

    Object.keys(tooltips).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.title = tooltips[id];
        }
    });

    console.log('🎨 CSS Variable Theming Playground loaded successfully!');
    console.log('Keyboard shortcuts:');
    console.log('  Ctrl/Cmd + 1-6: Apply preset themes');
    console.log('  Ctrl/Cmd + C: Copy CSS (when in CSS output area)');
});