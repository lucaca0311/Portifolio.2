// Matrix Rain Effect
function createMatrixRain() {
    const matrixContainer = document.getElementById('matrix-bg');
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+-=[]{}|;:,.<>?';
    const columns = Math.floor(window.innerWidth / 20);

    for (let i = 0; i < columns; i++) {
        const column = document.createElement('div');
        column.className = 'matrix-column';
        column.style.left = i * 20 + 'px';
        column.style.animationDuration = Math.random() * 3 + 2 + 's';
        column.style.animationDelay = Math.random() * 2 + 's';

        // Create characters for this column
        const charsInColumn = Math.floor(Math.random() * 20) + 10;
        for (let j = 0; j < charsInColumn; j++) {
            const char = document.createElement('span');
            char.className = 'matrix-char';
            char.textContent = characters[Math.floor(Math.random() * characters.length)];
            char.style.animationDelay = Math.random() * 2 + 's';
            column.appendChild(char);
        }

        matrixContainer.appendChild(column);
    }

    // Change characters randomly
    setInterval(() => {
        const allChars = document.querySelectorAll('.matrix-char');
        const randomChar = allChars[Math.floor(Math.random() * allChars.length)];
        if (randomChar) {
            randomChar.textContent = characters[Math.floor(Math.random() * characters.length)];
        }
    }, 100);
}

// Navbar Scroll Effect
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Smooth Scrolling
function handleSmoothScroll() {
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
}

// Scroll Animations
function handleScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Typing Effect for Hero Title
function createTypingEffect() {
    const title = document.querySelector('.hero h1');
    const text = title.textContent;
    title.textContent = '';
    title.style.borderRight = '3px solid #00ff88';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                title.style.borderRight = 'none';
            }, 1000);
        }
    };
    
    // Start typing effect after a delay
    setTimeout(typeWriter, 1000);
}

// Matrix Rain Resize Handler
function handleResize() {
    const matrixContainer = document.getElementById('matrix-bg');
    const newColumns = Math.floor(window.innerWidth / 20);
    const currentColumns = matrixContainer.children.length;
    
    if (newColumns > currentColumns) {
        // Add more columns
        for (let i = currentColumns; i < newColumns; i++) {
            const column = document.createElement('div');
            column.className = 