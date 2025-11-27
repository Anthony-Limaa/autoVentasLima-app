# Autoventas Lima - Landing Page y Catálogo Web

![Autoventas Lima Logo](./public/logo.png)

Este proyecto es una landing page y catálogo web para Autoventas Lima, una empresa ficticia de venta de vehículos de lujo. La aplicación está construida con React y Vite, y presenta un diseño moderno, oscuro y de alto contraste.

## Características

- **Diseño Moderno y Agresivo**: Inspirado en diseños de alta gama, con un esquema de colores oscuro, acentos vibrantes y formas geométricas.
- **Página de Inicio Dinámica**: Un carrusel automático en la sección principal que muestra los vehículos destacados.
- **Catálogo de Vehículos**: Secciones para mostrar los modelos populares y un catálogo completo.
- **Páginas de Detalles del Vehículo**: Rutas dinámicas para cada vehículo, mostrando información específica, especificaciones y galería de imágenes.
- **Búsqueda Funcional**: Una barra de búsqueda que permite a los usuarios encontrar vehículos por marca, modelo, año y otras palabras clave.
- **Diseño Responsivo**: Totalmente adaptable a dispositivos móviles y de escritorio.
- **Componentes Reutilizables**: Construido con componentes modulares de React para facilitar el mantenimiento y la escalabilidad.

## Tecnologías Utilizadas

- **Frontend**: [React](https://reactjs.org/) (con [Vite](https://vitejs.dev/))
- **Enrutamiento**: [React Router](https://reactrouter.com/)
- **Carrusel**: [React Slick](https://react-slick.neostack.com/)
- **Estilos**: CSS Modules

## Cómo Empezar

Sigue estas instrucciones para obtener una copia del proyecto y ejecutarlo en tu máquina local.

### Prerrequisitos

Asegúrate de tener [Node.js](https://nodejs.org/) instalado. Se recomienda la versión LTS.

### Instalación

1.  Clona el repositorio:
    ```sh
    git clone https://github.com/tu-usuario/autoventas-lima.git
    ```
2.  Navega al directorio del proyecto:
    ```sh
    cd autoventas-lima
    ```
3.  Instala las dependencias:
    ```sh
    npm install
    ```

### Ejecución

Para iniciar el servidor de desarrollo, ejecuta el siguiente comando:

```sh
npm run dev
```

Esto iniciará la aplicación en modo de desarrollo. Abre [http://localhost:5173](http://localhost:5173) (o el puerto que se indique en la terminal) para verla en tu navegador.

## Estructura del Proyecto

```
/
├── public/
│   ├── logo.png
│   └── ...
├── src/
│   ├── assets/
│   │   └── ...
│   ├── components/
│   │   ├── Header/
│   │   ├── HeroSection/
│   │   └── ...
│   ├── data/
│   │   └── vehicles.js
│   ├── hooks/
│   │   └── useSearch.js
│   ├── pages/
│   │   ├── Home/
│   │   ├── Vehicles/
│   │   └── ...
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
└── README.md
```

## Contribuir

Las contribuciones son bienvenidas. Por favor, abre un *issue* para discutir lo que te gustaría cambiar o añade un *pull request*.
