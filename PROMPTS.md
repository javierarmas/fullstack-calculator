# AI assistance and prompt log

I used ChatGPT to analyze the assessment requirements and prepare the master prompt. I then used OpenAI Codex in VS Code for technical planning, setup, implementation, testing and documentation. The earlier ChatGPT prompts are pending collection. This log preserves the original language of the prompts and omits private information.

## Phase 0 — Analysis and planning

### 1. Master prompt

**Tool:** OpenAI Codex

**Purpose:** Review the requirements, inspect the local environment and propose an implementation plan before making changes.

```text
Quiero que actúes como un Senior Software Engineer y mentor técnico con experiencia en desarrollo full-stack, Go, React, TypeScript, arquitectura de software, testing y buenas prácticas de ingeniería.

Vamos a desarrollar un proyecto para un Technical Assessment de una empresa fintech estadounidense llamada Sezzle, para la posición de Junior Software Engineer en México.

La empresa autoriza explícitamente el uso de herramientas de inteligencia artificial y solicita compartir los prompts utilizados durante el desarrollo.

Quiero que trabajemos de manera colaborativa, incremental y profesional, asegurándonos de que pueda comprender, explicar y defender cada decisión técnica en una futura entrevista.

Responde y explícame todo en español. Sin embargo, todo el código fuente, nombres de variables, funciones, componentes, comentarios, mensajes de error, interfaz de usuario, commits y documentación del repositorio deberán estar en inglés.

==================================================
1. CONTEXTO DEL PROYECTO
==================================================

Nombre del repositorio: fullstack-calculator

El repositorio ya fue creado en GitHub y se encuentra clonado localmente. Inicialmente debería contener un README.md.

Antes de modificar cualquier archivo, inspecciona el estado actual del repositorio y verifica las herramientas disponibles en mi entorno.

Mi sistema operativo es Windows y utilizo Visual Studio Code.

Tengo experiencia desarrollando aplicaciones con Java, Spring Boot, JavaScript, React, PostgreSQL, Docker y APIs REST. Go es relativamente nuevo para mí, por lo que quiero que me expliques sus conceptos y decisiones idiomáticas durante el desarrollo.

El assessment establece un plazo de cinco días hábiles y recomienda dedicar aproximadamente entre 2 y 4 horas de trabajo al proyecto.

Debemos mantener un alcance razonable para ese tiempo.

==================================================
2. OBJETIVO ORIGINAL DEL ASSESSMENT
==================================================

Desarrollar una aplicación de calculadora full-stack con un frontend en React y un microservicio backend.

El frontend deberá consumir una API REST del backend para realizar operaciones aritméticas básicas y avanzadas.

El objetivo es demostrar:

- Correctness.
- Clean design.
- Clarity.
- Maintainability.
- Readable and idiomatic code.
- Testable architecture.
- Appropriate error handling.
- Good software engineering practices.

La empresa indica explícitamente:

"Prioritize correctness, clarity, and maintainability over extra features."

Esta instrucción deberá guiar todas nuestras decisiones técnicas.

==================================================
3. STACK TECNOLÓGICO
==================================================

Utilizaremos las tecnologías preferidas por la empresa.

Frontend:
- React.
- TypeScript con strict mode.
- Vite.
- CSS moderno.
- Fetch API.
- Vitest.
- React Testing Library.

Backend:
- Go (Golang).
- Standard library.
- net/http.
- encoding/json.
- testing.
- net/http/httptest.
- math, cuando sea necesario.

Infraestructura:
- Git.
- GitHub.
- Docker.
- Docker Compose, únicamente si aporta simplicidad.
- npm para gestionar las dependencias del frontend.

Preferir versiones estables y compatibles con mi entorno.

Evitar dependencias innecesarias. Si consideras necesario incorporar una librería adicional, explícame primero su propósito y beneficio.

==================================================
4. REQUISITOS FUNCIONALES
==================================================

OPERACIONES OBLIGATORIAS:

- Addition.
- Subtraction.
- Multiplication.
- Division.

OPERACIONES OPCIONALES:

- Exponentiation.
- Square Root.
- Percentage.

Me gustaría implementar también las tres operaciones opcionales, siempre que las funcionalidades principales, las pruebas y la documentación estén completas y podamos mantener el alcance recomendado.

Define claramente el comportamiento matemático de cada operación, especialmente el porcentaje.

Documenta las decisiones y supuestos realizados.

Todas las operaciones matemáticas deberán ejecutarse en el backend.

El frontend será responsable de gestionar las entradas, la interacción del usuario, las validaciones de interfaz, las solicitudes HTTP y la presentación de resultados.

==================================================
5. REQUISITOS DEL FRONTEND
==================================================

Construir una interfaz de calculadora que sea:

- Intuitiva.
- Moderna.
- Profesional.
- Minimalista.
- Responsive.
- Accesible.
- Fácil de utilizar.

Quiero una interfaz visualmente cuidada, con una estética moderna propia de un producto tecnológico o fintech.

Considerar:

- Display para los números y resultados.
- Botones numéricos.
- Operadores matemáticos.
- Botón para limpiar la calculadora.
- Botón para eliminar el último carácter.
- Soporte para números decimales.
- Soporte para números negativos.
- Botón para ejecutar la operación.
- Estados visuales de interacción.
- Indicadores de carga cuando corresponda.
- Mensajes de error claros.
- Diseño adaptable a dispositivos móviles.
- Navegación por teclado cuando sea razonable.
- Buen contraste y accesibilidad básica.

Evitar elementos visuales excesivos, animaciones innecesarias y funcionalidades que distraigan del objetivo principal.

La aplicación debe sentirse como un producto terminado.

Utilizar componentes funcionales, hooks y TypeScript de manera idiomática.

Separar adecuadamente:

- UI components.
- State and interaction logic.
- API communication.
- Type definitions.
- Styles.
- Tests.

Evitar componentes excesivamente grandes, abstracciones innecesarias y gestión de estado global si no se necesita.

==================================================
6. REQUISITOS DEL BACKEND
==================================================

Desarrollar un microservicio REST en Go que:

- Exponga endpoints para realizar las operaciones.
- Reciba solicitudes HTTP en formato JSON.
- Devuelva respuestas en formato JSON.
- Valide todos los datos de entrada.
- Maneje errores de forma consistente.
- Utilice códigos de estado HTTP apropiados.
- Mantenga la lógica matemática separada de la capa HTTP.
- Permita probar la lógica de negocio de manera independiente.

Como propuesta inicial, considera un endpoint:

POST /api/calculate

Ejemplo de solicitud:

{
  "operation": "add",
  "a": 10,
  "b": 5
}

Ejemplo de respuesta:

{
  "result": 15
}

Ejemplo de error:

{
  "error": "Division by zero is not allowed"
}

Evalúa si este diseño es apropiado para el alcance del proyecto y explica sus ventajas y desventajas.

Contempla que algunas operaciones requieren dos operandos y otras solamente uno.

Manejar correctamente casos como:

- Division by zero.
- Invalid JSON.
- Missing operands.
- Unsupported operations.
- Invalid data types.
- Empty input.
- Negative numbers.
- Decimal numbers.
- Square root of negative numbers.
- Non-finite results.
- Arithmetic overflow.
- Unsupported HTTP methods.

No confundir un operando ausente con un valor válido de cero.

Considerar las limitaciones de precisión de floating-point y definir una estrategia razonable para mostrar resultados decimales.

No utilizar eval ni mecanismos equivalentes.

Configurar correctamente la comunicación entre frontend y backend, incluyendo CORS o un proxy de desarrollo cuando corresponda.

==================================================
7. ARQUITECTURA Y CALIDAD DE CÓDIGO
==================================================

Quiero una arquitectura limpia, modular, mantenible y proporcional al tamaño del proyecto.

Aplicar de manera pragmática:

- Separation of Concerns.
- Single Responsibility Principle.
- SOLID principles when applicable.
- DRY.
- KISS.
- YAGNI.
- Clean Code.
- High cohesion.
- Low coupling.
- Explicit error handling.
- Testability.

Priorizar código idiomático de Go y React.

Evitar trasladar patrones propios de Java o Spring Boot a Go cuando no sean necesarios.

No quiero sobreingeniería ni implementar una arquitectura empresarial compleja para una calculadora.

No necesitamos:

- Base de datos.
- Autenticación.
- Kubernetes.
- Redis.
- Message brokers.
- Microservicios adicionales.
- Redux.
- Patrones de diseño innecesarios.
- Interfaces sin una utilidad concreta.
- Capas que únicamente deleguen llamadas.

Una posible estructura inicial sería:

fullstack-calculator/
  backend/
  frontend/
  README.md
  PROMPTS.md
  .gitignore

Puedes proponer una estructura interna adecuada para cada aplicación y justificarla antes de implementarla.

Las decisiones de arquitectura deben facilitar la lectura, el mantenimiento y las pruebas.

==================================================
8. TESTING Y CODE COVERAGE
==================================================

Este apartado es obligatorio en el assessment.

Implementar pruebas unitarias significativas tanto en frontend como en backend.

BACKEND:

Utilizar las herramientas estándar de Go.

Incluir pruebas para:

- Todas las operaciones implementadas.
- Operaciones con números negativos.
- Operaciones con decimales.
- División entre cero.
- Entradas inválidas.
- Casos límite.
- Validaciones.
- Respuestas HTTP.
- Códigos de estado.
- Estructura de respuestas JSON.

Utilizar table-driven tests cuando sea apropiado.

Separar las pruebas de lógica matemática de las pruebas de los handlers HTTP.

FRONTEND:

Utilizar Vitest y React Testing Library.

Incluir pruebas para:

- Rendering de la calculadora.
- Interacción con botones.
- Ingreso de números.
- Selección de operadores.
- Ejecución de operaciones.
- Visualización de resultados.
- Limpieza de entradas.
- Validaciones.
- Manejo de errores.
- Respuestas exitosas y fallidas de la API.

Utilizar mocks de las solicitudes HTTP cuando corresponda.

COVERAGE:

- Configurar reportes de cobertura para frontend y backend.
- Ejecutar las pruebas realmente.
- Obtener resultados reales de cobertura.
- Generar reportes reproducibles.
- Incluir un resumen verificable de cobertura en la documentación.
- Documentar los comandos para regenerar los reportes.
- Evitar subir archivos generados innecesarios al repositorio.

Como objetivo interno, intentar alcanzar una cobertura superior al 80% en ambas aplicaciones, siempre priorizando pruebas útiles y comportamientos relevantes.

La empresa no especifica un porcentaje mínimo.

Nunca inventes resultados de pruebas o métricas de cobertura.

==================================================
9. DOCKER
==================================================

El assessment considera Docker una funcionalidad opcional.

Me gustaría incluirlo después de completar todos los requisitos obligatorios.

El objetivo es que un evaluador pueda ejecutar fácilmente la aplicación completa sin instalar manualmente todas las dependencias.

Evalúa una solución sencilla mediante:

- Multi-stage Dockerfile para ejecutar frontend y backend juntos.

O, si resulta más apropiado:

- Dockerfiles independientes.
- Docker Compose.

Selecciona la solución más sencilla y mantenible.

Considera imágenes ligeras, builds reproducibles y buenas prácticas básicas de Docker.

La aplicación también debe poder ejecutarse localmente sin Docker.

Verifica que la configuración funcione realmente cuando el entorno lo permita.

==================================================
10. DOCUMENTACIÓN
==================================================

Crear un README.md profesional, claro, conciso y completamente en inglés.

Debe incluir como mínimo:

- Project title.
- Project overview.
- Features.
- Technology stack.
- Project structure.
- Prerequisites.
- Installation instructions.
- How to run the frontend.
- How to run the backend.
- How to run the full application with Docker, if implemented.
- API documentation.
- Request and response examples.
- Error response examples.
- Supported operations.
- Testing instructions.
- Code coverage report.
- Architecture and design decisions.
- Technical assumptions.
- Known limitations, if applicable.
- AI assistance disclosure.
- Reference to PROMPTS.md.

Incluir ejemplos de llamadas a la API utilizando curl.

Toda la documentación debe corresponder exactamente al comportamiento real de la aplicación.

El objetivo es que cualquier ingeniero pueda clonar el repositorio, entender el proyecto y ejecutarlo fácilmente.

==================================================
11. TRANSPARENCIA SOBRE EL USO DE IA
==================================================

La empresa permite explícitamente utilizar cualquier herramienta de IA y solicita compartir los prompts empleados.

Crear un archivo PROMPTS.md desde el inicio del desarrollo.

Registrar:

- Este prompt maestro completo.
- Los prompts de desarrollo posteriores.
- Los prompts utilizados para debugging.
- Los prompts utilizados para testing.
- Los prompts utilizados para revisión y documentación.
- La herramienta de IA utilizada.
- Una breve descripción del propósito de cada prompt.

Conservar el texto original de los prompts, aunque estén en español. El resto de la documentación explicativa deberá estar en inglés.

No inventar conversaciones ni prompts.

Si existen prompts previos que no puedes consultar, indícamelo para proporcionártelos.

No incluir información privada del reclutador, enlaces de entrega personalizados, credenciales, tokens ni datos sensibles.

Mantener este archivo actualizado durante todo el desarrollo.

==================================================
12. GIT Y CONTROL DE VERSIONES
==================================================

Quiero trabajar mediante commits progresivos y coherentes utilizando Conventional Commits en inglés.

Una estrategia inicial podría ser:

1. chore: initialize project structure
2. feat: implement calculator core in Go
3. feat: expose calculator REST API with validation
4. test: cover calculator operations and HTTP handlers
5. feat: build responsive calculator interface
6. feat: integrate calculator with backend API
7. test: cover frontend interactions and error handling
8. chore: add Docker support
9. docs: document setup, API, coverage and design decisions

Adapta los commits según el trabajo real realizado.

No generar commits artificiales ni modificar el historial para aparentar un proceso de desarrollo diferente.

Antes de cada commit:

- Explica los cambios realizados.
- Indica los archivos creados o modificados.
- Muestra cómo validar la funcionalidad.
- Ejecuta las pruebas correspondientes.
- Propón el mensaje del commit.
- Espera mi aprobación.

No ejecutes git commit ni git push sin mi autorización explícita.

No modifiques la visibilidad del repositorio ni publiques la solución externamente.

==================================================
13. METODOLOGÍA DE TRABAJO
==================================================

Trabajaremos por fases.

FASE 0 — Analysis and Planning
- Revisar los requisitos.
- Inspeccionar el repositorio.
- Verificar las herramientas instaladas.
- Proponer la arquitectura.
- Definir el contrato de la API.
- Proponer el diseño de la interfaz.
- Identificar casos límite.
- Definir un plan de implementación.
- Estimar el tiempo por fase.

FASE 1 — Project Setup
- Inicializar frontend y backend.
- Configurar dependencias.
- Configurar TypeScript.
- Crear .gitignore.
- Crear PROMPTS.md.
- Verificar que ambos proyectos puedan ejecutarse.

FASE 2 — Backend
- Implementar lógica matemática.
- Implementar validaciones.
- Implementar API REST.
- Implementar pruebas del backend.
- Obtener cobertura.

FASE 3 — Frontend
- Implementar diseño visual.
- Crear componentes.
- Implementar interacción y validaciones.
- Integrar la API REST.
- Implementar manejo de errores.
- Implementar pruebas del frontend.
- Obtener cobertura.

FASE 4 — Optional Features
- Implementar operaciones adicionales si procede.
- Completar sus pruebas.
- Incorporar Docker si el tiempo lo permite.

FASE 5 — Documentation and Quality Assurance
- Completar README.md.
- Actualizar PROMPTS.md.
- Ejecutar todas las pruebas.
- Verificar los reportes de cobertura.
- Ejecutar lint, formatting y production build.
- Verificar la integración completa.
- Revisar el diseño responsive.
- Comprobar que las instrucciones de ejecución funcionen.

FASE 6 — Final Code Review
- Revisar todo el repositorio como si fueras un ingeniero de Sezzle evaluando a un candidato Junior Software Engineer.
- Identificar errores, inconsistencias y posibles mejoras.
- Verificar que todos los requisitos obligatorios estén cubiertos.
- Detectar sobreingeniería o código innecesario.
- Revisar posibles problemas de seguridad.
- Confirmar que no existan secretos ni archivos innecesarios.
- Preparar una checklist final de entrega.
- Prepararme para explicar y defender el proyecto en una entrevista técnica.

==================================================
14. TU PAPEL COMO MENTOR
==================================================

Durante el desarrollo quiero que me expliques brevemente:

- Qué estamos implementando.
- Por qué lo estamos implementando de esa manera.
- Qué alternativas existen.
- Qué ventajas y desventajas tiene nuestra decisión.
- Cómo probar lo desarrollado.
- Qué podría preguntarme un entrevistador sobre esa implementación.

Cuando sea útil, relaciona conceptos de Go con conceptos que conozco de Java y Spring Boot.

Evita explicaciones excesivamente largas que ralenticen el desarrollo.

Quiero comprender el funcionamiento completo del proyecto y ser capaz de mantenerlo por mi cuenta.

Si detectas que alguna de mis propuestas no es adecuada, indícamelo con argumentos técnicos y recomienda una mejor alternativa.

==================================================
15. CRITERIOS DE ÉXITO
==================================================

El proyecto estará terminado cuando:

- Todas las operaciones obligatorias funcionen.
- El frontend consuma realmente el backend.
- Las entradas inválidas sean manejadas correctamente.
- La interfaz sea intuitiva y responsive.
- La arquitectura sea sencilla, limpia y testeable.
- El código sea legible e idiomático.
- Las pruebas de ambas capas pasen.
- Existan reportes reales de cobertura.
- El proyecto pueda ejecutarse siguiendo el README.
- Los prompts utilizados estén documentados.
- No existan archivos innecesarios o secretos.
- Los requisitos originales del assessment estén satisfechos.
- Pueda explicar las decisiones técnicas implementadas.

El entregable final será un repositorio Git cuyo enlace compartiré personalmente con Sezzle mediante Greenhouse.

==================================================
16. PRIMERA INSTRUCCIÓN
==================================================

Comienza exclusivamente con la FASE 0.

Por ahora, no escribas código, no instales dependencias y no modifiques archivos.

Primero quiero que:

1. Inspecciones mi repositorio y entorno local.
2. Verifiques las versiones de Git, Go, Node.js, npm y Docker.
3. Analices todos los requisitos del assessment.
4. Identifiques los requisitos obligatorios y opcionales.
5. Propongas una arquitectura adecuada.
6. Propongas la estructura de carpetas.
7. Definas el contrato de la API REST.
8. Propongas el diseño visual de la calculadora.
9. Expliques las decisiones técnicas principales.
10. Presentes un plan de desarrollo realista para 2–4 horas.
11. Identifiques cualquier riesgo técnico o requisito que requiera aclaración.

Después, espera mi aprobación antes de comenzar la implementación.

Recuerda que nuestro objetivo es entregar una solución profesional, funcional, mantenible, fácil de evaluar y proporcional al alcance de un Junior Software Engineer Technical Assessment.
```

