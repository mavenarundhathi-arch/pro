# MindLMS - Cognitive Learning & Emotional Wellness Platform

MindLMS is a full-stack interactive cognitive platform built with React, Vite, Tailwind CSS, and Web Audio/Webcam technologies.

---

## 🚀 How to Run MindLMS on Your Computer

### ⭐ METHOD 1: 0-Setup Instant Launch (NO Node.js, NO Terminal Needed!)

We have bundled the entire MindLMS software into a self-contained portable package inside this folder:

1. **Right-click the downloaded `.zip` file** and choose **"Extract All..."**.
2. Open the extracted folder.
3. **Double-click `Launch-MindLMS-App.bat`** (or double-click `MindLMS-Standalone-App.html`).
4. **Done!** MindLMS will immediately open and run smoothly on your PC without needing to install Node.js, without terminal commands, and without any errors!

---

### 💻 METHOD 2: Development Server (Node.js + Vite)

If you prefer using the terminal/command prompt:

#### Step 1: Open Terminal in the Project Folder
- **Windows**: Open the unzipped folder, click the address bar, type `cmd`, and press **Enter**.
- **Mac / Linux**: Open Terminal and `cd` to the unzipped folder path:
  ```bash
  cd path/to/unzipped-mindlms-folder
  ```

#### Step 2: Install Dependencies
Run:
```bash
npm install
```
*(This installs all libraries like React, Lucide icons, and Tailwind CSS. It only needs to be run once.)*

#### Step 3: Start the Application
Run:
```bash
npm run dev
```

#### Step 4: Open in Your Browser
Visit:
```
http://localhost:3000
```

---

## ❓ Frequently Asked Questions

### Why can't I just double-click `index.html`?
Modern web applications use TypeScript and modular JavaScript (ES Modules). Web browsers block direct `file://` execution of modular code for security reasons (CORS policy). Running `npm run dev` or double-clicking `start-windows.bat` starts a tiny local server on your PC so the browser can run the application properly.

### How do I install it as a Windows Desktop App (.exe / standalone window)?
Once MindLMS is running in Google Chrome or Microsoft Edge:
1. Click the **Install App** icon in your browser's address bar (or click the three dots menu `⋮` → **Install MindLMS** / **Create Shortcut**).
2. Check **"Open as window"**.
3. MindLMS will now appear as an icon on your desktop and in your Windows Start Menu, functioning like a native desktop app!

---

## 🛠️ Technology Stack
- **Framework**: React 19 + Vite 6
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Sound**: Web Audio API (real-time frequency synthesis)
- **Computer Vision**: HTML5 Canvas & MediaDevices (100% private, client-side processing)
- **Icons**: Lucide React
