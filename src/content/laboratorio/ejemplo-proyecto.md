---
titulo: "Ejemplo: lectura de un sensor de efecto Hall con Arduino"
descripcion: Plantilla de proyecto de laboratorio. Está en borrador y no se publica.
fecha: 2026-12-11
etiquetas: [arduino, sensores]
estado: idea
borrador: true
---

## Material

- Arduino Uno
- Sensor de efecto Hall
- Imán

## Código

```cpp
const int PIN_HALL = 2;

void setup() {
  pinMode(PIN_HALL, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  Serial.println(digitalRead(PIN_HALL) == LOW ? "Imán detectado" : "-");
  delay(200);
}
```
