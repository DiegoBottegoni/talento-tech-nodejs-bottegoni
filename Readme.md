# Proyecto para curso de NodeJs de Talento Tech - API FakeStore

Aplicación de línea de comandos desarrollada en Node.js que permite interactuar con la API pública de FakeStore para consultar, crear y eliminar productos desde la terminal.

## Tecnologías
- Node.js
- ESModules
- Fetch API
- Programación asíncrona (async/await)

## Uso
Ejecutar los siguientes comandos desde la terminal:

Consultar todos los productos:
npm run start GET products

Consultar un producto específico:
npm run start GET products/<productId>

Crear un nuevo producto:
npm run start POST products <title> <price> <category>

Eliminar un producto:
npm run start DELETE products/<productId>

## API externa
https://fakestoreapi.com/

## Autor
Diego Bottegoni
