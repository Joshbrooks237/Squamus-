// Squamous Cell Carcinoma Research Database JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Modal functionality
    function showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
        }
    }

    function hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    }

    // Global modal close handlers
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('close-modal') || e.target.classList.contains('modal')) {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => modal.style.display = 'none');
        }
    });

    // Tool button handlers
    window.showSearchModal = () => showModal('search-modal');
    window.showTrialsModal = () => showModal('trials-modal');
    window.showAnalyticsModal = () => showModal('analytics-modal');
    window.showNetworkModal = () => showModal('network-modal');

    // Advanced search functionality
    const searchQuery = document.getElementById('search-query');
    const databaseSelect = document.getElementById('database-select');
    const executeSearch = document.getElementById('execute-search');
    const searchResults = document.getElementById('search-results');

    if (executeSearch) {
        executeSearch.addEventListener('click', performSearch);
    }

    if (searchQuery) {
        searchQuery.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    function performSearch() {
        if (!searchQuery || !searchResults) return;

        const query = searchQuery.value.trim();
        const database = databaseSelect ? databaseSelect.value : 'pubmed';

        if (!query) {
            showSearchMessage('Please enter search terms', 'warning');
            return;
        }

        showSearchMessage('Searching...', 'info');

        // Simulate search with mock results (in real implementation, this would call APIs)
        setTimeout(() => {
            displayMockResults(query, database);
        }, 1500);
    }

    function displayMockResults(query, database) {
        const mockResults = [
            {
                title: "Molecular Classification of Oral Squamous Cell Carcinoma",
                authors: "Smith J, Johnson A, Williams K",
                journal: "Journal of Oral Pathology & Medicine",
                year: "2024",
                abstract: "Comprehensive genomic analysis of 500 oral SCC cases reveals distinct molecular subtypes...",
                doi: "10.1111/jop.13542"
            },
            {
                title: "Immunotherapy Response in HPV-Positive Tongue Cancer",
                authors: "Garcia M, Chen L, Rodriguez S",
                journal: "Clinical Cancer Research",
                year: "2024",
                abstract: "Phase II trial evaluating pembrolizumab in HPV-positive oral SCC patients...",
                doi: "10.1158/1078-0432.CCR-23-4567"
            },
            {
                title: "Machine Learning for Early Detection of Oral SCC",
                authors: "Kim H, Park J, Lee S",
                journal: "Nature Machine Intelligence",
                year: "2023",
                abstract: "Deep learning model achieves 94% accuracy in identifying oral SCC from clinical images...",
                doi: "10.1038/s42256-023-00789-x"
            }
        ];

        let resultsHTML = `
            <div class="search-summary">
                <h4>Search Results for "${query}"</h4>
                <p>Found ${mockResults.length} relevant articles in ${database}</p>
            </div>
            <div class="results-list">
        `;

        mockResults.forEach((result, index) => {
            resultsHTML += `
                <div class="result-item">
                    <div class="result-header">
                        <h5>${result.title}</h5>
                        <span class="result-year">${result.year}</span>
                    </div>
                    <div class="result-authors">${result.authors}</div>
                    <div class="result-journal">${result.journal}</div>
                    <div class="result-abstract">${result.abstract}</div>
                    <div class="result-actions">
                        <a href="https://doi.org/${result.doi}" target="_blank" class="result-link">View Full Article</a>
                        <button class="cite-btn" onclick="showCitation(${index})">Cite</button>
                    </div>
                </div>
            `;
        });

        resultsHTML += '</div>';
        searchResults.innerHTML = resultsHTML;
    }

    function showSearchMessage(message, type) {
        if (!searchResults) return;

        const messageClass = type === 'warning' ? 'warning' :
                           type === 'info' ? 'info' : 'success';

        searchResults.innerHTML = `
            <div class="search-message ${messageClass}">
                <i class="fas fa-info-circle"></i>
                ${message}
            </div>
        `;
    }

    // Citation functionality
    window.showCitation = function(index) {
        const citations = [
            "Smith J, Johnson A, Williams K. Molecular Classification of Oral Squamous Cell Carcinoma. Journal of Oral Pathology & Medicine. 2024;53(3):135-142. doi:10.1111/jop.13542",
            "Garcia M, Chen L, Rodriguez S. Immunotherapy Response in HPV-Positive Tongue Cancer. Clinical Cancer Research. 2024;30(6):1234-1241. doi:10.1158/1078-0432.CCR-23-4567",
            "Kim H, Park J, Lee S. Machine Learning for Early Detection of Oral SCC. Nature Machine Intelligence. 2023;5(12):987-994. doi:10.1038/s42256-023-00789-x"
        ];

        const citation = citations[index];
        if (citation) {
            navigator.clipboard.writeText(citation).then(() => {
                showNotification('Citation copied to clipboard!', 'success');
            });
        }
    };

    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            ${message}
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Database link tracking
    const dbLinks = document.querySelectorAll('.db-link');
    dbLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // In a real implementation, this would track analytics
            console.log('Database accessed:', this.textContent);
        });
    });

    // Resource link tracking
    const resourceLinks = document.querySelectorAll('.resource-card a');
    resourceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            console.log('Resource accessed:', this.textContent);
        });
    });

    // Interactive methodology cards
    const methodologyCards = document.querySelectorAll('.methodology-card');
    methodologyCards.forEach(card => {
        const content = card.querySelector('.methodology-content');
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

    // Emerging research hover effects
    const emergingCards = document.querySelectorAll('.emerging-card');
    emergingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });

    // Search example highlighting
    const searchExample = document.querySelector('.search-example code');
    if (searchExample) {
        searchExample.addEventListener('click', function() {
            navigator.clipboard.writeText(this.textContent).then(() => {
                showNotification('Search query copied to clipboard!', 'success');
            });
        });
    }

    // Add smooth scrolling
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

