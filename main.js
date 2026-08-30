const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 1000,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    win.loadFile("index.html");
}

app.whenReady().then(() => {
    createWindow();

    ipcMain.on("minimize-window", (event) => {
        const win = BrowserWindow.fromWebContents(event.sender);
        win.minimize();
    });

    ipcMain.on("close-window", (event) => {
        const win = BrowserWindow.fromWebContents(event.sender);
        win.close();
    });
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});