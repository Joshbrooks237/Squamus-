// Occult Microscopic Metastasis Study Guide JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Modal functionality
    const calculatorModal = document.getElementById('risk-calculator-modal');
    const openCalculatorBtn = document.getElementById('open-calculator');
    const closeModalBtn = document.querySelector('.close-modal');

    if (openCalculatorBtn && calculatorModal) {
        openCalculatorBtn.addEventListener('click', function() {
            calculatorModal.style.display = 'block';
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            calculatorModal.style.display = 'none';
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === calculatorModal) {
            calculatorModal.style.display = 'none';
        }
    });

    // Risk Calculator Logic
    const calculateBtn = document.getElementById('calculate-risk-btn');
    const resultsDiv = document.getElementById('calculator-results');

    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateOccultRisk);
    }

    function calculateOccultRisk() {
        // Get input values
        const thickness = parseFloat(document.getElementById('tumor-thickness').value) || 0;
        const differentiation = parseInt(document.getElementById('differentiation').value) || 1;
        const perineural = parseInt(document.getElementById('perineural').value) || 0;
        const lymphovascular = parseInt(document.getElementById('lymphovascular').value) || 0;

        // Validate inputs
        if (thickness <= 0) {
            showCalculatorMessage('Please enter a valid tumor thickness', 'warning');
            return;
        }

        // Calculate risk using simplified nomogram logic
        // Based on Memorial Sloan Kettering Cancer Center nomogram
        let riskScore = 0;

        // Tumor thickness (most important factor)
        if (thickness > 4) riskScore += 35;
        else if (thickness > 3) riskScore += 25;
        else if (thickness > 2) riskScore += 15;
        else if (thickness > 1) riskScore += 8;

        // Differentiation
        if (differentiation === 2) riskScore += 15; // Moderately differentiated
        else if (differentiation === 3) riskScore += 25; // Poorly differentiated

        // Perineural invasion
        if (perineural === 1) riskScore += 20;

        // Lymphovascular invasion
        if (lymphovascular === 1) riskScore += 15;

        // Convert to percentage (simplified model)
        let riskPercentage = Math.min(85, Math.max(5, riskScore));

        // Adjust based on clinical experience
        if (thickness > 5) riskPercentage = Math.min(90, riskPercentage + 10);
        if (differentiation === 3 && perineural === 1) riskPercentage = Math.min(95, riskPercentage + 5);

        displayRiskResults(riskPercentage, thickness, differentiation, perineural, lymphovascular);
    }

    function displayRiskResults(percentage, thickness, differentiation, perineural, lymphovascular) {
        const riskPercentageDiv = document.getElementById('risk-percentage');
        const riskInterpretationDiv = document.getElementById('risk-interpretation');
        const treatmentRecommendationDiv = document.getElementById('treatment-recommendation');

        // Risk level interpretation
        let riskLevel, interpretation, recommendation;

        if (percentage < 15) {
            riskLevel = 'Low Risk';
            interpretation = 'Your tumor characteristics suggest a low probability of occult microscopic metastasis.';
            recommendation = 'Consider active surveillance with regular follow-up rather than elective neck dissection.';
        } else if (percentage < 30) {
            riskLevel = 'Moderate Risk';
            interpretation = 'Your tumor shows intermediate risk features for occult metastasis.';
            recommendation = 'Discuss both sentinel lymph node biopsy and elective neck dissection options with your surgeon.';
        } else if (percentage < 50) {
            riskLevel = 'High Risk';
            interpretation = 'Your tumor characteristics indicate a high likelihood of occult microscopic metastasis.';
            recommendation = 'Strongly consider elective neck dissection or sentinel lymph node biopsy.';
        } else {
            riskLevel = 'Very High Risk';
            interpretation = 'Your tumor has multiple high-risk features suggesting occult metastasis is very likely.';
            recommendation = 'Elective neck dissection is strongly recommended to optimize regional control.';
        }

        riskPercentageDiv.innerHTML = `
            <div class="risk-display">
                <span class="risk-percentage">${percentage}%</span>
                <span class="risk-level">${riskLevel}</span>
            </div>
        `;

        riskInterpretationDiv.innerHTML = `<p>${interpretation}</p>`;

        treatmentRecommendationDiv.innerHTML = `
            <div class="recommendation-box">
                <h5>Treatment Recommendation:</h5>
                <p>${recommendation}</p>
                <div class="risk-factors-summary">
                    <h6>Your Risk Factors:</h6>
                    <ul>
                        <li>Tumor Thickness: ${thickness}mm</li>
                        <li>Differentiation: ${getDifferentiationText(differentiation)}</li>
                        <li>Perineural Invasion: ${perineural ? 'Present' : 'Absent'}</li>
                        <li>Lymphovascular Invasion: ${lymphovascular ? 'Present' : 'Absent'}</li>
                    </ul>
                </div>
            </div>
        `;

        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function getDifferentiationText(value) {
        switch(value) {
            case 1: return 'Well differentiated';
            case 2: return 'Moderately differentiated';
            case 3: return 'Poorly differentiated';
            default: return 'Unknown';
        }
    }

    function showCalculatorMessage(message, type) {
        if (!resultsDiv) return;

        const messageClass = type === 'warning' ? 'warning' : 'info';
        resultsDiv.innerHTML = `
            <div class="calculator-message ${messageClass}">
                <i class="fas fa-exclamation-triangle"></i>
                ${message}
            </div>
        `;
        resultsDiv.style.display = 'block';
    }

    // Interactive statistics cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });

    // Research findings expandable cards
    const findingCards = document.querySelectorAll('.finding-card');
    findingCards.forEach(card => {
        const content = card.querySelector('ul');
        if (content) {
            content.style.maxHeight = '0';
            content.style.overflow = 'hidden';
            content.style.transition = 'max-height 0.3s ease';

            card.addEventListener('click', function() {
                const isExpanded = content.style.maxHeight !== '0px';
                content.style.maxHeight = isExpanded ? '0' : content.scrollHeight + 'px';
                this.classList.toggle('expanded');
            });
        }
    });

    // Method comparison cards
    const methodCards = document.querySelectorAll('.method-card');
    methodCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderColor = '#667eea';
            this.style.backgroundColor = '#f8f9fa';
        });

        card.addEventListener('mouseleave', function() {
            this.style.borderColor = '#e9ecef';
            this.style.backgroundColor = 'white';
        });
    });

    // Implication cards hover effects
    const implicationCards = document.querySelectorAll('.implication-card');
    implicationCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 8px 20px rgba(0,0,0,0.12)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });

    // Research area cards
    const researchCards = document.querySelectorAll('.research-card');
    researchCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.borderColor = '#667eea';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.borderColor = '#e9ecef';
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

    // Resource link tracking
    const resourceLinks = document.querySelectorAll('.resource-section a');
    resourceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            console.log('Resource accessed:', this.textContent);
        });
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // Keyboard navigation for calculator
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && calculatorModal && calculatorModal.style.display === 'block') {
            calculatorModal.style.display = 'none';
        }
    });
});

