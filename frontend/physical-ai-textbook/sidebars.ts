import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Textbook sidebar for Physical AI & Humanoid Robotics
  textbookSidebar: [
    'intro',
    'introduction-to-physical-ai',
    'ros2-robot-nervous-system',
    'digital-twin-gazebo-unity',
    'nvidia-isaac-brain',
    'vision-language-action-vla',
    'capstone-project',
  ],
};

export default sidebars;