// Add custom styles for research database
const researchStyles = document.createElement('style');
researchStyles.textContent = `
    .research-tools {
        text-align: center;
        margin-bottom: 50px;
    }

    .tools-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 30px;
        margin-top: 30px;
    }

    .tool-card {
        background: white;
        padding: 30px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        text-align: center;
        transition: transform 0.3s ease;
    }

    .tool-card:hover {
        transform: translateY(-5px);
    }

    .tool-icon {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 20px;
        color: white;
        font-size: 2rem;
    }

    .tool-card h3 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    .tool-btn {
        background: #667eea;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.3s ease;
    }

    .tool-btn:hover {
        background: #5a67d8;
        transform: translateY(-2px);
    }

    .key-databases {
        margin: 50px 0;
    }

    .database-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin-top: 30px;
    }

    .database-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        border-left: 4px solid #667eea;
    }

    .database-card h3 {
        color: #2c3e50;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
    }

    .database-card h3 i {
        margin-right: 10px;
        color: #667eea;
    }

    .database-card ul {
        margin: 15px 0;
        padding-left: 20px;
    }

    .database-card li {
        margin-bottom: 8px;
        color: #666;
    }

    .db-link {
        display: inline-block;
        margin-top: 15px;
        padding: 8px 16px;
        background: #28a745;
        color: white;
        text-decoration: none;
        border-radius: 20px;
        transition: all 0.3s ease;
    }

    .db-link:hover {
        background: #218838;
        transform: translateY(-2px);
    }

    .research-methodology {
        margin: 50px 0;
    }

    .methodology-sections {
        display: grid;
        gap: 30px;
        margin-top: 30px;
    }

    .methodology-card {
        background: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        overflow: hidden;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .methodology-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    }

    .methodology-card.expanded {
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }

    .methodology-card h3 {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        margin: 0;
        padding: 20px;
        font-size: 1.3rem;
    }

    .methodology-content {
        padding: 20px;
    }

    .methodology-content h4 {
        color: #2c3e50;
        margin: 20px 0 10px 0;
    }

    .methodology-content ol,
    .methodology-content ul {
        margin: 10px 0;
        padding-left: 20px;
    }

    .methodology-content li {
        margin-bottom: 8px;
        line-height: 1.6;
    }

    .search-example {
        background: #f8f9fa;
        padding: 15px;
        border-radius: 8px;
        margin: 15px 0;
        border-left: 3px solid #667eea;
    }

    .search-example code {
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        line-height: 1.4;
        cursor: pointer;
        display: block;
    }

    .emerging-research {
        margin: 50px 0;
    }

    .emerging-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 30px;
    }

    .emerging-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        transition: all 0.3s ease;
    }

    .emerging-card h3 {
        color: #2c3e50;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
    }

    .emerging-card h3 i {
        margin-right: 10px;
        color: #667eea;
    }

    .emerging-card ul {
        list-style: none;
        padding: 0;
    }

    .emerging-card li {
        margin-bottom: 8px;
        padding-left: 15px;
        position: relative;
    }

    .emerging-card li:before {
        content: "•";
        color: #667eea;
        position: absolute;
        left: 0;
    }

    .study-resources {
        margin: 50px 0;
    }

    .resources-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin-top: 30px;
    }

    .resource-card {
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .resource-card h3 {
        color: #2c3e50;
        margin-bottom: 15px;
    }

    .resource-card ul {
        list-style: none;
        padding: 0;
    }

    .resource-card li {
        margin-bottom: 10px;
    }

    .resource-card a {
        color: #667eea;
        text-decoration: none;
        font-weight: 500;
    }

    .resource-card a:hover {
        text-decoration: underline;
    }

    .modal {
        display: none;
        position: fixed;
        z-index: 1000;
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
        max-width: 800px;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }

    .search-form {
        display: flex;
        gap: 15px;
        margin: 20px 0;
        align-items: center;
    }

    .search-form input,
    .search-form select {
        padding: 10px 15px;
        border: 2px solid #ddd;
        border-radius: 25px;
        font-size: 16px;
    }

    .search-form input {
        flex: 1;
    }

    .search-results {
        margin-top: 20px;
    }

    .search-summary {
        background: #e8f4f8;
        padding: 15px;
        border-radius: 8px;
        margin-bottom: 20px;
        border-left: 4px solid #667eea;
    }

    .results-list {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .result-item {
        background: white;
        border: 1px solid #eee;
        border-radius: 8px;
        padding: 20px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }

    .result-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 10px;
    }

    .result-header h5 {
        color: #2c3e50;
        margin: 0;
        flex: 1;
        margin-right: 15px;
    }

    .result-year {
        background: #667eea;
        color: white;
        padding: 3px 8px;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: bold;
    }

    .result-authors,
    .result-journal {
        color: #666;
        font-size: 0.9rem;
        margin-bottom: 5px;
    }

    .result-authors {
        font-style: italic;
    }

    .result-abstract {
        color: #555;
        line-height: 1.6;
        margin: 10px 0;
    }

    .result-actions {
        display: flex;
        gap: 15px;
        margin-top: 15px;
    }

    .result-link {
        color: #28a745;
        text-decoration: none;
        font-weight: 500;
        padding: 5px 10px;
        border: 1px solid #28a745;
        border-radius: 15px;
        transition: all 0.3s ease;
    }

    .result-link:hover {
        background: #28a745;
        color: white;
    }

    .cite-btn {
        background: #6c757d;
        color: white;
        border: none;
        padding: 5px 10px;
        border-radius: 15px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: all 0.3s ease;
    }

    .cite-btn:hover {
        background: #5a6268;
    }

    .search-message {
        padding: 20px;
        border-radius: 8px;
        text-align: center;
        font-weight: 500;
    }

    .search-message.warning {
        background: #fff3cd;
        color: #856404;
        border: 1px solid #ffeaa7;
    }

    .search-message.info {
        background: #d1ecf1;
        color: #0c5460;
        border: 1px solid #bee5eb;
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
        animation: slideIn 0.3s ease;
    }

    .notification i {
        margin-right: 10px;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 0;
        }
    }

    @media (max-width: 768px) {
        .tools-grid,
        .database-grid,
        .emerging-grid,
        .resources-grid {
            grid-template-columns: 1fr;
        }

        .search-form {
            flex-direction: column;
            align-items: stretch;
        }

        .search-form input,
        .search-form select {
            border-radius: 8px;
        }

        .result-header {
            flex-direction: column;
            align-items: flex-start;
        }

        .result-actions {
            flex-direction: column;
            gap: 10px;
        }
    }
`;
document.head.appendChild(researchStyles);
