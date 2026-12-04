import { createRoot } from 'react-dom/client'
import { useEffect, useMemo, useRef, useState } from 'react'
import './styles.css'

const SITE_URL = 'https://mbti.hcrx.ltd'
const QR_IMAGE = '/qr/mbti-qr.png'

const animalProfiles = {
  狮子: { type: 'ESTJ', group: '主导型 · 独立型', trait: '自信果断、目标导向，习惯把事情推进到位。', detail: '你擅长统筹全局、快速决策，也愿意为团队承担责任。给自己留出倾听和调整的空间，会让你的领导力更有温度。', color: '#d97706' },
  老虎: { type: 'INTJ', group: '主导型 · 独立型', trait: '独立冷静、逻辑缜密，喜欢把问题想深想透。', detail: '你对复杂问题有耐心，能够制定长远规划。适度分享思路，能让他人更好地理解你的判断。', color: '#b45309' },
  鹦鹉: { type: 'ENFP', group: '社交型 · 协作型', trait: '活泼开朗、创意十足，擅长连接人与想法。', detail: '你很容易带动氛围，也乐于尝试新鲜事物。把灵感拆成小步骤，会更容易把好点子落地。', color: '#db2777' },
  狼: { type: 'ESFP', group: '社交型 · 协作型', trait: '团队协作、灵活应变，重视真实而有效的配合。', detail: '你在动态环境中反应很快，能够把团队带进状态。独立确认目标后再行动，会让你的执行更稳定。', color: '#2563eb' },
  变色龙: { type: 'ENTP', group: '灵活型 · 务实型', trait: '思维敏捷、适应力强，喜欢用新角度解决突发问题。', detail: '你善于快速读懂环境并调整策略。给长期目标留出固定的节奏，可以减少三分钟热度。', color: '#059669' },
  海豚: { type: 'ESFJ', group: '社交型 · 协作型', trait: '友善共情、乐于助人，是关系中的协调者。', detail: '你很会照顾团队感受，也能把不同需求连接起来。别忘了把自己的需要也放进决策里。', color: '#0891b2' },
  狗: { type: 'ISFJ', group: '温和型 · 适配型', trait: '忠诚踏实、体贴细心，愿意用行动支持他人。', detail: '你可靠而有耐心，常常是大家放心托付的人。练习清楚表达边界，可以让付出更长久。', color: '#65a30d' },
  熊猫: { type: 'INFJ', group: '温和型 · 适配型', trait: '温和内敛、富有同理心，重视内在和谐。', detail: '你善于理解他人，也能从细节中看到关系的变化。把想法说出来，能让你的洞察真正产生影响。', color: '#64748b' },
  猩猩: { type: 'INTP', group: '主导型 · 独立型', trait: '好奇善思、追本溯源，享受拆解复杂问题。', detail: '你的逻辑思维和创新能力很突出。为分析设置一个明确的行动出口，会帮助想法更快变成结果。', color: '#7c3aed' },
  鬣狗: { type: 'ESTP', group: '灵活型 · 务实型', trait: '机智务实、行动力强，善于抓住眼前的机会。', detail: '你在实践中学习很快，面对变化也敢于试错。留意长期影响，会让你的果断更稳妥。', color: '#ea580c' },
  乌龟: { type: 'ISFP', group: '温和型 · 适配型', trait: '沉稳温和、循序渐进，按照自己的节奏前进。', detail: '你专注、细腻，能够在安静的环境里持续积累。适当主动表达，会让别人看见你的坚持。', color: '#16a34a' },
  大象: { type: 'ISTP', group: '灵活型 · 务实型', trait: '稳重务实、经验丰富，喜欢用实际方法解决问题。', detail: '你低调可靠，动手能力和现场判断都很强。尝试给新方法一个小范围试验，会打开更多可能。', color: '#475569' },
  猫头鹰: { type: 'INTJ', group: '主导型 · 独立型', trait: '冷静理性、善于观察，重视逻辑与本质。', detail: '你有很强的洞察力和分析能力，适合需要深度思考的任务。保留对情绪和关系的关注，会让判断更加完整。', color: '#4f46e5' },
  猫咪: { type: 'INFP', group: '温和型 · 适配型', trait: '独立随性、内心丰富，忠于自己的感受和价值。', detail: '你拥有独特的审美和想象力，适合自由度高的创造性工作。把理想拆成可执行的节奏，能保护你的能量。', color: '#c026d3' },
  海豹: { type: 'ENFJ', group: '社交型 · 协作型', trait: '热情包容、善于激励，享受与人共同成长。', detail: '你能发现他人的潜力，也愿意主动给予鼓励。为自己留出安静时间，会让你的能量保持充沛。', color: '#0284c7' },
  犀牛: { type: 'ISTJ', group: '主导型 · 独立型', trait: '稳重可靠、坚守原则，擅长稳定地完成目标。', detail: '你做事严谨、责任心强，是值得信任的执行者。给计划保留一点弹性，可以更从容地应对新变化。', color: '#57534e' }
}

