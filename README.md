# CampusConnect

![CI](https://github.com/gargkomalll/campus-connect/actions/workflows/ci.yml/badge.svg)

A full-stack campus event discovery and recommendation web application built with React, featuring real-time event browsing and ML-powered predictions.

## Live Deployment

- **Web App:** [https://campus-connect-nu-navy.vercel.app](https://campus-connect-nu-navy.vercel.app)
- **Backend API:** [https://campus-connect-api-88vj.onrender.com](https://campus-connect-api-88vj.onrender.com)
- **ML Prediction Service:** [https://ml-service-o4c3.onrender.com/docs](https://ml-service-o4c3.onrender.com/docs)

> **Note:** Backend and ML services are hosted on Render's free tier; the initial request after inactivity may take up to 60 seconds to spin up.

## Local Development

1. Install dependencies:
   ```bash
   npm ci
   npm run dev
   ```


## Docker

```bash
docker build -t campus-web \
  --build-arg VITE_API_URL=http://localhost:3002 \
  --build-arg VITE_ML_URL=http://localhost:8000 .
docker run --rm -p 8080:80 campus-web
```

Hosted on free plans: the first load can take up to a minute.
