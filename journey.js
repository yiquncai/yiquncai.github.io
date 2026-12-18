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
  Study: ['人因实验','User study','measured'], Simulation: ['仿真', 'Simulation', 'sim'], Design: ['设计', 'Design', 'sim'], Emulation: ['网络仿真', 'Emulation', 'sim'],
  Measured: ['实测', 'Measured', 'measured'], Prototype: ['原型', 'Prototype', 'measured'],
  Planned: ['计划中', 'Planned', 'planned'], Published: ['已发表', 'Published', 'published']
};
const tag = s => `<span class="tag tag-${(STATUS[s] || [])[2] || 'sim'}">${label(STATUS[s] || [s, s])}</span>`;
const tags = p => p.status.map(tag).join('');
const img = (file, alt, cls = '') => `<img ${cls ? `class="${cls}" ` : ''}src="assets/${file}" alt="${esc(alt)}" loading="lazy">`;

const cvPath = 'documents/Yiqun-Cai-CV.pdf';
const cvLink = () => `<a class="button" href="${cvPath}" target="_blank" rel="noopener">${tx('查看简历','View CV')} ↗</a>`;

function hero() {
 return `<section class="hero" id="top">
  <div class="hero-copy">
    <p class="kicker">${tx('东京科学大学　/　电气电子工程博士生','Ph.D. student　/　Institute of Science Tokyo')}</p>
    <h1>${tx('你好，我是蔡逸群。','Hi, I’m Yiqun.')}</h1>
    <p class="lead">${tx('我研究怎样让光学仪器走出实验室，依然可靠地工作。','I study how to make optical instruments work reliably outside the lab.')}</p>
    <p class="intro">${tx('在东京，我为手术辅助 AR 眼镜设计衍射波导。此前在上海，我花了两年时间开发精密测温电路。我希望把这两段经历结合起来，做出小医院也买得起、用得久的光学仪器。','In Tokyo, I design waveguides for surgical AR glasses. In Shanghai, I built circuits to measure tiny temperature changes. I want to make optical instruments that smaller hospitals can afford and maintain.')}</p>
    <div class="actions"><a class="button primary" href="#direction">${tx('看看我的研究','Explore my research')} ↓</a>${cvLink()}</div>
  </div>
  <div class="portraits">
    <img class="headshot" src="assets/portrait.webp" alt="${tx('蔡逸群','Yiqun Cai')}" width="800" height="800" fetchpriority="high">
    ${[['dive-ok','水下','Underwater'],['summit','山间','On the trail']].map(([id,zh,en])=>`<a href="#life" class="snapshot ${id}"><img src="assets/life/${id}.webp" alt="">${tx(zh,en)}</a>`).join('')}
  </div>
 </section>`;
}

function journey() {
 return `<section id="journey" class="path"><h2>${tx('我的足迹','My path')}</h2>
 <div class="route">
 <svg aria-hidden="true" viewBox="0 0 1000 98" preserveAspectRatio="none">
 <rect x="1" y="31" width="998" height="55" rx="6" fill="#e4efe9"/>
 <path class="ray" d="M16 10V36 L78 80 155 36 270 80 385 36 500 80 615 36 730 80 845 36 922 80 984 36V8" pathLength="1"/>
 <path class="ray" d="M975 19L984 7 993 19" pathLength="1"/></svg>
 ${chapterData.map((ch,i)=>`<a href="#${ch.id}" style="--position:${15.5+23*i}%" aria-label="${label(ch.name)}"><b>${tx(['西安','盖恩斯维尔','上海','东京'][i],['Xi’an','Gainesville','Shanghai','Tokyo'][i])}</b><i></i><span>${ch.years.slice(0,4)}</span></a>`).join('')}
 </div>
 <details id="chapters"><summary>${tx('教育与工作经历','Education & experience')}</summary>${chapterData.map(chapter).join('')}</details>
 </section>`;
}

