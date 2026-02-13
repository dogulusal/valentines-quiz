const { contextBridge } = require('electron');
const path = require('path');

contextBridge.exposeInMainWorld('electronAPI', {
    getMusicPath: (filename) => {
        const musicDir = path.join(process.resourcesPath, 'music');
        return 'file:///' + path.join(musicDir, filename).replace(/\\/g, '/');
    }
});
