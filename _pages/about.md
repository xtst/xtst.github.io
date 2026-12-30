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

1. **Rethinking systems software in the age of AI.** AI is changing how software
   is written, optimized, and maintained. I revisit the assumptions behind
   traditional systems software in light of these changes. My current research
   explores how systems can preserve correctness as AI agents rewrite their
   implementations.
   - [RESIST](#xin2026resist) <span class="work-venue">(arXiv)</span>: crash consistency for storage systems that AI agents keep improving
2. **Systems and algorithms for AI training and inference.** I design systems
   and algorithms for efficient AI training and inference. I am particularly
   interested in how systems design decisions affect what models learn.
   - [Sereno](#xin2026sereno) <span class="work-venue">(OSDI ’26)</span>: on-device LLM inference that yields to foreground apps
   - [Unimatch](#zhu2026unimatch) <span class="work-venue">(arXiv)</span>: bitwise-identical rollout and training under any parallelism

Previously, I also worked on optimizing traditional systems and adapting them to
new settings:

- [SwitchFS](#xu2026switchfs) <span class="work-venue">(EuroSys ’26)</span>: asynchronous metadata updates for distributed file systems
- [StarfishOS](#wu2026starfishos) <span class="work-venue">(SOSP ’26)</span>: a single system image OS on CXL shared memory
- [Parer](#zhao2024parer) <span class="work-venue">(Internetware ’24)</span>: parallel and reproducible EROFS image creation
