# GILGAMESH — Documentación del proyecto

> Documento de preproducción. Fuente narrativa: `Documento_Maestro_Lore_Gilgamesh.md`.  
> Stack: `@arcadekernel/core` (ECS) + `@arcadekernel/arcade-sound-kit` (SFX procedural), renderer web/canvas.  
> Público: 16+ · Tamaño: S (5–10 min) · Destino: web · Idioma: español · Trato: tú.

---

## 1. Visión y premisa

**GILGAMESH** es un *beat 'em up* 3D para navegador que adapta la Epopeya de Gilgamesh (versión babilónica estándar, doce tablillas) como una experiencia de combate cuerpo a cuerpo contundente, legible y basada en el contraste entre Gilgamesh y Enkidu. La aventura comienza como epopeya de fuerza, prestigio y conquista, y termina como reflexión sobre el duelo, los límites humanos y la responsabilidad de gobernar.

**Premisa:** Gilgamesh, rey semidivino de Uruk, gobierna con arrogancia. Los dioses crean a Enkidu como contrapeso. El enfrentamiento se transforma en amistad; juntos buscan gloria en el Bosque de los Cedros y derrotan a Humbaba; luego matan al Toro del Cielo. Los dioses condenan a Enkidu, cuya muerte destruye la certeza del héroe. Gilgamesh cruza los confines del mundo buscando a Utnapishtim y la inmortalidad, y regresa sin ella, pero con una comprensión distinta de su vida y su ciudad.

**Tesis temática:** la fuerza puede conquistar enemigos y levantar monumentos, pero no puede abolir la mortalidad. La medida final de Gilgamesh no es cuántos seres derrota, sino qué aprende a hacer con el tiempo y el poder que le quedan.

**Promesa de experiencia:**
- Combate cuerpo a cuerpo contundente, legible, basado en el contraste Gilgamesh / Enkidu.
- Jefes con identidad mitológica, patrones claros y peso narrativo.
- Escenarios que evolucionan desde la ciudad amurallada hasta los confines del mundo.
- Curva emocional que transforma la fantasía de poder en historia de pérdida y aceptación.

---

## 2. Stack tecnológico

| Capa | Paquete / tecnología | Uso |
|---|---|---|
| Motor ECS | `@arcadekernel/core` (entrada `simulation`) | Entidades, componentes, sistemas; cero dependencias runtime en la entrada de simulación. |
| SFX | `@arcadekernel/arcade-sound-kit` | SFX procedural por recetas, primitivas en capas, variación, loops, export WAV + manifiesto. |
| Renderer | `@arcadekernel/renderer-canvas` (web) | Implementación HTML5 `<canvas>` del contrato `Renderer`. |
| Plataforma | Web (carpeta estática subible) | Destino `web`: corre en compu y celular. |
| Lenguaje | JavaScript (ES modules) | Consistente con los scripts del kit. |

**Reglas de arquitectura:**
- Toda la lógica de juego vive en sistemas ECS puros (simulación), sin dependencias de render ni de audio.
- El renderer solo pinta el estado; el audio solo reacciona a eventos; ninguno muta el estado de juego.
- Los SFX se definen como recetas (datos), no como archivos binarios; el manifiesto se genera en build.
- Sin multijugador en la v1 (anotado en `PARA_DESPUES`).

---

## 3. Estructura de campaña

| Capítulo | Contenido (tablillas) | Tipo | Jefe / cierre |
|---|---|---|---|
| Prólogo opcional | *Gilgamesh y Aga* | Asedio y combate urbano | Aga capturado y liberado |
| 1. El rey de Uruk | I–II | Presentación y duelo | Enkidu; alianza |
| 2. Juramento de los cedros | III–IV | Preparación y viaje | Presagio de Humbaba |
| 3. El guardián del bosque | V | Acción y jefe de varias fases | Humbaba |
| 4. El precio de la gloria | VI | Defensa urbana y jefe | Toro del Cielo |
| 5. El último día de Enkidu | VII–VIII | Drama, exploración y funeral | Sin jefe |
| 6. Más allá de Mashu | IX | Viaje, pruebas y navegación | Guardianes escorpión (prueba) |
| 7. El barquero | X | Encuentro y travesía | Seres de Piedra |
| 8. La última promesa | XI | Relato, prueba de vigilia y regreso | La planta se pierde |
| Epílogo opcional | XII y poemas sumerios | Aventura sobrenatural | Mundo inferior / destino de Gilgamesh |

