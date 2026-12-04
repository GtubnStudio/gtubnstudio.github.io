/**
 * 资源中心 · 开源项目卡片 / 下载卡片 / 应用详情弹窗逻辑
 * 依赖：apps-data.js（window.GS_PROJECTS_DATA、window.GS_APPS_DATA）
 * 页面需包含：#projectList、#appList、#appDetailDialog、#dlgIcon、#dlgTitle、
 * #dlgSubTitle、#dlgDownloadBtn、#dlgType、#dlgSystem、#dlgSource、
 * #dlgDescContainer、#doneDialogBtn
 */
(() => {
  'use strict';

  const APPS_DATA = window.GS_APPS_DATA || {};
  const PROJECTS_DATA = window.GS_PROJECTS_DATA || [];

  /**
   * 根据数据渲染开源项目卡片列表
   */
  const renderProjectList = () => {
    const listEl = document.getElementById('projectList');
    if (!listEl) return;

    PROJECTS_DATA.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'feature-card ripple-surface ripple-passive';
      card.id = project.id;

      const head = document.createElement('div');
      head.className = 'feature-head';

      const iconBox = document.createElement('div');
      iconBox.className = 'feature-icon';
      iconBox.setAttribute('aria-hidden', 'true');
      const icon = document.createElement('img');
      icon.src = project.icon;
      icon.alt = project.title;
      icon.className = 'feature-icon-img';
      icon.draggable = false;
      iconBox.appendChild(icon);

      const body = document.createElement('div');
      body.className = 'feature-body';
      const title = document.createElement('h2');
      title.className = 'feature-title';
      title.textContent = project.title;
      const sub = document.createElement('p');
      sub.className = 'feature-sub';
      sub.textContent = project.subTitle;
      body.appendChild(title);
      body.appendChild(sub);

      head.appendChild(iconBox);
      head.appendChild(body);

      if (project.state) {
        const state = document.createElement('span');
        state.className = 'chip feature-state ripple-surface';
        state.textContent = project.state;
        head.appendChild(state);
      }

      card.appendChild(head);

      if (project.tags && project.tags.length) {
        const tags = document.createElement('div');
        tags.className = 'feature-tags';
        project.tags.forEach((tag) => {
          const chip = document.createElement('span');
          chip.className = 'chip ripple-surface';
          chip.textContent = tag;
          tags.appendChild(chip);
        });
        card.appendChild(tags);
      }

      (project.description || []).forEach((text) => {
        const desc = document.createElement('p');
        desc.className = 'feature-desc';
        desc.textContent = text;
        card.appendChild(desc);
      });

      if (project.actions && project.actions.length) {
        const actions = document.createElement('div');
        actions.className = 'feature-actions';
        project.actions.forEach((action) => {
          const variant = action.variant === 'outlined' ? 'outlined' : 'tonal';
          const btn = document.createElement('a');
          btn.className = `btn btn--${variant} btn--compact ripple-surface`;

          if (action.url) {
            btn.href = action.url;
            const isExternal = /^https?:\/\//i.test(action.url);
            if (isExternal) {
              btn.target = '_blank';
              btn.rel = 'noopener noreferrer';
            }
          } else {
            btn.classList.add('is-disabled');
            btn.setAttribute('aria-disabled', 'true');
          }

          const btnIcon = document.createElement('span');
          btnIcon.className = 'material-symbols-outlined';
          btnIcon.style.fontSize = '18px';
          btnIcon.textContent = action.icon;
          const btnText = document.createElement('span');
          btnText.textContent = action.label;

          btn.appendChild(btnIcon);
          btn.appendChild(btnText);
          actions.appendChild(btn);
        });
        card.appendChild(actions);
      }

      if (project.note) {
        const note = document.createElement('p');
        note.className = 'feature-note';
        note.textContent = project.note;
        card.appendChild(note);
      }

      listEl.appendChild(card);
    });
  };

  renderProjectList();

  /**
   * 根据数据渲染下载卡片列表
   */
  const renderAppList = () => {
    const listEl = document.getElementById('appList');
    if (!listEl) return;

    Object.keys(APPS_DATA).forEach((key) => {
      const app = APPS_DATA[key];

      const card = document.createElement('div');
      card.className = 'app-item-card ripple-surface ripple-passive';

      const left = document.createElement('div');
      left.className = 'app-item-left';

      const icon = document.createElement('img');
      icon.src = app.icon;
      icon.alt = app.title;
      icon.className = 'app-item-icon';
      icon.draggable = false;

      const info = document.createElement('div');
      info.className = 'app-item-info';

      const h3 = document.createElement('h3');
      h3.textContent = app.title;

      const p = document.createElement('p');
      p.textContent = app.cardSub || app.subTitle || '';

      info.appendChild(h3);
      info.appendChild(p);
      left.appendChild(icon);
      left.appendChild(info);

      const btn = document.createElement('button');
      btn.className = 'btn btn--tonal btn--compact ripple-surface';
      btn.addEventListener('click', () => window.openAppDetail(key));

      const btnIcon = document.createElement('span');
      btnIcon.className = 'material-symbols-outlined';
      btnIcon.style.fontSize = '18px';
      btnIcon.textContent = 'info';

      const btnText = document.createElement('span');
      btnText.textContent = '详情';

      btn.appendChild(btnIcon);
      btn.appendChild(btnText);

      card.appendChild(left);
      card.appendChild(btn);
      listEl.appendChild(card);
    });
  };

  renderAppList();

  const dialog = document.getElementById('appDetailDialog');
  if (!dialog) return;

  const fillDescription = (container, paragraphs) => {
    container.innerHTML = '';
    (paragraphs || []).forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      container.appendChild(p);
    });
  };

  window.openAppDetail = function (appKey) {
    const app = APPS_DATA[appKey];
    if (!app) return;

    document.getElementById('dlgIcon').src = app.icon;
    document.getElementById('dlgIcon').alt = app.title;
    document.getElementById('dlgTitle').textContent = app.title;
    document.getElementById('dlgSubTitle').textContent = app.subTitle;

    const downloadBtn = document.getElementById('dlgDownloadBtn');
    downloadBtn.href = app.downloadUrl || '#';
    downloadBtn.style.display = app.downloadUrl ? '' : 'none';

    document.getElementById('dlgType').textContent = app.type || '-';
    document.getElementById('dlgSystem').textContent = app.system || '-';
    document.getElementById('dlgSource').textContent = app.source || '-';

    fillDescription(document.getElementById('dlgDescContainer'), app.description);
    dialog.showModal();
  };

  document.getElementById('doneDialogBtn').addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('click', (e) => {
    const rect = dialog.getBoundingClientRect();
    const inside =
      e.clientY >= rect.top && e.clientY <= rect.bottom &&
      e.clientX >= rect.left && e.clientX <= rect.right;
    if (!inside) dialog.close();
  });

  dialog.addEventListener('transitionend', () => {
    document.getElementById('dlgDownloadBtn').focus({ preventScroll: true });
  }, { once: true });
})();
