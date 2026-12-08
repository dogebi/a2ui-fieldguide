// A2UI 데모의 챕터, 언어, 테마, 예약 액션을 관리한다.
const root = document.documentElement;
const chapters = [...document.querySelectorAll('.chapter-button')];
let activeStep = 0;
const steps = [
  { tag: 'SERVER CONFIG', title: ['앱이 그릴 수 있는 언어를 정합니다.', '先限定应用可以绘制的组件。'], copy: ['클라이언트 카탈로그에는 컴포넌트와 함수, 각 속성의 JSON Schema가 들어갑니다. 예제의 FlightCard는 편명·출도착지·가격·인원 수를 받습니다. SDK 검증기는 모델 출력이 허용 목록 밖으로 나가지 않는지 확인합니다.', '客户端目录声明可用组件、函数及属性的 JSON Schema。示例中的 FlightCard 接收航班号、起点、终点、价格和乘客数。SDK 编译器会检查模型输出是否超出允许范围。'] },
  { tag: 'SKILL GENERATION', title: ['카탈로그에서 모델용 출력 계약을 만듭니다.', '从目录生成模型输出契约。'], copy: ['스킬 생성기는 선택한 inference format의 문법과 카탈로그의 컴포넌트·함수 시그니처를 결합합니다. Express 형식은 블록 경계, 컴포넌트 생성 문법, 데이터 바인딩 규칙을 모델에 알려줍니다.', '技能生成器把推理格式语法与目录中的组件、函数签名组合。Express 格式会向模型说明代码块边界、组件构造语法和数据绑定规则。'] },
  { tag: 'AGENT INPUT', title: ['도메인 도구가 항공편 데이터를 가져옵니다.', '领域工具获取航班数据。'], copy: ['에이전트는 항공편 검색 API를 호출한 뒤 요청, 검색 결과, 생성된 A2UI 스킬을 모델에 전달합니다. UI 선택은 모델이 하지만 편명과 가격은 도메인 도구가 제공합니다.', '智能体调用航班搜索 API 后，把请求、检索结果和 A2UI 技能一起交给模型。界面由模型决定，航班号和价格由领域工具提供。'] },
  { tag: 'COMPILE · VALIDATE', title: ['스트림을 파싱하고 허용된 구조인지 검사합니다.', '解析数据流并验证结构是否获准。'], copy: ['컴파일러는 표현을 중간 모델로 파싱하고 카탈로그의 컴포넌트와 속성 스키마를 확인합니다. 통과한 결과는 surface 생성, 컴포넌트 트리, 초기 데이터 메시지로 나뉘어 전송됩니다.', '编译器把表达式解析为中间表示，并检查组件和属性模式。通过验证后，结果被转换为 surface、组件树和初始数据消息。'] },
  { tag: 'CLIENT RENDERER', title: ['데이터 경로가 네이티브 위젯에 연결됩니다.', '数据路径绑定到原生控件。'], copy: ['Renderer는 컴포넌트 ID를 따라 트리를 구성하고 /outbound/pax 같은 경로를 데이터 모델 값에 연결합니다. 플랫폼에 따라 같은 카드 정의가 웹 또는 Flutter·SwiftUI·Compose 위젯이 됩니다.', 'Renderer 沿组件 ID 建立界面树，再把 /outbound/pax 等路径绑定到数据模型。相同组件定义可对应 Web、Flutter、SwiftUI 或 Compose 控件。'] },
  { tag: 'USER ACTION', title: ['명시적 탭에서만 action 이벤트를 보냅니다.', '只有明确点击才发送 action。'], copy: ['인원 수를 바꾸는 동안에는 클라이언트 상태만 달라집니다. 예약 확인을 누르면 최신 값을 context에 채우고 이벤트를 만든 컴포넌트와 함께 에이전트에 보냅니다.', '修改乘客数只改变客户端状态。点击预订确认后，客户端使用最新人数填充 context，并把触发事件的组件一起发回智能体。'] },
];
function languageIndex() { return root.lang === 'zh-CN' ? 1 : 0; }
function syncControlLabels() {
  const zh = languageIndex() === 1;
  document.querySelector('#theme').textContent = root.dataset.theme === 'dark' ? (zh ? '浅色模式' : '라이트 모드') : (zh ? '深色模式' : '다크 모드');
  const present = document.querySelector('#present');
  present.textContent = present.getAttribute('aria-pressed') === 'true' ? (zh ? '退出演示' : '발표 모드 종료') : (zh ? '演示模式' : '발표 모드');
}
function setLanguage(lang) {
  root.lang = lang === 'zh' ? 'zh-CN' : 'ko';
  document.querySelectorAll('[data-ko][data-zh]').forEach((element) => { element.textContent = element.getAttribute(lang === 'zh' ? 'data-zh' : 'data-ko'); });
  document.querySelectorAll('[data-set-lang]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.setLang === lang)));
  try { localStorage.setItem('a2ui-lang', lang); } catch {}
  document.title = lang === 'zh' ? 'A2UI Fieldguide — UI 的往返之路' : 'A2UI Fieldguide — UI가 오가는 길';
  syncControlLabels();
}
function showStep(index) {
  activeStep = (index + steps.length) % steps.length;
  chapters.forEach((button, i) => i === activeStep ? button.setAttribute('aria-current', 'step') : button.removeAttribute('aria-current'));
  const step = steps[activeStep];
  document.querySelector('#scene-index').textContent = String(activeStep + 1).padStart(2, '0') + ' / 06';
  document.querySelector('#scene-tag').textContent = step.tag;
  document.querySelector('#scene-title').textContent = step.title[languageIndex()];
  document.querySelector('.scene-copy').textContent = step.copy[languageIndex()];
}
document.querySelectorAll('[data-set-lang]').forEach((button) => button.addEventListener('click', () => { setLanguage(button.dataset.setLang); showStep(activeStep); setVersion(currentVersion); }));
chapters.forEach((button) => button.addEventListener('click', () => showStep(Number(button.dataset.step))));
document.querySelector('#prev').addEventListener('click', () => showStep(activeStep - 1));
document.querySelector('#next').addEventListener('click', () => showStep(activeStep + 1));
document.querySelector('#theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('a2ui-theme', root.dataset.theme); } catch {}
  syncControlLabels();
});
document.querySelector('#present').addEventListener('click', (event) => {
  const enabled = document.body.classList.toggle('presenting');
  event.currentTarget.setAttribute('aria-pressed', String(enabled));
  syncControlLabels();
  if (enabled) document.querySelector('#journey').scrollIntoView({ behavior: 'smooth' });
});
const pax = { outbound: 1, return: 2 };
function updateBooking() {
  document.querySelector('#outbound-count').value = pax.outbound;
  document.querySelector('#return-count').value = pax.return;
  document.querySelector('#total').textContent = '€' + (455 * pax.outbound + 485 * pax.return).toLocaleString('en-US');
}
function changePax(route, delta) {
  pax[route] = Math.min(9, Math.max(1, pax[route] + delta));
  updateBooking();
  document.querySelector('#event-status').textContent = 'LOCAL STATE';
}
document.querySelector('#minus').addEventListener('click', () => changePax('outbound', -1));
document.querySelector('#plus').addEventListener('click', () => changePax('outbound', 1));
document.querySelector('#return-minus').addEventListener('click', () => changePax('return', -1));
document.querySelector('#return-plus').addEventListener('click', () => changePax('return', 1));
document.querySelector('#confirm').addEventListener('click', () => {
  const action = { version: '1.0', action: { name: 'confirm_booking', surfaceId: 'flight-booking-surface', sourceComponentId: 'submit_btn', context: { outboundPax: pax.outbound, returnPax: pax.return } } };
  document.querySelector('#event-json').textContent = JSON.stringify(action, null, 2);
  document.querySelector('#event-status').textContent = 'ACTION SENT';
});
const versions = {
  '1': { version: '1.0', catalog: 'https://example.com/catalogs/travel/v1/catalog.json', path: '@path', note: ['현재 버전 · 바인딩에 @path 표기', '当前版本 · 使用 @path 绑定'] },
  '09': { version: 'v0.9', catalog: 'https://example.com/catalogs/travel/v0_9/catalog.json', path: 'path', note: ['이전 버전 · 바인딩에 path 표기', '旧版本 · 使用 path 绑定'] },
};
let currentVersion = '1';
function setVersion(key) {
  currentVersion = key;
  const v = versions[key];
  const binding = (path) => '{"' + v.path + '":"' + path + '"}';
  document.querySelector('#version-note').textContent = v.note[languageIndex()];
  document.querySelector('#code-create').textContent = JSON.stringify({ version: v.version, createSurface: { surfaceId: 'flight-booking-surface', catalogId: v.catalog } }, null, 2);
  document.querySelector('#code-components').textContent = [
    '{', '  "version": "' + v.version + '",', '  "updateComponents": {',
    '    "surfaceId": "flight-booking-surface",', '    "components": [',
    '      {"id":"root", "component":"Card", "child":"col"},',
    '      {"id":"col", "component":"Column", "children":["outbound", "confirm"]},',
    '      {"id":"outbound", "component":"FlightCard", "price":' + binding('/outbound/price') + ', "passengers":' + binding('/outbound/pax') + '},',
    '      {"id":"confirm", "component":"Button", "action":{"event":{"name":"confirm_booking"}}}',
    '    ]', '  }', '}',
  ].join('\n');
  document.querySelector('#code-data').textContent = JSON.stringify({ version: v.version, updateDataModel: { surfaceId: 'flight-booking-surface', path: '/', value: { outbound: { pax: 1, price: 455 }, return: { pax: 2, price: 970 } } } }, null, 2);
  document.querySelector('#code-action').textContent = JSON.stringify({ version: v.version, action: { name: 'confirm_booking', surfaceId: 'flight-booking-surface', sourceComponentId: 'submit_btn', context: { outboundPax: 2, returnPax: 2 } } }, null, 2);
  document.querySelectorAll('[data-version]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.version === key)));
}
document.querySelectorAll('[data-version]').forEach((button) => button.addEventListener('click', () => setVersion(button.dataset.version)));
const progress = document.querySelector('.reading-progress i');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
}, { passive: true });
try {
  const requested = new URLSearchParams(location.search).get('lang');
  const saved = requested === 'cn' ? 'zh' : requested === 'ko' ? 'ko' : localStorage.getItem('a2ui-lang');
  if (saved) setLanguage(saved);
} catch {}
setVersion('1');
showStep(0);

