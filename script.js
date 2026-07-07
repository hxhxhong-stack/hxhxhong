const form = document.querySelector("#destinyForm");
const loadingPanel = document.querySelector("#loadingPanel");
const resultPanel = document.querySelector("#resultPanel");
const resultGrid = document.querySelector("#resultGrid");
const resetButton = document.querySelector("#resetButton");

const overallScoreEl = document.querySelector("#overallScore");
const loveScoreEl = document.querySelector("#loveScore");
const wealthScoreEl = document.querySelector("#wealthScore");
const careerScoreEl = document.querySelector("#careerScore");
const overallLevelEl = document.querySelector("#overallLevel");
const loveLevelEl = document.querySelector("#loveLevel");
const wealthLevelEl = document.querySelector("#wealthLevel");
const careerLevelEl = document.querySelector("#careerLevel");
const resultTitleEl = document.querySelector("#resultTitle");

// 文案池只做娱乐化表达，不进行真实八字、出生日期或星盘计算。
const pools = {
  traits: ["敏锐", "温和", "行动派", "共情力强", "灵感充沛", "慢热真诚", "清醒自洽", "有韧性", "会照顾人", "审美在线", "边界感好", "直觉明亮"],
  colors: ["樱花粉", "星砂蓝", "奶油白", "薄荷绿", "梦境紫", "月光银", "桃桃橘", "晴空青"],
  directions: ["东方", "东南方", "南方", "西南方", "西方", "西北方", "北方", "东北方"],
  monthKeywords: ["轻盈", "靠近", "发光", "沉淀", "转晴", "重启", "心动", "笃定", "回甘", "成长"],
  zodiacVibes: ["像小兔一样敏感温柔，适合把节奏放轻一点", "像小鹿一样灵动清醒，直觉会提醒你避开消耗", "像小猫一样独立可爱，亲近关系里也需要自己的空间", "像白鸟一样向光而行，越开阔越容易遇见好运", "像小狐狸一样机敏，会在细节里找到转机"],
  astroVibes: ["带一点水象的柔软共情，能读懂空气里的细微情绪", "带一点火象的明亮行动力，有目标时整个人会发光", "带一点土象的稳定底气，适合把计划慢慢落地", "带一点风象的轻盈好奇，沟通和学习会打开新窗口"],
  tarot: ["星星", "太阳", "恋人", "节制", "力量", "命运之轮", "女祭司", "星币九"],
  fortunes: [
    "云边有信，花里藏春；慢慢走，也会抵达。",
    "月落不灭，星河仍明；心有方向，便不算迷路。",
    "风把樱花吹向远方，也把新的答案带到身旁。",
    "灯火温柔，人间可期；守住本心，自有回响。",
    "晴光落在衣角，小小愿望也会认真生长。"
  ],
  advice: [
    "今天适合先完成一件小事，让成就感把心情托起来。",
    "给自己一点缓冲，不必马上回答所有问题。",
    "把想做的事写下来，选最轻的一项开始。",
    "适合整理房间、桌面或计划，清爽感会带来好运气。",
    "可以主动联系一位让你安心的人，温柔的对话会补充能量。"
  ],
  weekly: [
    "本周适合把目标拆小，完成一点是一点，节奏会慢慢顺起来。",
    "本周人际气氛变柔和，真诚表达比独自猜测更有效。",
    "本周会出现一个适合重新开始的小契机，别急，先接住它。",
    "本周容易被消息打断，守住优先级，你会更轻松。"
  ],
  goodThings: ["整理计划", "主动沟通", "早睡养神", "轻量运动", "学习充电", "收拾桌面"],
  avoidThings: ["冲动消费", "熬夜纠结", "情绪决策", "过度比较", "拖延回复", "轻信传言"]
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameChar = document.querySelector("#nameChar").value.trim();
  const age = Number(document.querySelector("#age").value);
  const gender = document.querySelector("#gender").value;

  if (!nameChar || !age || !gender) {
    return;
  }

  const profile = buildProfile(nameChar, age, gender);
  showLoadingThenResult(profile);
});

