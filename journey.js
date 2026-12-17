/* Rendering for yiquncai.github.io. Content lives in research-data.js as [中文, English] pairs. */
let lang = 'en';
try { lang = localStorage.getItem('yc-language-v2') || 'en'; } catch {}
const urlLang = new URLSearchParams(location.search).get('lang');
if (['zh', 'en'].includes(urlLang)) lang = urlLang;
if (!['zh', 'en'].includes(lang)) lang = 'en';

const tx = (zh, en) => (lang === 'zh' ? zh : en);
const label = v => (Array.isArray(v) ? v[lang === 'zh' ? 0 : 1] : v);
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const getProject = id => allProjects.find(p => p.id === id);
const EMAIL = 'yiquncai1118@gmail.com';

const STATUS = {
  Simulation: ['仿真', 'Simulation', 'sim'], Design: ['设计', 'Design', 'sim'], Emulation: ['网络仿真', 'Emulation', 'sim'],
  Measured: ['实测', 'Measured', 'measured'], Prototype: ['原型', 'Prototype', 'measured'],
  Planned: ['计划中', 'Planned', 'planned'], Published: ['已发表', 'Published', 'published']
};
const tag = s => `<span class="tag tag-${(STATUS[s] || [])[2] || 'sim'}">${label(STATUS[s] || [s, s])}</span>`;
const tags = p => p.status.map(tag).join('');
const img = (file, alt, cls = '') => `<img ${cls ? `class="${cls}" ` : ''}src="assets/${file}" alt="${esc(alt)}" loading="lazy">`;

/* ---------- hero ---------- */
function hero() {
  return `<section class="hero" id="top">
  <div class="hero-copy">
    <h1>${tx('我做光学和电子仪器，直到每个数字都经得起追问。', 'I build optical and electronic instruments, and keep at them until the numbers can be trusted.')}</h1>
    <p class="lead">${tx('我是蔡逸群，东京科学大学电气电子工程博士生，正在为手术用 AR 眼镜设计衍射波导。在此之前，我在上海做了两年半导体设备的精密测温电路。', 'I’m Yiqun Cai, a Ph.D. student in Electrical and Electronic Engineering at the Institute of Science Tokyo. I am designing a diffractive waveguide for surgical AR glasses. Before that I spent two years building precision temperature readout electronics for semiconductor equipment.')}</p>
    <p class="interests"><span>${tx('研究兴趣', 'Research interests')}</span>${tx('面向成像与传感的纳米加工光学；加工误差分析；精密光电仪器', 'Nanofabricated optics for imaging and sensing; fabrication-error analysis; precision optoelectronic instrumentation')}</p>
    <div class="actions">
      <a class="button primary" href="#ar">${tx('看我现在的研究', 'Read about my current research')}</a>
      <a class="button" href="documents/Yiqun-Cai-CV.pdf" target="_blank" rel="noopener">${tx('下载简历（PDF）', 'Download CV (PDF)')}</a>
      <a class="button" href="mailto:${EMAIL}">${EMAIL}</a>
    </div>
  </div>
  <figure class="portrait"><img src="assets/portrait.webp" alt="${tx('蔡逸群', 'Portrait of Yiqun Cai')}" width="800" height="800"></figure>
</section>`;
}