const formFactorRoot = document.querySelector('#hero-form-factors');
if (formFactorRoot && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const formFactorDevices = [...formFactorRoot.querySelectorAll('.ff-device')];
  const messageLines = [...formFactorRoot.querySelectorAll('.ff-message-line')];
  const messages = [
    { state: 'is-order', lines: [['createSurface', '"home"'], ['Card', '"Order #7731"'], ['Text', '"Arrives 8:12am"'], ['Button', '"Reorder"']] },
    { state: 'is-weekly', lines: [['updateComponents', ''], ['Card', '"Weekly spend"'], ['BarChart', '"$86 → $109"'], ['Button', '"Set a $90 cap"']] },
    { state: 'is-slots', lines: [['updateComponents', ''], ['Card', '"Delivery slot"'], ['ChoiceGroup', '"Sat · 10am"'], ['Button', '"Book this slot"']] },
  ];
  let messageIndex = 0;
  let animationTimers = [];
  let isInView = false;
  const scheduleAnimation = (callback, delay) => animationTimers.push(window.setTimeout(callback, delay));
  const stopAnimation = () => {
    animationTimers.forEach(window.clearTimeout);
    animationTimers = [];
  };
  const playMessage = () => {
    stopAnimation();
    const message = messages[messageIndex];
    formFactorRoot.classList.remove('is-order', 'is-weekly', 'is-slots');
    formFactorDevices.forEach((device) => device.classList.add('is-wait'));
    messageLines.forEach((line) => line.classList.remove('is-visible'));
    message.lines.forEach(([component, value], index) => {
      scheduleAnimation(() => {
        const line = messageLines[index];
        if (!line) return;
        line.querySelector('b').textContent = component;
        line.querySelector('span').textContent = value;
        line.classList.add('is-visible');
      }, 100 + index * 150);
    });
    formFactorDevices.forEach((device, index) => {
      scheduleAnimation(() => {
        formFactorRoot.classList.add(message.state);
        device.classList.remove('is-wait', 'is-paint');
        void device.offsetWidth;
        device.classList.add('is-paint');
      }, 920 + index * 90);
    });
    scheduleAnimation(() => {
      messageIndex = (messageIndex + 1) % messages.length;
      if (isInView) playMessage();
    }, 4300);
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting;
      if (isInView) playMessage();
      else stopAnimation();
    }, { threshold: 0.2 }).observe(formFactorRoot);
  } else {
    isInView = true;
    playMessage();
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAnimation();
    else if (isInView) playMessage();
  });
}

