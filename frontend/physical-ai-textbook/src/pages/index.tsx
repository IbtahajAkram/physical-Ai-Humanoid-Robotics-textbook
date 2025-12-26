import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import ChapterTable from '@site/src/components/ChapterTable';
import Auth from '@site/src/components/Auth';
import { TrendingUp, Users, BookOpen, Award, ChevronDown } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import styles from './index.module.css';
// ...
function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  const [showAuth, setShowAuth] = useState(false);

  // Slides for hero carousel
  const slides = [
    {
      title: 'Learn Physical AI & Humanoid Robotics',
      tagline:
        'Explore the future of intelligent machines with hands-on simulation and AI integration.',
      bg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #312e81 100%)',
    },
    {
      title: 'Build Robots That Think',
      tagline:
        'Master ROS2, NVIDIA Isaac Sim, and Digital Twin technologies to create autonomous systems.',
      bg: 'linear-gradient(135deg, #1e293b 0%, #065f46 50%, #166534 100%)',
    },
    {
      title: 'AI-Powered Learning Experience',
      tagline:
        'An interactive textbook that adapts to your skill level and guides you step by step.',
      bg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #312e81 100%)',
    },
  ];

  return (
    <>
      {/* Hero Section with Slider */}
      <header className={clsx('', styles.heroBanner)}>
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          loop
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className={styles.heroSwiper}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className={styles.slide} style={{ background: slide.bg }}>
                <div className="container">
                  <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>{slide.title}</h1>
                    <p className={styles.heroSubtitle}>{slide.tagline}</p>
                    <div className={styles.heroButtons}>
                      <Link
                        className={clsx('button', styles.primaryButton)}
                        to="/docs/intro"
                      >
                        Explore Textbook
                      </Link>
                      <button
                        className={clsx('button', styles.secondaryButton)}
                        onClick={() => setShowAuth(true)}
                      >
                        Get Started
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.scrollIndicator}>
          <ChevronDown className={styles.scrollIcon} />
        </div>

        {showAuth && (
          <Auth
            onAuthSuccess={() => setShowAuth(false)}
            onClose={() => setShowAuth(false)}
          />
        )}
      </header>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <TrendingUp className={styles.statIcon} />
              <h3>500+</h3>
              <p>Students Learning</p>
            </div>
            <div className={styles.statCard}>
              <BookOpen className={styles.statIcon} />
              <h3>6</h3>
              <p>Comprehensive Chapters</p>
            </div>
            <div className={styles.statCard}>
              <Users className={styles.statIcon} />
              <h3>50+</h3>
              <p>Contributors</p>
            </div>
            <div className={styles.statCard}>
              <Award className={styles.statIcon} />
              <h3>AI-Powered</h3>
              <p>Interactive Learning</p>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className={styles.roadmapSection}>
        <div className="container">
          <h2 className={styles.roadmapTitle}>Learning Roadmap</h2>
          <div className={styles.roadmapGrid}>
            {[
              'Physical AI Fundamentals',
              'ROS2 Integration',
              'NVIDIA Isaac Brain',
              'Digital Twins',
              'VLA Models',
              'Capstone Project',
            ].map((title, idx) => (
              <div key={idx} className={styles.roadmapCard}>
                <div className={styles.roadmapNumber}>{idx + 1}</div>
                <h3>{title}</h3>
                <p>
                  {idx === 0 && 'Master core concepts of AI in physical systems'}
                  {idx === 1 && 'Learn robot operating systems for autonomous control'}
                  {idx === 2 && 'Explore advanced AI robotics simulation with NVIDIA tools'}
                  {idx === 3 && 'Create virtual representations using Gazebo & Unity'}
                  {idx === 4 && 'Understand Vision-Language-Action architectures'}
                  {idx === 5 && 'Build your own complete Physical AI system'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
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
