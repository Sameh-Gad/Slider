# Image Slider

A small image slider built with vanilla JavaScript: previous and next buttons, numbered dots and a slide counter.

## Project Background

This is a course-based learning project built by following HTML and CSS lessons from Elzero Web School.

The project follows the course material and was completed as part of my practical learning journey. It helped me practice HTML structure, CSS styling, responsive layouts, and frontend fundamentals.

The design is based on the course instructor's project, and I modified it myself. The original design is not mine.

This repository is presented as a learning exercise, not as an original design project.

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
