// Holistic Approaches to Cancer JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Interactive therapy filtering
    initializeTherapyFilters();
    initializeEvidenceLevels();
    initializePersonalizedRecommendations();
    initializeSafetyChecklist();

    function initializeTherapyFilters() {
        // Create filter buttons
        const filterContainer = document.createElement('div');
        filterContainer.className = 'therapy-filters';
        filterContainer.innerHTML = `
            <div class="filter-buttons">
                <button class="filter-btn active" data-filter="all">All Therapies</button>
                <button class="filter-btn" data-filter="strong">Strong Evidence</button>
                <button class="filter-btn" data-filter="moderate">Moderate Evidence</button>
                <button class="filter-btn" data-filter="emerging">Emerging Evidence</button>
            </div>
        `;

        const therapyCategories = document.querySelector('.holistic-categories');
        if (therapyCategories) {
            therapyCategories.insertBefore(filterContainer, therapyCategories.firstChild.nextSibling);
        }

        // Add filter functionality
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.dataset.filter;

                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                // Filter therapy cards
                filterTherapyCards(filter);
            });
        });
    }

    function filterTherapyCards(filter) {
        const therapyCards = document.querySelectorAll('.therapy-card');

        therapyCards.forEach(card => {
            const evidenceLevel = card.querySelector('.level');
            if (!evidenceLevel) return;

            const levelClass = Array.from(evidenceLevel.classList).find(cls =>
                ['strong', 'moderate', 'emerging'].includes(cls)
            );

            if (filter === 'all' || levelClass === filter) {
                card.style.display = 'block';
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            } else {
                card.style.opacity = '0.3';
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    function initializeEvidenceLevels() {
        // Add hover effects to evidence levels
        const evidenceLevels = document.querySelectorAll('.evidence-level');
        evidenceLevels.forEach(level => {
            level.addEventListener('mouseenter', function() {
                const levelSpan = this.querySelector('.level');
                if (levelSpan) {
                    levelSpan.style.transform = 'scale(1.05)';
                }
            });

            level.addEventListener('mouseleave', function() {
                const levelSpan = this.querySelector('.level');
                if (levelSpan) {
                    levelSpan.style.transform = 'scale(1)';
                }
            });
        });
    }

    function initializePersonalizedRecommendations() {
        const recommendationSection = document.createElement('div');
        recommendationSection.className = 'personalized-recommendations';
        recommendationSection.innerHTML = `
            <h3>Get Personalized Holistic Recommendations</h3>
            <p>Answer a few questions to receive tailored suggestions based on your situation.</p>
            <button id="start-personalization" class="btn btn-primary">Start Personal Assessment</button>
            <div id="personalization-results" class="personalization-results" style="display: none;"></div>
        `;

        const safetyConsiderations = document.querySelector('.safety-considerations');
        if (safetyConsiderations) {
            safetyConsiderations.appendChild(recommendationSection);
        }

        document.getElementById('start-personalization').addEventListener('click', startPersonalAssessment);
    }

    function startPersonalAssessment() {
        const questions = [
            {
                question: "What is your primary goal for holistic approaches?",
                options: [
                    { text: "Reduce treatment side effects", value: "side_effects" },
                    { text: "Improve overall well-being", value: "wellbeing" },
                    { text: "Support immune function", value: "immune" },
                    { text: "Manage pain and discomfort", value: "pain" }
                ]
            },
            {
                question: "Which area concerns you most?",
                options: [
                    { text: "Nutrition and diet", value: "nutrition" },
                    { text: "Emotional and mental health", value: "mental" },
                    { text: "Physical symptoms", value: "physical" },
                    { text: "Spiritual well-being", value: "spiritual" }
                ]
            },
            {
                question: "How much time can you dedicate weekly?",
                options: [
                    { text: "Less than 2 hours", value: "minimal" },
                    { text: "2-5 hours", value: "moderate" },
                    { text: "More than 5 hours", value: "extensive" }
                ]
            }
        ];

        let currentQuestion = 0;
        const answers = {};

        showQuestion(currentQuestion);

        function showQuestion(index) {
            if (index >= questions.length) {
                showRecommendations(answers);
                return;
            }

            const question = questions[index];
            const modal = createQuestionModal(question, index);
            document.body.appendChild(modal);
        }

        function createQuestionModal(question, index) {
            const modal = document.createElement('div');
            modal.className = 'question-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Personal Assessment (${index + 1}/${questions.length})</h3>
                        <span class="close-modal">&times;</span>
                    </div>
                    <div class="modal-body">
                        <h4>${question.question}</h4>
                        <div class="question-options">
                            ${question.options.map((option, i) => `
                                <button class="option-btn" data-value="${option.value}" data-index="${i}">
                                    ${option.text}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;

            // Add event listeners
            modal.querySelector('.close-modal').addEventListener('click', () => modal.remove());
            modal.querySelectorAll('.option-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    answers[`q${index}`] = this.dataset.value;
                    modal.remove();
                    showQuestion(index + 1);
                });
            });

            return modal;
        }
    }

    function showRecommendations(answers) {
        const resultsDiv = document.getElementById('personalization-results');

        // Generate recommendations based on answers
        const recommendations = generateRecommendations(answers);

        resultsDiv.innerHTML = `
            <h4>Your Personalized Recommendations</h4>
            <div class="recommendations-grid">
                ${recommendations.map(rec => `
                    <div class="recommendation-card">
                        <h5>${rec.title}</h5>
                        <p>${rec.description}</p>
                        <div class="evidence-level">
                            <span class="level ${rec.evidence}">${rec.evidence.charAt(0).toUpperCase() + rec.evidence.slice(1)} Evidence</span>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="recommendation-actions">
                <p><em>Remember: These are suggestions based on your answers. Always consult with your healthcare team before starting any new therapies.</em></p>
                <button onclick="printRecommendations()" class="btn btn-secondary">Print Recommendations</button>
            </div>
        `;

        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function generateRecommendations(answers) {
        const recommendations = [];

        // Primary goal recommendations
        if (answers.q0 === 'side_effects') {
            recommendations.push({
                title: "Acupuncture for Nausea",
                description: "Consider acupuncture treatments to reduce chemotherapy-induced nausea and vomiting.",
                evidence: "strong"
            });
            recommendations.push({
                title: "Guided Imagery",
                description: "Use guided imagery techniques to manage treatment anxiety and discomfort.",
                evidence: "moderate"
            });
        } else if (answers.q0 === 'wellbeing') {
            recommendations.push({
                title: "Mindfulness Meditation",
                description: "Practice mindfulness meditation to improve overall quality of life and emotional well-being.",
                evidence: "strong"
            });
            recommendations.push({
                title: "Yoga Therapy",
                description: "Gentle yoga sessions adapted for cancer patients to enhance physical and mental wellness.",
                evidence: "strong"
            });
        }

        // Area-specific recommendations
        if (answers.q1 === 'nutrition') {
            recommendations.push({
                title: "Anti-Inflammatory Diet",
                description: "Focus on Mediterranean-style eating with emphasis on vegetables, fruits, and healthy fats.",
                evidence: "strong"
            });
        } else if (answers.q1 === 'mental') {
            recommendations.push({
                title: "Support Groups",
                description: "Join cancer support groups for peer emotional support and coping strategies.",
                evidence: "strong"
            });
        }

        // Time commitment recommendations
        if (answers.q2 === 'minimal') {
            recommendations.push({
                title: "Short Meditation Sessions",
                description: "Start with 5-10 minute daily meditation sessions using guided apps.",
                evidence: "moderate"
            });
        } else if (answers.q2 === 'moderate') {
            recommendations.push({
                title: "Regular Yoga Practice",
                description: "Attend weekly yoga classes designed for cancer patients.",
                evidence: "strong"
            });
        }

        // Ensure we have at least 3 recommendations
        if (recommendations.length < 3) {
            recommendations.push({
                title: "Massage Therapy",
                description: "Consider professional massage therapy for relaxation and pain management.",
                evidence: "strong"
            });
        }

        return recommendations;
    }

    // Safety checklist functionality
    function initializeSafetyChecklist() {
        const safetyChecklist = document.createElement('div');
        safetyChecklist.className = 'safety-checklist';
        safetyChecklist.innerHTML = `
            <h4>Holistic Therapy Safety Checklist</h4>
            <div class="checklist-items">
                <label class="checklist-item">
                    <input type="checkbox" id="check1">
                    <span>I have discussed this therapy with my oncologist</span>
                </label>
                <label class="checklist-item">
                    <input type="checkbox" id="check2">
                    <span>The practitioner is qualified and experienced</span>
                </label>
                <label class="checklist-item">
                    <input type="checkbox" id="check3">
                    <span>I understand potential interactions with my treatment</span>
                </label>
                <label class="checklist-item">
                    <input type="checkbox" id="check4">
                    <span>I will monitor for side effects and report them</span>
                </label>
                <label class="checklist-item">
                    <input type="checkbox" id="check5">
                    <span>This therapy complements, not replaces, my medical treatment</span>
                </label>
            </div>
            <div id="checklist-status" class="checklist-status"></div>
        `;

        const safetyCard = document.querySelector('.safety-card');
        if (safetyCard) {
            safetyCard.appendChild(safetyChecklist);

            // Add checklist functionality
            const checkboxes = document.querySelectorAll('.checklist-item input');
            checkboxes.forEach(checkbox => {
                checkbox.addEventListener('change', updateChecklistStatus);
            });
        }
    }

    function updateChecklistStatus() {
        const checkboxes = document.querySelectorAll('.checklist-item input');
        const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
        const statusDiv = document.getElementById('checklist-status');

        if (checkedCount === checkboxes.length) {
            statusDiv.innerHTML = '<div class="checklist-complete"><i class="fas fa-check-circle"></i> Great! You\'re approaching holistic therapies safely.</div>';
        } else {
            statusDiv.innerHTML = `<div class="checklist-progress">Completed ${checkedCount} of ${checkboxes.length} safety items</div>`;
        }
    }

    // Print recommendations functionality
    window.printRecommendations = function() {
        const recommendations = document.getElementById('personalization-results').innerText;
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>My Holistic Therapy Recommendations</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    h1 { color: #2c3e50; }
                    .recommendation-card { border: 1px solid #ddd; padding: 15px; margin: 10px 0; border-radius: 5px; }
                    .evidence-level { margin-top: 10px; }
                    .level { padding: 3px 8px; border-radius: 3px; font-size: 0.8em; }
                    .strong { background: #d4edda; color: #155724; }
                    .moderate { background: #fff3cd; color: #856404; }
                    .emerging { background: #d1ecf1; color: #0c5460; }
                </style>
            </head>
            <body>
                <h1>My Personalized Holistic Therapy Recommendations</h1>
                <div class="timestamp">Generated on ${new Date().toLocaleDateString()}</div>
                <div class="content">${document.getElementById('personalization-results').innerHTML}</div>
            </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    };

    // Add interactive hover effects to therapy cards
    const therapyCards = document.querySelectorAll('.therapy-card');
    therapyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });

    // Tongue-specific therapy cards interactions
    const tongueCards = document.querySelectorAll('.tongue-therapy-card');
    tongueCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });

    // Smooth scrolling for anchor links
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

    // Loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

// Add custom styles for holistic approaches
const holisticStyles = document.createElement('style');
holisticStyles.textContent = `
    .holistic-overview {
        text-align: center;
        margin-bottom: 50px;
    }

    .important-notice {
        background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
        border: 2px solid #ffc107;
        border-radius: 10px;
        padding: 25px;
        margin: 30px 0;
        text-align: left;
    }

    .notice-header {
        display: flex;
        align-items: center;
        margin-bottom: 15px;
    }

    .notice-header i {
        color: #856404;
        margin-right: 10px;
        font-size: 1.5rem;
    }

    .notice-header h3 {
        color: #856404;
        margin: 0;
    }

    .holistic-definition {
        background: #f8f9fa;
        padding: 25px;
        border-radius: 10px;
        margin: 30px 0;
        border-left: 4px solid #3498db;
    }

    .therapy-filters {
        text-align: center;
        margin: 30px 0;
    }

    .filter-buttons {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
        margin-top: 15px;
    }

    .filter-btn {
        padding: 10px 20px;
        border: 2px solid #3498db;
        background: white;
        color: #3498db;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.3s ease;
    }

    .filter-btn:hover,
    .filter-btn.active {
        background: #3498db;
        color: white;
    }

    .therapy-category {
        margin: 50px 0;
    }

    .category-header {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 30px;
    }

    .category-header i {
        color: #27ae60;
        margin-right: 15px;
        font-size: 2rem;
    }

    .category-header h3 {
        color: #2c3e50;
        margin: 0;
        font-size: 1.8rem;
    }

    .therapy-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 25px;
    }

    .therapy-card {
        background: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        overflow: hidden;
        transition: all 0.3s ease;
        border-top: 4px solid #27ae60;
    }

    .therapy-card h4 {
        color: #2c3e50;
        margin: 0 0 15px 0;
        font-size: 1.1rem;
    }

    .therapy-card p {
        color: #666;
        margin-bottom: 15px;
        line-height: 1.5;
    }

    .evidence-level {
        margin-bottom: 15px;
    }

    .level {
        padding: 5px 12px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 600;
        display: inline-block;
    }

    .level.strong {
        background: #d4edda;
        color: #155724;
    }

    .level.moderate {
        background: #fff3cd;
        color: #856404;
    }

    .level.emerging {
        background: #d1ecf1;
        color: #0c5460;
    }

    .important-warning {
        background: #fff3cd;
        border: 1px solid #ffeaa7;
        border-radius: 6px;
        padding: 12px;
        margin-top: 15px;
        font-size: 0.85rem;
        color: #856404;
        line-height: 1.4;
    }

    .important-warning strong {
        color: #856404;
        font-weight: 600;
    }

    .eastern-remedies-section {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        color: white;
        padding: 50px 0;
        margin: 50px 0;
    }

    .eastern-remedies-section h2 {
        color: white;
        text-align: center;
        margin-bottom: 20px;
        font-size: 2.2rem;
    }

    .eastern-remedies-section h2 i {
        margin-right: 15px;
        color: #ecf0f1;
    }

    .eastern-remedies-section > p {
        text-align: center;
        color: #bdc3c7;
        font-size: 1.1rem;
        margin-bottom: 40px;
        max-width: 800px;
        margin-left: auto;
        margin-right: auto;
    }

    .eastern-remedies-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        gap: 30px;
        margin: 40px 0;
    }

    .eastern-remedy-card {
        background: rgba(255,255,255,0.1);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 15px;
        padding: 25px;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
    }

    .eastern-remedy-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, #f093fb, #f5576c, #4facfe);
    }

    .eastern-remedy-card:hover {
        transform: translateY(-5px);
        background: rgba(255,255,255,0.15);
        box-shadow: 0 15px 30px rgba(0,0,0,0.2);
    }

    .eastern-remedy-card h3 {
        color: #2c3e50;
        margin-bottom: 20px;
        text-align: center;
        font-size: 1.3rem;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .eastern-remedy-card h3 i {
        margin-right: 10px;
        color: #34495e;
        font-size: 1.2rem;
    }

    .eastern-remedy-card .therapy-focus h4 {
        color: #34495e;
        margin: 20px 0 10px 0;
        border-bottom: 1px solid rgba(255,255,255,0.3);
        padding-bottom: 5px;
        font-size: 1rem;
    }

    .eastern-remedy-card .therapy-focus ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .eastern-remedy-card .therapy-focus li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
        color: #555555;
        font-size: 0.9rem;
        line-height: 1.4;
    }

    .eastern-remedy-card .therapy-focus li:before {
        content: "☯";
        color: #f093fb;
        position: absolute;
        left: 0;
        font-size: 0.8rem;
    }

    .eastern-principles {
        margin: 50px 0;
    }

    .eastern-principles h3 {
        color: white;
        text-align: center;
        margin-bottom: 30px;
        font-size: 1.8rem;
    }

    .principles-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 20px;
    }

    .principle-item {
        background: rgba(255,255,255,0.1);
        padding: 20px;
        border-radius: 10px;
        text-align: center;
        border: 1px solid rgba(255,255,255,0.2);
    }

    .principle-item h4 {
        color: #2c3e50;
        margin-bottom: 10px;
        font-size: 1.1rem;
    }

    .principle-item p {
        color: #555555;
        font-size: 0.9rem;
        line-height: 1.4;
    }

    .eastern-safety-considerations {
        margin: 40px 0;
    }

    .eastern-safety-considerations h3 {
        color: white;
        text-align: center;
        margin-bottom: 20px;
        font-size: 1.5rem;
    }

    .eastern-safety-considerations h3 i {
        margin-right: 10px;
        color: #ecf0f1;
    }

    .safety-reminder {
        background: rgba(255,255,255,0.1);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 10px;
        padding: 25px;
        max-width: 800px;
        margin: 0 auto;
    }

    .safety-reminder p {
        color: #34495e;
        font-size: 1rem;
        margin-bottom: 15px;
        line-height: 1.5;
    }

    .safety-reminder strong {
        color: #f093fb;
    }

    .safety-reminder ul {
        color: #555555;
        padding-left: 20px;
    }

    .safety-reminder li {
        margin-bottom: 8px;
        font-size: 0.9rem;
    }

    @media (max-width: 768px) {
        .eastern-remedies-grid {
            grid-template-columns: 1fr;
        }

        .principles-grid {
            grid-template-columns: 1fr;
        }

        .eastern-remedy-card {
            margin-bottom: 20px;
        }

        .principle-item {
            margin-bottom: 15px;
        }
    }

    .therapy-card ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .therapy-card li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
        color: #555;
        font-size: 0.9rem;
    }

    .therapy-card li:before {
        content: "•";
        color: #27ae60;
        position: absolute;
        left: 0;
    }

    .tongue-specific-section {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 50px 0;
        margin: 50px 0;
    }

    .tongue-specific-section h2 {
        color: white;
        text-align: center;
        margin-bottom: 30px;
    }

    .tongue-specific-section h2 i {
        margin-right: 10px;
    }

    .tongue-therapies {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin: 30px 0;
    }

    .tongue-therapy-card {
        background: rgba(255,255,255,0.1);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 10px;
        padding: 25px;
        transition: all 0.3s ease;
        cursor: pointer;
    }

    .tongue-therapy-card:hover {
        transform: translateY(-5px);
        background: rgba(255,255,255,0.15);
    }

    .tongue-therapy-card h3 {
        color: white;
        margin-bottom: 20px;
        text-align: center;
    }

    .therapy-focus h4 {
        color: #ecf0f1;
        margin: 20px 0 10px 0;
        border-bottom: 1px solid rgba(255,255,255,0.3);
        padding-bottom: 5px;
    }

    .therapy-focus ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .therapy-focus li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
        color: #ecf0f1;
        font-size: 0.9rem;
    }

    .therapy-focus li:before {
        content: "✓";
        color: #27ae60;
        position: absolute;
        left: 0;
        font-weight: bold;
    }

    .challenges-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 30px;
    }

    .challenge-item {
        background: rgba(255,255,255,0.1);
        padding: 20px;
        border-radius: 8px;
        border: 1px solid rgba(255,255,255,0.2);
    }

    .challenge-item h4 {
        color: #ecf0f1;
        margin-bottom: 10px;
    }

    .challenge-item p {
        color: #bdc3c7;
        font-size: 0.9rem;
        line-height: 1.4;
    }

    .resource-sections {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin: 30px 0;
    }

    .resource-section {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .resource-section h3 {
        color: #2c3e50;
        margin-bottom: 15px;
        border-bottom: 2px solid #3498db;
        padding-bottom: 10px;
    }

    .resource-section ul {
        list-style: none;
        padding: 0;
    }

    .resource-section li {
        margin-bottom: 10px;
        padding-left: 15px;
        position: relative;
    }

    .resource-section li:before {
        content: "📚";
        position: absolute;
        left: 0;
    }

    .safety-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 25px;
        margin: 30px 0;
    }

    .safety-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        border-top: 4px solid #3498db;
    }

    .safety-card h3 {
        color: #2c3e50;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
    }

    .safety-card h3 i {
        margin-right: 10px;
        color: #3498db;
    }

    .personalized-recommendations {
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin: 30px 0;
        text-align: center;
    }

    .personalized-recommendations h3 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    .personalization-results {
        margin-top: 30px;
    }

    .recommendations-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }

    .recommendation-card {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 8px;
        border-left: 4px solid #27ae60;
    }

    .recommendation-card h5 {
        color: #2c3e50;
        margin-bottom: 10px;
    }

    .recommendation-card p {
        color: #666;
        font-size: 0.9rem;
        margin-bottom: 10px;
    }

    .recommendation-actions {
        margin-top: 20px;
        padding-top: 20px;
        border-top: 1px solid #eee;
    }

    .safety-checklist {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 8px;
        margin-top: 20px;
    }

    .checklist-items {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin: 15px 0;
    }

    .checklist-item {
        display: flex;
        align-items: center;
        cursor: pointer;
        padding: 8px;
        border-radius: 5px;
        transition: background-color 0.3s ease;
    }

    .checklist-item:hover {
        background: rgba(52, 152, 219, 0.1);
    }

    .checklist-item input {
        margin-right: 10px;
        transform: scale(1.2);
    }

    .checklist-status {
        margin-top: 15px;
        padding: 10px;
        border-radius: 5px;
        text-align: center;
    }

    .checklist-complete {
        background: #d4edda;
        color: #155724;
    }

    .checklist-progress {
        background: #fff3cd;
        color: #856404;
    }

    .question-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }

    .question-modal .modal-content {
        background: white;
        padding: 30px;
        border-radius: 10px;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }

    .question-options {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 20px;
    }

    .option-btn {
        padding: 12px 20px;
        border: 2px solid #3498db;
        background: white;
        color: #3498db;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        text-align: left;
    }

    .option-btn:hover {
        background: #3498db;
        color: white;
    }

    @media (max-width: 768px) {
        .therapy-grid,
        .tongue-therapies,
        .resource-sections,
        .safety-cards {
            grid-template-columns: 1fr;
        }

        .challenges-grid {
            grid-template-columns: 1fr;
        }

        .recommendations-grid {
            grid-template-columns: 1fr;
        }

        .therapy-card,
        .tongue-therapy-card {
            margin-bottom: 20px;
        }
    }
`;
document.head.appendChild(holisticStyles);
