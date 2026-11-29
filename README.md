# Tinta en Común — Muro Interactivo

Aplicación web desarrollada como proyecto final de **Programación Web** en el **ITLA**. Consiste en un muro editorial multipanel donde los visitantes pueden leer publicaciones de forma abierta y los usuarios registrados pueden crear, editar y eliminar sus propias entradas.

## Demo en vivo

Puedes explorar **Tinta en Común** desplegado en GitHub Pages aquí:
[https://danelyp225.github.io/proyecto_final_tinta_en_comun_p-web/](https://danelyp225.github.io/proyecto_final_tinta_en_comun_p-web/)

## Características principales

- **Lectura pública en muro editorial:** Visualización de publicaciones en cuadrícula multipanel con paleta zafiro, blanco perla y naranja brasa.
- **Autenticación de usuarios:** Registro e inicio de sesión con usuario, clave, nombre y apellido integrados con Firebase Authentication y perfil en Cloud Firestore.
- **Gestión completa de entradas (CRUD):** Redacción de nuevas publicaciones en tiempo real (`onSnapshot`), edición y eliminación restringidas exclusivamente al autor autenticado desde la vista de detalle.
- **Lectura detallada y archivo del autor:** Vista completa para textos extensos con acceso a otras publicaciones del mismo autor.

## Tecnologías utilizadas

- **Frontend:** React (ES6), JavaScript
- **Estilos:** Tailwind CSS v4 (compilado a CSS estático mediante `@tailwindcss/cli`)
- **Backend / Base de datos:** Firebase Authentication y Cloud Firestore
- **Despliegue:** GitHub Actions y GitHub Pages

## Capturas de pantalla

![Muro principal](public/img/muro.jpg)
![Autenticación](public/img/auth.png)
![Crear publicación](public/img/nueva-publicacion.jpg)
![Vista de detalle y edición](public/img/detalle-edicion.jpg)