const questionGroups = {
  1: ['狮子', '老虎', '鹦鹉', '狼'],
  2: ['变色龙', '海豚', '狗', '熊猫'],
  3: ['猩猩', '鬣狗', '乌龟', '大象'],
  4: ['猫头鹰', '猫咪', '海豹', '犀牛']
}

const questions = [
  ['团队讨论新项目方向时，你更倾向于？', ['直接提出明确方案，主导推进节奏', '独自梳理逻辑框架，再给出关键建议', '积极分享创意想法，带动现场氛围', '支持认可的领导者，配合完成分工']],
  ['面对突发的工作变动，你会？', ['快速调整状态，适配新的要求', '主动沟通协调，帮助他人一起适应', '坚守原有承诺，尽力完成既定任务', '保持平和心态，不慌不忙逐步应对']],
  ['遇到难以解决的问题，你通常会？', ['深入研究分析，寻找根源性解法', '换个角度思考，用灵活方式突破', '暂时放缓节奏，先沉淀再处理', '凭借过往经验，稳步推进解决']],
  ['社交场合中，你更享受哪种状态？', ['安静观察他人，少主动搭话', '选择性社交，只和熟悉的人深聊', '轻松融入群体，享受互动乐趣', '保持独立姿态，不勉强自己合群']],
  ['做重要决策时，你更依赖？', ['自身权威和判断力，果断拍板', '独立思考后的结论，不轻易妥协', '他人的反馈和建议，综合参考', '团队的共识，优先维护集体利益']],
  ['当他人向你求助时，你会？', ['视情况灵活回应，不勉强自己', '耐心倾听需求，尽力提供帮助', '毫无保留付出，全力支持对方', '温和回应，在能力范围内提供支持']],
  ['面对他人的质疑，你会？', ['用事实论证，坚持自己的观点', '巧妙化解，不纠结于争议本身', '选择回避，避免冲突升级', '理性沟通，寻求彼此理解']],
  ['休闲时光里，你更爱？', ['独处思考，整理内心想法', '自由安排，不受他人打扰', '和朋友相聚，体验新鲜事物', '专注自己的事，不被外界干扰']],
  ['面对新的挑战，你的态度是？', ['主动迎战，渴望证明自己', '独自探索，享受突破的过程', '积极尝试，乐于分享感受', '组队协作，发挥团队优势']],
  ['工作中遇到分歧，你会？', ['灵活调整立场，寻求共赢', '换位思考，理解他人诉求', '坚守原则，同时尊重他人', '调和矛盾，维护团队和谐']],
  ['学习新技能时，你会？', ['深入钻研，追求精通', '掌握核心技巧，灵活运用', '循序渐进，稳步提升', '借鉴经验，踏实学习']],
  ['与人相处时，你更注重？', ['彼此的边界，保持适度距离', '自身的舒适感，不刻意迎合', '互动的愉悦感，轻松相处', '关系的稳定性，不轻易变动']],
  ['制定计划时，你更倾向于？', ['明确目标，严格按计划执行', '保留弹性，根据情况调整', '充满创意，不局限于固定模式', '贴合团队，兼顾集体需求']],
  ['面对压力时，你会？', ['快速适应，在压力中成长', '向他人倾诉，缓解负面情绪', '默默承受，用行动克服困难', '调整心态，慢慢释放压力']],
  ['看到他人需要帮助但未开口时，你会？', ['主动上前，提供具体支持', '观察情况，适时伸出援手', '等待对方求助，再给予帮助', '主动关心，根据对方需求回应']],
  ['对生活的期待，你更偏向？', ['保持独立，拥有自主空间', '自由随性，不受束缚', '充满欢乐，常有新鲜体验', '稳定平和，不被外界打扰']],
  ['执行任务时，你更看重？', ['效率优先，快速达成目标', '质量至上，确保结果精准', '过程有趣，乐于分享进展', '团队协同，确保分工明确']],
  ['面对陌生环境，你会？', ['快速适应，主动探索规则', '积极交流，结识新的朋友', '谨慎观察，逐步融入其中', '保持从容，不急于改变状态']],
  ['处理复杂信息时，你会？', ['深度拆解，梳理逻辑脉络', '抓重点，用简洁方式处理', '慢慢消化，逐步整理清晰', '借鉴经验，按流程推进']],
  ['选择伴侣/好友时，你更倾向于？', ['彼此独立，相互尊重边界', '灵魂契合，享受独处时光', '性格合拍，能一起体验新鲜', '稳定可靠，长期陪伴同行']]
].map(([title, options], index) => ({ id: index + 1, title, options, group: questionGroups[(index % 4) + 1] }))

