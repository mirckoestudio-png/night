#!/usr/bin/env bash
# inicio.sh — se ejecuta al empezar cada sesión de Claude Code en este repositorio
# (lo configura .claude/settings.json, evento SessionStart).
# 1. Activa el guardián de privacidad (.githooks/pre-commit) para los commits.
# 2. Le pasa a Claude la agenda de hoy: tema del plan y tarjetas para repasar.
# Nunca falla: si algo no anda, la sesión empieza igual.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" 2>/dev/null || exit 0
git config core.hooksPath .githooks 2>/dev/null
if command -v node >/dev/null 2>&1; then
  node .claude/hooks/agenda.js 2>/dev/null
fi
exit 0
