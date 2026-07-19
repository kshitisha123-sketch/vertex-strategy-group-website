# Vertex Strategy Group — Corporate Website

A complete, static, multi-page corporate website for a fictional political
strategy & public relations firm. Pure HTML5 / CSS3 / vanilla JS — no build
step required.

## Run it
Just open `index.html` in a browser, or serve the folder locally:

```
npx serve .
```

## Structure
```
index.html            Homepage (all 11 required sections)
about.html             Company story, mission, vision, values, timeline
services.html          Service grid linking to 6 detail pages
team.html               8 leadership profiles
contact.html            Validated contact form + office info
services/
  campaign-strategy.html
  digital-campaign.html
  media-relations.html
  public-relations.html
  policy-research.html
  crisis-management.html
assets/
  css/style.css          Design tokens + all component styles
  css/responsive.css      Breakpoints (1200 / 992 / 768 / 576)
  css/animations.css      Reveal/hover/keyframe animation utilities
  js/main.js              Navbar, mobile drawer, scroll progress, loader,
                           ripple buttons, mouse glow, card tilt, FAQ
  js/counter.js           IntersectionObserver-driven animated counters
  js/animations.js        Scroll-reveal engine + testimonial slider
  js/form.js               Contact form validation (client-side only)
  images/, icons/          Drop real photography/icons here — current
                           <img> tags reference filenames you can replace

