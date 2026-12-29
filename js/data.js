/* Única fuente de verdad del contenido del CV (web y chat).
   El objeto de abajo debe ser JSON estricto: claves entre comillas,
   sin comentarios ni comas finales, porque el backend en Python también lo lee. */
window.CV_DATA = {
  "name": "Axel Sanchez",
  "initials": "AS",
  "photo": "assets/photo.jpg",
  "title": "Senior Mobile Developer",
  "roles": [
    "Senior Mobile Developer",
    "Kotlin · Android",
    "React Native",
    "Full Stack",
    "Desarrollo con IA"
  ],
  "location": "Córdoba, Argentina",
  "email": "axelsan97@hotmail.com",
  "phoneLabel": "351 78 98 406",
  "whatsapp": "5493517898406",
  "linkedin": "https://www.linkedin.com/in/axel-sanchez-b812961a4",
  "linkedinLabel": "linkedin.com/in/axel-sanchez-b812961a4",
  "cvPdf": "assets/Axel_Sanchez_CV.pdf",
  "chatUrl": "https://cv-chatbot.asanchez-drop.workers.dev",
  "startYear": 2019,
  "profile": [
    "Desarrollador Mobile Senior con 7 años de experiencia construyendo y evolucionando aplicaciones móviles para banca, retail y e-commerce (BCI, Farmacity, Mercado Libre). Especializado en Kotlin, Jetpack Compose y Clean Architecture, con foco en escalabilidad, seguridad y experiencia de usuario.",
    "En Control Global fui responsable técnico de las apps de control de accesos y vending (Android nativo y React Native), integrando reconocimiento facial con CameraX/ML Kit, pagos con Clover, comunicación en tiempo real vía WebRTC y WebSockets, y servicios backend en .NET y AWS.",
    "Incorporo activamente prácticas de Spec-Driven Development y herramientas de IA (Claude Code, Cursor, GitHub Copilot) para acelerar ciclos de desarrollo sin sacrificar calidad, con testing automatizado E2E vía Appium."
  ],
  "stats": [
    {
      "value": 7,
      "suffix": "",
      "label": "años de experiencia"
    },
    {
      "value": 5,
      "suffix": "",
      "label": "empresas"
    },
    {
      "value": 3,
      "suffix": "",
      "label": "sectores: banca, retail y e-commerce"
    },
    {
      "value": 3,
      "suffix": "",
      "label": "herramientas de IA en mi flujo diario"
    }
  ],
  "skills": [
    {
      "id": "lang",
      "name": "Lenguaje & UI",
      "icon": "◆",
      "items": [
        "Kotlin",
        "Jetpack Compose",
        "XML (legado)",
        "Java"
      ]
    },
    {
      "id": "arch",
      "name": "Arquitectura",
      "icon": "▲",
      "items": [
        "Clean Architecture",
        "MVVM",
        "Hilt (DI)",
        "Dagger",
        "Koin",
        "Coroutines",
        "Flow / StateFlow"
      ]
    },
    {
      "id": "data",
      "name": "Persistencia",
      "icon": "▣",
      "items": [
        "Room",
        "SQLite"
      ]
    },
    {
      "id": "net",
      "name": "Networking & integraciones",
      "icon": "⇄",
      "items": [
        "REST API",
        "Retrofit",
        "WebSockets",
        "TCP/IP",
        "Bluetooth",
        "FTPS",
        "WebRTC"
      ]
    },
    {
      "id": "test",
      "name": "Testing & calidad",
      "icon": "✓",
      "items": [
        "Appium (E2E)",
        "Espresso",
        "Unit Testing",
        "JUnit",
        "Mockito",
        "Hamcrest"
      ]
    },
    {
      "id": "tools",
      "name": "Herramientas & CI/CD",
      "icon": "⚙",
      "items": [
        "Git",
        "Gradle",
        "Google Play Console",
        "App Store Connect",
        "CI/CD",
        "Crashlytics",
        "Google Analytics",
        "Evergage"
      ]
    },
    {
      "id": "ai",
      "name": "IA & productividad",
      "icon": "✦",
      "items": [
        "GitHub Copilot",
        "Claude Code",
        "Cursor",
        "Spec-Driven Development (SDD)"
      ]
    },
    {
      "id": "sec",
      "name": "Stack secundario",
      "icon": "◇",
      "items": [
        "React Native",
        "C# / .NET",
        ".NET MAUI",
        "AWS (Lambda, S3)",
        "Node.js",
        "Firebase",
        "Google Cloud Functions"
      ]
    }
  ],
  "ai": {
    "title": "Desarrollo con IA",
    "intro": "Incorporo activamente prácticas de Spec-Driven Development y herramientas de IA para acelerar ciclos de desarrollo sin sacrificar calidad.",
    "stages": [
      {
        "id": "spec",
        "icon": "◈",
        "name": "Spec",
        "title": "Spec-Driven Development",
        "text": "Instrucciones y restricciones bien definidas para desarrollar con IA.",
        "cmd": "sdd define",
        "ok": [
          "instrucciones bien definidas",
          "restricciones bien definidas"
        ]
      },
      {
        "id": "dev",
        "icon": "✦",
        "name": "Desarrollo",
        "title": "Claude Code · Cursor · GitHub Copilot",
        "text": "Para desarrollo, refactorización, tests, documentación y análisis de código.",
        "cmd": "ai assist",
        "ok": [
          "desarrollo",
          "refactorización",
          "tests",
          "documentación"
        ]
      },
      {
        "id": "test",
        "icon": "✓",
        "name": "Testing",
        "title": "Testing automatizado",
        "text": "Tests unitarios, Espresso y Appium (E2E) en Android.",
        "cmd": "run tests",
        "ok": [
          "Unit Testing",
          "Espresso",
          "Appium (E2E)"
        ]
      },
      {
        "id": "scan",
        "icon": "⌕",
        "name": "Análisis",
        "title": "Análisis de código",
        "text": "Análisis de vulnerabilidades, memoria y uso de datos.",
        "cmd": "analyze code",
        "ok": [
          "vulnerabilidades",
          "memoria",
          "uso de datos"
        ]
      },
      {
        "id": "ci",
        "icon": "⇢",
        "name": "CI/CD",
        "title": "Pipelines de CI/CD",
        "text": "Configuré pipelines de integración y entrega continua.",
        "cmd": "run pipeline",
        "ok": [
          "CI/CD"
        ]
      }
    ]
  },
  "filters": [
    "Kotlin",
    "Jetpack Compose",
    "React Native",
    "Clean Architecture",
    "MVVM",
    "Coroutines",
    "Unit Testing",
    "Firebase",
    "CI/CD",
    "WebRTC",
    ".NET",
    "AWS"
  ],
  "experience": [
    {
      "id": "cg",
      "short": "CG",
      "label": "Control Global",
      "color": "#3ddc84",
      "months": 14,
      "role": "Full Stack Developer",
      "company": "Control Global",
      "period": "Agosto 2025 – Septiembre 2026",
      "duration": "1 año 2 meses",
      "place": "Córdoba, Argentina",
      "summary": "Responsable técnico de las apps de la empresa (control de accesos y vending): decisiones de arquitectura, desarrollo, code review y publicación en Google Play y App Store.",
      "tags": [
        "Kotlin",
        "Android",
        "Jetpack Compose",
        "Gradle",
        "Unit Testing",
        "Firebase",
        "React Native",
        "WebRTC",
        "WebSockets",
        "Bluetooth",
        "CameraX",
        "ML Kit",
        "Clover",
        ".NET",
        "AWS",
        "Appium",
        "Claude Code",
        "CI/CD",
        "Clean Architecture",
        "MVVM",
        "Hilt",
        "Coroutines",
        "Flow",
        "Room",
        "JUnit",
        "Mockito",
        "Hamcrest",
        "Espresso"
      ],
      "groups": [
        {
          "title": "App de control de accesos (Android nativo, tablet)",
          "items": [
            "Acceso por PIN, contraseña, tags RFID y reconocimiento facial con CameraX + ML Kit, con prueba de vida y detección por proximidad.",
            "Videollamadas con WebRTC y conexión Bluetooth.",
            "Migración de TCP a WebSockets en la comunicación con la central de control.",
            "Actualización de la app vía FTPS y soporte remoto por SSH (Termux) para reiniciar y actualizar equipos sin ir al lugar."
          ]
        },
        {
          "title": "App de usuarios (React Native)",
          "items": [
            "Módulo de notificaciones y videollamadas con WebRTC + Ably, con llamada entrante nativa en Android e iOS (CallKeep).",
            "Conexión Bluetooth con la tablet de acceso."
          ]
        },
        {
          "title": "App para guardias (Android nativo, desde cero)",
          "items": [
            "Escaneo de QR con cámara y lectores Zebra.",
            "Clean Architecture, MVVM, Hilt, Coroutines, Flow y Room."
          ]
        },
        {
          "title": "Vending y pagos",
          "items": [
            "App en Clover: recibe por Bluetooth los datos de una máquina expendedora y procesa el cobro con la API de Clover.",
            "App .NET MAUI: descuentos por rol para un cliente corporativo, entregados en poco tiempo."
          ]
        },
        {
          "title": "Backend",
          "items": [
            "Endpoint en .NET para notificaciones de llamada entrante en segundo plano.",
            "AWS Lambda para almacenar imágenes en S3."
          ]
        },
        {
          "title": "Calidad e IA",
          "items": [
            "Tests unitarios, Espresso y Appium en Android.",
            "Spec-Driven Development: instrucciones y restricciones bien definidas para desarrollar con IA.",
            "Claude Code, Cursor y GitHub Copilot para desarrollo, refactorización, tests, documentación y análisis de código (vulnerabilidades, memoria y uso de datos).",
            "Configuré los pipelines de CI/CD."
          ]
        }
      ]
    },
    {
      "id": "fc",
      "short": "FC",
      "label": "Farmacity",
      "color": "#ff5d8f",
      "months": 12,
      "role": "Desarrollador Android",
      "company": "Farmacity",
      "period": "Septiembre 2024 – Agosto 2025",
      "duration": "1 año",
      "place": "Córdoba, Argentina",
      "summary": "",
      "tags": [
        "Kotlin",
        "Android",
        "Jetpack Compose",
        "Gradle",
        "Coroutines",
        "MVVM",
        "Clean Architecture",
        "Retrofit",
        "Dagger",
        "JUnit",
        "Mockito",
        "Hamcrest",
        "Espresso",
        "Unit Testing"
      ],
      "groups": [
        {
          "title": "",
          "items": [
            "Migré la interfaz de la aplicación de XML a Jetpack Compose, modernizando la base de código y mejorando la mantenibilidad.",
            "Diseñé e implementé el testing integral de la aplicación, elevando la cobertura y estabilidad del producto.",
            "Gestioné el control y la actualización de versiones de Gradle, Kotlin y librerías externas, manteniendo el proyecto alineado con el stack moderno de Android."
          ]
        }
      ]
    },
    {
      "id": "ml",
      "short": "ML",
      "label": "Mercado Libre",
      "color": "#ffd93d",
      "months": 15,
      "role": "Desarrollador Android",
      "company": "Mercado Libre",
      "period": "Julio 2023 – Septiembre 2024",
      "duration": "1 año 3 meses",
      "place": "Córdoba, Argentina",
      "summary": "",
      "tags": [
        "Kotlin",
        "Android",
        "Gradle",
        "Coroutines",
        "MVVM",
        "Clean Architecture",
        "Retrofit",
        "Dagger",
        "JUnit",
        "Mockito",
        "Hamcrest",
        "Espresso",
        "Unit Testing"
      ],
      "groups": [
        {
          "title": "",
          "items": [
            "Desarrollé funcionalidades orientadas a la protección de cuentas de usuario dentro del equipo de reautenticación.",
            "Implementé patrones de seguridad para flujos de reautenticación, contribuyendo a la reducción de accesos no autorizados."
          ]
        }
      ]
    },
    {
      "id": "bci",
      "short": "BCI",
      "label": "Banco BCI",
      "color": "#4da3ff",
      "months": 26,
      "role": "Desarrollador Android",
      "company": "Banco BCI",
      "period": "Junio 2021 – Julio 2023",
      "duration": "2 años 2 meses",
      "place": "Córdoba, Argentina",
      "summary": "",
      "tags": [
        "Kotlin",
        "Android",
        "Gradle",
        "Room",
        "Firebase",
        "Evergage",
        "Coroutines",
        "MVVM",
        "Clean Architecture",
        "Retrofit",
        "Dagger",
        "JUnit",
        "Mockito",
        "Hamcrest",
        "Espresso",
        "Unit Testing"
      ],
      "groups": [
        {
          "title": "",
          "items": [
            "Desarrollé nuevas funcionalidades para la aplicación bancaria, impactando a la base completa de usuarios del banco.",
            "Implementé el trackeo de movimientos de usuarios para ofrecer servicios bancarios relevantes (préstamos, tarjetas) mediante push notifications, diálogos y paneles dinámicos."
          ]
        }
      ]
    },
    {
      "id": "ub",
      "short": "UB",
      "label": "UBICUO",
      "color": "#ff9f43",
      "months": 25,
      "role": "Desarrollador Android",
      "company": "UBICUO Technologies",
      "period": "Junio 2019 – Junio 2021",
      "duration": "2 años 1 mes",
      "place": "Córdoba, Argentina",
      "summary": "",
      "tags": [
        "Kotlin",
        "Android",
        "Gradle",
        "XML",
        "SQLite",
        "Koin",
        "CameraX",
        "Node.js",
        "Firebase",
        "Google Cloud Functions",
        "Crashlytics",
        "Google Analytics"
      ],
      "groups": [
        {
          "title": "",
          "items": [
            "Desarrollé desde cero una aplicación para la gestión de riesgos en obras de construcción, llevándola a publicación en Google Play Store.",
            "Construí Cloud Functions en Node.js integradas con Firebase y Google Analytics para soportar la lógica de backend de la app."
          ]
        }
      ]
    }
  ],
  "education": [
    {
      "title": "Ingeniería en Sistemas",
      "school": "Universidad Tecnológica Nacional",
      "period": "Enero 2017 – Diciembre 2018"
    }
  ]
};
