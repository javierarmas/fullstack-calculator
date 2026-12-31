# AI-assisted development

ChatGPT helped analyze Sezzle's assessment brief, explore architectural decisions and prepare development instructions. Technical reports and screenshots were shared with ChatGPT to review results and plan subsequent phases.

OpenAI Codex assisted with implementation, debugging, testing and documentation in Visual Studio Code. Each phase included a review of the work, with automated tests and functional checks throughout development.

This log collects the development prompts by phase. The original Spanish messages appear with brief descriptions in English. Instructions prepared with ChatGPT appear once, in the phase where they were used in Codex. The selection excludes private information and unrelated conversations.

## Contents

- [Supporting ChatGPT prompts](#supporting-chatgpt-prompts)
- [Phase 0 planning](#phase-0-planning)
- [Phase 1 project setup](#phase-1-project-setup)
- [Phase 2 backend](#phase-2-backend)
- [Phase 3 frontend](#phase-3-frontend)
- [Phase 4A advanced operations](#phase-4a-advanced-operations)
- [Phase 4B Docker](#phase-4b-docker)
- [Final engineering review](#final-engineering-review)
- [Final functional corrections](#final-functional-corrections)
- [Final documentation and presentation](#final-documentation-and-presentation)

## Supporting ChatGPT prompts

<details>
<summary>ChatGPT prompts for project planning and theme support</summary>

**Project planning.** Prepare the master instructions in Spanish using Sezzle's requirements and preferred technologies.

```text
Ok perfecto, entonces pasame el promp, se lo damos en espanol, le explicamos todo lo que nos solicita sezzle sin que se nos escape algo, arquictectura limpia etc, los lenguajes que solicitan y eso pues, vamoos!
```

**Theme support.** Explore an optional switch between light and dark modes.

```text
o al menos le agregamos un modo noche tambien, no? que puedas activarlo sencillo
```

</details>

## Phase 0 planning

### 1. Master prompt

Analyze the requirements and propose a plan before changing the project.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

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

</details>

### 2. Planning clarifications

Confirm the requirements source and the starting point for the log.

<details>
<summary>OpenAI Codex clarifications in Spanish</summary>

```text
Tomemos el prompt maestro como referencia completa
```

```text
El prompt maestro es el primero
```

</details>

## Phase 1 project setup

### 3. Plan approval and setup instructions

Approve local setup and prioritize responsive design, coverage reporting and AI disclosure.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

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

</details>

## Phase 2 backend

### 4. Project setup commit and calculator logic

Commit the setup and implement arithmetic with unit tests.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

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

</details>

### 5. Arithmetic commit and REST API

Commit the calculator logic and verify the HTTP contract directly and through Vite.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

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

</details>

## Phase 3 frontend

### 6. API commit and responsive calculator interface

Commit the API and review the responsive interface and accessibility.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
He revisado los resultados de la Fase 2B y apruebo la implementación del backend.

Considero satisfactorios los resultados obtenidos, incluyendo la cobertura global del 94.9%, la cobertura de la API del 98.2%, la cobertura matemática del 100% y las verificaciones HTTP realizadas.

Mantendremos la arquitectura actual sin introducir complejidad adicional para alcanzar artificialmente el 100% de cobertura.

==================================================
1. AUTORIZACIÓN DEL TERCER COMMIT
==================================================

Autorizo el siguiente commit:

feat: expose calculator REST API with validation and tests

Antes de ejecutarlo:

- Revisa los cambios mediante git diff --cached.
- Ejecuta git diff --cached --check.
- Confirma los archivos incluidos.
- Verifica que PROMPTS.md contenga el prompt original correspondiente a la Fase 2B.
- Comprueba que no existan credenciales, archivos generados o información privada.
- Verifica que las pruebas continúen pasando.

Después del commit, muéstrame el hash y el resultado de git status.

No ejecutes git push todavía.

==================================================
2. AUTORIZACIÓN DE LA FASE 3A — FRONTEND UI
==================================================

Comenzaremos el desarrollo del frontend utilizando:

- React.
- TypeScript en strict mode.
- Vite.
- CSS moderno.
- Componentes funcionales.
- HTML semántico.

Dividiremos la Fase 3 en dos bloques:

FASE 3A:
Diseño visual, componentes, estructura, responsive y accesibilidad.

FASE 3B:
Lógica de interacción, integración con la API REST, manejo de estados, errores, pruebas y cobertura.

Por ahora, autorizo exclusivamente la Fase 3A.

==================================================
3. OBJETIVO DE DISEÑO VISUAL
==================================================

Quiero que desarrolles una interfaz de calculadora moderna, elegante, minimalista y profesional.

La empresa está evaluando principalmente correctness, clarity and maintainability, pero también quiero que la interfaz demuestre atención al detalle y calidad de producto.

Busca una calidad visual inspirada en productos tecnológicos modernos como Stripe, Linear y Vercel, manteniendo una identidad visual propia.

El resultado debe sentirse como una aplicación cuidadosamente diseñada y terminada.

Evita una apariencia genérica de plantilla o proyecto tutorial.

Prioriza:

- Visual hierarchy.
- Consistent spacing.
- Clean typography.
- Balanced proportions.
- High-quality interaction states.
- Subtle shadows.
- Consistent border radius.
- Accessibility.
- Responsive design.
- Readability.
- Simplicity.

==================================================
4. DIRECCIÓN VISUAL
==================================================

Como punto de partida, considera:

- Fondo general claro y ligeramente grisáceo.
- Calculadora centrada y visualmente equilibrada.
- Superficie blanca.
- Display oscuro con excelente contraste.
- Color de acento índigo o violeta.
- Botones numéricos de colores neutros.
- Operadores visualmente diferenciados.
- Botón de igualdad con mayor protagonismo visual.
- Tipografía moderna.
- Números tabulares.
- Bordes y sombras sutiles.

Puedes mejorar esta propuesta si encuentras una alternativa visualmente más coherente.

No utilices logos de Sezzle ni reproduzcas su identidad corporativa.

No agregues elementos innecesarios como:

- Navigation bars.
- Dashboards.
- Sidebars.
- Authentication.
- Marketing sections.
- Decorative charts.
- Estadísticas ficticias.
- Historial persistente.
- Funcionalidades ajenas al assessment.

La calculadora debe ser el elemento protagonista.

==================================================
5. COMPONENTES Y ESTRUCTURA
==================================================

Mantén una estructura sencilla y mantenible.

Considera los siguientes componentes:

- App.tsx
- Calculator.tsx
- Display.tsx
- Keypad.tsx

Puedes incorporar un componente adicional para representar los botones si aporta reutilización y claridad.

Evita componentes innecesarios y abstracciones prematuras.

Separa adecuadamente:

- Presentation.
- Component composition.
- Styling.
- Type definitions.

La lógica de interacción y comunicación HTTP se implementará durante la Fase 3B siguiendo nuestra planificación.

No implementes operaciones matemáticas en el frontend.

No generes resultados matemáticos simulados que puedan confundirse con una integración real.

==================================================
6. ELEMENTOS DE LA CALCULADORA
==================================================

La interfaz debe contemplar:

- Display principal para entradas y resultados.
- Display secundario para mostrar la operación actual.
- Dígitos del 0 al 9.
- Decimal point.
- Addition (+).
- Subtraction (−).
- Multiplication (×).
- Division (÷).
- Equals (=).
- Clear (C).
- Backspace (⌫).
- Toggle sign (±).

El diseño debe permitir incorporar posteriormente:

- Exponentiation (xʸ).
- Square Root (√).
- Percentage (%).

No muestres botones de operaciones opcionales que todavía no estén implementadas.

Diseña la interfaz considerando futuros estados de:

- Initial state.
- Entering numbers.
- Selected operator.
- Loading.
- Successful result.
- Validation error.
- API error.

==================================================
7. RESPONSIVE DESIGN
==================================================

El diseño responsive es un requisito obligatorio del assessment.

La calculadora debe funcionar correctamente en:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Verifica como mínimo estas dimensiones:

- 320 px.
- 375 px.
- 390 px.
- 768 px.
- 1366 px.
- 1920 px.

Asegúrate de evitar:

- Horizontal scrolling.
- Overlapping elements.
- Clipped text.
- Botones demasiado pequeños.
- Problemas con resultados numéricos largos.
- Espaciado inconsistente.

Utiliza CSS Grid, Flexbox y propiedades CSS modernas cuando corresponda.

Implementa un sistema sencillo de variables CSS para colores, espacios, tipografía, sombras y radios de borde.

==================================================
8. ACCESIBILIDAD Y MICROINTERACCIONES
==================================================

Utiliza buenas prácticas de accesibilidad:

- Semantic HTML.
- Native button elements.
- Accessible labels.
- Visible keyboard focus.
- Appropriate color contrast.
- Logical tab order.
- Touch-friendly button sizes.
- Accessible display.
- Support for prefers-reduced-motion.

Implementa estados visuales coherentes:

- Hover.
- Active.
- Focus-visible.
- Disabled.
- Selected operator.

Utiliza transiciones breves y discretas.

Evita animaciones excesivas o efectos decorativos que afecten la usabilidad.

==================================================
9. CALIDAD DEL CÓDIGO
==================================================

Mantén:

- TypeScript strict mode.
- Readable component names.
- Explicit and appropriate prop types.
- Clean component composition.
- Consistent CSS naming.
- Separation of concerns.
- DRY.
- KISS.
- YAGNI.

Evita:

- Overengineering.
- Unnecessary dependencies.
- Redux.
- Component libraries.
- Inline styles innecesarios.
- Código duplicado.
- Uso injustificado de any.

Utiliza las dependencias existentes siempre que sea posible.

==================================================
10. PRUEBAS Y VERIFICACIÓN VISUAL
==================================================

Actualiza las pruebas iniciales para comprobar el renderizado de la interfaz y la presencia de los controles principales.

Ejecuta:

- npm test
- npm run lint
- npm run build

Cuando tus herramientas lo permitan:

- Inicia el servidor de desarrollo.
- Inspecciona la interfaz en un navegador real.
- Verifica el diseño responsive.
- Obtén capturas de pantalla de escritorio y móvil.
- Revisa posibles errores visuales.
- Corrige cualquier problema encontrado.

Si no tienes acceso a un navegador, indícame cómo abrir la aplicación para revisarla personalmente.

No afirmes haber realizado verificaciones visuales que no hayas podido ejecutar.

==================================================
11. DOCUMENTACIÓN Y MENTORÍA
==================================================

Actualiza PROMPTS.md con este prompt original.

Explícame brevemente:

- Cómo organizaste los componentes.
- Cómo utilizaste props y TypeScript.
- Cómo funciona el layout responsive.
- Por qué elegiste esta estructura.
- Cómo se conectará posteriormente la interfaz con el hook useCalculator y el cliente HTTP.
- Qué decisiones podría tener que defender durante una entrevista técnica.

Mantén todas las explicaciones en español y el código, documentación e interfaz en inglés.

==================================================
12. FINALIZACIÓN DE LA FASE 3A
==================================================

Al finalizar:

- Muéstrame la estructura de archivos.
- Explica las decisiones visuales y técnicas.
- Presenta los resultados de las verificaciones.
- Indícame cómo abrir la interfaz en localhost.
- Muéstrame capturas de pantalla si están disponibles.
- Indica cualquier limitación pendiente.
- Propón el siguiente commit:

feat: build responsive calculator interface

Quiero revisar personalmente el resultado visual antes de aprobar ese commit.

No avances todavía a la Fase 3B.

No modifiques la lógica matemática del backend.
No implementes operaciones opcionales.
No implementes Docker.
No ejecutes git push.
No realices commits adicionales sin mi autorización.

Mantén el alcance y el tiempo recomendado del assessment.

Comienza con el tercer commit autorizado y posteriormente desarrolla la Fase 3A.
```

</details>

### 7. Interface commit, full-stack integration and theme preferences

Connect keyboard and keypad input to the API, handle errors and add persistent themes.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
He revisado personalmente la interfaz visual de la calculadora y apruebo el resultado de la Fase 3A.

Me gusta el diseño actual, la paleta de colores, la distribución de los botones, el display, las proporciones y la identidad visual.

Quiero conservar este diseño e incorporar una pequeña mejora adicional: Light Mode / Dark Mode.

==================================================
1. AUTORIZACIÓN DEL CUARTO COMMIT
==================================================

Autorizo el siguiente commit correspondiente a la Fase 3A:

feat: build responsive calculator interface

Antes de ejecutarlo:

- Revisa los archivos incluidos en staging.
- Ejecuta git diff --cached --check.
- Verifica que no existan archivos generados, información privada o credenciales.
- Confirma que las pruebas, TypeScript, ESLint y el build continúen pasando.
- Verifica que PROMPTS.md esté actualizado.

Después del commit, muéstrame el hash y el resultado de git status.

No ejecutes git push todavía.

==================================================
2. AUTORIZACIÓN DE LA FASE 3B
==================================================

Autorizo el inicio de la Fase 3B — Frontend Interaction, API Integration and Testing.

El objetivo es convertir la interfaz actual en una calculadora completamente funcional, conectada con nuestro backend en Go.

Mantén como prioridades:

- Correctness.
- Clarity.
- Maintainability.
- Clean and idiomatic React code.
- Type safety.
- Testability.
- User experience.
- Separation of concerns.

Respeta los requisitos originales de Sezzle y el tiempo recomendado de desarrollo de 2 a 4 horas.

==================================================
3. ARQUITECTURA DEL FRONTEND
==================================================

Completa la arquitectura previamente acordada.

Considera la siguiente estructura:

frontend/src/
├── api/
│   ├── calculatorApi.ts
│   └── calculatorApi.test.ts
├── components/
│   ├── Calculator.tsx
│   ├── Calculator.test.tsx
│   ├── Display.tsx
│   ├── Keypad.tsx
│   └── ThemeToggle.tsx
├── hooks/
│   ├── useCalculator.ts
│   └── useTheme.ts
├── types/
│   └── calculator.ts
├── test/
│   └── setup.ts
├── App.tsx
├── App.test.tsx
├── index.css
└── main.tsx

Adapta esta estructura si existe una alternativa más sencilla y mantenible.

Responsabilidades:

- Calculator: coordinación de componentes.
- Display: presentación de entradas, expresiones, resultados y errores.
- Keypad: presentación de controles e interacción.
- ThemeToggle: cambio de tema visual.
- useCalculator: estado y comportamiento de la calculadora.
- useTheme: gestión de preferencias visuales.
- calculatorApi: comunicación HTTP.
- Types: contratos TypeScript compartidos.

Evita abstracciones innecesarias, duplicación de responsabilidades y dependencias adicionales.

Utiliza el estado local de React.

==================================================
4. INTEGRACIÓN CON LA API REST
==================================================

Utiliza Fetch API y el proxy existente de Vite.

Endpoint:

POST /api/calculate

Body:

{
  "operation": "add",
  "a": 10,
  "b": 5
}

Successful response:

{
  "result": 15
}

Error response:

{
  "error": "Division by zero is not allowed"
}

Operaciones disponibles:

- add
- subtract
- multiply
- divide

Utiliza rutas relativas y evita URLs hardcodeadas del entorno local.

Todas las operaciones aritméticas deben ejecutarse en el backend de Go.

El frontend será responsable de gestionar entradas, estado, validaciones de interfaz, comunicación HTTP y presentación de resultados.

No utilices eval ni implementes operaciones matemáticas duplicadas en JavaScript.

Define apropiadamente los tipos TypeScript de las solicitudes y respuestas.

==================================================
5. COMPORTAMIENTO DE LA CALCULADORA
==================================================

Implementa una experiencia intuitiva y consistente.

Numeric input:

- Introducción de dígitos del 0 al 9.
- Soporte para múltiples dígitos.
- Manejo correcto de ceros iniciales.
- Soporte para números decimales.
- Prevención de múltiples separadores decimales.
- Conservación de entradas como 12. y 0.00.
- Soporte para números negativos mediante ±.

Operators:

- Addition.
- Subtraction.
- Multiplication.
- Division.
- Selección visual del operador activo.
- Sustitución del operador cuando se presionan operadores consecutivos.

Utility controls:

- C: restablecer completamente la calculadora.
- Backspace: eliminar el último carácter.
- ±: cambiar el signo.
- =: ejecutar la operación mediante la API.

Results:

- Mostrar la expresión realizada en la sección secundaria del display.
- Mostrar el resultado en la sección principal.
- Permitir reutilizar el resultado anterior como primer operando.
- Iniciar una nueva entrada al introducir números después de obtener un resultado.
- Manejar correctamente resultados iguales a cero.
- Evitar solicitudes incompletas.

Mantén el modelo acordado de operaciones binarias individuales.

No implementes evaluación de expresiones arbitrarias, jerarquía matemática ni paréntesis.

==================================================
6. PRECISIÓN Y PRESENTACIÓN NUMÉRICA
==================================================

Mantén la estrategia de precisión acordada.

- Conservar la entrada editable como string.
- Convertir a number al preparar la solicitud.
- Validar que los operandos sean números finitos.
- Mantener el resultado numérico original del backend para cálculos posteriores.
- Aplicar formato únicamente para su presentación visual.
- Mostrar hasta 12 cifras significativas cuando sea apropiado.
- Utilizar notación científica cuando sea necesario.
- Evitar desbordamientos visuales.
- Evitar mostrar resultados como -0.

Ejemplos esperados:

0.1 + 0.2 → 0.3
10 / 4 → 2.5
1 / 3 → representación decimal apropiada
0 * 5 → 0
-5 * -3 → 15

No redondear prematuramente los valores utilizados en operaciones posteriores.

==================================================
7. ESTADOS Y MANEJO DE ERRORES
==================================================

Implementa los estados funcionales correspondientes:

- Initial.
- Entering input.
- Operator selected.
- Entering second operand.
- Loading.
- Success.
- Error.

Gestiona correctamente:

- Division by zero.
- Invalid input.
- Arithmetic overflow.
- Backend unavailable.
- Network errors.
- Invalid API responses.
- Unexpected server errors.

Presenta mensajes claros, profesionales y en inglés.

Permite que el usuario pueda recuperarse de un error sin recargar la página.

Previene:

- Multiple simultaneous requests.
- Duplicate submissions.
- Race conditions.
- Respuestas antiguas que sobrescriban un estado reciente.
- Estados inconsistentes durante solicitudes pendientes.

Define un comportamiento predecible para limpiar la calculadora durante una solicitud.

No utilices alert() para mostrar errores.

==================================================
8. KEYBOARD SUPPORT AND ACCESSIBILITY
==================================================

Implementa soporte para teclado físico:

- 0–9: introducir números.
- . : punto decimal.
- + : addition.
- - : subtraction.
- * : multiplication.
- / : division.
- Enter o = : calcular.
- Backspace: eliminar carácter.
- Escape: limpiar.

Reutiliza la misma lógica utilizada por los botones.

Evita que una pulsación genere dos acciones cuando un botón tenga el foco.

Respeta la navegación mediante Tab y Shift + Tab, así como los atajos normales del navegador.

Conserva:

- Semantic HTML.
- Accessible labels.
- Visible keyboard focus.
- aria-pressed.
- Accessible error messages.
- Accessible loading states.
- Reduced motion support.

Actualiza o elimina el aria-disabled provisional de la Fase 3A para reflejar el estado funcional real.

==================================================
9. LIGHT MODE / DARK MODE
==================================================

Quiero incorporar una mejora adicional de experiencia de usuario mediante un selector de tema claro y oscuro.

Esta funcionalidad es opcional y deberá implementarse después de asegurar el funcionamiento de los requisitos principales.

LIGHT MODE:

- Conserva el diseño visual actual.
- Mantén los colores, proporciones, sombras, tipografía y distribución aprobados.
- Sustituye las líneas diagonales decorativas de la esquina superior derecha del encabezado por un botón minimalista para cambiar el tema.

DARK MODE:

Quiero una estética moderna, elegante y profesional.

- Fondo azul oscuro o gris carbón.
- Superficie de la calculadora ligeramente más clara.
- Display oscuro con el detalle geométrico actual.
- Botones numéricos con tonos oscuros diferenciados.
- Operadores con acentos violetas.
- Texto claro de alto contraste.
- Botón de igualdad destacado.
- Sombras sutiles.
- Identidad visual coherente con el Light Mode.

Evita negro puro, efectos neón excesivos y elementos visuales innecesarios.

IMPLEMENTACIÓN:

- Botón con iconos SVG de sol y luna.
- Detectar inicialmente prefers-color-scheme cuando no exista una preferencia guardada.
- Permitir cambiar manualmente de tema.
- Guardar la preferencia mediante localStorage.
- Mantener la preferencia después de recargar la página.
- Gestionar correctamente casos donde localStorage no esté disponible.
- Utilizar CSS custom properties.
- Implementar una transición suave de aproximadamente 200 ms.
- Respetar prefers-reduced-motion.
- Garantizar accesibilidad y contraste en ambos temas.
- Utilizar aria-label apropiado para comunicar la acción del botón.
- Evitar cambios de tamaño o desplazamientos del layout.
- Mantener la operación actual al cambiar de tema.

No agregues dependencias externas para implementar esta funcionalidad.

Mantén la solución sencilla, reutilizable y proporcional al proyecto.

==================================================
10. UNIT TESTING AND CODE COVERAGE
==================================================

Implementa pruebas significativas utilizando:

- Vitest.
- React Testing Library.
- user-event.
- Fetch mocks.

API CLIENT TESTS:

- Successful requests.
- Correct endpoint and HTTP method.
- Correct request body.
- Correct Content-Type.
- Successful response parsing.
- HTTP error responses.
- Network failures.
- Invalid response payloads.

CALCULATOR TESTS:

- Initial rendering.
- Numeric input.
- Multiple digits.
- Decimal input.
- Prevention of duplicate decimal points.
- Negative numbers.
- Arithmetic operations.
- Operator selection and replacement.
- Clear.
- Backspace.
- Successful results.
- Zero results.
- Previous result reuse.
- New input after a result.
- Division by zero.
- Error recovery.
- Loading states.
- Duplicate submission prevention.
- Keyboard support.

THEME TESTS:

- Initial system preference.
- Switching between light and dark modes.
- Persistence using localStorage.
- Restoring saved preferences.
- Preserving calculator state when changing themes.

Prioriza pruebas de comportamiento observable desde la perspectiva del usuario.

Evita depender excesivamente de detalles internos de implementación.

Mantén las pruebas existentes de presentación y accesibilidad cuando sigan siendo válidas.

Ejecuta:

- npm test
- npm run coverage
- npm run lint
- npm run build

Mantén nuestro objetivo interno superior al 80% de cobertura de statements del frontend.

Reporta también:

- Statements.
- Branches.
- Functions.
- Lines.

No excluyas código artificialmente para mejorar las métricas.

==================================================
11. FULL-STACK INTEGRATION TESTING
==================================================

Además de las pruebas automatizadas con mocks, inicia realmente el backend de Go y el frontend de React.

Utiliza Chrome y Playwright, como en la fase anterior, para realizar comprobaciones de extremo a extremo cuando estén disponibles.

Verifica:

- 10 + 5 = 15
- 10 - 15 = -5
- 12 * 8 = 96
- 10 / 4 = 2.5
- 0 / 5 = 0
- 0.1 + 0.2 = 0.3
- -5 * -3 = 15
- 5 / 0 = error
- Clear after error.
- Reusing a previous result.
- Keyboard interaction.
- Backend unavailable and recovery.
- Switching themes.
- Theme persistence after page reload.

Comprueba que las operaciones realmente generan solicitudes POST hacia /api/calculate y que los resultados provienen del backend.

Verifica también:

- Desktop layout.
- Mobile layout.
- Light mode.
- Dark mode.
- Long numeric results.
- Error messages.
- Loading state.
- Absence of unexpected browser console errors.
- Absence of layout overflow.

Obtén capturas de pantalla de ambos temas en escritorio y móvil, incluyendo ejemplos con operaciones realizadas.

Reporta únicamente las verificaciones que hayas ejecutado realmente.

==================================================
12. DOCUMENTACIÓN Y MENTORÍA
==================================================

Actualiza:

- README.md.
- COVERAGE.md.
- PROMPTS.md.

Incluye las métricas reales de cobertura de ambas aplicaciones y las instrucciones reproducibles.

Registra este prompt original completo.

Explícame brevemente:

- Cómo funciona useCalculator.
- Cómo gestionamos el estado en React.
- Por qué utilizamos custom hooks.
- Cómo funciona Fetch API.
- Cómo utilizamos async/await.
- Cómo gestionamos las respuestas HTTP.
- Cómo evitamos solicitudes duplicadas.
- Cómo funciona la persistencia del tema.
- Cómo funcionan los mocks de las pruebas.
- Cómo se comunican React y Go.
- Qué decisiones técnicas debería saber defender en una entrevista.

Mantén las explicaciones en español y el código, interfaz y documentación en inglés, excepto los prompts originales.

==================================================
13. FINALIZACIÓN DE LA FASE 3B
==================================================

Al finalizar:

- Muéstrame los archivos creados y modificados.
- Explícame la arquitectura resultante.
- Presenta los resultados reales de las pruebas.
- Presenta la cobertura del frontend y backend.
- Muestra los resultados de las pruebas de integración.
- Presenta capturas de pantalla de ambos temas.
- Indícame cómo probar personalmente la aplicación.
- Deja ambos servidores funcionando para mi revisión local, si es posible.
- Indica cualquier limitación pendiente.
- Propón preguntas técnicas de entrevista.

Para mantener un historial de Git coherente, organiza los cambios para los siguientes commits:

5. feat: integrate calculator API and cover user interactions

6. feat: add light and dark themes with persistent preferences

Espera mi aprobación antes de realizar estos dos commits.

No avances a las operaciones matemáticas opcionales.
No implementes Docker todavía.
No modifiques innecesariamente el backend existente.
No ejecutes git push.
No publiques el proyecto externamente.

Recuerda mantener el alcance proporcional al assessment y priorizar correctness, clarity and maintainability over extra features.

Comienza ejecutando el cuarto commit autorizado y continúa con la Fase 3B.
```

</details>

### 8. Resume Phase 3B after a session interruption

Check the existing changes and finish integration tests and documentation.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
La sesión anterior se interrumpió porque se agotaron mis créditos de Codex mientras estabas trabajando en la Fase 3B.

Ya podemos continuar.

Antes de retomar el desarrollo:

- Revisa el historial de nuestra conversación.
- Inspecciona el estado actual del repositorio mediante git status, git diff y git log.
- Identifica qué tareas completaste y cuáles quedaron pendientes.
- Verifica si el cuarto commit autorizado ya fue realizado para evitar duplicarlo.
- Comprueba que no existan archivos incompletos o inconsistencias provocadas por la interrupción.

Continúa exactamente desde donde te quedaste, respetando todas las instrucciones del último prompt maestro de la Fase 3B, incluyendo:

- Frontend interaction.
- API integration.
- Error handling.
- Keyboard support.
- Light Mode / Dark Mode.
- Unit testing and coverage.
- Full-stack integration testing.
- Documentation and PROMPTS.md.

Conserva todo el trabajo realizado correctamente hasta ahora. No reinicies el proyecto ni sobrescribas cambios válidos.

Mantén las mismas restricciones y autorizaciones de Git previamente acordadas.

No ejecutes git push ni realices los commits quinto y sexto sin mi aprobación.

Continúa con las tareas pendientes hasta completar la Fase 3B y presenta el reporte final acordado.
```

</details>

## Phase 4A advanced operations

### 9. Approve the integration and theme commits and add three operations

Commit the integration and theme work separately, then test all seven operations.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
He revisado personalmente el resultado visual de la Fase 3B y los resultados de las verificaciones realizadas.

Apruebo el diseño actual de ambos temas, la integración frontend-backend, la arquitectura y los resultados reportados de testing y cobertura.

Quiero conservar la identidad visual actual durante las siguientes fases.

==================================================
1. AUTORIZACIÓN DE LOS COMMITS 5 Y 6
==================================================

Autorizo los siguientes dos commits independientes:

Commit 5:
feat: integrate calculator API and cover user interactions

Commit 6:
feat: add light and dark themes with persistent preferences

Respeta la separación de cambios que preparaste entre staging y working tree.

Ten especial cuidado con los archivos que aparecen como MM en git status.

No utilices git add . indiscriminadamente antes del quinto commit.

Verifica que cada commit represente un estado funcional y coherente del proyecto, incluyendo sus pruebas y documentación correspondientes.

Antes de cada commit:

- Revisa git diff --cached.
- Ejecuta git diff --cached --check.
- Comprueba que no existan archivos generados, credenciales o información privada.
- Verifica que los cambios correspondan al commit adecuado.

Después de ambos commits:

- Muéstrame sus hashes.
- Ejecuta git status.
- Muéstrame git log --oneline.
- Confirma que existan seis commits locales por delante del remoto, si este no ha cambiado.
- Confirma que el working tree esté limpio.

No ejecutes git push todavía.

==================================================
2. AUTORIZACIÓN FASE 4A — ADVANCED OPERATIONS
==================================================

Autorizo el desarrollo de las tres operaciones matemáticas opcionales solicitadas explícitamente por Sezzle.

- Exponentiation.
- Square Root.
- Percentage.

Antes de comenzar, considera el tiempo de desarrollo restante dentro de las 2–4 horas recomendadas por la empresa.

Mantén la implementación sencilla y consistente con la arquitectura existente.

No introduzcas dependencias externas innecesarias.

==================================================
3. BACKEND IMPLEMENTATION
==================================================

Extiende el paquete internal/calculator y la API existente.

Conserva el endpoint:

POST /api/calculate

EXPONENTIATION:

Operation: power
Formula: a elevado a b
Implementación: math.Pow

Ejemplo:

{
  "operation": "power",
  "a": 2,
  "b": 3
}

Expected response:

{
  "result": 8
}

SQUARE ROOT:

Operation: sqrt
Formula: raíz cuadrada de a
Implementación: math.Sqrt

Será una operación unaria.

Ejemplo:

{
  "operation": "sqrt",
  "a": 81
}

Expected response:

{
  "result": 9
}

El segundo operando deberá omitirse para esta operación.

PERCENTAGE:

Operation: percentage
Formula: a * (b / 100)

Representará calcular el porcentaje b de una cantidad a.

Ejemplo:

{
  "operation": "percentage",
  "a": 200,
  "b": 15
}

Expected response:

{
  "result": 30
}

Documenta claramente esta interpretación del porcentaje.

Adapta las validaciones existentes para distinguir operaciones binarias y unarias sin duplicar lógica innecesariamente.

==================================================
4. MATHEMATICAL EDGE CASES
==================================================

Contempla y prueba:

- Positive exponents.
- Negative exponents.
- Zero exponents.
- Fractional exponents.
- Negative bases.
- Negative bases with fractional exponents.
- Zero raised to a negative exponent.
- Arithmetic overflow.
- Non-finite results.
- Square root of zero.
- Square root of negative numbers.
- Decimal square roots.
- Zero percentage.
- Negative percentages.
- Percentages greater than 100.
- Decimal percentages.
- Missing operands.
- Unexpected second operand for square root.

Mantén la convención anteriormente acordada para 0 elevado a 0 y documéntala.

Utiliza los códigos HTTP y el formato de errores establecidos previamente.

==================================================
5. FRONTEND IMPLEMENTATION
==================================================

Conserva el diseño aprobado de Light Mode y Dark Mode.

Añade una fila horizontal de tres operaciones avanzadas entre el display y el teclado principal.

Los botones serán:

- xʸ
- √
- %

Quiero que estos botones mantengan la estética existente y tengan un tamaño equilibrado respecto al teclado principal.

Considera una apariencia ligeramente diferenciada para identificar las funciones avanzadas.

Conserva:

- Current visual identity.
- Existing color palette.
- Responsive layout.
- Consistent spacing.
- Accessibility.
- Keyboard navigation.
- Light and dark themes.
- Existing interactions.

Evita aumentar innecesariamente la altura de la calculadora.

Comprueba especialmente la adaptación en pantallas pequeñas.

==================================================
6. USER INTERACTION
==================================================

Exponentiation:

2 → xʸ → 3 → = → 8

Square Root:

81 → √ → 9

Percentage:

200 → % → 15 → = → 30

La raíz cuadrada deberá ejecutarse inmediatamente sobre la entrada actual cuando corresponda.

Define un comportamiento coherente para operaciones pendientes, resultados anteriores y recuperación de errores.

Todas las operaciones matemáticas deberán continuar ejecutándose exclusivamente en el backend.

Mantén la precisión original para cálculos posteriores.

==================================================
7. TESTING AND COVERAGE
==================================================

Amplía las pruebas existentes del backend y frontend.

Incluye pruebas unitarias para:

- Advanced arithmetic operations.
- Domain errors.
- Unary and binary operand validation.
- HTTP status codes.
- JSON requests and responses.
- User interactions.
- Error handling.
- Reusing previous results.
- Integration with existing operations.
- Light and dark themes.

Ejecuta nuevamente todas las pruebas y verificaciones de ambas aplicaciones.

Backend:

- gofmt
- go test ./...
- go vet ./...
- go build ./...
- Coverage report.

Frontend:

- npm test
- npm run coverage
- npm run lint
- npm run build

Evita regresiones funcionales y conserva una cobertura significativa.

No introduzcas pruebas artificiales para incrementar porcentajes.

==================================================
8. FULL-STACK AND VISUAL VERIFICATION
==================================================

Ejecuta verificaciones reales de extremo a extremo mediante Chrome y Playwright cuando estén disponibles.

Comprueba las siete operaciones matemáticas.

Verifica que las nuevas operaciones generen solicitudes reales al backend.

Comprueba ambos temas en:

- 320 × 568.
- 375 × 667.
- 390 × 844.
- 768 × 1024.
- 1366 × 768.
- 1920 × 1080.

Revisa que no existan:

- Overlapping elements.
- Horizontal overflow.
- Clipped results.
- Unexpected console errors.
- Layout regressions.
- Problemas de accesibilidad.

Obtén capturas de pantalla actualizadas en Light Mode y Dark Mode, tanto en escritorio como en móvil.

==================================================
9. DOCUMENTACIÓN
==================================================

Actualiza:

- README.md.
- COVERAGE.md.
- PROMPTS.md.

Documenta:

- Las tres nuevas operaciones.
- El contrato de las operaciones unarias y binarias.
- Ejemplos de API.
- Casos límite.
- Supuestos matemáticos.
- Resultados reales de cobertura.
- Decisiones de diseño.

Registra este prompt original completo.

==================================================
10. FINALIZACIÓN
==================================================

Al finalizar:

- Explícame los cambios realizados.
- Muéstrame los archivos modificados.
- Presenta los resultados de las pruebas.
- Presenta la cobertura actualizada.
- Presenta las capturas de pantalla.
- Indícame cómo probar personalmente las operaciones.
- Explica las decisiones técnicas relevantes para una entrevista.
- Deja ambos servidores funcionando para mi revisión, si es posible.

Propón el siguiente commit:

feat: add exponentiation, square root and percentage operations

Espera mi aprobación antes de realizar este séptimo commit.

No implementes Docker todavía.
No ejecutes git push.
No publiques el repositorio externamente.
No agregues funcionalidades adicionales fuera del alcance acordado.

Prioriza correctness, clarity and maintainability.

Mantén la implementación proporcional al Technical Assessment de Sezzle.
```

</details>

### 10. Confirm the zero exponent convention

Confirm the expected value of zero raised to zero.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
0⁰ = 1
```

</details>

## Phase 4B Docker

### 11. Approve advanced operations and package the full application

Commit the advanced operations and verify the single-container build and local workflow.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
He revisado los resultados de la Fase 4A y apruebo la implementación de las tres operaciones avanzadas, las decisiones técnicas y los resultados de las pruebas.

Considero cerrado el alcance funcional de la calculadora. No agregaremos más funcionalidades.

He verificado personalmente Docker Desktop y su funcionamiento mediante docker version, docker info y wsl --status.

Mi entorno actual:

- Docker Desktop 4.67.0.
- Docker Engine 29.3.1.
- Docker Buildx disponible.
- WSL 2 funcionando.
- Linux amd64.
- Docker Engine running.

No es necesario actualizar, reinstalar ni modificar Docker Desktop para comenzar.

==================================================
1. AUTORIZACIÓN DEL SÉPTIMO COMMIT
==================================================

Autorizo el siguiente commit:

feat: add exponentiation, square root and percentage operations

Antes de ejecutarlo:

- Revisa los archivos modificados.
- Ejecuta git diff --cached --check.
- Verifica que los cambios correspondan a la Fase 4A.
- Confirma que no existan credenciales ni archivos generados innecesarios.
- Verifica que README.md, COVERAGE.md y PROMPTS.md estén actualizados.

Después del commit:

- Muéstrame el hash.
- Ejecuta git status.
- Ejecuta git log --oneline.
- Confirma que el working tree esté limpio.

No ejecutes git push todavía.

==================================================
2. AUTORIZACIÓN DE LA FASE 4B — DOCKER
==================================================

Autorizo el inicio de la Fase 4B.

El requisito original de Sezzle es:

"Optional: Dockerfile to run frontend + backend together."

Implementa un único Dockerfile multi-stage ubicado en la raíz del repositorio que permita construir y ejecutar la aplicación completa.

El evaluador deberá poder ejecutar:

docker build -t fullstack-calculator .

docker run --rm -p 8080:8080 fullstack-calculator

Y acceder a la aplicación mediante:

http://localhost:8080

El frontend y backend deberán funcionar conjuntamente dentro de un único contenedor.

También deben funcionar:

GET /api/health
POST /api/calculate

Prioriza simplicidad, reproducibilidad, claridad y mantenibilidad.

No necesitamos Docker Compose, Nginx, Kubernetes ni otros servicios adicionales.

==================================================
3. MULTI-STAGE DOCKERFILE
==================================================

Implementa tres etapas de construcción.

STAGE 1 — FRONTEND BUILD

- Imagen oficial estable de Node.js compatible con el proyecto.
- Utilizar package-lock.json.
- Ejecutar npm ci.
- Aprovechar Docker layer caching.
- Ejecutar npm run build.
- Generar los archivos estáticos de producción.

STAGE 2 — BACKEND BUILD

- Imagen oficial estable de Go compatible con go.mod.
- Compilar el backend.
- Utilizar CGO_ENABLED=0 cuando corresponda.
- Aprovechar Docker layer caching.
- Generar un binario compatible con la imagen final.

STAGE 3 — RUNTIME

- Utilizar una imagen ligera y adecuada.
- Incluir únicamente los archivos necesarios para ejecutar la aplicación.
- Incorporar el binario compilado de Go.
- Incorporar los archivos estáticos generados por React.
- Ejecutar la aplicación como usuario sin privilegios.
- Exponer el puerto 8080.
- No incluir Node.js, npm ni herramientas de compilación en la imagen final.

Utiliza versiones explícitas y compatibles de las imágenes base.

Evita utilizar latest.

No restrinjas innecesariamente la implementación a mi arquitectura local. Procura que el Dockerfile sea compatible con entornos amd64 y arm64 cuando las imágenes oficiales lo permitan.

Justifica brevemente las decisiones técnicas.

==================================================
4. CONFIGURACIÓN DEL BACKEND
==================================================

Adapta el servidor HTTP de Go para servir los archivos estáticos generados por Vite.

Mantén la estructura actual de la aplicación y las rutas existentes.

Garantiza que:

- La página principal cargue correctamente.
- Los archivos CSS, JavaScript y SVG se sirvan correctamente.
- Las rutas de la API continúen devolviendo JSON.
- Las rutas desconocidas bajo /api no devuelvan el HTML del frontend.
- El servidor sea accesible desde fuera del contenedor.
- El frontend continúe utilizando rutas relativas.
- No sea necesaria una configuración adicional de CORS.

Mantén también el funcionamiento del entorno de desarrollo local con Vite y Go ejecutándose independientemente.

Conserva intacta la lógica matemática siempre que sea posible.

Utiliza la biblioteca estándar de Go.

==================================================
5. DOCKERIGNORE
==================================================

Crea un archivo .dockerignore en la raíz del proyecto.

Excluye los archivos y directorios innecesarios para construir la imagen:

- .git
- node_modules
- dist generado localmente
- Coverage reports.
- Temporary files.
- Local executables.
- Environment files.
- Editor configurations.
- Archivos innecesarios para el build.

Verifica que no se excluyan archivos necesarios para construir el proyecto.

==================================================
6. BUILD Y EJECUCIÓN REAL
==================================================

Construye y ejecuta realmente la imagen Docker.

Si el puerto 8080 está ocupado por el servidor local de desarrollo, detén únicamente los servidores de este proyecto iniciados anteriormente o utiliza temporalmente otro puerto del host.

No detengas servicios ajenos al proyecto.

Verifica:

- Docker build exitoso.
- Inicio correcto del contenedor.
- Acceso al frontend desde el contenedor.
- Carga correcta de archivos estáticos.
- Funcionamiento de GET /api/health.
- Funcionamiento de POST /api/calculate.
- Funcionamiento de las siete operaciones matemáticas.
- División entre cero.
- Raíces cuadradas negativas.
- Validación de solicitudes incorrectas.
- Light Mode y Dark Mode.
- Ejecución como usuario sin privilegios.

Comprueba que el contenedor funcione independientemente de los servidores locales de desarrollo.

Reporta el tamaño real de la imagen Docker.

Cuando sea posible, utiliza Chrome y Playwright para verificar la aplicación completa ejecutándose desde Docker.

No publiques la imagen en Docker Hub ni en ningún registro externo.

No elimines imágenes, volúmenes, archivos personales ni configuraciones ajenas al proyecto.

No ejecutes docker system prune.

==================================================
7. REGRESSION TESTING
==================================================

Ejecuta las verificaciones correspondientes para garantizar que los cambios no introduzcan regresiones.

Backend:

- gofmt
- go test ./...
- go vet ./...
- go build ./...
- Coverage report.

Frontend:

- npm test
- npm run coverage
- npm run lint
- npm run build

Si incorporas lógica para servir archivos estáticos, añade pruebas relevantes para ese comportamiento.

Mantén una cobertura significativa sin introducir pruebas artificiales.

==================================================
8. DOCUMENTACIÓN
==================================================

Actualiza README.md incluyendo una sección clara de ejecución mediante Docker.

Incluye:

- Docker prerequisites.
- Docker build instructions.
- Docker run instructions.
- Application URL.
- How to stop the container.
- Brief explanation of the multi-stage build.
- Differences between local development and Docker execution.

Quiero que la ejecución mediante Docker sea fácil de localizar para el evaluador dentro del README.

Conserva también las instrucciones completas para ejecutar el proyecto sin Docker.

Actualiza COVERAGE.md cuando corresponda.

Actualiza PROMPTS.md incluyendo este prompt original completo.

==================================================
9. MENTORÍA TÉCNICA
==================================================

Explícame brevemente:

- Qué es un multi-stage build.
- Cómo funciona Docker layer caching.
- Diferencia entre una imagen y un contenedor.
- Por qué utilizamos npm ci.
- Qué función cumple CGO_ENABLED=0.
- Por qué ejecutar un contenedor como usuario sin privilegios.
- Diferencia entre EXPOSE y port mapping.
- Cómo puede Go servir el frontend directamente.
- Por qué no necesitamos Nginx o Docker Compose.

Incluye preguntas que podrían realizarme durante una entrevista técnica relacionadas con esta implementación.

==================================================
10. FINALIZACIÓN DE LA FASE 4B
==================================================

Al finalizar:

- Muéstrame los archivos modificados.
- Presenta el Dockerfile completo.
- Presenta el .dockerignore.
- Explica las decisiones técnicas.
- Reporta el tamaño de la imagen.
- Presenta los resultados reales del build y las pruebas.
- Indícame cómo ejecutar personalmente la aplicación mediante Docker.
- Deja el contenedor de este proyecto funcionando para mi revisión si es posible.
- Indica cualquier limitación o problema encontrado.

Propón el siguiente commit:

chore: add multi-stage Docker build for full-stack deployment

Espera mi aprobación antes de realizar el octavo commit.

No avances todavía a la revisión final.
No ejecutes git push.
No publiques el repositorio.
No publiques imágenes Docker.
No agregues nuevas funcionalidades.

Mantén la solución proporcional al assessment y recuerda priorizar correctness, clarity and maintainability.

Si encuentras problemas de entorno que requieran demasiado tiempo, informa del problema para priorizar la revisión final dentro del tiempo recomendado por Sezzle.

Comienza con el séptimo commit autorizado y posteriormente implementa la Fase 4B.
```

</details>

## Final engineering review

### 12. Approve Docker and review the assessment

Commit the Docker work and review the tracked project in isolation.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
He revisado los resultados de la Fase 4B y apruebo la implementación de Docker.

Considero completado el alcance funcional del Technical Assessment de Sezzle, incluyendo los requisitos opcionales.

No agregaremos nuevas funcionalidades.

==================================================
1. AUTORIZACIÓN DEL OCTAVO COMMIT
==================================================

Autorizo el siguiente commit:

chore: add multi-stage Docker build for full-stack deployment

Antes de ejecutarlo:

- Revisa todos los archivos correspondientes a la Fase 4B.
- Verifica git diff --cached.
- Ejecuta git diff --cached --check.
- Confirma que no existan credenciales, información privada, ejecutables o archivos generados innecesarios.
- Verifica que Dockerfile y .dockerignore estén incluidos.
- Comprueba que la documentación corresponda al estado actual del proyecto.

Después del commit:

- Muéstrame el hash.
- Ejecuta git status.
- Ejecuta git log --oneline.
- Confirma que el working tree esté limpio.

No ejecutes git push todavía.

==================================================
2. FINAL ENGINEERING REVIEW
==================================================

Quiero que ahora adoptes el rol de un Senior Software Engineer encargado de evaluar este repositorio para una posición de Junior Software Engineer en Sezzle.

Realiza una revisión técnica objetiva, crítica e independiente de todo el proyecto.

No asumas que las decisiones tomadas anteriormente son necesariamente correctas por haberlas implementado tú.

Inspecciona directamente el código fuente completo, configuración, pruebas, documentación y Dockerfile.

El objetivo es identificar problemas reales antes de entregar el assessment.

Los criterios originales de la empresa son:

- Correctness.
- Clarity.
- Maintainability.
- Clean and idiomatic code.
- Testable architecture.
- Input validation.
- Error handling.
- Responsive design.
- Unit testing.
- Documentation.

La empresa recomienda dedicar aproximadamente entre 2 y 4 horas al proyecto.

Evalúa también si existe sobreingeniería para el alcance solicitado.

No inventes ni estimes como hecho el tiempo real utilizado.

==================================================
3. BACKEND CODE REVIEW
==================================================

Revisa todos los archivos del backend.

Evalúa:

- Idiomatic Go.
- Package organization.
- Function responsibilities.
- Naming conventions.
- Readability.
- Error handling.
- HTTP handlers.
- Mathematical correctness.
- Input validation.
- JSON serialization and deserialization.
- HTTP status codes.
- Floating-point handling.
- Edge cases.
- Separation of concerns.
- Unnecessary complexity.
- Code duplication.
- Resource management.
- Appropriate testing.

Comprueba que la lógica matemática permanezca independiente de HTTP.

Identifica cualquier código muerto, redundante, innecesario o difícil de justificar en una entrevista.

==================================================
4. FRONTEND CODE REVIEW
==================================================

Revisa todos los componentes, hooks, tipos, servicios, estilos y pruebas del frontend.

Evalúa:

- Idiomatic React.
- TypeScript strict mode.
- Component responsibilities.
- Custom hooks.
- State management.
- API communication.
- Async operations.
- Error recovery.
- Request cancellation.
- Race conditions.
- Numerical precision.
- Keyboard behavior.
- Accessibility.
- Responsive design.
- Dark and light modes.
- CSS maintainability.
- Unnecessary renders.
- Code duplication.
- Unnecessary abstractions.

Confirma que todas las operaciones aritméticas se ejecuten en el backend.

Revisa especialmente si useCalculator.ts mantiene una complejidad razonable.

No introduzcas refactorizaciones únicamente por preferencias estilísticas.

==================================================
5. TESTING REVIEW
==================================================

Revisa críticamente la calidad de las pruebas existentes.

Comprueba:

- Que las aserciones validen comportamientos relevantes.
- Que las pruebas no sean redundantes.
- Que no dependan excesivamente de detalles internos.
- Que no existan falsos positivos.
- Que estén cubiertos los principales casos límite.
- Que los mocks sean apropiados.
- Que los errores HTTP se prueben correctamente.
- Que las pruebas sean deterministas.
- Que no existan exclusiones injustificadas de cobertura.

Ejecuta nuevamente todas las pruebas de frontend y backend.

Presenta las métricas finales reales.

No agregues pruebas artificiales para alcanzar el 100%.

==================================================
6. DOCKER AND REPRODUCIBILITY REVIEW
==================================================

Revisa Dockerfile y .dockerignore.

Comprueba:

- Multi-stage build.
- Image compatibility.
- Dependency installation.
- Layer caching.
- Non-root execution.
- Static file serving.
- HTTP routing.
- Port configuration.
- Independence from local development servers.
- Absence of unnecessary files.
- Ease of execution.

Realiza una comprobación desde una copia limpia del contenido versionado del repositorio en un directorio temporal separado.

Esta comprobación es especialmente importante.

Quiero simular la experiencia de un entrevistador que acaba de clonar el proyecto.

Verifica que la aplicación pueda construirse y ejecutarse utilizando únicamente los archivos registrados en Git, sin depender de:

- node_modules existentes.
- Builds anteriores.
- Archivos sin versionar.
- Variables locales privadas.
- Configuraciones personales.
- Ejecutables generados previamente.

Comprueba las instrucciones del README tanto para Docker como para ejecución local.

Utiliza un puerto alternativo si es necesario para no afectar al contenedor existente.

No realices operaciones destructivas ni elimines recursos ajenos al proyecto.

==================================================
7. README REVIEW
==================================================

Revisa README.md desde la perspectiva de un evaluador técnico.

Debe estar escrito en inglés natural, profesional y conciso.

Verifica que incluya:

- Project overview.
- Features.
- Technology stack.
- Prerequisites.
- Quick start with Docker.
- Local development instructions.
- Frontend setup.
- Backend setup.
- API documentation.
- Request and response examples.
- Supported operations.
- Error handling.
- Testing instructions.
- Coverage summary.
- Architecture and design decisions.
- Mathematical assumptions.
- Known limitations.
- AI assistance disclosure.
- Reference to PROMPTS.md and COVERAGE.md.

Comprueba que todos los comandos sean correctos y reproducibles.

Evita documentación excesivamente extensa, redundante o con lenguaje promocional.

Considera si sería beneficioso incluir una captura real de la calculadora en el README, pero no realices todavía ese cambio.

==================================================
8. AI PROMPTS AND TRANSPARENCY
==================================================

Sezzle solicita explícitamente compartir los prompts utilizados.

Revisa PROMPTS.md y comprueba:

- Que los prompts originales estén registrados.
- Que se identifiquen las herramientas utilizadas.
- Que exista transparencia sobre ChatGPT y Codex.
- Que no se hayan inventado prompts.
- Que no existan credenciales, enlaces personales de entrega, datos privados o información innecesaria del reclutador.
- Que el documento sea legible y esté organizado.

Identifica qué prompts anteriores de ChatGPT siguen pendientes de proporcionar.

No inventes ni reconstruyas prompts ausentes.

Registra este prompt de revisión final.

==================================================
9. GIT REPOSITORY REVIEW
==================================================

Inspecciona:

- Git history.
- Commit messages.
- Repository structure.
- Tracked files.
- .gitignore.
- .dockerignore.
- Consistencia de nombres.
- Archivos innecesarios.
- Posibles datos sensibles.
- Referencias a rutas locales específicas de mi computadora.

Comprueba que el repositorio sea apropiado para compartir con un equipo de ingeniería externo.

No modifiques el historial de Git.
No realices rebase.
No hagas squash.
No ejecutes git push.
No cambies la visibilidad del repositorio.

==================================================
10. ASSESSMENT REQUIREMENTS CHECKLIST
==================================================

Compara el proyecto completo contra los requisitos originales de Sezzle.

Clasifica cada requisito como:

- Fully satisfied.
- Partially satisfied.
- Missing.
- Optional completed.
- Pending external submission.

Incluye evidencia concreta de los archivos, pruebas o funcionalidades que justifican cada evaluación.

==================================================
11. FINAL REVIEW REPORT
==================================================

Presenta un informe final en español.

Clasifica los hallazgos según su importancia:

CRITICAL:
Problemas que impedirían ejecutar el proyecto o incumplimientos importantes.

HIGH:
Errores funcionales o decisiones que podrían afectar significativamente la evaluación.

MEDIUM:
Problemas reales de mantenibilidad, claridad o experiencia de usuario.

LOW:
Mejoras menores que aporten valor concreto.

Para cada hallazgo incluye:

- Archivo afectado.
- Descripción del problema.
- Impacto.
- Solución recomendada.
- Si merece la pena corregirlo antes de entregar.

Evalúa también:

- Correctness.
- Code quality.
- Architecture.
- Maintainability.
- Testing.
- Documentation.
- User experience.
- Docker implementation.
- Overall assessment compliance.

Sé objetivo y evita elogios genéricos.

No propongas cambios únicamente para hacer el proyecto más complejo.

Si el repositorio está listo para entregarse desde el punto de vista técnico, indícalo claramente.

==================================================
12. RESTRICCIONES DE ESTA REVISIÓN
==================================================

Esta fase será principalmente de revisión y diagnóstico.

Puedes ejecutar pruebas, builds y verificaciones necesarias.

Después del octavo commit, no modifiques todavía el código fuente ni la configuración sin mi aprobación.

Puedes actualizar PROMPTS.md para registrar esta solicitud.

No realices commits adicionales.
No ejecutes git push.
No publiques el repositorio.
No envíes la solución a Sezzle.

Espera mi revisión del informe final antes de implementar correcciones adicionales.

Quiero asegurarme de que el proyecto sea profesional, funcional, mantenible y apropiado para una posición de Junior Software Engineer.

Evita extender innecesariamente el trabajo y prioriza los hallazgos que realmente puedan afectar la entrega.
```

</details>

## Final functional corrections

### 13. Resolve calculator interaction issues and verify the updated build

Fix the confirmed interaction issues, add regression tests and refresh coverage.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
He revisado tu informe final de ingeniería y apruebo realizar una última fase de correcciones funcionales antes de preparar la entrega a Sezzle.

Estoy satisfecho con la arquitectura, tecnologías, implementación de Docker, cobertura y alcance funcional actual.

No queremos introducir nuevas funcionalidades ni ampliar innecesariamente el proyecto.

==================================================
1. FINAL FUNCTIONAL CORRECTIONS
==================================================

Autorizo exclusivamente las correcciones funcionales identificadas durante la revisión final.

Antes de modificar el código, reproduce los problemas detectados y confirma su causa.

Prioriza los siguientes hallazgos:

P1 — CORREGIR

1. Recuperación después de errores de raíz cuadrada, especialmente cuando existe una operación binaria pendiente.

2. Conflicto de la tecla Enter después de cambiar el tema mediante navegación por teclado.

3. Corrección de la entrada después de un error de operación unaria.

4. Incorporación de pruebas de regresión que reproduzcan los problemas anteriores.

P2 — REVISAR Y CORREGIR CUANDO CORRESPONDA

5. Comportamiento del botón ± sobre el valor cero.

6. Presentación de precisión en cálculos consecutivos.

7. Sustitución de comparaciones textuales frágiles de JSON en pruebas por comparaciones semánticas cuando corresponda.

Evalúa cada hallazgo individualmente y aplica únicamente modificaciones justificadas.

==================================================
2. EXPECTED BEHAVIOR
==================================================

La calculadora deberá mantener un comportamiento coherente ante:

- Negative square root errors.
- Pending binary operations.
- Error recovery without reloading the page.
- Changing themes during a calculation.
- Keyboard navigation followed by Enter.
- Reusing previous results.
- Sign changes involving zero.
- Decimal inputs such as -0.5.
- Consecutive calculations.
- Numerical precision and formatting.

Conserva el resultado numérico original del backend para operaciones posteriores.

Evita modificar la precisión matemática únicamente para solucionar problemas visuales.

Preserva la accesibilidad de los botones y su comportamiento nativo mediante teclado.

==================================================
3. CODE QUALITY
==================================================

Mantén todas las decisiones arquitectónicas actuales que funcionan correctamente.

Prioriza:

- Correctness.
- Clarity.
- Maintainability.
- Simplicity.
- Readability.
- Testability.

Revisa especialmente useCalculator.ts.

Si puedes simplificar alguna parte relacionada directamente con los errores encontrados, hazlo de manera localizada y justificada.

No realices refactorizaciones amplias ni cambios puramente estéticos.

No agregues dependencias.

No actualices ESLint durante esta fase.

No implementes todavía validaciones adicionales para claves JSON duplicadas, salvo que demuestres un problema relevante para los requisitos del assessment.

==================================================
4. REGRESSION TESTING
==================================================

Para cada problema funcional confirmado:

- Crea una prueba que reproduzca el comportamiento incorrecto.
- Comprueba que falle antes de la corrección cuando sea posible.
- Implementa la corrección mínima necesaria.
- Comprueba que la prueba pase posteriormente.
- Verifica que no existan regresiones.

Ejecuta nuevamente:

Frontend:

- npm test
- npm run coverage
- npm run lint
- npm run build

Backend:

- gofmt
- go test ./...
- go vet ./...
- go build ./...
- Coverage report.

Mantén las pruebas existentes válidas.

No modifiques las expectativas de las pruebas únicamente para conseguir que pasen.

==================================================
5. FULL-STACK AND DOCKER VERIFICATION
==================================================

Verifica nuevamente el funcionamiento completo de la aplicación.

Reconstruye la imagen Docker para incluir las correcciones realizadas.

Asegúrate de probar la nueva imagen y no una versión anterior del contenedor.

Comprueba mediante el navegador cuando sea posible:

- Las siete operaciones matemáticas.
- Los errores corregidos.
- La recuperación después de errores.
- Keyboard interactions.
- Light and Dark Mode.
- Responsive layout.
- Consecutive calculations.
- Long decimal results.
- Absence of unexpected console errors.

Mantén el diseño visual actual.

No realices cambios innecesarios en Dockerfile ni en .dockerignore.

==================================================
6. DOCUMENTATION AND COVERAGE
==================================================

Actualiza COVERAGE.md con las métricas reales y vigentes después de las correcciones.

Actualiza los porcentajes correspondientes del README si han cambiado.

Registra este prompt completo en PROMPTS.md.

La revisión editorial definitiva del README, las capturas de pantalla y la recopilación de prompts anteriores de ChatGPT se realizarán en la siguiente etapa.

==================================================
7. FINAL REPORT
==================================================

Al finalizar, presenta un informe conciso que incluya:

- Problemas reproducidos.
- Causa raíz de cada problema.
- Correcciones realizadas.
- Archivos modificados.
- Pruebas de regresión incorporadas.
- Resultados finales del frontend.
- Resultados finales del backend.
- Cobertura actualizada.
- Resultado del Docker build y ejecución.
- Verificaciones realizadas en navegador.
- Posibles problemas funcionales pendientes.

Explica si consideras que existe algún defecto relevante que todavía deba corregirse antes de entregar.

Sé objetivo y evita proponer modificaciones que no aporten valor concreto al assessment.

==================================================
8. GIT RESTRICTIONS
==================================================

Actualmente tenemos ocho commits locales.

Al finalizar, propón el siguiente commit:

fix: improve calculator error recovery and keyboard interactions

No ejecutes el noveno commit sin mi aprobación.

No ejecutes git push.
No modifiques el historial.
No cambies la visibilidad del repositorio.
No publiques imágenes Docker.
No envíes la solución a Sezzle.

Esperaremos a completar la documentación definitiva antes de publicar.

El objetivo es cerrar todos los problemas funcionales relevantes y dejar la aplicación lista para la entrega, respetando el alcance y el tiempo recomendado por Sezzle.
```

</details>

## Final documentation and presentation

### 14. Approve the fixes and finalize the documentation

Approve the ninth commit and prepare the README, screenshots and prompt log for review.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
He revisado el informe de correcciones funcionales y apruebo los resultados obtenidos.

Considero cerrado definitivamente el desarrollo funcional de la aplicación.

No agregaremos nuevas funcionalidades ni realizaremos refactorizaciones adicionales, salvo que se descubra un defecto importante.

==================================================
1. AUTORIZACIÓN DEL NOVENO COMMIT
==================================================

Autorizo el siguiente commit:

fix: improve calculator error recovery and keyboard interactions

Antes de ejecutarlo:

- Revisa los archivos modificados.
- Revisa git diff --cached.
- Ejecuta git diff --cached --check.
- Confirma que las correcciones y sus pruebas de regresión estén incluidas.
- Verifica que no existan archivos generados innecesarios, credenciales ni información privada.
- Confirma que las métricas documentadas estén actualizadas.

Después del commit:

- Muéstrame el hash.
- Ejecuta git status.
- Ejecuta git log --oneline.
- Confirma que el working tree esté limpio.

No ejecutes git push todavía.

==================================================
2. FINAL DOCUMENTATION AND PRESENTATION
==================================================

Autorizo la preparación definitiva de la documentación del proyecto para su entrega como Technical Assessment de Sezzle.

El objetivo es que un ingeniero pueda abrir el repositorio, comprender su propósito, visualizar la aplicación, ejecutarla y revisar sus decisiones técnicas fácilmente.

Toda la documentación deberá estar escrita en inglés profesional, natural, claro y conciso.

Evita lenguaje promocional, explicaciones redundantes, exceso de emojis y afirmaciones que no estén respaldadas por resultados reales.

No modifiques la lógica funcional del proyecto.

==================================================
3. README.md
==================================================

Revisa y mejora el README existente conservando la información técnica correcta.

Utiliza una estructura similar a la siguiente:

# Fullstack Calculator

- Project overview.
- Application preview.
- Quick Start with Docker.
- Features.
- Technology Stack.
- Project Structure.
- Local Development.
- API Reference.
- Testing and Coverage.
- Design Decisions.
- Known Limitations.
- AI Assistance.

Adapta la estructura para evitar contenido redundante.

El README debe mantener una extensión razonable para una aplicación de este tamaño.

El evaluador debe poder localizar rápidamente los comandos necesarios para ejecutar la aplicación.

No incluyas puntuaciones internas, valoraciones de entrevistas, referencias personales ni afirmaciones sobre el tiempo trabajado que no podamos verificar.

==================================================
4. APPLICATION PREVIEW
==================================================

Quiero incluir una presentación visual real de la calculadora dentro del README.

Utiliza la aplicación definitiva funcionando mediante Docker.

Obtén capturas reales utilizando Chrome y Playwright cuando estén disponibles.

Incluye:

- Una captura en Light Mode.
- Una captura en Dark Mode.

Utiliza operaciones matemáticas reales y visualmente claras.

Ejemplos:

- Light Mode: 15% of 200 = 30.
- Dark Mode: 2 elevado a 10 = 1024.

Las capturas deben mostrar la versión final con las siete operaciones.

Guarda los archivos dentro de:

docs/images/

Utiliza nombres descriptivos en inglés.

Por ejemplo:

docs/images/calculator-light.png
docs/images/calculator-dark.png

Preséntalas lado a lado en el README cuando el espacio disponible lo permita, con dimensiones equilibradas y texto alternativo apropiado.

Evita capturas excesivamente grandes, barras del navegador, información personal y rutas locales.

Las imágenes deben mostrar claramente el producto y mantener visibles los detalles de la interfaz.

Utiliza rutas relativas compatibles con GitHub.

No utilices imágenes generadas mediante IA para representar la aplicación.

==================================================
5. QUICK START WITH DOCKER
==================================================

Mantén los comandos de Docker fácilmente accesibles.

Incluye:

docker build -t fullstack-calculator .

docker run --rm -p 8080:8080 fullstack-calculator

Application:

http://localhost:8080

Health check:

http://localhost:8080/api/health

Incluye instrucciones para detener el contenedor y una alternativa cuando el puerto 8080 esté ocupado.

Explica brevemente que el Dockerfile utiliza tres etapas y que Go sirve tanto los archivos estáticos como la API.

Conserva las instrucciones de ejecución local independiente mediante Go y Vite.

==================================================
6. PROJECT STRUCTURE
==================================================

Incluye una representación breve de los directorios principales.

backend/
frontend/
docs/
Dockerfile
README.md
COVERAGE.md
PROMPTS.md

Explica brevemente las responsabilidades de los directorios y archivos relevantes.

Evita listar archivos que no aporten información significativa al evaluador.

==================================================
7. API DOCUMENTATION
==================================================

Comprueba que la documentación refleje exactamente el comportamiento implementado.

Incluye:

- GET /api/health.
- POST /api/calculate.
- JSON request and response examples.
- Supported operations.
- Unary and binary operand requirements.
- Error response format.
- HTTP status codes.
- Ejemplos de llamadas mediante curl.

Documenta claramente:

- Percentage behavior.
- Square root behavior.
- Exponentiation behavior.
- Zero raised to zero convention.
- Floating-point representation.

Verifica que los ejemplos puedan ejecutarse correctamente.

==================================================
8. TESTING AND COVERAGE
==================================================

Presenta una tabla compacta con las métricas actuales verificadas.

Incluye:

- Frontend statement coverage.
- Backend statement coverage.
- Calculator logic coverage.
- Frontend test count.

Comprueba los valores actuales antes de documentarlos.

Mantén las instrucciones para ejecutar las pruebas y regenerar los reportes.

Utiliza COVERAGE.md para mostrar los detalles adicionales y evitar duplicar información innecesaria en README.md.

No utilices servicios externos para mostrar porcentajes de cobertura ni badges que puedan quedar desactualizados.

==================================================
9. DESIGN DECISIONS
==================================================

Incluye una explicación breve y técnicamente precisa de las principales decisiones:

- Go standard library.
- Separation of HTTP and calculation logic.
- Single calculation endpoint.
- React local state and custom hooks.
- TypeScript discriminated unions.
- Floating-point precision and display formatting.
- Request cancellation with AbortController.
- Multi-stage Docker build.
- Testing strategy.

Selecciona las decisiones que aporten mayor valor al evaluador.

Evita convertir esta sección en un tutorial extenso.

==================================================
10. KNOWN LIMITATIONS
==================================================

Añade una sección breve y honesta de limitaciones conocidas.

Considera únicamente las limitaciones relevantes:

- Floating-point arithmetic and rounding behavior.
- Calculator designed for individual operations rather than arbitrary mathematical expression parsing.
- General-purpose calculator rather than financial accounting software.
- Theme persistence depends on browser storage availability.

Incluye otras limitaciones únicamente cuando tengan un impacto real en el uso o evaluación del proyecto.

==================================================
11. AI ASSISTANCE AND PROMPTS
==================================================

Sezzle autoriza expresamente el uso de herramientas de IA y solicita compartir los prompts utilizados.

Revisa la organización de PROMPTS.md.

Quiero que sea fácil de navegar pese a su extensión.

Considera:

- Short introduction in English.
- Table of contents.
- Tool identification.
- Development phases.
- Concise purpose for each prompt.
- Original prompts in Spanish.
- Collapsible sections using GitHub-compatible details and summary tags.

Conserva íntegramente los prompts originales ya registrados.

No inventes ni reconstruyas mensajes ausentes.

Incluye una aclaración transparente sobre el uso de ChatGPT para planificación, análisis de requisitos, preparación de instrucciones y revisión de resultados, además de OpenAI Codex para implementación, pruebas y documentación.

Registra este prompt actual completo.

Los prompts anteriores de ChatGPT que todavía falten se incorporarán posteriormente mediante los textos originales que proporcionaré.

No incluyas correos privados, enlaces de entrega personalizados, datos del reclutador ni conversaciones personales ajenas al desarrollo.

==================================================
12. FINAL DOCUMENTATION VERIFICATION
==================================================

Comprueba:

- Markdown formatting.
- Relative links.
- Image references.
- English grammar.
- Consistent terminology.
- Commands and examples.
- Coverage metrics.
- Documentation consistency.
- No broken links within the repository.
- Absence of personal filesystem paths.
- Absence of credentials or sensitive information.

Verifica que los cambios documentales no afecten al Docker build ni a las configuraciones existentes.

No agregues herramientas ni dependencias nuevas.

==================================================
13. FINAL REPORT
==================================================

Al finalizar:

- Presenta el README.md definitivo completo.
- Presenta las capturas utilizadas.
- Resume la estructura final de PROMPTS.md.
- Indica los prompts originales que aún falten.
- Confirma las métricas documentadas.
- Indica los archivos creados y modificados.
- Explica cualquier detalle pendiente antes de publicar.

Propón el siguiente commit:

docs: finalize project documentation and AI prompt log

Espera mi aprobación antes de ejecutar el décimo commit.

No ejecutes git push.
No cambies la visibilidad del repositorio.
No modifiques el historial de commits.
No publiques el proyecto externamente.
No envíes la solución a Sezzle.

No realices modificaciones funcionales adicionales sin mi autorización.

Esta fase debe centrarse exclusivamente en la documentación, presentación y preparación de la entrega.
```

</details>

### 15. Finalize the AI disclosure and verify delivery readiness

Document the ChatGPT and Codex workflow, review the repository and authorize the tenth local commit.

<details>
<summary>OpenAI Codex prompt in Spanish</summary>

```text
He revisado el informe final de documentación y apruebo la estructura del README, las capturas de pantalla, las métricas de cobertura y la presentación general del proyecto.

Estamos en la última etapa antes de publicar el repositorio y entregar el Technical Assessment de Sezzle.

No realizaremos cambios funcionales adicionales.

==================================================
1. FINAL AI ASSISTANCE DOCUMENTATION
==================================================

Quiero finalizar PROMPTS.md con un enfoque profesional, técnico, transparente y fácil de consultar.

Sezzle solicita explícitamente compartir los prompts utilizados durante el desarrollo.

Conserva íntegramente los prompts técnicos originales de Codex que ya se encuentran registrados, incluyendo las 14 entradas existentes y sus bloques originales.

Mantén:

- Professional introduction.
- Table of contents.
- Organization by development phases.
- Tool identification.
- Brief descriptions in English.
- Original development prompts in Spanish.
- Collapsible sections using GitHub-compatible Markdown.

Evita duplicaciones innecesarias y conversaciones administrativas o personales ajenas al desarrollo.

No modifiques la redacción original de los prompts técnicos existentes.

==================================================
2. CHATGPT AND CODEX WORKFLOW
==================================================

Incorpora una introducción profesional similar a la siguiente:

## AI-Assisted Development

ChatGPT was used to analyze requirements, explore architectural decisions, prepare development instructions, and review implementation results.

OpenAI Codex was used within Visual Studio Code to assist with implementation, debugging, testing, and documentation.

Development followed an incremental approach, with implementation reviews, functional verification, and automated testing throughout each phase.

The following sections document the development prompts, organized by phase. Original prompts are preserved in Spanish, with contextual descriptions provided in English. Unrelated conversations and private information have been excluded.

Adapta esta introducción para que sea coherente con el contenido real del documento.

Las instrucciones de desarrollo preparadas mediante ChatGPT fueron posteriormente utilizadas en Codex y ya están registradas en sus respectivas fases.

No es necesario duplicarlas.

Incluye también los siguientes mensajes originales relevantes de ChatGPT que dieron origen a decisiones de planificación y desarrollo.
```

The two messages quoted here are recorded under [Supporting ChatGPT prompts](#supporting-chatgpt-prompts).

```text
Organiza estos mensajes dentro de una sección desplegable de supporting ChatGPT prompts.

El análisis inicial utilizó el enunciado original proporcionado por Sezzle. Durante el desarrollo también se compartieron reportes técnicos y capturas con ChatGPT para revisar resultados y preparar las instrucciones posteriores.

Explica brevemente este flujo de trabajo.

No incluyas conversaciones personales, preguntas administrativas sobre Git o configuración del editor, información del reclutador, enlaces privados de entrega ni credenciales.

No inventes mensajes, no reconstruyas prompts ausentes y no presentes el documento como una transcripción exhaustiva de todas las conversaciones.

Si detectas que falta algún prompt técnico relevante que no esté representado en el registro, indícamelo antes de finalizar.

Registra también esta solicitud final de documentación.

==================================================
3. FINAL README REVIEW
==================================================

Conserva la estructura actual del README y sus capturas.

Actualiza la sección AI Assistance para que sea breve, profesional y coherente con PROMPTS.md.

Puedes utilizar una descripción similar a la siguiente:

## AI Assistance

ChatGPT assisted with requirements analysis, technical planning, preparation of development instructions, and review of implementation results. OpenAI Codex assisted with implementation, testing, debugging, and documentation.

The development prompts and supporting context are documented in [PROMPTS.md](PROMPTS.md).

Elimina referencias provisionales sobre documentación pendiente cuando hayan sido resueltas.

No realices modificaciones innecesarias al resto del README.

Verifica especialmente:

- Professional English.
- Markdown formatting.
- Working relative links.
- Application screenshots.
- Docker instructions.
- Local development instructions.
- API examples.
- Testing instructions.
- Coverage metrics.
- Design decisions.
- Known limitations.
- AI assistance disclosure.

Mantén la documentación concisa, clara y apropiada para una evaluación de ingeniería.

==================================================
4. FINAL REPOSITORY CHECK
==================================================

Realiza una última comprobación del repositorio antes de preparar el commit definitivo.

Verifica:

- No credentials.
- No authentication tokens.
- No private submission links.
- No personal filesystem paths.
- No unnecessary generated files.
- No node_modules.
- No compiled executables.
- No temporary debugging files.
- No unnecessary console logs.
- No unresolved placeholder text.
- No broken documentation links.
- Correct .gitignore.
- Correct .dockerignore.
- Both application screenshots included.
- All required source files tracked.

Revisa también los metadatos del autor de Git y avísame de cualquier consideración de privacidad sin modificar el historial.

No realices modificaciones funcionales.

==================================================
5. FINAL VALIDATION
==================================================

Confirma que las métricas finales documentadas coincidan con las últimas verificaciones realizadas.

Resultados esperados según el informe anterior:

- Frontend tests: 51 passing.
- Frontend statement coverage: 95.45%.
- Backend statement coverage: 92.5%.
- Calculator logic coverage: 100%.
- Seven arithmetic operations implemented.
- Functional Docker deployment.
- Responsive design.
- Light and dark themes.
- Keyboard support.

Si necesitas repetir una verificación para confirmar algún resultado, puedes hacerlo.

No inventes resultados ni modifiques las métricas para hacerlas coincidir con los valores esperados.

==================================================
6. AUTHORIZATION OF THE TENTH COMMIT
==================================================

Una vez completadas las verificaciones y resuelta la documentación, autorizo el décimo commit:

docs: finalize project documentation and AI prompt log

Incluye exclusivamente los archivos correspondientes a la documentación definitiva:

README.md
COVERAGE.md
PROMPTS.md
docs/images/calculator-light.png
docs/images/calculator-dark.png

Antes de ejecutar el commit:

- Revisa git diff --cached.
- Ejecuta git diff --cached --check.
- Comprueba que las capturas estén incluidas en Git.
- Confirma que no existan cambios ajenos a esta fase.

Después del commit:

- Muestra el hash.
- Ejecuta git status.
- Ejecuta git log --oneline.
- Ejecuta git diff --stat origin/main..HEAD.
- Confirma el número de commits locales pendientes de push.
- Confirma que el working tree esté limpio.

==================================================
7. FINAL DELIVERY READINESS REPORT
==================================================

Presenta un informe final breve en español que responda:

1. ¿Están satisfechos todos los requisitos funcionales obligatorios de Sezzle?
2. ¿Están implementados los requisitos opcionales?
3. ¿El proyecto puede ejecutarse desde una copia limpia del repositorio?
4. ¿Las pruebas y la cobertura están correctamente documentadas?
5. ¿El Dockerfile permite ejecutar frontend y backend conjuntamente?
6. ¿El README está preparado para un evaluador técnico?
7. ¿El registro de prompts refleja transparentemente el uso de IA?
8. ¿Existen defectos relevantes que impidan la entrega?
9. ¿El repositorio está listo para ejecutar git push?
10. ¿Qué acciones externas quedan pendientes?

No sugieras nuevas funcionalidades ni mejoras cosméticas innecesarias.

==================================================
8. FINAL RESTRICTIONS
==================================================

No ejecutes git push todavía.
No cambies la visibilidad del repositorio.
No modifiques el historial de Git.
No realices rebase ni squash.
No publiques imágenes en Docker Hub.
No envíes la solución a Greenhouse.
No realices commits adicionales después del décimo commit.

Espera mi autorización explícita antes de publicar el repositorio.

Una vez finalizada esta fase, considero cerrado el desarrollo y la documentación del assessment.
```

</details>
