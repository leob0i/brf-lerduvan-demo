#!/bin/zsh -l
cd "$(dirname "$0")" || exit 1
if ! command -v npm >/dev/null; then echo "Node.js puuttuu. Asenna se osoitteesta nodejs.org ja yritä uudelleen."; read -k1; exit 1; fi
[ -d node_modules ] || npm install || { echo "Asennus epäonnistui."; read -k1; exit 1; }
(sleep 4; open "http://localhost:3000/sv") &
npm run dev
