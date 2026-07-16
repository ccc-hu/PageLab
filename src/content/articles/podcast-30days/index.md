---
title: "我用 30 天搭了一个播客站"
description: "一个人、零预算、从域名到上线，30 天全流程记录。"
date: 2026-07-10
number: 10
cover: /content/articles/podcast-30days/cover.jpg
category: projects
tags: [播客, Astro, 独立开发]
---

# 我用 30 天搭了一个播客站

## 起因

做了 2 年播客，一直用第三方托管平台。每月付费，越用越觉得不值。

**决定：自己搭一个。**

## 目标

- 一个域名 + 一个 VPS
- 支持 RSS 订阅
- 支持在线播放
- 支持节目单页
- 零依赖第三方

## 技术选型

- **前端**：Astro（内容驱动，加载快）
- **音频**：原生 `<audio>` 标签
- **RSS**：手写 XML 模板
- **部署**：Cloudflare Pages
- **存储**：Cloudflare R2（音频文件）

## 30 天时间线

### Day 1-3：基础设施
- 买域名 `mypodcast.fm`
- 注册 Cloudflare，绑域名
- 申请 R2 bucket

### Day 4-7：内容结构
- 录完第一期，处理音频
- 设计节目单数据结构
- 写 Astro 内容集合

### Day 8-14：核心功能
- 落地页 + 节目列表
- 详情页 + 音频播放
- 订阅按钮（Apple Podcasts、Spotify）

### Day 15-21：RSS Feed
- 手写 RSS 2.0 模板
- 提交到 Apple Podcasts Connect
- 提交到 Spotify for Podcasters

### Day 22-30：打磨 + 上线
- 移动端适配
- SEO 优化（sitemap、OG、schema）
- 上线！

## 实际遇到的问题

### 1. 音频文件太大
一期 60 分钟的播客 = 50MB mp3。
- 解决：用 R2 + Cloudflare CDN，不要走源站

### 2. RSS 提交被拒
Apple 对 RSS 字段非常严格，少一个字段就拒绝。
- 解决：参考官方文档一个字段一个字段对

### 3. 移动端播放体验差
iOS Safari 限制了 autoplay，需要用户点击。
- 解决：明确的"播放"按钮 + 友好的引导

## 结果

- 上线 3 个月：~500 订阅
- 月均下载：~3000 次
- 服务器成本：$0（在免费额度内）

## 总结

**30 天不算快，但比"永远不开始"快得多。**

最大的收获不是技术，而是**对"完美发布"的放弃**——先上线，再迭代。
