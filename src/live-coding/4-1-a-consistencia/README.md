# 4-1 · Consistencia: componentes compartidos

Punto de partida: enlaces de creación y botones de envío escritos directamente con
`Link` y `button` en las vistas y formularios. No se presupone que existan `Button`,
`CreateMovie` ni `CreateTransaction`.

## Secuencia

1. Comparar los enlaces de creación de películas y transacciones. Identificar qué comparten (aspecto e ícono) y qué varía (destino y texto).
2. Crear `src/ui/buttons.tsx` y `src/ui/buttons.module.css` a partir de los archivos de esta carpeta.
3. Definir `CreateLink`, que reutiliza `Link` de Next.js, conserva sus props mediante `ComponentProps<typeof Link>` y agrega el ícono de creación. No se oculta el texto ni se agrega un span para comportamiento responsive.
4. Reemplazar los enlaces de creación en las vistas de películas y transacciones:

```tsx
import { CreateLink } from '@/ui/buttons';

// En la vista de películas:
<CreateLink href="/dashboard/movies/create">Create Movie</CreateLink>

// En la vista de transacciones:
<CreateLink href="/dashboard/transactions/create">Create Transaction</CreateLink>
```

5. Definir `SubmitButton` con las props de `button`, con `type="submit"` por defecto. Reemplazar los botones de envío en los formularios de creación y edición:

```tsx
import { SubmitButton } from '@/ui/buttons';

// En cada formulario, conservando su onSubmit o action:
<SubmitButton>Create Movie</SubmitButton>
<SubmitButton>Update Movie</SubmitButton>
<SubmitButton>Create Transaction</SubmitButton>
<SubmitButton>Edit Transaction</SubmitButton>
```

6. Comparar el resultado y cambiar un estilo compartido para comprobar que se refleja en todos sus consumidores.

`children` expresa el texto y permite otro contenido. `...rest` conserva propiedades
como `href`, `replace`, `onClick`, `name`, `value`, `form` y `disabled` según el elemento.
`className` se combina mediante `clsx`; no reemplaza la clase base. No se necesitan
hooks ni una directiva `use client` en estos componentes de presentación. Un consumidor
cliente puede pasar un manejador; desde el servidor se respetan las reglas habituales
de Next.js sobre las props que cruzan al cliente.

## Integración

Se incluyen solo los archivos nuevos: las vistas y formularios existentes requieren
cambiar imports y JSX como muestran los fragmentos. Retirar los estilos e íconos
locales que dejen de usarse. Conservar el manejo de envío, validación y navegación.
No copiar las versiones finales con spinner, toast o atributos ARIA.
Los ejemplos de uso son fragmentos para cada consumidor, no un componente nuevo.

El ejercicio continúa el mismo `ui/buttons.tsx` con `EditLink` y `DeleteButton`.
No se modifica el dashboard activo ni los live-codings anteriores como parte de esta solución.
