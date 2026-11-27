// ============================================================================
// Weihao Huang (黄炜壕) — weihao0726.github.io Data Configuration
// Edit this file to add new papers, news, internships, or links!
// ============================================================================

window.SITE_DATA = {
  profile: {
    nameEn: "Weihao Huang",
    nameZh: "黄炜壕",
    handle: "weihao0726",
    role: {
      en: "Incoming M.S. Student · Zhejiang University",
      zh: "浙江大学 · 计算机技术硕士"
    },
    taglines: {
      en: [
        { icon: "pin", text: "Hangzhou, China" },
        { icon: "school", text: "College of CS & Tech, Zhejiang University" },
        { icon: "mentor", text: "Advised by Prof. Zuozhu Liu (ZZLab)" },
        { icon: "spark", text: "Multimodal Agents · Agentic RL · MLLM Post-Training" }
      ],
      zh: [
        { icon: "pin", text: "中国 · 杭州" },
        { icon: "school", text: "浙江大学 · 计算机科学与技术学院" },
        { icon: "mentor", text: "导师：Prof. Zuozhu Liu (刘佐珠)" },
        { icon: "spark", text: "多模态智能体 · Agentic RL · 多模态后训练" }
      ]
    },
    avatar: "./assets/avatar.jpg",
    banner: "./assets/banner.jpg",
    email: "weihaohuang093@gmail.com",
    emailDisplay: "weihaohuang093 [at] gmail.com",
    github: "https://github.com/weihao0726",
    lab: "https://zzlab.org.cn/",
    scholar: "", // Add Google Scholar URL when ready
    lastUpdated: "2026/11/27",
    heroTitle: {
      en: "BEYOND THE HORIZON",
      zh: "蒼穹の彼方へ · 科研旅途"
    },
    bannerMotto: {
      en: "Exploring General & Impactful Multimodal Intelligence",
      zh: "探索兼具通用性与影响力的多模态智能"
    },
    bio: {
      en: [
        "Hello! This is <strong>Weihao Huang (黄炜壕)</strong>. I am an incoming M.S. student in the <a href=\"https://www.cs.zju.edu.cn/csen/\" target=\"_blank\" rel=\"noopener\">College of Computer Science and Technology</a> at <a href=\"https://www.zju.edu.cn/english/\" target=\"_blank\" rel=\"noopener\">Zhejiang University</a>, advised by <a href=\"https://zzlab.org.cn/\" target=\"_blank\" rel=\"noopener\"><strong>Prof. Zuozhu Liu</strong></a>. Previously, I received my bachelor's degree from the <em>School of Artificial Intelligence, South China Normal University</em> (GPA: <strong>92/100, Top 1%</strong>).",
        "My current research interests lie in <span class=\"kw\">Multimodal Agents</span>, <span class=\"kw\">Agentic Reinforcement Learning</span>, <span class=\"kw\">Context Engineering &amp; Harness Self-Evolution</span>, and <span class=\"kw\">Multimodal Post-Training</span>.",
        "I am a highly self-motivated and quick learner with strong communication, collaboration, and practical engineering skills. I am driven by a desire to pursue research directions that are both general and impactful. If you are seeking any form of cooperation, please feel free to email me at <a href=\"mailto:weihaohuang093@gmail.com\"><strong>weihaohuang093@gmail.com</strong></a>."
      ],
      zh: [
        "你好！我是<strong>黄炜壕（Weihao Huang）</strong>，即将进入<a href=\"https://www.zju.edu.cn/\" target=\"_blank\" rel=\"noopener\">浙江大学</a><a href=\"https://www.cs.zju.edu.cn/\" target=\"_blank\" rel=\"noopener\">计算机科学与技术学院</a>攻读硕士学位，师从 <a href=\"https://zzlab.org.cn/\" target=\"_blank\" rel=\"noopener\"><strong>Prof. Zuozhu Liu（刘佐珠教授）</strong></a>。此前，我本科毕业于<em>华南师范大学人工智能学院</em>软件工程专业（GPA：<strong>92/100，专业前 1%</strong>）。",
        "我目前的研究兴趣聚焦于<span class=\"kw\">多模态智能体（Multimodal Agents）</span>、<span class=\"kw\">智能体强化学习（Agentic RL）</span>、<span class=\"kw\">上下文工程与 Harness 自进化</span>以及<span class=\"kw\">多模态大模型后训练</span>。",
        "我具有很强的自驱力与快速学习能力，具备良好的沟通协作与扎实工程实践能力，致力于探索兼具通用性与影响力的研究方向。如果你有任何形式的科研合作、实习或交流意向，非常欢迎通过邮件 <a href=\"mailto:weihaohuang093@gmail.com\"><strong>weihaohuang093@gmail.com</strong></a> 联系我。"
      ]
    },
    quote: {
      en: "I am driven by a desire to pursue research directions that are both impactful and general. If you are seeking any form of cooperation, feel free to contact me.",
      zh: "探索兼具通用性与深远影响力的研究方向。无论科研合作还是交流探讨，欢迎随时来信联系。"
    },
    quoteLabel: {
      en: "CHRONICLE NOTE · 科研初心",
      zh: "科研初心 · CHRONICLE NOTE"
    }
  },

  news: [
    {
      date: "2026.11",
      badge: "CVPR '27",
      text: {
        en: "Our co-first author paper <strong>VideoDoctor</strong> (self-evolving video debugging agent &amp; 300-case benchmark) is submitted to <strong>CVPR 2027</strong>.",
        zh: "共同第一作者论文 <strong>VideoDoctor</strong>（基于 Harness 自进化的视频缺陷诊断修复智能体与 300 例基准）投递 <strong>CVPR 2027</strong>。"
      }
    },
    {
      date: "2026.11",
      badge: "ACL '27",
      text: {
        en: "First-author work <strong>Event-LoRA</strong> (non-monotonic multimodal persona evolution via causal subspaces) targeting <strong>ACL 2027</strong>.",
        zh: "第一作者工作 <strong>Event-LoRA</strong>（基于因果子空间的非单调多模态人格演化）拟投 <strong>ACL 2027</strong>。"
      }
    },
    {
      date: "2026.10",
      badge: "Post-Train",
      text: {
        en: "Completed <strong>PRISM</strong> three-stage MLLM post-training pipeline on Qwen3-VL-4B, reaching <strong>66.8%</strong> macro-avg across 6 benchmarks (+5.3pp over Base).",
        zh: "独立完成 <strong>PRISM</strong> 三阶段多模态推理后训练系统，6 基准宏平均达 <strong>66.8%</strong>（较基座 +5.3pp）。"
      }
    },
    {
      date: "2026.09",
      badge: "ZJU",
      text: {
        en: "Joined <strong>Zhejiang University (ZJU)</strong> as a Master's student in Computer Technology, advised by <a href=\"https://zzlab.org.cn/\" target=\"_blank\" rel=\"noopener\">Prof. Zuozhu Liu</a>.",
        zh: "进入<strong>浙江大学</strong>计算机科学与技术学院攻读硕士学位，师从 <a href=\"https://zzlab.org.cn/\" target=\"_blank\" rel=\"noopener\">Prof. Zuozhu Liu</a>。"
      }
    },
    {
      date: "2026.06",
      badge: "SCNU",
      text: {
        en: "Graduated from <strong>South China Normal University</strong> in Software Engineering with GPA <strong>92/100 (Top 1%)</strong>.",
        zh: "以 GPA <strong>92/100（专业前 1%）</strong>毕业于<strong>华南师范大学</strong>人工智能学院。"
      }
    }
  ],

  publications: [
    {
      id: "videodoctor",
      venueShort: "CVPR '27 Sub",
      rankBadge: "CCF-A · Co-First",
      title: {
        en: "VideoDoctor: Self-Evolving Video Defect Diagnosis and Repair Agent and Benchmark",
        zh: "VideoDoctor：基于 Harness 自进化的视频缺陷诊断修复智能体与评测基准"
      },
      authors: {
        en: "<span class=\"self-author\">Weihao Huang*</span>, Co-Authors <span class=\"co-note\">(*Equal Contribution)</span>",
        zh: "<span class=\"self-author\">黄炜壕*</span> 等 <span class=\"co-note\">（*共同第一作者）</span>"
      },
      highlightMetric: {
        en: "Test RR 67.3% (+12.1pp) · DR 4.2% · Tokens -31.6%",
        zh: "测试集修复率 67.3% (+12.1pp) · 损伤率 4.2% · Token -31.6%"
      },
      tldr: {
        en: "Built 300-case VideoDoctor-Bench (27 defect types), Stage-Aware Context Folding (SACF, -31.6% tokens), and Pattern-Guided Harness Evolution (+12.1pp over Meta-Harness under a fixed backbone).",
        zh: "构建 300 例、27 细分缺陷基准 VideoDoctor-Bench；提出 SACF 阶段感知上下文折叠（降本 31.6% 且同步涨点）与模式引导 Harness 自进化（4 轮测试集修复率 55.3%→67.3%）。"
      },
      abstract: {
        en: "Generated and programmatic videos frequently suffer from localized visual, textual, or audio defects where full resampling or Context-IR rewriting damages 21%–31% of originally correct content. We introduce VideoDoctor-Bench (300 human-verified cases across 6 domains and 27 fine-grained defect types) and a closed-loop L1-Detect → L2-Plan → L3-Repair & Verify debugging agent. To tame long-horizon multimodal context blowup, we propose Stage-Aware Context Folding (SACF), combining deterministic tool-level compression with one-time L2→L3 handoff folding (-31.6% cumulative tokens while raising RR from 48.9% to 55.3%). We further propose Pattern-Guided Harness Evolution under a fixed backbone, pushing 240-case held-out Test RR to 67.3% (+12.1pp over Meta-Harness) and lowering Damage Rate to 4.2%.",
        zh: "生成式与程序化视频常出现局部画面、字幕或音轨瑕疵，直接重采样或改写重生成会破坏 21%–31% 原本正确的内容。本文构建 300 例、6 大类 27 细分缺陷基准 VideoDoctor-Bench 与 L1 诊断冻结→L2 最小范围规划→L3 修复复检闭环智能体；提出双层阶段感知上下文折叠 SACF，累计输入 Token 降低 31.6% 且修复率由 48.9% 升至 55.3%；进一步在固定底座下提出模式引导的 Harness 自进化，4 轮后 240 例测试集修复率跃升至 67.3%（超 Meta-Harness +12.1pp），损伤率压至 4.2%。"
      },
      tags: ["Multimodal Agents", "Context Folding", "Harness Evolution", "Video Debugging"],
      teaser: "./assets/teaser_videodoctor.svg",
      videoDemo: "./assets/videodoctor_demo.mp4",
      bibtex: `@article{huang2027videodoctor,
  title={VideoDoctor: Self-Evolving Video Defect Diagnosis and Repair Agent and Benchmark},
  author={Huang, Weihao and others},
  journal={CVPR Submission},
  year={2027}
}`
    },
    {
      id: "eventlora",
      venueShort: "ACL '27 Target",
      rankBadge: "CCF-A · First Author",
      title: {
        en: "Event-LoRA: Non-Monotonic Multimodal Persona Evolution via Causal Subspaces",
        zh: "Event-LoRA：基于因果子空间的非单调多模态人格演化"
      },
      authors: {
        en: "<span class=\"self-author\">Weihao Huang</span>, Co-Authors <span class=\"co-note\">(First Author)</span>",
        zh: "<span class=\"self-author\">黄炜壕</span> 等 <span class=\"co-note\">（第一作者）</span>"
      },
      highlightMetric: {
        en: "PA-Acc 89.4% · NMRR 88.6% (+29.9pp) · +8.1% FLOPs",
        zh: "偏好对齐 89.4% · 非单调恢复 88.6% (+29.9pp) · 仅 +8.1% FLOPs"
      },
      tldr: {
        en: "Dual-pathway static/dynamic LoRA with SparseMax exact-zero routing, 105° blunt-angle causal subspace masking with stop-gradient for zero-retraining revival, and online KDE + Slerp consolidation.",
        zh: "冻结 Qwen2.5-VL-3B 主干，以双通路 LoRA + SparseMax 精确零路由解耦静态人格与动态事件；遇 NLI 冲突推入 105° 钝角负余弦半空间并对旧槽 stop-gradient 实现零重训拓扑复活。"
      },
      abstract: {
        en: "Long-term multimodal personalization is inherently non-monotonic: stable user traits are temporarily suppressed by transient events and later revert. Event-LoRA freezes Qwen2.5-VL-3B and decouples static persona and dynamic event LoRA slots with SparseMax exact-zero simplex routing and OOD slot allocation. Upon lightweight NLI contradiction detection, Causal-Inhibited Contrastive Loss pushes the active slot into a 105° obtuse negative-cosine half-space while applying stop-gradient to historical slots, enabling destructive forward masking and zero-retraining topological revival. Governed by online Gaussian KDE ternary entropy gating and offline synaptic pruning / Slerp spherical consolidation, Event-LoRA achieves 89.4% PA-Acc, 99.2% Fidelity, and 88.6% NMRR (+29.9pp over MoE-LoRA) on TCPC-MM at only +8.1% FLOPs.",
        zh: "长期多模态个性化具有强非单调性：稳定偏好会被临时事件短暂抑制并在事后恢复。Event-LoRA 冻结 Qwen2.5-VL-3B 主干，用静态人格与动态事件双通路 LoRA 结合 SparseMax 精确零路由解耦记忆；遇 NLI 冲突时将新槽推入 105° 钝角负余弦半空间并对旧槽 stop-gradient，实现前向相消掩蔽与零重训拓扑复活；辅以在线 KDE 熵漂移三态门控与离线 Slerp 球面合并，在 TCPC-MM 基准上实现 89.4% 对齐率、99.2% 通用保真与 88.6% 非单调恢复率。"
      },
      tags: ["Multimodal Personalization", "SparseMax", "105° Causal Subspace", "Slerp"],
      teaser: "./assets/teaser_eventlora.svg",
      bibtex: `@article{huang2027eventlora,
  title={Event-LoRA: Non-Monotonic Multimodal Persona Evolution via Causal Subspaces},
  author={Huang, Weihao and others},
  journal={ACL Submission},
  year={2027}
}`
    }
  ],

  education: [
    {
      year: "2026",
      period: "2026.09 – 2029.06",
      location: { en: "Hangzhou, China", zh: "中国 · 杭州" },
      org: { en: "Zhejiang University (ZJU)", zh: "浙江大学（985）" },
      abbr: "ZJU",
      glow: "rgba(30, 75, 143, 0.16)",
      badgeBg: "linear-gradient(135deg, #16386e, #3367b0)",
      role: { en: "M.S. in Computer Technology · Advised by Prof. Zuozhu Liu", zh: "计算机技术 · 硕士 · 导师：Prof. Zuozhu Liu" },
      bullets: {
        en: [
          "College of Computer Science and Technology · <a href=\"https://zzlab.org.cn/\" target=\"_blank\" rel=\"noopener\">ZZLab</a>.",
          "Researching Multimodal Agents, Agentic RL, and Multimodal Post-Training."
        ],
        zh: [
          "计算机科学与技术学院 · <a href=\"https://zzlab.org.cn/\" target=\"_blank\" rel=\"noopener\">ZZLab</a>。",
          "聚焦多模态智能体、Agentic RL 与多模态大模型后训练方向。"
        ]
      }
    },
    {
      year: "2022",
      period: "2022.09 – 2026.06",
      location: { en: "Guangzhou, China", zh: "中国 · 广州" },
      org: { en: "South China Normal University (SCNU)", zh: "华南师范大学（211）" },
      abbr: "SCNU",
      glow: "rgba(212, 115, 154, 0.15)",
      badgeBg: "linear-gradient(135deg, #b85680, #df8cb0)",
      role: { en: "B.Eng. in Software Engineering · School of Artificial Intelligence", zh: "软件工程 · 本科 · 人工智能学院" },
      bullets: {
        en: [
          "GPA: <strong>92/100 (Top 1%)</strong>.",
          "Built strong foundations in deep learning, multimodal models, and scalable engineering."
        ],
        zh: [
          "GPA <strong>92/100（专业前 1%）</strong>。",
          "打下扎实的深度学习、多模态模型与工程实践基础。"
        ]
      }
    }
  ],

  projects: [
    {
      id: "agentopsd",
      category: { en: "AGENTIC RL SYSTEM", zh: "Agentic RL 系统" },
      title: {
        en: "TurnScope / AgentOPSD",
        zh: "TurnScope / AgentOPSD 电商购物智能体"
      },
      metric: { en: "SR 69.6% (+6.4pp) · 7.76 Turns", zh: "完成率 69.6% (+6.4pp) · 7.76 轮" },
      desc: {
        en: "Independent WebShop multi-turn RL system on Qwen2.5-3B: parameter-shared privileged self-teacher + log-odds recursive Bayesian credit assignment with bounded sign-preserving GRPO reshaping and zero inference overhead.",
        zh: "独立开发的 WebShop 多轮购物智能体：共享参数特权自教师 + Log-Odds 递归贝叶斯信用分配 + 有界保号乘子重塑 GRPO，推理零开销，500 题完成率达 69.6%。"
      },
      teaser: "./assets/teaser_agentopsd.svg",
      tags: ["Agentic RL", "GRPO", "OPSD", "Bayesian Credit"]
    },
    {
      id: "prism",
      category: { en: "MLLM POST-TRAINING", zh: "多模态后训练" },
      title: {
        en: "PRISM Multimodal Reasoner",
        zh: "PRISM 图表与数理多模态推理模型"
      },
      metric: { en: "6-Bench 66.8% (+5.3pp) · Fmt 99.0%", zh: "6 基准 66.8% (+5.3pp) · 格式 99.0%" },
      desc: {
        en: "Three-stage post-training on Qwen3-VL-4B: 300K QLoRA SFT → Black-Box MoE-OPD (4-expert Top-2 discriminator, 91.2% acc) → difficulty-filtered regularized GRPO, outperforming SFT→GRPO by +3.6pp across 6 benchmarks.",
        zh: "三阶段多模态推理后训练系统：300K QLoRA 冷启动 → 黑盒 4 专家 MoE-OPD 对抗预对齐 → 难度筛选正则 GRPO，6 基准较 SFT 直连 GRPO 净胜 +3.6pp。"
      },
      teaser: "./assets/teaser_prism.svg",
      tags: ["MoE-OPD", "Sparse Upcycling", "RLVR", "Multimodal"]
    },
    {
      id: "vd-bench",
      category: { en: "BENCHMARK & HARNESS", zh: "基准与上下文工程" },
      title: {
        en: "VideoDoctor-Bench & SACF",
        zh: "VideoDoctor-Bench 与 SACF 引擎"
      },
      metric: { en: "300 Cases · 27 Defects · -31.6% Tokens", zh: "300 例 · 27 类缺陷 · 降本 31.6%" },
      desc: {
        en: "Deterministic multimodal context-folding middleware (tool-level compression + schema-validated L2→L3 handoff folding) paired with a 300-case human-verified video debugging benchmark.",
        zh: "多模态长程上下文确定性折叠中间件（工具级压缩 + L2→L3 强制校验交接）及 300 例人工核验视频调试基准。"
      },
      teaser: "./assets/teaser_videodoctor.svg",
      videoDemo: "./assets/videodoctor_demo.mp4",
      tags: ["Context Folding", "Tool-Use", "SACF", "RSI"]
    }
  ],

  skills: [
    {
      label: { en: "Multimodal Agents", zh: "智能体开发" },
      value: "Multimodal Agents · Tool-Use · Agent Harness · Context Engineering · Recursive Self-Improvement (RSI)"
    },
    {
      label: { en: "LLM / MLLM Post-Training", zh: "大模型后训练" },
      value: "LoRA / QLoRA · Agentic RL · GRPO · On-Policy Self-Distillation (OPSD) · Black-Box OPD"
    },
    {
      label: { en: "Training & Serving Infra", zh: "训练与推理工程" },
      value: "PyTorch · veRL · LLaMA-Factory · DeepSpeed · FSDP · vLLM · SGLang · Ray"
    }
  ]
};
