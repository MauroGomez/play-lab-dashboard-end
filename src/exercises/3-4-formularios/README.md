# Ejercicios adicionales de 3-4: formularios y validación

Soluciones de **edición de películas** y **creación de transacciones [opcional]**.
La primera sección de ejercicios reproduce el live-coding y no se duplica aquí:
los esquemas, tipos y estilos de películas se reutilizan desde
`src/live-coding/3-4-formularios`.

## Archivos

- `ui/movies/edit-form.tsx`: valores iniciales, adaptación de números y precios a centavos, validación local y llamada a `updateMovie` con los datos validados.
- `ui/transactions/create-form.tsx`: captura de `user_id`, `movie_id`, `type` y `status`, validación local y llamada a `createTransaction`.
- `model/definitions.ts`: esquemas y tipos de transacciones; `TransactionFormSchema` excluye `id`, `amount` y `date`; `TransactionInput` incluye importe y fecha para la persistencia.
- `model/data.ts`: creación de transacciones con importe y fecha ya calculados, y consulta de usuario. Se reutilizan `getMovie` y `updateMovie` del ejercicio 3-2.
- `lib/actions.ts`: segunda validación en el servidor y coordinación de las operaciones del modelo. Para transacciones, comprueba usuario y película, calcula el importe según los precios de la base y genera la fecha en el servidor.

Las acciones solo devuelven `{ errors, message }` cuando hay un error. En éxito,
ejecutan `revalidatePath` y `redirect`, fuera del `try/catch` de persistencia.
Los formularios usan `noValidate` para mostrar los mensajes de Zod al enviar.
Se conserva la adaptación numérica del live-coding: un campo vacío se convierte
en cero y los precios se redondean a centavos.

## Probar en la aplicación

Esta carpeta contiene solo los archivos o fragmentos que cambian respecto de la
etapa anterior. Las páginas, vistas, estilos y operaciones de acceso a datos que
no cambian no se repiten.

Para probar los formularios, reexportarlos temporalmente desde sus módulos activos:

```tsx
// src/ui/movies/edit-form.tsx
export { default } from '@/exercises/3-4-formularios/ui/movies/edit-form';
```

```tsx
// src/ui/transactions/create-form.tsx
export { default } from '@/exercises/3-4-formularios/ui/transactions/create-form';
```

Las páginas y vistas existentes siguen usando esos módulos, sin cambios.
Las definiciones de películas y sus estilos se reutilizan del live-coding de 3-4;
los estilos de transacciones también se conservan. Los imports de las acciones
apuntan a la solución del ejercicio para usar su contrato de errores y redirección.

Al incorporar la solución a una aplicación progresiva, integrar las definiciones,
acciones y operaciones nuevas o modificadas en sus módulos equivalentes,
conservando el resto de su contenido y ajustando los imports.

No se incorporan spinner, toast, atributos ARIA ni autorización de clases posteriores.
No se modifica el contrato del ejercicio 3-2 ni se agrega edición de transacciones,
que no está pedida en esta sección.

## Comprobaciones manuales

- En edición de películas, comprobar que los precios iniciales se muestran en unidades monetarias y vuelven a guardarse como enteros en centavos.
- Enviar título vacío o duración negativa: mostrar errores por campo sin invocar la acción. Probar también datos inválidos directamente contra la acción para comprobar la validación del servidor.
- En transacciones, enviar sin seleccionar usuario, película, tipo o estado: mostrar los errores correspondientes.
- Probar identificadores inexistentes: el servidor debe devolver un error de campo sin crear la transacción.
- Crear un alquiler y una compra: comprobar que el importe corresponde al precio actual de la película y que la fecha la genera el servidor. Los campos adicionales `amount` y `date` enviados por un cliente se descartan al validar el formulario.
- Simular un error de persistencia: mostrar un mensaje y conservar el formulario. En éxito, comprobar la redirección al listado actualizado.

En esta etapa los botones de envío se escriben como `<button type="submit">`, con estilos en el módulo CSS del formulario. No se presupone el componente `SubmitButton`, que se define en 4-1.
