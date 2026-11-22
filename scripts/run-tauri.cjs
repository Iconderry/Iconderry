const os = require('os');
const path = require('path');
const fs = require('fs');
const { spawnSync } = require('child_process');

// Ensure Cargo bin is in PATH
const cargoBin = path.join(os.homedir(), '.cargo', 'bin');
const env = { ...process.env };
if (!env.PATH.includes(cargoBin)) {
  env.PATH = cargoBin + path.delimiter + env.PATH;
}

const args = process.argv.slice(2);
const cliPath = path.join(__dirname, '..', 'node_modules', '@tauri-apps', 'cli', 'tauri.js');

const res = spawnSync(process.execPath, [cliPath, ...args], {
  env,
  stdio: 'inherit',
});

if (args.includes('build') && (res.status === 0 || res.status === null)) {
  const rootDir = path.join(__dirname, '..');
  const releaseDir = path.join(rootDir, 'src-tauri', 'target', 'release');
  const appExe = path.join(releaseDir, 'app.exe');
  const targetExe = path.join(rootDir, 'Vectorderry-Native.exe');
  const rootExe = path.join(rootDir, 'Vectorderry.exe');
  
  const setupExe = path.join(releaseDir, 'bundle', 'nsis', 'Vectorderry_1.0.0_x64-setup.exe');
  const targetSetup = path.join(rootDir, 'Vectorderry-Native-Setup.exe');

  try {
    if (fs.existsSync(appExe)) {
      fs.copyFileSync(appExe, targetExe);
      fs.copyFileSync(appExe, rootExe);
      console.log('✓ Updated root Vectorderry-Native.exe & Vectorderry.exe');
    }
    if (fs.existsSync(setupExe)) {
      fs.copyFileSync(setupExe, targetSetup);
      console.log('✓ Updated root Vectorderry-Native-Setup.exe');
    }
  } catch (err) {
    console.error('Failed to copy native binaries to root:', err.message);
  }
}

process.exit(res.status ?? 0);