// Add custom styles for occult metastasis study
const metastasisStyles = document.createElement('style');
metastasisStyles.textContent = `
    .definition-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 30px;
        border-radius: 10px;
        margin: 30px 0;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }

    .definition-card h3 {
        color: white;
        margin-bottom: 15px;
    }

    .key-characteristics {
        background: rgba(255,255,255,0.1);
        padding: 20px;
        border-radius: 8px;
        margin-top: 20px;
    }

    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 25px;
        margin: 30px 0;
    }

    .stat-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        text-align: center;
        transition: all 0.3s ease;
    }

    .stat-card.primary {
        border-left: 4px solid #667eea;
    }

    .stat-card.secondary {
        border-left: 4px solid #28a745;
    }

    .incidence-rate {
        margin: 15px 0;
    }

    .incidence-rate .rate {
        font-size: 2rem;
        font-weight: bold;
        color: #e74c3c;
        display: block;
    }

    .incidence-rate .description {
        font-size: 0.9rem;
        color: #666;
    }

    .research-findings {
        margin: 40px 0;
    }

    .findings-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 25px;
        margin-top: 20px;
    }

    .finding-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .finding-card:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(0,0,0,0.15);
    }

    .finding-card.expanded {
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }

    .finding-card h4 {
        color: #2c3e50;
        margin-bottom: 10px;
        font-size: 1.1rem;
    }

    .finding-card ul {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.3s ease;
        list-style: none;
        padding: 0;
    }

    .finding-card.expanded ul {
        max-height: 200px;
    }

    .finding-card li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
    }

    .finding-card li:before {
        content: "•";
        color: #667eea;
        position: absolute;
        left: 0;
    }

    .nomogram-factors {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 8px;
        margin: 20px 0;
    }

    .factor-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 15px;
    }

    .factor-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px;
        background: white;
        border-radius: 5px;
        border-left: 3px solid #667eea;
    }

    .factor-name {
        font-weight: 600;
        color: #2c3e50;
    }

    .factor-weight {
        font-size: 0.9rem;
        color: #e74c3c;
        font-weight: 500;
    }

    .method-comparison {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 25px;
        margin-top: 20px;
    }

    .method-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        border: 2px solid #e9ecef;
        transition: all 0.3s ease;
    }

    .method-stats {
        display: flex;
        justify-content: space-between;
        margin-bottom: 15px;
        font-size: 0.9rem;
    }

    .method-stats .sensitivity {
        color: #28a745;
        font-weight: 600;
    }

    .method-stats .specificity {
        color: #dc3545;
        font-weight: 600;
    }

    .method-card ul {
        list-style: none;
        padding: 0;
    }

    .method-card li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
    }

    .method-card li:before {
        content: "✓";
        color: #28a745;
        position: absolute;
        left: 0;
    }

    .implications-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 25px;
        margin: 30px 0;
    }

    .implication-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        transition: all 0.3s ease;
    }

    .impact-stats ul,
    .treatment-decisions ul,
    .followup-strategy ul {
        list-style: none;
        padding: 0;
    }

    .impact-stats li,
    .treatment-decisions li,
    .followup-strategy li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
    }

    .impact-stats li:before,
    .treatment-decisions li:before,
    .followup-strategy li:before {
        content: "•";
        color: #667eea;
        position: absolute;
        left: 0;
    }

    .research-areas {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 25px;
        margin: 30px 0;
    }

    .research-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        border: 2px solid #e9ecef;
        transition: all 0.3s ease;
    }

    .research-card h3 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    .research-card ul {
        list-style: none;
        padding: 0;
    }

    .research-card li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
    }

    .research-card li:before {
        content: "🔬";
        position: absolute;
        left: 0;
    }

    .resource-sections {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 25px;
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
        border-bottom: 2px solid #667eea;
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
        content: "📖";
        position: absolute;
        left: 0;
    }

    .resource-section a {
        color: #667eea;
        text-decoration: none;
        font-weight: 500;
    }

    .resource-section a:hover {
        text-decoration: underline;
    }

    .calculator-modal {
        width: 90%;
        max-width: 600px;
    }

    .calculator-form {
        margin: 20px 0;
    }

    .form-group {
        margin-bottom: 20px;
    }

    .form-group label {
        display: block;
        margin-bottom: 5px;
        font-weight: 600;
        color: #2c3e50;
    }

    .form-group input,
    .form-group select {
        width: 100%;
        padding: 10px;
        border: 2px solid #ddd;
        border-radius: 5px;
        font-size: 16px;
        transition: border-color 0.3s ease;
    }

    .form-group input:focus,
    .form-group select:focus {
        outline: none;
        border-color: #667eea;
    }

    .calculator-results {
        margin-top: 30px;
        padding: 20px;
        background: #f8f9fa;
        border-radius: 8px;
        border-left: 4px solid #28a745;
    }

    .risk-display {
        text-align: center;
        margin-bottom: 20px;
    }

    .risk-percentage {
        font-size: 3rem;
        font-weight: bold;
        color: #e74c3c;
        display: block;
    }

    .risk-level {
        font-size: 1.2rem;
        color: #2c3e50;
        font-weight: 600;
    }

    .recommendation-box {
        background: white;
        padding: 20px;
        border-radius: 8px;
        margin-top: 15px;
        border-left: 4px solid #667eea;
    }

    .recommendation-box h5 {
        color: #2c3e50;
        margin-bottom: 10px;
    }

    .risk-factors-summary {
        margin-top: 15px;
        padding-top: 15px;
        border-top: 1px solid #eee;
    }

    .risk-factors-summary h6 {
        color: #2c3e50;
        margin-bottom: 10px;
    }

    .risk-factors-summary ul {
        list-style: none;
        padding: 0;
    }

    .risk-factors-summary li {
        margin-bottom: 5px;
        font-size: 0.9rem;
        color: #666;
    }

    .calculator-message {
        padding: 15px;
        border-radius: 8px;
        text-align: center;
        font-weight: 500;
    }

    .calculator-message.warning {
        background: #fff3cd;
        color: #856404;
        border: 1px solid #ffeaa7;
    }

    .calculator-message.info {
        background: #d1ecf1;
        color: #0c5460;
        border: 1px solid #bee5eb;
    }

    @media (max-width: 768px) {
        .stats-grid,
        .findings-grid,
        .method-comparison,
        .implications-grid,
        .research-areas,
        .resource-sections {
            grid-template-columns: 1fr;
        }

        .factor-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
        }

        .method-stats {
            flex-direction: column;
            gap: 5px;
        }

        .calculator-modal {
            width: 95%;
            margin: 10px auto;
        }
    }
`;
document.head.appendChild(metastasisStyles);
