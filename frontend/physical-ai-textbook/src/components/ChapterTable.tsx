import React from 'react';

export default function ChapterTable() {
  const chapters = [
    { id: 1, title: 'Introduction to Physical AI', status: 'Completed' },
    { id: 2, title: 'ROS2 Robot Nervous System', status: 'In Progress' },
    { id: 3, title: 'Digital Twin Gazebo Unity', status: 'Not Started' },
    { id: 4, title: 'NVIDIA Isaac Brain', status: 'Not Started' },
    { id: 5, title: 'Vision-Language-Action VLA', status: 'Not Started' },
    { id: 6, title: 'Capstone Project', status: 'Not Started' },
  ];

  return (
    <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px' }}>
      <h2>Chapter Progress</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#f2f2f2' }}>Chapter</th>
            <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#f2f2f2' }}>Title</th>
            <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#f2f2f2' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {chapters.map((chapter) => (
            <tr key={chapter.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{chapter.id}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{chapter.title}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{chapter.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
