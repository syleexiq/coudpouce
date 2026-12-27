@echo off
rem Double-cliquez ce fichier : l'atelier s'ouvre à gauche, Vinted à droite.
start "" /min powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%~dp0Atelier-Vinted.ps1"
