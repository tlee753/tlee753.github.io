+++
title = "Autonomous Robotics"
date = 2017-09-06
weight = 8
aliases = ["/autonomous-robotics/"]

[extra]
progress = 100
+++

The Institute of Electric and Electrical Engineers helps professional engineers further their careers and
for the next generation, well, begin theirs. Each year the Southeastern conference releases a robotics hardware
competition for those willing to overcome complex challenges. As an active member of the student chapter at
Georgia Tech, I am fortunate enough to work with some of the brightest minds on campus from broad spectrum
of disciplines, and together we scratch build a cargo bot over the course of a year (and an all nighter in a
hotel room in Norfolk, Virginia).

After serving as Mechanical Lead during my 1st year at Tech, I am now serving as president of the hardware team
and consequently on the IEEE executive board at Georgia Tech. This years [competition](https://ewh.ieee.org/reg/3/southeastcon2018/index.html)
features a pirate theme expedition in which the best navigation [software](https://github.com/GT-IEEE-Robotics/2018)
will almost certainly win the competition. Therefore, the major focus is on writing precise [PID controllers](https://en.wikipedia.org/wiki/PID_controller), 
implementing a two methods of localization (quadrature encoders and i2c distance sensor array), and possibly some 
embedded linux PRU communication...

### 2018 Southeastcon Robot CAD model
![Autonomous Robotics 1](autonomous-robotics-1.webp)

### 2019 SoutheastCon Robot
The goal of this project was to create a single board robot capable of interfacing with four motors including encoder feedback. A single board allows for a clean setup, reducing probability of errors during competition. The issue is the necessity for a high level linux machine to make decision needing to be paired with a low level real time controller, in our case, the Beagle Bone Blue Programmable Real Time Units.
This project is interfaced with a software gui over the internet or via adhoc wifi. There is also a live streamed webcam so this robot can be completely controlled from anywhere in the world.

![robotics-1](robotics-1.webp)

### Mechanical
The structure of this robot is based around the Southeastcon 2019 design parameters. It was CAD'd in Onshape and the frame was laser cut with spare acrylic. The timing belt pulleys were 3D printed to ensure locking fits on teh bearings and keyed to fit the motor.

{{ <photo_grid files={["robotics-2.webp", "robotics-3.webp", "robotics-4.webp", "robotics-5.webp", "robotics-6.webp"]} alts={["robotics-2", "robotics-3", "robotics-4", "robotics-6", "robotics-5"]} /> }}

### PRU State Space Controller
The Programmable Real Time units on the Beagle Bone Blue operate at 200 MHz which more than enough to poll several brushless DC motor encoders (roughly 3600 counts per rotation of the motor). The encoder controller is a state space controller programmed via a file from the linux kernel, tuned appropriately to the motors.
{{ <photo_grid files={["robotics-7.webp", "robotics-8.webp", "robotics-9.webp"]} alts={["PRU state space controller", "PRU state space controller", "PRU state space controller"]} /> }}

### Software
The software to control the robot is written using Electron which is a javascript based chromium web app running in a desktop window. The interface to the camera is a live stream web app running on the beagle bone ported into the GUI and the speed control options for each motor use ssh-keys to authenticate a signal file transfer (which is then interpreted by the PRU).
![robotics-10](robotics-10.webp)

### Demo
<video width="100%" controls>
    <source src="video.mp4" type="video/mp4">
    Your browser does not support the video tag.
</video>
