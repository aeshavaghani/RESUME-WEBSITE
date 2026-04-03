// Projects Page JavaScript

// Filter functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card-detailed');

// Initialize filter
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active state
    filterButtons[0].classList.add('active');
    showAllProjects();
});

// Filter button click handlers
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        filterProjects(filter);
    });
});

function filterProjects(category) {
    projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            showCard(card);
        } else {
            hideCard(card);
        }
    });
    
    // Check if any projects are visible
    const visibleCards = document.querySelectorAll('.project-card-detailed.visible');
    if (visibleCards.length === 0) {
        showNoResults();
    } else {
        hideNoResults();
    }
}

function showCard(card) {
    card.classList.remove('hidden');
    card.classList.add('visible');
    setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
    }, 10);
}

function hideCard(card) {
    card.style.opacity = '0';
    card.style.transform = 'scale(0.8)';
    setTimeout(() => {
        card.classList.add('hidden');
        card.classList.remove('visible');
    }, 300);
}

function showAllProjects() {
    projectCards.forEach(card => {
        showCard(card);
    });
}

function showNoResults() {
    // Check if no results message already exists
    let noResultsMsg = document.querySelector('.no-results');
    if (!noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.className = 'no-results';
        noResultsMsg.innerHTML = `
            <div class="no-results-content">
                <i class="fas fa-search"></i>
                <h3>No projects found</h3>
                <p>Try selecting a different filter category</p>
            </div>
        `;
        noResultsMsg.style.cssText = `
            grid-column: 1 / -1;
            text-align: center;
            padding: 60px 20px;
            color: var(--text-secondary);
        `;
        
        const noResultsContent = noResultsMsg.querySelector('.no-results-content');
        noResultsContent.style.cssText = `
            max-width: 400px;
            margin: 0 auto;
        `;
        
        const icon = noResultsMsg.querySelector('i');
        icon.style.cssText = `
            font-size: 3rem;
            color: var(--primary-color);
            margin-bottom: 20px;
        `;
        
        const heading = noResultsMsg.querySelector('h3');
        heading.style.cssText = `
            font-size: 1.5rem;
            margin-bottom: 10px;
            color: var(--text-primary);
        `;
        
        const paragraph = noResultsMsg.querySelector('p');
        paragraph.style.cssText = `
            font-size: 1rem;
            line-height: 1.6;
        `;
        
        document.querySelector('.projects-grid-detailed').appendChild(noResultsMsg);
    }
}

function hideNoResults() {
    const noResultsMsg = document.querySelector('.no-results');
    if (noResultsMsg) {
        noResultsMsg.remove();
    }
}

// Project details button functionality
const detailsButtons = document.querySelectorAll('.project-details-btn');
detailsButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.project-card-detailed');
        toggleProjectDetails(card);
    });
});

function toggleProjectDetails(card) {
    const features = card.querySelector('.project-features');
    const techStack = card.querySelector('.project-tech-stack');
    const highlights = card.querySelector('.project-highlights');
    const button = card.querySelector('.project-details-btn');
    
    if (features.style.display === 'none') {
        // Show details
        features.style.display = 'block';
        techStack.style.display = 'block';
        highlights.style.display = 'grid';
        button.innerHTML = '<i class="fas fa-info-circle"></i> Less Details';
        
        // Animate the reveal
        animateElementReveal(features);
        animateElementReveal(techStack);
        animateElementReveal(highlights);
    } else {
        // Hide details
        features.style.display = 'none';
        techStack.style.display = 'none';
        highlights.style.display = 'none';
        button.innerHTML = '<i class="fas fa-info-circle"></i> More Details';
    }
}

function animateElementReveal(element) {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        element.style.transition = 'all 0.5s ease';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    }, 10);
}

