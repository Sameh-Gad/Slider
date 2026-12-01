# Image Slider

A small image slider built with vanilla JavaScript: previous and next buttons, numbered dots and a slide counter.

## Project Background

This project is based on the original HTML/CSS project provided by Elzero Web School as part of the course. I used the instructor's project as the starting point and independently modified the visual design and styling. This repository is presented as a course-based adaptation, not as an original project.

### What I practiced

- DOM manipulation and event handling in vanilla JavaScript
- Previous, next and dot controls with a slide counter
- Disabling the buttons at the first and last slide
- A CSS fade transition between images

## Features

- Previous and Next buttons that disable at the first and last slide
- Numbered dots to jump to any slide
- Slide counter (for example, Slide 2 of 3)
- Fade transition between images

## Tech stack

HTML5 · CSS3 · JavaScript (no libraries)

## Run locally

No build step and no dependencies. Clone the repository and open `index.html`, or serve the folder:

```bash
git clone https://github.com/Sameh-Gad/Slider.git
cd Slider
python3 -m http.server 5500
```

Then open http://localhost:5500.

## Project structure

```text
Slider/
├── index.html
├── main.js      # slider logic
├── style.css
└── img/         # slide images
```