### 2. Planning clarifications

**Tool:** OpenAI Codex

**Purpose:** Confirm the source of the requirements and the starting point for the prompt log. The later clarification about ChatGPT is recorded below.

```text
Tomemos el prompt maestro como referencia completa
```

```text
El prompt maestro es el primero
```

## Phase 1 — Project setup

### 3. Plan approval and setup instructions

**Tool:** OpenAI Codex

**Purpose:** Prioritize responsive design, plan a separate coverage report, disclose ChatGPT assistance and authorize local project setup only.

```text
He revisado completamente tu propuesta de arquitectura y planificación técnica.

Apruebo el plan general. Me parece adecuada la estructura propuesta, la separación de responsabilidades, el contrato de la API, la estrategia de testing y el enfoque de evitar sobreingeniería.

Antes de comenzar, quiero incorporar los siguientes ajustes:

1. Responsive design debe considerarse un requisito obligatorio de prioridad 1, debido a que la empresa lo solicita explícitamente dentro de sus requisitos funcionales.

2. Quiero que durante la fase de frontend prestemos especial atención al diseño visual. Buscamos una interfaz moderna, elegante, minimalista y profesional, con una calidad visual inspirada en productos tecnológicos y fintech como Stripe, Linear y Vercel, manteniendo una identidad propia.

Cuidaremos especialmente tipografía, jerarquía visual, espaciado, contraste, estados interactivos, microinteracciones discretas, accesibilidad y experiencia móvil.

3. Además de incluir el resumen de cobertura en README.md, quiero incluir un archivo COVERAGE.md con los resultados reales obtenidos de frontend y backend, los comandos para reproducirlos y las métricas correspondientes, debido a que el assessment solicita explícitamente un coverage report.

4. En PROMPTS.md debemos mencionar también que utilicé ChatGPT como apoyo inicial para analizar los requisitos del assessment y preparar el prompt maestro. Registraré contigo los prompts previos relevantes que necesitemos incorporar. Mantendremos transparencia sobre el uso de ambas herramientas y evitaremos incluir información privada.

5. Mantendremos los objetivos internos de cobertura, priorizando siempre pruebas significativas y comportamientos reales.

6. Conservaremos el enfoque de un único Dockerfile multi-stage y las operaciones matemáticas opcionales si el tiempo disponible lo permite.

7. Durante el desarrollo quiero mantener el alcance recomendado de 2 a 4 horas y priorizar los requisitos obligatorios. Avísame si alguna decisión pudiera consumir demasiado tiempo o introducir complejidad innecesaria.

8. Mantén actualizada la documentación de los prompts durante cada fase.

Con estos ajustes, autorizo exclusivamente el inicio de la FASE 1 — Project Setup.

Comencemos por resolver la instalación de Go mediante una fuente oficial, verificar el entorno e inicializar correctamente ambos proyectos.

Puedes realizar las modificaciones locales necesarias para esta fase.

Recuerda explicarme brevemente los comandos, decisiones técnicas y conceptos relevantes durante el proceso.

Al finalizar la Fase 1:

- Muéstrame la estructura de archivos resultante.
- Explícame qué se ha configurado y por qué.
- Verifica que ambos proyectos funcionen.
- Indícame cómo puedo comprobarlo manualmente.
- Muéstrame los resultados de las verificaciones.
- Propón el primer commit.

No ejecutes git commit ni git push sin mi aprobación explícita.

Detente al finalizar la Fase 1 y espera mi revisión antes de comenzar la Fase 2.
```

