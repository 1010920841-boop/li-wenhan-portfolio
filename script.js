const progress = document.querySelector('.scroll-progress span');
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

const projectDetails = {
  jd: `<div class="section-kicker">01 / 京东 · 2025.03 — 2025.07</div>
    <h2 id="project-dialog-title">京东地勤 CRM · 拜访模块 · 陌生拜访建设</h2>
    <h3>工作概述</h3>
    <p>参与京东地勤 CRM 平台的陌生拜访功能<strong>从 0 到 1</strong>搭建，深入一线业务调研和痛点梳理，负责输出业务流程和具体产品功能设计，完成原型方案和 PRD 的撰写，协同研发测试团队实现产品功能，并参与产品推广过程，覆盖京东全业务的 BD。</p>
    <h3>项目背景</h3>
    <p>京东地勤 CRM 平台原有的产品能力未能覆盖 BD 线下陌生拜访的业务场景，原有功能设计与一线 BD 真实作业流程脱节，导致三个核心痛点：</p>
    <ul><li>陌生拜访场景无法标准化线上记录，BD 真实工作量无法量化。</li>
    <li>各业务陌生拜访作业的 BD 过程管控缺失。</li>
    <li>陌生拜访的拓店线索来源无法全链路溯源。</li></ul>
    <h3>核心工作</h3>
    <ol class="project-work-list">
    <li><strong>业务调研：</strong>京喜通、京东外卖、京东养车三大重点业务调研，梳理 BD 陌生拜访的工作流程与核心痛点，并提炼通用需求。</li>
    <li><strong>BD 陌拜能力搭建（App 端）：</strong>在京东地勤 CRM 平台 App 端，设计陌生拜访全流程，包括创建陌生拜访计划、录入拜访信息以及拜访历史记录，并打通线索模块记录线索信息，使线索来源全链路可追溯。</li>
    <li><strong>管理者陌拜看板搭建（PC 端）：</strong>在京东地勤 CRM 管理平台升级针对陌生拜访场景的管理看板，构建 BD 作业执行到管理侧监控的全流程线上闭环，支撑业务精细化运营。</li>
    <li><strong>产品推广与运营：</strong>产品上线后负责培训材料输出、BD 培训、使用答疑及数据监控，结合一线使用反馈持续定位产品使用阻塞点并推动优化；推广阶段推动产品日覆盖率由上线初期约 <strong>30% 提升至 70%–80%</strong>，提升 <strong>40–50 个百分点</strong>，并沉淀用户反馈及关联需求，支撑后续产品迭代。</li>
    </ol>
    <h3>项目成果</h3>
    <p class="result">系统全面推广使用后覆盖集团 <strong>3000 多名 BD</strong>，日均通过陌拜生成有效拓店线索 <strong>4000 条</strong>，实现陌生拜访从线下非标准作业向线上标准化流程迁移，既提升一线 BD 陌拜过程的可量化程度，解决了相应痛点，也帮助管理层实现拓客业务精细化管控。</p>`,
  aigc: `<div class="section-kicker">02 / 建筑学长 · 2026.04 — 2026.07</div>
    <h2 id="project-dialog-title">建筑 / 室内风格化模型训练</h2>
    <h3>工作概述</h3><p>负责建筑与室内赛道的风格化需求梳理、Prompt 设计及模型效果验证，基于 FLUX 训练并上线室内设计风格 LoRA 模型，沉淀可复用的训练流程。</p>
    <h3>项目背景</h3><p>面向建筑、室内与规划设计客户，建立特定风格的图像生成能力，为 C / B 端用户提供效果预览，降低决策成本与设计师工作量。</p>
    <h3>核心工作</h3><ul>
    <li><strong>需求与优先级：</strong>与业务团队沟通，梳理建筑及室内赛道的分析图、效果图风格化需求。</li>
    <li><strong>Prompt 与训练：</strong>针对建筑新中式、室内现代简约等风格设计测试 Prompt；基于 FLUX 底座独立训练 8 个室内设计风格 LoRA 模型。</li>
    <li><strong>验证与迭代：</strong>组织内部测试，收集反馈并优化模型效果。</li>
    <li><strong>流程与工具：</strong>将“需求分析 → Prompt 设计 → 模型训练 → 效果验证”形成 SOP；测试 GPT、Banana Pro 等工具在设计场景的效果，输出选型建议。</li></ul>
    <h3>项目成果</h3><p class="result">完成 Prompt 撰写与 <strong>8 个风格化模型上线</strong>，覆盖多个室内设计风格，并沉淀可复用的训练流程。</p>`,
  cmsMaterials: `<div class="section-kicker">04 / 百度 · CMS 平台</div>
    <h2 id="project-dialog-title">敏捷物料测试平台 · 从 0 到 1 搭建</h2>
    <h3>工作概述</h3><p>参与数字阅读业务平台的产品功能建设，围绕标题、推荐语、简介、封面提示词、图片及视频等物料的生产与审核，负责需求调研、业务流程梳理、平台方案设计、原型与 PRD 撰写，并协调研发、测试、运营资源推动落地。</p>
    <h3>项目背景</h3><p>小说业务开展内容运营时，需要根据书籍内容生产多种物料。原流程依赖运营人员手动选择书籍、编写或调整 Prompt、调用模型、整理生成结果，再将可用物料录入 CMS；物料测试、生产、审核及上线分散在多个平台，运营无法独立完成全流程，需依赖研发、测试提示词及大模型，导致流程繁琐、效率较低，影响物料上线率与质量。</p>
    <h3>核心工作</h3><ol class="project-work-list">
    <li><strong>需求调研：</strong>梳理原 feed 及百家号物料的测试、生成链路和运营侧业务流程，定位多平台分散、角色协作复杂等问题。</li>
    <li><strong>业务流程梳理：</strong>梳理端到端工作流程，形成工作流优化方案，明确平台测试、审核及物料生产逻辑。</li>
    <li><strong>平台搭建：</strong>基于存量 <strong>661 条 Prompt</strong> 归纳九类分类体系，设计 Prompt 管理、物料测试、质量审核、任务列表四个子页面；支持 Prompt 分类管理、按 Prompt 与物料类型批量新建测试任务、模型生成质量审核，以及任务开始、暂停、取消等状态管理。</li>
    <li><strong>模型选型与交付：</strong>调研市面上的大模型，在效果与成本之间进行权衡，为平台引入测试及生产模型；使用 Codex 制作高质量可交互原型并撰写 PRD，持续收集运营与研发反馈进行迭代优化，为后续 CMS 物料生产融合平台提前规划。</li></ol>
    <h3>项目成果</h3><p class="result">平台上线后，单批物料生产耗时降低 <strong>90%</strong>，单条审核耗时降低；同时减少人员参与数量与人工操作环节，显著提升运营效率和优质物料产出量。</p>`,
  cmsInterstitial: `<div class="section-kicker">05 / 百度 · CMS 平台</div>
    <h2 id="project-dialog-title">插屏广告管理 V3</h2>
    <h3>工作概述</h3><p>负责 CMS 插屏广告管理 V3 的需求分析、策略配置方案和原型设计，推动广告路由与频控从端侧收口到服务端，由 CMS 统一配置并全渠道生效。</p>
    <h3>项目背景</h3><p>旧机制下广告类型与渠道混排，插屏广告频控分散在 Android、iOS、鸿蒙各端，运营缺少自助配置入口，只能提需研发修改端上逻辑，调整成本高、时效差；用户也可能因连续刷到插屏而影响体验。品牌与非标广告优先级高于信息流，但非标强插使用普插广告位和频控，容易造成大促期间强插展现量级扩大及用户重复触达。</p>
    <h3>核心工作</h3><ol class="project-work-list">
    <li><strong>需求调研：</strong>分析现有广告展示逻辑和强插场景，明确 CMS 需要支持广告类型及渠道优先级配置，并将分配与频控统一收口服务端。</li>
    <li><strong>原型设计：</strong>新增广告策略配置入口与页面，支持各类型广告基础频控、类型下渠道优先级与渠道频控；整合各预算主广告分配机制，将优先级从预算主与广告位融合调整为先按广告位、再按预算主区分。</li>
    <li><strong>配置与治理：</strong>支持增删改、复制、草稿、权限控制与操作留痕，并支持按 SID、端、版本号、生效时间控制策略范围。</li>
    <li><strong>迭代优化：</strong>新增广告比例配置以优化广告消耗速度，新增单设备当日最大次数，减少单个用户被反复打扰的情况。</li></ol>
    <h3>项目成果</h3><p class="result">经过 <strong>5%</strong> 流量实验和 <strong>20%</strong> 放量验证，用户侧与商业侧核心指标均持平（charge <strong>0.00%</strong>）。全量上线后，运营可在 CMS 自助配置大促广告策略，无需研发修改端上逻辑并可全渠道生效，使插屏广告由端侧分散控制升级为服务端统一调度。</p>`,
  carpet: `<div class="section-kicker">03 / AI 先锋未来人才大赛 · 懂车帝命题赛道</div>
    <h2 id="project-dialog-title">Carpet 车宠 · 养成系 Agent</h2>
    <h3>工作概述</h3><p>Carpet 车宠是一款面向 C 端用户、基于原 AI 小懂升级的养成系 Agent。</p>
    <h3>项目背景</h3><p>项目参与 AI 先锋未来人才大赛，所属赛道为懂车帝命题赛道。</p>
    <h3>核心工作</h3><p>围绕原 AI 小懂探索养成系车宠 Agent 的升级方向；具体职责与实现过程整理中。</p>
    <h3>项目成果</h3><p class="result">入围 AI 先锋未来人才大赛<strong>全国 40 强</strong>。</p>
    <p class="source-note">项目介绍与演示资料整理中。</p>`
};
const projectDialog = document.querySelector('#project-dialog');
const projectBody = document.querySelector('#project-dialog-body');
document.querySelector('#project-track').addEventListener('click', event => {
  const button = event.target.closest('[data-project]');
  if (!button || !projectDetails[button.dataset.project]) return;
  projectBody.innerHTML = projectDetails[button.dataset.project];
  projectDialog.showModal();
  projectDialog.scrollTop = 0;
});

