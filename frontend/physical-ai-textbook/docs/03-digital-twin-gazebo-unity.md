---
sidebar_position: 4
---

# Chapter 3: Digital Twin (Gazebo & Unity)

## Introduction to Digital Twins

Digital twins are virtual representations of physical systems that mirror their real-world counterparts in real-time. They enable safe testing, optimization, and validation of robot behaviors before deployment in physical environments, particularly in the field of robotics.

## What is a Digital Twin?

A digital twin consists of three main components:

### Physical Entity
The real-world robot or system being modeled.

### Virtual Model
A computational representation that simulates the physical entity's behavior.

### Data Connection
Real-time data flow between the physical and virtual entities for synchronization.

## Gazebo: The Classic Robotics Simulator

Gazebo is the most widely used open-source robotics simulator, integrated with ROS2 for realistic physics simulation.

### Core Features

- **Realistic Physics**: Bullet, ODE, and DART physics engines
- **Sensor Simulation**: Cameras, LIDAR, IMU, GPS, and more
- **Plugin Architecture**: Custom sensors and actuators
- **World Building**: Complex environments with terrain, lighting, and objects

### Setting Up Gazebo with ROS2

```bash
# Install Gazebo
sudo apt-get install gazebo11
sudo apt-get install ros-humble-gazebo-*

# Create a ROS2 workspace
mkdir -p ~/gazebo_ws/src
cd ~/gazebo_ws/src

# Clone turtlebot3 simulation package
git clone https://github.com/ROBOTIS-GIT/turtlebot3_simulations.git

# Build and source
cd ~/gazebo_ws
colcon build
source install/setup.bash
```

### Creating a Basic Robot Model

```xml
<!-- basic_robot.urdf -->
<?xml version="1.0"?>
<robot name="basic_robot">

  <!-- Base Link -->
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.5 0.3 0.2"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.3 0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5.0"/>
      <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Wheel Joints -->
  <joint name="left_wheel_joint" type="continuous">
    <parent link="base_link"/>
    <child link="left_wheel"/>
    <origin xyz="0.2 -0.15 0" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
  </joint>

</robot>
```

### Launching a Simulation

```python
# launch_sim.py
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node

def generate_launch_description():
    # Include Gazebo launch file
    gazebo = IncludeLaunchDescription(
        PythonLaunchDescriptionSource([
            os.path.join(get_package_share_directory('gazebo_ros'), 'launch', 'gazebo.launch.py')
        ])
    )

    # Spawn robot
    spawn_entity = Node(
        package='gazebo_ros',
        executable='spawn_entity.py',
        arguments=['-topic', 'robot_description', '-entity', 'my_robot'],
        output='screen'
    )

    return LaunchDescription([
        gazebo,
        spawn_entity
    ])
```

## Unity: Game Engine for Robotics

Unity provides a user-friendly environment for robotics simulation with advanced graphics and physics.

### Advantages for Robotics

- **Visual Programming**: Node-based programming with Unity Visual Scripting
- **Advanced Graphics**: Photorealistic rendering and lighting
- **Cross-Platform**: Deploy simulations on multiple platforms
- **Asset Store**: Rich ecosystem of pre-built assets

### Unity Robotics Hub

The Unity Robotics Hub provides tools for robotics simulation:

```csharp
using UnityEngine;
using Unity.Robotics.ROSTCPConnector;
using RosMessageTypes.Std;

public class ROSPublisher : MonoBehaviour
{
    ROSConnection ros;

    void Start()
    {
        ros = ROSConnection.GetOrCreateInstance();
        ros.RegisterPublisher<StringMsg>("/unity_topic");
    }

    void Update()
    {
        StringMsg msg = new StringMsg("Hello from Unity!");
        ros.Publish("/unity_topic", msg);
    }
}
```

### Setting Up Unity for Robotics

1. **Install Unity Hub**: Download from unity.com
2. **Create New Project**: 3D Core template
3. **Install Robotics Packages**:
   - Unity Robotics Hub
   - URDF Importer
   - ROS TCP Connector

### Importing Robot Models

