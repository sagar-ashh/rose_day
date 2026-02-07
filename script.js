document.addEventListener('DOMContentLoaded', () => {
    const petalContainer = document.getElementById('petal-container');
    const giftBtn = document.getElementById('gift-btn');
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-btn');
    const roseGrid = document.getElementById('rose-grid');

    // Petal Fall Effect
    function createPetal() {
        if (!petalContainer) return;
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        const size = Math.random() * 15 + 10 + 'px';
        petal.style.width = size;
        petal.style.height = size;
        
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.animationDuration = Math.random() * 3 + 4 + 's';
        petal.style.opacity = Math.random() * 0.5 + 0.3;
        
        // Random petal color shades
        const colors = ['#ffc0cb', '#ffb6c1', '#ff69b4', '#db7093'];
        petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        petal.style.animation = `fall ${petal.style.animationDuration} linear forwards`;
        
        petalContainer.appendChild(petal);
        
        setTimeout(() => {
            petal.remove();
        }, parseFloat(petal.style.animationDuration) * 1000);
    }

    setInterval(createPetal, 300);

    // Gift Rose Feature
    const roses = [
        { type: 'Red Rose', meaning: 'Love & Passion', emoji: '🌹' },
        { type: 'Yellow Rose', meaning: 'Friendship & Joy', emoji: '💛' },
        { type: 'Pink Rose', meaning: 'Grace & Gratitude', emoji: '🌸' },
        { type: 'White Rose', meaning: 'Purity & Innocence', emoji: '🤍' },
        { type: 'Orange Rose', meaning: 'Enthusiasm & Desire', emoji: '🧡' }
    ];

    giftBtn.addEventListener('click', () => {
        const randomRose = roses[Math.floor(Math.random() * roses.length)];
        
        modalBody.innerHTML = `
            <div class="rose-icon" style="font-size: 6rem;">${randomRose.emoji}</div>
            <h2 style="color: var(--accent-gold); margin-bottom: 1rem;">You received a ${randomRose.type}!</h2>
            <p style="font-size: 1.2rem; font-style: italic;">"${randomRose.meaning}"</p>
            <p style="margin-top: 2rem;">May your day bloom with happiness!</p>
        `;
        
        modal.classList.add('active');
        
        // Add to grid
        addRoseToGrid(randomRose);
    });

    function addRoseToGrid(rose) {
        const card = document.createElement('div');
        card.classList.add('glass-card', 'rose-card');
        card.innerHTML = `
            <div class="emoji">${rose.emoji}</div>
            <h3>${rose.type}</h3>
            <p>${rose.meaning}</p>
        `;
        roseGrid.prepend(card);
    }

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});
