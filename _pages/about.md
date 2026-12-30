---
layout: academic_home
title: about
permalink: /
lang: en
lang_key: en # selects the `en` parts of _data/home.yml

selected_papers: true # lists the papers marked as "selected={true}", preprints first

announcements:
  enabled: true # includes a list of news items
  limit: 7 # news items shown before "show older"; leave blank to show all
---

I am a PhD student at the [Institute of Parallel and Distributed Systems
(IPADS)](https://ipads.se.sjtu.edu.cn/), Shanghai Jiao Tong University, advised
by [Haibo Chen (陈海波)](https://ipads.se.sjtu.edu.cn/pub/members/haibo_chen) and
[Mingkai Dong (董明凯)](https://dong.mk/). I received my B.Eng. in Information
Engineering from SJTU in 2025.

My research is on operating systems and ML systems, in two directions.

- **Rethinking systems software in the age of AI.** AI is changing how software
  is written, optimized, and maintained. I revisit the assumptions behind
  traditional systems software in light of these changes. My current research
  explores how systems can preserve correctness as AI agents rewrite their
  implementations ([RESIST](#xin2026resist), <strong class="venue-name">arXiv</strong>).
- **Systems and algorithms for AI training and inference.** I design systems
  and algorithms for efficient AI training and inference. My research spans
  resource management for on-device inference ([Sereno](#xin2026sereno), <strong class="venue-name">OSDI ’26</strong>) and
  parallel execution for reinforcement learning ([Unimatch](#zhu2026unimatch), <strong class="venue-name">arXiv</strong>).
  I am particularly interested in how systems design decisions affect what
  models learn.

Previously, I also worked on optimizing traditional systems and adapting them to
new settings, including parallel and reproducible image creation for EROFS
([Parer](#zhao2024parer), <strong class="venue-name">Internetware ’24</strong>), asynchronous metadata updates for distributed file
systems ([SwitchFS](#xu2026switchfs), <strong class="venue-name">EuroSys ’26</strong>), and a single system image OS on CXL
shared memory ([StarfishOS](#wu2026starfishos), <strong class="venue-name">SOSP ’26</strong>).
