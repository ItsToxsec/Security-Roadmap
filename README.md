# Engineering portfolio and 12-week roadmap

A static, dependency-free portfolio and private browser-local checklist. Each weekly project has a README template under `projects/`. All projects begin as planned; no completion is claimed.

## Local preview
Run `python3 -m http.server 8000 --bind 127.0.0.1` from this directory and open http://localhost:8000.

## GitHub Pages
Create a public repository named `engineering-roadmap`, copy these files into it, commit and push to `main`. In Settings > Pages, select GitHub Actions as the source. The included workflow deploys the four website files. The site URL will be `https://itstoxsec.github.io/engineering-roadmap/` if you use that account and repository name.

## Self-host on Debian or NixOS
With Docker and Compose installed, run `docker compose up -d --build`. The site listens on localhost:8080. Use an HTTPS reverse proxy for external access; do not expose your lab services. Alternatively serve the four website files with any static web server.

## Portfolio workflow
Complete projects yourself, document architecture and tests in the weekly folders, then edit `data.js` to add public repository URLs (`repo`) and a truthful evidence summary (`evidence`). The recruiter view does not expose private checklist progress. Export/import progress to transfer between browsers. Do not commit exported progress unless you intend it to be public. `build.py` is an optional initial data generator; rerunning it overwrites project templates and data, so do not run it after customization.

## Safety
Use authorized isolated targets only. Never publish secrets, employer data, sensitive scan results or Terraform state. AWS budgets are alerts, not hard spending caps; review costs and verify teardown. Allow extra time for scanner feed sync and troubleshooting. Aim for 10–12 hours weekly, scaling scope as needed. Apply for jobs throughout.
