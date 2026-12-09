# Contribuir a Falta Uno / Contributing to Falta Uno

[Español](#español) · [English](#english) · [README](README.md) · [Roadmap](ROADMAP.md)

## Español

1. Revisá las [incidencias](https://github.com/SebastianAyala13/falta-uno/issues) antes de empezar. Para reportar un error, incluí plataforma, zona horaria, pasos, resultado esperado y resultado observado. Usá datos ficticios.
2. Creá un fork y seguí el [inicio rápido](README.md#quick-start) con la URL de tu fork. Creá una rama con `git switch -c fix/horarios`. Conservá pnpm y su archivo de bloqueo.
3. Elegí un cambio concreto. Para corregir un error, agregá primero un caso que lo reproduzca. Las pruebas `tests/*.test.cjs` usan Node y cargan TypeScript con [loadTs](tests/load-ts.cjs). Fijá fecha y hora en casos de reservas.
4. Ejecutá los [controles](#checks). Si modificás SQL o una RPC, agregá una migración nueva en `supabase/migrations/` y ejecutá también `pnpm test:db` con Python 3 y Docker en desarrollo.
5. Abrí una PR hacia `main`. Explicá el problema, qué cambiaste, cómo lo probaste y qué quedó sin comprobar. Para cambios visuales, adjuntá capturas sin datos personales. Trabajá con un entorno de prueba y dejá fuera del commit archivos de entorno y credenciales.

Para empezar, probá un día sin franjas en [booking-window.test.cjs](tests/booking-window.test.cjs). El resultado esperado es una lista vacía. Consultá la [arquitectura](docs/ARCHITECTURE.md) antes de cambiar el flujo de reserva.

## English

1. Check [existing issues](https://github.com/SebastianAyala13/falta-uno/issues). For bug reports include platform, time zone, reproduction steps, expected behavior and actual behavior. Use fictional data.
2. Fork the repository, follow [quick start](README.md#quick-start) using your fork URL and run `git switch -c fix/booking-hours`. Keep pnpm and the lockfile.
3. Focus on one change. For a bug, start with a failing regression test. Node discovers `tests/*.test.cjs`. Use [loadTs](tests/load-ts.cjs) to exercise the actual TypeScript code and pass fixed times to booking tests.
4. Run the [checks](#checks). For SQL or RPC changes add a new migration under `supabase/migrations/` and run `pnpm test:db` with Python 3 and Docker in development.
5. Open a PR against `main`. Describe the problem, changes, test results and outstanding checks. Include anonymized screenshots for UI changes. Use a test environment and keep credentials and environment files out of commits.

A first contribution could cover a day with no opening hours in [booking-window.test.cjs](tests/booking-window.test.cjs). Expect an empty array. Read the [architecture guide](docs/ARCHITECTURE.md) before changing the booking flow.

## Checks

```sh
node --test tests/booking-window.test.cjs
pnpm test
pnpm exec tsc --noEmit
pnpm lint
git diff --check
```

[Controles automáticos de PR / Automated PR checks](.github/workflows/ci.yml) · [Estado de la licencia / License status](README.md#licencia--license)
