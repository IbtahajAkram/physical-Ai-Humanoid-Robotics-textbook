import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import ChapterTable from '@site/src/components/ChapterTable';
import Auth from '@site/src/components/Auth';
import { TrendingUp, Users, BookOpen, Award, ChevronDown } from 'lucide-react';
import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  const [showAuth, setShowAuth] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={clsx('hero', styles.heroBanner)}>
        <div className="container">
          <div className={styles.heroContent} style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
            <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
            <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
            <div className={styles.heroButtons}>
              <Link
                className={clsx('button', styles.primaryButton)}
                to="/docs/intro">
                Explore Textbook 🚀
              </Link>
              <button
                className={clsx('button', styles.secondaryButton)}
                onClick={() => setShowAuth(true)}>
                Get Started
              </button>
            </div>
          </div>
          <div className={styles.heroAnimation}>
            <div className={styles.floatingShape} style={{ animationDelay: '0s' }}></div>
            <div className={styles.floatingShape} style={{ animationDelay: '2s' }}></div>
            <div className={styles.floatingShape} style={{ animationDelay: '4s' }}></div>
            <div className={styles.particleEffect}></div>
          </div>
        </div>
        <div className={styles.scrollIndicator}>
          <ChevronDown className={styles.bounceArrow} />
        </div>
      </header>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className="row">
            <div className="col col--3">
              <div className={styles.statCard}>
                <TrendingUp className={styles.statIcon} />
                <h3>500+</h3>
                <p>Students Learning</p>
              </div>
            </div>
            <div className="col col--3">
              <div className={styles.statCard}>
                <BookOpen className={styles.statIcon} />
                <h3>6</h3>
                <p>Comprehensive Chapters</p>
              </div>
            </div>
            <div className="col col--3">
              <div className={styles.statCard}>
                <Users className={styles.statIcon} />
                <h3>50+</h3>
                <p>Contributors</p>
              </div>
            </div>
            <div className="col col--3">
              <div className={styles.statCard}>
                <Award className={styles.statIcon} />
                <h3>AI-Powered</h3>
                <p>Interactive Learning</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className={styles.roadmapSection}>
        <div className="container">
          <h2>Learning Roadmap</h2>
          <div className={styles.roadmap}>
            <div className={styles.roadmapItem}>
              <div className={styles.roadmapNumber}>1</div>
              <h3>Physical AI Fundamentals</h3>
              <p>Master core concepts of AI in physical systems</p>
            </div>
            <div className={styles.roadmapItem}>
              <div className={styles.roadmapNumber}>2</div>
              <h3>ROS2 Integration</h3>
              <p>Learn robot operating system for autonomous systems</p>
            </div>
            <div className={styles.roadmapItem}>
              <div className={styles.roadmapNumber}>3</div>
              <h3>NVIDIA Isaac Brain</h3>
              <p>Explore advanced AI robotics simulation</p>
            </div>
            <div className={styles.roadmapItem}>
              <div className={styles.roadmapNumber}>4</div>
              <h3>Digital Twins</h3>
              <p>Create virtual representations with Gazebo & Unity</p>
            </div>
            <div className={styles.roadmapItem}>
              <div className={styles.roadmapNumber}>5</div>
              <h3>VLA Models</h3>
              <p>Dive into Vision-Language-Action architectures</p>
            </div>
            <div className={styles.roadmapItem}>
              <div className={styles.roadmapNumber}>6</div>
              <h3>Capstone Project</h3>
              <p>Build your own Physical AI system</p>
            </div>
          </div>
        </div>
      </section>

      {showAuth && (
        <Auth
          onAuthSuccess={(token) => {
            console.log('Auth success:', token);
            setShowAuth(false);
          }}
          onClose={() => setShowAuth(false)}
        />
      )}
    </>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <ChapterTable />
      </main>
    </Layout>
  );
}
