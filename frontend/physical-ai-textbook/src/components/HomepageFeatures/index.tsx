import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';
import MountainSvg from '@site/static/img/undraw_docusaurus_mountain.svg';
import TreeSvg from '@site/static/img/undraw_docusaurus_tree.svg';
import ReactSvg from '@site/static/img/undraw_docusaurus_react.svg';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: React.ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Interactive Chatbot',
    Svg: MountainSvg,
    description: (
      <>
        Ask questions about any section using our RAG-powered chatbot that helps
        you understand robotics and AI concepts interactively.
      </>
    ),
  },
  {
    title: 'Personalized Learning',
    Svg: TreeSvg,
    description: (
      <>
        Content adapts dynamically to your background in robotics or AI for a
        better learning experience.
      </>
    ),
  },
  {
    title: 'Modern UI',
    Svg: ReactSvg,
    description: (
      <>
        Built with Docusaurus and React — fully responsive, accessible, and
        optimized for reading on all devices.
      </>
    ),
  },
];

function Feature({ title, Svg, description }: FeatureItem) {
  return (
    <div className={clsx('col col--4', styles.featureCol)}>
      <div className={styles.featureCard}>
        <div className="text--center">
          <Svg className={styles.featureSvg} role="img" />
        </div>
        <h3 className={styles.featureTitle}>{title}</h3>
        <p className={styles.featureDescription}>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.featuresSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Welcome to Physical AI Textbook</h2>
          <p className={styles.sectionSubtitle}>
            Explore intelligent systems, robotics, and physical AI through
            well-structured chapters and interactive features.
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
