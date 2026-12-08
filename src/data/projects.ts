import { profile } from '@/site-config'

export const featuredProjects = [
  {
    name: 'OpenPulse',
    description: '开源社区健康评估与可视化，结合 OpenDigger 数据呈现项目的活跃度与发展趋势。',
    links: [{ type: 'github', href: `${profile.githubUrl}/OpenPulse` }]
  },
  {
    name: 'Traveling-v2',
    description: '结合 DeepSeek 和高德地图的行程规划工具，可以在地图上查看景点与路线。',
    links: [{ type: 'github', href: `${profile.githubUrl}/Traveling-v2` }]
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
