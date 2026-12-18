# 4-1-b · Diseño responsive

Adaptación progresiva de la vista de resumen mediante un enfoque desktop first.
Se modifica únicamente `src/app/dashboard/(overview)/page.module.css`.
No se incluye `page.tsx`: el JSX y sus clases `cards` y `charts` no cambian.

## Secuencia

Copiar cada versión sobre `src/app/dashboard/(overview)/page.module.css`.
Son versiones completas del mismo archivo; no importarlas simultáneamente.

| Paso | Archivo | Disposición |
| --- | --- | --- |
| 0 | `app/dashboard/(overview)/page-v0.module.css` | Estilos de escritorio: tarjetas en cuatro columnas y gráficos en dos, sin media queries. |
| 1 | `app/dashboard/(overview)/page-v1.module.css` | Hasta 1023 px, tarjetas en dos columnas y gráficos en una. |
| 2 | `app/dashboard/(overview)/page-v2.module.css` | Hasta 639 px, tarjetas también en una columna. Conserva el corte anterior. |

1. Partir de v0 y reducir el ancho de la ventana. Observar cómo las tarjetas y los gráficos quedan con poco espacio.
2. Mostrar las columnas explícitas de los grids: `1fr 1fr 1fr 1fr` y `1fr 1fr`.
3. Agregar el primer corte de v1. Probar a ambos lados de 1023/1024 px y comprobar el paso a dos columnas de tarjetas y una de gráficos.
4. Agregar el segundo corte de v2, después del primero. Probar a ambos lados de 639/640 px: las tarjetas pasan a una columna.
5. Comprobar las tres disposiciones. En ventanas pequeñas se cumplen las dos consultas; la última regla de `cards` prevalece. Los estilos no sobrescritos, como el espacio entre elementos, se conservan.

El dashboard final ya contiene ambas media queries: usar v0 para preparar el
punto de partida. Las capturas de la guía muestran el estado previo y los resultados.
Los cortes se eligen por el espacio que necesita el contenido, no por un modelo
concreto de dispositivo.

Este ejemplo se limita a los grids del resumen. No se pide propagar los cambios
a las demás vistas ni se modifican otros comportamientos responsive del dashboard,
como la navegación. No se usan `repeat`, `minmax` ni componentes nuevos.