resetButton.addEventListener("click", () => {
  resultPanel.classList.add("hidden");
  resultGrid.innerHTML = "";
  form.reset();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function showLoadingThenResult(profile) {
  resultPanel.classList.add("hidden");
  loadingPanel.classList.remove("hidden");
  loadingPanel.scrollIntoView({ behavior: "smooth", block: "center" });

  window.setTimeout(() => {
    loadingPanel.classList.add("hidden");
    renderResult(profile);
    resultPanel.classList.remove("hidden");
    resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 1050);
}

// 同样输入会得到同样 seed，从而让所有娱乐结果稳定复现。
function buildProfile(nameChar, age, gender) {
  const seedText = `${nameChar}|${age}|${gender}|pastel-fortune-entertainment`;
  const rng = createRng(hashString(seedText));

  const love = score(rng, 58, 98);
  const wealth = score(rng, 56, 96);
  const career = score(rng, 58, 97);
  const mood = score(rng, 60, 99);
  const overall = Math.round((love + wealth + career + mood) / 4);
  const luckyNumber = score(rng, 1, 99);
  const keywords = pickMany(rng, pools.traits, 4);
  const color = pickOne(rng, pools.colors);
  const direction = pickOne(rng, pools.directions);
  const monthKeyword = pickOne(rng, pools.monthKeywords);
  const zodiac = pickOne(rng, pools.zodiacVibes);
  const astro = pickOne(rng, pools.astroVibes);
  const tarotCard = pickOne(rng, pools.tarot);
  const fortune = pickOne(rng, pools.fortunes);
  const advice = pickOne(rng, pools.advice);
  const weekly = pickOne(rng, pools.weekly);
  const good = pickMany(rng, pools.goodThings, 2).join("、");
  const avoid = pickMany(rng, pools.avoidThings, 2).join("、");

  const profile = {
    nameChar,
    age,
    gender,
    love,
    wealth,
    career,
    mood,
    overall,
    luckyNumber,
    keywords,
    color,
    direction,
    monthKeyword,
    zodiac,
    astro,
    tarotCard,
    fortune,
    advice,
    weekly,
    good,
    avoid
  };

  return {
    ...profile,
    levels: {
      overall: levelFromScore(overall),
      love: levelFromScore(love),
      wealth: levelFromScore(wealth),
      career: levelFromScore(career)
    },
    loveText: makeLoveText(love, nameChar, rng),
    wealthText: makeWealthText(wealth, rng),
    careerText: makeCareerText(career, rng),
    fateLine: makeFateLine(nameChar, monthKeyword, overall),
    encouragement: makeEncouragement(profile),
    shareText: makeShareText(nameChar, overall, color, luckyNumber)
  };
}

function renderResult(profile) {
  resultTitleEl.textContent = `${profile.nameChar}字的今日星语报告`;
  overallScoreEl.textContent = profile.overall;
  loveScoreEl.textContent = profile.love;
  wealthScoreEl.textContent = profile.wealth;
  careerScoreEl.textContent = profile.career;
  overallLevelEl.textContent = profile.levels.overall.label;
  loveLevelEl.textContent = profile.levels.love.label;
  wealthLevelEl.textContent = profile.levels.wealth.label;
  careerLevelEl.textContent = profile.levels.career.label;

  const items = [
    resultCard("爱情运势卡片", "💗", profile.levels.love.label, profile.loveText),
    resultCard("财运卡片", "🫧", profile.levels.wealth.label, profile.wealthText),
    resultCard("事业运势卡片", "⭐", profile.levels.career.label, profile.careerText),
    resultCard("综合寄语卡片", "🌙", profile.levels.overall.label, profile.fateLine),
    tagCard("性格关键词", "🌸", "气质碎片", profile.keywords),
    resultCard("幸运颜色", "🎨", "今日色彩", profile.color),
    resultCard("幸运数字", "🔢", "小小暗号", String(profile.luckyNumber)),
    resultCard("贵人方向", "🧭", "温柔方位", profile.direction),
    resultCard("近期建议", "☁", "轻量行动", profile.advice, true),
    resultCard("今日宜忌", "🍬", "日常提醒", `宜：${profile.good}。忌：${profile.avoid}。`),
    resultCard("本周运势", "📮", "本周星讯", profile.weekly, true),
    resultCard("本月关键词", "✨", "月度主题", profile.monthKeyword),
    resultCard("生肖感分析", "🐾", "氛围感", profile.zodiac),
    resultCard("星座感分析", "💫", "星系气质", profile.astro),
    resultCard("塔罗牌风格结果", "🃏", profile.tarotCard, `你抽到的是「${profile.tarotCard}」。它象征一种正在靠近的心理状态：保持觉察，接受变化，把主动权放回自己手里。`, true),
    resultCard("东方玄学签文", "🎐", "轻签", profile.fortune, true),
    resultCard("朋友圈分享文案", "💌", "可复制文案", profile.shareText, true),
    finalMessageCard(profile.encouragement)
  ];

  resultGrid.innerHTML = items.join("");
}

function resultCard(title, icon, level, text, wide = false) {
  return `
    <article class="result-item ${wide ? "wide" : ""}">
      <div class="card-head">
        <div class="card-title-wrap">
          <span class="card-icon" aria-hidden="true">${escapeHtml(icon)}</span>
          <h3>${escapeHtml(title)}</h3>
        </div>
        <span class="level-pill">${escapeHtml(level)}</span>
      </div>
      <p>${escapeHtml(text)}</p>
    </article>
  `;
}

function tagCard(title, icon, level, values) {
  return `
    <article class="result-item">
      <div class="card-head">
        <div class="card-title-wrap">
          <span class="card-icon" aria-hidden="true">${escapeHtml(icon)}</span>
          <h3>${escapeHtml(title)}</h3>
        </div>
        <span class="level-pill">${escapeHtml(level)}</span>
      </div>
      <div class="tag-list">
        ${values.map((value) => `<span>${escapeHtml(value)}</span>`).join("")}
      </div>
    </article>
  `;
}

function finalMessageCard(message) {
  return `
    <article class="result-item final-card">
      <div class="card-head">
        <div class="card-title-wrap">
          <span class="card-icon" aria-hidden="true">🌈</span>
          <h3>星语寄言</h3>
        </div>
        <span class="level-pill">${escapeHtml(message.type)}</span>
      </div>
      <blockquote>${escapeHtml(message.line)}</blockquote>
      <p>${escapeHtml(message.explain)}</p>
    </article>
  `;
}

function levelFromScore(value) {
  if (value >= 88) {
    return { label: "上上签", tone: "bright" };
  }

  if (value >= 76) {
    return { label: "好运渐近", tone: "rising" };
  }

  if (value >= 66) {
    return { label: "平稳积累", tone: "steady" };
  }

  return { label: "小有波动", tone: "soft" };
}

function makeLoveText(scoreValue, nameChar, rng) {
  const openings = [
    `「${nameChar}」字带来的情感气质偏柔软，容易被认真和稳定打动。`,
    "你的爱情磁场像一颗慢慢亮起的粉色小星星，越真诚越有吸引力。",
    "近期情感重点在于表达，不必把所有感受都独自收好。"
  ];
  return `${pickOne(rng, openings)}爱情分为 ${scoreValue}，适合用温和但明确的方式靠近重要的人。`;
}

function makeWealthText(scoreValue, rng) {
  const details = [
    "正财气比偏财气更稳，适合做预算、整理订阅和控制冲动支出。",
    "小额灵感较多，但真正带来改善的是长期积累与清晰账目。",
    "适合把钱花在提升效率和状态上，回报感会更明显。"
  ];
  return `${pickOne(rng, details)}财运分为 ${scoreValue}，近期宜稳中带甜。`;
}

function makeCareerText(scoreValue, rng) {
  const details = [
    "工作上适合把复杂目标拆成小步骤，先完成可见成果。",
    "你的优势在于观察局势后再出手，别急着卷入无效消耗。",
    "近期适合整理作品、简历、方案或流程，专业感会被看见。"
  ];
  return `${pickOne(rng, details)}事业分为 ${scoreValue}，关键是稳住节奏和边界。`;
}

function makeFateLine(nameChar, keyword, scoreValue) {
  if (scoreValue >= 88) {
    return `一字见光，「${nameChar}」中藏着${keyword}之势，越主动越有回响。`;
  }

  if (scoreValue >= 74) {
    return `一字成象，「${nameChar}」提醒你稳住心神，${keyword}会在细节里出现。`;
  }

  return `一字入局，「${nameChar}」提示你先照顾好自己，等${keyword}慢慢转明。`;
}

// 最终寄语不是随机抽取，而是综合综合分、三项最低分和分数波动来判断类型。
function makeEncouragement(profile) {
  const scores = [profile.love, profile.wealth, profile.career, profile.overall];
  const average = scores.reduce((sum, value) => sum + value, 0) / scores.length;
  const minScore = Math.min(...scores);
  const maxScore = Math.max(...scores);
  const spread = maxScore - minScore;

  if (average >= 86 && minScore >= 78) {
    return {
      type: "整体好运型",
      line: "花会沿路盛开，你以后的路也是。",
      explain: "今天的整体能量偏明亮，适合更自信地表达、行动和接住机会。"
    };
  }

  if (average >= 74 && spread <= 18) {
    return {
      type: "平稳积累型",
      line: "行而不辍，未来可期；心有所向，岁月自明。",
      explain: "各项运势较均衡，不必追求立刻开花，持续的小进步会慢慢汇成答案。"
    };
  }

  if (spread > 24 || minScore < 64) {
    return {
      type: "波动提醒型",
      line: "纵有微雨，终见晴光；静守本心，自有回响。",
      explain: "有些维度需要放慢一点，先稳住心态，再把注意力交还给能掌控的小事。"
    };
  }

  return {
    type: "逆风鼓励型",
    line: "浮舟沧海，立马昆仑，前路虽远，亦有星光可循。",
    explain: "即使暂时没有满分答案，也别急着否定自己；坚持走下去，路会一点点亮起来。"
  };
}

function makeShareText(nameChar, overall, color, luckyNumber) {
  return `我测了「一字玄机」，${nameChar}字综合运势 ${overall} 分，幸运色是${color}，幸运数字是 ${luckyNumber}。本测试仅供娱乐，今天也要好好生活。`;
}

function pickOne(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

function pickMany(rng, list, count) {
  const copied = [...list];
  const picked = [];

  while (picked.length < count && copied.length) {
    const index = Math.floor(rng() * copied.length);
    picked.push(copied.splice(index, 1)[0]);
  }

  return picked;
}

function score(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

// FNV-1a + Mulberry32：轻量、稳定，适合前端娱乐测试的伪随机生成。
function hashString(input) {
  let hash = 2166136261;

  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function createRng(seed) {
  return function random() {
    let value = seed += 0x6d2b79f5;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#039;"
    };

    return entities[char];
  });
}