const animalEmoji = {
  狮子: '🦁', 老虎: '🐯', 鹦鹉: '🦜', 狼: '🐺', 变色龙: '🦎', 海豚: '🐬', 狗: '🐶', 熊猫: '🐼',
  猩猩: '🦍', 鬣狗: '🐕', 乌龟: '🐢', 大象: '🐘', 猫头鹰: '🦉', 猫咪: '🐱', 海豹: '🦭', 犀牛: '🦏'
}

const shuffle = (items) => {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
const emptyScores = () => Object.fromEntries(Object.keys(animalProfiles).map((name) => [name, 0]))

const RESULT_CACHE_KEY = 'mbti.result.v2'
const RESULT_CACHE_VERSION = 2

function readCachedScores() {
  try {
    const raw = localStorage.getItem(RESULT_CACHE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || data.version !== RESULT_CACHE_VERSION || !data.scores || typeof data.scores !== 'object') {
      localStorage.removeItem(RESULT_CACHE_KEY)
      return null
    }
    const scores = {}
    for (const name of Object.keys(animalProfiles)) {
      const value = Number(data.scores[name])
      if (!Number.isInteger(value) || value < 0 || value > 20) {
        localStorage.removeItem(RESULT_CACHE_KEY)
        return null
      }
      scores[name] = value
    }
    const total = Object.values(scores).reduce((sum, value) => sum + value, 0)
    if (total < 20 || total > 80) {
      localStorage.removeItem(RESULT_CACHE_KEY)
      return null
    }
    return scores
  } catch {
    return null
  }
}

function saveCachedScores(scores) {
  try {
    localStorage.setItem(RESULT_CACHE_KEY, JSON.stringify({ version: RESULT_CACHE_VERSION, scores, savedAt: Date.now() }))
  } catch {}
}

function clearCachedScores() {
  try {
    localStorage.removeItem(RESULT_CACHE_KEY)
  } catch {}
}
const isWeChat = () => /MicroMessenger/i.test(navigator.userAgent || '')

function detectDevice() {
  if (typeof window === 'undefined') return 'desktop'
  const ua = navigator.userAgent || ''
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  const shortSide = Math.min(window.screen.width, window.screen.height)
  const longSide = Math.max(window.screen.width, window.screen.height)
  const coarse = Boolean(window.matchMedia?.('(pointer: coarse)').matches)

  if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || iPadOS) return 'tablet'
  if (/Android/i.test(ua)) {
    if (!/Mobile/i.test(ua)) return 'tablet'
    return shortSide >= 600 ? 'tablet' : 'phone'
  }
  if (/iPhone|iPod|Windows Phone|IEMobile|BlackBerry|Opera Mini/i.test(ua)) return 'phone'
  if (coarse && shortSide <= 600) return 'phone'
  if (coarse && shortSide > 600 && longSide <= 1400) return 'tablet'
  return 'desktop'
}