function direction() {
 const icons=[
 '<rect x="12" y="23" width="76" height="49" rx="5"/><path d="M37 78H63 M17 46 Q20 35 24 45 T32 45 L36 57 42 32 47 47 51 43 57 58 63 35 67 43 71 40 77 57 83 42"/>',
 '<rect x="9" y="43" width="82" height="19" rx="3"/><path d="M19 20V45L34 59 50 45 65 59 81 45V20M75 27L81 20 87 27M15 40V44M23 40V44M77 40V44M85 40V44"/>'
 ];
 const tracks=[
  ['noise',tx('精密电子测量　/　上海','Precision electronics　/　Shanghai'),tx('噪声从哪里来？','Where did noise enter?'),tx('我逐项改变供电、引线和接地条件，把实测噪声从 2.68 mV 降到了约 140 µV RMS。','I traced interference by changing one condition at a time. RMS noise fell from 2.68 mV to about 140 µV.')],
  ['ar',tx('衍射光学　/　东京','Diffractive optics　/　Tokyo'),tx('图像该放多高？','Where should the image sit?'),tx('我从穿珠实验中确定了 15° 上视目标，再调整耦合光栅，在仿真中实现这一角度。','I used a bead-threading study to set a 15° target, then redesigned the couplers to reach that angle in simulation.')]
 ];

 return `<section class="block direction" id="direction">
 <p class="kicker">${tx('研究方向','Research direction')}</p>
 <h2>${tx('从信号中的噪声，到眼前的画面','From a noisy signal to a usable display')}</h2>
 <p class="block-intro">${tx('我想弄清哪些误差会影响实际使用，再把它们考虑进设计。','I want to understand which errors matter in practice, so I can design around them.')}</p>
 <div class="fork"><div class="tracks">${tracks.map(([id,k,t,b],i)=>`<a class="track" href="#${id}"><svg viewBox="0 0 100 100" aria-hidden="true">${icons[i]}</svg><div><p class="kicker">${k}</p><h3>${t} <small aria-hidden="true">↗</small></h3><p>${b}</p></div></a>`).join('')}</div>
 <svg class="merge" viewBox="0 0 150 300" preserveAspectRatio="none" aria-hidden="true"><path d="M6 70C77 70 48 150 106 150" stroke="#a24d31"/><circle cx="6" cy="70" r="4" fill="#a24d31"/><path d="M6 230C77 230 48 150 106 150M106 150H144M135 142L144 150 135 158" stroke="currentColor"/><circle cx="6" cy="230" r="4" fill="currentColor"/><circle cx="106" cy="150" r="7" stroke="currentColor" fill="var(--paper)"/></svg>
 <aside><p class="kicker">${tx('下一步实验','Next experiment')}</p><h3>${tx('同样的光栅，从硬质基底换到薄膜上，会发生什么？','What changes when the same grating moves from a rigid substrate to film?')}</h3><p>${tx('我计划比较硬质基底和 PET 薄膜上的样品，通过测试图形区分加工偏差与薄膜光学特性的影响。','I plan to compare rigid and PET samples, using test patterns to help separate fabrication errors from the effects of the film’s optical properties.')}</p></aside></div>
 <div class="motivation" id="why"><h3 class="kicker">${tx('为什么关注成本','Why cost matters to me')}</h3><p>${tx('我在青海西宁长大。小时候，家人做眼科检查常要去邻省。那段经历让我一直想做一种光学仪器，让小医院也能负担得起，日常使用时也足够可靠。','I grew up in Xining, Qinghai. When someone in my family needed an eye exam, we often traveled to another province. I want to build affordable optical instruments that smaller hospitals can rely on every day.')}</p></div>
 </section>`;
}

