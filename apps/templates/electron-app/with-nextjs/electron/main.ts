import { app, BrowserWindow } from "electron";
import path from "path";

const isDev: boolean = process.env.NODE_ENV === "development";

function createMainWindow(): BrowserWindow {
  const window = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
    title: "Electron App with Next.js by UseTemp",
  });

  if (isDev) {
    void window.loadURL("http://localhost:3000");
  } else {
    void window.loadFile(path.join(app.getAppPath(), "out", "index.html"));
  }
  window.on("closed", (): void => {
    window.destroy();
  });

  return window;
}

app.on("ready", (): void => {
  createMainWindow();
});

app.on("window-all-closed", (): void => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", (): void => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createMainWindow();
  }
});