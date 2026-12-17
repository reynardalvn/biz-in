# Changelog

All notable changes to Biz.in will be documented in this file.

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
- No open source license - all content, code, artwork, and assets are proprietary and confidential
