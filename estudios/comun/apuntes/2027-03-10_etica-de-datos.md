# Uso ético de los datos y la ley argentina de datos personales

- **Carreras:** Ciencia, Tecnología y Sociedad (LAyGD). Sirve para todas las materias de datos de las tres carreras.
- **Fuente:** elaboración propia para Night. Base: [Ley 25.326 de Protección de los Datos Personales, texto actualizado (InfoLEG)](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm) y [Introducción a la estadística, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-introduccion-estadistica), "Diseño experimental y ética". Consultados el 2026-12-24. Es un resumen para estudiar, no asesoramiento legal: las leyes cambian, así que revisá el texto vigente.
- **Fecha:** 2026-12-24
- **Días del plan:** 10/3

## En palabras simples

Detrás de cada fila de una tabla hay **una persona**. Que un dato se *pueda* juntar no quiere decir que se *deba*.

La pregunta que ordena todo: **¿esta persona sabe para qué uso su dato, y estaría de acuerdo?**

## Conceptos clave

### Qué dice la ley 25.326

- **Dato personal:** información de cualquier tipo sobre una persona **determinada o determinable** (art. 2). Un nombre, y también una combinación de datos que permita saber quién es.
- **Dato sensible:** origen racial y étnico, opiniones políticas, convicciones religiosas, filosóficas o morales, afiliación sindical, y **salud** o vida sexual (art. 2). **Nadie puede ser obligado a darlos** (art. 7).

| Principio | Qué pide |
|---|---|
| **Calidad** (art. 4) | datos ciertos, adecuados y **no excesivos** para el fin |
| **Finalidad** (art. 4) | no usarlos para algo distinto o incompatible con lo que motivó juntarlos |
| **Destrucción** (art. 4) | borrarlos cuando ya no hacen falta |
| **Consentimiento** (art. 5) | **libre, expreso e informado** (con excepciones, como las obligaciones legales) |
| **Información** (art. 6) | avisar antes para qué son, quién los tiene y si es obligatorio contestar |
| **Seguridad** (art. 9) | protegerlos de pérdidas y accesos no autorizados |
| **Confidencialidad** (art. 10) | el secreto sigue **aunque dejes ese trabajo** |

**Tus derechos:** **acceder** a lo que tienen de vos, y te lo tienen que dar dentro de los 10 días corridos (art. 14); **rectificar, actualizar o suprimir**, en hasta 5 días hábiles (art. 16). Si no cumplen, existe la acción de **hábeas data**.

**Disociar:** tratar los datos para que **no se puedan asociar** a una persona. Las encuestas y estadísticas quedan afuera de la ley solo si los datos no se pueden atribuir a nadie (art. 28).

### Sacar el nombre no alcanza

Fecha de nacimiento, código postal y género, juntos, pueden señalar a una sola persona en un pueblo chico. Por eso se **agrupa** (edad entre 20 y 29 en vez de la fecha) y no se publican grupos de muy pocas personas.

### Más allá de la ley

- **Sesgo:** un modelo aprende de datos del pasado. Si antes hubo discriminación, la repite con aspecto de objetivo.
- **Transparencia:** poder explicar por qué el sistema decidió eso.
- **Responsabilidad:** "lo dijo el algoritmo" no es una respuesta. Alguien lo eligió.
- **Honestidad:** no recortar un gráfico ni esconder los casos que no convienen.

## Un ejemplo

**Un club quiere una base de sus socios.** Propone guardar nombre, teléfono, DNI, religión y enfermedades, y vender la lista a una marca deportiva.

- Nombre y teléfono: tienen un fin claro. Bien, avisando.
- DNI: solo si hace falta. ¿Alcanza con un número de socio?
- **Religión: excesivo y sensible.** No tiene nada que ver con el fin.
- Enfermedades: sensible. Nadie está obligado a darlo. Un apto médico puede cumplir el mismo fin sin guardar el detalle.
- **Vender la lista: otro fin.** Necesita consentimiento para ceder los datos (art. 11).

## Para qué te sirve

- Diseñar una base empieza por preguntarse **qué no guardar**.
- **Night es un buen caso:** el repositorio es público, y por eso no lleva nombres, documentos ni mails personales.

## Preguntas de práctica

1. ¿Cuáles son sensibles? Teléfono, afiliación a un sindicato, diagnóstico médico, nota de un examen.
2. Juntaste mails para mandar apuntes. ¿Los podés usar para vender un curso?
3. Una tabla sin nombres tiene edad, pueblo de 300 habitantes y profesión. ¿Es anónima?
4. Un sistema elige a quién entrevistar aprendiendo de las contrataciones de los últimos 20 años. ¿Qué riesgo hay?
5. Explicá con tus palabras por qué juntar menos datos también protege a quien los guarda.

---

## Respuestas

1. La afiliación sindical y el diagnóstico médico. El teléfono y la nota son personales, pero no sensibles según la ley.
2. No sin consentimiento: es una finalidad distinta.
3. Probablemente no. Si hay una sola médica de 40 años en el pueblo, ya sabés quién es: es determinable.
4. Que repita las preferencias del pasado: si casi no se contrataba a mujeres, las va a puntuar peor.
5. Lo que no guardaste no se puede filtrar, robar ni usar mal. Menos datos, menos riesgo y menos para cuidar.