/* ---------- signature: the path so far, drawn as a ray in a waveguide ---------- */
function waveguide() {
  const top = 132, bot = 184;
  const stops = [270, 480, 690, 900];
  const pts = [[70, 46], [70, top], [165, bot]];
  stops.forEach((x, i) => { pts.push([x, top]); pts.push([i < 3 ? x + 105 : 975, bot]); });
  pts.push([1048, top], [1048, 58]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join('');
  const short = [['西安', 'Xi’an'], ['盖恩斯维尔', 'Gainesville'], ['上海', 'Shanghai'], ['东京', 'Tokyo']];
  const role = [['本科 · 光电', 'B.Eng. · optoelectronics'], ['硕士 · 电子与计算机', 'M.S. · ECE'], ['硬件工程师', 'Hardware engineer'], ['博士在读', 'Ph.D. student']];
  const hatch = (x, w) => Array.from({ length: Math.floor(w / 7) }, (_, k) => `<line x1="${x + 3 + k * 7}" y1="${top - 9}" x2="${x + 3 + k * 7}" y2="${top}"/>`).join('');
  return `<section class="path" aria-label="${tx('我的轨迹', 'My path so far')}">
  <svg class="path-svg" viewBox="0 0 1120 214" role="img" aria-hidden="true" focusable="false">
    <rect class="film" x="30" y="${top}" width="1060" height="${bot - top}" rx="6"/>
    <g class="hatch">${hatch(44, 54)}${hatch(1022, 54)}</g>
    <path class="ray" d="${d}" pathLength="1"/>
    <path class="ray-head" d="M1040 64l8 -14l8 14z"/>
    ${chapterData.map((c, i) => `<a href="#${c.id}" class="stop" style="--i:${i}"><circle cx="${stops[i]}" cy="${top}" r="7"/><text x="${stops[i]}" y="${top - 54}" class="stop-years">${c.years.replace(/\s+/g, ' ')}</text><text x="${stops[i]}" y="${top - 33}" class="stop-place">${label(short[i])}</text><text x="${stops[i]}" y="${top - 15}" class="stop-role">${label(role[i])}</text></a>`).join('')}
    <text x="70" y="34" class="stop-role mid">${tx('入射', 'in')}</text><text x="1048" y="40" class="stop-role mid">${tx('下一站', 'next')}</text>
  </svg>
  <ol class="path-list">${chapterData.map((c, i) => `<li><a href="#${c.id}"><b>${c.years}</b> ${label(short[i])} · ${label(role[i])}</a></li>`).join('')}</ol>
  <p class="path-note">${tx('把到目前为止的路画成光在波导里走的样子：从一端入射，反射几次，再朝眼睛出射。', 'My path so far, drawn the way light travels in a waveguide: in at one end, a few reflections, then out toward the eye.')}</p>
</section>`;
}

/* ---------- research ---------- */
function timeline(p) {
  return `<ol class="timeline">${p.timeline.map(([state, when, what]) => `<li class="${state}"><span>${label(when)}</span>${label(what)}</li>`).join('')}</ol>`;
}
function research() {
  const ar = getProject('ar');
  const card = id => { const p = getProject(id); return `<article class="card">
    <a class="card-figure" href="#${id}" tabindex="-1" aria-hidden="true">${img(p.image, label(p.caption))}</a>
    <div class="tags">${tags(p)}</div>
    <h3><a href="#${id}">${label(p.title)}</a></h3>
    <p class="card-meta">${label(p.meta)}</p>
    <p>${label(p.intro)}</p>
    <p class="stat"><b>${p.stat.value}</b><span>${label(p.stat.label)}</span></p>
    <a class="more" href="#${id}">${tx('读完整的过程', 'Read the full story')}</a>
  </article>`; };
  return `<section class="block" id="research">
  <h2>${tx('研究与工程', 'Research and engineering')}</h2>
  <p class="block-intro">${tx('四件工作，从最近的开始。点开每一件，都能看到完整的过程、配图，以及还没有解决的问题。', 'Four pieces of work, most recent first. Each opens to the full story, its figures, and what is still unknown.')}</p>
  <article class="feature">
    <div class="feature-copy">
      <div class="tags">${tags(ar)}<span class="now">${tx('进行中', 'Current work')}</span></div>
      <h3><a href="#ar">${label(ar.title)}</a></h3>
      <p class="card-meta">${label(ar.meta)}</p>
      <p>${label(ar.intro)}</p>
      <p>${tx('先用 10 人的用户研究确定显示角度，再把卷对卷工艺的限制（固定的写场网格、单一深度、有限的深度公差）当作设计输入。版图已提交，目前所有光学结果均为仿真。', 'A ten-person user study set the display angle first. The limits of the roll-to-roll process (a fixed writing grid, one depth, a finite depth tolerance) then became design inputs. The layout has been submitted; all optical results so far are simulated.')}</p>
      ${timeline(ar)}
      <a class="button primary" href="#ar">${tx('读完整的过程', 'Read the full story')}</a>
    </div>
    <a class="feature-figure" href="#ar" tabindex="-1" aria-hidden="true">${img('ar-gaze.svg', label(ar.caption))}</a>
  </article>
  <div class="cards">${['precision', 'noise', 'grating'].map(card).join('')}</div>
</section>`;
}

function why() {
  return `<section class="why" id="why">
  <h2>${tx('为什么“便宜”是我的设计指标', 'Why low cost is part of my specification')}</h2>
  <p>${tx('我在青海西宁长大。小时候家里人要做眼科检查，常常得去邻省条件更好的医院。所以在我的工作里，成本从第一天起就写在指标里：一张能在塑料薄膜上卷对卷生产的显示膜，一台小医院也买得起的仪器。', 'I grew up in Xining, in Qinghai Province. When someone in my family needed an eye exam, we often travelled to a neighbouring province where the hospitals were better equipped. So in my work, cost is in the specification from the first day: a display film that can be made roll-to-roll on plastic, an instrument a smaller hospital could afford to own.')}</p>
</section>`;
}

/* ---------- journey ---------- */
function row(id) {
  const p = getProject(id);
  return `<li class="row"><a class="row-thumb" href="#${id}" tabindex="-1" aria-hidden="true">${img(p.image, label(p.caption))}</a><div><h4><a href="#${id}">${label(p.title)}</a></h4><p>${label(p.result)}</p></div>${tag(p.status[0])}</li>`;
}
function chapter(c) {
  const featured = ['ar', 'precision', 'noise', 'grating'];
  const main = c.projects.filter(id => !featured.includes(id));
  const feat = c.projects.filter(id => featured.includes(id));
  const logos = { undergraduate: 'xidian.png', masters: 'uf.svg', industry: 'ueascend.png' };
  return `<section class="chapter" id="${c.id}">
  <div class="chapter-side"><p class="years">${c.years}</p>${logos[c.id] ? `<img class="logo" src="assets/${logos[c.id]}" alt="" loading="lazy">` : ''}</div>
  <div class="chapter-main">
    <h3>${label(c.name)}</h3>
    <p class="degree">${label(c.degree)}</p>
    <div class="chapter-body${c.photo ? ' has-photo' : ''}">
      <div>
        <p class="theme">${label(c.theme)}</p>
        <p>${label(c.intro)}</p>
        <p class="fact">${label(c.fact)}</p>
        ${c.extra ? `<p class="fact">${label(c.extra)}</p>` : ''}
      </div>
      ${c.photo ? `<figure class="photo">${img(c.photo, label(c.photocap))}<figcaption>${label(c.photocap)}</figcaption></figure>` : ''}
    </div>
    ${feat.length ? `<p class="see">${tx('这一阶段的代表工作：', 'Featured work from these years: ')}${feat.map(id => `<a href="#${id}">${label(getProject(id).title)}</a>`).join(tx('；', '; '))}</p>` : ''}
    ${main.length ? `<ul class="rows">${main.map(row).join('')}</ul>` : ''}
    ${c.courses2 ? `<h4 class="sub">${tx('其他课程项目', 'Other course projects')}</h4><ul class="plain">${c.courses2.map(id => { const p = getProject(id); return `<li><a href="#${id}">${label(p.title)}</a><span>${label(p.result)}</span></li>`; }).join('')}</ul>` : ''}
    ${c.id === 'masters' ? `<div class="strip">${[['IMG_0022.webp', ['毕业那天', 'Graduation day']], ['IMG_7186.webp', ['和 UF 吉祥物合影', 'With the UF mascot']], ['uf-gate.webp', ['校门口', 'At the campus gate']]].map(([f, cap]) => `<figure>${img(f, label(cap))}<figcaption>${label(cap)}</figcaption></figure>`).join('')}</div>` : ''}
  </div>
</section>`;
}
function journey() {
  return `<section class="block" id="journey">
  <h2>${tx('一路走来', 'The journey')}</h2>
  <p class="block-intro">${tx('四个地方，四段经历。每一段都留下了一点带到下一站的东西。', 'Four places, four stretches of work. Each one left me something to carry into the next.')}</p>
  ${chapterData.map(chapter).join('')}
</section>`;
}

/* ---------- publications ---------- */
function pubs() {
  return `<section class="block" id="publications">
  <h2>${tx('论文', 'Publications')}</h2>
  <p class="block-intro">${tx('这些是与合作者完成的数据分析类论文，方向与我现在的光学研究不同。每篇都注明了我的角色。', 'These are data-analysis papers written with collaborators, in a different area from my current optics research. My role is stated for each.')}</p>
  <ol class="pubs">${publications.map(p => `<li><span class="pub-year">${p.year}</span><div>
    <p class="pub-title"><a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">${p.title}</a></p>
    <p class="pub-meta">${p.authors.map(a => a === 'Yiqun Cai' ? `<strong>Yiqun Cai${p.corresponding ? '*' : ''}</strong>` : a).join(', ')}. <em>${p.journal}</em>, ${p.year}.</p>
    ${p.role ? `<p class="pub-meta">${label(p.role)}</p>` : ''}
    <p class="pub-links"><a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">DOI ${p.doi}</a>${p.pdf ? `<a href="documents/${p.pdf}" target="_blank" rel="noopener">PDF</a>` : ''}${p.project ? `<a href="#${p.id}">${tx('研究内容与我的贡献', 'The study and my contribution')}</a>` : ''}</p>
  </div></li>`).join('')}</ol>
  <p class="pub-note">* ${tx('通讯作者', 'Corresponding author')}</p>
</section>`;
}

/* ---------- life ---------- */
function life() {
  const groups = [
    [['水下', 'Under water'], [['life/dive-ok.webp', ['水肺潜水，2024', 'Scuba diving, 2024']], ['ocean.webp', ['乌贼、小丑鱼和海鳗', 'A cuttlefish, clownfish and a moray']], ['life/dive-swim.webp', ['沿着珊瑚礁', 'Along the reef']]]],
    [['高处', 'Up high'], [['life/summit.webp', ['登顶的早晨', 'A summit morning']], ['life/arch.webp', ['犹他州，精致拱门', 'Delicate Arch, Utah']], ['life/badlands.webp', ['荒原上', 'Out over the badlands']], ['life/trail.webp', ['半路歇一会儿', 'A rest on the trail']]]],
    [['很冷的地方', 'Cold places'], [['aurora.webp', ['极光下', 'Under the aurora']], ['life/sled.webp', ['狗拉雪橇的地方', 'Dog-sledding country']], ['life/ski.webp', ['雪道上', 'On the slopes']], ['snow.webp', ['下雪了', 'Snowfall']]]],
    [['离家近一点', 'Closer to home'], [['life/hanfu.webp', ['穿一次汉服', 'In hanfu']], ['life/dog.webp', ['和一位小朋友', 'With a small friend']], ['life/saltflat.webp', ['盐湖边', 'On a salt flat']], ['life/sunset.webp', ['海边日落', 'Sunset on the coast']]]]
  ];
  return `<section class="block life" id="life">
  <h2>${tx('实验室之外', 'Outside the lab')}</h2>
  <p class="block-intro">${tx('徒步、潜水、滑雪、做饭。出门的时候我喜欢带上相机。', 'Hiking, diving, skiing and cooking. I like to take a camera along.')}</p>
  ${groups.map(([name, photos]) => `<div class="album"><h3>${label(name)}</h3><div class="album-row n${photos.length}">${photos.map(([f, cap]) => `<figure><a href="assets/${f}" target="_blank" rel="noopener">${img(f, label(cap))}</a><figcaption>${label(cap)}</figcaption></figure>`).join('')}</div></div>`).join('')}
  <p class="languages"><span>${tx('语言', 'Languages')}</span>${tx('中文（母语）；英语（流利）；日语（学习中，可以进行简单的日常对话）', 'Chinese (native); English (fluent); Japanese (learning, simple everyday conversation)')}</p>
</section>`;
}

function contact() {
  return `<section class="contact" id="contact">
  <h2>${tx('给我写信', 'Write to me')}</h2>
  <p>${tx('欢迎聊精密测量、模拟电路、衍射光学和 AR 显示，也欢迎只是打个招呼。', 'I’m glad to talk about precision measurement, analog circuits, diffractive optics and AR displays, or just to say hello.')}</p>
  <div class="actions"><a class="button primary" href="mailto:${EMAIL}">${EMAIL}</a><a class="button" href="documents/Yiqun-Cai-CV.pdf" target="_blank" rel="noopener">${tx('下载简历（PDF）', 'Download CV (PDF)')}</a></div>
</section>`;
}

/* ---------- page ---------- */
function render() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('language').textContent = tx('English', '中文');
  document.getElementById('updated').textContent = tx('更新于 2026 年 12 月', 'Updated December 2026');
  document.getElementById('totop').textContent = tx('回到顶部', 'Back to top');
  document.getElementById('close-dialog').textContent = tx('关闭', 'Close');
  document.querySelector('.skip').textContent = tx('跳到研究部分', 'Skip to research');
  document.getElementById('topnav').innerHTML = [['research', ['研究', 'Research']], ['journey', ['经历', 'Journey']], ['publications', ['论文', 'Publications']], ['life', ['生活', 'Outside the lab']], ['contact', ['联系', 'Contact']]].map(([id, t]) => `<a href="#${id}">${label(t)}</a>`).join('');
  document.getElementById('page').innerHTML = hero() + waveguide() + research() + why() + journey() + pubs() + life() + contact();
}

