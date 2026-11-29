# Relevo — Strategy Brief, 2026-11-29

Para retomar la estrategia fuera de este repositorio (por ejemplo, con ChatGPT) y volver a construir el sitio con decisiones tomadas. No aprueba oferta, precios ni despliegue. La fuente estratégica sigue siendo `relevo-studio-os`.

Este repositorio es público: aquí no van nombres, datos ni métricas de prospectos.

## Qué leer en este repo
1. `AGENTS.md`: reglas vigentes y decisiones de Fernando.
2. `context/homepage-prototype-status-v1.md`: qué está construido, qué se descartó y por qué.
3. `lib/content.ts`: todo el texto real del sitio, sección por sección.
4. `context/homepage-narrative-v2.md` y `context/relevo-strategy.md`: narrativa y contexto anteriores (algunas partes ya están superadas por las decisiones de abajo).

## Dónde está el sitio
Prototipo local en Next.js, identidad Atlas, ocho láminas: hero, lo que no se ve (problema), visión, soluciones, Systems Lab, método, estudio y conversación. No hay nada desplegado, y relevostudio.com sigue mostrando el sitio anterior.

- **Aprobado:** hero ("Sistemas que trabajan para tu equipo", con tres equipos de ejemplo que rotan) y la conversación final que termina en un borrador de correo a hello@.
- **Construido, sin revisión de fondo:** visión, soluciones, Systems Lab, método y estudio.
- **Rechazada:** lámina 02. Se probaron siete versiones; el detalle está en el documento de estado. La conclusión es que no se puede resolver aislada, sino desde el recorrido completo de la página.

## Decisiones ya tomadas (2026-11-28)
- Relevo se presenta como un estudio de sistemas amplio, no como especialista en catálogos. No hay landing aparte para catálogo.
- Atlas es la única identidad y reemplazará todo lo que hay en relevostudio.com.
- Sin Kheler.cl, Serchi, biografías, nombres ni fotos de los fundadores.
- El método de venta (auditorías con datos públicos, demos por prospecto, diagnóstico pagado) no se publica, porque puede cambiar.
- Contacto: hello@relevostudio.com.
- Sin clientes, logos, testimonios, métricas ni casos inventados. MixGreen es una propuesta, no un cliente.

## Lo que se aprendió del repo de prospección de Julio
Sin datos de prospectos, solo conclusiones:
- Existe un motor de outbound real: radar de señales (empresas que contratan ciertos roles), auditorías nocturnas con datos públicos, una demo por prospecto y una propuesta en PDF.
- Las nueve propuestas archivadas son para e-commerce con problemas de catálogo, y ninguna tiene una respuesta o un cierre registrado. El motor produce material, pero la demanda todavía no está validada.
- Las demos y los PDF usan la identidad anterior y enlazan a relevostudio.com, que va a cambiar.
- De ese trabajo salen cuatro dolores que se repiten:
  1. El mismo dato dice cosas distintas según dónde lo mires.
  2. La información está escrita para personas, no para sistemas.
  3. Las conexiones entre los sistemas son personas.
  4. El error lo descubre el cliente, y tarde.

  En una frase: la operación de la empresa no es legible.

## Preguntas para resolver
En orden de prioridad:

1. **Comprador.** ¿Quién es exactamente? Tamaño de empresa, rol de quien decide, industrias y países de entrada. ¿Mid-market LATAM, o algo más acotado?
2. **Primera compra.** Aunque no se publique, ¿qué compra primero ese comprador: un diagnóstico pagado, un piloto, un sistema completo? El sitio tiene que llevar hacia ese primer paso sin nombrarlo.
3. **Posicionamiento.** ¿Relevo es "forward deployed engineering a demanda" para el mid-market? Si lo es, ¿cómo se dice sin jerga, para un gerente de operaciones o de finanzas?
4. **Recorrido de la página.** Para cada lámina: qué debe entender, sentir y hacer el visitante, y qué no debe decir. ¿El orden actual funciona? ¿Qué papel cumple la lámina 02 dentro de ese orden?
5. **Evidencia sin clientes.** ¿Qué demuestra que sabemos hacerlo? ¿Pueden las demos por prospecto convertirse, anonimizadas, en piezas de Systems Lab?
6. **Conversión y outbound.** Mucha gente llegará desde un PDF o una demo enviada por Julio. ¿El sitio les habla también a ellos? ¿Basta la conversación que termina en un correo?
7. **Transición.** ¿Qué pasa con las demos y PDF que ya circulan con la identidad anterior?

## Qué traer de vuelta
- **Decisiones**, una por pregunta, aunque alguna sea "todavía no".
- **Un mapa del recorrido**, como tabla:

  | Lámina | Objetivo | Idea central (una frase) | Qué no debe decir |
  |---|---|---|---|

Con eso, el sitio se rehace partiendo por la lámina 02.
