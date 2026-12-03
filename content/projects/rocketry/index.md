+++
title = "Rocketry"
date = 2017-04-06
weight = 7
aliases = ["/rocketry/"]

[extra]
banner = "rocketry-1.webp"  # page banner (instead of a separate background.webp)
progress = 100
+++

As an after work project at NASA JSC, the interns developed a model rocket with an advanced avionics payload. While we didn't quite succeed in all regards, we did have an awesome launch, a successful parachute deployment, and a hell of time making the damn thing.

The Tiny Flying Rocket (TFR) was modeled after the Saturn 5 and initially intended to be a multi stage, but later reverted to a single stage. It was powered by two F type Estes engines, a 9v battery and custom designed/hand soldered power distribution board, and was run by a raspberry pi zero wireless with accompanying camera. This is where I spent the majority of my time on the project - payload. I led the flight avionics team which involved environment capture modules, the power distribution board, and radio transmission; although I thoroughly enjoyed pitching in everywhere.

The payload didn't end up with the design I iterated to nor the functionality I had desired, but I did start the camera over a bluetooth ssh shell to our onboard flight computer and it did capture some interesting footage. Almost immediately after launch our rocket went into a heavy spin as the launch force snapped one of the fins halfway off. Despite this, we still managed to gain an awesome amount of altitude, well over Johnson Space Center and easily enough to see Earth's curvature.

Hope you enjoy the footage and some design pictures.

Here is the link to my CAD files for the whole project:

<div class="post-buttons">
<a class="btn-outline theme-primary btn-sm" href="https://cad.onshape.com/documents/adb43eb78a07dba701e06bab/w/d7c83f208011129520ce11ed/e/ddaf249dd62ee58aeb24948d">Onshape CAD Model</a>
</div>

### Flight Video
<video width="100%" controls>
    <source src="rocketry-video.mp4" type="video/mp4">
    Your browser does not support the video tag.
</video>

### Design

{{ <photo_grid files={["rocketry-1.webp", "rocketry-2.webp", "rocketry-3.webp", "rocketry-4.webp", "rocketry-5.webp", "rocketry-6.webp", "rocketry-7.webp", "rocketry-8.webp", "rocketry-9.webp"]} alts={["OpenRocket simulation", "OpenRocket simulation", "Avionics design planning", "Payload v1.1", "Payload v1.1", "Payload v1.1", "CPU performance video capture test", "Payload v3.0", "Payload v3.0"]} captions={true} /> }}

### Build & Launch

{{ <photo_grid files={["lab.webp", "paint.webp", "launchpad.webp", "rocketry-10.webp", "rocketry-11.webp"]} alts={["Assembly", "Paint", "Launch day", "Flight picture", "Flight picture"]} captions={true} /> }}
