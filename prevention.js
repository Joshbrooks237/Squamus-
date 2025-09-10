// Risk Assessment Quiz functionality
document.addEventListener('DOMContentLoaded', function() {
    const startAssessmentBtn = document.getElementById('start-assessment');

    if (startAssessmentBtn) {
        startAssessmentBtn.addEventListener('click', startRiskAssessment);
    }

    function startRiskAssessment() {
        const questions = [
            {
                question: "How often do you smoke cigarettes?",
                options: [
                    { text: "Never smoked", points: 0 },
                    { text: "Former smoker (quit >10 years ago)", points: 1 },
                    { text: "Former smoker (quit 1-10 years ago)", points: 2 },
                    { text: "Light smoker (<1 pack/day)", points: 3 },
                    { text: "Moderate smoker (1-2 packs/day)", points: 4 },
                    { text: "Heavy smoker (>2 packs/day)", points: 5 }
                ]
            },
            {
                question: "Do you use smokeless tobacco (chewing tobacco, snuff, etc.)?",
                options: [
                    { text: "Never", points: 0 },
                    { text: "Occasionally", points: 2 },
                    { text: "Daily", points: 5 }
                ]
            },
            {
                question: "How much alcohol do you consume weekly?",
                options: [
                    { text: "None", points: 0 },
                    { text: "1-3 drinks", points: 1 },
                    { text: "4-7 drinks", points: 2 },
                    { text: "8-14 drinks", points: 3 },
                    { text: "15-21 drinks", points: 4 },
                    { text: ">21 drinks", points: 5 }
                ]
            },
            {
                question: "How often do you visit the dentist?",
                options: [
                    { text: "Every 6 months", points: 0 },
                    { text: "Once a year", points: 1 },
                    { text: "Every 2-3 years", points: 2 },
                    { text: "Rarely or never", points: 3 }
                ]
            },
            {
                question: "How many servings of fruits and vegetables do you eat daily?",
                options: [
                    { text: "5+ servings", points: 0 },
                    { text: "3-4 servings", points: 1 },
                    { text: "1-2 servings", points: 2 },
                    { text: "None or very few", points: 3 }
                ]
            },
            {
                question: "What is your age group?",
                options: [
                    { text: "Under 40", points: 0 },
                    { text: "40-49", points: 1 },
                    { text: "50-59", points: 2 },
                    { text: "60-69", points: 3 },
                    { text: "70+", points: 4 }
                ]
            },
            {
                question: "Have you ever been diagnosed with HPV?",
                options: [
                    { text: "No", points: 0 },
                    { text: "Yes, but treated", points: 2 },
                    { text: "Yes, current infection", points: 3 }
                ]
            },
            {
                question: "Do you have a family history of oral cancer?",
                options: [
                    { text: "No family history", points: 0 },
                    { text: "Distant relative", points: 1 },
                    { text: "Close relative (parent/sibling)", points: 3 }
                ]
            }
        ];

        let currentQuestion = 0;
        let totalScore = 0;
        let answers = [];

        // Create modal for quiz
        const modal = document.createElement('div');
        modal.className = 'assessment-modal';
        modal.innerHTML = `
            <div class="modal-content assessment-content">
                <div class="modal-header">
                    <h3>Risk Assessment Quiz</h3>
                    <span class="close-modal">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="progress-bar">
                        <div class="progress-fill" id="progress-fill"></div>
                    </div>
                    <div class="question-container" id="question-container">
                        <h4 id="question-text"></h4>
                        <div class="options-container" id="options-container"></div>
                    </div>
                    <div class="results-container" id="results-container" style="display: none;">
                        <h4>Your Risk Assessment Results</h4>
                        <div class="risk-level" id="risk-level"></div>
                        <div class="score-details" id="score-details"></div>
                        <div class="recommendations" id="recommendations"></div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button id="prev-btn" class="btn btn-secondary" style="display: none;">Previous</button>
                    <button id="next-btn" class="btn btn-primary">Next</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Modal functionality
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.onclick = () => modal.remove();

        window.onclick = (event) => {
            if (event.target === modal) {
                modal.remove();
            }
        };

        const questionContainer = modal.querySelector('#question-container');
        const resultsContainer = modal.querySelector('#results-container');
        const questionText = modal.querySelector('#question-text');
        const optionsContainer = modal.querySelector('#options-container');
        const progressFill = modal.querySelector('#progress-fill');
        const prevBtn = modal.querySelector('#prev-btn');
        const nextBtn = modal.querySelector('#next-btn');

        function showQuestion(questionIndex) {
            const question = questions[questionIndex];
            questionText.textContent = question.question;

            optionsContainer.innerHTML = '';
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option-item';
                optionDiv.innerHTML = `
                    <input type="radio" id="option-${index}" name="question-option" value="${option.points}">
                    <label for="option-${index}">${option.text}</label>
                `;
                optionsContainer.appendChild(optionDiv);
            });

            // Pre-select previous answer if exists
            if (answers[questionIndex] !== undefined) {
                const selectedOption = optionsContainer.querySelector(`input[value="${answers[questionIndex]}"]`);
                if (selectedOption) {
                    selectedOption.checked = true;
                }
            }

            updateProgress();
            updateButtons();
        }

        function updateProgress() {
            const progress = ((currentQuestion + 1) / questions.length) * 100;
            progressFill.style.width = progress + '%';
        }

        function updateButtons() {
            prevBtn.style.display = currentQuestion > 0 ? 'inline-block' : 'none';
            nextBtn.textContent = currentQuestion === questions.length - 1 ? 'Get Results' : 'Next';
        }

        function calculateRiskLevel(score) {
            if (score <= 5) return { level: 'Low', color: '#4CAF50', description: 'Your lifestyle choices put you at low risk for tongue cancer.' };
            if (score <= 10) return { level: 'Moderate', color: '#FF9800', description: 'You have some risk factors that could be improved.' };
            if (score <= 15) return { level: 'High', color: '#f44336', description: 'You have several risk factors that should be addressed.' };
            return { level: 'Very High', color: '#d32f2f', description: 'You have multiple significant risk factors that require attention.' };
        }

        function showResults() {
            questionContainer.style.display = 'none';
            resultsContainer.style.display = 'block';

            const riskInfo = calculateRiskLevel(totalScore);
            const riskLevelDiv = modal.querySelector('#risk-level');
            const scoreDetailsDiv = modal.querySelector('#score-details');
            const recommendationsDiv = modal.querySelector('#recommendations');

            riskLevelDiv.innerHTML = `
                <div class="risk-indicator" style="background-color: ${riskInfo.color};">
                    <h5>Risk Level: ${riskInfo.level}</h5>
                    <p>${riskInfo.description}</p>
                </div>
            `;

            scoreDetailsDiv.innerHTML = `
                <p><strong>Total Score: ${totalScore}/40</strong></p>
                <p>Higher scores indicate more risk factors present in your lifestyle.</p>
            `;

            let recommendations = '<h5>Personalized Recommendations:</h5><ul>';

            if (answers[0] >= 3) recommendations += '<li>Consider smoking cessation programs and nicotine replacement therapy</li>';
            if (answers[1] >= 2) recommendations += '<li>Quit using all forms of smokeless tobacco immediately</li>';
            if (answers[2] >= 3) recommendations += '<li>Reduce alcohol consumption and consider professional help if needed</li>';
            if (answers[3] >= 2) recommendations += '<li>Schedule regular dental check-ups every 6 months</li>';
            if (answers[4] >= 2) recommendations += '<li>Increase intake of fruits and vegetables to 5+ servings daily</li>';
            if (answers[5] >= 2) recommendations += '<li>Discuss oral cancer screening with your dentist</li>';
            if (answers[6] >= 2) recommendations += '<li>Consult healthcare provider about HPV management</li>';
            if (answers[7] >= 1) recommendations += '<li>Inform your dentist about family history for closer monitoring</li>';

            if (recommendations === '<h5>Personalized Recommendations:</h5><ul>') {
                recommendations += '<li>Maintain your healthy lifestyle choices</li>';
            }

            recommendations += '<li>Get regular oral cancer screenings</li>';
            recommendations += '<li>Report any mouth changes to your healthcare provider immediately</li>';
            recommendations += '</ul>';

            recommendationsDiv.innerHTML = recommendations;

            // Update modal footer for results
            const modalFooter = modal.querySelector('.modal-footer');
            modalFooter.innerHTML = `
                <button class="btn btn-primary" onclick="location.reload()">Take Quiz Again</button>
                <button class="btn btn-secondary" onclick="this.closest('.assessment-modal').remove()">Close</button>
            `;
        }

        // Event listeners
        nextBtn.addEventListener('click', () => {
            const selectedOption = optionsContainer.querySelector('input[name="question-option"]:checked');

            if (!selectedOption) {
                alert('Please select an answer before continuing.');
                return;
            }

            const points = parseInt(selectedOption.value);
            answers[currentQuestion] = points;
            totalScore = answers.reduce((sum, score) => sum + (score || 0), 0);

            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                showQuestion(currentQuestion);
            } else {
                showResults();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentQuestion > 0) {
                currentQuestion--;
                showQuestion(currentQuestion);
            }
        });

        // Start quiz
        showQuestion(0);
        modal.style.display = 'block';
    }

    // Add impact level indicators to prevention tips
    const tipCards = document.querySelectorAll('.tip-card');
    tipCards.forEach(card => {
        const header = card.querySelector('h4');
        if (card.classList.contains('high-impact')) {
            header.innerHTML += ' <span class="impact-badge high">High Impact</span>';
        } else if (card.classList.contains('medium-impact')) {
            header.innerHTML += ' <span class="impact-badge medium">Medium Impact</span>';
        } else if (card.classList.contains('low-impact')) {
            header.innerHTML += ' <span class="impact-badge low">Low Impact</span>';
        }
    });

    // Add smooth scrolling for navigation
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

    document.querySelectorAll('.prevention-category, .myth-card').forEach(card => {
        observer.observe(card);
    });
});

// Add custom styles for prevention page
const preventionStyles = document.createElement('style');
preventionStyles.textContent = `
    .prevention-intro {
        text-align: center;
        margin-bottom: 50px;
    }

    .prevention-intro h2 {
        color: #2c3e50;
        margin-bottom: 20px;
    }

    .prevention-categories {
        display: grid;
        gap: 40px;
        margin-bottom: 60px;
    }

    .prevention-category {
        background: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        overflow: hidden;
        transition: transform 0.3s ease;
    }

    .prevention-category:hover {
        transform: translateY(-5px);
    }

    .category-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        text-align: center;
    }

    .category-header i {
        font-size: 2rem;
        margin-bottom: 10px;
        display: block;
    }

    .category-header h3 {
        margin: 0;
        font-size: 1.3rem;
    }

    .prevention-tips {
        padding: 30px;
        display: grid;
        gap: 20px;
    }

    .tip-card {
        border: 1px solid #e9ecef;
        border-radius: 8px;
        padding: 20px;
        transition: all 0.3s ease;
    }

    .tip-card:hover {
        box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    }

    .tip-card h4 {
        color: #2c3e50;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .tip-card p {
        margin-bottom: 15px;
        color: #666;
    }

    .tip-card ul {
        list-style: none;
        padding: 0;
    }

    .tip-card li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
        color: #555;
    }

    .tip-card li:before {
        content: "✓";
        color: #4CAF50;
        position: absolute;
        left: 0;
    }

    .impact-badge {
        font-size: 0.7rem;
        padding: 3px 8px;
        border-radius: 12px;
        font-weight: bold;
        text-transform: uppercase;
    }

    .impact-badge.high {
        background: #ffe6e6;
        color: #d32f2f;
    }

    .impact-badge.medium {
        background: #fff4e6;
        color: #f57c00;
    }

    .impact-badge.low {
        background: #e8f5e8;
        color: #2e7d32;
    }

    .risk-assessment {
        text-align: center;
        background: #f8f9fa;
        padding: 40px;
        border-radius: 10px;
        margin-bottom: 60px;
    }

    .risk-assessment h2 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    .risk-assessment p {
        margin-bottom: 30px;
        color: #666;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
    }

    .myth-busters h2 {
        text-align: center;
        color: #2c3e50;
        margin-bottom: 40px;
    }

    .myths-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
    }

    .myth-card {
        background: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        padding: 30px;
        transition: transform 0.3s ease;
        opacity: 0;
        transform: translateY(20px);
    }

    .myth-card:hover {
        transform: translateY(-5px);
    }

    .myth-header {
        display: flex;
        align-items: flex-start;
        margin-bottom: 15px;
    }

    .myth-header i {
        color: #f44336;
        margin-right: 10px;
        margin-top: 3px;
        font-size: 1.2rem;
    }

    .myth-header h3 {
        color: #2c3e50;
        margin: 0;
        font-size: 1.1rem;
        line-height: 1.4;
    }

    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

    .assessment-modal {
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

    .assessment-content {
        margin: 2% auto;
        width: 90%;
        max-width: 700px;
        max-height: 90vh;
        overflow-y: auto;
    }

    .progress-bar {
        width: 100%;
        height: 8px;
        background: #e9ecef;
        border-radius: 4px;
        margin-bottom: 30px;
        overflow: hidden;
    }

    .progress-fill {
        height: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        width: 0%;
        transition: width 0.3s ease;
    }

    .options-container {
        margin-top: 20px;
    }

    .option-item {
        margin-bottom: 15px;
        padding: 15px;
        border: 1px solid #e9ecef;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
    }

    .option-item:hover {
        background: #f8f9fa;
        border-color: #667eea;
    }

    .option-item input[type="radio"] {
        margin-right: 10px;
    }

    .risk-indicator {
        text-align: center;
        padding: 20px;
        border-radius: 8px;
        color: white;
        margin-bottom: 20px;
    }

    .risk-indicator h5 {
        margin: 0 0 10px 0;
        font-size: 1.3rem;
    }

    .modal-footer {
        padding: 20px;
        border-top: 1px solid #e9ecef;
        display: flex;
        justify-content: space-between;
        background: #f8f9fa;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @media (max-width: 768px) {
        .prevention-tips {
            grid-template-columns: 1fr;
        }

        .myths-grid {
            grid-template-columns: 1fr;
        }

        .modal-footer {
            flex-direction: column;
            gap: 10px;
        }

        .modal-footer button {
            width: 100%;
        }
    }
`;
document.head.appendChild(preventionStyles);
