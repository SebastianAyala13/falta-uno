# ⚽ Falta Uno

**Vos ponés las ganas, nosotros el equipo.** · [English](#english)

[Contribuir / Contribute](CONTRIBUTING.md) · [Arquitectura / Architecture](docs/ARCHITECTURE.md) · [Hoja de ruta / Roadmap](ROADMAP.md) · [Licencia / License](LICENSE)

## Español

Falta Uno ayuda a organizar partidos de fútbol amateur en Pereira, Colombia. Un jugador puede buscar un partido por zona, apuntarse y coordinarse en el chat. Quien administra una cancha puede configurar precios y horarios y consultar la agenda.

El [plan de beta](docs/PLAN-BETA.md) prioriza la web y el pago en efectivo. La integración de pagos en línea sigue fuera del alcance de esa beta.

### Probar la demo

Usá Node.js 22 actualizado y Corepack. El proyecto fija pnpm 11.10.0 y usa una instalación plana para Metro. Desde una terminal con Git, ejecutá el [inicio rápido](#quick-start). En la web, entrá como invitado y buscá un partido. Sin configuración de Supabase, el listado usa datos de ejemplo. Confirmar reservas requiere un backend.

### Primera contribución

¿Querés ver cómo se decide si queda tiempo para otro turno? Abrí [el cálculo de horarios](lib/slots.ts) y [sus casos de prueba](tests/booking-window.test.cjs). Una cancha que abre de 18:00 a 21:15 admite dos turnos de 90 minutos. Los 15 minutos restantes quedan fuera de la oferta.

## English

Falta Uno helps people organize pickup football in Pereira, Colombia. Players can find a match by area, join it and coordinate in the match chat. Pitch managers can set opening hours and prices and review their calendar.

The [beta plan](docs/PLAN-BETA.md) focuses on web bookings and cash payments. Online payments are outside the scope of this beta.

Use a current Node.js 22 release with Corepack and Git. The project pins pnpm 11.10.0 and uses a hoisted dependency layout for Metro. After starting the web app, enter as a guest and browse matches. Without Supabase configuration the feed uses sample data. Confirming bookings requires a backend.

For a first contribution, compare [slot generation](lib/slots.ts) with [its test cases](tests/booking-window.test.cjs). A pitch open from 18:00 to 21:15 fits two 90-minute bookings. The final 15 minutes cannot be booked separately.

## Quick start

```sh
git clone https://github.com/SebastianAyala13/falta-uno.git
cd falta-uno
corepack enable
pnpm install --frozen-lockfile
pnpm web
```

**Supabase opcional / Optional Supabase** — Para un entorno de desarrollo propio, copiá [.env.example](.env.example) a `.env` y configurá las dos variables públicas de abajo. Usá un proyecto de prueba con las [migraciones](supabase/migrations) aplicadas.

For your own development backend, copy [.env.example](.env.example) to `.env` and set the two public variables below. Use a test project with the [migrations](supabase/migrations) applied.

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
```

## Desarrollo / Development

React Native · Expo SDK 57 · Expo Router · TypeScript · NativeWind · Zustand · Supabase

| Comando / Command | Resultado / Result |
| --- | --- |
| `pnpm start` | Servidor de desarrollo / Development server |
| `pnpm test` | Pruebas unitarias / Unit tests |
| `pnpm test:db` | PostgreSQL aislado / Isolated PostgreSQL (Docker + Python 3) |
| `pnpm exec tsc --noEmit` | Tipos / Type checking |
| `pnpm lint` | Análisis estático / Lint |
| `pnpm exec expo export --platform web` | Exportación web / Static web build |

[Diseño / Design](docs/DESIGN.md) · [Despliegue web / Web deployment](docs/DESPLIEGUE-DOKPLOY.md) · [Publicación Android / Android release](docs/GUIA-PUBLICACION-GOOGLE-PLAY.md) · [Tiendas / Store checklist](docs/CUMPLIMIENTO-TIENDAS.md)

## Licencia / License

[LICENSE](LICENSE) contiene el texto MIT y acredita a 650 Industries, Inc. (Expo). Está pendiente confirmar el alcance de la licencia para el código propio de Falta Uno y sus recursos gráficos.

[LICENSE](LICENSE) contains the MIT text and credits 650 Industries, Inc. (Expo). The licensing scope for Falta Uno’s original code and artwork remains to be confirmed.
