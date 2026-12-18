# Formularios: procesamiento y validación

Estos archivos son versiones para copiar progresivamente a la aplicación durante el live coding. Los imports `@/model/...` y `@/lib/...` apuntan a los destinos de la aplicación, no a las copias de esta carpeta.

## Secuencia

| Paso | Archivos | Qué se incorpora |
| --- | --- | --- |
| 1 | `ui/movies/create-form-v1.tsx` | Adaptación de FormData, POST con fetch y navegación. Sin validación ni manejo de errores. Usar inicialmente el endpoint de 3-2. |
| 2 | `model/definitions.ts` | MovieSchema completo, MovieInputSchema con omit e inferencia de Movie y MovieInput. |
| 3 | `app/api/movies/route.ts` | Leer el JSON como unknown, validar con safeParse, responder 400 con errores por campo y persistir validationResult.data. |
| 4 | `ui/movies/create-form-v2.tsx` | Mostrar los errores enviados por el servidor. Todavía no hay validación local. |
| 5 | `ui/movies/create-form-v3.tsx` | Validar también en el cliente al enviar y enviar validationResult.data. |
| 6 | `ui/movies/create-form-v4.tsx` | Agregar try/catch para fallos de comunicación, manteniendo el manejo de respuestas HTTP con error. |
| 7 | `lib/actions.ts`, `ui/movies/create-form-v5.tsx` | Reemplazar fetch por una Server Action que vuelve a validar, invalida la ruta y redirige. |

Copiar cada formulario a `src/ui/movies/create-form.tsx` y los demás archivos a sus rutas equivalentes bajo `src/`. `model/definitions.ts` contiene los esquemas de películas, MovieFormErrors y los tipos inferidos Movie y MovieInput para incorporar al archivo existente: conservar las demás definiciones. Si MovieInput todavía está declarado en `data.ts`, retirarlo e importarlo desde `definitions.ts`; actualizar también sus consumidores.

Los esquemas y tipos se reúnen en `definitions.ts`, sin dependencias exclusivas del servidor. Se usa safeParse directamente para mostrar el resultado que ofrece Zod, sin introducir validateMovie. La guía todavía menciona `validation.ts`; en esta secuencia se usa la organización actual del modelo.

## Adaptación y validación

Los campos numéricos se adaptan mediante Number(formData.get(...)). Por simplicidad, se conserva la conversión directa: un campo vacío o ausente se convierte en cero. Los precios ingresados en unidades monetarias se convierten a centavos. El esquema no usa coerce: exige números en el contrato JSON y en los argumentos de la acción.

Los formularios tienen noValidate para que la validación nativa del navegador no bloquee los ejemplos antes del submit. Esto permite probar duraciones negativas y campos vacíos, y ver los mensajes de Zod. El atributo type="number" conserva su comportamiento de edición; las restricciones del modelo se comprueban al enviar, no en cada pulsación.

flatten().fieldErrors agrupa los mensajes por campo. El texto general “Please fix the field errors.” es un mensaje de la aplicación, no flatten().formErrors: este último contiene errores del objeto completo, no un resumen de los campos.

## Demostraciones

- Con el endpoint validado, probar título vacío, duración negativa y duración enviada como string desde curl, Postman o la consola. Comprobar el estado 400 y `{ errors, message }`. Probar JSON mal formado para distinguir el error de lectura del error de validación.
- Antes de validar en el endpoint, agregar temporalmente `await new Promise(resolve => setTimeout(resolve, 2000));`. Comparar v2 con v3: con datos inválidos, v3 muestra errores sin enviar una solicitud. Retirar la demora al terminar.
- Con v4 y datos válidos, activar DevTools > Network > Offline. Debe aparecer el mensaje del catch. Una respuesta HTTP 400 o 500 se maneja mediante response.ok, no provoca por sí sola el rechazo de fetch.
- Con v5, repetir las pruebas de validación. La acción recibe datos adaptados, no FormData. En éxito, no devuelve un estado: ejecuta revalidatePath y redirect fuera del try/catch de persistencia. Para simplificar esta versión, el cliente no captura fallos de comunicación ni errores inesperados; el manejo de comunicación se demuestra con fetch en v4.

Las primeras versiones conservan router.push y router.refresh para seguir la guía. La invalidación y redirección de la última versión se realizan en el servidor. No queda ninguna demora artificial activa.

`Plan.md` conserva las notas previas; esta secuencia sigue la organización actual de la guía.

Los botones de envío usan `<button type="submit">` y estilos en el módulo CSS del formulario. El componente compartido `SubmitButton` se extrae recién en 4-1, al trabajar consistencia.
