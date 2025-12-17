import { type Config } from '@docusaurus/types';

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'Your tagline here',
  url: 'https://your-site.com',
  baseUrl: '/',
  favicon: 'img/favicon.ico',
  organizationName: 'your-github-username',
  projectName: 'physical-ai-textbook',
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.ts'),
          routeBasePath: 'docs',
          editUrl: 'https://github.com/your-github-username/physical-ai-textbook/edit/main/',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/your-github-username/physical-ai-textbook/edit/main/blog/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'Physical AI & Humanoid Robotics',
      logo: { alt: 'Physical AI Textbook Logo', src: 'img/logo.svg' },
      items: [
        { type: 'docSidebar', sidebarId: 'textbookSidebar', position: 'left', label: 'Textbook' },
        // { to: '/blog', label: 'Blog', position: 'left' },
        // { href: 'https://github.com/your-github-username/physical-ai-textbook', label: 'GitHub', position: 'right' },
        { type: 'html', position: 'right', value: '<div id="user-display" style="display:none;align-items:center;gap:8px;color:white;font-size:14px;"><span>Welcome, </span><span id="user-name"></span></div>' },
        { 
  type: 'html', 
  position: 'right', 
  value: `
    <button 
      id="auth-button" 
      style="
        background: linear-gradient(135deg, #16a34a, #4ade80);
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 20px;
        cursor: pointer;
        font-size: 14px;
        font-weight: 600;
        transition: all 0.2s ease;
      "
      onmouseover="this.style.background='linear-gradient(135deg,#15803d,#22c55e)';"
      onmouseout="this.style.background='linear-gradient(135deg,#16a34a,#4ade80)';"
    >
      Sign In
    </button>
  ` 
},

      ],
    },
  },
};

export default config;
