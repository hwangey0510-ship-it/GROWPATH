/* global React, ReactDOM */
/* 행복한비움 — landing page (single React tree) */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "dawn",
  "headlineWeight": 700,
  "showSticky": true,
  "sectionPattern": true,
  "headerFont": "serif"
} /*EDITMODE-END*/;

// ---- palettes (3) — keys must mirror TweakColor options ------------------
const PALETTES = {
  dawn: {
    label: "dawn",
    ivory: "#FAF6F0",
    pinkSoft: "#F3DDD4",
    pink: "#E5B5A8",
    pinkDeep: "#B97362",
    sage: "#9DB39A",
    sageSoft: "#DCE3D6",
    ink: "#2E2A26",
    muted: "#7A726B"
  },
  linen: {
    label: "linen",
    ivory: "#F4EFE7",
    pinkSoft: "#E8D5C8",
    pink: "#C99B85",
    pinkDeep: "#8B5641",
    sage: "#A8A687",
    sageSoft: "#DEDABF",
    ink: "#2A2520",
    muted: "#6F665C"
  },
  mist: {
    label: "mist",
    ivory: "#F3F2EE",
    pinkSoft: "#DCD0CE",
    pink: "#B89C9A",
    pinkDeep: "#7D5E5E",
    sage: "#8DA39A",
    sageSoft: "#CCD7D1",
    ink: "#232628",
    muted: "#6B6E6F"
  }
};

const PALETTE_OPTIONS = [
{ key: "dawn", label: "dawn", colors: ["#FAF6F0", "#E5B5A8", "#9DB39A"] },
{ key: "linen", label: "linen", colors: ["#F4EFE7", "#C99B85", "#A8A687"] },
{ key: "mist", label: "mist", colors: ["#F3F2EE", "#B89C9A", "#8DA39A"] }];


// ============================================================
// SVG illustrations — props {size, c}
// ============================================================
function SvgBox({ size = 200, c }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} aria-hidden>
      {/* room base */}
      <rect x="20" y="40" width="160" height="120" rx="6" fill="none" stroke={c.sage} strokeWidth="1.5" />
      {/* boxes */}
      <rect x="40" y="92" width="48" height="48" rx="4" fill={c.pinkSoft} stroke={c.pinkDeep} strokeWidth="1.5" />
      <rect x="92" y="68" width="38" height="72" rx="4" fill={c.sageSoft} stroke={c.sage} strokeWidth="1.5" />
      <rect x="134" y="104" width="38" height="36" rx="4" fill="none" stroke={c.pinkDeep} strokeWidth="1.5" />
      {/* tags */}
      <line x1="46" y1="104" x2="80" y2="104" stroke={c.pinkDeep} strokeWidth="1.5" />
      <line x1="46" y1="114" x2="72" y2="114" stroke={c.pinkDeep} strokeWidth="1.5" strokeDasharray="2 3" />
      <line x1="100" y1="82" x2="120" y2="82" stroke={c.sage} strokeWidth="1.5" />
      <line x1="100" y1="92" x2="116" y2="92" stroke={c.sage} strokeWidth="1.5" strokeDasharray="2 3" />
      {/* floor line */}
      <line x1="20" y1="160" x2="180" y2="160" stroke={c.sage} strokeWidth="1.5" />
      {/* leaf */}
      <path d="M150 60 Q160 50 170 60 Q165 70 150 60 Z" fill={c.sageSoft} stroke={c.sage} strokeWidth="1.5" />
      <line x1="158" y1="58" x2="160" y2="72" stroke={c.sage} strokeWidth="1.5" />
    </svg>);

}

function SvgShelf({ size = 56, c }) {
  return (
    <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden>
      <rect x="8" y="8" width="40" height="40" rx="3" fill="none" stroke={c.sage} strokeWidth="1.5" />
      <line x1="8" y1="22" x2="48" y2="22" stroke={c.sage} strokeWidth="1.5" />
      <line x1="8" y1="36" x2="48" y2="36" stroke={c.sage} strokeWidth="1.5" />
      <rect x="12" y="12" width="8" height="8" fill={c.pinkSoft} />
      <rect x="24" y="14" width="6" height="6" fill={c.sageSoft} />
      <rect x="34" y="12" width="10" height="8" fill="none" stroke={c.pinkDeep} strokeWidth="1.2" />
      <rect x="12" y="26" width="10" height="8" fill={c.sageSoft} />
      <rect x="14" y="40" width="6" height="6" fill={c.pinkSoft} />
      <rect x="26" y="38" width="10" height="8" fill="none" stroke={c.pinkDeep} strokeWidth="1.2" />
    </svg>);

}

