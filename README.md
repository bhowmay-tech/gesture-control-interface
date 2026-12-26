# Gesture Control Interface

![Gesture Control Interface Preview](./assets/preview.svg)

> **Human-Computer Interaction (MINOR PROJECT 10)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Touchless interfaces for presentations, automotive cabins, and accessibility require low-latency gesture recognition.

## Solution

Tracks 2D pointer or webcam frame-diff centroids over sliding windows to classify Swipe Left/Right/Up/Down, Circular Orbit, and Dwell Hold actions with live visual feedback.

## Key Features

- Sliding-window trajectory vector classifier
- 4 directional swipes + dwell hold + circular gesture
- Interactive Canvas gesture pad (works without webcam)
- Optional live webcam motion-centroid detector
- Real-time action log & controllable target card

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **Computer Vision**
- **HTML5 Canvas**
- **Motion Vectors**
- **REST API**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/gesture-control-interface.git
cd gesture-control-interface
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4110** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4110` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
