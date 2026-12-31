// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "news-i-started-my-research-internship-at-ipads-institute-of-parallel-and-distributed-systems-sjtu-supervised-by-prof-mingkai-dong",
          title: 'I started my research internship at IPADS (Institute of Parallel and Distributed Systems),...',
          description: "",
          section: "News",},{id: "news-our-paper-parer-was-presented-at-internetware-2024-in-macau-it-parallelizes-erofs-image-creation-while-keeping-images-reproducible",
          title: 'Our paper Parer was presented at Internetware 2024 in Macau! It parallelizes EROFS...',
          description: "",
          section: "News",},{id: "news-i-won-the-silver-medal-in-ccsp-ccf-collegiate-computer-systems-and-program-design-competition-the-final-contest-selected-from-top-scorers-in-csp",
          title: 'I won the Silver Medal in CCSP (CCF Collegiate Computer Systems and Program...',
          description: "",
          section: "News",},{id: "news-i-received-my-b-eng-degree-from-shanghai-jiao-tong-university-上海交通大学-sjtu-and-was-honored-as-a-shanghai-outstanding-graduate-上海市优秀毕业生",
          title: 'I received my B.Eng. degree from Shanghai Jiao Tong University (上海交通大学, SJTU) and...',
          description: "",
          section: "News",},{id: "news-our-paper-switchfs-has-been-accepted-to-eurosys-2026-it-makes-metadata-updates-in-distributed-file-systems-asynchronous-with-a-programmable-switch-keeping-posix-semantics",
          title: 'Our paper SwitchFS has been accepted to EuroSys 2026! It makes metadata updates...',
          description: "",
          section: "News",},{id: "news-i-started-my-phd-at-ipads-shanghai-jiao-tong-university",
          title: 'I started my PhD at IPADS, Shanghai Jiao Tong University.',
          description: "",
          section: "News",},{id: "news-i-was-elected-chairman-of-the-ccf-sjtu-student-chapter",
          title: 'I was elected Chairman of the CCF SJTU Student Chapter.',
          description: "",
          section: "News",},{id: "news-our-paper-sereno-has-been-accepted-to-osdi-2026-it-lets-on-device-llm-inference-yield-memory-bandwidth-to-foreground-apps-cutting-their-jank-by-up-to-92-6",
          title: 'Our paper Sereno has been accepted to OSDI 2026! It lets on-device LLM...',
          description: "",
          section: "News",},{id: "news-our-paper-starfishos-has-been-accepted-to-sosp-2026-it-builds-a-single-system-image-os-on-cxl-shared-memory-with-a-state-partitioned-microkernel",
          title: 'Our paper StarfishOS has been accepted to SOSP 2026! It builds a single...',
          description: "",
          section: "News",},{id: "news-i-gave-the-oral-presentation-of-sereno-at-osdi-26-in-seattle",
          title: 'I gave the oral presentation of Sereno at OSDI ’26 in Seattle.',
          description: "",
          section: "News",},{id: "news-zero-training-inference-mismatch-under-different-parallelism-we-put-unimatch-on-arxiv-it-makes-rollout-and-training-in-llm-reinforcement-learning-bitwise-identical-across-tp-cp-and-ep-degrees-at-the-speed-of-the-unmodified-engines",
          title: 'Zero training–inference mismatch under different parallelism! We put Unimatch on arXiv. It makes...',
          description: "",
          section: "News",},{id: "news-towards-trustworthy-rsi-recursive-self-improvement-we-put-resist-on-arxiv-it-keeps-a-storage-system-crash-consistent-in-every-round-as-coding-agents-improve-it-using-compiler-type-checking-and-lightweight-run-time-checks",
          title: 'Towards trustworthy RSI (recursive self-improvement)! We put RESIST on arXiv. It keeps a...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/resume.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%78%69%6E_%74%6F%6E%67@%73%6A%74%75.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/xtst", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=ujdcf9oAAAAJ", "_blank");
        },
      },{
        id: 'social-semanticscholar',
        title: 'Semantic Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://www.semanticscholar.org/author/2312039643", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0005-4333-4435", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://x.com/tongxin_sjtu", "_blank");
        },
      },{
        id: 'social-xiaohongshu',
        title: 'Xiaohongshu',
        section: 'Socials',
        handler: () => {
          window.open("https://xhslink.com/m/ANKzjmTyeHb", "_blank");
        },
      },{
        id: 'social-zhihu',
        title: 'Zhihu',
        section: 'Socials',
        handler: () => {
          window.open("https://www.zhihu.com/people/santo-39-44", "_blank");
        },
      },{
        id: 'social-ipads',
        title: 'Ipads',
        section: 'Socials',
        handler: () => {
          window.open("https://ipads.se.sjtu.edu.cn/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