function SvgLeaf({ size = 32, c }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
      <path d="M6 26 Q8 12 22 6 Q26 18 12 26 Z" fill={c.sageSoft} stroke={c.sage} strokeWidth="1.5" />
      <line x1="8" y1="24" x2="20" y2="10" stroke={c.sage} strokeWidth="1.2" />
    </svg>);

}

function SvgHand({ size = 56, c }) {
  return (
    <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden>
      {/* heart in palm */}
      <path d="M16 36 C12 30 12 22 18 22 C22 22 22 24 24 26 C26 24 26 22 30 22 C36 22 36 30 32 36 L24 44 Z"
      fill={c.pinkSoft} stroke={c.pinkDeep} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 48 Q14 40 24 40 Q34 40 38 48"
      fill="none" stroke={c.sage} strokeWidth="1.5" strokeLinecap="round" />
    </svg>);

}

function SvgRoute({ size = 56, c }) {
  return (
    <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden>
      <path d="M10 14 Q24 14 24 28 Q24 42 38 42"
      fill="none" stroke={c.sage} strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="10" cy="14" r="3" fill={c.pinkDeep} />
      <circle cx="38" cy="42" r="3" fill={c.pinkDeep} />
      <circle cx="24" cy="28" r="2" fill={c.sage} />
    </svg>);

}

function SvgGlow({ size = 56, c }) {
  return (
    <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden>
      <circle cx="28" cy="28" r="10" fill={c.pinkSoft} stroke={c.pinkDeep} strokeWidth="1.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const rad = a * Math.PI / 180;
        const x1 = 28 + Math.cos(rad) * 16;
        const y1 = 28 + Math.sin(rad) * 16;
        const x2 = 28 + Math.cos(rad) * 22;
        const y2 = 28 + Math.sin(rad) * 22;
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c.sage} strokeWidth="1.5" strokeLinecap="round" />;
      })}
    </svg>);

}

// ============================================================
// Sections
// ============================================================

function Nav({ onCta }) {
  return (
    <nav className="nav">
      <div className="container nav__inner">
        <div className="nav__brand">
          <div className="nav__brand-mark">
            <span style={{ fontSize: 14, fontFamily: "'Noto Serif KR', serif" }}>비</span>
          </div>
          행복한비움
        </div>
        <div className="nav__links">
          <a href="#diff">서비스 특징</a>
          <a href="#programs">프로그램</a>
          <a href="#testimonials">후기</a>
          <a href="#faq">자주 묻는 질문</a>
        </div>
        <button className="btn btn--primary nav__cta" onClick={onCta}>무료 상담 신청</button>
      </div>
    </nav>);

}

