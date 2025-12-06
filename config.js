// ============================================
// 动效配置文件
// 可以根据需要调整这些参数来修改动效效果
// ============================================

const ANIMATION_CONFIG = {
    // 视差效果配置
    parallax: {
        enabled: true,              // 是否启用视差效果
        speed: {
            fast: 0.3,              // 快速移动元素的视差速度
            normal: 0.5,            // 正常速度
            slow: 0.7,              // 慢速移动元素的视差速度
        },
        smoothness: 0.1,            // 视差平滑度 (0-1, 越小越平滑)
        offset: 50,                 // 视差偏移量 (像素)
    },
    
    // 滚动动画配置
    scrollAnimation: {
        enabled: true,              // 是否启用滚动动画
        threshold: 0.1,             // 元素进入视口的阈值 (0-1)
        duration: 800,              // 动画持续时间 (毫秒)
        easing: 'ease-out',         // 缓动函数
    },
    
    // Hover 动效配置
    hover: {
        scale: 1.05,                // hover时的缩放比例
        translateY: -5,             // hover时向上移动的距离 (像素)
        duration: 0.3,              // 动效持续时间 (秒)
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)', // 缓动函数
    },
    
    // 导航栏配置
    navbar: {
        scrollThreshold: 100,       // 滚动多少像素后改变导航栏样式
        blur: true,                 // 是否启用背景模糊
        shadow: true,               // 是否启用阴影
    },
    
    // 跑马灯配置
    marquee: {
        speed: 20,                  // 跑马灯速度 (秒，数值越小越快)
        direction: 'left',          // 方向: 'left' 或 'right'
    },
    
    // 按钮动效配置
    button: {
        ripple: true,               // 是否启用涟漪效果
        hoverScale: 1.02,           // hover时缩放
    },
    
    // 技能卡片数字动画配置 (如果后续需要)
    skillNumbers: {
        enabled: false,             // 是否启用数字动画
        duration: 2000,             // 数字递增动画持续时间 (毫秒)
        easing: 'ease-out',         // 缓动函数
    },
    
    // 页面过渡效果
    pageTransition: {
        enabled: true,              // 是否启用页面过渡
        duration: 300,              // 过渡持续时间 (毫秒)
    },
};

// 将配置设置为全局变量
window.ANIMATION_CONFIG = ANIMATION_CONFIG;

// 导出配置（如果使用模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ANIMATION_CONFIG;
}

