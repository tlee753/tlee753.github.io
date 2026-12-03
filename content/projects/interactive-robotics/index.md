+++
title = "Interactive Robotics"
date = 2017-09-06
weight = 16
aliases = ["/interactive-robotics/"]

[extra]
progress = 100
+++

ROS is an open source framework for all types of robotics projects created at Stanford and utilized by
people across the globe. I found out about its particularly useful node based interface via a CS research
class in which I was tasked with voice recognition and response in order to launch a multitude of tasks
involving a camera and robotic arm on a Husky robot.

This project was a tech demo for the system which worked with three nodes:
1) Voice Node (my node): Takes in voice commands and uses CMU sphinx and a dictionary of phrases to decipher commands. The node also responds with voice commands based on the command it received to notify the user and create a more human interaction.
2) Camera Node: facial tracking and camera movement to maintain tracking
3) Arm Node: arm movement control across several joints including fingers

The idea is that a user can walk up to the robot and tell it to "look left" or "wave" and the device does. We further broke down commands into categories of difficulty based on the complexity of the task. For instance, "say hello" is a simple one node task where as "handshake" requires finding the user and then reaching out toward them. These are color coded in our research report table.

<div class="post-buttons">
<a class="btn-outline theme-primary btn-sm" href="ROS-Report.pdf">Research Findings</a>
</div>

{{ <photo_grid files={["tutorial.webp", "gazebo.webp", "robot.webp", "terminal.webp"]} alts={["ROS tutorial", "Gazebo simulation", "Husky robot", "Terminal"]} captions={true} /> }}
