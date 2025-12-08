import React from 'react';
import clsx from 'clsx';
import styles from './HomepageFeatures/styles.module.css';
import { Cpu, Brain, Zap, BookOpen, Users, Globe } from 'lucide-react';

type FeatureItem = {
  title: string;
  Icon: React.ComponentType<React.ComponentProps<'svg'>>;
  description: React.ReactNode;
  color: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Physical AI Fundamentals',
    Icon: Cpu,
    description: <>Master the core concepts of Physical AI, from robotics to intelligent systems that interact with the real world.</>,
    color: '#667eea',
  },
  {
    title: 'ROS2 Integration',
    Icon: Brain,
    description: <>Learn ROS2, the robot operating system that powers modern robotics and autonomous systems.</>,
    color: '#764ba2',
  },
  {
    title: 'NVIDIA Isaac Brain',
    Icon: Zap,
    description: <>Explore NVIDIA Isaac for advanced AI-powered robotics and simulation environments.</>,
    color: '#f093fb',
  },
  {
    title: 'Digital Twins',
    Icon: Globe,
    description: <>Create and manage digital twins using Gazebo and Unity for realistic simulation and testing.</>,
    color: '#4facfe',
  },
  {
    title: 'VLA Models',
    Icon: BookOpen,
    description: <>Dive into Vision-Language-Action models that combine computer vision, language processing, and robotic control.</>,
    color: '#43e97b',
  },
  {
    title: 'Community & Collaboration',
    Icon: Users,
    description: <>Join a vibrant community of AI researchers, engineers, and enthusiasts pushing the boundaries of Physical AI.</>,
    color: '#fa709a',
  },
];

function Feature({ title, Icon, description, color }: FeatureItem) {
  return (
    <div className={clsx('col col--4', styles.featureCol)}>
      <div className={styles.featureCard} style={{ '--feature-color': color } as React.CSSProperties}>
        <div className={styles.iconWrapper}>
          <Icon className={styles.featureIcon} />
        </div>
        <h3 className={styles.featureTitle}>{title}</h3>
        <p className={styles.featureDescription}>{description}</p>
        <div className={styles.featureGlow}></div>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.featuresSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Explore Physical AI</h2>
          <p className={styles.sectionSubtitle}>
            Discover the future of intelligent machines that perceive, learn, and act in the physical world
          </p>
        </div>
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}


 