# Gran Jardín

Demostración comercial de un salón de eventos ficticio. Aplicación independiente con Next.js App Router, React, TypeScript y Tailwind CSS.

## Ejecutar

Desde esta carpeta, instala las dependencias con `npm install` y ejecuta `npm run dev`. Abre http://localhost:3000.

Para comprobar la versión de producción, ejecuta `npm run build` y después `npm start`. La comprobación de tipos está disponible con `npm run check`.

## Personalizar

Edita `src/config/site.ts` para cambiar la marca, colores, logotipo, fotografías, textos, capacidad, instalaciones y paquetes. Los archivos visuales están en `public/`.

- Añade el número de WhatsApp con código de país y solo dígitos. Sin número, el enlace abre el selector de contactos de WhatsApp con el mensaje preparado.
- Completa el teléfono y las URLs de Instagram y Facebook. Los enlaces sociales aparecen cuando se configuran.
- Sustituye la dirección ilustrativa, la nota de ubicación y la consulta del mapa. También puedes pegar la URL de inserción de Google Maps en `mapEmbedUrl`.
- Define `NEXT_PUBLIC_SITE_URL` con el dominio público mediante una variable de entorno. Puedes usar `.env.example` como referencia.
- Sustituye el aviso de privacidad de demostración en `src/components/site-experience.tsx` antes de publicar para un establecimiento real.

El formulario valida los datos en el navegador y prepara un mensaje para WhatsApp. No almacena solicitudes en un servidor.

## Fotografías

Las fotografías son ilustrativas y no representan un establecimiento real. Se descargaron de Pexels y Unsplash y se optimizaron localmente en WebP.

Pexels

- [Portada al atardecer, Agung Pandit Wiguna](https://www.pexels.com/photo/reception-outdoors-2788488/)
- [Patio al atardecer, Tolga Aslantürk](https://www.pexels.com/photo/wedding-reception-venue-10994587/)
- [Ceremonia en el jardín, Soulseeker](https://www.pexels.com/photo/wedding-setup-in-the-garden-14703685/)
- [Mesa entre árboles, Caio Mantovani](https://www.pexels.com/photo/elegant-outdoor-wedding-reception-under-trees-32179373/)
- [Luces de celebración, Ahmed](https://www.pexels.com/photo/outdoor-wedding-venue-in-sunlight-13326534/)
- [Mesa exterior, Roger Ce](https://www.pexels.com/photo/a-wedding-reception-set-up-with-wooden-tables-and-chairs-15477351/)
- [Mesa al aire libre, Josh Withers](https://www.pexels.com/photo/wedding-reception-table-set-on-grass-field-26975888/)
- [Recepción nocturna](https://www.pexels.com/photo/outdoor-evening-event-with-elegant-decor-under-string-lights-30562607/)
- [Patio de recepción](https://www.pexels.com/photo/elegant-outdoor-wedding-reception-setup-28976226/)
- [XV años](https://www.pexels.com/photo/quinceanera-portrait-in-elegant-ball-gown-outdoors-34421926/)
- [Graduación, Emily Ranquist](https://www.pexels.com/photo/photography-of-people-graduating-1205651/)
- [Mesa de jardín, Jonathan Borba](https://www.pexels.com/photo/tables-for-celebration-in-garden-19986477/)

Unsplash

- [Boda](https://images.unsplash.com/photo-1532712938310-34cb3982ef74)
- [Mesa floral](https://images.unsplash.com/photo-1511795409834-ef04bbd61622)
- [Mesa de celebración](https://images.unsplash.com/photo-1519225421980-715cb0215aed)
- [Salón](https://images.unsplash.com/photo-1519167758481-83f550bb49b3)
- [Ceremonia](https://images.unsplash.com/photo-1523438885200-e635ba2c371e)
- [Ramo](https://images.unsplash.com/photo-1519741497674-611481863552)
