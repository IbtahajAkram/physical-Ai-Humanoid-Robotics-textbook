import React from 'react';
import { CheckCircle, Clock, Circle, BookOpen, ChevronRight } from 'lucide-react';
import styles from './ChapterTable.module.css';

interface Chapter {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'not-started';
  duration: string;
  topics: string[];
}

export default function ChapterTable() {
  const chapters: Chapter[] = [
    {
      id: 1,
      title: 'Introduction to Physical AI',
      description: 'Master the fundamentals of Physical AI and intelligent systems',
      status: 'completed',
      duration: '2–3 hours',
      topics: ['AI Fundamentals', 'Physical Systems', 'Smart Robotics'],
    },
    {
      id: 2,
      title: 'ROS2 Robot Nervous System',
      description: 'Learn ROS2 for autonomous robot systems and control',
      status: 'in-progress',
      duration: '4–5 hours',
      topics: ['ROS2 Basics', 'Node Communication', 'Sensor Integration'],
    },
    {
      id: 3,
      title: 'Digital Twin (Gazebo & Unity)',
      description: 'Create virtual environments and realistic simulations',
      status: 'not-started',
      duration: '5–6 hours',
      topics: ['Gazebo Simulation', 'Unity Integration', 'Digital Twins'],
    },
    {
      id: 4,
      title: 'NVIDIA Isaac Brain',
      description: 'Advanced AI robotics with NVIDIA Isaac platform',
      status: 'not-started',
      duration: '6–7 hours',
      topics: ['Isaac Sim', 'AI Models', 'Robot Learning'],
    },
    {
      id: 5,
      title: 'Vision-Language-Action (VLA)',
      description: 'Multimodal AI for robotic perception and action',
      status: 'not-started',
      duration: '7–8 hours',
      topics: ['Vision Models', 'Language Processing', 'Action Planning'],
    },
    {
      id: 6,
      title: 'Capstone Project',
      description: 'Build your complete Physical AI system',
      status: 'not-started',
      duration: '10–12 hours',
      topics: ['System Integration', 'Project Planning', 'Final Implementation'],
    },
  ];

  const getStatusIcon = (status: Chapter['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className={styles.statusIcon} style={{ color: '#2e8555' }} />;
      case 'in-progress':
        return <Clock className={styles.statusIcon} style={{ color: '#ca8a04' }} />;
      default:
        return <Circle className={styles.statusIcon} style={{ color: '#9ca3af' }} />;
    }
  };

  const getStatusText = (status: Chapter['status']) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      default:
        return 'Not Started';
    }
  };

  const getProgressPercentage = () => {
    const completed = chapters.filter((c) => c.status === 'completed').length;
    return Math.round((completed / chapters.length) * 100);
  };

  return (
    <section className={styles.chapterSection}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Your Learning Journey</h2>
          <div className={styles.progress}>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `${getProgressPercentage()}%` }} />
            </div>
            <span className={styles.progressText}>
              {getProgressPercentage()}% Complete • {chapters.filter((c) => c.status === 'completed').length} of {chapters.length} chapters
            </span>
          </div>
        </div>

        <div className={styles.grid}>
          {chapters.map((chapter) => (
            <div key={chapter.id} className={styles.card}>
              <div className={styles.headerRow}>
                <div className={styles.number}>{chapter.id}</div>
                <div className={styles.info}>
                  <h3 className={styles.cardTitle}>{chapter.title}</h3>
                  <p className={styles.cardDescription}>{chapter.description}</p>
                </div>
                <div className={styles.status}>
                  {getStatusIcon(chapter.status)}
                  <span>{getStatusText(chapter.status)}</span>
                </div>
              </div>

              <div className={styles.details}>
                <div className={styles.duration}>
                  <Clock className={styles.detailIcon} />
                  <span>{chapter.duration}</span>
                </div>
                <div className={styles.topics}>
                  <BookOpen className={styles.detailIcon} />
                  <div className={styles.topicList}>
                    {chapter.topics.map((topic, i) => (
                      <span key={i} className={styles.topic}>{topic}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.actions}>
                <button className={styles.button}>
                  {chapter.status === 'completed'
                    ? 'Review'
                    : chapter.status === 'in-progress'
                    ? 'Continue'
                    : 'Start Learning'}
                  <ChevronRight className={styles.buttonIcon} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
