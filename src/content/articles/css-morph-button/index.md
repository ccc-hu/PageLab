---
title: "纯 CSS 形态变换按钮"
description: "一个不依赖任何 JS 库、用纯 CSS 实现的按钮形态变换动效。"
date: 2026-07-05
number: 7
cover: /content/articles/css-morph-button/cover.jpg
category: experiments
tags: [CSS, 动效]
---

# 纯 CSS 形态变换按钮

这是一个小实验：**一个按钮在 hover 的时候，从矩形变成圆形，文字消失变成图标。**

## 目标

- 零 JavaScript
- 流畅的 60fps
- 代码尽量短

## 实现思路

核心用 CSS 的 `clip-path` 做形态变化，`transition` 做过渡。

```css
.btn {
  width: 120px;
  height: 40px;
  background: var(--color-fg);
  color: var(--color-bg);
  border-radius: 4px;
  clip-path: inset(0 0 0 0 round 4px);
  transition: all 600ms cubic-bezier(0.65, 0, 0.35, 1);
}

.btn:hover {
  width: 40px;
  border-radius: 50%;
  clip-path: inset(0 0 0 0 round 50%);
}
```

## 踩的坑

1. **`clip-path` 在某些 Safari 版本上有渲染问题**。用 `border-radius` + `width/height` 过渡更稳。
2. **文字消失的时机**：不能等动画结束才消失，要在中间某个时间点切，不然会感觉卡顿。
3. **不要用 `transform: scale()`** 来做形态变换，会导致子元素也跟着缩放。

## 性能

- Chrome DevTools 录屏：稳定 60fps
- 内存占用：几乎为 0
- 首屏不阻塞

## 下一步

- 试一下 SVG 路径动画（更自由但代码量翻倍）
- 加一个 `prefers-reduced-motion` 的 fallback

---

完整的 demo 跑在 `/2026/07/css-morph-button/`，可以直接 hover 玩一下。
