// 超级酷炫交互效果 JavaScript

// 鼠标跟踪光效
class CursorEffects {
    constructor() {
        this.cursor = null;
        this.trails = [];
        this.isTouch = false;
        this.init();
    }

    init() {
        // 检测触摸设备
        this.isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        
        if (this.isTouch) {
            document.body.style.cursor = 'auto';
            return;
        }

        this.createCursor();
        this.bindEvents();
    }

    createCursor() {
        this.cursor = document.createElement('div');
        this.cursor.className = 'cursor-glow';
        document.body.appendChild(this.cursor);
    }

    bindEvents() {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // 创建拖尾效果
            this.createTrail(mouseX, mouseY);
        });

        // 平滑跟随动画
        const updateCursor = () => {
            const dx = mouseX - cursorX;
            const dy = mouseY - cursorY;
            
            cursorX += dx * 0.1;
            cursorY += dy * 0.1;
            
            if (this.cursor) {
                this.cursor.style.left = cursorX - 10 + 'px';
                this.cursor.style.top = cursorY - 10 + 'px';
            }
            
            requestAnimationFrame(updateCursor);
        };
        updateCursor();

        // 鼠标悬停效果
        document.addEventListener('mouseenter', (e) => {
            if (e.target.matches('a, button, .nav-link')) {
                this.cursor.style.transform = 'scale(2)';
                this.cursor.style.background = 'radial-gradient(circle, rgba(240, 230, 210, 0.8) 0%, rgba(200, 155, 60, 0.4) 40%, transparent 70%)';
            }
        }, true);

        document.addEventListener('mouseleave', (e) => {
            if (e.target.matches('a, button, .nav-link')) {
                this.cursor.style.transform = 'scale(1)';
                this.cursor.style.background = 'radial-gradient(circle, rgba(200, 155, 60, 0.8) 0%, rgba(200, 155, 60, 0.3) 40%, transparent 70%)';
            }
        }, true);
    }

    createTrail(x, y) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = x - 4 + 'px';
        trail.style.top = y - 4 + 'px';
        document.body.appendChild(trail);

        setTimeout(() => {
            trail.remove();
        }, 800);
    }
}

// 滚动视差效果
class ParallaxEffects {
    constructor() {
        this.elements = [];
        this.ticking = false;
        this.init();
    }

    init() {
        this.createParallaxBg();
        this.bindScrollEvents();
    }

    createParallaxBg() {
        const parallaxBg = document.createElement('div');
        parallaxBg.className = 'parallax-bg';
        document.body.appendChild(parallaxBg);
    }

    bindScrollEvents() {
        window.addEventListener('scroll', () => {
            if (!this.ticking) {
                requestAnimationFrame(() => {
                    this.updateParallax();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        });
    }

    updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        const parallaxBg = document.querySelector('.parallax-bg');
        if (parallaxBg) {
            parallaxBg.style.transform = `translateY(${rate}px) rotate(${scrolled * 0.01}deg)`;
        }
    }
}

// 滚动动画
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        this.createObserver();
        this.addAnimationClasses();
    }

    createObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, options);
    }

    addAnimationClasses() {
        // 为不同元素添加动画类
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            const animationClass = index % 3 === 0 ? 'fade-in-up' : 
                                 index % 3 === 1 ? 'fade-in-left' : 'fade-in-right';
            section.classList.add(animationClass);
            this.observer.observe(section);
        });

        const titles = document.querySelectorAll('.section-title, .banner-subtitle');
        titles.forEach(title => {
            title.classList.add('fade-in-up');
            this.observer.observe(title);
        });

        const cards = document.querySelectorAll('.live-status');
        cards.forEach((card, index) => {
            card.classList.add(index % 2 === 0 ? 'fade-in-left' : 'fade-in-right');
            this.observer.observe(card);
        });
    }
}

// 性能优化的动态效果
class PerformanceOptimizer {
    constructor() {
        this.isLowPerformance = false;
        this.init();
    }

    init() {
        this.detectPerformance();
        this.optimizeBasedOnPerformance();
    }

    detectPerformance() {
        // 检测设备性能
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        
        if (!gl) {
            this.isLowPerformance = true;
            return;
        }

        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        const renderer = debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : '';
        
        // 简单的性能检测
        this.isLowPerformance = /Intel.*HD|Mali|Adreno [1-4]/.test(renderer) || 
                               navigator.hardwareConcurrency < 4;
    }

    optimizeBasedOnPerformance() {
        if (this.isLowPerformance) {
            // 为低性能设备禁用复杂动画
            const style = document.createElement('style');
            style.textContent = `
                .nav::before,
                body::before,
                body::after,
                .parallax-bg {
                    display: none !important;
                }
                .nav-link,
                .section-title,
                .banner-subtitle {
                    animation-duration: 0.5s !important;
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// 音效系统（可选）
class SoundEffects {
    constructor() {
        this.context = null;
        this.enabled = false;
        this.init();
    }

    init() {
        try {
            this.context = new (window.AudioContext || window.webkitAudioContext)();
            this.bindSoundEvents();
        } catch (e) {
            console.log('音效系统不可用');
        }
    }

    bindSoundEvents() {
        if (!this.context) return;

        document.addEventListener('click', (e) => {
            if (e.target.matches('.nav-link')) {
                this.playClickSound();
            }
        });
    }

    playClickSound() {
        if (!this.context || !this.enabled) return;

        const oscillator = this.context.createOscillator();
        const gainNode = this.context.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.context.destination);
        
        oscillator.frequency.setValueAtTime(800, this.context.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, this.context.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0, this.context.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, this.context.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.1);
        
        oscillator.start(this.context.currentTime);
        oscillator.stop(this.context.currentTime + 0.1);
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

// 主初始化
class SuperCoolEffects {
    constructor() {
        this.cursorEffects = null;
        this.parallaxEffects = null;
        this.scrollAnimations = null;
        this.performanceOptimizer = null;
        this.soundEffects = null;
        this.init();
    }

    init() {
        // 等待DOM加载完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initEffects());
        } else {
            this.initEffects();
        }
    }

    initEffects() {
        console.log('🎮 初始化超级酷炫效果系统...');
        
        this.performanceOptimizer = new PerformanceOptimizer();
        this.cursorEffects = new CursorEffects();
        this.parallaxEffects = new ParallaxEffects();
        this.scrollAnimations = new ScrollAnimations();
        this.soundEffects = new SoundEffects();
        
        console.log('✨ 所有酷炫效果已激活！');
        
        // 添加控制面板（开发模式）
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            this.createDebugPanel();
        }
    }

    createDebugPanel() {
        const panel = document.createElement('div');
        panel.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(0,0,0,0.8);
            color: #c89b3c;
            padding: 10px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 12px;
            z-index: 10000;
            border: 1px solid #c89b3c;
        `;
        
        panel.innerHTML = `
            <div>🎮 酷炫效果控制</div>
            <button onclick="window.superEffects.soundEffects.toggle()" style="margin-top:5px;">切换音效</button>
        `;
        
        document.body.appendChild(panel);
        
        // 全局访问
        window.superEffects = this;
    }
}

// 启动超级酷炫效果系统
new SuperCoolEffects();