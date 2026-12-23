# Changelog

All notable changes to Biz.in will be documented in this file.

## [0.11.2] - 2026-12-23

### Fixed
- **Hardened save boundary:** saves are validated on load (day range, country/industry/difficulty and facility ids), numeric action inputs reject non-finite values, hire/fire amounts are checked, and the ledger validates every entry before changing the books. A bad save can no longer trap or freeze the engine.
- **Prototype-safe state merge:** engine output is merged without touching `__proto__`, `constructor` or `prototype`.
- **`post_ok` no longer panics:** a rejected ledger entry leaves the books untouched and the failure is handled.
- **Android shell:** backups and data extraction are disabled, cleartext traffic is explicitly refused, and the FileProvider is narrowed to a dedicated export folder.
- **Electron shell:** every permission request is denied, navigation is limited to the app's own index file, and a production Content-Security-Policy is injected at build time.

### Changed
- **Release integrity:** the public release workflow verifies that the committed build matches the tag, pins its GitHub Actions to commit SHAs, runs with least privilege, and publishes a SHA-256 checksum with every release.
- **Committed engine binary:** `npm run build` verifies the WASM engine against a pinned hash (`scripts/check-wasm.mjs`), so an unreviewed engine change fails the build.
- **Version:** 0.11.2 (`package.json`, app version label, README, Android `versionName` 0.11.2 / `versionCode` 11020000). Save format stays v3.

## [0.11.1] - 2026-12-22

### Fixed
- **Engine safety:** the ledger validates a whole entry (finite amounts, known accounts, cash-flow tags) before changing anything, so a NaN can no longer poison the books or a save. Bad ids and NaN inputs are rejected instead of panicking, and contract penalties, empty factory lists, over-consuming stock, raw-item spot sales, unknown economy price keys, save-driven goal ids and residual loan balances are all handled. Both engines changed together.
- **App recovery:** a corrupt save now shows a "could not be loaded" message with a delete option instead of disabling the engine; "Try again" really re-initializes a failed engine; loading catches up in one bounded engine call (120 days) and background catch-up is bounded (90 days) instead of dropping time.
- **Focus & accessibility:** dropdowns announce the highlighted option and close when focus leaves; walkthrough cards take focus, close on Escape and restore focus; tables are no longer remounted on every tick.
- **Smaller app fixes:** day progress resets between games, autosave cannot recreate a deleted save, and "Pause in background" restores your speed.
- **Tests:** the save-compatibility test can now fail on drift, a TypeScript save-compat test was added, wall-clock tests are pinned, a missing WASM artifact fails instead of skipping, and tests without assertions were removed.
- **Docs:** the GDD, READMEs, changelog, migration tracker and wiki links now match the shipped game.

### Changed
- **Progressive unlocks tuned:** R&D Lab and Property unlock at stage 2, Investments at stage 3 and Corporate group at stage 4.
- **Version:** 0.11.1 (`package.json`, app version label, README, Android `versionName` 0.11.1 / `versionCode` 11010000). Save format stays v3.

## [0.11.0] - 2026-12-22

### Added
- **Growing menu:** advanced screens unlock with your business stage - R&D Lab at stage 2, Property and Budget at stage 3, Investments at stage 4, Corporate group at stage 5. A new Settings switch, "Show every screen from the start", reveals everything immediately, and the menu hints that more will unlock.
- **Live stock chart:** the Investments trade dialog draws a 120-day price chart from the game's own price model (green when the price is up over the period, red when down) with the current price and game day, and each stock row has a 30-day sparkline.

### Changed
- **Plain-language statements:** Financial statements now leads with Money in, Money out, Profit and Cash in the bank plus one sentence; the full profit & loss, balance sheet, cash flow and ratios sit behind "Full statements and ratios".
- **Quieter advanced screens:** Pay dividends, Insurance and Creditor protection on Bank & loans; shareholders, 12-month performance and ratios on Company; supplier and ordering settings in the restock dialog; contract negotiation; R&D level ladders; investment company metrics; Corporate group's per-company table and intercompany agreements; and the economy index tiles on Market & news now sit behind labelled disclosures.
- **Insurance removed:** the insurance section on Bank & loans, its advisor suggestion and its Company row are gone. The simulation fields stay for save compatibility.
- **Budget, mortgages and intercompany agreements removed:** the Budget & forecast screen is gone from the menu, property is bought with cash only, and the group screen no longer offers intercompany agreements or shows intercompany columns. The underlying simulation fields stay for save compatibility.
- **Deeper R&D:** each research track now has five levels (was three), with higher costs and longer projects.
- **Reading time is free:** the tutorial and page walkthroughs pause the simulation on every step.
- **Dialogs:** action rows inside a scrolling dialog stay pinned to its bottom, and notifications move to the top while a dialog is open so they never cover its buttons.
- **Numerals never break:** money values no longer split between the sign and the digits, number fields no longer show native stepper arrows, and the remaining native dropdowns use the game's own styled dropdown.
- **Tabs on phones:** a four-tab bar becomes a tidy 2x2 block instead of a lopsided pill.
- **UI audit:** the harness no longer counts content inside collapsed sections as tappable.
- **Version:** 0.11.0 (`package.json`, app version label, README, Android `versionName` 0.11.0 / `versionCode` 11000000). Save format stays v3.

