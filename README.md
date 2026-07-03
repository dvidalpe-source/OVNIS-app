# Archivo OVNI Perú

App web MVP para explorar historia OVNI, tipos de OVNIS, arquetipos extraterrestres y casos peruanos emblemáticos con enlaces a más información y videos.

## Stack

- React
- Vite
- CSS puro
- Datos editables en `src/ovniData.js`
- Preparada para GitHub Pages

## Instalación local

```bash
npm install
npm run dev
```

Luego abre la URL local que muestre Vite.

## Compilar

```bash
npm run build
```

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub, por ejemplo: `ovni-peru-app`.
2. Sube estos archivos.
3. Instala dependencias:

```bash
npm install
```

4. En `package.json`, puedes añadir esta línea si usarás `gh-pages`:

```json
"homepage": "https://TU-USUARIO.github.io/ovni-peru-app"
```

5. Ejecuta:

```bash
npm run deploy
```

También puedes usar GitHub Actions o activar Pages desde `Settings > Pages` apuntando a la carpeta generada.

## Cómo agregar más casos

Edita `src/ovniData.js` y agrega un objeto nuevo dentro del arreglo `cases`:

```js
{
  id: 'nuevo-caso',
  title: 'Nombre del caso',
  year: 'Año',
  location: 'Lugar, región',
  category: 'Militar',
  ufoType: 'Esfera luminosa',
  encounterType: 'Avistamiento civil',
  status: 'En investigación',
  coordinates: '-12.00, -77.00',
  evidenceLevel: 3,
  summary: 'Resumen narrativo del caso.',
  explanations: ['Explicación posible 1', 'Explicación posible 2'],
  tags: ['Perú', 'OVNI'],
  links: [
    { label: 'Video en YouTube', url: 'https://youtube.com/...', type: 'video' },
    { label: 'Nota o fuente', url: 'https://...', type: 'article' }
  ]
}
```

## Próximas mejoras sugeridas

- Mapa real con Leaflet o Mapbox.
- Fichas con imágenes.
- Sistema de favoritos con localStorage.
- Narración de casos en modo documental.
- Formulario para reportar avistamientos.
- Panel admin para cargar casos sin tocar código.

## Nota editorial

La app debe diferenciar entre reporte, testimonio, evidencia audiovisual, fuente periodística y explicación posible. El objetivo es explorar el misterio sin presentar afirmaciones extraordinarias como hechos comprobados.
