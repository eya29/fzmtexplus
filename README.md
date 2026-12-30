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

Keep the dev server running and open [http://localhost:5173/](http://localhost:5173/) in your browser. Port `5173` serves the React website.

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

Run the API in a second terminal when using the contact form. Configure SMTP values in `.env` to enable contact delivery. Vite proxies `/api` calls to `http://127.0.0.1:8000`. The health endpoint is `/api/health`; FastAPI docs are at `http://127.0.0.1:8000/docs`. Port `8000` serves the API, not the website.

For both servers in one terminal, activate the virtual environment and install the Python requirements as above, then run:

```sh
npm run dev:all
```

Open [http://localhost:5173/](http://localhost:5173/) for the website. Press `Ctrl+C` to stop both servers.

`PROJECT_SUMMARY.md` contains the website overview. The original reference is preserved in `design/`, and its embedded factory photos are extracted to `public/images/`.
