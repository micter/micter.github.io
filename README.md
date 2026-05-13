# 🚀 macOS Script Portal

A modern, minimal dashboard for organizing and managing macOS automation scripts. This portal provides a clean interface to browse, view, and download shell scripts designed to optimize and customize the Mac experience.

> [!CAUTION]
> **IMPORTANT:** The scripts in this repository are currently for **testing and demonstration purposes only**. They have not been audited for production use. Please review the code of any script before running it on your machine.

## ✨ Features
- **Glassmorphic Design**: A sleek, macOS-inspired UI using Tailwind CSS.
- **Category Filtering**: Quickly find scripts by category (System, Network, Productivity).
- **Live Search**: Real-time filtering of the script library.
- **Dedicated Viewer**: A professional dark-themed code viewer for every script.
- **One-Click Downloads**: Easy access to the raw `.sh` files.

## 🛠️ Project Structure
```text
.
├── index.html            # Main Portal Dashboard
├── scripts/               # Scripts Directory
│   └── [script-name]/     # Individual script folder
│       ├── script.sh      # The actual shell script
│       └── viewer.html    # Dedicated viewer page for this script
```

## 🚀 Deployment
This site is designed to be hosted on **GitHub Pages**. 

1. Push this repository to GitHub.
2. Enable **GitHub Pages** in the repository settings.
3. Your portal will be live at `https://<your-username>.github.io/<repo-name>/`

## 💻 Local Development
To view the site locally with full functionality (including the code viewer), run a local server:

```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.
