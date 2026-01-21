import { TestInfo, Question, Option } from './types';

export const TESTS: TestInfo[] = [
  {
    id: 'enneagram',
    title: '九型人格深度解析',
    description: '探索潜意识动机，遇见最真实的内心驱动力。',
    icon: '✨',
    color: 'bg-[#E5DCD3]'
  },
  {
    id: 'love',
    title: '恋爱人格画像',
    description: '解析你的依恋类型，在亲密关系中找寻平衡。',
    icon: '🤍',
    color: 'bg-[#D9E2D5]'
  },
  {
    id: 'boundary',
    title: '人际关系边界感',
    description: '审视社交中的自我舒适区，建立健康的边界。',
    icon: '🌿',
    color: 'bg-[#C9D6DE]'
  }
];

// 定义不同的“情境主题”，确保选项与题干逻辑对应
const THEMED_ANSWERS = {
  stress: [ // 压力与挑战主题
    ["保持极度的冷静，迅速制定周密的应对计划", "感到内心焦虑，倾向于寻找他人的理解与支持", "进入深度思考模式，通过分析本质来掌控局势", "选择退回到自我的安全区，在安静中恢复能量"],
    ["通过高强度的行动来对抗压力带来的不适", "表达真实的脆弱，希望获得对方的温柔接纳", "在脑海中推演所有结果，保持高度的警觉性", "通过冥想或独处，寻找内在秩序的平衡点"]
  ],
  conflict: [ // 冲突与指责主题
    ["直面矛盾，用清晰的逻辑为自己辩护或解释", "倾向于通过包容或道歉来快速平息局势", "冷眼观察对方的行为动机，不轻易表露情绪", "建立心理防御，保护自己不被负面言论伤害"],
    ["坚守原则底线，绝不因压力而轻易改变立场", "寻找双方的共同利益，试图达成温和的共识", "采取抽离的态度，客观评估冲突的实际影响", "暂时中断沟通，给自己留出处理情绪的空间"]
  ],
  social: [ // 社交与互动主题
    ["展现出积极自信的形象，成为谈话的引导者", "更在乎他人的感受，努力营造和谐的氛围", "做一个安静的观察者，洞察周遭的细微变化", "保持适当的距离感，只与志同道合的人深谈"],
    ["倾向于通过分享干货或见解来获得认可", "通过温暖的关怀与倾听，建立情感的纽带", "更看重社交的效率与目的，不浪费无谓精力", "在人群中保持独立，不被大众情绪所裹挟"]
  ],
  intimacy: [ // 亲密关系主题
    ["渴望与伴侣共享所有细节，追求灵魂的交融", "表现出极强的共情力，给予对方无限包容", "强调双方的理智契合，需要有独立思考的空间", "非常看重个人的私密边界，不希望被打扰过多"],
    ["主动表达爱意，用浪漫的仪式感加深连接", "倾向于默默守护，在生活琐碎中体现温情", "通过共同解决难题来增强彼此的信任基石", "对关系保持审慎，需要较长时间来建立安全感"]
  ],
  idealism: [ // 价值观与自我认知主题
    ["坚信人生应追求卓越与完美，不愿平庸度日", "认为人与人之间的温暖连接是生命的本真", "渴望掌握深度的知识与真理，追求心智自由", "崇尚极简与平和，认为内心的安宁胜过一切"],
    ["将责任与义务视为立身之本，严谨地生活", "相信爱能治愈一切，终其一生在寻找共鸣", "视独立为最高美德，拒绝被传统的教条束缚", "更注重当下的感受，在平凡中发掘生活美学"]
  ]
};

