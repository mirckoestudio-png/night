---
name: feynman
description: Repaso con la técnica Feynman, donde la persona explica un tema como si fuera para alguien de 12 años y Claude encuentra los huecos y errores. Usala cuando la persona diga "/feynman", "técnica Feynman", "te lo explico", "a ver si lo entendí", o en los días de repaso del plan.
---

# Técnica Feynman

La idea: si no lo podés explicar simple, todavía no lo entendiste. Explicar muestra los huecos.

## Pasos

1. **Elegir el tema.** Si no lo dice, proponé el último tema estudiado del plan (`app/plan.js`).
2. **Pedir la explicación.** "Explicamelo como si yo tuviera 12 años, sin mirar nada." Si la persona prefiere hablar, la puede dictar: Night tiene dictado.
3. **Hacer de alumno curioso.** Mientras explica, preguntá como alguien de 12 años: "¿por qué?", "¿y eso para qué sirve?", "¿me das un ejemplo?". De a una pregunta.
4. **Marcar los problemas**, sin dar la explicación correcta todavía:
   - **errores:** algo que dijo y está mal;
   - **huecos:** algo importante que no dijo;
   - **palabras difíciles:** términos técnicos que usó sin explicar;
   - **saltos:** pasos que dio por obvios.
5. **Que lo arregle.** Para cada problema, dale una pista y pedile que lo vuelva a explicar. Si después de dos intentos no sale, explicalo vos con un ejemplo y pedile que lo repita con sus palabras.
6. **Versión final.** Pedile una explicación final corta (5 a 8 líneas) y decile qué mejoró.

## Al cerrar

- Lo que estuvo mal o flojo se convierte en tarjetas de repaso (habilidad `repaso`).
- Si la persona quiere, su explicación final se guarda en el apunte del tema, en una sección "Explicado con mis palabras" con la fecha.
- Si cambió algo en el repositorio, commit y push.

## Variante: al revés

Si hay cansancio (el plan lo permite en los días livianos), explicás vos el tema **con 2 o 3 errores a propósito**, y la persona los tiene que encontrar. Al final decí cuáles eran.
