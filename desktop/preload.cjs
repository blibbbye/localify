const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("localifyDesktop",Object.freeze({
  isDesktop:true,
  saveFile:(suggestedName,data)=>ipcRenderer.invoke("localify:save-file",{suggestedName,data}),
  openAudioFiles:()=>ipcRenderer.invoke("localify:open-files")
}));