export const generateQuestions = (category: string): Question[] => {
  const categoryConfigs = {
    enneagram: [
      { text: "当面临一个突如其来的重大选择时：", theme: "stress" },
      { text: "如果有人公开质疑你的专业能力：", theme: "conflict" },
      { text: "在一次高端社交晚宴中，你更希望：", theme: "social" },
      { text: "你认为一个人最核心的竞争力应该是：", theme: "idealism" },
      { text: "面对事情偏离轨道的情况，你的反应是：", theme: "stress" },
      { text: "当你在团队中感到被忽视时：", theme: "conflict" },
      { text: "你如何看待“权力”在生活中的角色？", theme: "idealism" },
      { text: "在一个新环境中，你会首先关注：", theme: "social" },
      { text: "你处理负面情绪的第一顺位方式：", theme: "stress" },
      { text: "对于“完美”，你的潜意识理解是：", theme: "idealism" }
    ],
    love: [
      { text: "当伴侣表现出莫名的沉默时，你会：", theme: "intimacy" },
      { text: "在一段激烈的争执过后，你通常：", theme: "conflict" },
      { text: "你理想中的恋爱状态更像是：", theme: "intimacy" },
      { text: "面对另一半的过度依赖，你的感受是：", theme: "intimacy" },
      { text: "当两人出现严重的生活理念分歧时：", theme: "conflict" },
      { text: "你如何表达内心最深沉的爱意？", theme: "intimacy" },
      { text: "在一段长期关系中，你最不能忍受：", theme: "idealism" },
      { text: "对于“承诺”这个词，你的第一印象：", theme: "idealism" },
      { text: "当伴侣需要极大的个人空间时，你会：", theme: "intimacy" },
      { text: "你会为了取悦对方而牺牲自己的原则吗？", theme: "idealism" }
    ],
    boundary: [
      { text: "如果一个不太熟的同事向你借大笔钱：", theme: "conflict" },
      { text: "在熙熙攘攘的社交聚会中，你感觉：", theme: "social" },
      { text: "当家人未经允许翻看你的私人私物：", theme: "conflict" },
      { text: "你如何界定“好朋友”与“熟人”：", theme: "social" },
      { text: "面对他人对你私生活的过度打探：", theme: "conflict" },
      { text: "你觉得自己是否常在为他人的情绪负责？", theme: "idealism" },
      { text: "在拒绝别人后，你的内心独白通常是：", theme: "stress" },
      { text: "对于“保持距离”这件事，你的看法是：", theme: "social" },
      { text: "当有人在公共场合大声喧哗，你会：", theme: "conflict" },
      { text: "你如何处理那些让你感到“心累”的关系？", theme: "stress" }
    ]
  };

  const contexts = [
    "在工作状态下", "在独自一人的深夜", "在充满未知的旅途中", "在面对重要的长辈时",
    "在轻松的周末午后", "在感到极度疲惫的时刻", "在追求梦想的过程中", "在需要做出牺牲时",
    "在回忆往事的过程中", "在期待未来的时候"
  ];

  const questions: Question[] = [];
  const templates = categoryConfigs[category as keyof typeof categoryConfigs] || categoryConfigs.enneagram;
  
  // 生成 210 道题目
  for (let i = 1; i <= 210; i++) {
    const templateIdx = i % templates.length;
    const contextIdx = Math.floor(i / templates.length) % contexts.length;
    const template = templates[templateIdx];
    
    // 组合题干，确保语义连贯
    const fullText = i > templates.length ? `${contexts[contextIdx]}，${template.text}` : template.text;
    
    // 根据主题选取匹配的答案池
    const themeKey = template.theme as keyof typeof THEMED_ANSWERS;
    const answerPool = THEMED_ANSWERS[themeKey];
    // 使用索引动态选取一组选项，确保选项文案的多样性
    const optionSet = answerPool[i % answerPool.length];

    const options: Option[] = optionSet.map((text, idx) => ({
      id: `q${i}-o${idx}`,
      text: text,
      score: { 
        a: 4 - idx, // 计分逻辑
        b: idx + 1
      }
    }));

    questions.push({
      id: i,
      text: fullText,
      options: options
    });
  }
  return questions;
};

export const MORANDI_COLORS = [
  '#E5DCD3', // 亚麻色
  '#D9E2D5', // 鼠尾草
  '#C9D6DE', // 雾蓝
  '#D7C8C9', // 灰紫
  '#EBDAC1'  // 奶油黄
];