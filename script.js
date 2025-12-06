// ============================================
// 主要 JavaScript 功能
// ============================================

// 确保配置已加载，提供默认值
window.ANIMATION_CONFIG = window.ANIMATION_CONFIG || {
    parallax: { enabled: true, smoothness: 0.1, offset: 50 },
    scrollAnimation: { enabled: true, threshold: 0.1, duration: 800 },
    hover: { scale: 1.05, translateY: -5, duration: 0.3 },
    navbar: { scrollThreshold: 100 },
    marquee: { speed: 20 },
    button: { ripple: true },
};

// ============================================
// 语言切换功能
// ============================================
class LanguageManager {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'cn';
        this.init();
    }
    
    init() {
        this.setLanguage(this.currentLang);
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => this.toggleLanguage());
        }
    }
    
    toggleLanguage() {
        this.currentLang = this.currentLang === 'cn' ? 'en' : 'cn';
        this.setLanguage(this.currentLang);
        localStorage.setItem('language', this.currentLang);
    }
    
    setLanguage(lang) {
        const elements = document.querySelectorAll('[data-lang]');
        elements.forEach(el => {
            if (el.getAttribute('data-lang') === lang) {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        });
        
        // 更新HTML lang属性
        document.documentElement.lang = lang === 'cn' ? 'zh-CN' : 'en';
    }
}

// ============================================
// 主题切换功能
// ============================================
class ThemeManager {
    constructor() {
        const savedTheme = localStorage.getItem('theme');
        this.currentTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        this.init();
    }
    
    init() {
        this.setTheme(this.currentTheme);
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
    }
    
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }

        // 通知FluidGradientManager更新颜色
        const fluidCanvas = document.getElementById('fluidCanvas');
        if (fluidCanvas && window.fluidGradientManager) {
            window.fluidGradientManager.updateColors();
        }
    }
}

// ============================================
// 视差效果
// ============================================
class ParallaxManager {
    constructor() {
        this.elements = [];
        this.scrollY = 0;
        this.isEnabled = ANIMATION_CONFIG?.parallax?.enabled ?? true;
        if (this.isEnabled) {
            this.init();
        }
    }
    
    init() {
        this.elements = document.querySelectorAll('.parallax-element');
        if (this.elements.length === 0) return;
        
        window.addEventListener('scroll', () => this.handleScroll());
        this.handleScroll(); // 初始调用
    }
    
    handleScroll() {
        this.scrollY = window.scrollY || window.pageYOffset;
        const config = window.ANIMATION_CONFIG || {};
        const parallaxConfig = config.parallax || {};
        const smoothness = parallaxConfig.smoothness || 0.1;
        
        this.elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + this.scrollY;
            const elementCenter = elementTop + rect.height / 2;
            const viewportCenter = this.scrollY + window.innerHeight / 2;
            
            const distance = elementCenter - viewportCenter;
            const speedAttr = element.getAttribute('data-speed');
            const speed = speedAttr ? parseFloat(speedAttr) : 0.5;
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = distance * speed * smoothness;
                element.style.transform = `translateY(${offset}px)`;
            }
        });
    }
}

// ============================================
// 滚动动画
// ============================================
class ScrollAnimationManager {
    constructor() {
        this.elements = [];
        this.isEnabled = ANIMATION_CONFIG?.scrollAnimation?.enabled ?? true;
        if (this.isEnabled) {
            this.init();
        }
    }
    
