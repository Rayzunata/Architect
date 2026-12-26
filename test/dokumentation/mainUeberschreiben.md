

Deine Schritt-für-Schritt-Anleitung
Angenommen, dein aktueller Branch heißt development.

1. Entwicklungsbranch sichern und pushen


bash
git checkout development
git add .
git commit -m "Save current development state"
git push origin development
Falls bereits alles committed ist, kannst du diesen Schritt überspringen.

2. Backup des bisherigen Main erstellen


bash
git branch backup-main main
git push origin backup-main
Damit kannst du jederzeit auf deinen alten Main-Stand zurückgreifen.

3. Main auf den Entwicklungsstand setzen


bash
git branch -f main development
4. Neuen Main auf GitHub pushen


bash
git push origin main --force-with-lease
5. Kontrolle


bash
git checkout main
git status
Jetzt kannst du dein Projekt ganz normal über VS Code öffnen und testen.

So sieht dein GitHub danach aus
Branch

Inhalt

main

Neuer
Stand
 Exakt dein bisheriger Development-Branch

development

Bleibt unverändert bestehen

backup-main

Alter Main-Stand als Sicherheitskopie