function research() {
 const ar=getProject('ar');
 const cards=[
  ['precision',tx('双 ADC 精密测温','Dual-ADC thermometry'),tx('从电路、PCB 到两级校准，我独立开发了一块用于半导体设备的精密测温板。','I developed a temperature readout for semiconductor tools, from circuit design and PCB layout to two-stage calibration.')],
  ['noise',tx('追查 50 Hz 干扰','Tracing 50 Hz interference'),tx('第一次测量比仿真预测高约 22 倍。我逐项排查了板卡电源、引线、屏蔽和接地。','The first reading was 22 times the simulation. I compared power sources, wiring, shielding and grounding to find out why.')],
  ['grating',tx('双偏振硅光栅耦合器','A grating for two polarizations'),tx('我在 Lumerical FDTD 中比较两种偏振共用一组几何参数的代价。','I used Lumerical FDTD to test how well a single silicon grating could couple both TE and TM light near 1550 nm.')]
 ];
 return `<section class="block" id="research">
 <p class="kicker">${tx('项目精选','Selected work')}</p><h2>${tx('研究与工程','Research & engineering')}</h2>
 <article class="feature"><div><div class="tags">${tags(ar)}</div>
 <h3><a href="#ar">${tx('手术时，抬眼多少度能看清生命体征？','How high should a surgeon look to read vital signs?')}</a></h3>
 <p>${tx('10 位参与者一边穿珠，一边读取模拟生命体征。10° 的显示有时会挡住操作区域，于是我选择 15° 作为上视型衍射波导的设计目标。','I tested six display positions with ten participants. At 10°, the image could obscure their handwork. I chose 15° as the design target for a diffractive waveguide on flexible film.')}</p>
 <span class="more">${tx('从人因实验到波导设计','From the user study to the waveguide')} →</span></div>
 ${img(ar.image,label(ar.caption))}</article>
 <div class="cards">${cards.map(([id,t,b])=>{const p=getProject(id);return `<article class="card"><div class="tags">${tags(p)}</div>
 <h3><a href="#${id}">${t}</a></h3><p>${b}</p>
 <div class="stat"><b>${p.stat.value}</b><span>${label(p.stat.label)}</span></div>
 <span class="more">${tx('查看项目','View project')} →</span></article>`}).join('')}</div>
 </section>`;
}

function timeline(p) {
  return `<ol class="timeline">${p.timeline.map(([state, when, what]) => `<li class="${state}"><span>${label(when)}</span>${label(what)}</li>`).join('')}</ol>`;
}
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

function pubs(){
 const p=publications[0];
 return `<section class="block pub" id="publications">
 <div><h2>${tx('论文精选','Selected publication')}</h2><p class="kicker">${p.year}</p></div>
 <div><h3><a target="_blank" rel="noopener" href="https://doi.org/${p.doi}">${p.title} ↗</a></h3>
 <p>W. Huang &amp; <strong>Yiqun Cai</strong> · <em>${p.journal}</em></p>
 <p>${label(p.role)} · <a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">DOI ${p.doi}</a></p></div></section>`;
}
function extra(id,n) {
 if(id==='ar' && n===1)return `<figure class="compare">
 <img src="assets/figures/views.webp" loading="lazy" alt="${tx('10° 和 15° 模拟视野对比','Illustration comparing the two display positions')}">
 <div><h4>10°</h4>${tx('虚拟图像可能遮挡串珠区域。','The display could overlap the beads.')}</div>
 <div><h4>15°</h4>${tx('选择更高的位置，为双手操作留出视野。','I chose the higher position to keep the hands in view.')}</div>
 <figcaption>${tx('仅作视野示意，遮挡量未按实测比例绘制。','Illustrative views. Overlap is schematic and does not represent a measured area.')}</figcaption></figure>`;
 if(id==='noise' && n===2)return `<details class="note"><summary>${tx('仪器设置与测量带宽','Instrument settings and bandwidth')}</summary>
 <p>${tx('SR560 使用交流耦合、低通滤波和 ×100 至 ×1000 的增益。交流耦合引入 0.03 Hz 高通，低通滚降为 6 dB/oct。Keysight 示波器使用全带宽设置。仿真与实测采用相同的标称积分频带。低通截止频率、示波器型号和额定带宽尚未核实。50 Hz 指干扰峰的频率。','The SR560 was AC-coupled with low-pass filtering and gains of ×100 to ×1000. AC coupling introduces a 0.03 Hz high-pass corner and limits the low-pass slope to 6 dB/oct. The Keysight scope ran at full bandwidth. Simulation and measurement used the same nominal integration band. The low-pass cutoff, scope model and rated bandwidth are unconfirmed. The 50 Hz value identifies the interference peak.')}</p>
 <a href="https://www.thinksrs.com/downloads/pdfs/manuals/SR560m.pdf#page=12" target="_blank" rel="noopener">${tx('SR560 使用手册','SR560 manual')} ↗</a></details>`;
 if(id==='noise' && n===3)return `<ol class="checks">${[
 [tx('板卡供电','Board power'),tx('对比两种台式电源、隔离变压器和电池。电池改善最大，隔离变压器在这套系统中反而使噪声增加。','I tested two bench supplies, an isolation transformer and a battery. The battery helped most. The transformer increased noise in this setup.')],
 [tx('屏蔽和引线','Shield and leads'),tx('对比无屏蔽、浮置屏蔽和接地屏蔽。最后采用接地屏蔽和短双绞线。','I tested no shield, a floating shield and a grounded shield. I kept a grounded shield and short twisted leads.')],
 [tx('前放供电','Preamp power'),tx('前放由市电切换到内置电池后，干扰减小。','Switching the SR560 from line power to its internal battery reduced pickup.')],
 [tx('接地方式','Grounding'),tx('比较信号地、机壳地和仪器参考地的影响，最后采用屏蔽层单点接地。','I compared signal, chassis and instrument ground configurations and kept a single ground point for the shield.')]
 ].map(([t,b])=>`<li><strong>${t}</strong><p>${b}</p></li>`).join('')}</ol>`;
 return '';
}

