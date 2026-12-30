---
layout: academic_home
title: 辛统
permalink: /zh/
lang: zh-CN
lang_key: zh # selects the `zh` parts of _data/home.yml

selected_papers: true # lists the papers marked as "selected={true}", preprints first

announcements:
  enabled: true # includes a list of news items
  limit: 7 # news items shown before "show older"; leave blank to show all
---

我是上海交通大学[并行与分布式系统研究所（IPADS）](https://ipads.se.sjtu.edu.cn/)的博士研究生，导师是[陈海波](https://ipads.se.sjtu.edu.cn/pub/members/haibo_chen)教授和[董明凯](https://dong.mk/)副教授。2025 年本科毕业于上海交通大学信息工程专业。

我的研究方向是操作系统与机器学习系统，主要关注两个方向：

1. <strong>重新思考 AI 时代的系统软件。</strong>AI 正在改变软件的编写、优化和维护方式。我从这些变化出发，重新审视传统系统软件背后的设计假设。目前我研究的是，当 AI 智能体不断改写系统的实现时，系统怎样保持正确。
   - [RESIST](#xin2026resist)<span class="work-venue">（arXiv）</span>：在 AI 智能体不断改进存储系统时保证崩溃一致性
2. <strong>面向 AI 训练与推理的系统和算法。</strong>我为高效的 AI 训练和推理设计系统和算法，尤其关心系统设计上的选择怎样影响模型学到的内容。
   - [Sereno](#xin2026sereno)<span class="work-venue">（OSDI ’26）</span>：端侧大模型推理在带宽争用时让位于前台应用
   - [Unimatch](#zhu2026unimatch)<span class="work-venue">（arXiv）</span>：在任意并行配置下让 rollout 与训练结果逐比特一致

此前，我也参与过传统系统的优化和新场景下的系统设计：

- [SwitchFS](#xu2026switchfs)<span class="work-venue">（EuroSys ’26）</span>：分布式文件系统的异步元数据更新
- [StarfishOS](#wu2026starfishos)<span class="work-venue">（SOSP ’26）</span>：基于 CXL 共享内存的单一系统映像操作系统
- [Parer](#zhao2024parer)<span class="work-venue">（Internetware ’24）</span>：EROFS 文件系统镜像的并行与可复现构建