    init() {
        const config = window.ANIMATION_CONFIG || {};
        const scrollConfig = config.scrollAnimation || {};
        
        // 使用 Intersection Observer 来检测元素进入视口
        const options = {
            threshold: scrollConfig.threshold || 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);
        
        // 观察所���需要动画的元素
        this.elements = document.querySelectorAll('.parallax-element, .skill-card, .project-card, .menu-item');
        const duration = scrollConfig.duration || 800;
        this.elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`;
            this.observer.observe(el);
        });
        
        // 添加动画类
        const style = document.createElement('style');
        style.textContent = `
            .animate-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================
// 导航栏滚动效果
// ============================================
class NavbarManager {
    constructor() {
        this.navbar = document.getElementById('navbar');
        const config = window.ANIMATION_CONFIG || {};
        const navbarConfig = config.navbar || {};
        this.threshold = navbarConfig.scrollThreshold || 100;
        if (this.navbar) {
            this.init();
        }
    }
    
    init() {
        window.addEventListener('scroll', () => this.handleScroll());
        this.handleScroll(); // 初始调用
        
        // 平滑滚动到锚点
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    handleScroll() {
        if (window.scrollY > this.threshold) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    }
}

// ============================================
// 跑马灯效果
// ============================================
class MarqueeManager {
    constructor() {
        this.marquee = document.querySelector('.marquee-content');
        if (this.marquee) {
            this.init();
        }
    }
    
    init() {
        const config = window.ANIMATION_CONFIG || {};
        const marqueeConfig = config.marquee || {};
        const speed = marqueeConfig.speed || 20;
        document.documentElement.style.setProperty('--marquee-speed', `${speed}s`);
        
        // 如果内容不够长，复制内容以确保无缝滚动
        const originalContent = this.marquee.innerHTML;
        this.marquee.innerHTML = originalContent + originalContent;
    }
}

// ============================================
// 按钮涟漪效果
// ============================================
class ButtonEffectManager {
    constructor() {
        const config = window.ANIMATION_CONFIG || {};
        const buttonConfig = config.button || {};
        if (buttonConfig.ripple !== false) {
            this.init();
        }
    }
    
    init() {
        document.querySelectorAll('.btn-primary').forEach(button => {
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                button.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });
        
        // 添加涟漪样式
        const style = document.createElement('style');
        style.textContent = `
            .btn-primary {
                position: relative;
                overflow: hidden;
            }
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            }
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}


// ============================================
// 流体渐变效果管理器
// ============================================
class FluidGradientManager {
    constructor() {
        this.canvas = document.getElementById('fluidCanvas');
        this.ctx = null;
        this.mouse = { x: 0, y: 0, prevX: 0, prevY: 0, active: false };
        this.fluidGrid = [];
        this.time = 0;
        this.gridSize = 8; // 缩小粒子尺寸
        this.updateColors();
        this.init();
    }

    updateColors() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            // 暗色主题：亮蓝色渐变
            this.colors = [
                { r: 0, g: 112, b: 243 },   // #0070F3 (主宝蓝色)
                { r: 0, g: 149, b: 247 },  // #0095F7 (较浅宝蓝色)
                { r: 50, g: 180, b: 255 },  // #32B4FF (亮宝蓝色)
                { r: 100, g: 200, b: 255 }, // #64C8FF (更浅宝蓝色)
                { r: 150, g: 220, b: 255 }  // #96DCFF (最浅宝蓝色)
            ];
        } else {
            // 亮色主题：较深的蓝色渐变，在白色背景上有更好对比度
            this.colors = [
                { r: 0, g: 71, b: 171 },    // #0047AB (深宝蓝色)
                { r: 0, g: 90, b: 200 },    // #005AC8 (中宝蓝色)
                { r: 0, g: 112, b: 243 },   // #0070F3 (主宝蓝色)
                { r: 65, g: 143, b: 255 },  // #418FFF (亮宝蓝色)
                { r: 102, g: 178, b: 255 }  // #66B2FF (最浅宝蓝色)
            ];
        }
    }

    init() {
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        if (!this.ctx) return;

        this.resizeCanvas();
        this.initializeGrid();

        // 绑定事件
        window.addEventListener('resize', () => this.resizeCanvas());
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mouseenter', () => this.handleMouseEnter());
        this.canvas.addEventListener('mouseleave', () => this.handleMouseLeave());
        this.canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e));

        // 开始动画
        this.animate();
    }

    resizeCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        this.gridCols = Math.ceil(this.canvas.width / this.gridSize);
        this.gridRows = Math.ceil(this.canvas.height / this.gridSize);
    }

    initializeGrid() {
        this.fluidGrid = [];
        this.particleCount = Math.floor(this.gridCols * this.gridRows * 0.25); // 只使用25%的粒子
        for (let i = 0; i < this.particleCount; i++) {
            const x = Math.floor(Math.random() * this.gridCols);
            const y = Math.floor(Math.random() * this.gridRows);
            this.fluidGrid.push({
                x: x * this.gridSize + Math.random() * this.gridSize,
                y: y * this.gridSize + Math.random() * this.gridSize,
                vx: 0,
                vy: 0,
                color: Math.floor(Math.random() * this.colors.length),
                intensity: 0,
                decay: 0.95 // 增加衰减速度
            });
        }
    }

    handleMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.prevX = this.mouse.x;
        this.mouse.prevY = this.mouse.y;
        this.mouse.x = e.clientX - rect.left;
        this.mouse.y = e.clientY - rect.top;
        this.mouse.active = true;
    }

    handleMouseEnter() {
        this.mouse.active = true;
    }

    handleMouseLeave() {
        this.mouse.active = false;
    }

    handleTouchMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        const touch = e.touches[0];
        this.mouse.prevX = this.mouse.x;
        this.mouse.prevY = this.mouse.y;
        this.mouse.x = touch.clientX - rect.left;
        this.mouse.y = touch.clientY - rect.top;
        this.mouse.active = true;
    }

    updateFluid() {
        // 更新每个流体粒子
        this.fluidGrid.forEach((particle, i) => {
            // 鼠标交互
            if (this.mouse.active) {
                const dx = particle.x - this.mouse.x;
                const dy = particle.y - this.mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 60) { // 缩小影响范围
                    const force = (60 - distance) / 60;
                    const angle = Math.atan2(dy, dx);
                    const mouseVx = this.mouse.x - this.mouse.prevX;
                    const mouseVy = this.mouse.y - this.mouse.prevY;

                    particle.vx += Math.cos(angle) * force * 3 + mouseVx * force * 0.3; // 减小力的强度
                    particle.vy += Math.sin(angle) * force * 3 + mouseVy * force * 0.3;
                    particle.intensity = Math.min(particle.intensity + force * 0.2, 1); // 增加强度响应
                }
            }

            // 应用物理
            particle.vx *= particle.decay;
            particle.vy *= particle.decay;
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.intensity *= 0.99;

            // 边界检查
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.vx *= -0.5;
                particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.vy *= -0.5;
                particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
            }

            // 计算颜色
            const colorIndex = (Math.sin(this.time * 0.001 + particle.x * 0.01) +
                              Math.cos(this.time * 0.0007 + particle.y * 0.01)) * 2;
            particle.color = Math.floor((colorIndex + 4) % this.colors.length);
        });
    }

    drawFluid() {
        // 更快的清除方式，使用半透明黑色覆盖
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 简化绘制，只绘制有强度的粒子
        this.ctx.globalCompositeOperation = 'lighter'; // 使用合成模式创建混合效果

        this.fluidGrid.forEach(particle => {
            if (particle.intensity > 0.01) { // 只绘制可见的粒子
                const color = this.colors[particle.color];
                const alpha = particle.intensity * 0.6;
                const particleSize = this.gridSize * 0.3; // 进一步缩小尺寸

                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particleSize, 0, Math.PI * 2);

                // 简单的填充，不使用渐变
                this.ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
                this.ctx.fill();
            }
        });

        this.ctx.globalCompositeOperation = 'source-over'; // 恢复合成模式
    }

    animate() {
        this.time += 16;
        this.updateFluid();
        this.drawFluid();
        // 降低到30fps来提升性能
        setTimeout(() => {
            requestAnimationFrame(() => this.animate());
        }, 1000 / 30);
    }
}

// ============================================
// 开屏动画管理器
// ============================================
class LoadingScreenManager {
    constructor() {
        this.loadingScreen = document.getElementById('loadingScreen');
        this.loadingPercentage = document.getElementById('loadingPercentage');
        this.loadingCircle = document.getElementById('loadingCircle');
        this.loadingText = document.getElementById('loadingText');
        this.percentage = 0;
        this.currentLang = localStorage.getItem('language') || 'cn';
        this.init();
    }

    init() {
        // 开始加载动画
        this.startLoading();
    }

    startLoading() {
        // 模拟加载过程
        const loadingInterval = setInterval(() => {
            this.percentage += Math.random() * 15; // 随机增加加载进度

            if (this.percentage >= 100) {
                this.percentage = 100;
                clearInterval(loadingInterval);

                // 显示欢迎文字
                this.showWelcomeText();
            } else {
                // 更新百分比显示
                this.loadingPercentage.textContent = `${Math.floor(this.percentage)}%`;
            }
        }, 200);
    }

    showWelcomeText() {
        // 隐藏百分比，改变圆圈样式
        setTimeout(() => {
            this.loadingPercentage.style.opacity = '0';
            this.loadingCircle.classList.add('text-mode');

            // 显示欢迎文字
            setTimeout(() => {
                this.loadingText.classList.add('show');

                // 延迟后隐藏整个加载屏幕
                setTimeout(() => {
                    this.hideLoadingScreen();
                }, 1500);
            }, 300);
        }, 300);
    }

    hideLoadingScreen() {
        // 隐藏加载屏幕
        this.loadingScreen.classList.add('hidden');
        document.body.classList.remove('loading');

        // 恢复页面内容的透明度
        const pageElements = document.querySelectorAll('.navbar, .hero-section, .about-section, .skills-section, .projects-section, .contact-section, .velocity-scroll-container');
        pageElements.forEach(element => {
            element.style.transition = 'opacity 0.5s ease-out';
            element.style.opacity = '1';
        });

        // 完全移除加载屏幕
        setTimeout(() => {
            this.loadingScreen.style.display = 'none';
        }, 500);
    }
}

// ============================================
// 动画菜单管理器
// ============================================
class AnimatedMenuManager {
    constructor() {
        this.textWrappers = document.querySelectorAll('.text-wrapper');
        if (this.textWrappers.length === 0) return;

        this.init();
    }

    init() {
        this.textWrappers.forEach(wrapper => {
            const topSpan = wrapper.querySelector('.text-top');
            const bottomSpan = wrapper.querySelector('.text-bottom');

            if (topSpan && bottomSpan) {
                // 将文字拆分为单个字符
                const topText = topSpan.textContent;
                const bottomText = bottomSpan.textContent;

                // 创建字符级别的HTML结构
                topSpan.innerHTML = this.wrapChars(topText);
                bottomSpan.innerHTML = this.wrapChars(bottomText);
            }
        });
    }

    wrapChars(text) {
        return text.split('').map((char, index) => {
            return `<span style="transition-delay: ${index * 0.03}s">${char}</span>`;
        }).join('');
    }
}

// ============================================
// Scroll-Based Velocity Animation Manager
// ============================================
class VelocityScrollManager {
    constructor() {
        this.velocityContainers = document.querySelectorAll('.velocity-scroll-content');
        if (this.velocityContainers.length === 0) return;

        this.scrollY = 0;
        this.lastScrollY = 0;
        this.velocityFactor = 1;
        this.init();
    }

    init() {
        this.generateContent();
        window.addEventListener('scroll', () => this.handleScroll());
        this.handleScroll(); // 初始调用
    }

    generateContent() {
        const text = "刘小天LILSKY";
        const repeatCount = 8; // 确保有足够的重复内容以无缝滚动

        this.velocityContainers.forEach(container => {
            let content = '';
            for (let i = 0; i < repeatCount; i++) {
                content += `<span>${text}</span>`;
            }
            container.innerHTML = content;
        });
    }

    handleScroll() {
        this.lastScrollY = this.scrollY;
        this.scrollY = window.scrollY || window.pageYOffset;

        // 计算滚动速度
        const scrollVelocity = Math.abs(this.scrollY - this.lastScrollY);

        // 根据滚动速度调整动画速度
        // 滚动越快，动画越慢，反之亦然
        const baseSpeed = 20; // 基础动画时间（秒）
        const maxSpeedFactor = 3; // 最大速度倍数
        const minSpeedFactor = 0.3; // 最小速度倍数

        // 将滚动速度映射到速度因子
        this.velocityFactor = Math.max(
            minSpeedFactor,
            Math.min(maxSpeedFactor, 1 + (scrollVelocity - 1) * 0.1)
        );

        // 应用新的动画速度
        this.velocityContainers.forEach((container, index) => {
            const baseAnimationTime = index === 0 ? baseSpeed : baseSpeed * 1.2; // 第二个容器稍微慢一点
            const newDuration = baseAnimationTime * this.velocityFactor;

            // 保存当前的transform状态
            const computedStyle = window.getComputedStyle(container);
            const currentTransform = computedStyle.transform;

            // 暂时暂停动画
            container.style.animationPlayState = 'paused';

            // 应用新的动画持续时间
            container.style.animationDuration = `${newDuration}s`;

            // 恢复动画
            setTimeout(() => {
                container.style.animationPlayState = 'running';
            }, 10);
        });
    }
}


// ============================================
// 项目详情页管理
// ============================================
class ProjectDetailManager {
    constructor() {
        this.modal = document.getElementById('projectModal');
        this.modalBody = document.getElementById('modalBody');
        this.modalClose = document.getElementById('modalClose');
        this.thumbnails = document.querySelectorAll('.project-thumbnail');
        
        if (!this.modal || !this.modalBody) return;
        
        this.init();
    }
    
    init() {
        // 点击缩略图打开详情
        this.thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', () => {
                const projectItem = thumbnail.closest('.project-item');
                const detailData = projectItem.querySelector('.project-detail-data');
                if (detailData) {
                    this.openDetail(detailData);
                }
            });
        });
        
        // 关闭模态框
        if (this.modalClose) {
            this.modalClose.addEventListener('click', () => this.closeDetail());
        }
        
        // 点击背景关闭
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.closeDetail();
                }
            });
        }
        
        // ESC键关闭
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal && this.modal.classList.contains('active')) {
                this.closeDetail();
            }
        });
    }
    
    openDetail(detailData) {
        if (!this.modal || !this.modalBody) return;
        
        this.modalBody.innerHTML = detailData.innerHTML;
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // 滚动到顶部
        this.modal.scrollTop = 0;
    }
    
    closeDetail() {
        if (this.modal) {
            this.modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// ============================================
// 初始化所有功能
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // 初始化各个管理器
    new LoadingScreenManager();
    window.fluidGradientManager = new FluidGradientManager();
    new LanguageManager();
    new ThemeManager();
    new ParallaxManager();
    new ScrollAnimationManager();
    new NavbarManager();
    new MarqueeManager();
    new ButtonEffectManager();
    new AnimatedMenuManager();
    new VelocityScrollManager();
    new ProjectDetailManager();
  });

// ============================================
// 性能优化：节流函数
// ============================================
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 优化滚动事件性能
const optimizedScrollHandler = throttle(() => {
    // 可以在这里添加需要节流的滚动处理
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);


