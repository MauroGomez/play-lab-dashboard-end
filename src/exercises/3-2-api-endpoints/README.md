# Ejercicios 3-2: API endpoints

Solución del CRUD de películas y del ejercicio opcional de transacciones.
El live coding conserva únicamente GET /api/movies y PUT /api/movies/[id].
Aquí se reúnen los cinco métodos de cada recurso, incluyendo los dos mostrados en clase.

## Películas

- GET /api/movies?query=Alien: listado filtrado por título, sin distinguir mayúsculas.
- GET /api/movies/[id]: detalle o 404.
- POST /api/movies: JSON con los campos de MovieInput; devuelve 201.
- PUT /api/movies/[id]: actualización con MovieInput; devuelve 404 si no existe.
- DELETE /api/movies/[id]: borrado o 404.

Se conserva la validación mínima de esta etapa (JSON válido); la validación
con esquemas se incorpora en 3-4.

## Transacciones [Opcional]

- GET /api/transactions?query=Matrix: filtra por nombre del usuario o título de película.
- GET /api/transactions/[id]: detalle o 404.
- POST /api/transactions: creación; devuelve 201.
- PUT /api/transactions/[id]: actualización o 404.
- DELETE /api/transactions/[id]: borrado o 404.

POST y PUT reciben JSON con user_id, movie_id, type (rental/purchase)
y status (pending/paid). Ambos asumen el formato esperado, como los endpoints
de películas, sin validar los campos por ahora. Se comprueba la existencia de
usuario y película. El importe se calcula en el servidor según el precio de la película
y la modalidad; en una actualización se recalcula. La fecha se asigna al crear
y se conserva al editar. Los errores inesperados devuelven 500.

## Probar en la aplicación

Estos archivos son ejemplos fuera del árbol de rutas activo. Para ejecutarlos,
exportar temporalmente sus handlers desde los route.ts de src/app/api correspondientes,
o copiar los archivos manteniendo los imports hacia el modelo de este ejercicio.
No se modifican las rutas activas ni se incorporan los controles de autorización
de las clases posteriores.
