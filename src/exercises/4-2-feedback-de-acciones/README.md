# 4-2 · Feedback de acciones: borrado de películas

`ui/movies/delete-button-v1.tsx` se trasladó desde el live-coding de 3-3:
el estado `isDeleting`, el bloqueo del botón y el spinner corresponden al
indicador de carga pedido en los ejercicios de 4-2.

Esta versión resuelve ese indicador conservando el borrado con `fetch` y la
confirmación de 3-3. No incluye todavía los mensajes de éxito y error pedidos
como consignas adicionales; el error se registra en consola.

Se reutiliza `DeleteButton`, definido en el ejercicio de consistencia de 4-1.
En esta etapa, agregarle la prop opcional `inProgress` para que seleccione entre
el tacho y el spinner. El consumidor conserva `isDeleting` y pasa tanto
`inProgress={isDeleting}` como `disabled={isDeleting}`; el componente compartido
encapsula los íconos.

El módulo CSS de esta carpeta contiene la regla y la animación del spinner para
incorporar a `src/ui/buttons.module.css`. Los estilos del botón se conservan del
ejercicio de consistencia. El componente de borrado ya no importa íconos ni CSS.
No se agregan los atributos ARIA de la etapa posterior de accesibilidad.

En 3-3 permanecen v1 y v2, sin anticipar el indicador de carga. No se modifica
el dashboard activo ni se cambia el mecanismo de borrado en este traslado.
