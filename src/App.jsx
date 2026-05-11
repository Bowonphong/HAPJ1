import React, { useState } from 'react';
import './index.css';

function App() {
  const [isRunning, setIsRunning] = useState(true);
  const [config, setConfig] = useState({
    port: 8080,
    logLevel: 'info',
    autoStart: true,
  });

  const handleSave = () => {
    alert('Configuration saved (Mock)');
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-gray-200 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[var(--color-border)]">
          <div>
            <h1 className="text-2xl font-semibold text-white">Minimal Add-on</h1>
            <p className="text-sm text-gray-400">Version: 1.0.0 • Minimalist UI Integration</p>
          </div>
          <div className="flex gap-3">
            {isRunning ? (
              <button 
                onClick={() => setIsRunning(false)}
                className="ha-btn-secondary border-red-500 text-red-500 hover:bg-red-500/10"
              >
                Stop Add-on
              </button>
            ) : (
              <button 
                onClick={() => setIsRunning(true)}
                className="ha-btn-primary"
              >
                Start Add-on
              </button>
            )}
            <button className="ha-btn-secondary">
              Restart
            </button>
          </div>
        </header>

        {/* Status Card */}
        <div className="ha-card p-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-white">Status</h2>
            <p className="text-sm text-gray-400">Current operational status</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              {isRunning && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>}
              <span className={`relative inline-flex rounded-full h-3 w-3 ${isRunning ? 'bg-green-500' : 'bg-red-500'}`}></span>
            </span>
            <span className="font-medium text-sm">
              {isRunning ? 'Running' : 'Stopped'}
            </span>
          </div>
        </div>

        {/* Configuration Card */}
        <div className="ha-card p-6">
          <h2 className="text-lg font-medium text-white mb-4">Configuration</h2>
          <div className="space-y-4">
            
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-300">Server Port</label>
              <input 
                type="number" 
                value={config.port}
                onChange={(e) => setConfig({...config, port: e.target.value})}
                className="ha-input w-full md:w-1/2" 
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-300">Log Level</label>
              <select 
                value={config.logLevel}
                onChange={(e) => setConfig({...config, logLevel: e.target.value})}
                className="ha-input w-full md:w-1/2"
              >
                <option value="debug">Debug</option>
                <option value="info">Info</option>
                <option value="warn">Warning</option>
                <option value="error">Error</option>
              </select>
            </div>

            <div className="flex items-center justify-between py-2 w-full md:w-1/2">
              <label className="text-sm font-medium text-gray-300">Start on boot</label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={config.autoStart}
                  onChange={(e) => setConfig({...config, autoStart: e.target.checked})}
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--color-primary)]"></div>
              </label>
            </div>

          </div>
          
          <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex justify-end">
            <button onClick={handleSave} className="ha-btn-primary">
              Save Configuration
            </button>
          </div>
        </div>

        {/* Logs Card */}
        <div className="ha-card p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-white">System Logs</h2>
            <button className="text-sm text-[var(--color-primary)] hover:underline">Refresh</button>
          </div>
          <div className="bg-[#0f0f11] p-4 rounded-lg font-mono text-xs text-gray-400 h-48 overflow-y-auto border border-[var(--color-border)]">
            <p className="text-green-400">[INFO] Minimal Add-on starting up...</p>
            <p className="text-green-400">[INFO] Loading configuration...</p>
            <p className="text-green-400">[INFO] Server listening on port {config.port}</p>
            <p className="text-gray-500">Waiting for requests...</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
