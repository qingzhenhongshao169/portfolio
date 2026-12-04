const scenarios = {
  industrial: [
    ['诊断就绪 · 待提交分诊', '提交分诊'],
    ['已生成工单草稿 · 等待人工审批', '模拟审批'],
    ['审批完成 · 已归档工单', '重新演示'],
  ],
  audit: [
    ['检查点已保存 · 等待复核', '模拟重启'],
    ['已按同一运行记录恢复复核', '确认问题'],
    ['已完成复核 · 可生成审核明细', '重新演示'],
  ],
};

for (const demo of document.querySelectorAll('[data-demo]')) {
  const stages = scenarios[demo.dataset.demo];
  const status = demo.querySelector('[data-status]');
  const action = demo.querySelector('[data-next]');
  let stage = 0;
  action.addEventListener('click', () => {
    stage = (stage + 1) % stages.length;
    status.textContent = stages[stage][0];
    action.textContent = stages[stage][1];
  });
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
}

const navLinks = [...document.querySelectorAll('.nav-links a')];
const sections = navLinks.map((link) => document.querySelector(link.hash));
const progress = document.querySelector('.reading-progress');
let framePending = false;

function syncNavigation() {
  const height = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0) + ')';
  const anchor = innerHeight * .34;
  const active = sections.findLastIndex((section) => section.getBoundingClientRect().top <= anchor);
  navLinks.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  framePending = false;
}

function scheduleNavigation() {
  if (!framePending) {
    framePending = true;
    requestAnimationFrame(syncNavigation);
  }
}

addEventListener('scroll', scheduleNavigation, { passive: true });
addEventListener('resize', scheduleNavigation);
document.addEventListener('toggle', scheduleNavigation, true);
syncNavigation();
