/**
 * 资源中心 · 站点内容数据
 * 新增条目时在此对象中按 key 添加记录即可，无需改动页面与渲染逻辑。
 */

/**
 * 开源项目卡片数据
 *  title       项目名称
 *  subTitle     副标题
 *  icon        图标路径（相对站点根目录）
 *  state       右上角状态标签（如“已开源”）；留空不显示
 *  tags        标签数组
 *  description 项目介绍段落
 *  note        卡片底部注释；留空不显示
 *  actions     操作按钮数组：
 *              { label, url, icon, variant }
 *              variant: 'tonal' | 'outlined'；url 留空则为禁用按钮
 */
window.GS_PROJECTS_DATA = [
  {
    id: 'wsew',
    title: 'Windows Sub Environment for Web',
    subTitle: 'Gtubn Studio 开源项目 · 以英文版发布',
    icon: 'media/wsew.png',
    state: '已开源',
    tags: ['网页桌面环境', 'Apache License 2.0', 'English Release'],
    description: [
      'WSEW 是一个基于 Electron 的 Windows 子环境，现已由 Gtubn Studio 开源。仓库、文档与后续版本更新都从这里进入。'
    ],
    note: '注：WSEW 本体开源，但系统中被引用的部分网页与资源文件并不在开源范围内。',
    actions: [
      {
        label: 'GitHub 仓库',
        url: './turnsite.html?target=https://github.com/GtubnStudio/Windows-Sub-Environment-for-Web',
        icon: 'code',
        variant: 'tonal'
      },
      {
        label: '文档',
        url: './wsew/docs.html',
        icon: 'description',
        variant: 'outlined'
      }
    ]
  }
];

/**
 * 下载应用信息数据
 *  title       应用名称（卡片标题 / 弹窗标题）
 *  subTitle    弹窗副标题 / 版本信息
 *  cardSub     下载卡片上的副标题描述
 *  icon        图标路径（相对站点根目录）
 *  downloadUrl 下载文件路径；留空表示暂不可下载
 *  type        软件类型
 *  system      适用系统
 *  source      来源分类
 *  description 软件介绍段落（数组，每项一段）
 */
window.GS_APPS_DATA = {
  cawtgws: {
    title: '创建 Windows To Go 工作区',
    subTitle: 'Windows 系统原生便携式部署工具（10.0.18362.1）',
    cardSub: '创建 Windows To Go 工作区 (Windows 10 1909 原生提取) 安装程序',
    icon: 'media/CaWTGwS.png',
    downloadUrl: './turnsite.html?target=https://github.com/GtubnStudio/Create-a-Windows-To-Go-workspace/releases/download/CaWTGwS/CaWTGwS.zip',
    type: '系统安装与工具',
    system: 'Windows 10 1909 以上 64位',
    source: 'Windows 10 1909 原生提取',
    description: [
      '本程序从 Windows 10 Version 1909 官方镜像中原生提取，为最后一个原生内置 Windows To Go 制作工具的官方功能封装。',
      '它可以帮助你将完整的 Windows 操作系统快速部署并安装至移动硬盘或 U 盘等便携式设备中，打造专属于你的随身 Windows To Go 工作区设备。'
    ]
  }
};
