import { contextBridge, ipcRenderer } from "electron";

if (!process.contextIsolated) {
    throw new Error("Context isolation is not enabled. Please enable it in your Electron configuration.");
}

contextBridge.exposeInMainWorld("electron", {
    send: (channel: string, data: unknown) => {
        ipcRenderer.send(channel, data);
    },
    on: (channel: string, func: (...args: unknown[]) => void) => {
        ipcRenderer.on(channel, (event, ...args) => func(...args));
    },
});