function Hero({ c, onCta }) {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div>
          <h1 className="hero__title">
            공간을 비우고<br />
            <em>행복</em>을 채웁니다
          </h1>
          <p className="hero__sub">물건을 줄이는 일이 아니라,
사람을 먼저 보는 정리.
한 공간씩 차분히 정돈하며 일상의 숨을 되찾아 드립니다.
          </p>
          <div className="hero__cta">
            <button className="btn btn--primary" onClick={onCta}>무료 상담 신청하기</button>
            <a href="#programs" className="btn btn--ghost">프로그램 보기</a>
          </div>
          <div className="hero__trust">
            <div>
              <div className="hero__trust-num"></div>
              <div className="hero__trust-lab"></div>
            </div>
            <div>
              <div className="hero__trust-num"></div>
              <div className="hero__trust-lab"></div>
            </div>
            <div>
              <div className="hero__trust-num"></div>
              <div className="hero__trust-lab"></div>
            </div>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__art-window">
            <div className="hero__art-bar">
              <span className="hero__art-dot"></span>
              <span className="hero__art-dot"></span>
              <span className="hero__art-dot"></span>
              <span style={{ marginLeft: 10, fontSize: 11, color: c.muted, fontFamily: "ui-monospace, monospace" }}>
                ○○님 거실 · 비움 진행 중
              </span>
            </div>
            <div className="hero__art-body">
              <SvgBox size={260} c={c} />
            </div>
          </div>
          <div className="hero__float hero__float--a">
            <div className="hero__float-icon"><SvgLeaf size={20} c={c} /></div>
            <div>
              <div className="hero__float-tag">오늘의 비움</div>
              <div className="hero__float-val">옷장 1칸 · 3.2㎡</div>
            </div>
          </div>
          <div className="hero__float hero__float--b">
            <div className="hero__float-icon"><SvgGlow size={20} c={c} /></div>
            <div>
              <div className="hero__float-tag">상담사 메모</div>
              <div className="hero__float-val">"많이 가벼워지셨어요"</div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

const PAINS = [
{ t: "쌓아둔 물건만 봐도 숨이 막혀요", b: "어디서부터 손대야 할지 모르겠고, 시작하면 더 어지러워지는 분." },
{ t: "버리는 게 너무 어려워요", b: "추억이 있어 못 버리고, 또 살까봐 못 버려서 자꾸 쌓이는 분." },
{ t: "이사를 앞두고 막막해요", b: "짐 양을 줄이고 새 집을 가볍게 시작하고 싶은 분." },
{ t: "가족과 정리 이야기가 어려워요", b: "혼자 결정하기 부담스럽고, 같이 정리할 사람이 필요한 분." }];


function PainPoints() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">For You</span>
        <h2 className="section-title">이런 분께 권해 드립니다</h2>
        <p className="section-sub">한 가지라도 해당이 되시나요? 그렇다면 우선 상담만 받아 보세요.</p>
        <div className="pains__grid">
          {PAINS.map((p, i) =>
          <div key={i} className="card pain">
              <div className="pain__num">{String(i + 1).padStart(2, "0")} <small>/ 04</small></div>
              <div className="pain__title">{p.t}</div>
              <div className="pain__body">{p.b}</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

const DIFFS = [
{
  Icon: SvgHand,
  t: "사람을 먼저 봅니다",
  b: "물건을 분류하기 전에 사는 분의 하루를 먼저 듣습니다. ‘정리’보다 ‘사람’이 먼저인 따뜻한 정돈을 약속드립니다."
},
{
  Icon: SvgRoute,
  t: "진짜 변화의 기록",
  b: "전·후 사진을 넘어, 한 집의 하루가 어떻게 달라지는지 실제 삶이 담긴 변화형 콘텐츠로 남겨 드립니다."
},
{
  Icon: SvgGlow,
  t: "현장형 전문성",
  b: "오랜 봉사 현장에서 쌓은 손과 눈. 책에서 배운 공식이 아니라, 수백 가구의 일상에서 배운 정리법입니다."
}];


function Differentiators({ c }) {
  return (
    <section className="section" id="diff" style={{ background: "color-mix(in oklab, var(--c-ivory) 50%, var(--c-pinkSoft) 50%)" }}>
      <div className="container">
        <div className="diff__head">
          <div>
            <span className="eyebrow">Why 행복한비움</span>
            <h2 className="section-title">
              정리를 잘하는 곳은 많지만<br />
              <em>이 마음</em>으로 하는 곳은 드뭅니다
            </h2>
          </div>
          <p className="section-sub" style={{ margin: 0 }}>
            저희가 가장 신경 쓰는 세 가지입니다.
            방법보다 태도, 결과보다 과정에 가깝습니다.
          </p>
        </div>
        <div className="diff__grid">
          {DIFFS.map((d, i) =>
          <div key={i} className="card diff__card">
              <div className="diff__icon"><d.Icon size={32} c={c} /></div>
              <div className="diff__title">{d.t}</div>
              <div className="diff__body">{d.b}</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

const PROGRAMS = [
{
  tag: "BASIC",
  title: "부분정리",
  desc: "옷장·주방·서재 등 한 공간만 집중해서 정돈합니다. 처음 만나는 분께 가장 권해 드리는 코스입니다.",
  meta: [
  { k: "소요 시간", v: "4시간" },
  { k: "권장 공간", v: "1구역" },
  { k: "방문 인원", v: "1~2인" }]

},
{
  tag: "POPULAR",
  title: "전체정리",
  desc: "거실·침실·주방·욕실까지 집 전체를 동선과 사용 빈도에 맞춰 다시 짭니다. 가장 많이 선택하시는 코스.",
  meta: [
  { k: "소요 시간", v: "1~2일" },
  { k: "권장 공간", v: "전 공간" },
  { k: "방문 인원", v: "3~12인" }]

},
{
  tag: "MOVE",
  title: "이사전정리",
  desc: "이사 전 짐 양을 30~40% 줄여, 새 집에서 가볍게 시작하실 수 있도록 돕습니다. 포장 동선까지 함께 점검합니다.",
  meta: [
  { k: "소요 시간", v: "1~2일" },
  { k: "권장 시점", v: "이사 2주 전" },
  { k: "방문 인원", v: "2인" }]

}];


function Programs() {
  return (
    <section className="section" id="programs">
      <div className="container">
        <span className="eyebrow">Programs</span>
        <h2 className="section-title">세 가지 코스로 찾아갑니다</h2>
        <p className="section-sub">상황과 공간에 맞춰 함께 고르실 수 있습니다. 시작은 부담 없이, 부분정리부터.</p>
        <div className="programs__grid">
          {PROGRAMS.map((p, i) =>
          <div key={i} className="card prog">
              <span className="prog__tag">{p.tag}</span>
              <h3 className="prog__title">{p.title}</h3>
              <p className="prog__desc">{p.desc}</p>
              <div className="prog__meta">
                {p.meta.map((m, j) =>
              <div key={j}>
                    <div className="prog__meta-k">{m.k}</div>
                    <div className="prog__meta-v">{m.v}</div>
                  </div>
              )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

const STEPS = [
{ n: "STEP 01", t: "무료 상담 신청", b: "이름·연락처와 공간 상태를 알려 주세요. 영업일 1일 내 답신드립니다." },
{ n: "STEP 02", t: "공간 진단", b: "사진 또는 짧은 방문으로 공간을 함께 살펴봅니다. 견적과 일정 안내." },
{ n: "STEP 03", t: "함께 비우기", b: "분류·정돈·수납을 같이 진행합니다. 결정은 항상 의뢰인이 합니다." },
{ n: "STEP 04", t: "유지 안내", b: "정돈된 상태를 지키는 사용법을 알려 드리고, 30일 사후 점검을 제공합니다." }];


function HowItWorks({ c }) {
  return (
    <section className="section section--sage">
      <div className="container">
        <span className="eyebrow">How it works</span>
        <h2 className="section-title">상담부터 마무리까지, 4단계</h2>
        <p className="section-sub">처음이라도 괜찮습니다. 모든 결정은 의뢰인의 속도에 맞춰 진행합니다.</p>
        <div className="how__grid">
          {STEPS.map((s, i) =>
          <div key={i} className="step">
              <div className="step__n">{s.n}</div>
              <div className="step__title">{s.t}</div>
              <div className="step__body">{s.b}</div>
            </div>
          )}
        </div>
        <div className="how__foot">
          <div className="how__foot-icon"><SvgLeaf size={22} c={c} /></div>
          <div className="how__foot-text">
            <strong>비움 이후의 30일</strong>은 상담사가 함께 합니다. 사진과 메시지로 가볍게 점검해 드립니다.
          </div>
        </div>
      </div>
    </section>);

}

function About() {
  return (
    <section className="section">
      <div className="container about__grid">
        <image-slot
          id="about-portrait"
          class="about__photo about__photo--slot"
          shape="rounded"
          radius="18px"
          fit="contain"
          placeholder="상담사 사진을 여기로 끌어다 놓아주세요">
        </image-slot>
        <div className="about__body">
          <span className="eyebrow">정리사 소개</span>
          <h2 className="section-title">방법보다 마음으로 정돈합니다</h2>
          <p>행복한비움은 한 가정의 정리를 ‘일’이 아닌 ‘동행’으로 봅니다.
오랜 봉사 현장에서 만난 분들의 이야기가,
지금의 정리 방식이 되었습니다.
          </p>
          <p>누군가에게 정리는 ‘버리기’가 아니라 ‘다시 선택하기’입니다.
의뢰인이 자신의 속도로 결정하실 수 있도록, 옆에서 천천히 함께 합니다.

          </p>
          <blockquote className="about__quote">“정돈된 집보다,
정돈된 마음을 남기는 일을 더 오래 합니다.”
          </blockquote>
        </div>
      </div>
    </section>);

}

const REVIEWS = [
{
  q: "버리지 못해 오래 끌어안고 있던 짐을, 처음으로 ‘덜어내도 괜찮다’고 느꼈어요. 정리보다 위로를 받은 시간이었습니다.",
  n: "○○ 회원님",
  s: "30대 · 부분정리 / 옷장",
  init: "ㅇ"
},
{
  q: "두 아이와 살면서 늘 어수선했는데, 동선이 정리되니 하루가 조용해졌어요. 같이 정리해 주셔서 진짜 좋았어요.",
  n: "○○ 회원님",
  s: "40대 · 전체정리",
  init: "ㅁ"
},
{
  q: "이사 2주 전에 만나 짐의 1/3을 비웠어요. 새 집에 들어가던 첫날, 박스가 적어서 정말 가벼웠습니다.",
  n: "○○ 회원님",
  s: "50대 · 이사전정리",
  init: "ㅈ"
},
{
  q: "결정은 늘 제 몫이라고 말씀해 주셔서 마음이 편했어요. 강요 없이, 천천히 같이 비워가는 시간이었습니다.",
  n: "○○ 회원님",
  s: "60대 · 부분정리 / 주방",
  init: "ㅂ"
}];


function Testimonials() {
  return (
    <section className="section" id="testimonials" style={{ background: "color-mix(in oklab, var(--c-ivory) 65%, var(--c-pinkSoft) 35%)" }}>
      <div className="container">
        <span className="eyebrow">Stories</span>
        <h2 className="section-title">함께 비웠던 분들의 이야기</h2>
        <p className="section-sub">소개를 위해 이름은 가렸습니다.
글은 실제 후기를 바탕으로 정리되었습니다.</p>
        <div className="test__grid">
          {REVIEWS.map((r, i) => <div key={i} className="card test">
              <p className="test__quote">“{r.q}”</p>
              <div className="test__who">
                <div className="test__avatar">{r.init}</div>
                <div>
                  <div className="test__name">{r.n}</div>
                  <div className="test__state">{r.s}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

const FAQS = [
{ q: "정리 당일에 의뢰인도 같이 있어야 하나요?", a: "네, 가능한 한 함께 계시기를 권해 드립니다. 모든 ‘남길지 비울지’의 결정은 의뢰인이 직접 하시도록 진행합니다. 어렵다면 영상 통화로 확인하며 진행하는 방식도 가능합니다." },
{ q: "버릴 물건은 어떻게 처리되나요?", a: "기증·중고 거래·재활용·일반 폐기 네 갈래로 함께 분류한 뒤, 의뢰인의 동의 하에 단체 기증 또는 지정 폐기 업체로 보냅니다. 처리 결과는 사진과 함께 안내드립니다." },
{ q: "혼자 사는 1인 가구도 신청할 수 있나요?", a: "네, 오히려 1인 가구의 부분정리 의뢰가 가장 많습니다. 4시간 단위 부분정리부터 부담 없이 시작하실 수 있습니다." },
{ q: "임신 중·아이가 어린데 괜찮을까요?", a: "사용 약품 없이 진행하며, 거실 한 공간씩 옮겨가는 방식으로 진행 가능합니다. 사전 상담에서 함께 동선을 잡아 드립니다." },
{ q: "비용은 어떻게 정해지나요?", a: "공간 평수와 짐 양에 따라 견적을 안내드립니다. 사전 상담은 무료이며, 견적 이후 진행 여부는 의뢰인이 결정합니다." },
{ q: "사후에도 도움을 받을 수 있나요?", a: "정리 후 30일 동안 사진·메시지로 가벼운 점검을 제공합니다. 추가 방문이 필요한 경우 할인된 방문료로 진행 가능합니다." }];


function Faq() {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="section" id="faq">
      <div className="container">
        <span className="eyebrow">FAQ</span>
        <h2 className="section-title">자주 묻는 질문</h2>
        <div className="faq__layout">
          <aside className="faq__side">
            <div className="faq__side-card">
              <h3>찾는 답이 없다면</h3>
              <p>아래 채널로 가볍게 물어봐 주셔도 좋습니다. 영업일 24시간 안에 답신 드립니다.</p>
              <div className="faq__channels">
                <a className="faq__channel" href="#apply">
                  <span>이메일 문의</span><span>hhey0510@naver.com →</span>
                </a>
                <a className="faq__channel" href="#apply">
                  <span>카카오톡 채널</span><span>@행복한비움 →</span>
                </a>
                <a className="faq__channel" href="#apply">
                  <span>전화 상담</span><span>010-7145-1976 →</span>
                </a>
              </div>
            </div>
          </aside>
          <div className="faq__list">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className={"faq__item" + (isOpen ? " faq__item--open" : "")}>
                  <button className="faq__q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                    <span className="faq__q-mark">Q</span>
                    <span className="faq__q-text">{f.q}</span>
                    <span className="faq__q-toggle">+</span>
                  </button>
                  <div className="faq__a"><p>{f.a}</p></div>
                </div>);

            })}
          </div>
        </div>
      </div>
    </section>);

}

const PRICES = [
{
  name: "부분정리",
  amount: "10만원",
  unit: "/ 4시간 기준",
  feats: ["한 공간 집중 정돈", "사전 사진 진단 1회", "수납·동선 안내문 제공", "30일 사후 점검"],
  top: false
},
{
  name: "전체정리",
  amount: "140만원",
  unit: "/ 2~3일",
  feats: ["전 공간 동선 재설계", "전문 정리사 3~10인 투입", "전·후 사진 기록 제공", "60일 사후 점검", "변화형 콘텐츠 1편"],
  top: true,
  badge: "추천"
},
{
  name: "이사전정리",
  amount: "60만원",
  unit: "/ 1~2일",
  feats: ["이사 2주 전 진단", "30~40% 짐양 감축", "포장 동선 점검", "기증·폐기 처리 위탁"],
  top: false
}];


function Pricing({ onCta }) {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Pricing</span>
        <h2 className="section-title">투명한 견적, 부담 없는 시작</h2>
        <p className="section-sub">아래는 표준 기준이며, 평수·짐 양에 따라 사전 상담에서 조정해 드립니다.</p>
        <div className="price__grid">
          {PRICES.map((p, i) =>
          <div key={i} className={"price" + (p.top ? " price--top" : "")}>
              {p.top && <span className="price__badge">{p.badge}</span>}
              <h3 className="price__name">{p.name}</h3>
              <div className="price__amount">{p.amount}<small>{p.unit}</small></div>
              <div className="price__feats">
                {p.feats.map((f, j) => <span key={j} className="price__feat">{f}</span>)}
              </div>
              <button className={"btn " + (p.top ? "btn--light" : "btn--ghost")} onClick={onCta}>
                {p.name} 상담 신청
              </button>
            </div>
          )}
        </div>
      </div>
    </section>);

}

// ---- Apply form (client-side validation only) ----
function Apply({ c }) {
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({ name: "", phone: "", state: "", time: "" });
  const [errors, setErrors] = React.useState({});

  function set(k, v) {setForm((f) => ({ ...f, [k]: v }));setErrors((e) => ({ ...e, [k]: undefined }));}

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "이름을 적어 주세요";
    if (!form.phone.trim()) e.phone = "연락처를 적어 주세요";else
    if (!/^[\d-]{9,}$/.test(form.phone)) e.phone = "숫자와 - 만 입력해 주세요";
    if (!form.state) e.state = "현재 상태를 선택해 주세요";
    if (!form.time) e.time = "선호 시간대를 선택해 주세요";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  }

  return (
    <section className="section" id="apply" style={{ background: "color-mix(in oklab, var(--c-ivory) 55%, var(--c-sageSoft) 45%)" }}>
      <div className="container">
        <div className="apply__grid">
          <div className="apply__side">
            <span className="eyebrow">Apply</span>
            <h2>지금, 가볍게<br />상담만 받아보세요</h2>
            <p>
              상담은 무료입니다. 연락처를 남겨 주시면, 사전 진단을 위한 짧은 통화 일정을 잡아 드립니다.
              그 자리에서 신청을 결정하지 않으셔도 괜찮습니다.
            </p>
            <div className="apply__bullets">
              <div className="apply__bullet"><span className="apply__bullet-dot">✓</span> 영업일 24시간 내 답신</div>
              <div className="apply__bullet"><span className="apply__bullet-dot">✓</span> 사진만으로도 사전 진단 가능</div>
              <div className="apply__bullet"><span className="apply__bullet-dot">✓</span> 가격·진행 강요 없음</div>
            </div>
          </div>

          <div className="form">
            {submitted ?
            <div className="form__success">
                <div className="form__success-icon"><SvgLeaf size={28} c={c} /></div>
                <h3>신청이 접수되었습니다</h3>
                <p>
                  영업일 24시간 안에 남겨 주신 연락처로 답신 드리겠습니다.<br />
                  편안한 마음으로 기다려 주세요.
                </p>
              </div> :

            <form onSubmit={submit} noValidate>
                <div className="form__group">
                  <label className="form__label">이름 <small>*</small></label>
                  <input className="form__input" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="홍길동" />
                  {errors.name && <div className="form__error">{errors.name}</div>}
                </div>
                <div className="form__group">
                  <label className="form__label">연락처 <small>*</small></label>
                  <input className="form__input" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="010-0000-0000" inputMode="tel" />
                  {errors.phone && <div className="form__error">{errors.phone}</div>}
                </div>
                <div className="form__group">
                  <label className="form__label">현재 상태 <small>*</small></label>
                  <select className="form__select" value={form.state} onChange={(e) => set("state", e.target.value)}>
                    <option value="">선택해 주세요</option>
                    <option>부분정리 (한 공간만 정돈하고 싶어요)</option>
                    <option>전체정리 (집 전체를 다시 짜고 싶어요)</option>
                    <option>이사전정리 (이사를 앞두고 있어요)</option>
                    <option>아직 잘 모르겠어요</option>
                  </select>
                  {errors.state && <div className="form__error">{errors.state}</div>}
                </div>
                <div className="form__group">
                  <label className="form__label">선호 시간대 <small>*</small></label>
                  <div className="form__radio-grid">
                    {["오전 (9-12)", "오후 (12-15)", "늦은 오후 (15-18)", "저녁 (18-20)"].map((opt) =>
                  <button
                    key={opt}
                    type="button"
                    className={"form__radio" + (form.time === opt ? " form__radio--on" : "")}
                    onClick={() => set("time", opt)}>
                    {opt}</button>
                  )}
                  </div>
                  {errors.time && <div className="form__error">{errors.time}</div>}
                </div>
                <button type="submit" className="btn btn--primary btn--block">무료 상담 신청하기</button>
                <p className="form__notice">
                  남겨 주신 개인정보는 상담 목적으로만 사용되며, 상담 완료 후 30일 이내 파기됩니다.
                  상담 신청은 계약을 의미하지 않습니다.
                </p>
              </form>
            }
          </div>
        </div>
      </div>
    </section>);

}

function Footer() {
  return (
    <footer className="section section--ink footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">행복한비움</div>
            <p className="footer__about">
              공간을 비우고 행복을 채우는 정리 동행 서비스.
              사람을 먼저 보는 따뜻한 정돈을 약속드립니다.
            </p>
          </div>
          <div className="footer__col">
            <h4>서비스</h4>
            <ul>
              <li><a href="#programs">부분정리</a></li>
              <li><a href="#programs">전체정리</a></li>
              <li><a href="#programs">이사전정리</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>안내</h4>
            <ul>
              <li><a href="#diff">서비스 특징</a></li>
              <li><a href="#faq">자주 묻는 질문</a></li>
              <li><a href="#apply">상담 신청</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>연락</h4>
            <ul>
              <li>hhey0510@naver.com</li>
              <li>010-7145-1976</li>
              <li>평일 10:00 – 18:00</li>
            </ul>
          </div>
        </div>
        <p className="footer__biz" style={{ marginTop: 28 }}>
          상호 행복한비움 · 대표 황은영 · 사업자등록번호 000-00-00000<br />
          주소 서울시 종로구 보문로1길26 · 통신판매업신고 제0000-서울○○-0000호
        </p>
        <div className="footer__copyright">
          <span>© 2026 행복한비움. All rights reserved.</span>
          <span>이용약관 · 개인정보처리방침</span>
        </div>
      </div>
    </footer>);

}

function StickyCta({ show, onCta }) {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    function onScroll() {setVisible(window.scrollY > 600);}
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <div className={"sticky-cta" + (visible ? " sticky-cta--on" : "")}>
      <div className="sticky-cta__msg">
        <em>무료 상담</em>으로 가볍게 시작해 보세요 — 영업일 24시간 내 답신
      </div>
      <button className="btn btn--primary sticky-cta__btn" onClick={onCta}>상담 신청</button>
    </div>);

}

// ============================================================
// App root
// ============================================================
function App() {
  const [tweaks, setTweak] = window.useTweaks(TWEAK_DEFAULTS);
  const palette = PALETTES[tweaks.palette] || PALETTES.dawn;

  // inject CSS vars
  React.useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--c-ivory", palette.ivory);
    root.style.setProperty("--c-pinkSoft", palette.pinkSoft);
    root.style.setProperty("--c-pink", palette.pink);
    root.style.setProperty("--c-pinkDeep", palette.pinkDeep);
    root.style.setProperty("--c-sage", palette.sage);
    root.style.setProperty("--c-sageSoft", palette.sageSoft);
    root.style.setProperty("--c-ink", palette.ink);
    root.style.setProperty("--c-muted", palette.muted);
    root.style.setProperty("--headline-weight", String(tweaks.headlineWeight));
  }, [tweaks.palette, tweaks.headlineWeight]);

  // headline font toggle
  React.useEffect(() => {
    const id = "__hb-font-override";
    let el = document.getElementById(id);
    if (!el) {el = document.createElement("style");el.id = id;document.head.appendChild(el);}
    el.textContent = tweaks.headerFont === "sans" ?
    `h1, h2, h3, h4, .hero__title, .hero__trust-num, .about__stat-v, .price__amount, .about__quote, .test__quote, .nav__brand, .footer__brand { font-family: 'Noto Sans KR', system-ui, sans-serif !important; }` :
    "";
  }, [tweaks.headerFont]);

  function scrollToApply() {
    const el = document.getElementById("apply");
    if (el) window.scrollTo({ top: el.offsetTop - 60, behavior: "smooth" });
  }

  return (
    <div className={"app" + (tweaks.sectionPattern ? "" : " app--flat")}>
      {!tweaks.sectionPattern &&
      <style>{`
          .app--flat .section[style] { background: var(--c-ivory) !important; }
          .app--flat .section--sage { background: var(--c-ivory) !important; }
        `}</style>
      }
      <Nav onCta={scrollToApply} />
      <Hero c={palette} onCta={scrollToApply} />
      <PainPoints />
      <Differentiators c={palette} />
      <Programs />
      <HowItWorks c={palette} />
      <About />
      <Testimonials />
      <Faq />
      <Pricing onCta={scrollToApply} />
      <Apply c={palette} />
      <Footer />
      <StickyCta show={tweaks.showSticky} onCta={scrollToApply} />

      {/* Tweaks panel */}
      <window.TweaksPanel title="Tweaks · 행복한비움">
        <window.TweakSection title="Palette">
          <window.TweakColor
            value={tweaks.palette}
            options={PALETTE_OPTIONS}
            onChange={(v) => setTweak("palette", v)} />
          
        </window.TweakSection>

        <window.TweakSection title="Typography">
          <window.TweakSlider
            label="헤드라인 굵기"
            value={tweaks.headlineWeight}
            min={400}
            max={900}
            step={100}
            onChange={(v) => setTweak("headlineWeight", v)}
            format={(v) => `${v}`} />
          
          <div style={{ height: 14 }}></div>
          <window.TweakRadio
            label="헤더 폰트"
            value={tweaks.headerFont}
            options={[{ label: "Serif", value: "serif" }, { label: "Sans", value: "sans" }]}
            onChange={(v) => setTweak("headerFont", v)} />
          
        </window.TweakSection>

        <window.TweakSection title="Layout">
          <window.TweakToggle
            label="Sticky CTA"
            value={tweaks.showSticky}
            onChange={(v) => setTweak("showSticky", v)} />
          
          <window.TweakToggle
            label="섹션 배경 패턴"
            value={tweaks.sectionPattern}
            onChange={(v) => setTweak("sectionPattern", v)} />
          
        </window.TweakSection>
      </window.TweaksPanel>
    </div>);

}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);