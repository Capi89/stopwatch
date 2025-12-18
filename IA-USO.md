# Uso de Inteligencia Artificial en el desarrollo

Durante el desarrollo de este proyecto se ha utilizado inteligencia artificial como apoyo, principalmente para acelerar la creación de la estructura base y revisar la lógica del manejo del tiempo.

## Modelos de IA utilizados
- ChatGPT 5.2

## Cómo se utilizó la IA
La IA se usó como una herramienta de apoyo, no como un generador automático del proyecto completo. Le pedios el codigo que necesitamos para cada tipo de archivo. Se utilizó para:
- Proponer una estructura inicial del proyecto.
- Revisar la lógica del cronómetro y la cuenta atrás.
- Detectar posibles errores comunes en el uso de temporizadores.
- Mejorar la organización del código.


## Prompts utilizados (ejemplos)
- “Crear un cronómetro en JavaScript sin librerías.”
- “Añadir funcionalidad de vueltas (laps) a un stopwatch.”
- “Implementar una cuenta atrás con horas, minutos y segundos.”
- “Separar stopwatch y countdown en una misma interfaz.”

## Ejemplo de uso directo de la IA
Se utilizó casi tal cual la propuesta de lógica para medir el tiempo usando `Date.now()` junto con `setInterval`, ya que era una solución sencilla, clara y adecuada para los requisitos del ejercicio.

## Ejemplo de corrección manual
Algunas respuestas iniciales proponían múltiples temporizadores activos al mismo tiempo, lo que podía generar errores. En esos casos, se revisó y simplificó el código manualmente para asegurar un control correcto del estado (start, pause y reset).

## Reflexión personal
La IA ha sido útil para agilizar el desarrollo y resolver dudas puntuales, pero la revisión y adaptación manual del código ha sido fundamental para entender realmente cómo funciona la aplicación y mantener el control del proyecto.
