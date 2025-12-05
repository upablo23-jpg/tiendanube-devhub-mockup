# Tiendanube DevHub - Portal de Desarrolladores (Mockup)

Un prototipo interactivo de la nueva experiencia de documentación para developers de Tiendanube, basado en Jobs-to-be-Done.

## 🚀 Inicio rápido

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La app estará disponible en `http://localhost:5173`

## 🎯 Concepto

Este mockup implementa el nuevo enfoque de documentación que pasa de ser un "manual de referencia" a una **experiencia guiada por Jobs-to-be-Done**.

### Flujo principal

1. **Landing**: "¿Qué querés construir hoy?"
2. **Selección**: App o Theme
3. **Guía paso a paso**: Flujo interactivo que acompaña al developer

## 📁 Estructura

```
src/
├── components/
│   ├── Layout.tsx          # Layout principal con header/footer
│   └── Layout.css
├── pages/
│   ├── Home.tsx            # Landing con selector JTBD
│   ├── Home.css
│   ├── AppGuide.tsx        # Guía para crear Apps
│   ├── ThemeGuide.tsx      # Guía para crear Themes
│   └── Guide.css           # Estilos compartidos de guías
├── App.tsx
├── main.tsx
└── index.css
```

## 🎨 Design System

Este proyecto usa [Nimbus Design System](https://nimbus.nuvemshop.com.br/es-AR) de Tiendanube:

- `@nimbus-ds/components` - Componentes React
- `@nimbus-ds/icons` - Iconografía
- `@nimbus-ds/styles` - Tokens y estilos base

## 🛠 Tech Stack

- **React 18** + TypeScript
- **Vite** - Build tool
- **React Router** - Navegación
- **Nimbus DS** - Design System de Tiendanube

## 📝 Próximos pasos sugeridos

- [ ] Agregar búsqueda de documentación
- [ ] Implementar API Reference interactiva (estilo Swagger)
- [ ] Agregar ejemplos de código ejecutables
- [ ] Integrar playground para probar requests
- [ ] Añadir sección de SDKs y templates
- [ ] Implementar dark/light mode toggle
- [ ] Agregar métricas de navegación para iterar

## 📚 Referencias

- [DevHub actual](https://dev.nuvemshop.com.br/)
- [Nimbus Design System](https://nimbus.nuvemshop.com.br/es-AR)
- [API Tiendanube](https://tiendanube.github.io/api-documentation/)
