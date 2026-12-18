# Pits Lubricentro

## Información básica

**Descripción:** Página web interactiva de un lubricentro. El usuario ingresa su nombre y la patente de su vehículo, elige un servicio y agrega los productos que necesita. La página calcula el total del presupuesto y lo muestra en pantalla. Su objetivo es facilitar el cálculo del costo de un servicio sin errores.

**Autor:** [Tu nombre y apellido]

**Fecha de creación:** 09/12/2026

## Estructura del proyecto

```
pits-lubricentro/
├── index.html    # Estructura de la página: secciones, formulario y zona del resultado
├── styles.css    # Estilos: colores, tipografía, diseño centrado y clase .hide
├── script.js     # Lógica: validaciones, cálculo del total y resultado en pantalla
├── auto.jpg      # Imagen que se muestra en el formulario
└── README.md     # Este archivo
```

- **index.html:** título, dos secciones informativas (con una lista con viñetas y una numerada), formulario con una imagen y pie de página con enlaces.
- **styles.css:** estilos de etiqueta, clase e id; ancho máximo centrado; estilos de botones y campos; clase `.hide` para ocultar el resultado.
- **script.js:** valida los datos, calcula el total y muestra el resultado quitando la clase `.hide`.

## Tecnologías utilizadas

- **HTML5**
- **CSS3**
- **JavaScript** (sin librerías ni frameworks)
- **Git y GitHub** para el control de versiones

## Instrucciones de uso

No hace falta instalar nada ni ejecutar comandos.

1. Descargá o cloná el repositorio:
   ```
   git clone https://github.com/TU-USUARIO/pits-lubricentro.git
   ```
2. Abrí la carpeta del proyecto y hacé doble clic en `index.html` para abrirlo en el navegador.
3. Completá el formulario: nombre del cliente, patente (formato `ABC123` o `AB123CD`), servicio y los productos con su cantidad (podés agregar más con **Agregar producto**).
4. Presioná **Calcular presupuesto** para ver el resultado. Con **Limpiar** el formulario queda como nuevo.

## Contribuciones

Las contribuciones son bienvenidas:

1. Hacé un **fork** del repositorio.
2. Creá una rama: `git checkout -b mi-mejora`
3. Hacé tus cambios y un commit: `git commit -m "Descripción del cambio"`
4. Subí la rama: `git push origin mi-mejora`
5. Abrí un **Pull Request** explicando qué modificaste.
