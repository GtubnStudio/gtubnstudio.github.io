/**
 * Chieh-qua Lab · 主页项目卡片数据与渲染
 * 新增项目时在 PROJECTS 数组中按条目添加即可，无需改动页面结构。
 */
(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'wsew',
      title: 'Windows Sub Environment for Web',
      subTitle: 'Gtubn Studio 开源项目',
      icon: '../media/wsew.png',
      state: 'Chieh-qua Lab 开发',
      actions: [
        {
          label: '转至 Gtubn Studio 资源中心',
          url: '../sources.html',
          icon: 'folder_open',
          variant: 'outlined'
        }
      ]
    }
  ];

  const listEl = document.getElementById('labProjectList');
  if (!listEl) return;

  PROJECTS.forEach((project) => {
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

    if (project.actions && project.actions.length) {
      const actions = document.createElement('div');
      actions.className = 'feature-actions';
      project.actions.forEach((action) => {
        const variant = action.variant === 'tonal' ? 'tonal' : 'outlined';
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

    listEl.appendChild(card);
  });
})();