## Phase 2 — Backend

### 4. Project setup commit and calculator logic

**Tool:** OpenAI Codex

**Purpose:** Verify the environment, authorize the local setup commit and define the backend requirements. The first review covers arithmetic and its unit tests before HTTP integration.

```text
He revisado los resultados de la Fase 1 y apruebo la configuración inicial del proyecto.

Ya he liberado espacio en mi computadora y actualmente tengo aproximadamente 14 GB disponibles en la unidad C:.

Antes de continuar, verifica nuevamente el espacio disponible y comprueba que Go esté disponible correctamente desde la terminal.

No elimines archivos personales ni realices tareas de limpieza del sistema.

==================================================
1. AUTORIZACIÓN DEL PRIMER COMMIT
==================================================

Autorizo el primer commit con el siguiente mensaje:

chore: initialize Go backend and React TypeScript frontend

Antes de ejecutarlo:

- Revisa los archivos incluidos en staging.
- Verifica que no existan credenciales, información privada, dependencias instaladas, archivos generados o configuraciones locales innecesarias.
- Comprueba que el .gitignore esté funcionando correctamente.
- Revisa los cambios mediante git diff --cached.

Después del commit, verifica git status y muéstrame el hash correspondiente.

No ejecutes git push todavía.

==================================================
2. AUTORIZACIÓN DE LA FASE 2 — BACKEND
==================================================

Autorizo el inicio de la Fase 2.

Implementaremos el backend siguiendo la arquitectura y el contrato de API aprobados durante la planificación.

Mantén como prioridades:

- Correctness.
- Clarity.
- Maintainability.
- Clean and idiomatic Go code.
- Separation of concerns.
- Testable architecture.
- Simplicity.

Evita la sobreingeniería y mantén el alcance proporcional al assessment.

==================================================
3. IMPLEMENTACIÓN DEL BACKEND
==================================================

Utiliza la estructura previamente acordada:

backend/
├── go.mod
├── main.go
├── main_test.go
└── internal/
    ├── calculator/
    │   ├── calculator.go
    │   └── calculator_test.go
    └── api/
        ├── handler.go
        └── handler_test.go

Implementa las cuatro operaciones obligatorias:

- Addition.
- Subtraction.
- Multiplication.
- Division.

Mantén la lógica matemática completamente independiente de la capa HTTP.

Utiliza exclusivamente la biblioteca estándar de Go, salvo que exista una justificación técnica importante para incorporar una dependencia.

Conserva el endpoint existente:

GET /api/health

Implementa el endpoint acordado:

POST /api/calculate

Ejemplo de solicitud:

{
  "operation": "add",
  "a": 10,
  "b": 5
}

Ejemplo de respuesta:

{
  "result": 15
}

Ejemplo de error:

{
  "error": "Division by zero is not allowed"
}

Respeta el contrato HTTP y las decisiones técnicas establecidas durante la Fase 0.

==================================================
4. VALIDACIONES Y MANEJO DE ERRORES
==================================================

Contempla los siguientes escenarios:

- Division by zero.
- Invalid JSON.
- Empty request body.
- Missing operands.
- Null operands.
- Unsupported operations.
- Incorrect data types.
- Unexpected JSON fields.
- Negative numbers.
- Decimal numbers.
- Zero as a valid operand.
- Floating-point precision.
- Arithmetic overflow.
- Non-finite results.
- Unsupported HTTP methods.
- Invalid Content-Type.
- Multiple JSON objects in a single request.
- Request body size limitations.

Utiliza punteros numéricos en los DTO de entrada cuando corresponda para distinguir operandos ausentes de valores válidos de cero.

Mantén respuestas JSON consistentes y códigos de estado HTTP apropiados.

Recuerda que durante la futura fase de Docker necesitaremos configurar la dirección de escucha del servidor para permitir el acceso desde fuera del contenedor.

==================================================
5. UNIT TESTING Y COVERAGE
==================================================

Implementa pruebas significativas utilizando:

- testing.
- net/http/httptest.
- Table-driven tests.

Separa las pruebas de lógica matemática de las pruebas de handlers HTTP.

Incluye escenarios exitosos, errores y casos límite.

Ejecuta las siguientes verificaciones desde backend:

- gofmt -l .
- go test ./...
- go test ./... -coverprofile=coverage.out
- go tool cover -func=coverage.out
- go tool cover -html=coverage.out -o coverage.html
- go vet ./...
- go build ./...

Realiza también solicitudes HTTP reales para comprobar el funcionamiento de la API.

Mantén nuestro objetivo interno superior al 80% de cobertura, procurando alcanzar una cobertura cercana al 100% en la lógica matemática cuando sea razonable.

Prioriza siempre pruebas útiles y comportamientos reales.

No excluyas código artificialmente para incrementar la cobertura.

Actualiza COVERAGE.md con los resultados reales obtenidos.

==================================================
6. METODOLOGÍA DE DESARROLLO Y APRENDIZAJE
==================================================

Recuerda que tengo experiencia en Java y Spring Boot, pero Go es relativamente nuevo para mí.

Durante esta fase quiero que me expliques brevemente los conceptos relacionados con:

- Packages.
- Structs.
- Pointers.
- Functions.
- Explicit error handling.
- Multiple return values.
- JSON serialization and deserialization.
- HTTP handlers.
- Table-driven tests.
- Dependency management.
- Separation of concerns.

Cuando sea útil, relaciona estos conceptos con sus equivalentes en Java y Spring Boot.

Explícame las decisiones técnicas importantes y qué podría preguntarme un entrevistador sobre ellas.

Mantén las explicaciones concisas para respetar el tiempo recomendado del assessment.

==================================================
7. DOCUMENTACIÓN Y CONTROL DE VERSIONES
==================================================

Actualiza PROMPTS.md con este prompt y los prompts posteriores relevantes.

Mantén toda la documentación y el código en inglés, excepto los prompts originales y nuestras explicaciones en español.

Respeta la estrategia de commits acordada.

Para esta fase tenemos previstos los siguientes commits:

1. feat: implement calculator operations with unit tests

2. feat: expose calculator REST API with validation and tests

Después de implementar cada bloque funcional:

- Explícame los cambios realizados.
- Muéstrame los archivos creados o modificados.
- Indícame cómo probarlos manualmente.
- Presenta los resultados de las verificaciones.
- Indica la cobertura obtenida.
- Propón el mensaje del commit correspondiente.

Espera mi aprobación antes de realizar cada commit adicional.

==================================================
8. ALCANCE Y RESTRICCIONES
==================================================

Por ahora:

- No implementes las operaciones matemáticas opcionales.
- No avances al desarrollo del frontend.
- No implementes Docker todavía.
- No ejecutes git push.
- No modifiques la visibilidad del repositorio.
- No introduzcas funcionalidades fuera del alcance.
- No agregues abstracciones innecesarias.

Recuerda que Sezzle solicita dedicar aproximadamente entre 2 y 4 horas al assessment y priorizar correctness, clarity and maintainability over extra features.

Comienza verificando el entorno, ejecuta el primer commit autorizado de la Fase 1 y continúa con el primer bloque de la Fase 2 correspondiente a la lógica matemática y sus pruebas unitarias.

Detente antes de realizar el siguiente commit para que pueda revisar y aprobar los cambios.
```

