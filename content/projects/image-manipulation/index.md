+++
title = "Image Manipulation"
date = 2017-09-06
weight = 13
aliases = ["/image-manipulation/"]

[extra]
banner = "Linux.webp"  # page banner (instead of a separate background.webp)
progress = 80
+++

Since getting into web development, I've constantly found myself looking for a quick way to remove backgrounds from images as well as occasionally converting a range of colors to another color (creating all white pictures from sponsor logos for example). While there are plenty of high level programs that achieve this functionality (photoshop, gimp, powerpoint) this is such a common design challenge that I decided to create my own quick and dirty program to do so.

I did the development in python (v3.5) for cross platform functionality combined with a desire to learn the language. For GUI development I opted for the tkinter library for its quick installation via pip and robust documentation. It works cross platform, so long as the right pre-requisites are installed (read the README on Github for Linux/Mac, install python and use the program below for Windows.)

<div class="post-buttons">
<a class="btn-outline theme-primary btn-sm" href="https://github.com/tlee753/image-manipulation">Github</a>
<a class="btn-outline theme-primary btn-sm" href="https://github.com/tlee753/image-manipulation/releases/download/v2.0/Main.exe">Windows Release</a>
</div>

{{ <photo_grid files={["Linux.webp", "Mac.webp"]} alts={["Before background removal", "After background removal"]} captions={true} /> }}

### Color Shifter
Slightly more recent project to transform images into a discrete gradient between two colors (with maybe a base background as well). Just a fun idea I was messing around with in my head to see if I can clean up some grainy images and make a cool, pseudo-low poly image effect.

<div class="post-buttons">
<a class="btn-outline theme-primary btn-sm" href="https://github.com/tlee753/color-shifter">Github</a>
</div>

{{ <photo_grid files={["profile.webp", "profile-shifted.webp"]} alts={["Initial image", "Shifted image"]} captions={true} /> }}