const intentTabs = [...document.querySelectorAll('[data-intent-trigger]')];
const intentPrompts = [...document.querySelectorAll('[data-intent-prompt]')];
const intentSurfaces = [...document.querySelectorAll('[data-intent-surface]')];
const intentStage = document.querySelector('#intent-stage');
if (intentTabs.length && intentStage) {
  const selectIntent = (intent, focus = false) => {
    intentTabs.forEach((tab) => {
      const selected = tab.dataset.intentTrigger === intent;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) {
        intentStage.setAttribute('aria-labelledby', tab.id);
        if (focus) tab.focus();
      }
    });
    intentPrompts.forEach((prompt) => { prompt.hidden = prompt.dataset.intentPrompt !== intent; });
    intentSurfaces.forEach((surface) => { surface.hidden = surface.dataset.intentSurface !== intent; });
  };
  intentTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectIntent(tab.dataset.intentTrigger));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? intentTabs.length - 1 : (index + (event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1) + intentTabs.length) % intentTabs.length;
      selectIntent(intentTabs[next].dataset.intentTrigger, true);
    });
  });
  const initialIntent = intentTabs.find((tab) => tab.getAttribute('aria-selected') === 'true')?.dataset.intentTrigger || intentTabs[0].dataset.intentTrigger;
  selectIntent(initialIntent);
}

