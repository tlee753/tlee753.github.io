+++
title = "Rocket Core"
date = 2017-04-06
weight = 12
aliases = ["/rocket-core/"]

[extra]
progress = 90
+++

With space fairing payloads being more commonplace then ever before, continuing to diminish the cost per launch is critical. In order to prevent loss of valuable rocket components and increase reusability, I've decided to research the idea of intercepting parts before hitting the bottom of the ocean.

This is a fairly involved project as it requires the building of model rockets, quad copters, and potentially high altitude balloons from a hardware standpoint, and some highly advanced control software for autonomous communication and interception. My objective for the project is to launch a model rocket to roughly 1000 feet, deploy a parachute, communicate is location and environment attributes live to a quadcopter, and then be intercepted by said custom built quadcopter(s) during the rocket's decent.

## Design

### Rocket Modeling
The first step is designing a rocket that will meet my functional requirements given the weight of the rocket's payload while also being extremely reusable. Here I've created a preliminary mock up and run simulations to ensure I achieve at least the 1000 feet (with insurance) apogee I feel is necessary to ensure probable likelyhood of capture.

### Rocket Core
The rocket core is the brain of the rocket, specially designed to be as light as possible and separate from the main rocket body upon secondary charge detonation. My current design houses a Raspberry Pi Zero W microcontroller, barometer, temperature sensor, gyroscope, accelerometer, magnetometer, microphone, camera, RF transceiver, power regulator, and of course a rechargeable battery cell. I've also decided from past rocketry experience to design my own board in order to vastly reduce complexity, ensure component modularity for debugging, add a bit of structural rigidity, and, as always, reduce overall weight.

{{ <photo_grid files={["openrocket-1.webp", "openrocket-2.webp", "schematic.webp", "pcb-1.webp", "pcb-2.webp", "pcb-3.webp"]} alts={["OpenRocket model", "Flight simulation", "Schematic", "PCB top layer", "PCB bottom layer", "PCB silk screen"]} captions={true} /> }}

## Build & Test

### Rapid Prototype
To get a true understanding of my dimensioning, I (extremely) quickly fabricated a prototype, a concept I've used many times to help shake out any simple ideas or problems I might be overlooking. In this case, I can tell my rocket's outer diameter can be shrunken down (better for rocket aerodynamics).

### Electronics and Radio
Here is the completed laser etched board with sensors/radios attached and working. Radio transmission was then tested with a software defined radio (SDR) to make sure packets were being broadcast, followed by a transmit/receive test between the ground station and the rocket core.

{{ <photo_grid files={["prototype.webp", "build-1.webp", "build-2.webp", "radio-1.webp", "radio-2.webp"]} alts={["Rapid prototype", "Completed electronics", "Completed electronics", "SDR packet broadcast test", "Ground station transmit/receive test"]} captions={true} /> }}

### Flight Software
Easily the most difficult part of the project is the control software necessary for interception; after all it is a complex object moving quickly towards the ground, not to mention wind effects. Due to this constraint, a sophisticated feedback system will need to be built that accounts for the rocket's communicated variables and the sensory input of the quadcopter(s). This is definitely a work in progress but I will likely start with PID control loops I've written for robotics and continue on to a state space controller.

<div class="post-buttons">
<a class="btn-outline theme-primary btn-sm" href="https://github.com/tlee753/rocketry">Github</a>
</div>

### Quadcopter(s), High Altitude Balloons, and Beyond
There is still much hardware to be built and much code to write but the future is bright. At the moment I have several theories for precisely how the quadcopter(s) will intercept the rocket; it will likely be some combination of IR transmitters, GPS tracking, and OpenCV object recognition paired with live correspondence of the environment variables to the interceptor. My current quadcopter design will be a heavily modified racing drone to ensure high speed and maneuverability. Given the large amount of weight of the intercept payload, it is likely I will build several drones and coordinate them during capture.

To continue to extend the project and satisfy my curiosity, I also envision launching a high altitude balloon and intercepting the payload on the way down before it lands on private property, or worse, power lines. 

Each day on the project continues to be a enlightening endeavor and I'm excited to see what more I will discover...
