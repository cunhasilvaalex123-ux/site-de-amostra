#!/bin/bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null; then echo "Instale o Node.js em https://nodejs.org e abra de novo."; open https://nodejs.org; read; exit; fi
OPEN_BROWSER=1 node server.js
