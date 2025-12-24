// Основные элементы
const santa = document.getElementById('santa');
const santaSound = document.getElementById('santaSound');
const resetBtn = document.getElementById('resetBtn');
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');

// Настройка холста
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Массив частиц фейерверка
let particles = [];

// Клик по Санте
santa.addEventListener('click', function(e) {
    // Звук
    santaSound.currentTime = 0;
    santaSound.play();
    
    // Фейерверк в месте клика
    createFirework(e.clientX, e.clientY);
    
    // Лёгкая анимация Санты
    santa.style.transform = 'scale(0.95)';
    setTimeout(() => {
        santa.style.transform = 'scale(1)';
    }, 200);
});

// Система частиц (фейерверк)
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 5 + 2;
        this.speedX = Math.random() * 6 - 3;
        this.speedY = Math.random() * 6 - 3;
        this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
        this.life = 50; // "Жизнь" частицы
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
        this.size *= 0.97;
    }
    
    draw() {
        ctx.save();
        ctx.globalAlpha = this.life / 50;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// Создание фейерверка
function createFirework(x, y) {
    for (let i = 0; i < 30; i++) {
        particles.push(new Particle(x, y));
    }
}

// Обработка частиц
function handleParticles() {
    // Очищаем холст
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Обновляем и рисуем частицы
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        // Удаляем "мёртвые" частицы
        if (particles[i].life <= 0 || particles[i].size <= 0.5) {
            particles.splice(i, 1);
            i--;
        }
    }
}

// Анимация
function animate() {
    handleParticles();
    requestAnimationFrame(animate);
}

// Кнопка очистки
resetBtn.addEventListener('click', function() {
    particles = []; // Просто очищаем массив частиц
});

// При изменении размера окна
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Запускаем анимацию
animate();

// Сообщение в консоль
console.log('🎅 Кликай на Санту!');