function useDevice() {
  const [device, setDevice] = useState(detectDevice)
  useEffect(() => {
    const update = () => setDevice(detectDevice())
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('orientationchange', update)
    }
  }, [])
  return device
}

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: <><path d="M4 12h16" /><path d="m14 6 6 6-6 6" /></>,
    back: <><path d="m15 18-6-6 6-6" /></>,
    restart: <><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    share: <><path d="M12 3v12" /><path d="m8 7 4-4 4 4" /><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></>,
    download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
    copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" /></>,
    close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
    grid: <><rect x="4" y="4" width="6" height="6" rx="1.4" /><rect x="14" y="4" width="6" height="6" rx="1.4" /><rect x="4" y="14" width="6" height="6" rx="1.4" /><rect x="14" y="14" width="6" height="6" rx="1.4" /></>,
    phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.4" /><path d="M11 18.5h2" /></>,
    lock: <><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    spark: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /></>
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Toast({ text }) {
  if (!text) return null
  return <div className="toast" role="status">{text}</div>
}

function MobileGate() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL)
    } catch {
      const input = document.createElement('textarea')
      input.value = SITE_URL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return <main className="gate">
    <section className="gate-card">
      <div className="gate-icon"><Icon name="phone" size={28} /></div>
      <h1>请使用手机或平板访问</h1>
      <p>电脑端暂不支持<br />请使用手机或平板扫描二维码打开</p>
      <div className="gate-qr"><img src="/qr/mbti-qr.svg" alt="MBTI 测试二维码" /></div>
      <b className="gate-url">mbti.hcrx.ltd</b>
      <button className="btn secondary block" onClick={copy}>{copied ? '已复制链接' : '复制链接'}</button>
      <small>已适配手机与平板，单屏答题</small>
    </section>
  </main>
}

function Intro({ onStart }) {
  const [showGuide, setShowGuide] = useState(false)
  return <main className="screen intro">
    <header className="intro-head">
      <div className="brand-mark">MBTI</div>
      <h1>MBTI 测试</h1>
      <p>凭第一直觉，找到属于你的 16 型人格。</p>
    </header>
    <div className="intro-main">
      <section className="card intro-card">
        <div className="intro-eyebrow">20 道题 · 约 3 分钟</div>
        <h2>找到你的 MBTI 人格</h2>
        <p>每道题选择最符合你真实反应的选项，题目和选项每次都会重新排列。</p>
        <div className="intro-stats">
          <div><b>20</b><span>道题</span></div>
          <div><b>3</b><span>分钟</span></div>
          <div><b>16</b><span>型人格</span></div>
        </div>
        <button className="btn primary block" onClick={() => setShowGuide(true)}>开始测试 <Icon name="arrow" size={17} /></button>
      </section>
      <p className="intro-note">测试结果仅供自我探索，人格没有优劣之分。</p>
    </div>
    {showGuide ? <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowGuide(false) }}>
      <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="guide-title">
        <div className="dialog-head"><div className="dialog-mark"><Icon name="check" size={20} /></div><div><h2 id="guide-title">开始前请先阅读</h2><p>准备好后再进入测试</p></div></div>
        <ul className="dialog-list">
          <li><b>凭第一直觉作答</b><span>不需要寻找正确答案，选择最像你的选项。</span></li>
          <li><b>题目顺序会变化</b><span>每次开始都会重新排列题目和选项。</span></li>
          <li><b>全部答完才能看结果</b><span>20 题全部完成后才能提交，未答完的题号会保持灰色。</span></li>
        </ul>
        <div className="dialog-actions"><button className="btn secondary" onClick={() => setShowGuide(false)}>再想想</button><button className="btn primary" onClick={() => { setShowGuide(false); onStart() }}>我已了解，开始</button></div>
      </section>
    </div> : null}
  </main>
}

