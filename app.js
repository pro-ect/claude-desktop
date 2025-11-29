/**
 * Atelier Prompt — Artistic Image Prompt Generator
 * Research-based prompt engineering from late 2025 techniques
 */

class AtelierPrompt {
    constructor() {
        this.selections = {
            subject: '',
            aesthetic: null,
            process: null,
            lens: null,
            film: null,
            lighting: null,
            dimensional: null,
            composition: null,
            texture: null,
            atmosphere: null,
            palette: null,
            era: null
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.updatePrompt();
    }

    bindEvents() {
        // Subject input
        const subjectInput = document.getElementById('subject');
        subjectInput.addEventListener('input', (e) => {
            this.selections.subject = e.target.value.trim();
            this.updatePrompt();
        });

        // Option buttons
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', () => this.handleOptionClick(btn));
        });

        // Control buttons
        document.getElementById('randomize').addEventListener('click', () => this.randomize());
        document.getElementById('clearAll').addEventListener('click', () => this.clearAll());
        document.getElementById('copyPrompt').addEventListener('click', () => this.copyPrompt());
        document.getElementById('regenerate').addEventListener('click', () => this.shuffleOrder());
    }

    handleOptionClick(btn) {
        const category = btn.dataset.category;
        const value = btn.dataset.value;

        // Toggle selection
        const wasSelected = btn.classList.contains('selected');

        // Remove selection from same category
        document.querySelectorAll(`.option-btn[data-category="${category}"]`).forEach(b => {
            b.classList.remove('selected');
        });

        // Toggle current button
        if (!wasSelected) {
            btn.classList.add('selected');
            this.selections[category] = value;
        } else {
            this.selections[category] = null;
        }

        this.updatePrompt();
    }

    updatePrompt() {
        const promptOutput = document.getElementById('promptOutput');
        const prompt = this.buildPrompt();
        promptOutput.textContent = prompt;
    }

    buildPrompt() {
        const parts = [];
        const { subject, aesthetic, process, lens, film, lighting, dimensional, composition, texture, atmosphere, palette, era } = this.selections;

        // Start with subject if present
        if (subject) {
            parts.push(subject);
        }

        // Build a flowing, artistic prompt
        // Order matters for AI interpretation - research shows front-loading important elements

        // Aesthetic movement (foundational style)
        if (aesthetic) {
            parts.push(aesthetic);
        }

        // Era/period (temporal context)
        if (era) {
            parts.push(era);
        }

        // Dimensional/rendering style
        if (dimensional) {
            parts.push(dimensional);
        }

        // Processing technique
        if (process) {
            parts.push(process);
        }

        // Film/emulsion
        if (film) {
            parts.push(film);
        }

        // Lens character
        if (lens) {
            parts.push(lens);
        }

        // Composition
        if (composition) {
            parts.push(composition);
        }

        // Lighting
        if (lighting) {
            parts.push(lighting);
        }

        // Texture/surface
        if (texture) {
            parts.push(texture);
        }

        // Color palette
        if (palette) {
            parts.push(palette);
        }

        // Atmosphere (emotional resonance - often best at end)
        if (atmosphere) {
            parts.push(atmosphere);
        }

        if (parts.length === 0) {
            return '';
        }

        // Join with commas and add terminal quality keywords
        return parts.join(', ') + ', masterful execution, museum quality';
    }

    randomize() {
        // Clear current selections
        document.querySelectorAll('.option-btn.selected').forEach(btn => {
            btn.classList.remove('selected');
        });

        // Reset selections object
        Object.keys(this.selections).forEach(key => {
            if (key !== 'subject') {
                this.selections[key] = null;
            }
        });

        // Get all category grids
        const categories = [
            'aesthetic', 'process', 'lens', 'film',
            'lighting', 'dimensional', 'composition',
            'texture', 'atmosphere', 'palette', 'era'
        ];

        // Randomly select 4-6 categories to fill
        const numCategories = Math.floor(Math.random() * 3) + 4;
        const shuffledCategories = this.shuffle([...categories]).slice(0, numCategories);

        shuffledCategories.forEach(category => {
            const buttons = document.querySelectorAll(`.option-btn[data-category="${category}"]`);
            if (buttons.length > 0) {
                const randomBtn = buttons[Math.floor(Math.random() * buttons.length)];
                randomBtn.classList.add('selected');
                this.selections[category] = randomBtn.dataset.value;
            }
        });

        this.updatePrompt();

        // Visual feedback
        const randomBtn = document.getElementById('randomize');
        randomBtn.textContent = '✦ Inspired';
        setTimeout(() => {
            randomBtn.textContent = 'Serendipity';
        }, 1000);
    }

    clearAll() {
        // Clear subject
        document.getElementById('subject').value = '';
        this.selections.subject = '';

        // Clear all selections
        document.querySelectorAll('.option-btn.selected').forEach(btn => {
            btn.classList.remove('selected');
        });

        // Reset selections object
        Object.keys(this.selections).forEach(key => {
            this.selections[key] = key === 'subject' ? '' : null;
        });

        this.updatePrompt();
    }

    async copyPrompt() {
        const promptOutput = document.getElementById('promptOutput');
        const prompt = promptOutput.textContent;

        if (!prompt) {
            return;
        }

        try {
            await navigator.clipboard.writeText(prompt);

            // Visual feedback
            const copyBtn = document.getElementById('copyPrompt');
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✓ Copied';
            copyBtn.classList.add('copied');

            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.classList.remove('copied');
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = prompt;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
        }
    }

    shuffleOrder() {
        // Get current non-null selections
        const activeSelections = {};
        Object.entries(this.selections).forEach(([key, value]) => {
            if (value && key !== 'subject') {
                activeSelections[key] = value;
            }
        });

        // Rebuild prompt with shuffled order
        const keys = Object.keys(activeSelections);
        if (keys.length === 0) return;

        const shuffledKeys = this.shuffle(keys);

        // Temporarily reorder for display
        const parts = [];
        if (this.selections.subject) {
            parts.push(this.selections.subject);
        }

        shuffledKeys.forEach(key => {
            parts.push(activeSelections[key]);
        });

        const promptOutput = document.getElementById('promptOutput');
        promptOutput.textContent = parts.join(', ') + ', masterful execution, museum quality';
    }

    shuffle(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Prompt Templates for inspiration
const promptTemplates = {
    portraiture: [
        'a weathered fisherman mending nets at dawn',
        'an elderly botanist examining pressed flowers',
        'a dancer frozen mid-pirouette in abandoned theater',
        'a glassblower illuminated by molten orange light',
        'a cellist playing in an empty concert hall'
    ],
    landscape: [
        'ancient olive grove under stormy Mediterranean sky',
        'fog rolling through a redwood cathedral',
        'salt flats reflecting infinite clouds',
        'volcanic black sand beach with crashing waves',
        'terraced rice paddies at golden hour'
    ],
    stillLife: [
        'vanitas arrangement with hourglasses and wilting tulips',
        'chemist\'s laboratory with glass vessels and precipitates',
        'abandoned breakfast table with morning light',
        'antique scientific instruments on velvet',
        'decomposing fruit on marble surface'
    ],
    conceptual: [
        'memory palace with floating furniture',
        'the weight of unspoken words made visible',
        'time crystallizing into geometric forms',
        'consciousness emerging from digital noise',
        'the space between heartbeats'
    ],
    architectural: [
        'brutalist stairwell descending into light',
        'gothic cathedral interior at noon',
        'modernist pavilion reflecting in still water',
        'abandoned factory with nature reclaiming',
        'spiral library reaching toward skylights'
    ]
};

// Add template selector functionality
function addTemplateSelector() {
    const subjectPanel = document.querySelector('.subject-panel');

    const templateContainer = document.createElement('div');
    templateContainer.className = 'template-selector';
    templateContainer.innerHTML = `
        <select id="templateCategory" class="template-select">
            <option value="">— Inspiration —</option>
            <option value="portraiture">Portraiture</option>
            <option value="landscape">Landscape</option>
            <option value="stillLife">Still Life</option>
            <option value="conceptual">Conceptual</option>
            <option value="architectural">Architectural</option>
        </select>
    `;

    subjectPanel.appendChild(templateContainer);

    // Add styles for template selector
    const style = document.createElement('style');
    style.textContent = `
        .template-selector {
            margin-top: var(--space-md);
        }
        .template-select {
            width: 100%;
            padding: var(--space-sm) var(--space-md);
            font-family: var(--font-mono);
            font-size: 0.75rem;
            color: var(--text-secondary);
            background: var(--bg-elevated);
            border: 1px solid var(--border-subtle);
            border-radius: 2px;
            cursor: pointer;
        }
        .template-select:hover {
            border-color: var(--accent-warm);
        }
        .template-select:focus {
            outline: none;
            border-color: var(--accent-warm);
        }
    `;
    document.head.appendChild(style);

    // Handle template selection
    document.getElementById('templateCategory').addEventListener('change', (e) => {
        const category = e.target.value;
        if (category && promptTemplates[category]) {
            const templates = promptTemplates[category];
            const randomTemplate = templates[Math.floor(Math.random() * templates.length)];

            const subjectInput = document.getElementById('subject');
            subjectInput.value = randomTemplate;
            subjectInput.dispatchEvent(new Event('input'));
        }
        e.target.value = ''; // Reset selector
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.atelierPrompt = new AtelierPrompt();
    addTemplateSelector();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to copy
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        document.getElementById('copyPrompt').click();
    }
    // Ctrl/Cmd + R for random (prevent page refresh)
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        document.getElementById('randomize').click();
    }
});
