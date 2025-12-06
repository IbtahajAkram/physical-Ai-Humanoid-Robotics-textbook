---
sidebar_position: 3
---

# Chapter 2: ROS2 Robot Nervous System

## Introduction to ROS2

ROS2 (Robot Operating System 2) is the de facto standard middleware for robotics development. It provides a framework for building complex robot software systems, enabling communication between different components and managing hardware abstraction.

## Core Concepts

### Nodes
Nodes are the basic computational units in ROS2. Each node performs a specific task and communicates with other nodes through topics, services, and actions.

```python
import rclpy
from rclpy.node import Node

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World'
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
```

### Topics
Topics enable asynchronous communication between nodes using a publish-subscribe pattern.

### Services
Services provide synchronous request-response communication for operations that require immediate feedback.

### Actions
Actions handle long-running tasks with feedback and the ability to cancel operations.

## ROS2 Architecture

### DDS (Data Distribution Service)
ROS2 uses DDS as its communication middleware, providing:
- Real-time performance
- Quality of Service (QoS) settings
- Discovery and configuration
- Security features

### Launch Files
Launch files allow you to start multiple nodes and configure their parameters simultaneously.

```python
from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(
            package='demo_nodes_cpp',
            executable='talker',
            name='talker'
        ),
        Node(
            package='demo_nodes_cpp',
            executable='listener',
            name='listener'
        ),
    ])
```

## Key ROS2 Tools

### RViz
3D visualization tool for sensor data, robot models, and debugging.

### Gazebo
Physics simulation environment for testing robot algorithms.

### TF2 (Transform Library)
Manages coordinate frame transformations between different parts of the robot.

## ROS2 in Physical AI

ROS2 serves as the nervous system for Physical AI systems by:
- Providing standardized interfaces
- Enabling modular development
- Supporting real-time operations
- Facilitating multi-robot coordination

In the next chapter, we'll explore simulation environments that complement ROS2 development.
