// Variables globales
let allFunctions = [];
let sortOrder = 'asc'; // 'asc' ou 'desc'
let darkMode = localStorage.getItem('darkMode') === 'true';

// Charger la base de données au démarrage
async function loadDatabase() {
    try {
        const response = await fetch('./database.json');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        allFunctions = data.functions;
        console.log(`✓ Base de données chargée: ${allFunctions.length} entrées`);
        populateGlossary();
    } catch (error) {
        console.error('Erreur lors du chargement de la base de données:', error);
        showError('Erreur lors du chargement de la base de données. Assurez-vous d\'ouvrir le fichier via un serveur local (python3 -m http.server)');
    }
}

// Initialiser les écouteurs d'événements
function initializeEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearBtn');
    const languageFilter = document.getElementById('languageFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortBtn = document.getElementById('sortBtn');
    const darkModeBtn = document.getElementById('darkModeBtn');

    searchInput.addEventListener('input', () => {
        clearBtn.style.display = searchInput.value ? 'block' : 'none';
        performSearch();
    });

    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        performSearch();
    });

    languageFilter.addEventListener('change', performSearch);
    categoryFilter.addEventListener('change', performSearch);

    sortBtn.addEventListener('click', () => {
        sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
        updateSortButtonText();
        performSearch();
    });

    // Dark mode toggle
    darkModeBtn.addEventListener('click', () => {
        darkMode = !darkMode;
        localStorage.setItem('darkMode', darkMode);
        applyDarkMode();
        updateDarkModeBtn();
    });

    // Permettre la recherche au démarrage
    searchInput.focus();
}

// Appliquer le dark mode
function applyDarkMode() {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
}

// Updatez le bouton dark mode
function updateDarkModeBtn() {
    const btn = document.getElementById('darkModeBtn');
    btn.textContent = darkMode ? '☀️ Clair' : '🌙 Sombre';
}

// Mettre à jour le texte du bouton de tri
function updateSortButtonText() {
    const sortBtn = document.getElementById('sortBtn');
    sortBtn.textContent = `Trier: ${sortOrder === 'asc' ? 'A-Z' : 'Z-A'} ${sortOrder === 'asc' ? '↓' : '↑'}`;
}

// Effectuer la recherche et le filtrage
function performSearch() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const languageFilter = document.getElementById('languageFilter').value;
    const categoryFilter = document.getElementById('categoryFilter').value;

    // Filtrer les résultats
    let results = allFunctions.filter(func => {
        const matchesSearch = searchInput === '' || 
                             func.name.toLowerCase().includes(searchInput) ||
                             func.description.toLowerCase().includes(searchInput) ||
                             func.example.toLowerCase().includes(searchInput);
        
        const matchesLanguage = languageFilter === '' || func.language === languageFilter;
        const matchesCategory = categoryFilter === '' || func.category === categoryFilter;

        return matchesSearch && matchesLanguage && matchesCategory;
    });

    // Trier les résultats
    results.sort((a, b) => {
        const nameCompare = a.name.localeCompare(b.name);
        return sortOrder === 'asc' ? nameCompare : -nameCompare;
    });

    // Afficher les résultats
    displayResults(results, searchInput);

    // Mettre à jour le compteur
    updateResultCount(results.length);
}

// Afficher les résultats
function displayResults(results, searchTerm) {
    const resultsContainer = document.getElementById('results');

    if (results.length === 0) {
        if (searchTerm === '') {
            resultsContainer.innerHTML = `
                <div class="empty-state">
                    <p>📝 Entrez un terme de recherche pour commencer</p>
                </div>
            `;
        } else {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <h3>❌ Aucun résultat trouvé</h3>
                    <p>Essayez une autre recherche ou vérifiez votre orthographe</p>
                </div>
            `;
        }
        return;
    }

    resultsContainer.innerHTML = results.map(func => createResultCard(func, searchTerm)).join('');
}

// Créer une carte de résultat
function createResultCard(func, searchTerm) {
    // Mettre en évidence le terme de recherche
    const highlightedName = highlightText(func.name, searchTerm);
    const highlightedDesc = highlightText(func.description, searchTerm);
    const highlightedExample = highlightText(func.example, searchTerm);
    const highlightedSyntax = highlightText(func.syntax, searchTerm);

    return `
        <div class="result-card">
            <div class="result-header">
                <h2 class="result-title">${highlightedName}</h2>
                <div class="result-meta">
                    <span class="badge badge-language">⚙️ ${func.language}</span>
                    <span class="badge badge-category">📂 ${func.category}</span>
                </div>
            </div>
            <p class="result-description">${highlightedDesc}</p>
            <span class="code-label">Syntaxe:</span>
            <div class="code-block">${highlightedSyntax}</div>
            <span class="code-label">Exemple:</span>
            <div class="code-block">${highlightedExample}</div>
        </div>
    `;
}

// Mettre en évidence le texte de recherche
function highlightText(text, searchTerm) {
    if (!searchTerm) return escapeHtml(text);
    
    const regex = new RegExp(`(${escapeRegex(searchTerm)})`, 'gi');
    return escapeHtml(text).replace(regex, '<span class="highlight">$1</span>');
}

// Échapper les caractères spéciaux pour regex
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Échapper les caractères HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Mettre à jour le compteur de résultats
function updateResultCount(count) {
    const resultCount = document.getElementById('resultCount');
    const countText = count === 0 ? 'Aucun' : count;
    const resultLabel = count === 1 ? 'résultat' : 'résultats';
    resultCount.textContent = `${countText} ${resultLabel}`;
}

// Afficher une erreur
function showError(message) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = `
        <div class="no-results">
            <h3>⚠️ Erreur</h3>
            <p>${message}</p>
        </div>
    `;
}

// Initialiser l'application au chargement
document.addEventListener('DOMContentLoaded', async () => {
    applyDarkMode();
    await loadDatabase();
    initializeEventListeners();
    updateSortButtonText();
    updateDarkModeBtn();
});

// Remplir le glossaire
function populateGlossary() {
    const glossaryContent = document.getElementById('glossaryContent');
    
    // Grouper par première lettre
    const grouped = {};
    allFunctions.forEach(func => {
        const letter = func.name.charAt(0).toUpperCase();
        if (!grouped[letter]) grouped[letter] = [];
        grouped[letter].push(func);
    });

    const letters = Object.keys(grouped).sort();
    let html = '';

    letters.forEach(letter => {
        html += `<div class="glossary-letter">
            <h3 class="glossary-letter-title">${letter}</h3>
            <div class="glossary-items">`;
        
        grouped[letter].forEach(func => {
            html += `<div class="glossary-item" onclick="searchByFunction('${func.name}')">
                <span class="glossary-name">${func.name}</span>
                <span class="glossary-lang">${func.language}</span>
            </div>`;
        });
        
        html += `</div></div>`;
    });

    glossaryContent.innerHTML = html;
}

// Chercher par fonction depuis le glossaire
function searchByFunction(funcName) {
    document.getElementById('searchInput').value = funcName;
    document.getElementById('clearBtn').style.display = 'block';
    performSearch();
    document.getElementById('searchInput').focus();
}
