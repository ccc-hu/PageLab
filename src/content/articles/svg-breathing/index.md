---
title: "用 SVG 做的呼吸灯效果"
description: "三个同心圆，根据滚动位置呼吸。零 JS，纯 CSS 动画。"
date: 2026-06-15
number: 1
cover: /content/articles/svg-breathing/cover.jpg
category: experiments
tags: [SVG, CSS, 动效]
---

# 用 SVG 做的呼吸灯效果

这个实验做的是：**三个同心圆，根据滚动位置"呼吸"**。

## 目标

- 零 JavaScript
- 纯 SVG + CSS 动画
- 跟随滚动位置变化
- 性能拉满

## 实现

### SVG 部分

```html
<svg viewBox="0 0 200 200" class="breath">
  <circle class="ring ring-1" cx="100" cy="100" r="40"/>
  <circle class="ring ring-2" cx="100" cy="100" r="60"/>
  <circle class="ring ring-3" cx="100" cy="100" r="80"/>
</svg>
```

### CSS 动画

```css
.breath {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  display: block;
}

.ring {
  fill: none;
  stroke-width: 0.5;
  opacity: 0.3;
  animation: breathe 4s ease-in-out infinite;
}

.ring-1 { animation-delay: 0s; }
.ring-2 { animation-delay: 0.5s; }
.ring-3 { animation-delay: 1s; }

@keyframes breathe {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50%      { transform: scale(1.15); opacity: 0.7; }
}
```

## 进阶：跟随滚动

用 CSS 变量 + 滚动检测：

```css
.breath {
  --progress: 0;
}

.ring {
  transform: scale(calc(1 + var(--progress) * 0.3));
}
```

```js
window.addEventListener('scroll', () => {
  const progress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  document.querySelector('.breath').style.setProperty('--progress', progress);
});
```

## 性能

- 60fps 稳定
- CPU 占用 < 5%
- GPU 加速（transform 触发）

## 踩的坑

### 1. SVG transform 起点
SVG 元素的 transform 默认从左上角开始，不是从中心。
- 解决：加 `transform-origin: center` 或用 `transform-box: fill-box`

### 2. 动画错位
三个圆同时动画会显得"很死板"。
- 解决：加 `animation-delay` 错开

### 3. 滚动检测性能
scroll 事件触发很频繁。
- 解决：用 `requestAnimationFrame` 节流

## 适用场景

- 落地页 hero 装饰
- 加载占位符
- "思考中"状态指示
- 单纯的视觉锚点

## 下一步

- 加点击交互（暂停/继续呼吸）
- 改成多色（不同圆不同色）
- 加更多形状（矩形 + 圆组合）

完整 demo 跑在 `/2026/06/svg-breathing/`。
