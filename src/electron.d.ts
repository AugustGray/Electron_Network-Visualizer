// Type declarations for Electron API exposed via preload script

interface ElectronAPI {
  openFile: () => Promise<{ content: string; fileName: string; filePath: string } | null>;
  saveFile: (data: string, defaultName: string) => Promise<string | null>;
  readFile: (filePath: string) => Promise<{ success: boolean; content?: string; error?: string }>;
  getAppPath: (name: string) => Promise<string>;
  platform: string;
  isElectron: boolean;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}

export {};
