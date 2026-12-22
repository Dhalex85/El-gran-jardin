# Revisión editorial de Gran Jardín

## Hallazgos y decisiones

- La portada tenía un titular largo que cubría el montaje. Se redujo el texto y se eligió una recepción al atardecer con encuadres horizontal y vertical.
- La presentación conservó su composición de dos columnas con una fotografía cálida y un pie discreto.
- Los eventos compartían proporciones muy similares. La boda ocupa ahora una imagen principal y las demás celebraciones tienen una escala menor.
- La galería adoptó una composición de tamaños variados sobre fondo oscuro. El visor conserva navegación por teclado y cierre con Escape.
- Los paquetes pasaron a una lista comparativa con énfasis en la experiencia premium.
- El cotizador acepta fecha y paquete por definir. Los enlaces de eventos y paquetes preseleccionan la opción correspondiente.
- Las preguntas frecuentes y la atención personalizada ayudan a resolver dudas antes de solicitar información.

## Validación

Se revisaron las vistas de 1440 y 1280 píxeles, una tableta de 768 píxeles y un móvil de 390 píxeles. Se probaron el menú, el visor, la selección de paquete y la validación del formulario.

Una muestra local de la compilación de producción en móvil registró LCP de 1196 ms y CLS de 0.0191. Una interacción sintética registró 248 ms. Esta última medición es una muestra de Event Timing, no una estimación de INP de usuarios reales. Conviene medir INP y los demás indicadores con tráfico real después de publicar.

Las pruebas de tipos, compilación, archivos y formato del mensaje de WhatsApp se ejecutan con `npm run check`, `npm run build` y `npm test`.
