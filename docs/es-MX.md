# Guía rápida en español

Abre **index.html** en tu navegador con los demás archivos en la misma carpeta. La versión portátil generada con `node build.js` funciona por sí sola.

1. Selecciona el idioma del cliente. Prueba la sugerencia con “Busco traslado del aeropuerto”. Verifica el servicio antes de aplicar la sugerencia. Solo cambia el nombre.
2. Sustituye todos los valores de ejemplo. El precio y los cargos se indican en dólares por persona. El descuento se aplica únicamente al tour.
3. Para mostrar el total en pesos mexicanos o reales, captura el valor de un dólar en esa moneda. El tipo de cambio es manual.
4. En **Uso interno**, captura el costo de todo el grupo, incluidos los cargos que debes pagar al proveedor y sin la comisión. La comisión se calcula sobre el total con cargos.
5. Verifica el saldo. Copia la cotización y revísala antes de enviarla. Si falla el portapapeles, selecciona el texto que aparece. Evita compartir capturas con datos internos.

El ejemplo considera tres personas a USD 80 más USD 5 de cargos por persona y 10% de descuento en el tour. El total es USD 231. Con USD 150 de costos y 8% de comisión quedan USD 62.52.

Usa punto o coma decimal sin separar los miles. La aplicación no guarda historial, confirma reservaciones ni procesa pagos. Al cambiar de idioma, revisa los nombres escritos manualmente. Omite los datos personales.
