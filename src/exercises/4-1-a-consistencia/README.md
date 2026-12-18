# 4-1 · Consistencia: edición y borrado

Solución adicional al live-coding `4-1-a-consistencia`. Incorporar el contenido de
`ui/buttons.tsx` y `ui/buttons.module.css` a los módulos compartidos creados en clase;
conservar `CreateLink`, `SubmitButton` y sus estilos. No se repite su implementación
ni se incluyen páginas, vistas o acciones que no cambian.

`EditLink` conserva las props de `Link` porque editar implica navegar.
`DeleteButton` conserva las props de `button` y usa `type="button"` por defecto.
Ambos centralizan el estilo y el ícono y permiten personalizar el texto mediante
`children`. Los textos son visibles; no se introduce todavía la variante de solo ícono.

## Uso en las tablas

```tsx
import { EditLink, DeleteButton } from '@/ui/buttons';

// En la fila de una película:
<EditLink href={`/dashboard/movies/${movie.id}/edit`} />

// En la fila de una transacción:
<EditLink href={`/dashboard/transactions/${transaction.id}/edit`} />
```

Conservar la lógica de borrado que ya tiene el consumidor. Por ejemplo, en el
componente cliente que abre la confirmación de borrado de una película:

```tsx
<DeleteButton onClick={handleDeleteClick} />
```

`handleDeleteClick`, el estado que controla el diálogo, la confirmación y la llamada
al servidor siguen en ese componente. Sustituir solo el botón de presentación;
no trasladar al módulo compartido los identificadores, rutas, mensajes ni acciones.

Si el borrado existente se implementa mediante un formulario y una Server Action,
conservarlo e indicar el tipo explícitamente:

```tsx
<form action={deleteTransaction.bind(null, transaction.id)}>
  <DeleteButton type="submit">Delete</DeleteButton>
</form>
```

Estos ejemplos son alternativas de integración según el consumidor existente.
`DeleteButton` no importa Server Actions ni controla el diálogo. En feedback podrá
incorporarse un estado `pending` para alternar el tacho por un spinner, sin exigir
que cada consumidor decida qué ícono mostrar.

## Comprobar

- Cambiar un estilo común y observar ambas entidades.
- Verificar los destinos de edición y que se conserva el flujo de confirmación/borrado.
- Pasar `className` y comprobar que se conserva la clase base.
- Comprobar que `disabled`, `onClick` y `type` llegan al botón nativo y que las props de navegación llegan a `Link`.
