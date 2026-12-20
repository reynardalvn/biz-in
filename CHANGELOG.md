# Changelog

All notable changes to Biz.in will be documented in this file.

## [0.6.3] - 2026-12-20

### Added
- Intercompany agreements: charge service fees or rent, or lend between the parent and subsidiaries or between subsidiaries. Each month the charging company books income and the paying company books expense; loan agreements charge interest
- Consolidated statements: the Corporate group screen reports each company's standalone results plus a consolidated income statement and balance sheet. Internal charges cancel out, and outside holders' share of a partly owned subsidiary's net profit and net assets is shown as minority interest
- Minority stakes: sell part of a subsidiary (keeping at least 51%) or buy the stake back at its share of the subsidiary's value
- Merging subsidiaries: a wholly owned subsidiary can absorb another, taking its sites, kept profit and agreements
- Acquisitions: three local businesses for sale each day with a price, estimated profit and risk. Pay $2,500 for due diligence to reveal a hidden issue, or buy the business as a new wholly owned subsidiary

### Changed
- Selling a partly owned subsidiary pays the parent only its ownership share of the offer
- Version 0.6.3. Save format unchanged (v3); web, Windows and Android builds updated

### Fixed
- Selling or dissolving a subsidiary ends its intercompany agreements
- Minority interest shares a subsidiary's net profit after its intercompany charges
- Buying a stake in a subsidiary with no value is refused, and a partly owned subsidiary cannot be dissolved or have its sites moved until the outside holders are bought out

## [0.6.2] - 2026-12-20

### Added
- Sell a subsidiary: the Corporate group screen sells a whole subsidiary. The buyer takes its sites and staff and pays cash based on book value and the unit's monthly profit (at least 60% of book value, or book value plus three times the monthly profit), booked with the gain or loss

### Changed
- Version 0.6.2. Save format unchanged (v3); web, Windows and Android builds updated
## [0.6.1] - 2026-12-20

### Added
- Subsidiary results: stores track their real sales this month and factories their material cost, and the Corporate group screen shows revenue, materials, wages, rent, utilities and profit for the parent company and every subsidiary

### Changed
- Version 0.6.1. Save format unchanged (v3); web, Windows and Android builds updated
## [0.6.0] - 2026-12-20

### Added
- Shareholders and ownership: the Company screen lists every holder with their shares and percentage, and outside investors arrive as named firms with their own personality (growth, income or cautious) and mood
- Raise capital: issue new shares to investors at the share price; the founder must keep at least 51%
- Go public (IPO) once the estimated valuation reaches $150,000: sells 20% more shares to the public and lists the company
- Corporate group screen: create and dissolve subsidiaries and assign sites to them or back to the parent company
- Dividends are split between all holders in proportion to their shares; your founder share is your personal money
- Unhappy investors refuse to buy new shares, and the Business Advisor explains why

### Changed
- Version 0.6.0. Save format unchanged (v3); web, Windows and Android builds updated

## [0.5.2] - 2026-12-19

### Added
- Window behaviour setting: "Continue in background" (default) or "Pause in background"; with continue the simulation keeps running while the window is hidden and catches up on the full time that passed on return
- Background music keeps playing while the window is hidden, at its own reduced volume (default 50%)
- Autosave interval setting: 1, 5 (default), 15 or 30 minutes, on top of the save at every month end
- Reload rule: reopening the game advances by about half the real time since the last save (the "50% rule")
- Tooltips on icon-only and top-bar buttons
- Auto buttons for store menu prices (market reference price) and restock levels (current stock plus about a month of expected use)

### Changed
- Version 0.5.2. Save format unchanged (v3); web, Windows and Android builds updated
## [0.5.1] - 2026-12-19

### Added
- Android back button: closes the topmost dialog, menu, tip, tour or tutorial first, then returns to the Dashboard, then leaves the app
- Android status and gesture-bar icons follow the screen surface: light icons on dark screens, dark icons on cream screens

### Changed
- Responsive top bar: one row on wide desktop screens, two rows on narrower desktop windows, tablets and landscape phones, and three compact rows on phones
- Slide-in menu on phones and tablets: opening it moves focus to Close, keeps keyboard focus inside, and Escape or the scrim closes it
- Dialogs keep their action buttons in view on short landscape screens, trap keyboard focus, close on Escape (or the first Escape when a dropdown is open) and return focus to whatever opened them
- Keyboard shortcuts (Space, 1/2/3) no longer fire while typing, while a dialog or menu is open, or when Space is meant to press the focused button
- Touch targets on compact screens are at least 40 px; tooltip icons keep their small look but gain a larger invisible tap area
- Safe areas are respected on notched phones and gesture bars for the top bar, drawer, dialogs, toasts, tour cards, tips and pages
- Version 0.5.1 beta. Save format unchanged (v3); web, Windows and Android builds updated

### Fixed
- Status pills no longer wrap into circles inside narrow scrolling tables
- Range sliders (Budget marketing, sound volume) and compact form rows are tall enough to tap comfortably on phones
- Windows desktop app: the top bar stays on one row at the default window size instead of dropping the mute button onto a second line (long company names shorten with an ellipsis)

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
