# Arquitectura / Architecture

[Inicio / Home](../README.md) · [Contribuir / Contribute](../CONTRIBUTING.md)

Falta Uno comparte rutas entre web y móvil. La pantalla de reserva muestra una estimación de disponibilidad. La base de datos confirma la reserva cuando recibe la solicitud.

Web and mobile share routes. The booking screen displays an availability estimate. The database confirms a booking when it processes the request.

| Capa / Layer | Responsabilidad / Responsibility |
| --- | --- |
| [app](../app) · [components](../components) | Rutas de Expo Router y componentes compartidos / Expo Router screens and shared UI |
| [auth.tsx](../lib/auth.tsx) · [store.ts](../lib/store.ts) | Sesión, estado de Zustand y carga de partidos / Session, Zustand state and match hydration |
| [partidos.ts](../lib/partidos.ts) · [chat.ts](../lib/chat.ts) | Partidos y mensajes en tiempo real / Matches and real-time messages |
| [canchas.ts](../lib/canchas.ts) · [slots.ts](../lib/slots.ts) | Consultas de canchas y cálculo de turnos / Pitch queries and slot calculation |
| [supabase.ts](../lib/supabase.ts) · [database.ts](../types/database.ts) | Cliente y tipos compartidos / Shared client and database types |
| [Migraciones](../supabase/migrations) · [Funciones](../supabase/functions) | Tablas, políticas, RPC y tareas de servidor / Tables, policies, RPCs and server tasks |

## Reservar una cancha / Booking a pitch

```mermaid
flowchart TD
  A["reservar.tsx"] --> B["slotsDelDia"]
  B --> C["cancha_disponibilidad"]
  B --> D["horarios_ocupados"]
  C --> E["generarSlots"]
  D --> E
  E --> F["Elegir turno / Select slot"]
  F --> G["crearReserva"]
  G --> H["reservar_con_partido"]
  H --> I{"¿Fila devuelta? / Row returned?"}
  I -->|Sí / Yes| J["Reserva / Booking"]
  I -->|No| K["Error"]
```

### Español

La [pantalla](../app/cancha/%5Bid%5D/reservar.tsx) pide las franjas activas del día y los intervalos ocupados en paralelo. El domingo tiene índice 0. El cálculo usa hora de Colombia, descarta turnos incompletos y permite que una reserva empiece justo al terminar otra.

La disponibilidad puede cambiar mientras el usuario elige. Al confirmar, el cliente envía cancha, fecha, inicio, fin, referencia, medio de pago y partido opcional. Si la RPC falla o devuelve una respuesta vacía, `crearReserva` lanza un error.

Sin Supabase, el store carga [ejemplos](../lib/mockData.ts), `slotsDelDia` devuelve una lista vacía y la creación de reservas requiere conexión. El modo demo permite explorar partidos. Las pruebas de concurrencia requieren una base aislada.

### English

The [booking screen](../app/cancha/%5Bid%5D/reservar.tsx) requests active opening hours and occupied intervals in parallel. Sunday is day zero. Slot calculation uses Colombian time, skips incomplete slots and permits a booking to start when the previous one ends.

Availability can change during selection. The client submits the pitch, date, start, end, reference, payment method and optional match. If the RPC fails or returns no row, `crearReserva` throws an error.

Without Supabase the store loads [fixtures](../lib/mockData.ts), `slotsDelDia` returns an empty list and booking creation requires a connection. Demo mode supports match browsing. Concurrency tests require an isolated database.

## Pruebas / Tests

- [Límites de horario / Booking boundaries](../tests/booking-window.test.cjs)
- [Solapamientos / Overlaps](../tests/slots.test.cjs)
- [Editor del dueño / Owner editor](../tests/canchas-dueno.test.cjs)
- [PostgreSQL](../tests/database.py)
