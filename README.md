# Nikhil Bansal, AI engineering portfolio

Live site: https://nikhilbansal28.github.io/AI-Engineer-Portfolio/

A single-page portfolio focused on Generative AI and agentic systems, led by [Sherlog](https://github.com/NikhilBansal28/Sherlog-Agentic-Incident-Investigator), a multi-agent incident investigator, and [Deskbell](https://github.com/NikhilBansal28/Deskbell-Streaming-Voice-AI-Agent), a streaming voice AI front desk.

## Built with

Plain HTML, CSS, and JavaScript. There is no framework, no build step, and no external requests, so it runs the same from a local file or any static host.

```
AI-Engineer-Portfolio/
├── index.html            # All page content
├── assets/css/site.css   # Design tokens, layout, light and dark themes
├── assets/js/site.js     # Navigation, scroll reveal, theme toggle, copy email
└── assets/img/           # Screenshots and the social preview image
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Notes

- Light is the default theme; the toggle in the navigation switches to dark and remembers the choice.
- The agent diagram in the hero is inline SVG, animated with CSS, and respects `prefers-reduced-motion`.
- Every figure on the page comes from the results saved in the Sherlog and Deskbell repositories.
