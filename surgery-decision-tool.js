// Surgery Decision Support Tool JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive components
    initializeRiskCalculator();
    initializeTreatmentSelector();
    initializeNotesSystem();
    initializeModalHandlers();

    // Risk Calculator Functionality
    function initializeRiskCalculator() {
        const calculateBtn = document.getElementById('calculate-risk-btn');
        const resetBtn = document.getElementById('reset-form-btn');
        const resultsDiv = document.getElementById('risk-results');

        if (calculateBtn) {
            calculateBtn.addEventListener('click', calculatePersonalRisk);
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', resetForm);
        }

        function calculatePersonalRisk() {
            // Get form values
            const tStage = document.getElementById('t-stage').value;
            const thickness = parseFloat(document.getElementById('thickness').value) || 0;
            const differentiation = document.getElementById('differentiation').value;
            const location = document.getElementById('location').value;
            const perineural = document.getElementById('perineural').value;
            const lymphovascular = document.getElementById('lymphovascular').value;
            const margins = document.getElementById('margins').value;
            const hpv = document.getElementById('hpv').value;

            // Validate required fields
            if (!tStage || !differentiation || !location || !perineural || !lymphovascular) {
                showNotification('Please fill in all required fields', 'warning');
                return;
            }

            // Calculate risk score using clinical nomogram
            let riskScore = calculateRiskScore({
                tStage, thickness, differentiation, location,
                perineural, lymphovascular, margins, hpv
            });

            // Display results
            displayRiskResults(riskScore, {
                tStage, thickness, differentiation, location,
                perineural, lymphovascular, margins, hpv
            });

            resultsDiv.style.display = 'block';
            resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        function calculateRiskScore(factors) {
            let score = 0;

            // T stage contribution
            switch(factors.tStage) {
                case 'T1': score += 15; break;
                case 'T2': score += 25; break;
                case 'T3': score += 35; break;
                case 'T4': score += 45; break;
            }

            // Thickness contribution
            if (factors.thickness > 0) {
                if (factors.thickness > 4) score += 25;
                else if (factors.thickness > 3) score += 15;
                else if (factors.thickness > 2) score += 8;
                else if (factors.thickness > 1) score += 4;
            }

            // Differentiation
            switch(factors.differentiation) {
                case 'moderate': score += 10; break;
                case 'poor': score += 20; break;
            }

            // Location
            if (factors.location === 'lateral') score += 10;

            // Pathological features
            if (factors.perineural === 'yes') score += 15;
            if (factors.lymphovascular === 'yes') score += 15;

            // Margins
            switch(factors.margins) {
                case 'close': score += 8; break;
                case 'positive': score += 15; break;
            }

            // HPV status
            if (factors.hpv === 'positive') score -= 5; // Lower risk with HPV

            // Convert to percentage (capped at 90%)
            return Math.min(90, Math.max(5, score));
        }

        function displayRiskResults(riskPercentage, factors) {
            const summaryDiv = document.getElementById('risk-summary');
            const breakdownDiv = document.getElementById('risk-breakdown');
            const nextStepsDiv = document.getElementById('next-steps');

            // Risk level interpretation
            let riskLevel, recommendation;
            if (riskPercentage < 15) {
                riskLevel = 'Low Risk';
                recommendation = 'Observation may be appropriate with close monitoring';
            } else if (riskPercentage < 30) {
                riskLevel = 'Moderate Risk';
                recommendation = 'Either SLNB or END could be considered based on patient preferences';
            } else if (riskPercentage < 50) {
                riskLevel = 'High Risk';
                recommendation = 'Strong consideration for SLNB or END to minimize regional recurrence';
            } else {
                riskLevel = 'Very High Risk';
                recommendation = 'Elective neck dissection strongly recommended';
            }

            summaryDiv.innerHTML = `
                <div class="risk-header">
                    <div class="risk-percentage">${riskPercentage}%</div>
                    <div class="risk-level">${riskLevel}</div>
                </div>
                <p><strong>Recommendation:</strong> ${recommendation}</p>
            `;

            breakdownDiv.innerHTML = `
                <h4>Risk Factors Contributing to Your Score:</h4>
                <ul>
                    <li><strong>T Stage:</strong> ${factors.tStage} (${getTStageRisk(factors.tStage)}% contribution)</li>
                    <li><strong>Thickness:</strong> ${factors.thickness || 'Not specified'}mm</li>
                    <li><strong>Differentiation:</strong> ${factors.differentiation}</li>
                    <li><strong>Perineural Invasion:</strong> ${factors.perineural}</li>
                    <li><strong>Lymphovascular Invasion:</strong> ${factors.lymphovascular}</li>
                    <li><strong>Margin Status:</strong> ${factors.margins || 'Not specified'}</li>
                    <li><strong>HPV Status:</strong> ${factors.hpv || 'Not specified'}</li>
                </ul>
            `;

            nextStepsDiv.innerHTML = `
                <h4>Next Steps:</h4>
                <ol>
                    <li>Discuss these results with your surgical oncologist</li>
                    <li>Ask about their experience with similar cases</li>
                    <li>Consider your personal preferences and quality of life priorities</li>
                    <li>Review the treatment comparison section below</li>
                    <li>Use the notes section to record your thoughts and questions</li>
                </ol>
            `;
        }

        function getTStageRisk(tStage) {
            switch(tStage) {
                case 'T1': return '15-25';
                case 'T2': return '25-40';
                case 'T3': return '40-60';
                case 'T4': return '50-70';
                default: return 'Unknown';
            }
        }

        function resetForm() {
            const form = document.querySelector('.assessment-form');
            const inputs = form.querySelectorAll('input, select');
            inputs.forEach(input => {
                if (input.type === 'number') {
                    input.value = '';
                } else {
                    input.value = '';
                }
            });

            resultsDiv.style.display = 'none';
            showNotification('Form reset successfully', 'info');
        }
    }

    // Treatment Selector Functionality
    function initializeTreatmentSelector() {
        const selectButtons = document.querySelectorAll('.treatment-select-btn');
        const feedbackDiv = document.getElementById('selection-feedback');

        selectButtons.forEach(button => {
            button.addEventListener('click', function() {
                const treatment = this.dataset.treatment;

                // Update button states
                selectButtons.forEach(btn => btn.classList.remove('selected'));
                this.classList.add('selected');

                // Show feedback
                showTreatmentFeedback(treatment);

                // Update final summary
                updateFinalSummary(treatment);
            });
        });

        function showTreatmentFeedback(treatment) {
            const feedback = {
                end: {
                    title: "Elective Neck Dissection Selected",
                    pros: ["Definitive treatment of any occult disease", "Single surgical procedure", "Peace of mind from comprehensive staging"],
                    cons: ["Higher risk of complications", "Potential for overtreatment", "Longer recovery period"],
                    considerations: "Best for patients who prefer definitive treatment and can tolerate potential complications."
                },
                slnb: {
                    title: "Sentinel Lymph Node Biopsy Selected",
                    pros: ["Minimally invasive", "High accuracy with lower complications", "Avoids unnecessary neck dissection in most cases"],
                    cons: ["Requires nuclear medicine facilities", "Small risk of false negative", "May need completion neck dissection if positive"],
                    considerations: "Ideal for patients seeking a balance between accuracy and minimal invasiveness."
                },
                observation: {
                    title: "Observation/Watchful Waiting Selected",
                    pros: ["No surgical complications", "Preserves quality of life", "Avoids overtreatment"],
                    cons: ["Risk of missing occult disease", "Requires intensive follow-up", "Potential anxiety about undetected cancer"],
                    considerations: "Suitable for patients with low-risk features and strong preference to avoid surgery."
                }
            };

            const selectedFeedback = feedback[treatment];
            feedbackDiv.innerHTML = `
                <div class="treatment-feedback">
                    <h4>${selectedFeedback.title}</h4>
                    <div class="feedback-grid">
                        <div class="feedback-pros">
                            <h5>Advantages:</h5>
                            <ul>
                                ${selectedFeedback.pros.map(pro => `<li>${pro}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="feedback-cons">
                            <h5>Considerations:</h5>
                            <ul>
                                ${selectedFeedback.cons.map(con => `<li>${con}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    <p><em>${selectedFeedback.considerations}</em></p>
                </div>
            `;

            feedbackDiv.style.display = 'block';
        }
    }

    // Notes System Functionality
    function initializeNotesSystem() {
        const saveBtn = document.getElementById('save-notes-btn');
        const printBtn = document.getElementById('print-notes-btn');

        if (saveBtn) {
            saveBtn.addEventListener('click', saveNotes);
        }

        if (printBtn) {
            printBtn.addEventListener('click', printNotes);
        }

        // Load saved notes on page load
        loadSavedNotes();

        function saveNotes() {
            const notes = {
                concerns: document.getElementById('concerns').value,
                priorities: document.getElementById('priorities').value,
                preferred: document.getElementById('preferred').value,
                questions: document.getElementById('questions').value,
                timestamp: new Date().toISOString(),
                riskAssessment: getCurrentRiskAssessment()
            };

            try {
                localStorage.setItem('surgeryDecisionNotes', JSON.stringify(notes));
                showNotification('Notes saved successfully!', 'success');
            } catch (e) {
                showNotification('Unable to save notes. Please try again.', 'warning');
            }
        }

        function loadSavedNotes() {
            try {
                const savedNotes = localStorage.getItem('surgeryDecisionNotes');
                if (savedNotes) {
                    const notes = JSON.parse(savedNotes);
                    document.getElementById('concerns').value = notes.concerns || '';
                    document.getElementById('priorities').value = notes.priorities || '';
                    document.getElementById('preferred').value = notes.preferred || '';
                    document.getElementById('questions').value = notes.questions || '';

                    showNotification('Previous notes loaded', 'info');
                }
            } catch (e) {
                console.log('No saved notes found');
            }
        }

        function printNotes() {
            const printContent = generatePrintContent();
            const printWindow = window.open('', '_blank');
            printWindow.document.write(printContent);
            printWindow.document.close();
            printWindow.print();
        }

        function generatePrintContent() {
            const concerns = document.getElementById('concerns').value;
            const priorities = document.getElementById('priorities').value;
            const preferred = document.getElementById('preferred').value;
            const questions = document.getElementById('questions').value;

            return `
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Surgery Decision Notes</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; }
                        h1 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px; }
                        h3 { color: #34495e; margin-top: 20px; }
                        .notes-section { margin: 15px 0; padding: 10px; border-left: 3px solid #3498db; background: #f8f9fa; }
                        .timestamp { color: #7f8c8d; font-size: 0.9em; }
                    </style>
                </head>
                <body>
                    <h1>Surgery Decision Support Notes</h1>
                    <div class="timestamp">Generated on ${new Date().toLocaleDateString()}</div>

                    <h3>My Main Concerns</h3>
                    <div class="notes-section">${concerns || 'Not specified'}</div>

                    <h3>My Lifestyle Priorities</h3>
                    <div class="notes-section">${priorities || 'Not specified'}</div>

                    <h3>My Preferred Approach</h3>
                    <div class="notes-section">${preferred || 'Not specified'}</div>

                    <h3>Questions for My Doctor</h3>
                    <div class="notes-section">${questions || 'Not specified'}</div>

                    <h3>Risk Assessment Summary</h3>
                    <div class="notes-section">${getCurrentRiskAssessment() || 'Please complete the risk assessment first'}</div>
                </body>
                </html>
            `;
        }

        function getCurrentRiskAssessment() {
            const resultsDiv = document.getElementById('risk-results');
            if (resultsDiv && resultsDiv.style.display !== 'none') {
                return resultsDiv.innerText;
            }
            return null;
        }
    }

    // Final Summary Generation
    function updateFinalSummary(selectedTreatment) {
        const summaryDiv = document.getElementById('final-summary');

        if (!selectedTreatment) {
            summaryDiv.innerHTML = `
                <div class="summary-placeholder">
                    <i class="fas fa-chart-pie"></i>
                    <p>Please select a treatment option above to generate your decision summary</p>
                </div>
            `;
            return;
        }

        const treatmentNames = {
            end: 'Elective Neck Dissection',
            slnb: 'Sentinel Lymph Node Biopsy',
            observation: 'Observation/Watchful Waiting'
        };

        summaryDiv.innerHTML = `
            <div class="decision-summary-content">
                <h3>Your Decision Summary</h3>

                <div class="summary-section">
                    <h4>Selected Treatment Approach:</h4>
                    <div class="selected-treatment">${treatmentNames[selectedTreatment]}</div>
                </div>

                <div class="summary-section">
                    <h4>Key Considerations:</h4>
                    <ul id="summary-considerations">
                        <li>Loading your personalized recommendations...</li>
                    </ul>
                </div>

                <div class="summary-section">
                    <h4>Next Steps:</h4>
                    <ol>
                        <li>Schedule a consultation with your surgical oncologist</li>
                        <li>Bring this summary and your notes to the appointment</li>
                        <li>Discuss your personal preferences and concerns</li>
                        <li>Ask about the surgeon's experience with your chosen approach</li>
                        <li>Consider a second opinion if desired</li>
                    </ol>
                </div>

                <div class="summary-actions">
                    <button onclick="window.print()" class="btn btn-primary">Print Summary</button>
                    <button onclick="shareSummary()" class="btn btn-secondary">Save Summary</button>
                </div>
            </div>
        `;

        // Update considerations based on selection
        setTimeout(() => {
            updateSummaryConsiderations(selectedTreatment);
        }, 500);
    }

    function updateSummaryConsiderations(treatment) {
        const considerationsList = document.getElementById('summary-considerations');

        const considerations = {
            end: [
                "Comprehensive surgical staging eliminates uncertainty",
                "Higher chance of complications but definitive treatment",
                "Longer recovery but single procedure approach",
                "Best for patients preferring certainty over minimal intervention"
            ],
            slnb: [
                "Balances accuracy with minimal invasiveness",
                "May avoid unnecessary neck dissection in 75-85% of cases",
                "Lower complication rates than full neck dissection",
                "Requires nuclear medicine facilities and expertise"
            ],
            observation: [
                "Avoids surgical complications and preserves quality of life",
                "Requires intensive follow-up and monitoring",
                "May delay treatment if occult disease is present",
                "Best for patients with low-risk features and strong surgical aversion"
            ]
        };

        considerationsList.innerHTML = considerations[treatment].map(item =>
            `<li>${item}</li>`
        ).join('');
    }

    // Modal handlers
    function initializeModalHandlers() {
        const modals = document.querySelectorAll('.modal');
        const closeButtons = document.querySelectorAll('.close-modal');

        closeButtons.forEach(button => {
            button.addEventListener('click', function() {
                this.closest('.modal').style.display = 'none';
            });
        });

        // Close modal when clicking outside
        modals.forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        });
    }

    // Notification system
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            ${message}
        `;

        document.body.appendChild(notification);

        // Auto-remove after 4 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 4000);
    }

    // Share summary functionality
    window.shareSummary = function() {
        const summaryContent = document.getElementById('final-summary').innerText;
        const blob = new Blob([summaryContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'surgery-decision-summary.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showNotification('Summary saved to downloads!', 'success');
    };

    // Smooth scrolling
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

// Add custom styles for the decision tool
const decisionStyles = document.createElement('style');
decisionStyles.textContent = `
    .decision-overview {
        text-align: center;
        margin-bottom: 50px;
    }

    .context-card {
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin: 20px 0;
        text-align: left;
    }

    .context-card h3 {
        color: #2c3e50;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
    }

    .context-card h3 i {
        margin-right: 10px;
        color: #3498db;
    }

    .trade-off-visual {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-top: 20px;
    }

    .trade-off-item {
        padding: 20px;
        border-radius: 8px;
        text-align: center;
    }

    .trade-off-item.risk {
        background: #fff5f5;
        border: 2px solid #e74c3c;
    }

    .trade-off-item.benefit {
        background: #f0f9ff;
        border: 2px solid #3498db;
    }

    .assessment-form {
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin: 30px 0;
    }

    .form-section {
        margin-bottom: 30px;
    }

    .form-section h3 {
        color: #2c3e50;
        margin-bottom: 20px;
        border-bottom: 2px solid #3498db;
        padding-bottom: 10px;
    }

    .form-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
    }

    .form-group {
        margin-bottom: 15px;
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
        padding: 10px 12px;
        border: 2px solid #ddd;
        border-radius: 5px;
        font-size: 14px;
        transition: border-color 0.3s ease;
    }

    .form-group input:focus,
    .form-group select:focus {
        outline: none;
        border-color: #3498db;
    }

    .assessment-actions {
        text-align: center;
        margin-top: 30px;
    }

    .risk-results {
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin: 30px 0;
        border-left: 4px solid #3498db;
    }

    .risk-header {
        text-align: center;
        margin-bottom: 20px;
    }

    .risk-percentage {
        font-size: 4rem;
        font-weight: bold;
        color: #e74c3c;
        display: block;
        margin-bottom: 10px;
    }

    .risk-level {
        font-size: 1.5rem;
        color: #2c3e50;
        font-weight: 600;
    }

    .treatment-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        gap: 30px;
        margin: 30px 0;
    }

    .treatment-card {
        background: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        overflow: hidden;
        transition: all 0.3s ease;
    }

    .treatment-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    }

    .treatment-header {
        background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
        color: white;
        padding: 20px;
        text-align: center;
    }

    .treatment-icon {
        width: 60px;
        height: 60px;
        background: rgba(255,255,255,0.2);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 15px;
        font-size: 1.5rem;
    }

    .treatment-content {
        padding: 25px;
    }

    .treatment-content h4 {
        color: #2c3e50;
        margin: 20px 0 10px 0;
    }

    .treatment-content ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .treatment-content li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
    }

    .treatment-content li:before {
        content: "•";
        color: #3498db;
        position: absolute;
        left: 0;
    }

    .pros-list .pro-item:before {
        content: "✓";
        color: #28a745;
    }

    .cons-list .con-item:before {
        content: "⚠";
        color: #dc3545;
    }

    .complication-rates {
        background: #f8f9fa;
        padding: 15px;
        border-radius: 8px;
        margin-top: 20px;
        border-left: 3px solid #ffc107;
    }

    .complication-rates h5 {
        color: #2c3e50;
        margin-bottom: 10px;
    }

    .treatment-selector {
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin: 30px 0;
        text-align: center;
    }

    .selector-buttons {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
        margin: 20px 0;
    }

    .treatment-select-btn {
        padding: 12px 20px;
        border: 2px solid #3498db;
        background: white;
        color: #3498db;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
    }

    .treatment-select-btn:hover,
    .treatment-select-btn.selected {
        background: #3498db;
        color: white;
        transform: translateY(-2px);
    }

    .selection-feedback {
        margin-top: 20px;
        padding: 20px;
        background: #e8f4f8;
        border-radius: 8px;
        border-left: 4px solid #3498db;
        display: none;
    }

    .treatment-feedback h4 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    .feedback-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin: 15px 0;
    }

    .feedback-pros,
    .feedback-cons {
        padding: 15px;
        border-radius: 8px;
    }

    .feedback-pros {
        background: #d4edda;
        border: 1px solid #c3e6cb;
    }

    .feedback-cons {
        background: #f8d7da;
        border: 1px solid #f5c6cb;
    }

    .qol-comparison {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 25px;
        margin: 30px 0;
    }

    .qol-aspect {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .qol-aspect h3 {
        color: #2c3e50;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
    }

    .qol-aspect h3 i {
        margin-right: 10px;
        color: #3498db;
    }

    .qol-options {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .qol-option {
        padding: 10px 15px;
        background: #f8f9fa;
        border-radius: 5px;
        border-left: 3px solid #3498db;
        font-size: 0.9rem;
    }

    .discussion-tools {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
        gap: 30px;
        margin: 30px 0;
    }

    .tool-section {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .tool-section h3 {
        color: #2c3e50;
        margin-bottom: 20px;
        display: flex;
        align-items: center;
    }

    .tool-section h3 i {
        margin-right: 10px;
        color: #3498db;
    }

    .questions-list {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .question-category h4 {
        color: #2c3e50;
        margin-bottom: 10px;
        border-bottom: 1px solid #eee;
        padding-bottom: 5px;
    }

    .question-category ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .question-category li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
        font-size: 0.9rem;
    }

    .question-category li:before {
        content: "?";
        color: #3498db;
        position: absolute;
        left: 0;
        font-weight: bold;
    }

    .notes-section {
        margin-top: 20px;
    }

    .notes-inputs {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .note-group {
        margin-bottom: 15px;
    }

    .note-group label {
        display: block;
        margin-bottom: 5px;
        font-weight: 600;
        color: #2c3e50;
    }

    .note-group textarea {
        width: 100%;
        padding: 12px;
        border: 2px solid #ddd;
        border-radius: 5px;
        font-family: inherit;
        font-size: 14px;
        min-height: 80px;
        resize: vertical;
        transition: border-color 0.3s ease;
    }

    .note-group textarea:focus {
        outline: none;
        border-color: #3498db;
    }

    .notes-actions {
        text-align: center;
        margin-top: 20px;
    }

    .final-summary {
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin: 30px 0;
    }

    .summary-placeholder {
        text-align: center;
        color: #7f8c8d;
        padding: 40px;
    }

    .summary-placeholder i {
        font-size: 3rem;
        margin-bottom: 15px;
        display: block;
    }

    .decision-summary-content h3 {
        color: #2c3e50;
        margin-bottom: 25px;
        text-align: center;
    }

    .summary-section {
        margin-bottom: 25px;
        padding: 20px;
        background: #f8f9fa;
        border-radius: 8px;
        border-left: 4px solid #3498db;
    }

    .summary-section h4 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    .selected-treatment {
        font-size: 1.2rem;
        font-weight: bold;
        color: #3498db;
        padding: 10px 15px;
        background: white;
        border-radius: 5px;
        display: inline-block;
    }

    .summary-actions {
        text-align: center;
        margin-top: 30px;
    }

    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    }

    .notification i {
        margin-right: 10px;
    }

    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    .modal {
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
        padding: 20px;
        border-radius: 10px;
        width: 90%;
        max-width: 700px;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @media (max-width: 768px) {
        .treatment-cards,
        .qol-comparison,
        .discussion-tools {
            grid-template-columns: 1fr;
        }

        .feedback-grid {
            grid-template-columns: 1fr;
        }

        .selector-buttons {
            flex-direction: column;
            align-items: center;
        }

        .trade-off-visual {
            grid-template-columns: 1fr;
        }

        .form-grid {
            grid-template-columns: 1fr;
        }

        .risk-percentage {
            font-size: 3rem;
        }
    }
`;
document.head.appendChild(decisionStyles);
