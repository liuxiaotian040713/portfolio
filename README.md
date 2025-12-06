# 个人作品集网站

## 功能特性

- ✅ 中英文双语切换
- ✅ 夜间/日间模式切换
- ✅ 视差滚动效果
- ✅ 流畅的交互动效
- ✅ 响应式设计
- ✅ 可配置的动效参数

## 文件结构

- `index.html` - 主HTML文件
- `styles.css` - 样式文件
- `script.js` - JavaScript功能
- `config.js` - 动效配置文件

## 如何修改动效

编辑 `config.js` 文件来自定义动效参数：

### 视差效果
```javascript
parallax: {
    enabled: true,      // 启用/禁用视差效果
    speed: {
        fast: 0.3,      // 快速移动元素的视差速度
        normal: 0.5,    // 正常速度
        slow: 0.7,      // 慢速移动元素的视差速度
    },
    smoothness: 0.1,    // 视差平滑度 (0-1)
}
```

### 滚动动画
```javascript
scrollAnimation: {
    enabled: true,      // 启用/禁用滚动动画
    threshold: 0.1,     // 元素进入视口的阈值
    duration: 800,      // 动画持续时间（毫秒）
}
```

### Hover动效
```javascript
hover: {
    scale: 1.05,        // hover时的缩放比例
    translateY: -5,     // 向上移动的距离（像素）
    duration: 0.3,      // 动效持续时间（秒）
}
```

### 跑马灯速度
```javascript
marquee: {
    speed: 20,          // 跑马灯速度（秒，数值越小越快）
}
```

## 使用说明

1. 直接在浏览器中打开 `index.html` 即可查看网站
2. 使用右上角的按钮切换语言和主题
3. 点击导航菜单可平滑滚动到对应章节

## 浏览器兼容性

支持所有现代浏览器（Chrome, Firefox, Safari, Edge）

## 自定义内容

所有文本内容都已根据提供的文档填充。如需修改内容，请编辑 `index.html` 中对应的 `data-lang` 属性元素。