---

## 4. Pareja jugable

Durante la primera mitad, Gilgamesh y Enkidu son jugables de forma complementaria (alternancia o cooperativo). En la segunda mitad, la ausencia de Enkidu modifica animaciones, música, densidad de enemigos y el sentido de las recompensas.

| Dimensión | Gilgamesh | Enkidu |
|---|---|---|
| Ritmo | Pesado y dominante | Rápido y reactivo |
| Alcance | Golpes amplios, armas contundentes | Agarre, corto alcance, desplazamiento |
| Control | Interrumpe y desplaza grupos | Aísla, derriba y encadena objetivos |
| Enemigos grandes | Daño concentrado y remate | Exposición de puntos débiles y control |
| Cooperación | Remates y ataques combinados | Preparación y apertura de oportunidades |

Estas capacidades son decisiones de diseño, no habilidades descritas literalmente en las tablillas.

---

## 5. Personajes principales

- **Gilgamesh** — protagonista; rey de Uruk; origen semidivino. Fuerza, alcance, control del espacio, golpes pesados. Límite: no es invulnerable; su fuerza coexiste con errores, dependencia de Enkidu y vulnerabilidad emocional.
- **Enkidu** — contraparte, amigo, coprotagonista. Movilidad, agarres, derribos, golpes rápidos. No es mascota: su pérdida define la segunda mitad.
- **Shamhat** — primer vínculo humano de Enkidu; personaje de capítulo inicial, no combatiente.
- **Ninsun** — madre divina; bendición, santuario, vínculo con Uruk.
- **Shamash / Utu** — dios del sol; protección, luz, vientos contra Humbaba. No es dispensador genérico de poderes.
- **Humbaba / Huwawa** — guardián del Bosque de los Cedros (Enlil). Jefe de gran tamaño, ataques de área, control del espacio, estados de terror, vulnerabilidad al viento.
- **Ishtar / Inana** — antagonista indirecta; desencadena el Toro del Cielo. No combate directamente con Gilgamesh.
- **Anu / An** — concesión del Toro del Cielo.
- **Enlil** — autoridad del orden; designa a Humbaba; sentencia divina.
- **Ea / Enki** — sabiduría, aguas profundas, protección.
- **Siduri** — figura sabia junto al océano; conversación y contrapunto temático.
- **Urshanabi** — barquero; encuentro tenso que pasa de agresión a cooperación.
- **Utnapishtim y su esposa** — supervivientes del Diluvio; revelación del límite humano. No son jefes.
- **Aga de Kish** — antagonista de capítulo opcional (asedio); capturado y liberado.

---

## 6. Panteón y fuerzas sobrenaturales

Los dioses no son una facción uniforme: intereses, decisiones y relaciones en conflicto. Su presencia se manifiesta por sueños, presagios, fenómenos naturales, autoridad ritual o *melammu* (resplandor/aura de temor y majestuosidad). No simplificar a «buenos vs malos».

---

## 7. Bestiario

**Encuentros con apoyo textual:** Gilgamesh vs. Enkidu (duelo → alianza); defensa de Uruk vs. Aga (asedio); Gilgamesh y Enkidu vs. Humbaba; vs. Toro del Cielo; Gilgamesh vs. Seres de Piedra; peligros del mundo inferior.

**No deben ser combate sin etiqueta de adaptación:** hombres escorpión de Mashu (prueba/diálogo), Siduri (conversación), Utnapishtim (revelación), Ishtar (antagonista indirecta), serpiente de la planta (pérdida irreversible), Enkidu enfermo (secuencia dramática).

