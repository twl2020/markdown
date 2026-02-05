// 引入Electron核心模块
const { app, BrowserWindow, screen } = require('electron');
const path = require('path');

// 保持窗口实例引用，避免被垃圾回收
let mainWindow;

// 创建应用窗口
function createWindow() {
  // 获取屏幕尺寸
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    width: Math.floor(width * 0.8), // 窗口宽度为屏幕80%
    height: Math.floor(height * 0.8), // 窗口高度为屏幕80%
    minWidth: 800, // 最小宽度
    minHeight: 600, // 最小高度
    webPreferences: {
      nodeIntegration: true, // 开启Node集成（兼容部分前端库）
      contextIsolation: false, // 关闭上下文隔离（避免跨域/引用问题）
      enableRemoteModule: true, // 开启远程模块（兼容旧版库）
      webSecurity: false // 关闭网页安全策略（解决本地文件跨域，纯离线应用无安全风险）
    },
    icon: path.join(__dirname, 'icon.ico') // 应用图标（Windows），macOS会自动识别icon.icns
  });

  // 加载本地主HTML文件（核心：指向app目录下的index.html）
  mainWindow.loadFile(path.join(__dirname, 'app', 'index.html'));

  // 打开开发者工具（开发阶段用，打包前可注释掉）
  // mainWindow.webContents.openDevTools();

  // 窗口关闭时销毁实例
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Electron初始化完成后创建窗口
app.whenReady().then(() => {
  createWindow();
  // macOS：关闭窗口后保留应用，点击dock图标重新打开
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// 所有窗口关闭时退出应用（macOS除外）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
