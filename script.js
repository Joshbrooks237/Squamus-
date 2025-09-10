// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.querySelector('i').classList.toggle('fa-bars');
        menuToggle.querySelector('i').classList.toggle('fa-times');
    });
}

// Add active class to nav items on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 80) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active nav state
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        color: #e8f4f8 !important;
        font-weight: bold;
    }

    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 20px 0;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    @media (min-width: 769px) {
        .nav-menu.active {
            display: flex !important;
            flex-direction: row !important;
            position: static !important;
            background: none !important;
            padding: 0 !important;
            box-shadow: none !important;
        }
    }
`;
document.head.appendChild(style);

// Symptom checker functionality (basic implementation)
function initializeSymptomChecker() {
    const symptoms = [
        { text: "Persistent sore or ulcer on tongue", weight: 3 },
        { text: "Unexplained bleeding from tongue", weight: 4 },
        { text: "Difficulty speaking or swallowing", weight: 2 },
        { text: "White or red patches on tongue", weight: 3 },
        { text: "Unexplained weight loss", weight: 2 },
        { text: "Persistent bad breath", weight: 1 },
        { text: "Pain in tongue or mouth", weight: 2 },
        { text: "Swelling or lump in neck", weight: 3 }
    ];

    let checkedSymptoms = new Set();
    let totalScore = 0;

    // Create symptom checker modal
    const modal = document.createElement('div');
    modal.className = 'symptom-checker-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Symptom Checker</h3>
                <span class="close-modal">&times;</span>
            </div>
            <div class="modal-body">
                <p class="disclaimer">This tool is for informational purposes only and is not a substitute for professional medical advice.</p>
                <div class="symptoms-list">
                    ${symptoms.map((symptom, index) => `
                        <div class="symptom-item">
                            <input type="checkbox" id="symptom-${index}" data-weight="${symptom.weight}">
                            <label for="symptom-${index}">${symptom.text}</label>
                        </div>
                    `).join('')}
                </div>
                <button id="check-symptoms" class="btn btn-primary">Analyze Symptoms</button>
                <div id="results" class="results" style="display: none;">
                    <h4>Results:</h4>
                    <p id="result-text"></p>
                    <div class="recommendations">
                        <strong>Recommendation:</strong> <span id="recommendation-text"></span>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.onclick = () => modal.style.display = 'none';

    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };

    // Symptom checking logic
    const checkboxes = modal.querySelectorAll('input[type="checkbox"]');
    const checkButton = modal.querySelector('#check-symptoms');
    const resultsDiv = modal.querySelector('#results');
    const resultText = modal.querySelector('#result-text');
    const recommendationText = modal.querySelector('#recommendation-text');

    checkButton.addEventListener('click', () => {
        totalScore = 0;
        checkedSymptoms.clear();

        checkboxes.forEach((checkbox, index) => {
            if (checkbox.checked) {
                totalScore += parseInt(checkbox.dataset.weight);
                checkedSymptoms.add(symptoms[index].text);
            }
        });

        resultsDiv.style.display = 'block';

        if (totalScore >= 8) {
            resultText.textContent = `High risk indicators detected. You have ${checkedSymptoms.size} concerning symptoms.`;
            recommendationText.textContent = 'Please consult a healthcare professional immediately for proper evaluation.';
        } else if (totalScore >= 4) {
            resultText.textContent = `Moderate risk indicators present. You have ${checkedSymptoms.size} symptoms that warrant attention.`;
            recommendationText.textContent = 'Schedule an appointment with your dentist or physician within 1-2 weeks.';
        } else if (totalScore > 0) {
            resultText.textContent = `Some symptoms noted, but not highly concerning at this time.`;
            recommendationText.textContent = 'Monitor these symptoms and consult a healthcare provider if they persist or worsen.';
        } else {
            resultText.textContent = 'No significant symptoms reported.';
            recommendationText.textContent = 'Continue with regular oral health check-ups and maintain good oral hygiene.';
        }
    });

    // Add button to trigger symptom checker
    const symptomSection = document.querySelector('#symptoms');
    if (symptomSection) {
        const checkerButton = document.createElement('div');
        checkerButton.className = 'symptom-checker-button';
        checkerButton.innerHTML = `
            <button class="btn btn-primary" id="open-checker">Take Symptom Assessment</button>
        `;
        symptomSection.appendChild(checkerButton);

        document.getElementById('open-checker').addEventListener('click', () => {
            modal.style.display = 'block';
        });
    }
}

// Add modal styles
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .symptom-checker-modal {
        display: none;
        position: fixed;
        z-index: 10000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.5);
        animation: fadeIn 0.3s ease;
    }

    .modal-content {
        background-color: white;
        margin: 5% auto;
        padding: 0;
        border-radius: 10px;
        width: 90%;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }

    .modal-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        border-radius: 10px 10px 0 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .close-modal {
        font-size: 28px;
        font-weight: bold;
        cursor: pointer;
        transition: color 0.3s;
    }

    .close-modal:hover {
        color: #e8f4f8;
    }

    .modal-body {
        padding: 20px;
    }

    .disclaimer {
        background: #fff3cd;
        color: #856404;
        padding: 15px;
        border-radius: 5px;
        margin-bottom: 20px;
        font-size: 0.9rem;
    }

    .symptoms-list {
        margin-bottom: 20px;
    }

    .symptom-item {
        display: flex;
        align-items: center;
        margin-bottom: 10px;
        padding: 10px;
        background: #f8f9fa;
        border-radius: 5px;
    }

    .symptom-item input[type="checkbox"] {
        margin-right: 10px;
    }

    .results {
        margin-top: 20px;
        padding: 15px;
        background: #e8f8f5;
        border-radius: 5px;
        border-left: 4px solid #4CAF50;
    }

    .results h4 {
        margin-bottom: 10px;
        color: #2c3e50;
    }

    .recommendations {
        margin-top: 15px;
        padding-top: 15px;
        border-top: 1px solid #ddd;
    }

    .symptom-checker-button {
        text-align: center;
        margin-top: 40px;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(modalStyles);

// Initialize symptom checker when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeSymptomChecker);

// Add scroll animations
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

// Observe all cards and sections for animation
document.querySelectorAll('.cancer-type-card, .treatment-card, .resource-card, .aspect-card, .step').forEach(card => {
    observer.observe(card);
});

// Add animation styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .cancer-type-card, .treatment-card, .resource-card, .aspect-card, .step {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }

    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(animationStyles);

// Newsletter signup functionality
document.addEventListener('DOMContentLoaded', () => {
    const newsletterForm = document.querySelector('.newsletter-signup');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            if (email) {
                alert('Thank you for subscribing! We\'ll keep you updated with the latest information.');
                newsletterForm.querySelector('input').value = '';
            }
        });
    }
});

// Add loading animation for page
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Loading styles
const loadingStyles = document.createElement('style');
loadingStyles.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }

    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(loadingStyles);
