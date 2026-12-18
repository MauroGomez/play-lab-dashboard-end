# Ejercicios 3-3: responsabilidades cliente-servidor

## Borrado de transacciones con confirmación

`ui/transactions/delete-button.tsx` resuelve esta consigna y se utiliza en cada
`table-row.tsx`, conservando el control de permisos que ya recibe la fila.

- El botón abre `ConfirmationModal`, reutilizado del live-coding de 3-3.
- Cancelar cierra el diálogo sin hacer peticiones.
- Confirmar cierra el diálogo y envía `DELETE /api/transactions/[id]` mediante `fetch`.
- Solo después de una respuesta HTTP exitosa se ejecuta `router.refresh()`.
- Los errores se registran en consola. Spinner y mensajes de éxito/error corresponden a 4-2; los componentes compartidos de presentación se extraen en 4-1.

Para probar en el dashboard, habilitar el endpoint resuelto en 3-2. Si todavía
no existe la ruta activa, crear `src/app/api/transactions/[id]/route.ts` con:

```ts
export { DELETE } from '@/exercises/3-2-api-endpoints/app/api/transactions/[id]/route';
```

La tabla de este ejercicio ya puede integrarse desde `TransactionsView`. No se
agregan rutas activas automáticamente ni se modifica el endpoint de 3-2.
En DevTools > Network, comprobar que abrir/cancelar no envía solicitudes y que
confirmar envía DELETE seguido de la actualización de la ruta. Una respuesta
404/500 o un fallo de red no deben provocar `router.refresh()`.

## Mostrar y ocultar detalles de la película

`model/data.ts` agrega los datos de director, año, duración y género a cada
transacción; `model/definitions.ts` define los tipos correspondientes.
La tabla obtiene los datos en el servidor y cada fila cliente conserva su estado
de expansión para mostrar u ocultar esos detalles sin nuevas peticiones.

La generalización opcional del flujo completo de borrado es una consigna distinta
y no se incluye en esta solución.