// Internship details reuse the verified project descriptions where applicable.
const experienceDetails = {
  baidu: `<div class="section-kicker">百度 · 2026.08 — 2027.02</div>
    <h2 id="experience-dialog-title">产品经理 · 数字阅读业务平台</h2>
    <p class="source-note">进行中 · 预计结束</p>
    <h3>工作概述</h3><p>参与数字阅读业务平台的产品功能建设，与需求方深入沟通、挖掘业务需求，为运营效率负责；沉淀平台业务流程，分析从内容生产入库到分发再到收益结算的全链路并进行针对性优化。协调研发、测试、运营资源，把控项目开发进程，推动产品落地实施，并负责线上平台内容梳理及维护。</p>
    <h3>项目经历</h3>
    <h4>CMS 平台 · 敏捷物料测试平台 · 从 0 到 1 搭建</h4>
    <p>围绕数字阅读内容运营中的标题、推荐语、简介、封面提示词、图片和视频等物料，负责从需求调研、流程梳理到平台搭建、原型与 PRD 交付及迭代优化。</p>
    <h4>CMS 平台 · 插屏广告管理 V3</h4>
    <p>围绕广告类型与渠道混排、端侧频控分散和运营配置成本高等问题，推动插屏广告路由与频控从端侧收口至服务端，由 CMS 统一配置并全渠道生效。</p>`,
  aigc: projectDetails.aigc.replace('project-dialog-title', 'experience-dialog-title'),
  jd: projectDetails.jd.replace('project-dialog-title', 'experience-dialog-title')
};
const experienceDialog = document.querySelector('#experience-dialog');
const experienceBody = document.querySelector('#experience-dialog-body');
let experienceOpener;
function openExperience(card) {
  const content = experienceDetails[card.dataset.experience];
  if (!content || experienceDialog.open) return;
  experienceOpener = card;
  experienceBody.innerHTML = content;
  experienceDialog.showModal();
  experienceDialog.scrollTop = 0;
}
document.querySelectorAll('[data-experience]').forEach(card => {
  card.addEventListener('click', () => openExperience(card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openExperience(card);
    }
  });
});
experienceDialog.addEventListener('close', () => experienceOpener?.focus({ preventScroll: true }));

// Add real work in works.js; empty entries keep the labelled category placeholders.
const gallery = document.querySelector('#gallery');
const galleryDialog = document.querySelector('#gallery-dialog');
const galleryImage = galleryDialog.querySelector('img');
const galleryCaption = galleryDialog.querySelector('p');
(window.portfolioWorks || []).forEach((work, index) => {
  if (!work.src || !work.title) return;
  const button = document.createElement('button');
  button.className = 'gallery-item';
  button.type = 'button';
  button.setAttribute('aria-label', `查看作品：${work.title}`);
  const img = document.createElement('img');
  img.src = work.src;
  img.alt = work.alt || work.title;
  img.loading = 'lazy';
  const meta = document.createElement('span');
  meta.className = 'gallery-meta';
  meta.textContent = work.title;
  button.append(img, meta);
  const placeholder = gallery.querySelector('.work-placeholder');
  if (placeholder) placeholder.replaceWith(button); else gallery.append(button);
  button.addEventListener('click', () => {
    galleryImage.src = work.full || work.src;
    galleryImage.alt = work.alt || work.title;
    galleryCaption.textContent = [work.title, work.category, work.caption].filter(Boolean).join(' / ');
    galleryDialog.showModal();
  });
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
});
