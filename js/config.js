/**
 * 全局配置 — 改公司名、Logo、颜色、章节信息只改这里
 */
var CONFIG = {
  company: {
    name: '北自科技',
    shortName: '北自科技',
    slogan: '智能仓储物流系统解决方案提供商',
    logo: 'images/logo.png',
    contact: {
      phone: '400-xxx-xxxx',
      email: 'contact@beizi.com',
      address: '北京市xxx区xxx路xxx号'
    }
  },

  colors: {
    primary: '#1a73e8',
    primaryDark: '#1557b0',
    primaryLight: '#e8f0fe',
    dark: '#1e293b',
    gray: '#64748b',
    light: '#f8fafc',
    border: '#e2e8f0',
    accent: '#f59e0b',
    success: '#10b981',
    white: '#ffffff'
  },

  chapters: [
    { id: 'ch-overview',   label: '项目概览', icon: '📋', js: 'js/chapters/ch01-overview.js' },
    { id: 'ch-solution',   label: '方案展示', icon: '📐', js: 'js/chapters/ch02-solution.js' },
    { id: 'ch-software',   label: '软件系统', icon: '💻', js: 'js/chapters/ch03-software.js' },
    { id: 'ch-equipment',  label: '核心设备', icon: '⚙️',  js: 'js/chapters/ch04-equipment.js' },
    { id: 'ch-service',    label: '实施服务', icon: '🔧', js: 'js/chapters/ch05-service.js' },
    { id: 'ch-qualification', label: '公司资质', icon: '🏆', js: 'js/chapters/ch06-qualification.js' }
  ]
};
