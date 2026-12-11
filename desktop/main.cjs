const { app, BrowserWindow, dialog, ipcMain, shell } = require("electron");
const path = require("node:path");
let win;
function createWindow(){
  win = new BrowserWindow({width:1440,height:900,minWidth:900,minHeight:600,backgroundColor:"#090b0e",title:"Localify Desktop",webPreferences:{preload:path.join(__dirname,"preload.cjs"),contextIsolation:true,nodeIntegration:false,sandbox:true}});
  win.loadFile(path.join(__dirname,"..","index.html"));
  win.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return {action:"deny"}});
}
app.whenReady().then(()=>{createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()})});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit()});
ipcMain.handle("localify:save-file",async(_event,{suggestedName,data})=>{
  const result=await dialog.showSaveDialog(win,{defaultPath:suggestedName||"localify-export.json"});
  if(result.canceled||!result.filePath)return {canceled:true};
  const fs=require("node:fs/promises");await fs.writeFile(result.filePath,Buffer.from(data));return {canceled:false,filePath:result.filePath};
});
ipcMain.handle("localify:open-files",async()=>{const r=await dialog.showOpenDialog(win,{properties:["openFile","multiSelections"],filters:[{name:"Audio",extensions:["mp3","wav","flac","m4a","aac","ogg","opus"]}]});return r.canceled?[]:r.filePaths});
