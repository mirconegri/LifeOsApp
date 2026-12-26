# LifeOS

[![React Native](https://img.shields.io/badge/React_Native-0.88.2-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![Status](https://img.shields.io/badge/Status-In_Development-orange?style=for-the-badge)]()
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![Orion Store](https://img.shields.io/badge/Get_it_on-Orion_Store-8A2BE2?style=for-the-badge)](https://rookieenough.github.io/Orion-Data/redirect.html?id=lifeos)

> **[Visit the project website](https://lifeosapp.mirconegri.com)**

A personal life management app for Android. One place for university exams, finances, tasks, groceries, goals, notes, and links — everything stored locally on-device, with no account, no backend, and no subscription required.

Built out of frustration with having a different app for every life domain — one for tasks, one for finances, one for university grades — each with its own data model, notification system, and sync requirement. LifeOS consolidates everything into a single local-first app where all data is owned by the user and nothing leaves the device.

## Table of Contents

- [Preview](#preview)
- [Features](#features)
- [Known Issues](#known-issues)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Design Decisions](#design-decisions)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Configuration and Environment](#configuration-and-environment)
- [Roadmap](#roadmap)
- [Changelog](#changelog)
- [Contributing](#contributing)
- [License](#license)

## Preview

[![LifeOS launch video](assets/brag.jpg)](assets/brag.mp4)

| ![Onboarding](assets/name.png) | ![Degree Setup](assets/uni_selection.png) | ![Priorities](assets/what_matters.png) |
|:--:|:--:|:--:|
| **Onboarding — Your Name** | **Onboarding — Degree Setup** | **Onboarding — What Matters Most** |

| ![All Set](assets/all_set.png) | ![Home](assets/home.png) |
|:--:|:--:|
| **Onboarding — All Set** | **Home Dashboard** |

| ![University](assets/uni.png) | ![Tasks](assets/tasks.png) |
|:--:|:--:|
| **University and Exams** | **Tasks** *(incl. recurring habits)* |

| ![Finances](assets/finances.png) | ![Statistics](assets/stats.png) |
|:--:|:--:|
| **Finance Tracker** | **Statistics** |

| ![Modules](assets/modules.png) | ![Settings](assets/settings.png) |
|:--:|:--:|
| **Modules** | **Settings** |

## Features

### Home Dashboard

- Focus hero pager (`HeroPager`) — snapping cards for the next exam (name, days left, current average), tasks done/total with a circular progress indicator, current balance, and logged study days/hours; only cards that actually have data are shown, with an empty state and an "Add a task" shortcut when there is nothing to focus on yet
- Overdue banner — appears when incomplete tasks are past their date, linking straight to Tasks
- Up next rail — up to 6 closest upcoming exams as tonal cards with credits and days left
- Tasks — the 6 most urgent incomplete one-time tasks (dated first, earliest date first; undated last), each with an inline checkbox that toggles completion without leaving Home, plus a "+N more pending tasks" row when more remain
- Quick Links — horizontal tiles for up to 6 starred links from the Links section
- Browse modules grid — Groceries, Goals, Notes and Links tiles with item counts; sections switched off in Settings disappear from Home entirely
- Fixed, designed layout — Home sections are not drag-to-reorder (reordering lives on Tasks, Notes and Links); section headers link to their full screen, the header brand opens Modules and the avatar opens Settings
- Date and degree-course chip under the header; first-use tip bubbles, one at a time, dismissable

### University and Exams

- Full exam CRUD — add, edit, and delete exams at any status (to start / preparing / passed); the list is grouped preparing first, then to start, then passed
- Exam form requires name, credits (3–15 CFU), and a precise date via a shared calendar picker — upcoming exams accept dates from tomorrow up to 5 years ahead, passed exams from today back up to 5 years
- Passed exams require an achieved grade; unpassed exams accept an optional expected grade
- Grades use an 18–30L typeahead selector — typing narrows the list (e.g. "3" returns `30` and `30L`)
- Preparing exams show a preparation percentage over a 30-day window (100% on the exam day) and the days left
- Credits ring showing CFU earned as a percentage of the degree total set at onboarding, beside a stat row: Credits earned/total, Arithmetic Average, and Predicted degree grade — with exams passed this year and the Weighted Average below
- When expected grades are entered, a projected line adds the arithmetic and weighted averages those grades would produce
- Grade Simulator — enter a hypothetical grade and CFU (validated to 3–15, with a hint naming what is missing) to preview the new arithmetic and weighted averages, their deltas, and the estimated degree grade out of 110

### Tasks

- Unified task and habit manager in a single Microsoft To Do-style screen
- Sections: Today, Upcoming, Habits, No Date
- Pinned bottom composer for quick entry without opening a modal
- Recurring habits keep a 7-day dot history and streak counter
- Edit any item via a pencil icon
- Drag-to-reorder within each section

### Finances

- Income and expense entries with date, amount, and category
- Date picker with a Today shortcut for quick entry
- Edit transactions via a pencil icon
- Overview stats: balance, total income, total expenses
- 6-month balance bar chart

### Statistics

- Overview cards: completed tasks, passed exams (passed/total), best habit streak, and study days with total study hours
- Task completion chart — last 7 days
- Grade trend chart — last 8 passed exams in chronological order
- University predictions: passed-exam share, weighted average out of 30, and degree grade projection out of 110
- Spending breakdown by category — last 30 days, with the total spent
- Study heatmap — last 12 weeks of stored study-day data, shaded by hours per day
- Habit streak leaderboard — top 5
- Blocks belonging to a section switched off in Settings are hidden, so Stats never shows numbers from a hidden module

### Groceries

- Checklist with category tags: supermarket, pharmacy, home, other
- Filter by all, to buy, or completed

### Goals

- Numeric progress goals with a title, optional description, labeled target and current-progress fields (progress is clamped between 0 and the target)
- Categories (Study, Sport, Finance, Health, Personal, Work) and priority levels (low / medium / high)
- Optional deadline via the shared date picker — any date is accepted, with no year cap
- Filters: All, Active, Completed, Expired, with active/completed counts
- Wavy progress bar with percentage, inline stepper, direct numeric input, and a Complete button
- Editable and deletable after creation

### Notes

- Editable title and free-text content
- Tag autocomplete: a dropdown of previously used tags appears while typing and dismisses on confirm — tags become purple chips, keyboard stays open for the next tag
- Tags are single-word and lowercase only

### Links

- Save URLs with a name and emoji icon
- Editable via a pencil icon
- Star up to 6 links to surface them on the Home Quick Links grid

### Onboarding

- First-launch flow in five steps: welcome, name, university, priorities, done — with a morphing blob hero that changes shape per step and back navigation
- Name is required; the university step requires a degree course (free text), a year (1–5), and a degree type — Bachelor (180 credits), Master (120 credits) or Single cycle (300 credits); there is no custom credit total
- The priorities step asks what matters most (Graduate, Manage money, Build habits, Study better, Organized groceries, Take notes) and requires at least one selection
- Dark splash screen (`#0a0a0f`) on load

### General

- Fully in English throughout, including all displayed dates
- Every list-based screen includes a Clear All action to wipe demo data and start fresh
- Ships with realistic pre-seeded demo data across every section so the app looks used from first launch
- Optional sections can be switched off in Settings without deleting their data; Home and Stats always stay reachable
- Backup export/import in Settings: everything exports to a readable JSON file (shared via the system share sheet); imports are schema-validated (5 MB cap, allow-listed keys, shape-checked values) and can replace or merge by id; a separate delete-all action wipes every `lifeos_` key after confirmation

## Known Issues

Open as of the Material 3 Expressive redesign:

- The global search pill is presentational only; working search is a later phase
- Home's task checkbox is nested inside the row pressable — verify the checkbox responds without also opening Tasks on every device
- Drag-to-reorder row heights on the Tasks screen are tuned by eye and may need a device-specific nudge
- `BarChart` replays its grow-in animation whenever its data changes
- Global state is still held in a monolithic `App.js` — the Zustand migration is the first roadmap item
- Onboarding collects the current year and priority selections, but `App.js` persists only name, course and total credits — year and priorities are not stored or used after the flow yet
- The study-timer logic in `App.js` (start/stop accumulating into the heatmap) is not exposed by any screen, so the Stats heatmap currently reflects stored or imported study data rather than sessions logged in-app
- `@react-navigation/*`, `react-native-screens` and `expo-blur` are installed but not imported anywhere; navigation is hand-rolled and surfaces are solid tonal
- No automated tests, lint or typecheck scripts yet; the honest gates are `expo-doctor`, `expo install --check` and `expo export`

Resolved by the redesign: the drawer/status-bar overlap, the Android back button closing the app, the Grade Selector tap-to-confirm bug, the composer being covered by the keyboard, and Home's unreliable drag-to-reorder (the dashboard is now a fixed, designed layout).

## Tech Stack

| Dependency | Version | Notes |
|---|---|---|
| React Native | 0.88.2 | |
| React | 19.3.0 | |
| Expo SDK | 58 | |
| react-native-reanimated | 4.7.x | Every animation runs on the UI thread through shared values/worklets |
| react-native-svg | 15.12.1 | Scalloped blob shapes, wavy progress indicators, gradients |
| expo-font + @expo-google-fonts/space-grotesk | 14.0.x / 0.4.x | Space Grotesk 400/500/600/700, loaded behind the first-paint gate |
| expo-haptics | 15.0.8 | Press ticks; lazily required with a `Vibration` fallback for old dev clients |
| expo-blur | 15.0.8 | Still installed but no longer imported: the redesign uses solid tonal surfaces only |
| react-native-safe-area-context | 5.6.x | Edge-to-edge insets for screens, modals and the floating nav |
| react-native-gesture-handler | 2.28.x | Drag-to-reorder gestures on Tasks, Notes and Links |
| react-native-worklets | 0.13.3 | Worklet runtime required by Reanimated 4 |
| lucide-react-native | 1.57.x | Icons, funnelled through `src/components/Icon.js` |
| AsyncStorage | 2.2.0 | Sole persistence layer — SQLite migration is a tracked roadmap item |
| expo-document-picker + expo-file-system + expo-sharing | 14.0.x / 19.0.x / 14.0.x | Backup export/import in Settings (`src/data/backup.js`) |
| expo-constants | 18.0.x | Reads the shipped version from the Expo config (Settings, backup files) |
| expo-dev-client | 6.0.x | Development builds for the `development` EAS profile |
| expo-asset, expo-linking, expo-splash-screen, expo-status-bar, expo-system-ui, expo-web-browser | SDK 58 | Expo runtime modules and config plugins declared in `app.config.js` |
| @react-navigation/native + bottom-tabs, react-native-screens | 7.0.x / 4.16.x | Installed but not yet imported — navigation is still hand-rolled (see Roadmap) |
| babel-preset-expo | 54.0.x | Babel preset (`babel.config.js`); TypeScript 5.9 is a dev-only dependency |
| New Architecture | — | `newArchEnabled: true` in `app.config.js` |

## Architecture

All data lives on-device via AsyncStorage under a `lifeos_` key prefix. No backend, no authentication, no network calls at runtime.

### Screens

| Screen | Notes |
|---|---|
| `OnboardingScreen` | First-launch: name, degree, year, credit total; morphing blob hero |
| `HomeScreen` | Focus hero pager, overdue banner, exam rail, task group, quick links, module grid |
| `ModulesScreen` | Secondary modules as a blob grid; Settings and the dev kit live here too |
| `UniScreen` | Credits ring, stat row, grouped exams, Grade Simulator |
| `JournalScreen` | Unified tasks and habits — presented in the UI as Tasks |
| `FinancesScreen` | Balance hero, monthly chart, date-grouped transactions |
| `StatsScreen` | Cross-section analytics, tonal charts |
| `GroceriesScreen` | Shopping checklist |
| `GoalsScreen` | Numeric progress goals |
| `NotesScreen` | Notes with tags |
| `LinksScreen` | Bookmarks with star and reorder |
| `SettingsScreen` | Full-screen modal: module switches, backup export/import, version |

### Key Components

| Component | Purpose |
|---|---|
| `FloatingNav` | Detached M3 nav pill; hides on scroll-down via shared values (the only shadow in the app) |
| `AppScrollView` | Screen-level Reanimated scroll view: safe-area padding, nav reservation, scroll signals |
| `HeroPager` / `HeroCard` | Snapping focus cards with blob drift, scale, dots and timed advance |
| `WavyProgress` | Linear/circular sine progress; at most three animate at once |
| `Blob` / `MorphBlob` | Polar scalloped shapes morphing on the UI thread |
| `GroupItem` | Tonal grouped row with 20/4 corner morphing |
| `SpringPressable` | Press squash + haptic; replaces every `TouchableOpacity` |
| `DraggableList` | Long-press reorder, still used by Tasks, Notes and Links |
| `GradeSelector` | 18–30L grade picker with typeahead and deferred blur |
| `DatePicker` | Shared calendar picker with context-specific date constraints |
| `TagInput` | Chip input with autocomplete against existing Notes tags |
| `Dialog` / `CustomAlert` | Shared dialog primitive; `CustomAlert` keeps its `config` API |
| `BarChart` | Dependency-free tonal bar chart with a slow-spring grow-in |

### Key Patterns

- `localDateKey(d)` — timezone-safe `YYYY-MM-DD` formatter. Avoids `toISOString()`, which converts to UTC before formatting and produces off-by-one date errors in UTC+ timezones including Italy (UTC+1/+2)
- `usePersist(key, setter)` in `App.js` — wraps the seven collection setters handed to screens (exams, finances, groceries, goals, notes, journal, links) so their updates auto-save to AsyncStorage; profile fields, module switches, tips and the heatmap are saved with explicit `saveJSON` calls
- Tokens, not values — `M3` roles, `MODULE_TONES` tonal pairs and `tonal(hex)` in `src/config/colors.js`; `TEXT` role styles in `src/ui/type.js` (family-per-weight, because Android ignores `fontWeight` with custom fonts); `SHAPE`, `SPACING`, `SPRING` in `src/config/designSystem.js`
- UI-thread motion — scroll position, nav visibility, progress and blob morphs never pass through React state; they are shared values consumed by `useAnimatedStyle` / `useAnimatedProps`
- Reduce Motion — Reanimated's `useReducedMotion()` turns springs into snaps, flattens the wave and disables the hero auto-advance

## Design Decisions

**Why Material 3 Expressive with tonal depth?** The previous look used 1 px hairline borders, card shadows and translucent "glass" to separate surfaces. On Android `BlurView` never actually blurred (it renders as a flat tint before SDK 55), and hairlines read as clutter. The redesign uses M3's tonal surface ladder (`surfaceContainerLow` to `surfaceContainerHighest`), large radii, scalloped shapes and wavy progress instead: depth comes from colour layering, and the only shadow in the app is the floating nav pill. Motion is Reanimated-only, on the UI thread, honouring Reduce Motion.

**Why AsyncStorage instead of SQLite?** AsyncStorage was chosen to minimize native build complexity during the prototyping phase — it requires no native module compilation, works out of the box with Expo Go, and is sufficient for the current data volume (at most a few hundred records per section). The tradeoff is a flat key-value model that makes relational queries verbose. Migrating to `expo-sqlite` is a tracked roadmap item for when the data model stabilizes.

**Why hand-rolled navigation instead of React Navigation?** The screen switcher is still `useState` + `goToScreen` + a history stack for the Android back button, with a floating nav instead of the old drawer. It was built quickly to validate the feature set before committing to an architectural pattern; React Navigation adoption is planned once the Zustand migration is complete, so global state doesn't need to be threaded through a navigation context simultaneously with a persistence refactor.

**Why pre-seed demo data instead of an empty state?** An empty app on first launch creates a poor first impression — every section shows a blank screen with no indication of what it will look like when used. Pre-seeded data with realistic entries communicates the value of each section immediately and lets users evaluate the app before committing to entering their own data. A Clear All action on every screen ensures the demo data is never in the way.

**Why a monolithic `App.js` for global state?** The current approach of holding all screen-level state in `App.js` was the simplest way to share data across screens without a state management library. It is also the biggest architectural liability — 11+ pieces of state in one component means every small update triggers a re-render of the entire tree. The redesign keeps every continuous value (scroll, nav visibility, progress) out of that tree via shared values, but the full fix is the Zustand migration.

## Project Structure

```
LifeOS/
├── App.js                        # Root — screen history, global state, fonts, shell
├── app.config.js                 # Expo config (package: com.mylifeos.app, version 1.3.0)
├── eas.json                      # EAS Build profiles (development / preview / production, all APK)
├── babel.config.js               # babel-preset-expo
├── metro.config.js               # Metro bundler config
├── package.json                  # Dependencies and scripts (version kept in sync with app.config.js)
├── package-lock.json
├── CONTRIBUTING.md
├── LICENSE                       # MIT
├── assets/                       # App icon, splash, launch video, and screenshots used in this README
├── src/
│   ├── config/
│   │   ├── colors.js             # M3 roles, legacy aliases, module tones, tonal()
│   │   ├── designSystem.js       # SPACING, SHAPE, TEXT sizes, SPRING, legacy aliases
│   │   ├── modules.js            # Optional-module switches
│   │   └── nav.js                # Screen registry and floating-nav config
│   ├── data/
│   │   ├── helpers.js            # localDateKey, gradeWeight, calculateAverages, …
│   │   ├── backup.js             # JSON export / import / clear-all
│   │   ├── seedData.js           # Pre-seeded demo data, date-relative and deterministic
│   │   └── storage.js            # loadJSON / saveJSON wrappers around AsyncStorage
│   ├── ui/                       # M3 primitives — AppScrollView, Blob/MorphBlob, Chip,
│   │                             # CtaButton, DevKit, Dialog, EmptyState, FloatingNav,
│   │                             # GroupItem, HeroPager, IconButton, Reveal, ScreenHeader,
│   │                             # SearchPill, SectionTitle, SpringPressable, StatRow,
│   │                             # TonalIcon, WavyProgress, haptics, scrollState, type
│   ├── components/               # Legacy-shape components now on the new tokens —
│   │                             # BarChart, Card, CustomAlert, DatePicker, DraggableList,
│   │                             # FadeSlideIn, GradeSelector, Icon, Pill, StatCard,
│   │                             # TagInput, TipBubble
│   └── screens/                  # One file per screen — see Architecture table above
└── .github/
    ├── release-drafter.yml       # Release-notes drafting config
    └── workflows/                # codeql, dependency-review, pr-checks, preview (EAS Update
                                  # on PRs), production (APK on v* tags), release-drafter
```

## Getting Started

### Prerequisites

- Node.js and npm (CI builds with Node 24)
- [Expo Go](https://expo.dev/go) for SDK 58 on an Android device, or an Android emulator
- For EAS builds: the EAS CLI (`npm install -g eas-cli`) and an Expo account — `eas.json` requires CLI `>= 5.0.0`

### Installation

```bash
git clone https://github.com/mirconegri/LifeOsApp.git
cd LifeOsApp
npm install
```

## Usage

### Development

```bash
npx expo start -c
```

Scan the QR code with Expo Go on Android. The `-c` flag clears the Metro cache — run with it after any dependency change or if the app hangs on first load.

### Building for internal testing

```bash
eas build --platform android --profile preview
```

Produces an installable `.apk`. The `development` profile builds a development-client APK, and the `production` profile also builds an `.apk` (`buildType: "apk"` in `eas.json`): pushing a `v*` tag runs the production workflow, which builds that APK on EAS and verifies the download is an Android package.

Google Play requires an `.aab` (App Bundle) for new submissions, so a Play Store release would mean switching the `production` profile to `app-bundle` and updating the production workflow to match. That switch is a maintainer decision and has not been made; Play Store publication is deferred until the architecture items in the Roadmap are addressed.

## Configuration and Environment

No `.env` file and no API keys required. Configuration lives in two files:

| File | Purpose |
|---|---|
| `app.config.js` | Expo metadata — app name, Android package `com.mylifeos.app`, version `1.3.0` (Android `versionCode` 3), EAS project ID; this version is what Settings and backup files report |
| `eas.json` | EAS Build profiles — `development` (dev-client APK), `preview` (APK) and `production` (APK) |
| `package.json` | Dependency manifest; its `version` is kept in sync with `app.config.js` (currently `1.3.0`) |

All user data is persisted via AsyncStorage under keys prefixed with `lifeos_`, entirely on-device.

## Roadmap

The following are explicitly planned and not yet implemented. Play Store publication is intentionally deferred until items 1–3 are addressed:

1. **Migrate global state to Zustand** — remove the 11+ state pieces from `App.js` to eliminate full-tree re-renders on every update
2. **Adopt React Navigation** (Bottom Tabs + Drawer) — replaces the hand-rolled `useState` navigator; the `@react-navigation/*` packages are already installed but not yet imported, and the Android back button is already handled by the current history stack
3. **Migrate from AsyncStorage to `expo-sqlite`** — enables relational queries at scale; JSON export and import already ship in Settings
4. **Encrypted backups** — the export is plain JSON by design; a password-protected variant would need a key derivation step
5. **Home screen widgets** — quick-add expense, quick-add task, and university status at a glance without opening the app
6. **Ad banners** — once the architecture items above are stable

## Changelog

| Version | Date | Highlights |
|---|---|---|
| `v1.3` | Dec 2026 | Expo SDK 58 upgrade (React Native 0.88); text contrast fix: task titles and stat labels rendered without a colour are readable again, and secondary text no longer uses the border-only outline role |
| `v1.2` | Oct 2026 | Local-first release: Firebase and all cloud sign-in removed, every optional section can be switched off without touching its data, and all data exports to and imports from a readable JSON file. Material 3 Expressive redesign: tonal surfaces, floating nav, focus hero pager, credits ring, fixed Home layout; study heatmap present in Stats (last 12 weeks) |
| `v1.1.2` | Sept 2026 | Drag-to-reorder and Grade Simulator fixes (in progress); drawer safe-area padding adjustments |
| `v1.1.1` | Aug 2026 | Left-side drawer redesign, full English localization, per-screen Clear All action, black splash screen, Study Heatmap removed from Stats |
| `v1.1` | Jul 2026 | Pre-seeded demo data, onboarding credit/year presets, architecture audit — React Navigation / SQLite / cloud-sync roadmap defined |
| `v1.0.4` | Jun 2026 | Microsoft To Do-style Tasks screen, Habits merged into Tasks, Stats replaces Habits in bottom nav, dark visual redesign |
| `v1.0.3` | May 2026 | Goals, Links, Notes, and Habits made editable; tag autocomplete; Study section removed; drag-to-reorder rolled out app-wide |
| `v1.0.2` | Apr 2026 | Calendar exam dates, 18–30L grade picker, working exam Edit, Grade Simulator, shared date picker, mandatory field validation |
| `v1.0.1` | Apr 2026 | Exam progress bar, CFU fields, Credits Progress bar, drawer safe-area fix, Links text-visibility fix |
| `v1.0` | Mar 2026 | Onboarding flow, study timer removed, Quick Links widget on Home, custom delete dialogs, first-launch tips |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to contribute.

Maintained by **Mirco Negri** — Computer Science @ UniTrento.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
