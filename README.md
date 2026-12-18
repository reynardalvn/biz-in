# Biz.in

**Business Empire Simulation Game** — v0.3.0-beta.11 · Version 2.5 gap batch (beta)

Single-player, real-time, 100% GUI business simulation. Pick an industry and country, build a company, master the money. See `GDD.md` for the design.

**This build = Version 0.3.0-beta.11 · Version 2.5 gap batch (beta)** (TypeScript + React + Vite).

## Run

```text
# Play in the browser:
npm install
npm run dev          # play in the browser

# Accounting invariants + calibration:
npm test             # 43 accounting + calibration tests

# Build a portable Windows desktop app:
npm run desktop:exe  # produces release/Biz.in-<version>-portable.exe

# Build an Android debug APK (needs Android SDK + JDK):
npm run android:apk  # builds android/app/build/outputs/apk/debug/app-debug.apk

## Phone & Android app

The game adapts to phones and tablets: on a narrow screen the sidebar becomes a tap-to-open menu, the top bar compacts, wide tables scroll inside their cards, and buttons, inputs and navigation rows are touch-sized. Safe-area padding keeps controls clear of notches and gesture bars.

The Android app wraps the same build with Capacitor (`android/`, app id `design.bizin.game`, min Android 8.0 / API 26) with the Biz.in icon, splash screen and status-bar colour sync. `npm run android:apk` builds a debug-signed APK; scripts are `android:sync` and `android:apk`. This is a debug-signed test build you install by opening the file on the phone (allow "Install unknown apps" when asked), not a Play Store submission. Android saves live in the app's own storage and are separate from browser and desktop saves.

## Version 3 — Shareholders & dividends (first slice)

Investors hold shares in your company. The Company screen shows share price (derived from estimated valuation ÷ shares outstanding), shares outstanding, and cumulative dividends paid. In Bank & loans, you can pay dividends from cash on hand (≥$1,000); the payment reduces cash and increases the cumulative dividends total. Share price moves as valuation changes from profits and R&D.

## What's in 0.3.0-beta.11

- **R&D Lab** (new Business screen): five research tracks with three levels each — Production technology (factory output +7% per level), Machine care (wear −15%, service cost −12%), Logistics (supplier prices −2.5%, deliveries 1 day faster at level 3), Marketing methods (+10% effectiveness) and Quality control (store demand +3.5%). One project runs at a time, paid upfront as a separate R&D expense; cancelling gives no refund.
- **Custom products:** finished products can be developed to grade 2 with custom names; each grade raises the reference price 15% and store appeal 12%, using a new development cost and time per grade.
- **Deeper rivals:** each competitor now has previous-month share for trend, price posture (discount / market / premium), R&D strength, outlet count and a monthly latest move. Rivals cut prices, launch products, open outlets, win contracts or invest in research at month end; the Market & news screen shows the full rivals table and trends.
- **Insurance** in Bank & loans: Property & equipment cover (fire, storm, burst pipe and burglary losses after a $500 deductible) and Business interruption cover (daily benefit for forced closures). Monthly premiums are charged at month end and shown on the cash calendar; claims arrive as cash and appear in the insurance record. New incidents: fires, machinery breakdowns, burglaries (finished goods only, capped around $20,000), and 2–3 day forced closures at stores and factories.
- **Creditor protection (restructuring):** too many days of negative cash now starts a 60-day rescue window instead of instant bankruptcy. Loan principal and late fees pause, interest still accrues, R&D and new insurance freeze; keep cash at zero or above for 7 days in a row to recover. Negotiate a one-time 12-month loan extension to lower payments, or choose to declare bankruptcy via a confirmation modal. A banner shows days left and the recovery streak on every screen, with full controls in Bank & loans.
- **Fuller Company profile:** identity and status, balance-sheet detail, trailing 12-month performance, health ratios, reputation and marketing, sites, properties, products and services, suppliers and contracts, recent monthly results with a sparkline, and an estimated valuation (book equity + 3 × trailing profit, labelled as a rough guide).
- New milestones and quests (first R&D project, custom product, first insurance policy, claim paid, restructuring survived, run the lab), plus glossary entries for R&D, custom products, rivals, premiums, claims, deductible, restructuring, loan extension and valuation.
- Advisor and tutorial mention R&D, insurance, rival pressure and creditor protection.
- **Windows desktop app:** `npm run desktop:exe` builds a standalone portable `Biz.in-<version>-portable.exe` (Electron window, application icon, saves stored in `%APPDATA%\Biz.in`); the browser version is unchanged.
- **Phone-ready UI:** phones get a tap-to-open navigation drawer, a compact three-row top bar (menu/date/cash, speed, income), single-column cards, touch-sized buttons and inputs, and safe-area padding. Wide store, inventory, supplier, market and company tables stay inside cards and scroll horizontally instead of being clipped.
- **Android app:** Capacitor wrapper in `android/` (app id `design.bizin.game`, version `0.3.0-beta.11`, min Android 8.0) with the Biz.in icon, branded splash screen, theme-synced status bar and `adjustResize` keyboard handling. `npm run android:apk` builds a debug-signed APK; scripts are `android:sync` and `android:apk`.

## Roadmap

- [x] Version 0.2.0-beta.1 core slice — complete (bank, loans, budgets, property)
- [x] Version 0.3.0-beta.11 gap batch — complete (R&D, rivals, insurance, restructuring, profile, shareholders & dividends, phone UI, Android app)
- [ ] Version 3 expansion — holding company & subsidiaries, stock market and IPO, dividends and share trading, corporate management — planned for later development

## Feedback

Bug reports and player feedback will be collected through this repository's Issues page.

## Legal

Biz.in and all related content, code, artwork, and assets are proprietary. All rights reserved. See [LICENSE](LICENSE).

This repository is the player-facing home of Biz.in. It does not contain source code. The game source is in the private `biz-in-dev` repository.
