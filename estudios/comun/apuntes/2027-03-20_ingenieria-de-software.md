# Ingeniería de software: requerimientos, ciclo de vida y gestión de proyectos

- **Carreras:** Sistemas I (Desarrollo Web, UNdeC, 1.er cuatrimestre).
- **Fuente:** elaboración propia para Night. Base: [Introducción a la ingeniería del software, de Pradel y Raya (Universitat Oberta de Catalunya)](https://openaccess.uoc.edu/bitstream/10609/69245/5/Ingenier%C3%ADa%20del%20software_M%C3%B3dulo%201_%20Introducci%C3%B3n%20a%20la%20ingenier%C3%ADa%20del%20software.pdf); [programa 2026 de Ingeniería de Software I (UNLP)](https://www.info.unlp.edu.ar/wp-content/uploads/2026/04/Ingenieria-de-Software-1.pdf), para ver qué temas entran; y el [Manifiesto Ágil](https://agilemanifesto.org/iso/es/manifesto.html) con sus [principios](https://agilemanifesto.org/iso/es/principles.html). Consultados el 2026-12-24. El programa de la UNdeC manda.
- **Fecha:** 2026-12-24
- **Días del plan:** 20/3

## En palabras simples

Programar es poner ladrillos. **La ingeniería de software es todo lo que hace falta para que la casa sirva y no se caiga**: entender qué necesita la gente, planificar, construir, probar y mantener.

Muchos proyectos no fallan por el código, sino porque construyeron bien **la cosa equivocada**.

## Conceptos clave

- **El software es distinto:** es intangible, copiarlo casi no cuesta, no se desgasta (si falla, fallan todas las copias) y envejece rápido.
- **Partes interesadas (*stakeholders*):** todas las personas afectadas: quien paga, quien usa, quien mantiene.

### Requerimientos (o requisitos)

Son las **necesidades y restricciones** que tiene que cumplir el producto.

| Tipo | Contesta | Ejemplo |
|---|---|---|
| **Funcional** | ¿qué hace? | "Permite marcar un tema como estudiado" |
| **No funcional** | ¿cómo de bien? | "Abre en menos de 2 segundos con datos móviles" |

- **Un buen requerimiento se puede comprobar.** "Que sea rápido" no; "menos de 2 segundos", sí.
- **Cómo se consiguen:** entrevistas, cuestionarios, observar cómo trabaja la gente, lluvia de ideas y **prototipos** (mostrar un dibujo o una maqueta).
- **Por qué cuesta:** el lenguaje es ambiguo, y cada parte sabe cosas que la otra no.

### Ciclo de vida: en qué orden se trabaja

- **En cascada:** requisitos → análisis y diseño → implementación → pruebas → mantenimiento. Una etapa atrás de otra. Simple, pero **tolera mal los cambios**: recién ves algo andando al final.
- **Iterativo e incremental:** se repite el ciclo en vueltas cortas, y cada una entrega un pedazo que funciona.
- **Ágil:** valora más a las personas, el software que anda, la colaboración con el cliente y responder al cambio, que los procesos, la documentación extensa, el contrato y seguir un plan. **No dice que lo segundo no sirva.** **Scrum** es el método ágil más conocido: trabaja en vueltas cortas llamadas *sprints*.

### Gestión del proyecto

Es equilibrar tres cosas: **alcance** (qué se incluye), **tiempo** y **costo**. Si cambia una, hay que compensar con alguna de las otras. "Más funciones, en menos tiempo y con la misma plata" no cierra.

### Mantenimiento

- **Correctivo:** arreglar errores.
- **Evolutivo:** agregar o adaptar funciones.

## Un ejemplo

**Una app de turnos para una peluquería.**

1. **Interesados:** la dueña, quienes cortan, la clientela.
2. **Funcionales:** reservar un turno; cancelarlo; ver la agenda del día.
3. **No funcionales:** que se use desde el celular; que solo el personal vea los teléfonos.
4. **Primera vuelta:** solo reservar y ver la agenda. Se prueba una semana.
5. **Aparece algo que nadie dijo:** el color tarda 2 horas y el corte 30 minutos. En cascada, enterarse al final sería carísimo. Acá se corrige en la segunda vuelta.

## Para qué te sirve

- El **modelado de datos** es parte del diseño: de los requerimientos salen las entidades y las relaciones.
- Sirve hasta para un proyecto propio: definir qué **no** va a hacer la primera versión.

## Preguntas de práctica

1. ¿Funcional o no funcional? a) exportar a Excel; b) andar sin internet; c) mandar un aviso el día anterior.
2. Reescribí "la app tiene que ser fácil de usar" para que se pueda comprobar.
3. ¿Cuándo conviene la cascada?
4. A mitad del proyecto piden dos funciones más, con la misma fecha. ¿Qué opciones das?
5. Explicá con tus palabras por qué un error en los requerimientos sale más caro que uno en el código.

---

## Respuestas

1. a) y c) funcionales. b) No funcional: es una condición sobre cómo trabaja (aunque se puede discutir si se la mira como función).
2. Por ejemplo: "Una persona que nunca la usó reserva un turno en menos de 1 minuto y sin ayuda".
3. Cuando se sabe bien qué hay que hacer y casi no va a cambiar.
4. Sacar otras funciones (alcance), sumar gente o plata (costo) o correr la fecha (tiempo).
5. Porque sobre él se diseñó, se programó y se probó. Si estaba mal, hay que rehacer todo lo que se apoyó ahí. Es equivocarse en los cimientos y no en la pintura.