const spectrumRange = document.querySelector('#spectrum-level');
const spectrumCards = [...document.querySelectorAll('[data-spectrum-card]')];
if (spectrumRange && spectrumCards.length) {
  const updateSpectrum = () => {
    spectrumCards.forEach((card) => card.classList.toggle('is-active', card.dataset.spectrumCard === spectrumRange.value));
  };
  spectrumRange.addEventListener('input', updateSpectrum);
  updateSpectrum();
}

const copySkillCommand = document.querySelector('#copy-a2ui-command');
copySkillCommand?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('npx skills add a2ui-project/a2ui');
    copySkillCommand.dataset.copied = 'true';
    window.setTimeout(() => delete copySkillCommand.dataset.copied, 1600);
  } catch {
    copySkillCommand.title = 'Select and copy the command shown next to this button.';
  }
});


const quickstart = document.querySelector('#quickstart');
const quickstartMode = quickstart.querySelector('#quickstart-mode');
const quickstartPrompt = quickstart.querySelector('#quickstart-prompt');
const quickstartCopied = quickstart.querySelector('#quickstart-copied');
const quickstartCopyFallback = quickstart.querySelector('#quickstart-copy-fallback');

function showQuickstartMode() {
  const mode = quickstartMode.value;
  const label = quickstartMode.selectedOptions[0].textContent;
  const command = './scripts/quickstart.sh ' + mode;

  quickstart.querySelector('#quickstart-argument').textContent = mode;
  quickstart.querySelectorAll('[data-quickstart-client]').forEach((item) => {
    item.hidden = mode !== 'both' && mode !== item.dataset.quickstartClient;
  });

  quickstartPrompt.value = 'Help me run the Travel A2UI sample in ' + label + ' mode. ' +
    'Use https://a2ui.org/quickstart/agent.md as the guide and run ' + command +
    ' from labs/samples/travel-a2ui. Verify the local server and show me how the catalog, ' +
    'Express output, and A2UI messages connect.';
  quickstartCopied.hidden = true;
  quickstartCopyFallback.hidden = true;
}

quickstartMode.addEventListener('change', showQuickstartMode);
quickstart.querySelector('#copy-quickstart-prompt').addEventListener('click', async () => {
  quickstartCopied.hidden = true;
  quickstartCopyFallback.hidden = true;
  try {
    await navigator.clipboard.writeText(quickstartPrompt.value);
    quickstartCopied.hidden = false;
  } catch {
    quickstartPrompt.focus();
    quickstartPrompt.select();
    quickstartCopyFallback.hidden = false;
  }
});
showQuickstartMode();
