# Contributing to LifeOS

Contributions are welcome — the roadmap items (Zustand migration, React Navigation, SQLite) are the highest-impact places to help, but bug fixes are welcome too.

## How to contribute

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes with a clear message in English.
4. Open a Pull Request describing what changed and how it was tested.

For bugs or feature ideas, open an [Issue](https://github.com/mirconegri/LifeOsApp/issues).

## Guidelines

- This is an Android-first, local-first app: no backend, no account, no network calls at runtime. Do not add a cloud dependency or an account system.
- All user data is stored on-device via AsyncStorage under keys prefixed with `lifeos_`. Keep it that way unless you are working on the tracked SQLite migration.
- Follow the existing design tokens — `M3` roles and `MODULE_TONES` in `src/config/colors.js`, `SHAPE`, `SPACING`, `SPRING` in `src/config/designSystem.js` — instead of hard-coding colors, radii, or spacing in screens.
- Animations run on the UI thread via Reanimated shared values; do not put continuous values (scroll, nav visibility, progress) in React state.
- Before opening a PR, run the honest gates from the README: `expo-doctor`, `expo install --check`, and `expo export`.
- Screenshots in `assets/` are referenced by the README — if you change a screen's look, update the matching screenshot.
