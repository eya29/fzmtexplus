# FZMTEX+

FZMTEX+ is a multilingual company website for a knitwear and garment manufacturer in Bekalta, Monastir, Tunisia. It introduces the factory, explains its production capabilities, and lets clothing brands send a production enquiry. The website is a company presentation and enquiry service; it is not an online shop.

## Website

The site follows a photo-led editorial design with warm neutral colors, large serif headings, and responsive layouts. Visitors can switch between English, French, and Arabic. Arabic pages use a right-to-left layout, and the selected language is saved in the browser.

The website includes six pages:

- **Home** — company introduction, factory photography, and an overview of the production process.
- **Services** — the seven production stages, from product development and pattern making to packaging.
- **Expertise** — production knowledge, quality controls, and the factory's working approach.
- **Facilities** — factory areas, equipment, and production photography.
- **About** — the company, location, and manufacturing principles.
- **Contact** — company contact details and an enquiry form for production projects.

The contact form validates enquiry details in the browser and sends them to a Python API. The API validates the request and delivers it by email through SMTP. A honeypot field helps reject automated spam submissions.

## Technology

- React and JavaScript/JSX, built with Vite
- React Router for page navigation
- Tailwind CSS 4 for styling
- FastAPI and Pydantic for the contact API
- Uvicorn for the local API server
- SMTP for enquiry delivery
- ESLint, Prettier, and GitHub Actions for code checks

## Run locally

Install the JavaScript and Python dependencies and create a local environment file:

```sh
npm ci
python -m venv .venv
```

Activate the virtual environment, then install the API requirements:

```sh
# Windows PowerShell
.\.venv\Scripts\Activate.ps1

# macOS or Linux
source .venv/bin/activate

python -m pip install -r requirements.txt
```

Create `.env` from the example file:

```sh
# Windows PowerShell
Copy-Item .env.example .env

# macOS or Linux
cp .env.example .env
```

Fill in the SMTP host, port, username, password, and sender in `.env` using the mail server settings used to deliver enquiries. The example leaves SMTP fields blank, so the API reports email delivery as unconfigured until real settings are entered. Keep `.env` private; it is ignored by Git.

With the virtual environment active, start the website and API together:

```sh
npm run dev:all
```

Open [http://localhost:5173/](http://localhost:5173/) to view the website. The API listens on port `8000`; Vite proxies `/api` requests to it. Press `Ctrl+C` to stop both servers.

To run only the website, use:

```sh
npm run dev
```

To run only the API, activate the Python virtual environment first, then use:

```sh
npm run api:dev
```

The API health endpoint is [http://localhost:8000/api/health](http://localhost:8000/api/health), and the FastAPI documentation is at [http://localhost:8000/docs](http://localhost:8000/docs). The enquiry endpoint is `POST /api/contact`. Enquiry delivery returns an error until working SMTP credentials are configured.

## Build and code checks

```sh
npm run lint
npm run format:check
npm run build
npm run preview
```

GitHub Actions runs the formatting check, ESLint, production build, and a Python API import check for pull requests and pushes to `main`. The project does not yet have an automated behavioral test suite.

## SEO and public launch

The site has page-specific titles and descriptions, canonical URLs, social preview metadata, and a `noindex` directive for unknown routes. Canonical URLs and social metadata use the origin where the site is hosted.

The repository does not have a configured production domain or sitemap yet. Before launch, deploy the website and API, set production SMTP and `CORS_ORIGINS` values, then create and submit a sitemap for the final domain in Google Search Console. Search Console ownership verification also requires access to the deployed domain.

The API has no database or user accounts. Enquiries are sent directly through SMTP.

## Project files

- `src/` — React application, pages, components, styles, and English/French/Arabic content
- `app/` — FastAPI contact API
- `public/images/` — factory photographs used by the website
- `design/` — preserved original HTML design reference
- `PROJECT_SUMMARY.md` — concise project and design overview
