const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // File dialog operations
  openFile: () => ipcRenderer.invoke('dialog:openFile'),
  saveFile: (data, defaultName) => ipcRenderer.invoke('dialog:saveFile', data, defaultName),

  // File system operations
  readFile: (filePath) => ipcRenderer.invoke('fs:readFile', filePath),

  // App utilities
  getAppPath: (name) => ipcRenderer.invoke('app:getPath', name),

  // Platform info
  platform: process.platform,
  isElectron: true,
});
