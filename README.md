# CampusConnect

![CI](https://github.com/gargkomalll/campus-connect/actions/workflows/ci.yml/badge.svg)

React frontend for the CampusConnect event application.

## Local development

```bash
npm ci
npm run dev
```

## Docker

```bash
docker build -t campus-web \
  --build-arg VITE_API_URL=http://localhost:3002 .
docker run --rm -p 8080:80 campus-web
```