/* ---------- project dialog ---------- */
let activeProject = null;
const dlg = document.getElementById('project-dialog');
function figure(f) { return `<figure class="detail-figure"><a href="assets/${f[0]}" target="_blank" rel="noopener">${img(f[0], label(f[1]))}</a><figcaption>${label(f[1])}</figcaption></figure>`; }
function openProject(id) {
  const p = getProject(id); if (!p) return;
  activeProject = id;
  const i = lang === 'zh' ? 0 : 1;
  const endFigs = Object.keys(p.figs || {}).filter(k => k.startsWith('end')).map(k => figure(p.figs[k])).join('');
  const pub = publications.find(x => x.id === id);
  document.getElementById('dialog-label').textContent = label(p.meta);
  document.getElementById('dialog-content').innerHTML = `<article class="detail">
    <div class="tags">${tags(p)}</div>
    <h2 id="project-title">${label(p.title)}</h2>
    <p class="detail-lead">${label(p.intro)}</p>
    <p class="detail-result">${label(p.result)}</p>
    ${p.sections[i].map(([t, b], n) => `<section><h3>${t}</h3><p>${b}</p>${p.figs && p.figs[n] ? figure(p.figs[n]) : ''}${p.notes && p.notes[n] ? `<details class="note"><summary>${tx('用公式把这一步写清楚', 'The same step, in equations')}</summary>${label(technicalNotes[p.notes[n]])}</details>` : ''}</section>`).join('')}
    ${p.timeline ? `<section><h3>${tx('时间线', 'Timeline')}</h3>${timeline(p)}</section>` : ''}
    ${endFigs}
    <footer class="detail-foot">
      ${pub ? `<a class="button" href="https://doi.org/${pub.doi}" target="_blank" rel="noopener">DOI ${pub.doi}</a>${pub.pdf ? `<a class="button" href="documents/${pub.pdf}" target="_blank" rel="noopener">${tx('阅读全文（PDF）', 'Read the paper (PDF)')}</a>` : ''}` : ''}
      <button id="copy-link" class="button" type="button">${tx('复制这个项目的链接', 'Copy a link to this project')}</button><span id="copy-status" role="status"></span>
    </footer>
  </article>`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  document.body.classList.add('dialog-open');
  document.getElementById('copy-link').onclick = async () => {
    const url = new URL('#' + id, location.href).href, out = document.getElementById('copy-status');
    try { await navigator.clipboard.writeText(url); out.textContent = tx('链接已复制', 'Link copied'); } catch { out.textContent = url; }
  };
}
function syncHash() {
  let id = decodeURIComponent(location.hash.slice(1));
  if (id === 'temperature') id = 'precision';
  if (getProject(id)) { openProject(id); return; }
  if (dlg.open) { activeProject = null; dlg.close(); }
  const target = id && document.getElementById(id);
  if (target) target.scrollIntoView();
}
document.getElementById('close-dialog').onclick = () => dlg.close();
dlg.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  if (activeProject && location.hash === '#' + activeProject) history.replaceState(null, '', location.pathname + location.search);
  activeProject = null;
});
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
document.getElementById('language').onclick = () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem('yc-language-v2', lang); } catch {}
  document.body.classList.add('no-intro');
  render();
  if (activeProject) openProject(activeProject);
};
window.addEventListener('hashchange', syncHash);
render();
syncHash();
