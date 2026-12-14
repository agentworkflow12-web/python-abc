const { app, BrowserWindow } = require('electron')
const path = require('node:path')

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 800,
    backgroundColor: '#0f172a',
    title: 'Python ABC',
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  })
  win.setMenuBarVisibility(false)
  win.loadFile(path.join(__dirname, '..', 'docs', 'index.html'))
}

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
