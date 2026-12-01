# Catalunya en dades / Cataluña en datos

Web de dades obertes de Catalunya per municipi i secció censal: habitatge, renda, població, ocupació…
Germana de [Girona en dades](https://github.com/nachotronic/girona-dades).

Web de datos abiertos de Cataluña por municipio y sección censal. Hermana de Girona en dades.

## Cómo funciona

Este repositorio **no tiene código propio**: guarda los datos de Cataluña y las Actions.
El código (fuentes, scripts y web) es el de `nachotronic/girona-dades`, que sabe trabajar con
cualquier conjunto de provincias a través de la variable `AMBITO`.

| Action | Qué hace |
| --- | --- |
| **Actualizar datos** (`datos.yml`) | Copia el código de girona-dades, ejecuta las fuentes con `AMBITO=08,17,25,43` y guarda `data/processed` aquí |
| **Publicar web** (`web.yml`) | Construye la web con estos datos y la publica en GitHub Pages |

Las dos aceptan `codi_ref`, la rama de girona-dades que se usa (por defecto `main`).