### Fixed
- Text and boxes that touched or wrapped badly in cards, pop-ups and the top bar - cash-calendar amounts, statement totals, page headers, tab bars and toasts over dialog buttons.

## [0.10.0] - 2026-12-21

### Added
- **Factories abroad:** factories can now be built in any country, with local wages, rent and utilities plus the cross-border logistics fee.
- **Brazil:** a fifth country with a large consumer market, cheap rent and plentiful workers, but the highest corporate tax, slowest permits and expensive machinery.
- **Rival consolidation:** a weak rival can be absorbed by the strongest one, leaving fewer but bigger competitors (announced in the news).
- **Licences & inspections:** every open site pays a small monthly fee that scales with local rent.
- **Both engines:** all changes are implemented in the TypeScript and Rust engines with parity tests, and the WASM engine was rebuilt.

### Changed
- **Market polish:** the cycle card shows the next phase and Investments shows the current cycle phase.
- **Kept simple on purpose:** property stays in the home country, corporate tax stays HQ-based, and cross-border trade is one monthly logistics fee rather than per-shipment tariffs (GDD §12.5).
- **Version:** 0.10.0 (`package.json`, app version label, README, Android `versionName` 0.10.0 / `versionCode` 10000000). Save format stays v3: older saves get safe defaults (home country for existing sites).

## [0.9.0] - 2026-12-21

### Added
- **Market polish:** the cycle card shows whether you are early, mid or late in the current phase, and Investments adds a Market movers card with the biggest 30-day risers and fallers.
- **More goals:** four investment milestones, two quests and two daily quests that reward using the stock market and reading the market news.
- **International stores:** open a store in any of the four countries from the Open store dialog. A store uses its country's wages, rent, utilities and local demand, and an open foreign store pays a monthly cross-border logistics fee (shipping, duty and customs) recorded in the ledger.
- **Both engines:** all changes are implemented in the TypeScript and Rust engines with parity tests, and the WASM engine was rebuilt.

### Changed
- **Rivals react to you:** the bigger and better known your company, the more aggressively rivals compete, and a weak rival can close outlets.
- **Tax follows the cycle:** corporate tax is lower in recessions and higher at peaks; the effective rate appears on Market & news.
- **Simplifications:** factories and property stay in your home country, and corporate tax is based on your headquarters country (GDD §12.5).
- **Version:** 0.9.0 (`package.json`, app version label, README, Android `versionName` 0.9.0 / `versionCode` 9000000). Save format stays v3: older saves get safe defaults (home country for existing sites, tax factor 1).

## [0.8.0] - 2026-12-21

### Added
- **Business cycle:** the economy now moves through Expansion, Peak, Slowdown, Recession and Recovery (about 24 months per turn). Each phase pulls consumer spending, interest rates, inflation, unemployment and raw material prices toward its character, and weights which market events can happen.
- **Cycle card:** Market & news shows the current phase, months in phase, a 0-100 heat index and plain-language advice. Phase changes are announced in the news feed.
- **Industry events:** market events can target a stock-market sector. A matching event lifts or hits store demand, wholesale capacity and the share prices of companies in that sector.
- **Both engines:** the cycle and industry events are implemented in the TypeScript and Rust engines with parity tests, and the WASM engine was rebuilt.

### Changed
- **Economy tuning:** the monthly economy drift now blends its random walk with cycle targets, and raw material prices mean-revert toward the phase's material level instead of 1. The baseline calibration fixtures were regenerated.
- **Version:** 0.8.0 (`package.json`, app version label, README, Android `versionName` 0.8.0 / `versionCode` 8000000). Save format stays v3: older saves start in Expansion with normal conditions.

## [0.7.0] - 2026-12-21

### Added
- **Stock market:** the new Investments screen (Financial section) lists 12 fictional companies across consumer goods, retail, industry, technology, finance and energy, each with a profile, sector, home country and financial figures. Prices move every day with company growth, results versus expectations, market mood, interest rates, inflation and active market events, so gains are not guaranteed and losses are real.
- **Buy and sell shares:** trade whole shares at the current price. The portfolio shows shares, average cost, current value, unrealized gain or loss, dividends received and realized results.
- **Dividends:** companies that pay a dividend credit it at each month end on the shares held (shares × price × annual yield ÷ 12). Dividends count as income; gains or losses count when shares are sold.
- **IPOs:** upcoming companies can be subscribed during the 14-day window before listing at the offer price. IPO shares can only be sold after listing.
- **Accounting:** the balance sheet shows investments at cost; buying and selling are investing cash flows and dividends are operating cash flow.
- **Both engines:** the market, trading and dividends are implemented in the TypeScript and Rust engines with parity tests, and the WASM engine was rebuilt.

### Changed
- **Version:** 0.7.0 (`package.json`, app version label, README, Android `versionName` 0.7.0 / `versionCode` 7000000). Save format stays v3: older saves open with an empty portfolio.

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