```csharp
using Unity.Robotics.UrdfImporter;

public class RobotImporter : MonoBehaviour
{
    void Start()
    {
        // Import URDF file
        UrdfRobot robot = UrdfRobotExtensions.Create("path/to/robot.urdf");

        // Add to scene
        robot.transform.parent = transform;
    }
}
```

## Comparing Gazebo and Unity

| Feature | Gazebo | Unity |
|---------|--------|-------|
| Physics Engine | Multiple (Bullet, ODE, DART) | PhysX |
| Rendering | Basic | Advanced (PBR, Ray Tracing) |
| Programming | C++/Python | C# |
| ROS Integration | Native | Via ROS TCP Connector |
| Learning Curve | Steep | Moderate |
| Performance | High (Headless) | High (GPU Accelerated) |
| Customization | High | Very High |

## Building a Digital Twin Pipeline

### Data Collection
Gather sensor data from physical robots for model training.

```python
import sensor_msgs.msg
import rclpy

class DataCollector:
    def __init__(self):
        self.laser_sub = self.create_subscription(
            LaserScan,
            '/scan',
            self.laser_callback,
            10
        )
        self.data_buffer = []

    def laser_callback(self, msg):
        # Store laser scan data
        self.data_buffer.append({
            'timestamp': msg.header.stamp,
            'ranges': list(msg.ranges),
            'intensities': list(msg.intensities)
        })
```

### Model Synchronization
Keep virtual and physical models in sync.

```python
class DigitalTwin:
    def __init__(self, physical_robot, virtual_robot):
        self.physical = physical_robot
        self.virtual = virtual_robot
        self.sync_threshold = 0.1  # 10cm tolerance

    def synchronize(self):
        # Get physical robot state
        physical_pose = self.physical.get_pose()

        # Update virtual robot
        self.virtual.set_pose(physical_pose)

        # Check synchronization
        virtual_pose = self.virtual.get_pose()
        error = self.calculate_pose_error(physical_pose, virtual_pose)

        if error > self.sync_threshold:
            self.handle_sync_error(error)
```

### Validation and Testing

```python
class ValidationSuite:
    def __init__(self, digital_twin):
        self.twin = digital_twin
        self.test_scenarios = []

    def run_validation(self):
        results = {}
        for scenario in self.test_scenarios:
            # Run scenario in simulation
            sim_result = self.twin.virtual.run_scenario(scenario)

            # Compare with expected behavior
            expected = scenario['expected']
            results[scenario['name']] = self.compare_results(sim_result, expected)

        return results
```

## Applications in Physical AI

### Algorithm Development
Test reinforcement learning algorithms safely in simulation.

```python
import gym
from stable_baselines3 import PPO

# Create custom gym environment
class RobotEnv(gym.Env):
    def __init__(self, gazebo_sim):
        self.sim = gazebo_sim
        self.action_space = gym.spaces.Box(low=-1, high=1, shape=(2,))
        self.observation_space = gym.spaces.Box(low=0, high=10, shape=(10,))

    def step(self, action):
        # Apply action in simulation
        self.sim.apply_action(action)

        # Get observation
        obs = self.sim.get_observation()

        # Calculate reward
        reward = self.calculate_reward(obs)

        return obs, reward, done, info
```

### Sensor Validation
Test sensor fusion algorithms with realistic sensor models.

### Human-Robot Interaction
Simulate human presence and behavior in robotic environments.

## Best Practices

### Simulation Fidelity
- Match physical properties accurately
- Include realistic noise and uncertainties
- Validate simulation against real-world data

### Performance Optimization
- Use appropriate level of detail
- Implement efficient physics calculations
- Leverage GPU acceleration when available

### Version Control
- Track changes to simulation environments
- Maintain compatibility between versions
- Document assumptions and limitations

## Future Trends

### Cloud-Based Simulation
Run large-scale simulations on cloud infrastructure.

### Real-Time Synchronization
Advanced digital twins with sub-millisecond latency.

### AI-Generated Environments
Procedurally generate diverse training environments.

### Multi-Physics Simulation
Combine multiple physics domains (mechanical, electrical, thermal).

Digital twins bridge the gap between simulation and reality, enabling the development of robust Physical AI systems that perform reliably in complex, unpredictable environments.
