# Hoja de ruta / Roadmap

[Inicio / Home](README.md) · [Contribuir / Contribute](CONTRIBUTING.md) · [Plan de beta / Beta plan](docs/PLAN-BETA.md)

Prioridades propuestas para Pereira, sujetas a los resultados de la beta. Las casillas pendientes indican trabajo por validar. / Proposed priorities for Pereira, subject to beta feedback. Unchecked items still require validation.

## Ahora / Now

- [x] Documentar cómo ejecutar la demo y seguir una reserva desde la interfaz hasta la RPC. / Document demo setup and trace a booking from the UI to the RPC.
- [x] Probar turnos contiguos, pausas, precios y horas de inicio en la suite automática. / Cover adjacent bookings, breaks, prices and start times in automated tests.
- [ ] Confirmar con los titulares qué código y recursos pueden reutilizarse y publicar los avisos correspondientes. / Confirm reuse terms for code and assets with their owners and publish the applicable notices.
- [ ] Validar el inicio rápido desde un clon nuevo con una persona ajena al desarrollo y documentar los obstáculos. / Have a new contributor follow the quick start from a clean clone and document friction.

## Beta web en Pereira / Pereira web beta

- [ ] Verificar con una cancha piloto que el jugador y el dueño ven la misma reserva en efectivo. Documentar el resultado sin datos personales. / Verify the same cash booking appears for both player and pilot venue. Record an anonymized result.
- [ ] Ensayar dos solicitudes simultáneas para el mismo turno y comprobar una sola confirmación. Verificar que la cancelación libera el cupo. / Submit two concurrent requests for one slot, check for a single confirmation and verify cancellation reopens it.
- [ ] Probar la búsqueda y la reserva con teclado en web. Registrar y corregir los bloqueos antes de ampliar el piloto. / Test web search and booking with a keyboard. Track and fix blockers before expanding the pilot.

## Después de la beta / After beta

- [ ] Repetir el flujo en una prueba cerrada de Android y publicar una matriz de dispositivos y resultados. / Repeat the flow in a closed Android test and publish a device and results matrix.
- [ ] Evaluar si otra comunidad puede reutilizar el cálculo de turnos con un ejemplo independiente de Expo. / Evaluate whether another community can reuse slot calculation through a standalone example without Expo.
- [ ] Publicar un resumen de contribuciones externas y usos comprobables con enlaces a PR o proyectos que reutilicen el código. / Publish a summary of external contributions and verified reuse with links to PRs or downstream projects.