// Search functionality (bonus feature)
function addSearchFunctionality() {
    const projectsShowcase = document.querySelector('.projects-showcase .container');
    const searchSection = document.createElement('div');
    searchSection.className = 'search-section';
    searchSection.innerHTML = `
        <div class="search-container">
            <i class="fas fa-search"></i>
            <input type="text" id="projectSearch" placeholder="Search projects by title, description, or technology...">
            <button id="clearSearch" class="clear-search-btn">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    searchSection.style.cssText = `
        margin-bottom: 40px;
        text-align: center;
    `;
    
    const searchContainer = searchSection.querySelector('.search-container');
    searchContainer.style.cssText = `
        position: relative;
        max-width: 600px;
        margin: 0 auto;
    `;
    
    const searchIcon = searchSection.querySelector('i');
    searchIcon.style.cssText = `
        position: absolute;
        left: 20px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-secondary);
        font-size: 1.2rem;
    `;
    
    const searchInput = searchSection.querySelector('#projectSearch');
    searchInput.style.cssText = `
        width: 100%;
        padding: 15px 50px 15px 50px;
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        border-radius: 25px;
        color: var(--text-primary);
        font-family: 'Poppins', sans-serif;
        font-size: 16px;
        transition: all 0.3s ease;
    `;
    
    const clearBtn = searchSection.querySelector('#clearSearch');
    clearBtn.style.cssText = `
        position: absolute;
        right: 15px;
        top: 50%;
        transform: translateY(-50%);
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        font-size: 1.2rem;
        padding: 5px;
        border-radius: 50%;
        transition: all 0.3s ease;
        display: none;
    `;
    
    // Insert search section before projects grid
    const projectsGrid = document.querySelector('.projects-grid-detailed');
    projectsShowcase.insertBefore(searchSection, projectsGrid);
    
    // Search functionality
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        // Show/hide clear button
        if (searchTerm) {
            clearBtn.style.display = 'block';
        } else {
            clearBtn.style.display = 'none';
        }
        
        // Debounce search
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(searchTerm);
        }, 300);
    });
    
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        showAllProjects();
    });
    
    // Search input focus effect
    searchInput.addEventListener('focus', () => {
        searchInput.style.borderColor = 'var(--primary-color)';
        searchInput.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
    });
    
    searchInput.addEventListener('blur', () => {
        searchInput.style.borderColor = 'var(--border-color)';
        searchInput.style.boxShadow = 'none';
    });
}

function performSearch(searchTerm) {
    let hasResults = false;
    
    projectCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('.project-description').textContent.toLowerCase();
        const techTags = Array.from(card.querySelectorAll('.tech-tag')).map(tag => tag.textContent.toLowerCase());
        const features = Array.from(card.querySelectorAll('.project-features li')).map(li => li.textContent.toLowerCase());
        
        const searchableText = [title, description, ...techTags, ...features].join(' ');
        
        if (searchableText.includes(searchTerm)) {
            showCard(card);
            hasResults = true;
        } else {
            hideCard(card);
        }
    });
    
    if (!hasResults) {
        showNoResults();
    } else {
        hideNoResults();
    }
}

// Initialize search functionality
addSearchFunctionality();

// Smooth scroll for navigation links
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

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all project cards
projectCards.forEach(card => {
    projectObserver.observe(card);
});

// Add animation class
const style = document.createElement('style');
style.textContent = `
    .project-card-detailed.animate-in {
        animation: slideInUp 0.6s ease-out;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Clear search if active
        const searchInput = document.getElementById('projectSearch');
        if (searchInput && document.activeElement === searchInput) {
            searchInput.value = '';
            searchInput.blur();
            showAllProjects();
        }
    }
});

// Print functionality
function addPrintButton() {
    const header = document.querySelector('.projects-header-content');
    const printBtn = document.createElement('button');
    printBtn.className = 'print-btn';
    printBtn.innerHTML = '<i class="fas fa-print"></i> Print Projects';
    printBtn.style.cssText = `
        margin-top: 30px;
        padding: 12px 25px;
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        border-radius: 25px;
        color: var(--text-primary);
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 14px;
    `;
    
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    printBtn.addEventListener('mouseenter', () => {
        printBtn.style.borderColor = 'var(--primary-color)';
        printBtn.style.color = 'var(--primary-color)';
    });
    
    printBtn.addEventListener('mouseleave', () => {
        printBtn.style.borderColor = 'var(--border-color)';
        printBtn.style.color = 'var(--text-primary)';
    });
    
    header.appendChild(printBtn);
}

addPrintButton();

// Initialize project details state (hide by default for cleaner look)
document.addEventListener('DOMContentLoaded', () => {
    projectCards.forEach(card => {
        const features = card.querySelector('.project-features');
        const techStack = card.querySelector('.project-tech-stack');
        const highlights = card.querySelector('.project-highlights');
        
        // Initially hide detailed sections
        features.style.display = 'none';
        techStack.style.display = 'none';
        highlights.style.display = 'none';
    });
});

console.log('%c🚀 Projects page loaded successfully!', 'color: #ff6b35; font-size: 16px; font-weight: bold;');
