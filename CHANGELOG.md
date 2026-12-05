# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Support `cancelSending`, active presentations, whiteboard full window mode, and re-export `ThemeMode`.
- Enhanced composable bindings for call presentations (`activePresentations`, `presenters`, `whiteboardPresenters`) and screen share state (`isScreenShareStarting`).

### Changed

- Bump `vue-parley` dependency to ^5.7.5.

## [1.11.4] - 2026-11-23

### Changed

- Bump `vue-parley` dependency and sync module exports.

## [1.11.3] - 2026-11-23

### Changed

- Maintenance release and dependency synchronization.

## [1.11.2] - 2026-11-22

### Changed

- Update Parley dependencies and build assets.

## [1.11.1] - 2026-11-22

### Fixed

- **Whiteboard**: Stop sharing whiteboard media stream properly on close in `useParleyWhiteboard`.

## [1.11.0] - 2026-11-21

### Added

- Whiteboard module integration and call screen enhancements.

## [1.10.1] - 2026-11-17

### Changed

- Bump `vue-parley` dependency to 5.6.1.

## [1.10.0] - 2026-11-17

### Added

- Add whiteboard components, call/chat/media composables, and re-export library types.

## [1.9.17] - 2026-11-17

### Changed

- Bump `vue-parley` dependency to 5.6.0.

## [1.9.16] - 2026-11-16

### Changed

- Bump `vue-parley` dependency to 5.5.33.

## [1.9.15] - 2026-11-16

### Changed

- Bump `vue-parley` dependency to 5.5.32.

## [1.9.8] - 2026-11-10

### Changed

- Bump `vue-parley` to ^5.5.15.

## [1.9.0] - 2026-10-13

### Added

- Enhanced call and chat state management bindings.

## [1.0.0] - 2026-09-26

### Added

- Initial release of `nuxt-parley`: Headless Nuxt 3/4 module wrapping `vue-parley` (PrimeVue UI chat, audio/video calling, and media preview).
