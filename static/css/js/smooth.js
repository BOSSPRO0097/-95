// МАТРИЦА
const matrixCanvas = document.getElementById('matrix');
if (matrixCanvas) {
    const ctx = matrixCanvas.getContext('2d');
    function resizeMatrix() { matrixCanvas.width = window.innerWidth; matrixCanvas.height = window.innerHeight; }
    resizeMatrix(); window.addEventListener('resize', resizeMatrix);
    const chars = '0123456789ABCDEF';
    const drops = Array(Math.floor(matrixCanvas.width / 16)).fill(1);
    setInterval(() => {
        ctx.fillStyle = 'rgba(0,0,0,0.04)'; ctx.fillRect(0,0,matrixCanvas.width,matrixCanvas.height);
        ctx.fillStyle = '#0f0'; ctx.font = '12px monospace';
        for (let i = 0; i < drops.length; i++) {
            ctx.fillText(chars[Math.floor(Math.random()*chars.length)], i*16, drops[i]*16);
            if (drops[i]*16 > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }, 50);
}

// ЧАСТИЦЫ
const particlesCanvas = document.getElementById('particles');
if (particlesCanvas) {
    const pCtx = particlesCanvas.getContext('2d');
    function resizeParticles() { particlesCanvas.width = window.innerWidth; particlesCanvas.height = window.innerHeight; }
    resizeParticles(); window.addEventListener('resize', resizeParticles);
    const particles = [];
    for (let i = 0; i < 40; i++) {
        particles.push({ x: Math.random() * particlesCanvas.width, y: Math.random() * particlesCanvas.height, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, size: Math.random() * 2 + 0.5, color: 'rgba(46,204,113,0.4)' });
    }
    let mouseX = -100, mouseY = -100;
    document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });
    function animateParticles() {
        pCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
        particles.forEach(p => {
            const dx = p.x - mouseX, dy = p.y - mouseY, dist = Math.sqrt(dx*dx+dy*dy);
            if (dist < 150) { const force = (150 - dist) / 150; p.vx += dx * force * 0.02; p.vy += dy * force * 0.02; }
            p.vx *= 0.98; p.vy *= 0.98; p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > particlesCanvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > particlesCanvas.height) p.vy *= -1;
            pCtx.beginPath(); pCtx.arc(p.x, p.y, p.size, 0, Math.PI*2); pCtx.fillStyle = p.color; pCtx.fill();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

// ПЛАВНАЯ ПРОКРУТКА + ПОДСВЕТКА БЛОКА
document.querySelectorAll('.scroll-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            document.querySelectorAll('section, footer, .section, .about-section').forEach(el => el.classList.remove('highlight-target'));
            const offset = target.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: offset, behavior: 'smooth' });
            setTimeout(() => { target.classList.add('highlight-target'); setTimeout(() => target.classList.remove('highlight-target'), 2000); }, 600);
        }
    });
});

// 3D-ЭФФЕКТ
document.querySelectorAll('.card, .highlight-block, .about-slide-block').forEach(el => {
    el.addEventListener('mousemove', function(e) {
        const rect = el.getBoundingClientRect(), x = e.clientX - rect.left, y = e.clientY - rect.top;
        const centerX = rect.width / 2, centerY = rect.height / 2;
        const rotateX = (y - centerY) / 12, rotateY = (centerX - x) / 12;
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        el.style.boxShadow = `${rotateY}px ${rotateX}px 25px rgba(46,204,113,0.25)`;
    });
    el.addEventListener('mouseleave', function() { el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)'; el.style.boxShadow = 'none'; });
});

// ГЛИТЧ
document.querySelectorAll('.glitch').forEach(el => { el.addEventListener('mouseenter', () => el.style.animation = 'glitch 0.3s infinite'); el.addEventListener('mouseleave', () => el.style.animation = ''); });

// КНОПКА НАВЕРХ
const topBtn = document.getElementById('toTop');
if (topBtn) { window.addEventListener('scroll', () => { if (window.scrollY > 500) topBtn.classList.add('show'); else topBtn.classList.remove('show'); }); topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })); }

// СКРОЛЛ-ХИНТ
const scrollHint = document.getElementById('scrollHint');
if (scrollHint) { function showHint() { scrollHint.classList.add('visible'); scrollHint.classList.remove('hidden'); setTimeout(() => { scrollHint.classList.add('hidden'); scrollHint.classList.remove('visible'); setTimeout(() => { showHint(); }, 5000); }, 10000); } showHint(); }

// ИСКРЫ ПРИ БЛЭКАУТЕ
function createSparks() {
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:99999;';
    document.body.appendChild(container);
    for (let i = 0; i < 25; i++) {
        const spark = document.createElement('div');
        const size = Math.random() * 4 + 2;
        spark.style.cssText = `position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;width:${size}px;height:${size}px;background:#2ecc71;border-radius:50%;box-shadow:0 0 ${size*3}px #2ecc71,0 0 ${size*6}px #2ecc71;animation:sparkFade ${Math.random()*0.6+0.4}s ease-out ${Math.random()*0.3}s forwards;opacity:0;`;
        container.appendChild(spark);
    }
    setTimeout(() => container.remove(), 1500);
}
const sparkStyle = document.createElement('style');
sparkStyle.textContent = '@keyframes sparkFade { 0% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(0); } }';
document.head.appendChild(sparkStyle);
setInterval(() => { createSparks(); }, 5000);