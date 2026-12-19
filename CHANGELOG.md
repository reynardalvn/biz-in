# Changelog

All notable changes to Biz.in will be documented in this file.

## [0.5.0] - 2026-12-19

### Added
- Background music: two original tracks, Steady Pulse and Steady Chart, included in the web, Windows and Android builds, with a Mix option that alternates both
- Interface sound effects for clicks, tabs, checkboxes and error alerts (Kenney Interface Sounds, CC0 1.0)
- Sound & music settings: track choice, music and effects volume, separate mute toggles, where music plays, pause-with-simulation option, Test sound button and live music status
- Speaker mute button in the top bar and on the start screen
- Smart playback: music starts after the first click or tap, fades smoothly, pauses when the simulation is paused or the window is hidden, and resumes where it left off

### Changed
- Version 0.5.0 beta. Save format unchanged (v3); audio preferences are stored on the device separately from saves

### Notes
- License for the CC0 sound effects ships with the game at `audio/sfx/LICENSE-Kenney-Interface-Sounds.txt`

## [0.4.0] - 2026-12-19

### Added
- Rust simulation engine compiled to WebAssembly, shared by the web, Windows and Android builds
- WASM adapter with a transactional command contract (a rejected command never changes the game)

### Changed
- The TypeScript engine is now the automatic fallback instead of the primary simulation
- Windows portable exe and Android APK rebuilt for 0.4.0

### Fixed
- Closing a facility with no equipment shows $0 instead of $-0

### Notes
- Save compatibility is unchanged (v3): existing saves keep working
- Parity verified against the TypeScript reference with 365-day differential runs

## [0.2.0-beta.1] - 2026-12-18

### Added
- Initial public release of Biz.in business management simulation game
- Core gameplay loop: industry/country selection, financial management, sandbox progression
- GUI-based dashboards, tables, charts, and reports
- Single-player real-time mode with pause and adjustable speed
- Starting choices: industry and country selection
- Open-ended sandbox with milestones and quests
- Daily quest system
- Staff quest progress tracking (bug fix: uses totalStaff(state))
- Bank/loan/property/budget/forecast/money-owed/ratios systems
- Versioning system: V2 beta expansion & finance features
- 25/25 tests passing, build passes

### Changed
- Renamed existing `biz-in` repo to `biz-in-dev` (keeps all code, commits, design docs)
- Created new private `biz-in` repo as game hub (README + proprietary LICENSE only, no source)
- GitHub OAuth connection established (reynardalvn account verified with 47 available actions)
- Local project relinked to new remote `biz-in-dev`

### Fixed
- Staff quest progress calculation now uses `totalStaff(state)` instead of incorrect reference

### Security
- Proprietary license: "All rights reserved", custom EULA

## [0.3.0-beta.11] - Version 2.5 gap batch: R&D, rivals, insurance, restructuring and profile (beta)

### Added
- **R&D Lab** (new Business screen): five research tracks with three levels each — Production technology (factory output +7% per level), Machine care (wear −15%, service cost −12%), Logistics (supplier prices −2.5%, deliveries 1 day faster at level 3), Marketing methods (+10% effectiveness) and Quality control (store demand +3.5%). One project runs at a time, paid upfront as a separate R&D expense; cancelling gives no refund.
- **Custom products:** finished products can be developed to grade 2 with custom names; each grade raises the reference price 15% and store appeal 12%, using a new development cost and time per grade.
- **Deeper rivals:** each competitor now has previous-month share for trend, price posture (discount / market / premium), R&D strength, outlet count and a monthly latest move. Rivals cut prices, launch products, open outlets, win contracts or invest in research at month end, and influence customer traffic through price and R&D strength. Market & news shows the new rivals table.
- **Insurance** in Bank & loans: Property & equipment cover (fire, storm, burst pipe and burglary losses after a $500 deductible) and Business interruption cover (daily benefit for forced closures). Monthly premiums are charged at month end and shown on the cash calendar; claims arrive as cash and appear in the insurance record. New incidents: fires, machinery breakdowns, burglaries (finished goods only, capped around $20,000), and 2–3 day forced closures at stores and factories.
- **Creditor protection (restructuring):** too many days of negative cash now starts a 60-day rescue window instead of instant bankruptcy. Loan principal and late fees pause, interest still accrues, R&D and new insurance freeze; keep cash at zero or above for 7 days in a row to recover. Negotiate a one-time 12-month loan extension to lower payments, or choose to declare bankruptcy via a confirmation modal. A banner shows days left and the recovery streak on every screen, with full controls in Bank & loans.
- **Fuller Company profile:** identity and status, balance-sheet detail, trailing 12-month performance, health ratios, reputation and marketing, sites, properties, products and services, suppliers and contracts, recent monthly results with a sparkline, and an estimated valuation (book equity + 3 × trailing profit, labelled as a rough guide).
- New milestones and quests (first R&D project, custom product, first insurance policy, claim paid, restructuring survived, run the lab), plus glossary entries for R&D, custom products, rivals, premiums, claims, deductible, restructuring, loan extension and valuation.
- Advisor and tutorial mention R&D, insurance, rival pressure and creditor protection.
- **Windows desktop app:** `npm run desktop:exe` builds a standalone portable `Biz.in-<version>-portable.exe` (Electron window, application icon, saves stored in `%APPDATA%\Biz.in`); the browser version is unchanged.
- **Phone-ready UI:** phones get a tap-to-open navigation drawer, a compact three-row top bar (menu/date/cash, speed, income), single-column cards, touch-sized buttons and inputs, and safe-area padding. Wide store, inventory, supplier, market and company tables stay inside cards and scroll horizontally instead of being clipped.
- **Android app:** Capacitor wrapper in `android/` (app id `design.bizin.game`, version `0.3.0-beta.11`, min Android 8.0) with the Biz.in icon, branded splash screen, theme-synced status bar and `adjustResize` keyboard handling. `npm run android:apk` builds a debug-signed APK; scripts are `android:sync` and `android:apk`.
- **Shareholders & dividends (Version 3, first slice):** Investors hold shares in your company. The Company screen shows share price (derived from estimated valuation ÷ shares outstanding), shares outstanding, and cumulative dividends paid. In Bank & loans, you can pay dividends from cash on hand (≥$1,000); the payment reduces cash and increases the cumulative dividends total. Share price moves as valuation changes from profits and R&D.

### Changed
- Activity feed and news report research completions, rival moves, incidents, insurance payouts and restructuring events.
- Month-end cash calendar shows interest-only loan payments during creditor protection (principal paused) and insurance premiums; cash forecast pauses principal during protection.
- Save format is now v3 and automatically fills new fields for older beta saves (research, insurance, restructuring, rival attributes and facility closures).

### Fixed
- Store and factory closures now both halt operations and qualify for interruption-cover benefits.
- Insurance theft losses are limited to finished goods with a $20,000 cap, keeping premiums meaningful.

### Security
- Proprietary license: "All rights reserved", custom EULA
- No open source license - all content, code, artwork, and assets are proprietary and confidential
