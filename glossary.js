// Glossary search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('glossary-search');
    const termCards = document.querySelectorAll('.term-card');
    const glossarySections = document.querySelectorAll('.glossary-section');

    // Add smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Search functionality
    function performSearch(searchTerm) {
        const searchLower = searchTerm.toLowerCase().trim();
        let hasResults = false;

        termCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const content = card.querySelector('p').textContent.toLowerCase();
            const matches = title.includes(searchLower) || content.includes(searchLower);

            if (searchLower === '' || matches) {
                card.style.display = 'block';
                card.classList.add('highlight');
                hasResults = true;
            } else {
                card.style.display = 'none';
                card.classList.remove('highlight');
            }
        });

        // Show/hide sections based on whether they contain visible cards
        glossarySections.forEach(section => {
            const visibleCards = section.querySelectorAll('.term-card[style*="block"], .term-card:not([style*="none"])');
            const hasVisibleCards = Array.from(visibleCards).some(card => card.style.display !== 'none');

            if (hasVisibleCards || searchLower === '') {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });

        // Show "no results" message if no matches found
        let noResultsMsg = document.getElementById('no-results');
        if (!hasResults && searchLower !== '') {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'no-results';
                noResultsMsg.innerHTML = `
                    <div class="no-results-message">
                        <i class="fas fa-search"></i>
                        <h3>No terms found</h3>
                        <p>Try different keywords or check the spelling. You can also browse all terms below.</p>
                    </div>
                `;
                const container = document.querySelector('.container');
                container.insertBefore(noResultsMsg, document.querySelector('.glossary-grid'));
            }
            noResultsMsg.style.display = 'block';
        } else if (noResultsMsg) {
            noResultsMsg.style.display = 'none';
        }
    }

    // Debounce search input
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(this.value);
        }, 300);
    });

    // Clear search on escape key
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            this.value = '';
            performSearch('');
        }
    });

    // Alphabet navigation
    function createAlphabetNav() {
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        const navContainer = document.createElement('div');
        navContainer.className = 'alphabet-nav';
        navContainer.innerHTML = `
            <div class="alphabet-buttons">
                ${alphabet.map(letter => `<button class="alphabet-btn" data-letter="${letter}">${letter}</button>`).join('')}
            </div>
        `;

        const glossaryIntro = document.querySelector('.glossary-intro');
        glossaryIntro.appendChild(navContainer);

        // Add click handlers for alphabet buttons
        navContainer.querySelectorAll('.alphabet-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const letter = this.dataset.letter;
                const matchingCards = Array.from(termCards).filter(card => {
                    const title = card.querySelector('h3').textContent;
                    return title.toUpperCase().startsWith(letter);
                });

                if (matchingCards.length > 0) {
                    matchingCards[0].scrollIntoView({
                        behavior: 'smooth',
                        block: 'center'
                    });

                    // Highlight matching cards temporarily
                    matchingCards.forEach(card => {
                        card.classList.add('highlight');
                        setTimeout(() => card.classList.remove('highlight'), 2000);
                    });
                }
            });
        });
    }

    createAlphabetNav();

    // Add expand/collapse functionality for term cards
    termCards.forEach(card => {
        const content = card.querySelector('p');
        const title = card.querySelector('h3');

        // Make cards expandable on mobile
        if (window.innerWidth <= 768) {
            card.classList.add('expandable');
            content.style.display = 'none';

            title.addEventListener('click', function() {
                const isExpanded = content.style.display === 'block';
                content.style.display = isExpanded ? 'none' : 'block';
                card.classList.toggle('expanded', !isExpanded);
            });
        }
    });

    // Add back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 18px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;

    document.body.appendChild(backToTopBtn);

    // Show/hide back to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add print functionality
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fas fa-print"></i> Print Glossary';
    printBtn.className = 'print-btn';
    printBtn.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 5px;
        cursor: pointer;
        font-size: 14px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        z-index: 1000;
    `;

    document.body.appendChild(printBtn);

    printBtn.addEventListener('click', function() {
        window.print();
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // Add scroll animations for term cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    termCards.forEach(card => {
        observer.observe(card);
    });
});

// Add custom styles for glossary-specific features
const glossaryStyles = document.createElement('style');
glossaryStyles.textContent = `
    .search-container {
        position: relative;
        margin-top: 20px;
        max-width: 400px;
    }

    .search-input {
        width: 100%;
        padding: 12px 40px 12px 15px;
        border: 2px solid #ddd;
        border-radius: 25px;
        font-size: 16px;
        transition: all 0.3s ease;
    }

    .search-input:focus {
        outline: none;
        border-color: #667eea;
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .search-icon {
        position: absolute;
        right: 15px;
        top: 50%;
        transform: translateY(-50%);
        color: #667eea;
    }

    .alphabet-nav {
        margin-top: 30px;
        text-align: center;
    }

    .alphabet-buttons {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 5px;
        margin-top: 15px;
    }

    .alphabet-btn {
        background: #f8f9fa;
        border: 1px solid #ddd;
        border-radius: 5px;
        padding: 8px 12px;
        cursor: pointer;
        font-weight: bold;
        color: #333;
        transition: all 0.2s ease;
        min-width: 35px;
    }

    .alphabet-btn:hover {
        background: #667eea;
        color: white;
        transform: translateY(-2px);
    }

    .term-card {
        background: white;
        border: 1px solid #e9ecef;
        border-radius: 8px;
        padding: 20px;
        margin-bottom: 15px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        transition: all 0.3s ease;
    }

    .term-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .term-card.highlight {
        background: #e8f4f8;
        border-color: #667eea;
        animation: highlightPulse 2s ease;
    }

    .term-card h3 {
        color: #2c3e50;
        margin-bottom: 10px;
        font-size: 1.1rem;
    }

    .term-card p {
        color: #666;
        line-height: 1.6;
        margin: 0;
    }

    .expandable h3 {
        cursor: pointer;
        position: relative;
    }

    .expandable h3::after {
        content: '+';
        position: absolute;
        right: 0;
        font-size: 20px;
        color: #667eea;
        transition: transform 0.3s ease;
    }

    .expandable.expanded h3::after {
        transform: rotate(45deg);
    }

    .no-results-message {
        text-align: center;
        padding: 40px 20px;
        background: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin-bottom: 30px;
    }

    .no-results-message i {
        font-size: 48px;
        color: #667eea;
        margin-bottom: 20px;
    }

    .no-results-message h3 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    @keyframes highlightPulse {
        0% { background-color: #e8f4f8; }
        50% { background-color: #d4edda; }
        100% { background-color: #e8f4f8; }
    }

    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

    .term-card {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.5s ease;
    }

    @media print {
        .main-header,
        .alphabet-nav,
        .search-container,
        .back-to-top,
        .print-btn,
        footer {
            display: none !important;
        }

        .term-card {
            break-inside: avoid;
            page-break-inside: avoid;
        }

        .glossary-section {
            page-break-before: always;
        }

        .glossary-section:first-child {
            page-break-before: avoid;
        }
    }

    @media (max-width: 768px) {
        .back-to-top,
        .print-btn {
            display: none;
        }

        .alphabet-buttons {
            justify-content: space-between;
        }

        .alphabet-btn {
            flex: 1;
            max-width: 40px;
        }
    }
`;
document.head.appendChild(glossaryStyles);