**Enemigos secundarios originales (etiquetados [ORIGINAL]/[ADAPTACIÓN]):** soldados de Kish, asaltantes de caminos, bestias de la estepa, guardianes menores del bosque, ecos del mundo inferior, criaturas del sendero solar.

**Jefes principales recomendados:** (1) Enkidu — rival que no puede ser sometido; (2) Humbaba — guardián de los siete terrores; (3) Toro del Cielo — devastación enviada por los dioses; (4) Seres de Piedra — fuerza destruida por impulsividad (encuentro corto); (5) Aga — rey sitiado (capítulo adicional).

No añadir a Ishtar, Shamash, Enlil ni Utnapishtim como jefes de la campaña principal.

---

## 8. Localizaciones

Uruk (hub), estepa, campamento de pastores, camino de montañas, Bosque de los Cedros, Uruk bajo el Toro, monte Mashu, sendero del sol, jardín de piedras preciosas, orilla de Siduri, orilla de Urshanabi, Aguas de la Muerte, morada de Utnapishtim, mundo inferior. (14 localizaciones; ver doc maestro §8.)

**Dirección de arte:** adobe, ladrillo, murallas, patios, canales; escala sobrenatural reservada para bosque, Toro, Mashu y mundo inferior; no mezclar símbolos mesopotámicos/griegos/egipcios sin justificar.

---

## 9. Reglas de canon y etiquetas de evidencia

Toda entrada de contenido lleva etiqueta: `[TEXTUAL]`, `[VARIANTE]`, `[INFERENCIA]`, `[ADAPTACIÓN]`, `[ORIGINAL]`, con fuente concreta (ej. `[TEXTUAL — Tablilla V]`). La campaña principal sigue las doce tablillas estándar; los poemas sumerios son complementarios, no capítulos consecutivos. Los enemigos originales no se atribuyen a tablillas.

---

## 10. Adaptación al género (beat 'em up)

- Jefes representan conflicto narrativo además de prueba de habilidad; el patrón principal deriva de un rasgo del personaje.
- No todos los capítulos necesitan jefe (funeral, Siduri, Utnapishtim, regreso requieren espacio narrativo).
- Tras la muerte de Enkidu: reducir oleadas repetitivas; aumentar pruebas de navegación, resistencia, lectura ambiental y diálogo.
- Reglas para jefes: fases comunican cambios de intención; la victoria tiene consecuencia visible en el mundo.

---

## 11. Audio (arcade-sound-kit)

SFX procedural por recetas, sin archivos binarios. Paleta sonora sugerida:
- Uruk: percusión de trabajo, metal, madera, agua, voces colectivas.
- Estepa: viento, animales, respiración, música escasa.
- Bosque de los Cedros: resonancias profundas, crujidos, sonidos de árboles gigantes.
- Toro del Cielo: impacto grave, tierra que se abre, vegetación destruida.
- Duelo: reducción de percusión; melodías de Enkidu reaparecen incompletas.
- Confines del mundo: motivos sostenidos, silencio, sonidos difíciles de localizar.

Nada suena antes del primer clic. Volumen por canal. Instrumentación inspirada, no reconstrucción exacta.

---

## 12. Mundo y canon (resumen)

- **Uruk** centro político y emocional: murallas, templos, canales, talleres, campos, vida ritual.
- Orden cósmico: cielo (dioses), tierra habitada, estepa/naturaleza, límites del mundo, mundo inferior.
- No se fija fecha histórica; la cosmología es narrativa/ritual/mítica, no mapa moderno.

---

## 13. Motivos visuales y sonoros

Murallas de Uruk (poder, civilización, responsabilidad); cedro y puerta (gloria, apropiación, culpa); viento (protección divina); sueños (anticipación, miedo, destino); toro (fuerza divina fuera de control); agua (vida, tránsito, frontera, memoria); serpiente y muda de piel (pérdida de la planta, renovación que escapa); piedra (permanencia, peso, límite); nombre y fama (legado vs inmortalidad); compañero ausente (duelo, transformación).

---

