/* Bilingual content: [中文, English]. */
const allProjects = [
  {
    "id": "grating",
    "title": [
      "硅基波导光栅：双偏振耦合仿真",
      "Silicon waveguide gratings: dual-polarization coupling"
    ],
    "meta": [
      "西安电子科技大学 · 本科毕业设计 · Lumerical FDTD",
      "Xidian · Undergraduate thesis · Lumerical FDTD"
    ],
    "image": "thesis-model.webp",
    "caption": [
      "FDTD 仿真模型",
      "FDTD simulation model"
    ],
    "sections": [
      [
        [
          "问题与方法",
          "如何让同一硅光光栅同时有效耦合 TE 与 TM 两种偏振？我使用 Lumerical FDTD 建立硅波导光栅模型，设置光源与监视器，观察 1550 nm 附近的耦合效率和场分布。依据文献固定初始周期，再采用控制变量的方式扫描占空比与刻蚀深度，分别分析两种模式，最后寻找兼顾二者的参数组合。"
        ],
        [
          "实现的内容",
          "我完成了模型搭建、参数扫描、光场可视化与结果比较。共同参数为占空比 0.65、刻蚀深度 0.19 μm，对应 TE 约 43%、TM 约 13.3% 的仿真耦合效率。"
        ],
        [
          "关键发现",
          "同一参数下，TE 与 TM 耦合效率仍有明显差距，偏振不敏感的目标尚未达到。这个结果促使我从分别优化两种模式，转向思考如何在同一个结构中平衡它们。"
        ],
        [
          "现在如何继续改进",
          "如果重新开展这项研究，我会先复核网格、边界条件和功率归一化，确保比较口径一致；再把周期、占空比和刻蚀深度纳入联合搜索，以提高较弱偏振的效率并减小两种偏振的差异为共同目标。同时分析结构对称性与 TE/TM 场分布，再加入加工误差容限与带宽评价。"
        ],
        [
          "我的成长",
          "这项工作让我开始把仿真曲线当作需要解释的证据。一个结果即使没有达到最初目标，也可以帮助我识别模型的限制，并把下一步研究的问题定义得更清楚。"
        ]
      ],
      [
        [
          "Question & method",
          "Could one silicon grating couple both TE and TM efficiently? I built a waveguide-grating model in Lumerical FDTD and examined coupling and field distributions near 1550 nm. Starting from literature-based periods, I swept duty cycle and etch depth separately for each polarization, then sought a shared parameter set."
        ],
        [
          "What I completed",
          "The work covered model construction, parameter sweeps, field visualization and comparison. The thesis reports a shared duty cycle of 0.65 and etch depth of 0.19 μm, with simulated efficiencies of approximately 43% for TE and 13.3% for TM."
        ],
        [
          "Key finding",
          "The shared geometry retained a substantial TE/TM gap, leaving polarization insensitivity unresolved. This shifted my thinking from optimizing each mode separately to balancing both in one structure."
        ],
        [
          "How I would revisit it",
          "I would first verify mesh convergence, boundaries and power normalization, then jointly search period, duty cycle and etch depth with objectives that improve the weaker polarization and reduce the imbalance. Structural symmetry, modal fields, bandwidth and fabrication tolerance would guide further evaluation."
        ],
        [
          "What I learned",
          "Simulation results are evidence to interpret. An unmet objective can still reveal the limitations of a model and define a more precise research question."
        ]
      ]
    ],
    "status": [
      "Simulation"
    ],
    "result": [
      "TE 约 43% · TM 约 13.3%",
      "TE ~43% · TM ~13.3%"
    ],
    "stat": {
      "value": "43% / 13.3%",
      "label": [
        "TE / TM 仿真耦合效率",
        "simulated TE / TM coupling"
      ]
    },
    "figs": {
      "end0": [
        "grating-te.png",
        [
          "TE 场分布（仿真）",
          "TE field distribution (simulation)"
        ]
      ],
      "end1": [
        "grating-tm.png",
        [
          "TM 场分布（仿真）；两图色标不同，不宜以颜色深浅比较效率",
          "TM field distribution (simulation); color scales differ, so color intensity is not an efficiency comparison"
        ]
      ]
    },
    "intro": [
      "光纤中的光需要进入尺寸很小的硅芯片波导，光栅耦合器就像两者之间的接口。光的电场振动方向不同，会改变耦合效果；让两种偏振都有效进入芯片，是这个项目试图解决的问题。",
      "A grating coupler is an optical interface between a fiber and a small silicon waveguide. Different electric-field orientations can couple differently; this project investigated how to support both polarizations."
    ]
  },
  {
    "id": "multiagent",
    "title": [
      "室内无线网络中的多节点部署优化",
      "Multi-agent deployment in an indoor wireless network"
    ],
    "meta": [
      "西安电子科技大学 · 本科研究项目",
      "Xidian · Undergraduate research project"
    ],
    "image": "multiagent.webp",
    "caption": [
      "三种用户分布场景下的仿真功耗对比",
      "Simulated power across three user-distribution scenarios"
    ],
    "sections": [
      [
        [
          "研究问题",
          "当接入点分别位于房间顶部与地面时，节点应如何部署，才能降低用户通信所需的发射功率？我将不同高度、路径损耗与用户分布放入同一个建模框架，把部署问题表达为以通信功耗为代价的优化问题。"
        ],
        [
          "方法与结果",
          "项目采用广义 Lloyd 迭代思路，交替更新服务区域划分和节点位置，并比较已知离散用户、均匀分布用户和非均匀分布用户三种情况。原文以 100 组随机部署中功耗最低者为基线；在所报告的均匀分布、路径损耗指数为 4 的仿真情形中，功耗降低约 57%。"
        ],
        [
          "研究训练",
          "这项本科研究训练了我将工程问题转化为数学目标、阅读相关算法、组织数值对比与撰写英文报告的能力。进一步研究需要纳入遮挡、容量与安装约束，并考察不同初始条件的稳定性。"
        ]
      ],
      [
        [
          "Research question",
          "How should access points on the ceiling and floor be placed to reduce communication power? I formulated deployment using node height, path loss and user distributions within a power-minimization framework."
        ],
        [
          "Method & results",
          "A generalized Lloyd procedure alternates between service-region partitioning and node-position updates. The study compares known discrete users, uniform users and non-uniform users against the best of 100 random deployments. In the reported uniform-distribution case with path-loss exponent 4, simulated power was reduced by about 57%."
        ],
        [
          "Research training",
          "The project developed my skills in mathematical formulation, algorithm study, numerical comparison and technical writing. Future work would consider obstacles, capacity and installation constraints, and initialization sensitivity."
        ]
      ]
    ],
    "status": [
      "Simulation"
    ],
    "result": [
      "指定均匀分布情形：功耗降低约 57%",
      "~57% lower power in the specified uniform-user case"
    ],
    "figs": {},
    "intro": [
      "无线网络不仅要“连得上”，还要尽量减少覆盖同一批用户所需的发射功率。这个项目把接入点放在哪里的问题，转化为用户分组与位置更新交替进行的优化问题。",
      "A wireless network should connect its users without wasting transmit power. This project treats access-point placement as an optimization problem that alternates between assigning users and updating node positions."
    ]
  },
  {
    "id": "pe",
    "title": [
      "Buck 变换器：从开关模型到反馈补偿",
      "Buck converter: from switching models to feedback compensation"
    ],
    "meta": [
      "UF · Power Electronics · 课程设计",
      "UF · Power Electronics · Course design"
    ],
    "image": "pe.webp",
    "caption": [
      "Buck 变换器反馈电路设计",
      "Buck converter feedback circuit"
    ],
    "sections": [
      [
        [
          "设计任务",
          "我围绕 48 V 输入、12 V 输出、70 kHz 开关频率的 Buck 变换器，完成反馈控制设计练习。任务包括稳态分析、小信号模型、频率响应、PID 补偿和运放实现；交越频率不低于 500 Hz、相位裕度不低于 30° 是题目要求。"
        ],
        [
          "我的工作",
          "我从开关导通与关断状态出发推导平均模型，分析占空比、电感电流与输出电压关系，建立控制到输出、输入到输出及输出阻抗的传递函数。结合 Bode 图选择补偿器的零极点与增益，再将控制结构转化为运放和阻容网络，并整理整体反馈电路。"
        ],
        [
          "能力与后续验证",
          "这项设计让我将开关电路分析、小信号模型和运放补偿网络连接起来。后续验证重点是输入与负载阶跃下的输出恢复过程，以及闭环高频行为。"
        ]
      ],
      [
        [
          "Design brief",
          "Design feedback control for a Buck converter with 48 V input, 12 V output and 70 kHz switching. The assignment covers steady state, small-signal modeling, frequency response, PID compensation and op-amp implementation. A crossover of at least 500 Hz and phase margin of at least 30° are requirements, not verified outcomes."
        ],
        [
          "My work",
          "I derived the averaged model from switching states, related duty cycle to inductor current and output voltage, and developed control-to-output, line-to-output and output-impedance transfer functions. Bode analysis informed compensation zeros, poles and gain, followed by an op-amp/RC implementation and complete feedback circuit."
        ],
        [
          "Skills & validation",
          "This design connected switching-circuit analysis, small-signal models and op-amp compensation. The next validation step is to evaluate output recovery under line and load transients and check closed-loop high-frequency behavior."
        ]
      ]
    ],
    "status": [
      "Design"
    ],
    "result": [
      "48 V → 12 V · 反馈补偿设计",
      "48 V → 12 V · feedback compensation"
    ],
    "figs": {
      "end0": [
        "buck-feedback.svg",
        [
          "Buck 反馈控制框图",
          "Buck feedback-control diagram"
        ]
      ]
    },
    "intro": [
      "降压变换器把较高的直流电压转成负载需要的较低电压。负载或输入变化时，反馈控制需要及时修正输出，又不能引起持续振荡。这个项目从电路模型出发研究这种平衡。",
      "A buck converter reduces a DC supply voltage to the level needed by a load. Its feedback controller must respond to input or load changes without sustained oscillation. This project examined that balance through circuit models."
    ]
  },
  {
    "id": "analog",
    "title": [
      "三种两级 CMOS 运放的设计取舍",
      "Design trade-offs across three two-stage CMOS amplifiers"
    ],
    "meta": [
      "UF · Analog IC Design II · 两人项目 · Cadence",
      "UF · Analog IC Design II · Two-person project · Cadence"
    ],
    "image": "analog.webp",
    "caption": [
      "套筒型两级运放的 Cadence 原理图",
      "Cadence schematic of the telescopic two-stage amplifier"
    ],
    "sections": [
      [
        [
          "项目内容",
          "我与同学比较传统、折叠共源共栅和套筒共源共栅三种两级 CMOS 运放。在 1.8 V 电源、2 pF 负载条件下，利用 Cadence 搭建电路和测试平台，比较增益、输出摆幅、频率响应、相位裕度、瞬态响应及功耗。"
        ],
        [
          "主要结果",
          "原报告中，折叠结构获得 87 dB 低频增益；套筒结构获得 69 dB 增益、7 MHz 单位增益带宽、79° 相位裕度和 64.8 μW 静态功耗。"
        ],
        [
          "我的收获",
          "通过反复搭建测试平台、设置仿真与阅读波形，我逐渐熟练掌握 Cadence 的原理图设计和模拟电路仿真流程，也更能解释增益、稳定性、速度与功耗之间的取舍。后续可以在一致的偏置与约束下补充 PVT、失配和负载扫描，让比较更完整。"
        ]
      ],
      [
        [
          "Project",
          "In a two-person project, I compared conventional, folded-cascode and telescopic-cascode two-stage CMOS amplifiers. Cadence schematics and testbenches supported evaluation of gain, swing, frequency response, phase margin, transient response and power at 1.8 V supply and 2 pF load."
        ],
        [
          "Results",
          "The folded design achieved 87 dB low-frequency gain. The telescopic design achieved 69 dB gain, 7 MHz unity-gain bandwidth, 79° phase margin and 64.8 μW static power."
        ],
        [
          "What I learned",
          "Repeated testbench construction and waveform analysis made me proficient with Cadence schematic design and analog simulation workflows. The project strengthened my understanding of gain, stability, speed and power trade-offs. PVT, mismatch and load sweeps under matched constraints would improve the comparison."
        ]
      ]
    ],
    "status": [
      "Simulation"
    ],
    "result": [
      "套筒结构：69 dB · 7 MHz · 64.8 μW",
      "Telescopic design: 69 dB · 7 MHz · 64.8 μW"
    ],
    "figs": {
      "end0": [
        "analog-response.webp",
        [
          "频率响应图。",
          "frequency response."
        ]
      ]
    },
    "intro": [
      "运算放大器负责放大微弱电信号，是传感器接口等电路的基础模块。提高放大倍数、扩大带宽、减少耗电和保持稳定往往不能同时做到最好，因此需要比较不同晶体管结构。",
      "Operational amplifiers boost weak electrical signals and form a foundation of sensor interfaces. Gain, bandwidth, power and stability compete, making transistor-level topology comparison essential."
    ]
  },
  {
    "id": "spectrum",
    "title": [
      "窗函数如何改变 FIR 滤波器",
      "How window functions shape FIR filters"
    ],
    "meta": [
      "UF · Spectrum Sensing and Sparse Signal Recovery · MATLAB",
      "UF · Spectrum Sensing and Sparse Signal Recovery · MATLAB"
    ],
    "image": "spectrum.webp",
    "caption": [
      "矩形窗高通 FIR 滤波器响应",
      "Rectangular-window high-pass FIR response"
    ],
    "sections": [
      [
        [
          "研究内容",
          "这篇课程报告聚焦窗函数法 FIR 滤波器设计。我比较矩形窗、三角窗、Hann、Hamming 和 Blackman 窗，分析主瓣宽度、旁瓣水平、过渡带与阻带抑制之间的关系，并用 MATLAB 的 fir1 与 freqz 构建和检查高通滤波器。"
        ],
        [
          "学习成果",
          "通过对比不同窗型和长度的响应曲线，我理解了更强的旁瓣抑制往往伴随更宽的主瓣，也学习了如何根据目标选择滤波器参数。课程报告获得了较好的评价；这段经历加强了我的信号处理基础和英文技术写作能力。"
        ],
        [
          "进一步思考",
          "重新开展比较时，我会明确统一阶数、截止频率和归一化方式，并对实际响应测量阻带指标，区分典型窗函数特性与某次设计的实测数值。"
        ]
      ],
      [
        [
          "Study",
          "This course report examined FIR design using rectangular, triangular, Hann, Hamming and Blackman windows. I explored main-lobe width, sidelobes, transition bands and stopband rejection, using MATLAB fir1 and freqz to design and evaluate high-pass filters."
        ],
        [
          "Learning outcome",
          "Comparing window types and lengths helped me understand the balance between sidelobe suppression and frequency resolution. The report received positive feedback and strengthened my signal-processing and technical-writing skills."
        ],
        [
          "Reflection",
          "A renewed comparison would state filter order, cutoff and normalization consistently and measure actual stopband behavior, distinguishing typical window properties from individual design results."
        ]
      ]
    ],
    "status": [
      "Simulation"
    ],
    "result": [
      "MATLAB · 五种窗函数比较",
      "MATLAB · five window functions"
    ],
    "figs": {},
    "intro": [
      "数字滤波器用于保留需要的频率成分、削弱不需要的成分。有限长度的滤波器会在过渡带宽度与旁瓣泄漏之间产生取舍；窗函数提供了调整这一取舍的直接方法。",
      "Digital filters retain desired frequency components and suppress unwanted ones. Finite filter length creates a trade-off between transition width and sidelobe leakage; window functions provide a practical way to adjust it."
    ]
  },
  {
    "id": "cc",
    "title": [
      "六种网络拓扑的性能比较",
      "Comparing performance across six network topologies"
    ],
    "meta": [
      "UF · Computer Communication · 三人项目 · Mininet",
      "UF · Computer Communication · Three-person project · Mininet"
    ],
    "image": "cc.webp",
    "caption": [
      "Mininet 网络拓扑的吞吐量比较",
      "Throughput comparison of network topologies in Mininet"
    ],
    "sections": [
      [
        [
          "项目内容",
          "我与两位同学使用 Mininet 比较线性、星形、树形、环形、网状与混合六种拓扑，围绕 TCP/UDP 通信，整理延迟、吞吐量、丢包和传输字节数四类指标。"
        ],
        [
          "学习成果",
          "项目让我把课堂中的拓扑与协议概念转化为可观察的网络行为，学习通过多项指标比较配置，并形成英文报告。报告获得了较好的评价。"
        ],
        [
          "现在的反思",
          "若继续开展研究，我会回到原始测试记录核对指标口径与单位，固定节点规模和流量负载，加入重复测量与误差范围，再讨论拓扑差异及其原因。"
        ]
      ],
      [
        [
          "Project",
          "In a three-person team, I used Mininet to compare linear, star, tree, ring, mesh and hybrid topologies. We examined TCP/UDP behavior through latency, throughput, packet loss and transferred bytes."
        ],
        [
          "Learning outcome",
          "The project connected networking concepts to observable behavior and developed my ability to compare configurations across multiple metrics. The report received positive feedback."
        ],
        [
          "Reflection",
          "A follow-up would verify raw logs, definitions and units, control node count and traffic load, and add repeated trials and uncertainty estimates before drawing broader conclusions."
        ]
      ]
    ],
    "status": [
      "Emulation"
    ],
    "result": [
      "Mininet · 六种网络拓扑",
      "Mininet · six network topologies"
    ],
    "figs": {},
    "intro": [
      "网络中设备怎样连接，会影响数据经过的路径和可能出现的瓶颈。课程项目通过 Mininet 搭建多种拓扑，观察 TCP 与 UDP 在不同布局中的传输表现。",
      "The way devices are connected changes data paths and potential bottlenecks. This course project used Mininet to explore TCP and UDP behavior across several network topologies."
    ]
  },
  {
    "id": "iot",
    "title": [
      "温湿度远程监测：从传感器到云端",
      "Remote environmental monitoring: from sensors to the cloud"
    ],
    "meta": [
      "UF · IoT 团队项目 · ESP32 / AWS IoT Core / MQTT",
      "UF · Team IoT project · ESP32 / AWS IoT Core / MQTT"
    ],
    "image": "iot.webp",
    "caption": [
      "项目使用的两块 ESP32 开发板",
      "The two ESP32 boards used in the project"
    ],
    "sections": [
      [
        [
          "系统与实现",
          "在四人团队项目中，我们以婴儿保温箱的环境监测为应用情境，使用 HTU21D 温湿度传感器、ESP32 和 AWS IoT Core 搭建远程监测演示，通过带证书认证的安全 MQTT 连接传送数据，并设置告警。原报告展示了两块开发板、云端策略配置和邮件通知。"
        ],
        [
          "安全与可靠性",
          "项目还讨论了物理访问、传感器故障、通信认证和数据隐私等问题，并用风险矩阵整理威胁与防护措施。原方案仅在两块板同时检测到超限时触发告警；这种一致性逻辑需要进一步评估单点故障时漏报的风险。"
        ],
        [
          "我的成长",
          "我开始把传感器、嵌入式设备、网络与云端作为一个完整系统来思考，也认识到“数据能够上传”只是第一步，异常状态、连接中断和告警策略同样需要设计。相关 UART 安全练习进一步帮助我从硬件接口出发理解系统风险。"
        ]
      ],
      [
        [
          "System",
          "In a four-person team, we built a remote-monitoring demonstration using an infant-incubator scenario. HTU21D sensors and ESP32 boards connected to AWS IoT Core over certificate-authenticated secure MQTT, with alerting. The report documents the boards, cloud policies and an email notification."
        ],
        [
          "Security & reliability",
          "We assessed physical access, sensor failures, authentication and privacy using risk matrices. The original alert logic required both boards to exceed thresholds; a follow-up should examine missed alerts under a single sensor fault."
        ],
        [
          "What I learned",
          "The project encouraged me to think across sensing, embedded devices, networking and cloud services. Uploading data is only the beginning: faults, disconnections and alert policies also need deliberate design. Related UART-security exercises extended this perspective to hardware interfaces."
        ]
      ]
    ],
    "status": [
      "Prototype"
    ],
    "result": [
      "ESP32 → AWS IoT → 告警",
      "ESP32 → AWS IoT → alerts"
    ],
    "figs": {},
    "intro": [
      "环境监测系统需要把传感器读数变成能及时到达使用者的信息。这个课程原型以培养箱环境监测为场景，把温湿度采集、无线传输、云端处理和邮件提醒连接起来。",
      "An environmental monitor must turn sensor readings into information that reaches the user in time. This course prototype linked temperature/humidity sensing, wireless communication, cloud processing and email alerts in an incubator-monitoring scenario."
    ]
  },
  {
    "id": "ar",
    "title": [
      "为手术辅助显示设计上视型衍射波导",
      "An upward-gaze waveguide for surgical AR"
    ],
    "meta": [
      "东京科学大学 · 博士研究 · 2026.09 至今",
      "Institute of Science Tokyo · Doctoral research · Sep 2026 to present"
    ],
    "image": "figures/study.webp",
    "caption": [
      "上视几何与用户研究",
      "Upward-gaze geometry and the user study"
    ],
    "sections": [
      [
        [
          "一边串珠，一边读数",
          "我把商用 AR 眼镜装在自己搭建的可调支架上。10 位参与者一边穿珠子，一边判断模拟生命体征是否正常。穿珠需要持续关注手上的细节，可以用来观察显示内容是否会遮挡精细操作。"
        ],
        [
          "10° 和 15°，差别在哪里？",
          "我在 0°、5°、10°、15°、20° 和 25° 六个位置记录视野遮挡情况，并结合问卷和临界闪烁融合频率（CFF）测试评估眼疲劳。10° 和 15° 的舒适度表现最好，但在 10° 时，图像有时会进入操作区域。所以我选了 15° 作为这版波导的设计目标。"
        ],
        [
          "原来的波导能达到 15° 吗？",
          "原始布局在仿真中只能支持约 9° 的上视角。我将视场偏移分配到入耦与出耦光栅，用 Zemax 非序列光线追迹和 RCWA 模型验证，修改后在仿真中能支持 20°。当前设计目标为 12° × 9° 视场和 10 × 8 mm 眼盒。"
        ],
        [
          "在一张薄膜上平衡效率和均匀性",
          "入耦光栅把光送进薄膜，折叠光栅改变传播方向并扩展光束，出耦光栅再把光送向眼睛。为适应 PET 薄膜的卷对卷纳米压印，我在保持光栅矢量闭合的条件下调整几何参数，并在统一深度下改变线宽，平衡入耦效率与出射亮度均匀性。"
        ],
        [
          "下一个实验要区分什么？",
          "PET 存在双折射。当前模型分别使用两个已测的面内折射率估计影响，第三个方向的折射率仍不确定。我提交了六种设计变体和测试图形，计划比较硬质基底和 PET 样品，区分薄膜光学特性与加工偏差的影响。波导的光学结果目前均来自仿真，实物验证尚未完成。"
        ]
      ],
      [
        [
          "Threading beads while reading vital signs",
          "I built an adjustable stand for a commercial AR headset. Ten participants threaded beads while judging whether simulated vital signs were normal. Threading called for close attention to the hands, so I could see when the display got in the way."
        ],
        [
          "Why 15° instead of 10°?",
          "I tested six positions from 0° to 25° in 5° steps. I recorded obstruction of the working view and assessed eye fatigue with a questionnaire and critical flicker fusion (CFF) testing. Participants found 10° and 15° the most comfortable. At 10°, the image could still enter the work area, so I chose 15° as the design target."
        ],
        [
          "Could the waveguide reach 15°?",
          "The original layout supported about 9° of upward gaze in simulation. I shifted the field offset into the input and output couplers. Non-sequential ray tracing in Zemax with RCWA grating models showed the revised layout could reach 20°. The design targets a 12° × 9° field of view and a 10 × 8 mm eyebox."
        ],
        [
          "Balancing efficiency and brightness uniformity",
          "Three surface-relief gratings couple light into a film, turn and spread the beam, then direct it toward the eye. To make the design compatible with roll-to-roll nanoimprinting on PET, I adjusted the geometry while keeping the grating vectors closed. At a common depth, I varied ridge width to balance input efficiency and output uniformity."
        ],
        [
          "What changes when the grating moves to film?",
          "PET is birefringent. I used the two measured in-plane refractive indices to estimate sensitivity, but the third index remains uncertain. I submitted six variants and test patterns for a comparison of rigid and PET substrates. My next step is to separate the optical effects of the film from fabrication errors. All waveguide performance results are simulations pending physical tests."
        ]
      ]
    ],
    "status": [
      "Study",
      "Simulation"
    ],
    "result": [
      "10 位参与者 · 15° 设计目标 · 已提交 6 种设计变体",
      "10 participants · 15° design target · 6 layout variants submitted"
    ],
    "stat": {
      "value": "15°",
      "label": [
        "显示角度，来自 10 人用户研究",
        "display angle, set by a 10-person study"
      ]
    },
    "figs": {
      "0": [
        "figures/study.webp",
        [
          "商用眼镜和可调支架上的串珠实验示意",
          "Bead-threading task with a commercial headset on an adjustable mount. Schematic."
        ]
      ],
      "2": [
        "figures/simulation.webp",
        [
          "实线为仿真结果，虚线为 15° 设计目标。",
          "Simulated upward gaze for both layouts. The dashed line marks the study target."
        ]
      ],
      "3": [
        "ar-waveguide.svg",
        [
          "三组光栅的布局与闭合的光栅矢量（示意图，非实际版图）",
          "Grating layout and closed grating vectors (schematic, not the production layout)"
        ]
      ]
    },
    "timeline": [
      [
        "done",
        [
          "2026.10–11",
          "Oct–Nov 2026"
        ],
        [
          "用户研究；两版波导设计（仿真）",
          "User study; two waveguide design versions (simulation)"
        ]
      ],
      [
        "done",
        [
          "2026.12",
          "Dec 2026"
        ],
        [
          "提交版图：六个设计变体与测试图形",
          "Layout submitted: six variants plus test patterns"
        ]
      ],
      [
        "next",
        [
          "2027.01",
          "Jan 2027"
        ],
        [
          "实验室硬质基底压印",
          "Lab imprinting on rigid substrates"
        ]
      ],
      [
        "next",
        [
          "2027.04",
          "Apr 2027"
        ],
        [
          "第一批卷对卷样品；合作测试",
          "First roll-to-roll samples; collaborative testing"
        ]
      ]
    ],
    "intro": [
      "怎样让医生抬眼就能读到生命体征，低头时仍看得清手里的操作？我先用商用 AR 眼镜研究显示位置，再把实验结果转化为波导的设计要求。",
      "How can a surgeon check vital signs without losing sight of the task at hand? I used a commercial headset to study where the image should sit, then designed a diffractive waveguide around that position."
    ]
  },
  {
    "id": "precision",
    "title": [
      "双 ADC 测温读出：先在结构上抵消误差，再校准",
      "Dual-ADC temperature readout: cancel errors by design, then calibrate"
    ],
    "meta": [
      "UEAscend · 独立开发 · 2025 年技术创新突破奖",
      "UEAscend · Sole developer · 2025 Technical Innovation Breakthrough Award"
    ],
    "image": "dual-adc.svg",
    "caption": [
      "双 ADC 比例测量原理",
      "Principle of the dual-ADC ratiometric readout"
    ],
    "sections": [
      [
        [
          "为什么要做一块新板",
          "原有的电桥板达不到设备需要的精度，而且它的设计和传感器阻值绑定：每换一种量程的传感器，就要改元件、重测噪声。系统还需要同时读取设备内多个位置的传感器，每个位置的温度范围都不同。"
        ],
        [
          "思路来自文献",
          "方案是我自己从文献里找到的，主管给了我尝试的空间。做法是把传感器和一只稳定的参考电阻串联，用同一路电流激励，再用两片 32 位 Σ-Δ ADC（AD7177）同时读取两个电压。三个动作分别抵消三类主要误差：电流反向时信号变号而热电势不变号，相减即可去掉固定偏置；两个电压取比值，激励电流及其漂移被约掉；交换两片 ADC 各自读取的电阻，两片 ADC 之间的增益失配互相抵消。八个读数合成一次测量。"
        ],
        [
          "从仿真到设备",
          "这块板由我一个人完成：电路仿真、台面原型、PCB、校准流程、数据分析与换算。它已经按照我编写的操作规程在量产设备上使用，并获得公司 2025 年技术创新突破奖。"
        ],
        [
          "两级校准",
          "第一级只校板卡：用精密低温漂电阻箱给出多个电阻点，以 8.5 位万用表为参考，逐通道做二次拟合。第二级校整条链路：把传感器、引线和板卡一起放进洁净室内的温箱，与参考温度计对比，再做一次修正。"
        ],
        [
          "结果",
          "在恒温下读取一只固定的低温漂电阻，读出重复性约为 0.1 mK（3σ，折算为温度）。两级校准之后，全链路与参考的偏差在 ±1 mK 以内。重复性描述的是读数的离散程度，一致性描述的是与参考的距离，两者不是一回事。"
        ]
      ],
      [
        [
          "Why a new board",
          "The existing bridge board could not reach the precision the machine needed, and its design was tied to one sensor resistance: every new sensor range meant changing parts and measuring noise again. The system also had to read several sensors at different points in the machine, each with its own temperature range."
        ],
        [
          "The idea came from the literature",
          "I found the approach in the literature, and my manager gave me room to try it. The sensor sits in series with a stable reference resistor, one current drives both, and two 32-bit sigma-delta ADCs (AD7177) read the two voltages together. Three moves cancel the three main errors. Reversing the current flips the signal but not the thermoelectric offsets, so subtraction removes them. Taking the ratio of the two voltages removes the excitation current and its drift. Swapping which ADC reads which resistor cancels the gain mismatch between the ADCs. Eight readings make one measurement."
        ],
        [
          "From simulation to machines",
          "I developed the board on my own: circuit simulation, a bench prototype, the PCB, the calibration procedure, data analysis and conversion. It is in service on production machines under operating procedures I wrote, and it received the company’s 2025 Technical Innovation Breakthrough Award."
        ],
        [
          "Two-stage calibration",
          "The first stage calibrates the board alone: a precision low-drift resistance box supplies test points, an 8.5-digit multimeter is the reference, and each channel gets its own quadratic fit. The second stage calibrates the whole chain: sensor, leads and board go into a temperature chamber in the cleanroom and are compared against a reference thermometer, followed by a second correction."
        ],
        [
          "Results",
          "Reading a fixed low-drift resistor at constant temperature, repeatability is about 0.1 mK (3σ, in temperature-equivalent units). After both calibration stages the full chain agrees with the reference within ±1 mK. Repeatability describes scatter; agreement describes distance from the reference."
        ]
      ]
    ],
    "status": [
      "Measured"
    ],
    "result": [
      "重复性约 0.1 mK（3σ）；全链路与参考一致性 ±1 mK",
      "~0.1 mK repeatability (3σ); ±1 mK full-chain agreement"
    ],
    "stat": {
      "value": "0.1 mK",
      "label": [
        "读出重复性（3σ）· 整条链路与参考偏差在 ±1 mK 内",
        "Readout repeatability (3σ) · full chain within ±1 mK of reference"
      ]
    },
    "figs": {
      "1": [
        "dual-adc.svg",
        [
          "双 ADC 比例测量原理（原理示意，非实际电路）",
          "Principle of the dual-ADC ratiometric readout (schematic of the method, not the actual circuit)"
        ]
      ],
      "3": [
        "calibration-stages.svg",
        [
          "两级校准：先板卡，后全链路",
          "Two-stage calibration: board first, then the full chain"
        ]
      ]
    },
    "notes": {
      "1": "dual",
      "3": "calibration"
    },
    "intro": [
      "我独立开发了用于半导体设备的双 ADC 测温板。通过反转电流、比例读出与通道互换，我先在电路层面减小误差，再对板卡与完整测量链分别校准。",
      "I developed a dual-ADC temperature readout for semiconductor equipment. I used current reversal, ratiometric sensing and channel swapping to reduce errors before calibrating the board and the complete measurement chain."
    ]
  },
  {
    "id": "noise",
    "title": [
      "追查电桥读出板上的 50 Hz 干扰",
      "Tracing 50 Hz interference in a bridge readout"
    ],
    "meta": [
      "UEAscend · 噪声估算、测试搭建与排查",
      "UEAscend · Noise estimate, test setup and diagnosis"
    ],
    "image": "figures/bench.webp",
    "caption": [
      "计算、仿真与实测噪声量级对比",
      "Calculated, simulated and measured noise levels"
    ],
    "sections": [
      [
        [
          "板卡用途与我的任务",
          "这块低噪声采集板通过惠斯通电桥将温度传感器的电阻变化转成差分电压，再由 AD8221 仪表放大器放大。团队更换桥臂元件以适配新的传感器范围后，我负责重新计算板卡噪声、建立 LTspice 模型，并搭建测试链验证电路表现。"
        ],
        [
          "建立噪声基线",
          "我通过手算和 LTspice 仿真估算板卡输出噪声，分别得到 114 μV 和 122 μV。这个基线帮助我判断实际测试中出现的额外干扰，而不仅凭示波器上的波形评价电路。"
        ],
        [
          "搭建测量链",
          "我把电桥板输出接到 SR560 低噪声前置放大器，再接入 Keysight 示波器。每次测量持续 5 分钟，记录 RMS 读数和 FFT 中的 50 Hz 分量。用示波器读数除以前放增益，得到折算至板卡输出端的噪声。"
        ],
        [
          "四项对照",
          "每次改变一项条件，再对比 RMS 读数和 50 Hz 峰值。"
        ],
        [
          "还差多少？",
          "最终，板卡输出端的实测噪声降至约 140 µV RMS，较初始读数下降约 95%，仍比 LTspice 的预测高约 15%。这两次读数来自同一块板在不同测试环境下的测量。"
        ]
      ],
      [
        [
          "Board function and my role",
          "The low-noise board converts temperature-sensor resistance changes into a differential voltage through a Wheatstone bridge, followed by an AD8221 instrumentation amplifier. After bridge components were changed for a new sensor range, I recalculated board noise, built the LTspice model and assembled the measurement setup."
        ],
        [
          "Establishing a noise baseline",
          "My hand calculation predicted 114 μV of board-output noise; LTspice predicted 122 μV. This baseline helped distinguish additional interference in the measurement setup from the expected circuit noise."
        ],
        [
          "Building the measurement chain",
          "I connected the bridge board to an SR560 low-noise preamplifier and then to a Keysight oscilloscope. Each run lasted five minutes. I recorded the RMS reading and the 50 Hz component in the FFT, then divided the RMS reading by the preamp gain to refer it to the board output."
        ],
        [
          "Four checks",
          "I compared the RMS reading and the 50 Hz peak as I changed each condition."
        ],
        [
          "How close was the model?",
          "Measured noise fell to about 140 µV RMS, roughly 95% below the initial reading and 15% above the LTspice prediction. Both measurements came from the same board under different test conditions."
        ]
      ]
    ],
    "status": [
      "Measured"
    ],
    "result": [
      "2.68 mV 降至约 140 µV；手算 114 µV，LTspice 122 µV",
      "2.68 mV down to ~140 µV; hand estimate 114 µV, LTspice 122 µV"
    ],
    "stat": {
      "value": "2.68 mV → 140 µV",
      "label": [
        "板卡输出噪声，RMS",
        "Board-output noise, RMS"
      ]
    },
    "figs": {
      "2": [
        "figures/bench.webp",
        [
          "最终测试环境示意图。编号对应下方四项排查。",
          "Final bench setup. The numbers identify the four checks below."
        ]
      ],
      "4": [
        "figures/noise.webp",
        [
          "板卡输出端噪声。下图放大 100–160 µV 区间，对比手算、仿真和最终实测。",
          "Board-output noise. The lower plot expands 100–160 µV RMS to compare both predictions with the final measurement."
        ]
      ]
    },
    "intro": [
      "LTspice 预测的输出噪声是 122 µV，第一次测量却读到了 2.68 mV。我想知道，多出来的噪声有多少来自测试环境。",
      "LTspice predicted 122 µV RMS at the board output. My first reading was 2.68 mV, about 22 times the prediction. How much of the gap came from the test setup?"
    ]
  }
];
const chapterData = [
  {
    "id": "undergraduate",
    "years": "2018 — 2022",
    "tag": [
      "本科 / 西安",
      "UNDERGRADUATE / XI’AN"
    ],
    "name": [
      "西安电子科技大学",
      "Xidian University"
    ],
    "degree": [
      "电子科学与技术 · 工学学士",
      "B.Eng. · Electronic Science and Technology"
    ],
    "theme": [
      "从物理与电子学，走向光的世界。",
      "From physics and electronics to the world of light."
    ],
    "intro": [
      "本科课程的很大一部分是光学。大三选方向时我选了激光：它能通向光通信、传感、集成光子和精密测量。毕业设计做的是硅波导光栅耦合器的仿真，这是我第一次把一个没有达到目标的结果，当作需要解释的证据来对待。",
      "A large part of my undergraduate coursework was optics. In my third year I chose the laser track because it leads toward optical communication, sensing, integrated photonics and precision measurement. My thesis simulated a silicon grating coupler, and it was the first time I treated a result that missed its goal as evidence to be explained."
    ],
    "logo": "xidian.png",
    "photo": "graduation.webp",
    "photocap": [
      "2022 · 西电毕业典礼",
      "2022 · Graduation at Xidian"
    ],
    "fact": [
      "物理与光电工程学院 · 激光方向",
      "School of Physics and Optoelectronic Engineering · laser specialization"
    ],
    "projects": [
      "grating",
      "multiagent"
    ],
    "extra": [
      "2018 年西电“烽火杯”院级一等奖：一个人焊接并编程的单片机 LED 光立方。",
      "College-level first prize in Xidian’s 2018 Fenghuo Cup, for a microcontroller LED cube I soldered and programmed alone."
    ]
  },
  {
    "id": "masters",
    "years": "2022 — 2024",
    "tag": [
      "硕士 / GAINESVILLE",
      "MASTER’S / GAINESVILLE"
    ],
    "name": [
      "佛罗里达大学",
      "University of Florida"
    ],
    "degree": [
      "电气与计算机工程 · 理学硕士",
      "M.S. · Electrical and Computer Engineering"
    ],
    "theme": [
      "从单个器件，理解完整系统。",
      "From individual devices to complete systems."
    ],
    "intro": [
      "在 UF，我把重心放到电子学上：模拟集成电路、电力电子、噪声与信号恢复，同时继续修读光子学和纳米结构的课程。毕业时我在光学和电子之间拿不定主意，于是决定先去工作，看看自己真正愿意在什么问题上花时间。",
      "At UF I turned toward electronics: analog ICs, power electronics, noise and signal recovery, while still taking photonics and nanostructure courses. By graduation I was torn between optics and electronics, so I went to work first to find out which problems I actually wanted to spend my time on."
    ],
    "logo": "uf.svg",
    "photo": "IMG_7854.webp",
    "photocap": [
      "2024 · UF 工程学院毕业典礼",
      "2024 · UF engineering graduation"
    ],
    "fact": [
      "GPA 3.66/4.00 · 三次获得 Outstanding International Student Scholarship",
      "GPA 3.66/4.00 · Outstanding International Student Scholarship, three times"
    ],
    "projects": [
      "analog",
      "pe"
    ],
    "courses2": [
      "spectrum",
      "cc",
      "iot"
    ]
  },
  {
    "id": "industry",
    "years": "2024 — 2026",
    "tag": [
      "工作 / 上海",
      "INDUSTRY / SHANGHAI"
    ],
    "name": [
      "UEAscend",
      "UEAscend"
    ],
    "degree": [
      "硬件工程师 · 半导体设备 · 上海",
      "Hardware engineer · Semiconductor equipment · Shanghai"
    ],
    "theme": [
      "让设计经得起真实测量。",
      "Making designs stand up to measurement."
    ],
    "intro": [
      "两年里，我负责两块温度读出板的开发、修改和校准。最接近研究的那部分工作给了我最大的满足感：估算一个数，测出来，再一步步追查两者为什么不一样。这让我确定要回到博士阶段，做精密光电仪器。",
      "For two years I was responsible for developing, modifying and calibrating two temperature readout boards. The most research-like part of the job gave me the most satisfaction: estimate a number, measure it, then track down why the two disagree. That settled my return to a PhD, in precision optoelectronic instrumentation."
    ],
    "logo": "ueascend.png",
    "fact": [
      "2024.07 – 2026.08 · 2025 年技术创新突破奖",
      "Jul 2024 – Aug 2026 · 2025 Technical Innovation Breakthrough Award"
    ],
    "projects": [
      "precision",
      "noise"
    ],
    "photo": "shanghai.webp",
    "photocap": [
      "上海",
      "Shanghai"
    ]
  },
  {
    "id": "doctorate",
    "years": "2026 —",
    "tag": [
      "博士 / 东京",
      "DOCTORAL / TOKYO"
    ],
    "name": [
      "东京科学大学",
      "Institute of Science Tokyo"
    ],
    "degree": [
      "电气电子工程 · 博士在读",
      "Ph.D. student · Electrical and Electronic Engineering"
    ],
    "theme": [
      "让光学设计回应真实使用场景。",
      "Designing optics around real tasks."
    ],
    "intro": [
      "现在我在一个光学实验室里，把仿真、加工和测试连成一条完整的链：先问使用者需要什么，再设计光学，再把加工工艺的限制写进设计里。",
      "I now work in an optics lab on a project that runs the full chain from simulation to fabrication to testing: ask what the user needs, design the optics, and write the limits of the fabrication process into the design from the start."
    ],
    "fact": [
      "2026.09 至今 · 研究进行中",
      "Sep 2026 to present · research in progress"
    ],
    "projects": [
      "ar"
    ],
    "photo": "tokyo-entrance.webp",
    "photocap": [
      "2026 年 9 月 · 入学式",
      "September 2026 · entrance ceremony"
    ]
  }
];
const publications = [
  {
    "id": "bearing",
    "year": 2025,
    "authors": [
      "W. Huang",
      "Yiqun Cai"
    ],
    "title": "Research on Automotive Bearing Fault Diagnosis Based on the Improved SSA-VMD Algorithm",
    "journal": "Optimizations in Applied Machine Learning, 5(1)",
    "doi": "10.71070/oaml.v5i1.72",
    "role": [
      "我的贡献：初稿撰写、审阅与修改",
      "My role: writing (original draft; review and editing)"
    ]
  }
];
const technicalNotes = {
  "bridge": [
    "<h4>电阻变化怎样成为差分电压</h4><p>以一个通用电桥为例：左支路为 R₁、R₂，右支路为 R₃、Rx，输出取右中点减左中点。此图用于解释方法，不复刻内部接线。</p><div class=\"equation\">Vbridge = Vexc [ Rx / (R₃ + Rx) − R₂ / (R₁ + R₂) ]<br>Vout ≈ G · Vbridge + Voffset</div><p>靠近平衡点时，微小 ΔR 可以近似线性地映射为 ΔV。扩大增益能更充分利用 ADC 量程，但同时放大前端噪声和偏置；量程适配与噪声排查因此相关，却是不同的设计任务。</p>",
    "<h4>From resistance change to differential voltage</h4><p>For a generic bridge, R₁/R₂ form the left branch and R₃/Rx the right branch; the output is right midpoint minus left midpoint. This explains the method without reproducing internal wiring.</p><div class=\"equation\">Vbridge = Vexc [ Rx / (R₃ + Rx) − R₂ / (R₁ + R₂) ]<br>Vout ≈ G · Vbridge + Voffset</div><p>Near balance, a small ΔR maps approximately linearly to ΔV. Higher gain uses more of the ADC range but also amplifies front-end noise and offset. Range adaptation and noise diagnosis are related, distinct design tasks.</p>"
  ],
  "dual": [
    "<h4>四种配置，八个读数</h4><p>A/B 表示 ADC 分配方式，+/− 表示激励方向。下面列出状态组合，不指定实际固件的执行顺序。</p><div class=\"table-scroll\"><table><thead><tr><th>配置</th><th>ADC 1</th><th>ADC 2</th></tr></thead><tbody><tr><td>A，+I</td><td>Rx：U₁x⁺</td><td>Rs：U₂s⁺</td></tr><tr><td>A，−I</td><td>Rx：U₁x⁻</td><td>Rs：U₂s⁻</td></tr><tr><td>B，+I</td><td>Rs：U₁s⁺</td><td>Rx：U₂x⁺</td></tr><tr><td>B，−I</td><td>Rs：U₁s⁻</td><td>Rx：U₂x⁻</td></tr></tbody></table></div><h4>① 反转：先减掉稳定的加性偏置</h4><div class=\"equation\">U⁺ = g I⁺ R + b<br>U⁻ = −g I⁻ R + b<br>ΔU = U⁺ − U⁻ = g (I⁺ + I⁻) R</div><p>这里 I⁺、I⁻ 为正的电流幅值，g 为通道比例因子，b 为两次读数之间保持不变的加性项。相减消去 b；正负电流幅度不必严格相等，但相应的 Rx、Rs 测量必须共享同一个电流组合。</p><h4>② 比值：约去公共激励项</h4><div class=\"equation\">rA = ΔU₁x / ΔU₂s = (g₁/g₂) · (Rx/Rs)<br>rB = ΔU₂x / ΔU₁s = (g₂/g₁) · (Rx/Rs)</div><h4>③ 交换：让通道比例因子互相抵消</h4><div class=\"equation\">rA · rB = (Rx/Rs)²<br>Rx = Rs · √(rA · rB)</div><p class=\"method-note\">以上是解释交换为何有效的理想模型推导，不是已经核实的实际八读数固件公式。它要求交换过程中通道增益稳定、两条路径共享激励，并在切换后充分稳定。随时间变化的偏置、开关路径不对称、参考电阻漂移和传感器自热仍需控制或校准。</p>",
    "<h4>Four configurations, eight readings</h4><p>A/B denote ADC assignments and +/− the excitation direction. This lists the state combinations, not a verified firmware execution order.</p><div class=\"table-scroll\"><table><thead><tr><th>State</th><th>ADC 1</th><th>ADC 2</th></tr></thead><tbody><tr><td>A, +I</td><td>Rx: U₁x⁺</td><td>Rs: U₂s⁺</td></tr><tr><td>A, −I</td><td>Rx: U₁x⁻</td><td>Rs: U₂s⁻</td></tr><tr><td>B, +I</td><td>Rs: U₁s⁺</td><td>Rx: U₂x⁺</td></tr><tr><td>B, −I</td><td>Rs: U₁s⁻</td><td>Rx: U₂x⁻</td></tr></tbody></table></div><h4>1. Reverse to reject stable additive offsets</h4><div class=\"equation\">U⁺ = g I⁺ R + b<br>U⁻ = −g I⁻ R + b<br>ΔU = U⁺ − U⁻ = g (I⁺ + I⁻) R</div><p>I⁺ and I⁻ are positive current magnitudes, g is the channel scale factor and b is an additive term stable across the pair. Subtraction cancels b. The current magnitudes need not be exactly equal, provided the corresponding Rx and Rs readings share the same current combination.</p><h4>2. Take ratios to reject common excitation</h4><div class=\"equation\">rA = ΔU₁x / ΔU₂s = (g₁/g₂) · (Rx/Rs)<br>rB = ΔU₂x / ΔU₁s = (g₂/g₁) · (Rx/Rs)</div><h4>3. Swap to cancel channel scale factors</h4><div class=\"equation\">rA · rB = (Rx/Rs)²<br>Rx = Rs · √(rA · rB)</div><p class=\"method-note\">This idealized derivation explains why swapping works; it is not a verified formula for the implemented eight-reading firmware. It assumes stable channel gains, shared excitation and sufficient settling. Time-varying offsets, asymmetric switch paths, reference drift and sensor self-heating still require control or calibration.</p>"
  ],
  "calibration": [
    "<h4>换算与拟合是两个步骤</h4><div class=\"equation\">ΔC = C⁺ − C⁻ → Rraw = K · ΔC<br>Rcal = a · Rraw² + b · Rraw + c</div><p>第一行描述正负读数差与比例换算思路：K 汇总码值范围、参考与增益等换算因子。它与双 ADC 比值合成是不同层次的运算，不能直接当作八读数算法。第二行才是实际采用的 Excel 拟合校准。</p><ol><li>采集多组配对数据：板卡原始电阻 Rraw 与万用表参考电阻 Rref。</li><li>在 Excel 中拟合 Rref ≈ aRraw² + bRraw + c，每个通道单独得到系数。</li><li>保存系数，对后续读数应用修正，再检查残差 Rcal − Rref。</li><li>用相应传感器的电阻—温度关系换算为温度，并开展完整链路校准。</li></ol><p>二次形式描述已采用的拟合方法；曲线系数是逐通道、逐校准数据集确定的，不能作为通用参数照搬。</p>",
    "<h4>Conversion and fitting are separate steps</h4><div class=\"equation\">ΔC = C⁺ − C⁻ → Rraw = K · ΔC<br>Rcal = a · Rraw² + b · Rraw + c</div><p>The first line describes subtracting opposite-polarity codes, then apply a scale factor K incorporating code range, reference and gain. This is distinct from dual-ADC ratio combination and is not the eight-reading estimator. The second line is the Excel calibration fit used in the work.</p><ol><li>Collect paired board resistance Rraw and DMM reference resistance Rref at multiple points.</li><li>Fit Rref ≈ aRraw² + bRraw + c in Excel, separately for each channel.</li><li>Store and apply the coefficients, then examine residuals Rcal − Rref.</li><li>Convert resistance to temperature using the sensor relation and proceed to full-chain calibration.</li></ol><p>The quadratic form describes the fitted correction method. Coefficients are specific to a channel and calibration dataset, not universal constants.</p>"
  ]
};
