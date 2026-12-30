// Copyright (c) 2026 Enrique Rocha (@soyenriquerocha)
// SPDX-License-Identifier: MIT
// id: er-04c90385
// partida.mjs: una partida que se juega sola. La usa la skill probar-juego para comprobar que se puede ganar y perder.
//
// Está escrita para el juego de arranque («Tres luces»). Cuando cambien las reglas, cambia este archivo en el mismo
// turno. No sabe trucos: solo mira estado() y mueve la palanca, igual que una persona.
//   j.avanzar(segundos) · j.entrada({ x, y, saltar: true }) o null para soltar · j.estado() · j.reiniciar(semilla)
// Todo devuelve promesas.

const TRAMO = 0.15; // segundos entre una decisión y la siguiente: parecido a lo que tarda en reaccionar una persona
const VUELTAS = 700; // tope para no quedarse aquí por siempre si el juego dejara de responder
const distancia = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

/** Lleva al personaje a cada punto de estado().metas, primero al más cercano, hasta que haya resultado. */
async function recorrerMetas(j) {
  let e = await j.estado();
  let camara = 0; // hacia dónde mira la cámara: no se sabe, se aprende viendo hacia dónde camina
  let atorado = 0;
  let lado = 1;
  for (let i = 0; i < VUELTAS && !e.resultado && e.metas?.length; i++) {
    const [mx, mz] = [...e.metas].sort((a, b) => Math.hypot(a[0] - e.x, a[1] - e.z) - Math.hypot(b[0] - e.x, b[1] - e.z))[0];
    // La palanca es relativa a la cámara: arriba es «hacia donde mira». Si está atorado, rodea por un lado y salta.
    const rodeo = atorado > 1 ? lado * 1.2 : 0;
    const giro = camara - Math.atan2(mx - e.x, mz - e.z) + rodeo;
    await j.entrada({ x: Math.sin(giro), y: Math.cos(giro), ...(atorado > 1 ? { saltar: true } : {}) });
    const antes = e;
    e = await j.avanzar(TRAMO);
    const paso = distancia(e, antes);
    if (paso > 0.3) camara = Math.atan2(e.x - antes.x, e.z - antes.z) + giro; // caminó: ya sé hacia dónde mira
    if (paso < 0.3) atorado = Math.min(atorado + 1, 6);
    else if (atorado) {
      atorado--;
      if (!atorado) lado = -lado; // la próxima vez prueba por el otro lado
    }
  }
  await j.entrada(null);
  return j.estado();
}

export default {
  /** Llega a todas las luces antes de que se acabe el tiempo. */
  async gana(j) {
    return recorrerMetas(j);
  },

  /** No hace nada: el tiempo se acaba. */
  async pierde(j) {
    await j.entrada(null);
    let e = await j.estado();
    for (let i = 0; i < 40 && !e.resultado; i++) e = await j.avanzar(5);
    return e;
  },

  /** Momentos que se guardan en pruebas/fotos/. */
  fotos: [
    { nombre: "inicio", hacer: (j) => j.avanzar(0.5) },
    {
      nombre: "caminando",
      hacer: async (j) => {
        await j.entrada({ x: 0, y: 1 });
        await j.avanzar(2);
        await j.entrada(null);
      },
    },
    { nombre: "final", hacer: recorrerMetas },
  ],
};