## 14. Reglas de escritura y control de calidad del lore

- Gilgamesh es un rey que aprende, no un héroe perfecto desde el inicio.
- Enkidu es coprotagonista con agencia.
- Shamhat no se reduce a recurso sexual ni villana.
- Ishtar no es antagonista unidimensional.
- Humbaba no es monstruo sin función: guardián bajo autoridad divina.
- No inventar guerra entre dioses como conflicto principal.
- No prometer inmortalidad mediante una última pelea.
- No convertir todos los encuentros narrativos en jefes.

---

## 15. Fases de desarrollo (Game Architect)

1. **Empezar** — entrevista, carpeta lista, juego de arranque, mundo, plan. (Completado: brief en `.arquitecto/brief.md`.)
2. **Mundo** — inventar el mundo, escribir `mundo/CANON.md`.
3. **Plan del juego** — `DISENO.md` + `tareas.json` (lista ordenada y probada).
4. **Escena** — primera escena, ficha de arte, luz/niebla/efectos por capas.
5. **Movimiento / sensación** — tacto del control, cámara, perillas.
6. **Reglas y niveles** — ganar/perder, rivales, oleadas, niveles como datos.
7. **Historia y misiones** — misiones, pistas, diálogos, finales como datos.
8. **Modelos y texturas** — personajes, objetos, superficies en código; licencias.
9. **Sonido** — SFX y música procedural con arcade-sound-kit.
10. **Construir fase** — tarea por tarea, probada, con «sí».
11. **Probar juego** — Chrome, partida ganada/perdida, errores, fotos, FPS, accesibilidad.
12. **Corregir** — reproducir, una causa, un cambio, comparar.
13. **Diversión** — revisar si da ganas de jugarlo (elecciones, opciones dominantes, replay).
14. **Empacar** — compartir (web/itch, app, etc.).
15. **Exportar** — copiar skills al proyecto.
16. **Evolucionar** — revisar playtests y actualizar memoria/reglas/plan.

---

## 16. Decisiones pendientes de dirección

1. Protagonismo: ¿Gilgamesh único controlable o alternancia con Enkidu en la primera mitad?
2. Cooperativo: ¿multijugador local o compañero por IA?
3. Final de campaña: ¿regreso a Uruk (XI) o incluir muerte de Gilgamesh como epílogo?
4. Aga: ¿prólogo, capítulo opcional o expansión?
5. Mundo inferior: ¿epílogo jugable, sueño o contenido adicional?
6. Fidelidad visual: ¿arqueología estilizada o fantasía libre?
7. Violencia y tono: ¿heroico/espectacular, trágico/sobrio, o evolución?

**Recomendación de partida:** campaña centrada en tablillas I–XI; Aga como prólogo opcional; material del mundo inferior como epílogo desbloqueable; Gilgamesh y Enkidu jugables de forma complementaria en la primera mitad, con ausencia perceptible en la segunda.

---

## 17. Glosario de nombres

Gilgamesh / Bilgames; Enkidu; Humbaba / Huwawa; Ishtar / Inana; Shamash / Utu; Anu / An; Ea / Enki; Ninsun / Ninsumun; Utnapishtim; Urshanabi; Siduri; Aga / Agga; Mashu; Seres de Piedra; mundo inferior / Kur.

---

## 18. Fuentes

Ver `Documento_Maestro_Lore_Gilgamesh.md` §14 (bibliografía S1–S10): George, ETCSL, Spar, Hobson, etc.

---

## 19. Estado del proyecto

- **Versión:** 0.1.0 (fundación narrativa + documentación).
- **Hecho:** instalación de skills game-architect; lectura del lore; entrevista completada (brief en `.arquitecto/brief.md`); respuestas en `.arquitecto/respuestas.json`; documentación extensa generada.
- **No hecho (intencional):** no se ejecutó el instalador (no se creó scaffold de juego); no se construyó código de juego. Pendiente a decisión del usuario.

---

*Generado a partir del Documento Maestro de Lore y la entrevista del skill `empezar`.*
