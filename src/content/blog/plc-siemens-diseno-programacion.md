---
titulo: "PLCs de Siemens: del problema al programa"
descripcion: Cómo se diseña un sistema con autómata Siemens, cómo se configura el hardware y qué instrucciones básicas se usan desde STEP 5 hasta TIA Portal.
fecha: 2026-12-12
etiquetas: [plc, siemens, automatización]
borrador: false
---

Un autómata programable resuelve un problema industrial concreto: arrancar una cinta, llenar un depósito, secuenciar una prensa. El programa es solo una parte. Antes hay que entender el proceso, elegir el hardware y configurarlo; después, probar y documentar. Esta entrada recorre esas fases con autómatas Siemens.

## Proceso de diseño

### 1. Análisis del problema

Se describe qué debe hacer la máquina o el proceso, en qué orden y en qué condiciones. Conviene separar el funcionamiento normal, los modos (manual, automático, paso a paso) y lo que ocurre ante un fallo o una parada de emergencia. La seguridad de las personas no se confía al programa de un autómata estándar: la seta de emergencia actúa por cableado o mediante un equipo de seguridad.

### 2. Lista de entradas y salidas

Se enumeran todos los elementos que el autómata lee (pulsadores, finales de carrera, detectores, sensores analógicos) y los que gobierna (contactores, electroválvulas, pilotos, variadores). Para cada uno: tipo de señal (digital o analógica), tensión, si el contacto es normalmente abierto o cerrado, y la dirección asignada. Esta tabla es la base de todo lo que viene después.

### 3. Elección del equipo

Con el número y tipo de señales se elige la CPU y los módulos, dejando un margen de reserva de en torno al 20 %. También cuentan las comunicaciones necesarias (PROFINET, PROFIBUS, Modbus), la memoria, el tiempo de ciclo y si hay control de movimiento o regulación PID.

### 4. Descripción del funcionamiento

Antes de programar se modela la secuencia. Para procesos secuenciales, el GRAFCET es la herramienta más útil: etapas, transiciones y acciones. Para lógica combinacional basta con ecuaciones o tablas de verdad.

### 5. Programación y simulación

El programa se estructura en bloques y se prueba en el simulador (PLCSIM) antes de tocar la máquina.

### 6. Puesta en marcha y documentación

Se comprueba el cableado señal por señal, se carga el programa y se prueban los modos de funcionamiento. La documentación final incluye esquemas eléctricos, lista de E/S, programa comentado y copia de seguridad.

## Configuración del hardware

En un S7-300 o S7-400 el equipo se monta en un bastidor: fuente de alimentación, CPU y módulos de señal (SM), de función (FM) y de comunicación (CP). En S7-1200 y S7-1500 la idea es la misma, con módulos que se acoplan a la CPU o a un perfil soporte.

Ese montaje físico tiene que reproducirse en el software:

- En STEP 7 clásico, con **HW Config**.
- En TIA Portal, en la **Vista de dispositivos**.

Cada módulo se identifica por su referencia (por ejemplo, `6ES7 214-1AG40-0XB0` para una CPU 1214C DC/DC/DC) y por la versión de firmware. Si la configuración no coincide con el hardware real, la CPU no arranca o señala error.

En la configuración se fijan, entre otras cosas:

- Las direcciones de entradas y salidas de cada módulo.
- La dirección IP y el nombre PROFINET de la CPU y de los equipos de la red.
- Las marcas de ciclo y de sistema, si se van a usar.
- El rango y el tipo de señal de los módulos analógicos (por ejemplo, 4-20 mA o 0-10 V).

### Direccionamiento

Siemens usa por defecto la nemotecnia alemana, la habitual en la documentación en español:

| Área | Alemán | Inglés | Ejemplo |
|---|---|---|---|
| Entradas | E | I | `E 0.0` |
| Salidas | A | Q | `A 4.0` |
| Marcas | M | M | `M 10.1` |
| Palabra de entrada analógica | EW | IW | `EW 256` |

La dirección `E 0.0` es el bit 0 del byte 0 de entradas. En TIA Portal se trabaja sobre todo con variables simbólicas (`"Marcha"`, `"Motor_cinta"`) asociadas a esas direcciones en la tabla de variables.

## Instrucciones

### Lenguajes

STEP 5 programaba los S5 en tres representaciones: AWL (lista de instrucciones), KOP (contactos) y FUP (funciones). STEP 7 las mantuvo y añadió SCL (texto estructurado) y S7-GRAPH (secuencias). En TIA Portal:

- S7-1200: KOP, FUP y SCL.
- S7-1500: además AWL y GRAPH.

### Lógica de bits

Las instrucciones básicas en AWL son las mismas desde STEP 5:

| Instrucción | Significado |
|---|---|
| `U` | Y (AND) |
| `UN` | Y negada |
| `O` | O (OR) |
| `ON` | O negada |
| `=` | Asignación |
| `S` / `R` | Activar / desactivar (set / reset) |
| `FP` / `FN` | Flanco positivo / negativo |

### Ejemplo: marcha y paro con enclavamiento

Pulsador de marcha `E 0.0` (NA), paro `E 0.1` (NC), relé térmico `E 0.2` (NC) y contactor del motor `A 4.0`.

En AWL:

```text
      U(
      O     E      0.0      // Marcha
      O     A      4.0      // Enclavamiento
      )
      U     E      0.1      // Paro (NC)
      U     E      0.2      // Térmico (NC)
      =     A      4.0      // Motor
```

El mismo circuito en SCL:

```st
"Motor" := ("Marcha" OR "Motor") AND "Paro" AND "Termico";
```

El paro se cablea con contacto cerrado: si se rompe el cable, el motor se detiene. Por eso en el programa se consulta con `U` y no con `UN`.

### Otras instrucciones

- **Temporizadores**: en STEP 5 y STEP 7 clásico, `SE`, `SA`, `SI`, `SV`, `SS` sobre los temporizadores `T`; en TIA Portal, los temporizadores IEC `TON`, `TOF`, `TP` y `TONR`.
- **Contadores**: `ZV` y `ZR` (adelante y atrás) en los clásicos; `CTU`, `CTD` y `CTUD` en IEC.
- **Carga y transferencia**: `L` carga un valor en el acumulador y `T` lo transfiere a una dirección. Es la base para mover datos y operar con ellos.
- **Comparación y aritmética**: `==I`, `>I`, `+I`, `*R`, etc., según el tipo de dato.

### Estructura del programa

El programa se divide en bloques:

- **OB** (bloques de organización): los llama el sistema operativo. El `OB1` es el ciclo principal.
- **FC** (funciones): código sin memoria propia.
- **FB** (bloques de función): código con un bloque de datos de instancia que guarda su estado.
- **DB** (bloques de datos): almacenan datos globales o de instancia.

En STEP 5 los equivalentes eran los bloques PB, FB, SB, OB y DB.
