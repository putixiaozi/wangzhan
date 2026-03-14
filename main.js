(function () {
  const siteContent = {
    heroBadges: [
      "科研演示友好",
      "多策略比较",
      "结构对照内置",
      "结果可导出"
    ],
    heroStats: [
      {
        title: "5 种",
        detail: "免疫策略可直接横向比较"
      },
      {
        title: "6 类",
        detail: "输出成果适合论文与汇报"
      },
      {
        title: "1 套",
        detail: "从导入到结论的完整工作流"
      }
    ],
    heroPanels: [
      {
        title: "Data Intake",
        body: "CSV / XLS / XLSX 边表导入，降低前期数据整理门槛。"
      },
      {
        title: "Strategy Lab",
        body: "随机、度、介数、K-Shell 与手动免疫一键对比。"
      },
      {
        title: "Output Pack",
        body: "图表、热力图、快照、Excel 与报告统一导出。"
      }
    ],
    tags: [
      "从边表到结果的一条龙流程",
      "默认包含网络结构解释能力",
      "更适合做产品展示和课程演示",
      "产品首页与文档中心分离"
    ],
    highlights: [
      {
        label: "All-In-One Workflow",
        title: "把复杂网络传播分析，收敛成一套能直接拿来展示的软件流程。",
        body: "官网首先要回答的是“为什么它像一个产品”。这款软件不要求用户在多个脚本、表格和图表之间跳转，而是把数据导入、传播仿真、策略比较、结构解释和结果导出统一在同一套叙事里。",
        bullets: [
          "更适合课堂演示、答辩汇报和项目展示",
          "比只展示代码或单篇文章更容易建立产品感"
        ]
      },
      {
        label: "Built For Comparison",
        title: "重点不是跑一次模型，而是系统比较不同干预与结构条件下的差异。",
        body: "真正有产品价值的地方，在于你可以把策略、参数和结构放进同一个实验框架里比较，从而更快回答“哪种方案更有效”。",
        bullets: [
          "同一参数组下比较五类免疫策略",
          "参数扫描与零模型结果直接进入解释链条"
        ]
      },
      {
        label: "Presentation Ready",
        title: "输出结果天然面向汇报，而不只是面向程序运行。",
        body: "SIR 曲线、策略对比图、网络快照、敏感性热力图和文本报告组成完整成果包，让这个项目看起来更像正式软件，而不是研究草稿。",
        bullets: [
          "适合写论文、做课程报告和项目答辩",
          "适合对外演示“软件能交付什么”"
        ]
      }
    ],
    modules: [
      {
        label: "Data Layer",
        title: "网络数据导入",
        body: "支持 `.csv`、`.xls`、`.xlsx` 边表文件，可选读取权重列，并自动构建无向网络。"
      },
      {
        label: "Prep Engine",
        title: "网络预处理",
        body: "自动提取最大连通分量、标准化边权，并计算度、介数与核心层级等结构指标。"
      },
      {
        label: "Simulation Core",
        title: "参数化 SIR 仿真",
        body: "支持传播率 β、恢复率 μ、模拟步数、初始感染节点数和免疫比例，记录完整传播轨迹。"
      },
      {
        label: "Intervention Lab",
        title: "免疫策略比较",
        body: "内置随机、度中心性、介数中心性、K-Shell 核心免疫和手动免疫五类策略。"
      },
      {
        label: "Structure Analysis",
        title: "零模型与结构判断",
        body: "通过零模型对照、小世界与无标度分析，解释传播结果受哪些结构因素影响。"
      },
      {
        label: "Output Studio",
        title: "图表与报告导出",
        body: "输出 SIR 曲线、感染对比图、网络快照、敏感性热力图、文本报告与 Excel 结果表。"
      }
    ],
    workflow: [
      {
        step: "01",
        title: "导入边表数据",
        body: "读取 source、target 和可选 weight 列，构建传播所依赖的原始网络。"
      },
      {
        step: "02",
        title: "完成网络预处理",
        body: "提取最大连通分量，标准化权重，并计算度、介数和 core number 等结构指标。"
      },
      {
        step: "03",
        title: "配置传播与干预参数",
        body: "设置 β、μ、初始感染数、免疫比例、模拟步数和需要比较的免疫策略。"
      },
      {
        step: "04",
        title: "运行多轮仿真",
        body: "按时间步推进传播，统计 S、I、R 曲线，并对不同策略或参数组合进行重复实验。"
      },
      {
        step: "05",
        title: "解释结果与导出材料",
        body: "生成图表、报告和结构分析结果，用于解释传播规模、爆发速度与关键节点作用。"
      }
    ],
    outputs: [
      {
        label: "Visual Output",
        title: "SIR 时间演化曲线",
        body: "展示 S、I、R 三类节点随时间的变化，用于解释传播是否爆发、何时达峰。"
      },
      {
        label: "Strategy Compare",
        title: "不同策略对比图",
        body: "把随机免疫与中心性策略放到同一视图里，更适合向非技术读者快速讲清差异。"
      },
      {
        label: "Snapshot",
        title: "网络传播快照",
        body: "在关键时间点保存网络状态图，让传播路径和节点状态变化真正可视化。"
      },
      {
        label: "Sensitivity",
        title: "参数热力图与扫描结果",
        body: "用于展示参数变化带来的临界区域和相变边界，适合论文和答辩展示。"
      },
      {
        label: "Report Pack",
        title: "文本报告与 Excel 记录",
        body: "自动沉淀参数、策略组合与关键指标，方便归档、复现实验和对外分发。"
      },
      {
        label: "Structural Evidence",
        title: "零模型结构对照",
        body: "帮助解释传播结果究竟来自参数设定，还是来自网络结构本身。"
      }
    ],
    solutions: [
      {
        label: "Public Health",
        title: "公共卫生传播分析",
        body: "在接触网络上评估疾病是否会爆发、哪些接触节点值得优先干预，以及有限资源下的防控优先级。"
      },
      {
        label: "Social Media",
        title: "社交平台与谣言治理",
        body: "分析谣言最可能沿哪条链路扩散、哪些账号是桥梁节点，以及封禁、限流或预警哪种策略更有效。"
      },
      {
        label: "Cybersecurity",
        title: "网络安全与蠕虫扩散",
        body: "用于模拟恶意代码在主机网络中的传播路径，识别应优先加固的关键主机与薄弱链路。"
      }
    ],
    resources: [
      {
        label: "Web Doc",
        title: "完整说明书页面",
        body: "适合在线阅读、演示和分享，包含目录导航、关键公式和使用建议。",
        href: "article.html"
      },
      {
        label: "Markdown",
        title: "源文档 Markdown",
        body: "保留原始文稿，便于继续迭代、版本管理或迁移到其他平台。",
        href: "SIR(传染病模型)%20网络传播仿真软件.md"
      },
      {
        label: "Export HTML",
        title: "导出版 HTML",
        body: "保留一份适合单独打开和分发的 HTML 文档版本，便于打印、存档或分享。",
        href: "SIR(传染病模型)%20网络传播仿真软件-formatted.html"
      }
    ],
    article: {
      kicker: "软件说明书 / Network Diffusion",
      title: "SIR 网络传播仿真软件说明书",
      summary:
        "这份说明书面向科研、教学和行业分析场景，重点解释软件的定位、理论模型、参数含义、免疫策略、输出指标、操作流程以及模型边界，帮助读者在“能跑”之外理解“为什么这样设计”。",
      meta: [
        { label: "模型基础", value: "SIR 传播动力学" },
        { label: "结构基础", value: "复杂网络分析" },
        { label: "典型输出", value: "图表 / 报告 / Excel" },
        { label: "适用对象", value: "科研 / 教学 / 分析汇报" }
      ],
      quickPoints: [
        "适合研究疾病、谣言、信息、蠕虫与风险在网络中的扩散过程。",
        "软件不是只做一次仿真，而是强调结构解释、策略比较与结果输出。",
        "推荐把它当成“网络传播实验台”，而不只是参数计算器。",
        "若用于正式决策，应结合真实业务机制、数据质量和情境约束做二次判断。"
      ],
      sidebarFacts: [
        {
          title: "输入文件",
          body: "边表至少包含 source 和 target，可选 weight。"
        },
        {
          title: "关键参数",
          body: "β 控制传播速度，μ 控制恢复速度，免疫比例决定预先保护规模。"
        },
        {
          title: "重点比较",
          body: "随机、度中心性、介数中心性、K-Shell 与手动免疫。"
        },
        {
          title: "高价值输出",
          body: "SIR 曲线、策略对比图、热力图、网络快照和文字报告。"
        }
      ],
      caveats: [
        "SIR 假设节点在恢复后不再回到易感状态，若场景存在重复感染，需要改用 SIS、SEIR 等模型。",
        "网络数据质量会直接影响结果；缺失关键边、时间戳或权重时，模型结论可能偏离真实传播过程。",
        "中心性免疫不一定总优于随机免疫，结果要结合具体网络结构判断。",
        "零模型和敏感性分析提供的是解释证据，不是对未来的保证。",
        "用于政策或业务决策时，应把仿真结果视为辅助证据，而不是唯一依据。"
      ],
      sections: [
        {
          id: "overview",
          number: "01",
          title: "软件定位与适用对象",
          summary: "先说清楚软件解决什么问题，以及它更适合谁。",
          paragraphs: [
            "本软件是一套面向网络传播过程分析的可视化仿真工具。它以经典 SIR 模型为传播核心，同时引入复杂网络分析、免疫策略设计、零模型对照和敏感性分析，形成从数据导入到结果解释的一体化工作流。",
            "它适合三类使用者。第一类是科研与教学用户，他们需要可重复、可解释、可展示的传播实验平台；第二类是行业分析人员，他们更关心关键节点识别、干预优先级和结果可视化；第三类是需要做项目汇报的人，他们希望把模型原理、仿真结果和结论整理成一套可展示材料。",
            "因此，这个软件的价值不只是“把感染曲线画出来”，而是把网络结构、传播机制和干预策略放到同一个分析界面里，让用户能同时回答规模、速度、结构和策略这四类问题。 "
          ],
          bullets: [
            "适合疾病传播、信息扩散、谣言治理、蠕虫传播和风险传染等场景。",
            "适合用作论文实验平台、课堂演示工具和决策分析辅助界面。"
          ],
          tip: {
            title: "建议理解方式",
            body: "把它当成一个网络传播实验台，而不是只为某一个行业定制的单用途软件。"
          }
        },
        {
          id: "model",
          number: "02",
          title: "理论模型与关键公式",
          summary: "SIR 是基础，但网络结构决定传播是否真正爆发。",
          paragraphs: [
            "在本软件中，每个节点都处于 S、I、R 三种状态之一：S 表示易感，I 表示感染，R 表示恢复或移除。传播过程在网络图 G = (V, E) 上按离散时间步推进，节点之间是否相连、边的权重大小，以及感染节点的分布，共同决定扩散范围。",
            "对于任意易感节点 i，如果它在时刻 t 接触到多个感染邻居，则系统会累积这些暴露效应，而不是只看其中一个感染源。这样的处理更符合真实网络传播中的叠加特征，尤其适用于社交关系网、设备通信网和合作网络等多源接触环境。",
            "理论上，软件还会结合网络度分布估计传播潜力。如果高阶节点占比较高、桥梁节点明显，即使 β 和 μ 不变，传播也可能从局部扩散迅速转向全局爆发。"
          ],
          bullets: [
            "β 越大，传播越快；μ 越大，感染节点退出传播状态越快。",
            "网络结构不是背景板，而是传播动力的一部分。"
          ],
          formula: "G = (V, E)\nP(i 在 t+1 被感染) = 1 - Π(1 - β · wji), 其中 j 属于 i 的感染邻居集合\nP(i 在 t+1 恢复) = μ\nR0 ≈ (β / μ) × (⟨k²⟩ / ⟨k⟩ - 1)",
          tip: {
            title: "解释重点",
            body: "如果同样的参数在不同网络上得到完全不同的结果，通常不是模型错了，而是网络结构本来就在改变传播路径。"
          }
        },
        {
          id: "data",
          number: "03",
          title: "数据输入与网络预处理",
          summary: "传播仿真之前，先把网络本身整理干净。",
          paragraphs: [
            "软件要求输入网络边表数据。最基本的数据至少包含 source 和 target 两列，如果有强弱关系、接触强度或通信频率，还可以添加 weight 列。软件会自动读取这些列并构建无向图网络。",
            "在进入传播仿真之前，软件会先完成一组必要的预处理操作，包括提取最大连通分量、标准化边权、计算节点度和中心性指标。这一步并非附加功能，而是为了保证传播实验在结构上具有可比性和可解释性。",
            "如果原始网络本身不连通，传播只能在局部子图中进行。此时直接在整个网络上比较不同策略，往往会引入解释偏差，因此软件默认重点分析最大连通分量。"
          ],
          bullets: [
            "输入文件支持 CSV、XLS、XLSX。",
            "建议在导入前先统一节点编号格式，避免同一节点被拆成多个标签。"
          ],
          tip: {
            title: "实践建议",
            body: "如果数据里包含时间戳、方向性或多层关系，这个版本可先做静态网络分析；需要动态传播时，可以作为下一步扩展方向。"
          }
        },
        {
          id: "strategies",
          number: "04",
          title: "仿真流程与免疫策略",
          summary: "真正有价值的不是“跑一次”，而是比较不同干预方案。",
          paragraphs: [
            "用户可以设置传播率 β、恢复率 μ、模拟步数、初始感染节点数、免疫比例和需要比较的策略组合。仿真开始后，系统会按时间步更新 S、I、R 三类节点数量，并记录整个传播轨迹。",
            "软件内置五类免疫策略。随机免疫适合作为基准方案；度中心性免疫适合优先处理高连接节点；介数中心性免疫适合切断桥梁节点；K-Shell 免疫适合关注网络核心层；手动免疫则适合做定制化方案和案例演示。",
            "通过把这些策略放在同一网络、同一参数组下比较，用户可以更清楚地看到：究竟是保护关键节点更有效，还是扩大保护比例更有效；究竟是延迟峰值更重要，还是压低最终感染规模更重要。"
          ],
          bullets: [
            "随机免疫适合做对照组。",
            "度中心性免疫通常计算快，适合大网络。",
            "介数中心性和 K-Shell 更强调结构位置，而不只是连接数量。"
          ],
          tip: {
            title: "阅读结果时要注意",
            body: "一种策略的“最好”往往依赖目标函数。你要压低峰值、缩短持续时间，还是降低最终感染规模，最优解可能并不相同。"
          }
        },
        {
          id: "outputs",
          number: "05",
          title: "输出指标与结果解读",
          summary: "结果不仅要能看，还要能解释和复用。",
          paragraphs: [
            "每次仿真结束后，软件会输出一组关键指标，包括感染峰值、最终感染规模、攻击率、感染曲线面积、达峰时间、疫情持续时间以及理论 R0 估计值。这些指标分别对应传播规模、爆发速度和总体负担等不同分析维度。",
            "在可视化层面，软件会生成 SIR 曲线、不同策略的感染对比图、关键时间点的网络快照、二维参数热力图和敏感性分析图。对于非专业受众，图表比公式更容易说明问题；对于科研写作，指标和图表可以形成完整证据链。",
            "软件还支持文本报告与 Excel 导出，便于把实验设置、参数组、核心结果和结论整理成可重复的记录。这一点对于论文附录、项目申报材料和教学实验报告都很重要。"
          ],
          bullets: [
            "峰值和达峰时间适合解释“压力什么时候最大”。",
            "AUC 和持续时间适合解释“系统被影响了多久”。",
            "零模型对照适合解释“为什么这个网络特别容易传播”。"
          ],
          tip: {
            title: "输出建议",
            body: "给非专业读者展示时优先用策略对比图和网络快照；给专业读者展示时再补充指标定义、参数表和结构分析。"
          }
        },
        {
          id: "scenarios",
          number: "06",
          title: "典型应用场景",
          summary: "模型通用，但解释必须贴合场景。",
          paragraphs: [
            "在公共卫生场景中，这个工具可用于分析接触网络上疾病是否会形成大规模扩散、哪些人群或接触节点值得优先干预，以及在资源有限条件下应如何分配免疫策略。",
            "在社交平台治理中，它可以模拟谣言或错误信息如何沿社交关系传播，识别桥梁账号和超级传播者，并比较预警、限流和重点干预的相对效果。",
            "在网络安全场景中，传播对象可被理解为恶意代码、漏洞利用链或配置错误，通过主机或设备之间的连接关系来分析风险扩散路径和优先加固节点。"
          ],
          bullets: [
            "同一个模型框架可以迁移到多种“可传播对象”。",
            "迁移时最重要的是重新解释节点、边和权重的现实含义。"
          ],
          tip: {
            title: "不要机械套用",
            body: "模型可以跨场景复用，但感染、恢复和免疫的业务含义必须重新定义，否则图能跑出来，结论却不一定成立。"
          }
        },
        {
          id: "operations",
          number: "07",
          title: "操作流程与使用建议",
          summary: "让第一次打开软件的人也知道从哪里开始。",
          paragraphs: [
            "初次使用时，建议先用一个小规模网络跑通完整流程。先选择数据文件和输出目录，再使用一组保守的默认参数，例如 β = 0.3~0.5、μ = 0.1、模拟步数 50、初始感染节点数 3~5、免疫比例 0.02 或 0.05。",
            "策略选择上，第一次实验建议至少同时勾选随机免疫、度中心性免疫和介数中心性免疫，这样可以快速看出结构型策略是否显著优于随机策略。随后再加入 K-Shell 或手动免疫进行更细的比较。",
            "如果你需要做汇报，建议同时导出 SIR 曲线、感染对比图、网络快照和文本报告。曲线解释动态，快照解释结构，报告负责沉淀参数与结论，三者配合会比单张图更完整。"
          ],
          bullets: [
            "小网络先跑流程，大网络再做正式比较。",
            "先确定目标指标，再谈哪个策略更好。",
            "结果导出时保留参数记录，方便复现实验。"
          ],
          tip: {
            title: "新手顺序",
            body: "先看传播有没有爆发，再看哪个策略最有效，最后再做敏感性分析，不要一开始就把所有功能同时打开。"
          }
        },
        {
          id: "limits",
          number: "08",
          title: "模型边界与扩展方向",
          summary: "模型越好用，越要清楚它不解决什么。",
          paragraphs: [
            "当前说明书所描述的软件基于静态网络和标准 SIR 机制，因此默认节点恢复后不会再次感染，也不显式处理潜伏期、个体异质性行为变化和随时间变化的网络拓扑。这些都是需要在解释结果时明确告知的假设。",
            "如果实际问题涉及重复感染、潜伏传播、行为干预或网络实时变化，可以考虑进一步扩展到 SIS、SEIR、时变网络或多层网络模型。当前版本依然可以作为第一层结构化分析工具，用于快速筛查风险和比较策略。",
            "换句话说，这个软件最适合回答的是“在给定网络与机制下，传播会如何演化、哪些节点更关键、哪些策略更值得优先试”，而不是替代所有现实世界的复杂机制建模。"
          ],
          bullets: [
            "模型简化越强，结果解释时越要谨慎。",
            "扩展方向包括时变网络、多层网络、异质感染率和真实时间戳驱动的传播。"
          ],
          tip: {
            title: "推荐表达方式",
            body: "在正式汇报里把结果表述成“基于当前假设的传播趋势与策略比较”，而不是“对真实系统的绝对预测”。"
          }
        }
      ]
    }
  };

  const qs = (selector, root = document) => root.querySelector(selector);
  const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function renderHome() {
    fillGrid("#hero-badges", siteContent.heroBadges, renderHeroBadge);
    fillGrid("#hero-stats", siteContent.heroStats, renderStatCard);
    fillGrid("#hero-panels", siteContent.heroPanels, renderHeroPanel);
    fillGrid("#tag-row", siteContent.tags, renderTag);
    fillGrid("#highlight-grid", siteContent.highlights, renderShowcaseCard);
    fillGrid("#module-grid", siteContent.modules, renderCard);
    fillGrid("#workflow-list", siteContent.workflow, renderTimelineItem);
    fillGrid("#output-grid", siteContent.outputs, renderCard);
    fillGrid("#solution-grid", siteContent.solutions, renderCard);
    fillGrid("#resource-grid", siteContent.resources, renderResourceCard);
  }

  function renderArticle() {
    const article = siteContent.article;

    setText("#article-kicker", article.kicker);
    setText("#article-title", article.title);
    setText("#article-summary", article.summary);

    const meta = qs("#article-meta");
    if (meta) {
      meta.innerHTML = article.meta.map(renderMetaCard).join("");
    }

    const quickPoints = qs("#quick-points");
    if (quickPoints) {
      quickPoints.innerHTML = article.quickPoints.map((item) => `<li>${item}</li>`).join("");
    }

    fillGrid("#sidebar-facts", article.sidebarFacts, renderSidebarFact);

    const toc = qs("#toc-nav");
    if (toc) {
      toc.innerHTML = article.sections
        .map(
          (section) => `
            <a class="toc-link" href="#${section.id}">
              <span class="toc-link__num">${section.number}</span>
              <span>${section.title}</span>
            </a>
          `
        )
        .join("");
    }

    const sectionsHost = qs("#article-sections");
    if (sectionsHost) {
      sectionsHost.innerHTML = article.sections
        .map(
          (section, index) => `
            <section id="${section.id}" class="article-section reveal" style="--delay: ${index * 70}ms">
              <div class="article-section__header">
                <div class="article-section__index">${section.number}</div>
                <div>
                  <p class="article-section__kicker">Section ${section.number}</p>
                  <h2>${section.title}</h2>
                </div>
                <p class="article-section__summary">${section.summary}</p>
              </div>
              <div class="article-section__body">
                ${section.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
                <ul>
                  ${section.bullets.map((item) => `<li>${item}</li>`).join("")}
                </ul>
                ${section.formula ? `<div class="formula-box"><pre>${section.formula}</pre></div>` : ""}
                <div class="tip-box">
                  <strong>${section.tip.title}</strong>
                  <p>${section.tip.body}</p>
                </div>
              </div>
            </section>
          `
        )
        .join("");
    }

    const caveatList = qs("#caveat-list");
    if (caveatList) {
      caveatList.innerHTML = article.caveats.map((item) => `<li>${item}</li>`).join("");
    }

    initReadingProgress();
    initActiveToc();
  }

  function renderHeroBadge(item, index) {
    return `<span class="hero-badge reveal" style="--delay: ${index * 50}ms">${item}</span>`;
  }

  function renderStatCard(item, index) {
    return `
      <div class="stat-card reveal" style="--delay: ${index * 70}ms">
        <strong>${item.title}</strong>
        <span>${item.detail}</span>
      </div>
    `;
  }

  function renderHeroPanel(item, index) {
    return `
      <div class="hero-panel reveal" style="--delay: ${index * 70}ms">
        <strong>${item.title}</strong>
        <p>${item.body}</p>
      </div>
    `;
  }

  function renderTag(item, index) {
    return `<div class="tag-pill reveal" style="--delay: ${index * 60}ms">${item}</div>`;
  }

  function renderShowcaseCard(item, index) {
    return `
      <article class="showcase-card showcase-card--${index} reveal" style="--delay: ${index * 80}ms">
        <span class="card__label">${item.label}</span>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
        <ul class="showcase-card__list">
          ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
        </ul>
      </article>
    `;
  }

  function renderCard(item, index) {
    return `
      <article class="card reveal" style="--delay: ${index * 70}ms">
        <span class="card__label">${item.label}</span>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </article>
    `;
  }

  function renderResourceCard(item, index) {
    return `
      <a class="card reveal" style="--delay: ${index * 70}ms" href="${item.href}">
        <span class="card__label">${item.label}</span>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
        <span class="resource-card__foot">打开资源</span>
      </a>
    `;
  }

  function renderTimelineItem(item, index) {
    return `
      <article class="timeline-item reveal" style="--delay: ${index * 80}ms">
        <span class="timeline-item__step">Step ${item.step}</span>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </article>
    `;
  }

  function renderMetaCard(item) {
    return `
      <div class="meta-card">
        <strong>${item.value}</strong>
        <span>${item.label}</span>
      </div>
    `;
  }

  function renderSidebarFact(item, index) {
    return `
      <div class="sidebar-fact reveal" style="--delay: ${index * 60}ms">
        <strong>${item.title}</strong>
        <p>${item.body}</p>
      </div>
    `;
  }

  function fillGrid(selector, items, renderer) {
    const host = qs(selector);
    if (!host) {
      return;
    }
    host.innerHTML = items.map((item, index) => renderer(item, index)).join("");
  }

  function setText(selector, text) {
    const node = qs(selector);
    if (node) {
      node.textContent = text;
    }
  }

  function initReadingProgress() {
    const article = qs("#article-content");
    const bar = qs("#reading-progress-bar");

    if (!article || !bar) {
      return;
    }

    const update = () => {
      const top = article.offsetTop;
      const height = article.offsetHeight;
      const viewport = window.innerHeight;
      const denominator = Math.max(height - viewport * 0.45, 1);
      const progress = ((window.scrollY - top + viewport * 0.28) / denominator) * 100;
      const clamped = Math.min(100, Math.max(0, progress));
      bar.style.width = `${clamped}%`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  function initActiveToc() {
    const links = qsa(".toc-link");
    const sections = qsa(".article-section");

    if (!links.length || !sections.length || !("IntersectionObserver" in window)) {
      return;
    }

    const byId = new Map(links.map((link) => [link.getAttribute("href").slice(1), link]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          links.forEach((link) => {
            link.classList.remove("is-active");
            link.removeAttribute("aria-current");
          });
          const active = byId.get(entry.target.id);
          if (active) {
            active.classList.add("is-active");
            active.setAttribute("aria-current", "true");
          }
        });
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0.14
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function setYear() {
    qsa("[data-year]").forEach((node) => {
      node.textContent = String(new Date().getFullYear());
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setYear();
    const page = document.body.dataset.page;
    if (page === "home") {
      renderHome();
    }
    if (page === "article") {
      renderArticle();
    }
  });
})();
