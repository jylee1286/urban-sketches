// ===== STORY DATA =====
const stories = [
    {
        id: 1,
        title: "Coffee Shops as Third Places",
        category: "culture",
        excerpt: "How neighborhood cafes become essential gathering spaces in urban communities.",
        author: "Sarah Kim",
        date: "Jan 28, 2026",
        gradient: "linear-gradient(135deg, #4A7C7E 0%, #6B9B9D 100%)"
    },
    {
        id: 2,
        title: "The 6 AM Subway Commute",
        category: "people",
        excerpt: "Portraits of early morning riders and the quiet energy of the city waking up.",
        author: "Marcus Chen",
        date: "Jan 27, 2026",
        gradient: "linear-gradient(135deg, #C4905A 0%, #D4A574 100%)"
    },
    {
        id: 3,
        title: "Brutalist Buildings of the Financial District",
        category: "architecture",
        excerpt: "Exploring the controversial concrete monuments that define downtown skylines.",
        author: "Elena Rodriguez",
        date: "Jan 25, 2026",
        gradient: "linear-gradient(135deg, #5C3A51 0%, #8B6878 100%)"
    },
    {
        id: 4,
        title: "Street Food Evolution",
        category: "food",
        excerpt: "From food carts to Instagram destinations: the changing face of street dining.",
        author: "Marcus Chen",
        date: "Jan 23, 2026",
        gradient: "linear-gradient(135deg, #D46A4E 0%, #E8896E 100%)"
    },
    {
        id: 5,
        title: "Capturing Light in Narrow Streets",
        category: "photography",
        excerpt: "Technical and creative approaches to photographing tight urban spaces.",
        author: "Sarah Kim",
        date: "Jan 21, 2026",
        gradient: "linear-gradient(135deg, #9B6B4A 0%, #B58765 100%)"
    },
    {
        id: 6,
        title: "The Last Video Rental Shop",
        category: "culture",
        excerpt: "A conversation with the owner keeping analog media alive in the streaming age.",
        author: "Elena Rodriguez",
        date: "Jan 19, 2026",
        gradient: "linear-gradient(135deg, #6A5D7B 0%, #8B7E9C 100%)"
    },
    {
        id: 7,
        title: "Chinatown's Architectural Heritage",
        category: "architecture",
        excerpt: "Preserving historic buildings while neighborhoods rapidly transform.",
        author: "Elena Rodriguez",
        date: "Jan 17, 2026",
        gradient: "linear-gradient(135deg, #5C3A51 0%, #8B6878 100%)"
    },
    {
        id: 8,
        title: "Night Market Chronicles",
        category: "food",
        excerpt: "The sensory overload and cultural melting pot of after-dark food markets.",
        author: "Marcus Chen",
        date: "Jan 15, 2026",
        gradient: "linear-gradient(135deg, #C4905A 0%, #D4A574 100%)"
    },
    {
        id: 9,
        title: "Street Musicians of Washington Square",
        category: "people",
        excerpt: "The performers who soundtrack New York's most iconic public space.",
        author: "Sarah Kim",
        date: "Jan 13, 2026",
        gradient: "linear-gradient(135deg, #4A7C7E 0%, #6B9B9D 100%)"
    }
];

// ===== STATE =====
let currentFilter = 'all';

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderStories();
    setupEventListeners();
    observeStories();
});

// ===== RENDER STORIES =====
function renderStories(filter = 'all') {
    const grid = document.getElementById('storiesGrid');
    const filteredStories = filter === 'all' 
        ? stories 
        : stories.filter(s => s.category === filter);
    
    grid.innerHTML = filteredStories.map(story => `
        <article class="story-card" data-category="${story.category}">
            <div class="card-image" style="background: ${story.gradient};"></div>
            <div class="card-content">
                <span class="card-category">${story.category}</span>
                <h3 class="card-title">${story.title}</h3>
                <p class="card-excerpt">${story.excerpt}</p>
                <div class="card-meta">
                    <span class="author">${story.author}</span>
                    <span class="date">${story.date}</span>
                </div>
            </div>
        </article>
    `).join('');
    
    // Re-observe after rendering
    setTimeout(observeStories, 50);
}

// ===== CATEGORY FILTER =====
function setupEventListeners() {
    document.querySelectorAll('.category-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            const category = pill.dataset.category;
            renderStories(category);
        });
    });
    
    // Newsletter form
    document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.querySelector('.newsletter-input');
        const button = document.querySelector('.newsletter-button');
        
        button.textContent = 'Subscribed!';
        button.style.background = '#6B9B9D';
        input.disabled = true;
        
        setTimeout(() => {
            button.textContent = 'Subscribe';
            button.style.background = 'white';
            input.disabled = false;
            input.value = '';
        }, 3000);
    });
}

// ===== INTERSECTION OBSERVER FOR STORY CARDS =====
function observeStories() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.story-card').forEach(card => {
        observer.observe(card);
    });
}

// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < 500) {
        hero.style.transform = `translateY(${scrolled * 0.2}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
    }
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || !href) return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== BENTO CARD ANIMATIONS =====
const bentoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 150);
            bentoObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.bento-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    bentoObserver.observe(card);
});

// ===== AUTHOR CARDS ANIMATION =====
const authorObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 200);
            authorObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.author-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateX(-30px)';
    card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    authorObserver.observe(card);
});

// ===== CONSOLE BRANDING =====
console.log('%c Urban Sketches ', 'background: #5C3A51; color: white; font-size: 16px; padding: 10px; font-family: "Lora", serif;');
console.log('Stories from the city 🏙️');
