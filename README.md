# FZMTEX+

Corporate presentation and production-enquiry website for a knitwear and garment manufacturer in Bekalta, Monastir, Tunisia.

## Stack

- React and JavaScript/JSX with Vite
- React Router and Tailwind CSS 4
- FastAPI, Pydantic, and Uvicorn for the contact API
- SMTP enquiry delivery configured through environment variables
- English, French, and Arabic, with right-to-left Arabic layout

## Run the site

```sh
npm install
npm run dev
```

## Run the API

Requires Python 3.10+.

```sh
python -m venv .venv
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
npm run api:dev
```

Configure SMTP values in `.env` to enable contact delivery. Vite proxies `/api` calls to `http://127.0.0.1:8000`. The health endpoint is `/api/health`; FastAPI docs are at `/docs`.

`PROJECT_SUMMARY.md` contains the website overview. The original reference is preserved in `design/`, and its embedded factory photos are extracted to `public/images/`.