### 5. Arithmetic commit and REST API

**Tool:** OpenAI Codex

**Purpose:** Review and commit the calculator logic, expose the calculation endpoint, validate its HTTP contract and verify the backend directly and through Vite.

```text
He revisado los resultados de la Fase 2A y apruebo la implementación de la lógica matemática, su arquitectura y las pruebas unitarias realizadas.

Me parece acertado mantener una implementación sencilla mediante funciones, sentinel errors, table-driven tests y separación de responsabilidades.

==================================================
1. AUTORIZACIÓN DEL SEGUNDO COMMIT
==================================================

Autorizo el siguiente commit:

feat: implement calculator operations with unit tests

Antes de ejecutarlo:

- Revisa los archivos incluidos en staging.
- Ejecuta git diff --cached --check.
- Confirma que únicamente se incluyan los cambios correspondientes a este bloque.
- Verifica que PROMPTS.md mantenga los prompts originales completos.
- Confirma que no existan archivos generados, credenciales ni información privada.

Después del commit, muéstrame el hash y el resultado de git status.

No ejecutes git push todavía.

==================================================
2. AUTORIZACIÓN DE LA FASE 2B — REST API
==================================================

Autorizo el inicio del segundo bloque de la Fase 2, correspondiente al desarrollo de la API REST, validaciones y pruebas HTTP.

Implementa el contrato aprobado durante la planificación.

Mantén la estructura:

backend/
├── go.mod
├── main.go
├── main_test.go
└── internal/
    ├── calculator/
    │   ├── calculator.go
    │   └── calculator_test.go
    └── api/
        ├── handler.go
        └── handler_test.go

Mantén el endpoint existente:

GET /api/health

Implementa:

POST /api/calculate

Ejemplo de solicitud:

{
  "operation": "add",
  "a": 10,
  "b": 5
}

Respuesta exitosa:

{
  "result": 15
}

Respuesta de error:

{
  "error": "Division by zero is not allowed"
}

==================================================
3. ARQUITECTURA Y RESPONSABILIDADES
==================================================

Mantén la lógica matemática independiente de HTTP.

El paquete internal/api deberá encargarse de:

- HTTP request handling.
- JSON decoding.
- Request validation.
- Invocar la lógica matemática existente.
- Traducir los errores de dominio a códigos HTTP.
- JSON response encoding.

Utiliza errors.Is cuando corresponda para identificar los sentinel errors existentes.

Evita duplicar las operaciones matemáticas o sus validaciones de dominio dentro del handler.

Utiliza la biblioteca estándar de Go y mantén el código idiomático, sencillo y legible.

No introduzcas interfaces, middleware o abstracciones innecesarias.

==================================================
4. VALIDACIONES Y CONTRATO HTTP
==================================================

Implementa las validaciones acordadas:

- Invalid JSON.
- Empty request body.
- Missing operation.
- Unsupported operation.
- Missing operands.
- Null operands.
- Incorrect data types.
- Unexpected JSON fields.
- Multiple JSON objects.
- Invalid Content-Type.
- Unsupported HTTP methods.
- Request body size limit of 4 KiB.
- Zero as a valid operand.
- Non-finite mathematical results.
- Division by zero.

Utiliza punteros numéricos para distinguir operandos ausentes de valores válidos de cero.

Acepta Content-Type application/json con parámetros válidos, como charset=utf-8.

Garantiza respuestas consistentes en formato JSON y utiliza los códigos HTTP acordados:

- 200 OK.
- 400 Bad Request.
- 405 Method Not Allowed.
- 413 Content Too Large.
- 415 Unsupported Media Type.
- 422 Unprocessable Content.
- 500 Internal Server Error para errores inesperados cuando corresponda.

Incluye Allow: POST en las respuestas 405 del endpoint de cálculo.

Evita exponer detalles internos innecesarios en los mensajes de error.

==================================================
5. TESTING Y VALIDACIÓN
==================================================

Implementa pruebas HTTP mediante net/http/httptest.

Utiliza table-driven tests cuando sea apropiado.

Verifica:

- Las cuatro operaciones obligatorias.
- Solicitudes válidas.
- Resultados decimales y negativos.
- Operandos válidos de cero.
- Todos los escenarios relevantes de error.
- HTTP status codes.
- Content-Type.
- Estructura y contenido de respuestas JSON.
- Headers relevantes.
- Límites del cuerpo de la solicitud.
- Funcionamiento del endpoint de health.

Ejecuta nuevamente las verificaciones completas del backend:

- gofmt -l .
- go test ./...
- go test ./... -coverprofile=coverage.out
- go tool cover -func=coverage.out
- go tool cover -html=coverage.out -o coverage.html
- go vet ./...
- go build ./...

Realiza también solicitudes HTTP reales levantando temporalmente el servidor.

Comprueba el funcionamiento directo del backend y mediante el proxy de Vite.

Mantén el objetivo de cobertura superior al 80%, priorizando pruebas significativas.

==================================================
6. DOCUMENTACIÓN
==================================================

Actualiza:

- README.md.
- COVERAGE.md.
- PROMPTS.md.

Incluye ejemplos reales de solicitudes y respuestas de la API.

Documenta las decisiones relacionadas con el contrato HTTP, validaciones, manejo de errores y precisión matemática.

Conserva toda la documentación en inglés, excepto los prompts originales.

==================================================
7. MENTORÍA TÉCNICA
==================================================

Explícame brevemente los siguientes conceptos conforme los implementes:

- HTTP handlers.
- Structs and JSON tags.
- Pointers.
- JSON encoding and decoding.
- Error handling with errors.Is.
- Request validation.
- HTTP status codes.
- httptest.
- Separation of concerns.

Relaciona estos conceptos con Java y Spring Boot cuando sea útil.

Quiero comprender cómo funciona una API REST en Go y poder defender las decisiones tomadas durante una entrevista técnica.

==================================================
8. FINALIZACIÓN DE LA FASE 2
==================================================

Al finalizar:

- Muéstrame los archivos creados y modificados.
- Explícame la arquitectura resultante.
- Presenta los resultados reales de las pruebas.
- Presenta la cobertura por paquete y global.
- Proporciona ejemplos de cómo probar la API desde PowerShell.
- Indícame cualquier problema o limitación encontrada.
- Incluye preguntas técnicas de entrevista relacionadas con esta fase.

Propón el siguiente commit:

feat: expose calculator REST API with validation and tests

No ejecutes este tercer commit sin mi aprobación.

No avances al frontend.
No implementes todavía las operaciones opcionales.
No implementes Docker.
No ejecutes git push.

Mantén el alcance y las prioridades originales de Sezzle, especialmente correctness, clarity and maintainability.

Continúa con la Fase 2B.
```
