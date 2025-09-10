// Squamous Cell Carcinoma Study Guide JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Study section navigation
    const navButtons = document.querySelectorAll('.study-nav-btn');
    const studySections = document.querySelectorAll('.study-section');

    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = this.dataset.section;

            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Show target section
            studySections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSection + '-section') {
                    section.classList.add('active');
                }
            });

            // Smooth scroll to section
            document.getElementById(targetSection + '-section').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Interactive risk factor calculator
    function initializeRiskCalculator() {
        const calculatorHTML = `
            <div class="risk-calculator">
                <h4>SCC Risk Assessment Calculator</h4>
                <p>Calculate your estimated risk based on modifiable and non-modifiable factors.</p>

                <div class="calculator-inputs">
                    <div class="input-group">
                        <label>Age Group:</label>
                        <select id="age-select">
                            <option value="1">Under 40</option>
                            <option value="1.5">40-49</option>
                            <option value="2">50-59</option>
                            <option value="2.5">60-69</option>
                            <option value="3">70+</option>
                        </select>
                    </div>

                    <div class="input-group">
                        <label>Tobacco Use:</label>
                        <select id="tobacco-select">
                            <option value="1">Never</option>
                            <option value="2">Former (quit >10 years)</option>
                            <option value="3">Former (quit 1-10 years)</option>
                            <option value="4">Current light smoker</option>
                            <option value="5">Current heavy smoker</option>
                        </select>
                    </div>

                    <div class="input-group">
                        <label>Alcohol Consumption:</label>
                        <select id="alcohol-select">
                            <option value="1">None</option>
                            <option value="1.5">Light (1-7 drinks/week)</option>
                            <option value="2">Moderate (8-14 drinks/week)</option>
                            <option value="3">Heavy (15-21 drinks/week)</option>
                            <option value="4">Very heavy (22+ drinks/week)</option>
                        </select>
                    </div>

                    <div class="input-group">
                        <label>HPV Status:</label>
                        <select id="hpv-select">
                            <option value="1">Negative</option>
                            <option value="2">Positive</option>
                            <option value="1.5">Unknown</option>
                        </select>
                    </div>

                    <div class="input-group">
                        <label>Oral Hygiene:</label>
                        <select id="hygiene-select">
                            <option value="1">Excellent</option>
                            <option value="1.5">Good</option>
                            <option value="2">Fair</option>
                            <option value="3">Poor</option>
                        </select>
                    </div>
                </div>

                <button id="calculate-risk" class="btn btn-primary">Calculate Risk</button>

                <div id="risk-results" class="risk-results" style="display: none;">
                    <h5>Your Risk Assessment:</h5>
                    <div id="risk-score"></div>
                    <div id="risk-interpretation"></div>
                    <div id="risk-recommendations"></div>
                </div>
            </div>
        `;

        // Insert calculator into epidemiology section
        const epidemiologySection = document.getElementById('epidemiology-section');
        if (epidemiologySection) {
            const calculatorDiv = document.createElement('div');
            calculatorDiv.innerHTML = calculatorHTML;
            epidemiologySection.appendChild(calculatorDiv);

            // Add calculator functionality
            document.getElementById('calculate-risk').addEventListener('click', calculateRisk);
        }
    }

    function calculateRisk() {
        const age = parseFloat(document.getElementById('age-select').value);
        const tobacco = parseFloat(document.getElementById('tobacco-select').value);
        const alcohol = parseFloat(document.getElementById('alcohol-select').value);
        const hpv = parseFloat(document.getElementById('hpv-select').value);
        const hygiene = parseFloat(document.getElementById('hygiene-select').value);

        // Calculate risk score (simplified model)
        const riskScore = (age * tobacco * alcohol * hpv * hygiene) / 10;

        const resultsDiv = document.getElementById('risk-results');
        const scoreDiv = document.getElementById('risk-score');
        const interpretationDiv = document.getElementById('risk-interpretation');
        const recommendationsDiv = document.getElementById('risk-recommendations');

        let riskLevel, interpretation, recommendations;

        if (riskScore < 2) {
            riskLevel = 'Low Risk';
            interpretation = 'Your risk factors suggest a relatively low likelihood of developing squamous cell carcinoma.';
            recommendations = 'Maintain healthy lifestyle habits and regular dental check-ups.';
        } else if (riskScore < 4) {
            riskLevel = 'Moderate Risk';
            interpretation = 'You have several risk factors that warrant attention and monitoring.';
            recommendations = 'Consider lifestyle modifications and discuss screening options with your healthcare provider.';
        } else if (riskScore < 6) {
            riskLevel = 'High Risk';
            interpretation = 'Your risk profile indicates significant risk factors for squamous cell carcinoma.';
            recommendations = 'Strongly consider consulting an oral cancer specialist for personalized screening and prevention strategies.';
        } else {
            riskLevel = 'Very High Risk';
            interpretation = 'Your risk factors are concerning and require immediate professional attention.';
            recommendations = 'Schedule an appointment with an oral cancer specialist as soon as possible for comprehensive evaluation.';
        }

        scoreDiv.innerHTML = `<strong>Risk Level: ${riskLevel}</strong> (Score: ${riskScore.toFixed(1)})`;
        interpretationDiv.innerHTML = `<p>${interpretation}</p>`;
        recommendationsDiv.innerHTML = `<p><strong>Recommendations:</strong> ${recommendations}</p>`;

        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Interactive study questions
    function initializeStudyQuestions() {
        const studyQuestions = document.querySelector('.study-questions');
        if (studyQuestions) {
            const questions = studyQuestions.querySelectorAll('ol li');
            questions.forEach((question, index) => {
                const answerButton = document.createElement('button');
                answerButton.textContent = 'Show Answer';
                answerButton.className = 'answer-btn';
                answerButton.onclick = () => showAnswer(index);
                question.appendChild(answerButton);
            });
        }
    }

    function showAnswer(questionIndex) {
        const answers = [
            'The most significant risk factor for tongue SCC is tobacco use, which accounts for 80-90% of cases and increases risk by 5-10 times.',
            'HPV (particularly HPV-16) contributes to SCC development through the action of E6 and E7 oncoproteins, which inhibit p53 and Rb tumor suppressor genes, leading to uncontrolled cell proliferation.',
            'The synergistic effect of tobacco and alcohol means their combined risk is multiplicative rather than additive. Together they increase risk by 15 times, compared to 5-10 times for tobacco alone.',
            'Emerging trends include increasing incidence in young adults (under 45) due to HPV-related cases, and higher rates in developing countries despite declining tobacco use in some developed nations.'
        ];

        const existingAnswer = document.querySelector(`.answer-${questionIndex}`);
        if (existingAnswer) {
            existingAnswer.remove();
            return;
        }

        const answerDiv = document.createElement('div');
        answerDiv.className = `answer-${questionIndex} study-answer`;
        answerDiv.innerHTML = `<strong>Answer:</strong> ${answers[questionIndex]}`;

        const questionLi = document.querySelectorAll('.study-questions ol li')[questionIndex];
        questionLi.appendChild(answerDiv);
    }

    // Molecular pathway visualizer
    function initializePathwayVisualizer() {
        const pathwaysHTML = `
            <div class="pathway-visualizer">
                <h4>Key Molecular Pathways in SCC</h4>
                <div class="pathway-diagram">
                    <div class="pathway-node main" data-pathway="p53">
                        <strong>p53 Pathway</strong>
                        <p>TP53 mutations (50-80%)</p>
                        <div class="pathway-details">
                            <ul>
                                <li>Most common genetic alteration</li>
                                <li>Loss of tumor suppressor function</li>
                                <li>Impaired DNA damage response</li>
                                <li>Associated with poor prognosis</li>
                            </ul>
                        </div>
                    </div>

                    <div class="pathway-node secondary" data-pathway="cell-cycle">
                        <strong>Cell Cycle Pathway</strong>
                        <p>CDKN2A/p16 inactivation</p>
                        <div class="pathway-details">
                            <ul>
                                <li>p16 protein inhibits CDK4/6</li>
                                <li>HPV-positive tumors retain p16</li>
                                <li>Biomarker for HPV status</li>
                                <li>Therapeutic implications</li>
                            </ul>
                        </div>
                    </div>

                    <div class="pathway-node secondary" data-pathway="egfr">
                        <strong>EGFR Pathway</strong>
                        <p>Amplification/overexpression</p>
                        <div class="pathway-details">
                            <ul>
                                <li>80-90% of SCC cases</li>
                                <li>Target for monoclonal antibodies</li>
                                <li>Predictor of treatment response</li>
                                <li>Associated with poor prognosis</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const pathologySection = document.getElementById('pathology-section');
        if (pathologySection) {
            const visualizerDiv = document.createElement('div');
            visualizerDiv.innerHTML = pathwaysHTML;
            pathologySection.appendChild(visualizerDiv);

            // Add interactivity to pathway nodes
            document.querySelectorAll('.pathway-node').forEach(node => {
                node.addEventListener('click', function() {
                    this.classList.toggle('expanded');
                });
            });
        }
    }

    // Study progress tracker
    function initializeProgressTracker() {
        const progressHTML = `
            <div class="study-progress-tracker">
                <h4>Your Study Progress</h4>
                <div class="progress-sections">
                    <div class="progress-item" data-section="basics">
                        <span class="checkmark">○</span>
                        <span>Basic Concepts</span>
                    </div>
                    <div class="progress-item" data-section="epidemiology">
                        <span class="checkmark">○</span>
                        <span>Epidemiology</span>
                    </div>
                    <div class="progress-item" data-section="pathology">
                        <span class="checkmark">○</span>
                        <span>Pathology</span>
                    </div>
                    <div class="progress-item" data-section="clinical">
                        <span class="checkmark">○</span>
                        <span>Clinical Features</span>
                    </div>
                </div>
                <button id="mark-complete" class="btn btn-secondary">Mark Current Section Complete</button>
            </div>
        `;

        const studyOverview = document.querySelector('.study-overview');
        if (studyOverview) {
            const progressDiv = document.createElement('div');
            progressDiv.innerHTML = progressHTML;
            studyOverview.appendChild(progressDiv);

            // Progress tracking functionality
            document.getElementById('mark-complete').addEventListener('click', function() {
                const activeSection = document.querySelector('.study-nav-btn.active');
                if (activeSection) {
                    const sectionName = activeSection.dataset.section;
                    const progressItem = document.querySelector(`.progress-item[data-section="${sectionName}"]`);
                    if (progressItem) {
                        progressItem.querySelector('.checkmark').textContent = '✓';
                        progressItem.classList.add('completed');
                    }
                }
            });
        }
    }

    // Initialize all interactive components
    initializeRiskCalculator();
    initializeStudyQuestions();
    initializePathwayVisualizer();
    initializeProgressTracker();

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

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

// Add custom styles for study guide
const studyStyles = document.createElement('style');
studyStyles.textContent = `
    .study-navigation {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin: 30px 0;
        padding: 20px;
        background: #f8f9fa;
        border-radius: 10px;
    }

    .study-nav-btn {
        padding: 10px 15px;
        border: 2px solid #667eea;
        background: white;
        color: #667eea;
        border-radius: 25px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 500;
    }

    .study-nav-btn:hover,
    .study-nav-btn.active {
        background: #667eea;
        color: white;
    }

    .study-section {
        display: none;
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .study-section.active {
        display: block;
        opacity: 1;
    }

    .concept-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin: 30px 0;
    }

    .concept-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        border-left: 4px solid #667eea;
    }

    .concept-card h4 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    .concept-card h5 {
        color: #667eea;
        margin: 20px 0 10px 0;
    }

    .key-facts {
        background: #e8f4f8;
        padding: 25px;
        border-radius: 10px;
        margin: 30px 0;
    }

    .facts-list {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 15px;
    }

    .fact-item {
        background: white;
        padding: 15px;
        border-radius: 8px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    }

    .epidemiology-data {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin: 30px 0;
    }

    .data-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .data-card h4 {
        color: #2c3e50;
        margin-bottom: 20px;
    }

    .data-card ul {
        list-style: none;
        padding: 0;
    }

    .data-card li {
        margin-bottom: 10px;
        padding-left: 15px;
        position: relative;
    }

    .data-card li:before {
        content: "📊";
        position: absolute;
        left: 0;
    }

    .risk-factors-detailed {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 25px;
        margin: 30px 0;
    }

    .risk-category {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .risk-category h5 {
        color: #2c3e50;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
    }

    .risk-category h5 i {
        margin-right: 10px;
        color: #667eea;
    }

    .risk-details p {
        margin-bottom: 10px;
        font-weight: bold;
        color: #e74c3c;
    }

    .study-questions {
        background: #fff3cd;
        padding: 25px;
        border-radius: 10px;
        margin: 30px 0;
        border-left: 4px solid #ffc107;
    }

    .study-questions ol {
        padding-left: 20px;
    }

    .study-questions li {
        margin-bottom: 15px;
        position: relative;
    }

    .answer-btn {
        margin-left: 10px;
        padding: 5px 10px;
        background: #667eea;
        color: white;
        border: none;
        border-radius: 15px;
        cursor: pointer;
        font-size: 0.8rem;
    }

    .study-answer {
        margin-top: 10px;
        padding: 15px;
        background: white;
        border-radius: 8px;
        border-left: 3px solid #28a745;
    }

    .pathology-content {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin: 30px 0;
    }

    .pathology-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .markers-table {
        width: 100%;
        border-collapse: collapse;
        margin: 20px 0;
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .markers-table th,
    .markers-table td {
        padding: 12px 15px;
        text-align: left;
        border-bottom: 1px solid #eee;
    }

    .markers-table th {
        background: #667eea;
        color: white;
        font-weight: 600;
    }

    .markers-table tr:hover {
        background: #f8f9fa;
    }

    .symptoms-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin: 30px 0;
    }

    .symptom-category {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .symptom-category h4 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    .variants-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }

    .variant-card {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 8px;
        border-left: 3px solid #667eea;
    }

    .risk-calculator {
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin: 30px 0;
    }

    .calculator-inputs {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }

    .input-group {
        margin-bottom: 15px;
    }

    .input-group label {
        display: block;
        margin-bottom: 5px;
        font-weight: 600;
        color: #2c3e50;
    }

    .input-group select {
        width: 100%;
        padding: 10px;
        border: 2px solid #ddd;
        border-radius: 5px;
        font-size: 14px;
    }

    .risk-results {
        margin-top: 20px;
        padding: 20px;
        background: #e8f5e8;
        border-radius: 8px;
        border-left: 4px solid #28a745;
    }

    .pathway-visualizer {
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin: 30px 0;
    }

    .pathway-diagram {
        display: flex;
        flex-direction: column;
        gap: 20px;
        margin-top: 20px;
    }

    .pathway-node {
        padding: 20px;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .pathway-node.main {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
    }

    .pathway-node.secondary {
        background: #f8f9fa;
        border: 2px solid #667eea;
        color: #2c3e50;
    }

    .pathway-node.expanded {
        transform: scale(1.02);
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .pathway-details {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.3s ease;
    }

    .pathway-node.expanded .pathway-details {
        max-height: 200px;
    }

    .study-progress-tracker {
        background: #e8f4f8;
        padding: 25px;
        border-radius: 10px;
        margin: 30px 0;
        border-left: 4px solid #667eea;
    }

    .progress-sections {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin: 20px 0;
    }

    .progress-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px;
        background: white;
        border-radius: 5px;
    }

    .progress-item.completed {
        background: #d4edda;
    }

    .progress-item .checkmark {
        font-size: 18px;
        color: #28a745;
    }

    @media (max-width: 768px) {
        .study-navigation {
            flex-direction: column;
        }

        .concept-grid,
        .epidemiology-data,
        .risk-factors-detailed,
        .pathology-content,
        .symptoms-grid,
        .calculator-inputs {
            grid-template-columns: 1fr;
        }

        .facts-list {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(studyStyles);
