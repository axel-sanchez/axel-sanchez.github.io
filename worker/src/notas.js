// Contexto extra para el bot: anécdotas por proyecto, decisiones técnicas,
// qué tipo de puesto buscás, disponibilidad, modalidad, etc.
// Escribí en texto libre entre las comillas invertidas.
//
// OJO: todo lo que pongas acá es público (el repo se puede leer y el bot
// puede repetirlo). No incluyas sueldos ni datos confidenciales de empresas.
export const NOTAS = `
- Busco un puesto como desarrollador: Android, donde tengo más experiencia; Full Stack, con backend en AWS y Firebase; o AI Engineer, un perfil que me interesa cada vez más (este chat es un ejemplo).
- En desarrollo híbrido usé React Native y .NET MAUI profesionalmente en Control Global. Con Flutter y Kotlin Multiplatform hice proyectos solo para aprender, no profesionales.
- Tengo disponibilidad inmediata. Prefiero trabajar remoto, aunque no tengo problema en ir a la oficina en Córdoba. Para un puesto en Buenos Aires podría mudarme, siempre que sea un trabajo estable en relación de dependencia.
- Mi mayor desafío técnico fue implementar videollamadas con WebRTC. Los dispositivos Android se comportan distinto según el fabricante y manejan permisos diferentes: por ejemplo, MIUI (la capa de Xiaomi) no se comporta igual que un Samsung. Logramos resolverlo para varios casos.
- Los proyectos de los que estoy más orgulloso son los bancarios, porque son los que más usa la gente y le resultan muy útiles.
- En Control Global tomaba las decisiones técnicas: creé aplicaciones desde cero, las publiqué en Play Store y armé el CI/CD.
- Ahí acompañé a un compañero de menor seniority: resolvía sus consultas y le hacía code review. No era una jefatura (no me reportaba), sino mentoría y apoyo técnico.
- Actualmente estoy aprendiendo mucho sobre IA. Estoy creando mis propios agentes de desarrollo especializados por rol (desarrollador Android, diseñador, DevOps, QA, entre otros).
- También integro IA en aplicaciones: este chat de mi CV es un ejemplo, con la API de Gemini como modelo principal y Gemma en Cloudflare Workers AI como respaldo.

- No terminé la carrera de Ingeniería en Sistemas: la cursé en la UTN entre 2017 y 2018. No soy ingeniero.

Detalle por trabajo:
- Jetpack Compose lo usé solamente en Farmacity y en Control Global. No lo usé en Mercado Libre, Banco BCI ni UBICUO.
- En todos mis trabajos el lenguaje principal fue Kotlin. En algunos me tocó modificar código antiguo en Java.
- UBICUO: aplicación de higiene y seguridad. Lo más importante era sincronizar bien los datos entre dispositivos: con notificaciones silenciosas actualizábamos todas las apps. Usé Kotlin, vistas en XML, SQLite, Koin, Google Analytics, Crashlytics y Firebase, y también desarrollé las Cloud Functions en Node.js.
- Banco BCI: trabajé en el área de beneficios. Según dónde navegaba el usuario en la app le ofrecíamos productos; por ejemplo, si entraba a préstamos, le enviábamos una notificación con Firebase o le mostrábamos un diálogo. Usamos Evergage, Kotlin, corrutinas, MVVM, Clean Architecture, Dagger, Room, Retrofit y testing con JUnit, Mockito, Hamcrest y Espresso.
- Mercado Libre: estuve en el área de reautenticación, donde le pedíamos al usuario un método de seguridad según qué tan crítica era la acción que quería realizar. Usé Kotlin, corrutinas, MVVM, Clean Architecture, Dagger y Retrofit, con las mismas herramientas de testing que en Banco BCI.
- Farmacity: migré la app de XML a Jetpack Compose, le agregué tests a toda la aplicación y actualicé las versiones que usaba. Las tecnologías fueron las mismas que en los trabajos anteriores.
- Mi perfil senior se fue consolidando entre Farmacity, con las migraciones, y Control Global, como responsable técnico.
- Control Global: fui responsable técnico de varias aplicaciones, desde su creación hasta la publicación, y tomaba las decisiones de arquitectura y tecnología. Trabajé con muchos dispositivos físicos: barreras, molinetes, tablets y máquinas expendedoras. Para la señalización de WebRTC usé Ably. Usé Clean Architecture, MVVM, Dagger Hilt, corrutinas, Flow y Room; testing con JUnit, Mockito, Hamcrest, Espresso y Appium. Yo configuré los pipelines de CI/CD. Fue donde empecé a usar IA siguiendo Spec-Driven Development, con Claude Code, Cursor y GitHub Copilot.
`;
