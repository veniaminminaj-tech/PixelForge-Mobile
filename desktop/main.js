const { app, BrowserWindow, dialog, session } = require("electron");
const path = require("node:path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1480,
    height: 940,
    minWidth: 1120,
    minHeight: 720,
    backgroundColor: "#0b0e19",
    title: "PixelForge PC",
    autoHideMenuBar: false,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.webContents.on("did-finish-load", () => {
    win.webContents.executeJavaScript(`
      document.title = "PixelForge PC";
      const edition = document.querySelector(".brand h1 span");
      if (edition) edition.textContent = "PC";
    `).catch(() => {});
  });
  win.once("ready-to-show", () => win.show());
  const page = app.isPackaged
    ? path.join(process.resourcesPath, "renderer", "index.html")
    : path.join(__dirname, "..", "index.html");
  win.loadFile(page);
}

app.whenReady().then(() => {
  session.defaultSession.on("will-download", async (event, item) => {
    const win = BrowserWindow.getFocusedWindow();
    const suggested = item.getFilename() || "pixelforge-artwork.png";
    const result = await dialog.showSaveDialog(win, {
      title: "Зберегти зображення",
      defaultPath: suggested,
      filters: [{ name: "PNG image", extensions: ["png"] }]
    });
    if (result.canceled || !result.filePath) {
      item.cancel();
      return;
    }
    item.setSavePath(result.filePath);
  });

  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