function TestPage({ session, onBack, onFinish }) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [exitOpen, setExitOpen] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const startedAt = useRef(Date.now())
  const question = session[current]
  const selected = answers[question.id]
  const answeredCount = session.reduce((count, item) => count + (answers[item.id] !== undefined ? 1 : 0), 0)
  const pct = Math.round((answeredCount / session.length) * 100)
  const remaining = session.length - answeredCount
  const isLast = current === session.length - 1
  const allAnswered = answeredCount === session.length
  const canContinue = isLast ? (allAnswered && selected !== undefined) : selected !== undefined
  const overTime = elapsed > 180
  const clockText = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`

  useEffect(() => {
    const tick = () => setElapsed(Math.floor((Date.now() - startedAt.current) / 1000))
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])

  const choose = (index) => setAnswers((prev) => ({ ...prev, [question.id]: index }))
  const next = () => {
    if (isLast) {
      if (!allAnswered) return
      const scores = emptyScores()
      session.forEach((item) => {
        if (answers[item.id] !== undefined) scores[item.animals[answers[item.id]]] += item.points[answers[item.id]]
      })
      onFinish(scores)
      return
    }
    setCurrent((value) => value + 1)
  }
  const requestExit = () => {
    if (answeredCount > 0) setExitOpen(true)
    else onBack()
  }

  return <main className="screen test">
    <header className="test-head">
      <button className="icon-btn" aria-label="退出测试" onClick={requestExit}><Icon name="back" /></button>
      <b>MBTI 测试</b>
      <span className={`test-timer ${overTime ? 'over' : 'ok'}`} role="timer" aria-label={`已用时 ${clockText}${overTime ? '，已超过三分钟' : ''}`}>
        <Icon name="clock" size={13} />{clockText}
      </span>
      <span className="test-count">已答 {answeredCount} / {session.length}</span>
    </header>
    <nav className="test-nav" aria-label="题目导航">
      {session.map((item, index) => <button key={item.id} aria-label={`第 ${index + 1} 题`} aria-current={index === current ? 'step' : undefined} className={`${index === current ? 'current' : ''} ${answers[item.id] !== undefined ? 'answered' : ''}`} onClick={() => setCurrent(index)}>{index + 1}</button>)}
    </nav>
    <div className="test-progress" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
    <div className="test-main">
      <section className="card question-card" key={question.id}>
        <h2>{question.title}</h2>
        <div className="options" role="radiogroup" aria-label={question.title}>
          {question.options.map((option, index) => <button key={option} className={`option ${selected === index ? 'selected' : ''}`} onClick={() => choose(index)} role="radio" aria-checked={selected === index}>
            <span className="option-letter">{String.fromCharCode(65 + index)}</span>
            <span className="option-text">{option}</span>
            {selected === index ? <span className="option-check"><Icon name="check" size={13} /></span> : null}
          </button>)}
        </div>
      </section>
      <div className="test-actions">
        <button className="btn secondary" onClick={() => setCurrent((value) => Math.max(0, value - 1))} disabled={current === 0}>上一题</button>
        <button className="btn primary" onClick={next} disabled={!canContinue}>{isLast ? (allAnswered ? '查看结果' : `还有 ${remaining} 题未答`) : '下一题'} <Icon name="arrow" size={16} /></button>
      </div>
    </div>
    {exitOpen ? <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setExitOpen(false) }}>
      <section className="dialog confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="exit-title">
        <div className="dialog-head"><div className="dialog-mark"><Icon name="back" size={20} /></div><div><h2 id="exit-title">退出测试？</h2><p>本次已答的题目不会保存</p></div></div>
        <div className="dialog-actions"><button className="btn secondary" onClick={() => setExitOpen(false)}>继续答题</button><button className="btn danger" onClick={onBack}>退出测试</button></div>
      </section>
    </div> : null}
  </main>
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })
}

function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + width, y, x + width, y + height, r)
  ctx.arcTo(x + width, y + height, x, y + height, r)
  ctx.arcTo(x, y + height, x, y, r)
  ctx.arcTo(x, y, x + width, y, r)
  ctx.closePath()
}

function wrapText(ctx, text, maxWidth, maxLines) {
  const chars = [...text]
  const lines = []
  let line = ''
  for (const char of chars) {
    const candidate = line + char
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line)
      line = char
      if (lines.length === maxLines) break
    } else {
      line = candidate
    }
  }
  if (lines.length < maxLines && line) lines.push(line)
  return lines
}

async function buildPoster({ topName, secondName, score }) {
  const top = animalProfiles[topName]
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1440
  const ctx = canvas.getContext('2d')
  const font = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif'

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.fillStyle = top.color
  ctx.fillRect(0, 0, canvas.width, 14)

  ctx.textAlign = 'left'
  ctx.fillStyle = '#667085'
  ctx.font = `600 34px ${font}`
  ctx.fillText('MBTI 人格测试', 80, 116)

  ctx.fillStyle = '#e4e7ec'
  ctx.fillRect(80, 152, 920, 2)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#667085'
  ctx.font = `400 38px ${font}`
  ctx.fillText('我的 MBTI 人格', 540, 272)

  ctx.fillStyle = '#101828'
  ctx.font = `800 190px ${font}`
  ctx.fillText(top.type, 540, 466)

  const animalLabel = `${topName}型`
  ctx.font = `700 48px ${font}`
  const animalWidth = ctx.measureText(animalLabel).width
  ctx.font = `400 76px "Apple Color Emoji", "Segoe UI Emoji", ${font}`
  const emojiWidth = ctx.measureText(animalEmoji[topName]).width
  const groupWidth = emojiWidth + 20 + animalWidth
  const startX = (1080 - groupWidth) / 2
  ctx.textAlign = 'left'
  ctx.fillText(animalEmoji[topName], startX, 560)
  ctx.fillStyle = '#344054'
  ctx.font = `700 44px ${font}`
  ctx.fillText(animalLabel, startX + emojiWidth + 20, 556)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#344054'
  ctx.font = `400 30px ${font}`
  const traitLines = wrapText(ctx, top.trait, 820, 2)
  traitLines.forEach((line, index) => ctx.fillText(line, 540, 640 + index * 46))

  const pills = [
    { text: `人格得分 ${score} / 20`, bg: '#eff4ff', color: '#155eef' },
    { text: `辅助特质 ${secondName}型`, bg: '#f2f4f7', color: '#344054' }
  ]
  const pillHeight = 58
  const gap = 18
  let pillWidths = pills.map((pill) => {
    ctx.font = `600 26px ${font}`
    return ctx.measureText(pill.text).width + 52
  })
  let totalWidth = pillWidths.reduce((sum, width) => sum + width, 0) + gap * (pills.length - 1)
  let px = (1080 - totalWidth) / 2
  const pillY = 726
  pills.forEach((pill, index) => {
    const width = pillWidths[index]
    ctx.fillStyle = pill.bg
    roundedRect(ctx, px, pillY, width, pillHeight, 29)
    ctx.fill()
    ctx.fillStyle = pill.color
    ctx.font = `600 26px ${font}`
    ctx.textAlign = 'center'
    ctx.fillText(pill.text, px + width / 2, pillY + 38)
    px += width + gap
  })

  ctx.fillStyle = '#f6f7f9'
  roundedRect(ctx, 80, 900, 920, 372, 30)
  ctx.fill()

  const qr = await loadImage(QR_IMAGE)
  ctx.drawImage(qr, 120, 940, 292, 292)

  ctx.textAlign = 'left'
  ctx.fillStyle = '#101828'
  ctx.font = `700 38px ${font}`
  ctx.fillText('扫码测测你的 MBTI', 460, 1010)

  ctx.fillStyle = '#667085'
  ctx.font = `400 28px ${font}`
  ctx.fillText('mbti.hcrx.ltd', 460, 1062)

  ctx.fillStyle = '#98a2b3'
  ctx.font = `400 24px ${font}`
  ctx.fillText('长按识别二维码 · 20 道题', 460, 1110)

  ctx.fillStyle = '#667085'
  ctx.font = `600 26px ${font}`
  ctx.fillText('长按保存海报 · 分享到朋友圈', 540, 1348)

  ctx.fillStyle = '#98a2b3'
  ctx.font = `400 20px ${font}`
  ctx.fillText('本测试仅供自我探索，人格没有优劣之分', 540, 1392)
  ctx.textAlign = 'center'

  return canvas.toDataURL('image/png')
}

function ResultPage({ scores, onRestart, restored }) {
  const ranked = useMemo(() => Object.entries(scores).sort(([, a], [, b]) => b - a), [scores])
  const [topName, secondName] = [ranked[0][0], ranked[1][0]]
  const top = animalProfiles[topName]
  const score = ranked[0][1]
  const maxScore = Math.max(...Object.values(scores), 1)
  const gap = ranked[0][1] - ranked[1][1]
  const closeCount = ranked.filter(([, value]) => ranked[0][1] - value <= 8).length
  const comboLabel = closeCount >= 3 ? '多元混合人格' : gap <= 5 ? '主副人格组合' : ''
  const [scoresOpen, setScoresOpen] = useState(false)
  const [poster, setPoster] = useState('')
  const [posterOpen, setPosterOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const showToast = (text) => {
    setToast(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), 2200)
  }

  const makePoster = async () => {
    if (busy) return
    setBusy(true)
    try {
      const url = await buildPoster({ topName, secondName, score })
      setPoster(url)
      setPosterOpen(true)
    } catch {
      showToast('海报生成失败，请重试')
    } finally {
      setBusy(false)
    }
  }

  const shareText = `我的 MBTI 人格是 ${top.type} · ${topName}型，人格得分 ${score} / 20。来测测你的：${SITE_URL}`

  const savePoster = () => {
    if (!poster) return
    const link = document.createElement('a')
    link.href = poster
    link.download = `MBTI-${top.type}-${topName}.png`
    document.body.appendChild(link)
    link.click()
    link.remove()
    if (isWeChat()) showToast('请长按海报保存到相册，再发朋友圈')
  }

  const sharePoster = async () => {
    if (!poster) return
    try {
      const blob = await (await fetch(poster)).blob()
      const file = new File([blob], `MBTI-${top.type}.png`, { type: 'image/png' })
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ files: [file], title: '我的 MBTI 测试结果', text: shareText })
        return
      }
      if (isWeChat()) {
        showToast('请长按海报保存到相册，再发朋友圈')
        return
      }
      savePoster()
      showToast('已保存海报，可打开微信分享')
    } catch (error) {
      if (error?.name !== 'AbortError') showToast('分享未完成，可长按海报保存')
    }
  }

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
    } catch {
      const input = document.createElement('textarea')
      input.value = shareText
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }
    showToast('文案已复制，去粘贴给朋友吧')
  }

  return <main className="screen result">
    <header className="result-head">
      <div><h1>测试结果</h1><span>{restored ? '上次测试结果 · 已保存在本机' : 'MBTI 人格画像'}</span></div>
      <button className="text-btn" onClick={onRestart}><Icon name="restart" size={15} /> 再测一次</button>
    </header>
    <div className="result-main">
      <section className="card result-hero" style={{ '--accent': top.color }}>
        <div className="result-eyebrow">你的 MBTI 人格{comboLabel ? <span className={`combo-badge ${closeCount >= 3 ? 'mixed' : ''}`}>{comboLabel}</span> : null}</div>
        <div className="result-type">{top.type}</div>
        <div className="result-animal"><span>{animalEmoji[topName]}</span><b>{topName}型</b></div>
        <p className="result-trait">{top.trait}</p>
        <div className="result-pills">
          <span className="pill blue">人格得分 <b>{score}</b><small>/20</small></span>
          <span className="pill gray">辅助 {secondName}型</span>
        </div>
      </section>
      <section className="card result-detail-card">
        <div className="section-head"><h2>人格解读</h2><span>{top.group}</span></div>
        <p>{top.detail}</p>
        <div className="trait-tags">
          {top.trait.replace(/。$/, '').split(/[、，]/).map((item) => item.trim()).filter((item) => item && item.length <= 6).slice(0, 3).map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>
      <div className="result-actions">
        <button className="btn primary block" onClick={makePoster} disabled={busy}>
          <Icon name="share" size={17} /> {busy ? '正在生成海报…' : '生成分享海报'}
        </button>
        <div className="result-sub-actions">
          <button className="btn secondary" onClick={() => setScoresOpen(true)}><Icon name="grid" size={15} /> 全部得分</button>
          <button className="btn secondary" onClick={copyText}><Icon name="copy" size={15} /> 复制文案</button>
        </div>
      </div>
    </div>

    {scoresOpen ? <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setScoresOpen(false) }}>
      <section className="sheet" role="dialog" aria-modal="true" aria-labelledby="scores-title">
        <div className="sheet-head"><h2 id="scores-title">全部得分</h2><button className="icon-btn" aria-label="关闭" onClick={() => setScoresOpen(false)}><Icon name="close" /></button></div>
        <div className="score-list">
          {ranked.map(([name, value], index) => <div className="score-row" key={name}>
            <span className={`rank ${index === 0 ? 'top' : ''}`}>{index + 1}</span>
            <span className="score-animal">{animalEmoji[name]} {name}型</span>
            <div className="score-track"><span style={{ width: `${(value / maxScore) * 100}%`, background: animalProfiles[name].color }} /></div>
            <b>{value}</b>
          </div>)}
        </div>
      </section>
    </div> : null}

    {posterOpen ? <div className="overlay poster-overlay" role="dialog" aria-modal="true" aria-label="分享海报">
      <div className="poster-panel">
        <button className="poster-close" aria-label="关闭海报" onClick={() => setPosterOpen(false)}><Icon name="close" size={18} /></button>
        <img className="poster-img" src={poster} alt={`我的 MBTI 结果是 ${top.type} ${topName}型`} />
        <p className="poster-hint">{isWeChat() ? '长按图片保存到相册，再打开朋友圈发布' : '保存图片后，可打开微信发布到朋友圈'}</p>
        <div className="poster-actions">
          <button className="btn secondary" onClick={savePoster}><Icon name="download" size={16} /> 保存图片</button>
          <button className="btn primary" onClick={sharePoster}><Icon name="share" size={16} /> 分享给朋友</button>
        </div>
        <button className="text-btn poster-copy" onClick={copyText}><Icon name="copy" size={14} /> 复制结果文案</button>
      </div>
    </div> : null}

    <Toast text={toast} />
  </main>
}

export default function App() {
  const device = useDevice()
  const [cachedScores] = useState(readCachedScores)
  const [view, setView] = useState(() => (cachedScores ? 'result' : 'intro'))
  const [session, setSession] = useState([])
  const [scores, setScores] = useState(cachedScores)
  const [restored, setRestored] = useState(Boolean(cachedScores))
  const devPreview = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get('preview') === '1'

  const begin = () => {
    clearCachedScores()
    setScores(null)
    setRestored(false)
    setSession(shuffle(questions).map((question) => {
      const optionOrder = shuffle(question.group.map((animal, index) => ({ animal, text: question.options[index], points: 4 - index })))
      return { ...question, options: optionOrder.map((item) => item.text), animals: optionOrder.map((item) => item.animal), points: optionOrder.map((item) => item.points) }
    }))
    setView('test')
  }

  const restart = () => {
    clearCachedScores()
    setScores(null)
    setRestored(false)
    setView('intro')
  }

  if (device === 'desktop' && !devPreview) return <MobileGate />
  if (view === 'intro') return <Intro onStart={begin} />
  if (view === 'test') return <TestPage session={session} onBack={() => setView('intro')} onFinish={(result) => { saveCachedScores(result); setScores(result); setRestored(false); setView('result') }} />
  return <ResultPage scores={scores} onRestart={restart} restored={restored} />
}

createRoot(document.getElementById('root')).render(<App />)
