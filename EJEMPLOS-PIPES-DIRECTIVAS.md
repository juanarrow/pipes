# Ejemplos de Pipes y Directivas en Angular

Este proyecto contiene 3 ejemplos de **Pipes personalizadas** y 3 ejemplos de **Directivas personalizadas** para aprender estos conceptos fundamentales de Angular.

## 🔧 PIPES PERSONALIZADAS

Las pipes son transformadores de datos en Angular. Toman un valor de entrada, lo procesan y devuelven un valor transformado.

### 1. ReversePipe (`reverse.pipe.ts`)

**Propósito**: Invierte el orden de los caracteres de un string.

**Uso**:
```html
{{ 'hola' | reverse }}
```

**Resultado**: `aloh`

**Conceptos clave**:
- Implementa la interfaz `PipeTransform`
- Método `transform()` recibe el valor a transformar
- Es `standalone: true` (Angular moderno)

---

### 2. CapitalizePipe (`capitalize.pipe.ts`)

**Propósito**: Capitaliza la primera letra de cada palabra en un string.

**Uso**:
```html
{{ 'hola mundo' | capitalize }}
```

**Resultado**: `Hola Mundo`

**Conceptos clave**:
- Divide el string por espacios
- Transforma cada palabra individualmente
- Une el resultado final

---

### 3. RepeatPipe (`repeat.pipe.ts`)

**Propósito**: Repite un string N veces.

**Uso**:
```html
{{ '⭐' | repeat:5 }}
```

**Resultado**: `⭐⭐⭐⭐⭐`

**Conceptos clave**:
- Acepta **parámetros** (el número de repeticiones)
- Sintaxis: `valor | pipeName:parametro`
- Puede tener valores por defecto

---

### Encadenamiento de Pipes

Las pipes se pueden encadenar para crear transformaciones complejas:

```html
{{ 'hola mundo' | capitalize | reverse }}
```

El orden importa: primero capitaliza, luego invierte.

---

## 🎯 DIRECTIVAS PERSONALIZADAS

Las directivas son clases que añaden comportamiento a elementos del DOM.

### 1. HighlightDirective (`highlight.directive.ts`)

**Propósito**: Cambia el color de fondo de un elemento al pasar el mouse sobre él.

**Uso**:
```html
<p appHighlight>Pasa el mouse aquí</p>
<p [appHighlight]="'#ff0000'">Con color personalizado</p>
```

**Conceptos clave**:
- Usa `@HostListener` para escuchar eventos del DOM
- `mouseenter` y `mouseleave`
- Accede al elemento nativo con `ElementRef`
- Acepta inputs para personalizar el color

---

### 2. ClickCounterDirective (`click-counter.directive.ts`)

**Propósito**: Cuenta cuántas veces se ha hecho clic en un elemento y actualiza su texto.

**Uso**:
```html
<button appClickCounter>Haz clic aquí</button>
```

**Resultado**: El botón mostrará "Haz clic aquí (1 clics)", "Haz clic aquí (2 clics)", etc.

**Conceptos clave**:
- Mantiene estado interno (contador)
- Usa `Renderer2` para modificar el DOM de forma segura
- Escucha eventos `click` con `@HostListener`

---

### 3. CopyOnClickDirective (`copy-on-click.directive.ts`)

**Propósito**: Copia texto al portapapeles cuando se hace clic en el elemento.

**Uso**:
```html
<div [appCopyOnClick]="'Texto a copiar'">Haz clic para copiar</div>
<p appCopyOnClick>Este mismo texto se copiará</p>
```

**Conceptos clave**:
- Usa la API del navegador `navigator.clipboard`
- Acepta un Input para especificar qué texto copiar
- Proporciona feedback visual (cambio de color temporal)
- Si no se proporciona texto, copia el contenido del elemento

---

## 🚀 Combinando Pipes y Directivas

Puedes combinar múltiples pipes y directivas en el mismo elemento:

```html
<div 
  appHighlight="#e3f2fd"
  [appCopyOnClick]="textoEjemplo | capitalize">
  {{ textoEjemplo | capitalize }}
</div>
```

Este elemento:
1. Muestra el texto capitalizado (pipe)
2. Se resalta al pasar el mouse (directiva)
3. Copia el texto capitalizado al hacer clic (directiva + pipe)

---

## 📚 Conceptos Importantes

### Pipes vs Directivas

| Característica | Pipes | Directivas |
|---------------|-------|------------|
| Propósito | Transformar datos | Modificar comportamiento/apariencia |
| Uso | En templates con `\|` | Como atributos en elementos |
| Devuelven valor | Sí | No |
| Afectan el DOM | No directamente | Sí |

### Pipes
- Son funciones puras (mismo input = mismo output)
- Se usan para formatear/transformar datos
- No modifican el valor original
- Se ejecutan cada vez que Angular detecta cambios

### Directivas
- Pueden ser de atributo (modifican comportamiento/apariencia)
- Tienen acceso directo al DOM
- Pueden escuchar eventos
- Pueden mantener estado interno

---

## 💡 Ejercicios para Alumnos

### Ejercicios de Pipes

1. Crear una pipe `truncate` que corte un texto después de N caracteres
2. Crear una pipe `sortArray` que ordene un array
3. Crear una pipe `filterByProperty` que filtre un array de objetos

### Ejercicios de Directivas

1. Crear una directiva `appTooltip` que muestre un tooltip al pasar el mouse
2. Crear una directiva `appAutoFocus` que haga focus automático en un input
3. Crear una directiva `appDisableAfterClick` que deshabilite un botón después de hacer clic

---

## 🔍 Estructura del Proyecto

```
src/app/
├── pipes/
│   ├── reverse.pipe.ts
│   ├── capitalize.pipe.ts
│   └── repeat.pipe.ts
├── directives/
│   ├── highlight.directive.ts
│   ├── click-counter.directive.ts
│   └── copy-on-click.directive.ts
├── app.component.ts
└── app.component.html
```

Todos los ejemplos son **standalone**, lo que significa que:
- No necesitan declararse en un módulo
- Se importan directamente donde se usan
- Es la forma moderna de trabajar con Angular

---

## 🎓 Puntos Clave para la Clase

1. **Pipes** son para transformar datos sin modificar el original
2. **Directivas** son para añadir comportamiento a elementos del DOM
3. Ambas son reutilizables y componibles
4. Las pipes se pueden encadenar
5. Las directivas pueden escuchar eventos y modificar el DOM
6. Usar `standalone: true` es la forma moderna de Angular
7. `ElementRef` da acceso al elemento nativo
8. `Renderer2` es la forma segura de modificar el DOM
9. `@HostListener` escucha eventos del elemento host
10. `@Input` permite pasar parámetros a pipes y directivas

