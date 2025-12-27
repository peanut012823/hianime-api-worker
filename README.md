# 📺 hianime-API

**hianime-API** is an unofficial REST API that scrapes anime data from **hianimez.to**.  
It provides endpoints for anime discovery, details, episodes, servers, and streaming links.

> ⚠️ **Important**
>
> - This API is **unofficial** and not affiliated with hianimez.to
> - No hosted instance exists — **deploy your own**
> - All content belongs to its original owners
> - This project is for **educational and personal use only**

---

## ✨ Features

- Anime home page data (trending, spotlight, top airing, etc.)
- Anime listings with filters (genre, A–Z, categories)
- Detailed anime information
- Episode lists
- Streaming servers & HLS links
- Search & search suggestions

---

## 💻 Installation

### Prerequisites

- **Bun** (required)

Install Bun → https://bun.sh/docs/installation

---

### Local Setup

```bash
git clone https://github.com/yahyaMomin/hianime-api-worker.git
cd hianime-api
bun install
bun run dev
```

Server runs at:

```
http://localhost:8787
```

now vist /doc for intrective docs

```bash
http://localhost:8787/doc
```

## 📚 API Documentation

Base URL:

```
/api/v1
```

All responses follow:

```json
{
  "success": true,
  "data": {}
}
```

---

## 🏠 Home Page

```http
GET /home
```

Returns spotlight, trending, top airing, latest episodes, genres, and more.

---

## 📃 Anime List

```http
GET /animes/{query}/{category}?page={page}
```

Supports:

- top-airing
- most-popular
- most-favorite
- completed
- recently-added
- recently-updated
- top-upcoming
- genre
- az-list
- subbed-anime
- dubbed-anime
- movie, tv, ova, ona, special

---

## 🎬 Anime Details

```http
GET /anime/{animeId}
```

Returns full anime metadata, episodes info, related & recommended anime.

---

## 🔍 Search

```http
GET /search?keyword={query}&page={page}
```

### Suggestions

```http
GET /search/suggestion?keyword={query}
```

---

## 📺 Episodes

```http
GET /episodes/{animeId}
```

### Servers

```http
GET /servers?id={episodeId}
```

### Streaming

```http
GET /stream?id={episodeId}&server={server}&type={sub|dub}
```

Returns HLS links, subtitles, intro/outro timestamps.

---

## 👨‍💻 Development & Contribution

- Pull requests welcome
- Open issues for bugs or features

Issues → https://github.com/yahyamomin/hianime-api-worker/issues

---

## 🎨 Frontend Example

Reference frontend:

https://github.com/yahyamomin/watanuki

---

## ✨ Contributors

[![Contributors](https://contrib.rocks/image?repo=yahyamomin/hianime-api-worker)](https://github.com/yahyamomin/hianime-api-worker/graphs/contributors)

---

## 🌟 Support

Star the repo if it helped you.

---

## 📈 Star History

![Star History](https://starchart.cc/yahyamomin/hianime-api-worker.svg)