function gallery(){
 const sheet=document.createElement('template');
 sheet.innerHTML=life();
 const section=sheet.content.querySelector('.life');
 const list=[...section.querySelectorAll('.album a')];
 galleryItems=list.map(a=>({href:a.getAttribute('href'),cap:a.querySelector('img').alt}));
 list.forEach((a,i)=>a.dataset.pic=i);
 const summary=[2,3,7].map(i=>`<figure><a href="${galleryItems[i].href}" data-pic="${i}"><img src="${galleryItems[i].href}" loading="lazy" alt="${esc(galleryItems[i].cap)}"></a><figcaption>${galleryItems[i].cap}</figcaption></figure>`).join('');
 const albums=[...section.querySelectorAll('.album')];
 albums.forEach(el=>el.remove());
 section.querySelector('.block-intro').insertAdjacentHTML('afterend',`<div class="preview">${summary}</div>
 <details id="albums"><summary><span>${tx('查看全部 15 张照片','View all 15 photographs')}</span><span>${tx('收起相册','Show fewer photographs')}</span></summary>${albums.map(el=>el.outerHTML).join('')}</details>`);
 return section.outerHTML;
}
let galleryItems=[];
function render(){
 document.documentElement.lang=tx('zh-CN','en');
 document.title=tx('蔡逸群 · 衍射光学与精密测量','Yiqun Cai · Diffractive optics & precision measurement');
 const by=id=>document.getElementById(id);
 by('language').textContent=tx('English','中文');
 by('updated').textContent=tx('2026 年 12 月更新','Updated December 2026');
 by('totop').textContent=tx('返回顶部 ↑','Back to top ↑');
 by('close-dialog').textContent=tx('关闭','Close');
 by('close-dialog').setAttribute('aria-label',tx('关闭','Close'));
 document.querySelector('.skip').textContent=tx('跳到研究部分','Skip to research');
 const nav=by('topnav');
 nav.setAttribute('aria-label',tx('页面导航','Sections'));
 nav.innerHTML=`<a href="#research">${tx('研究','Research')}</a><a href="#journey">${tx('经历','Journey')}</a><a href="#life">${tx('生活','Life')}</a><a href="${cvPath}" target="_blank" rel="noopener">${tx('简历','CV')}</a><a href="mailto:${EMAIL}">${tx('邮箱','Email')}</a>`;
 by('page').innerHTML=hero()+journey()+direction()+research()+pubs()+gallery()+contact();
 const d=by('chapters');
 d.addEventListener('toggle',()=>{if(!d.open && chapterData.some(c=>location.hash==='#'+c.id))history.replaceState(null,'','#journey')});
 by('page').querySelectorAll('.route a').forEach(a=>a.addEventListener('click',()=>{d.open=true;}));
}
function addGallery(){
 const viewer=document.createElement('dialog');
 viewer.className='viewer';
 viewer.setAttribute('aria-labelledby','pic-label');
 document.body.append(viewer);
 let idx=0;
 function show(n){
  idx=(n+galleryItems.length)%galleryItems.length;
  const p=galleryItems[idx];
  viewer.innerHTML=`<div class="viewer-bar"><span id="pic-label">${idx+1} / ${galleryItems.length}　${p.cap}</span><button type="button" data-dismiss>${tx('关闭','Close')} ×</button></div>
  <img src="${p.href}" alt="${esc(p.cap)}"><div class="viewer-actions"><button data-step="-1">← ${tx('上一张','Previous')}</button><button data-step="1">${tx('下一张','Next')} →</button></div>`;
  if(!viewer.open)viewer.showModal();
  document.body.classList.add('dialog-open');
  viewer.querySelector('[data-dismiss]').focus({preventScroll:true});
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-pic]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();show(Number(a.dataset.pic));
 });
 viewer.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
 viewer.addEventListener('click',e=>{
  if(e.target===viewer||e.target.hasAttribute('data-dismiss'))viewer.close();
  if(e.target.dataset.step){const step=e.target.dataset.step;show(idx+Number(step));viewer.querySelector(`[data-step="${step}"]`).focus();}
 });
 viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(idx+(e.key==='ArrowRight'?1:-1))}});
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

  document.getElementById('dialog-label').textContent = label(p.meta);
  document.getElementById('dialog-content').innerHTML = `<article class="detail">
    <div class="tags">${tags(p)}</div>
    <h2 id="project-title">${label(p.title)}</h2>
    <p class="detail-lead">${label(p.intro)}</p>
    <p class="detail-result">${label(p.result)}</p>
    ${p.sections[i].map(([t, b], n) => `<section><h3>${t}</h3><p>${b}</p>${p.figs && p.figs[n] ? figure(p.figs[n]) : ''}${extra(id,n)}${p.notes && p.notes[n] ? `<details class="note"><summary>${tx('用公式把这一步写清楚', 'The same step, in equations')}</summary>${label(technicalNotes[p.notes[n]])}</details>` : ''}</section>`).join('')}
    ${p.timeline ? `<section><h3>${tx('时间线', 'Timeline')}</h3>${timeline(p)}</section>` : ''}
    ${endFigs}
    <footer class="detail-foot">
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

function syncHash(){
  const hash=location.hash.slice(1);
  const id=hash==='temperature'?'precision':hash;
  if(getProject(id)){openProject(id);return;}
  if(dlg.open){activeProject=null;dlg.close();}
  if(chapterData.some(c=>c.id===id))document.getElementById('chapters').open=true;
  if(id)document.getElementById(id)?.scrollIntoView();
}
document.getElementById('close-dialog').onclick=()=>dlg.close();
dlg.addEventListener('close',()=>{
 document.body.classList.remove('dialog-open');
 if(activeProject && (location.hash==='#'+activeProject || location.hash==='#temperature')){
   history.replaceState(null,'',location.pathname+location.search);
 }
 activeProject=null;
});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
document.getElementById('language').onclick=()=>{
 const openIds=[...document.querySelectorAll('main details[open][id]')].map(el=>el.id);
 const anchor=[...document.querySelectorAll('main>section,.chapter')].filter(el=>el.getClientRects().length && el.getBoundingClientRect().top<135).pop();
 const y=anchor?.getBoundingClientRect().top;
 lang=tx('en','zh');
 try {localStorage.setItem('yc-language-v2',lang)}catch{}
 const u=new URL(location.href);
 if(u.searchParams.has('lang')){u.searchParams.set('lang',lang);history.replaceState(null,'',u)}
 document.body.classList.add('no-intro');
 render();
 openIds.forEach(id=>{document.getElementById(id).open=true});
 if(anchor)window.scrollBy({top:document.getElementById(anchor.id).getBoundingClientRect().top-y,behavior:'instant'});
};
window.addEventListener('hashchange',syncHash);
render();
addGallery();
syncHash();
