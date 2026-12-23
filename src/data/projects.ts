import { profile } from '@/site-config'

import { albumTitle, foodPhotos } from './food'

export const campusReportUrl = 'https://www.ecnu.edu.cn/info/1426/72603.htm'
export const travelingRepoUrl = 'https://github.com/LuYuan-Zjyy/Traveling-v2'

export const projectVideos = {
  huashiquan: {
    name: '花狮圈 FindYourTeam',
    caption: '花狮圈 · Remotion 制作',
    duration: 473,
    chapters: [
      { start: 0, label: '项目缘起' },
      { start: 65, label: '操作演示' },
      { start: 263, label: '校园实践' },
      { start: 342, label: '后续计划' }
    ]
  },
  travel: {
    name: 'Traveling-v2',
    caption: 'Traveling-v2 · 上海两日游',
    duration: 89,
    chapters: [
      { start: 0, label: '小满助手' },
      { start: 20, label: '地图路线' },
      { start: 32, label: '增减景点' },
      { start: 51, label: '名人导游' },
      { start: 69, label: '搭子匹配' },
      { start: 84, label: '生成游记' }
    ]
  }
}

export const featuredProjects = [
  {
    name: '花狮圈 · FindYourTeam',
    description:
      '在校园里找队友、找室友、加入社团。我们把招募、申请和小组交流放进了同一个微信小程序。',
    links: [
      { type: 'doc', href: '/projects/findyourteam', label: '介绍与演示' },
      { type: 'site', href: campusReportUrl, label: '华东师大报道' }
    ]
  },
  {
    id: 'travel',
    name: 'Traveling-v2',
    description: '告诉小满想去哪、玩几天，再把地图上的景点拖进行程，排出每天的游览路线。',
    links: [
      { type: 'doc', href: '/projects/traveling-v2', label: '介绍与演示' },
      { type: 'github', href: travelingRepoUrl }
    ]
  },
  {
    name: 'AI Chat Manager',
    description: '把 DeepSeek 对话保存在本地。记得一句话就能搜回整段对话，还能把它导出成笔记。',
    links: [{ type: 'doc', href: '/projects/ai-chat-manager' }]
  },
  {
    name: 'OpenPulse',
    description: '开源社区健康评估与可视化，结合 OpenDigger 数据呈现项目的活跃度与发展趋势。',
    links: [{ type: 'github', href: `${profile.githubUrl}/OpenPulse` }]
  },
  {
    name: albumTitle,
    description: '我拍的三餐和小吃。同一道菜，有时会换个角度再拍一张。',
    album: foodPhotos,
    links: [{ type: 'album', href: '/projects/food', label: '查看相册' }]
  }
]

export const coursework = [
  {
    name: '当代人工智能',
    description: '2026 年秋季课程资料。',
    links: [{ type: 'github', href: `${profile.githubUrl}/ContemporaryAI-26-fall` }]
  },
  {
    name: '软件系统优化',
    description: '2026 年秋季课程大作业。',
    links: [{ type: 'github', href: `${profile.githubUrl}/Software-System-Optimization_26_fall` }]
  },
  {
    name: '当代数据管理系统',
    description: '2026 年秋季课程作业。',
    links: [
      { type: 'github', href: `${profile.githubUrl}/Contemporary-Data-Management-Systems_26_fall` }
    ]
  }
]
