import { profile } from '@/site-config'

export const campusReportUrl = 'https://www.ecnu.edu.cn/info/1426/72603.htm'
export const travelingRepoUrl = 'https://github.com/LuYuan-Zjyy/Traveling-v2'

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
    name: 'AI Chat Manager',
    description: '把 DeepSeek 对话保存在本地。记得一句话就能搜回整段对话，还能把它导出成笔记。',
    links: [{ type: 'doc', href: '/projects/ai-chat-manager' }]
  },
  {
    name: 'Traveling-v2',
    description: '告诉它想去哪、玩几天、预算多少。它会按天安排行程，在地图上标出景点和路线。',
    links: [
      { type: 'doc', href: '/projects/traveling-v2' },
      { type: 'github', href: travelingRepoUrl }
    ]
  },
  {
    name: 'OpenPulse',
    description: '开源社区健康评估与可视化，结合 OpenDigger 数据呈现项目的活跃度与发展趋势。',
    links: [{ type: 'github', href: `${profile.githubUrl}/OpenPulse` }]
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
