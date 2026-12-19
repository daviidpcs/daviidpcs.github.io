/* DATOS DEL PORTFOLIO
   Edita este archivo para cambiar precios, piezas, pruebas y textos.
   - Quita la línea "ejemplo": true de los montajes que ya sean tuyos (y borra los de muestra).
   - Fotos: sube la imagen a la carpeta fotos/ y escribe su nombre en "fotos", por ejemplo ["mi-pc-1.jpg", "mi-pc-2.jpg"]. La primera es la portada.
   - Cada montaje necesita un "id" único, sin espacios ni tildes (se usa en el enlace). */
window.DATOS = {
  "config": {
    "nombre": "Tu nombre",
    "email": "tu@correo.com",
    "instagram": "@tu_usuario"
  },
  "proyectos": [
    {
      "id": "torre-blanca-5600",
      "nombre": "Torre blanca silenciosa",
      "fecha": "2026-10",
      "precio": 1050,
      "etiquetas": [
        "Gaming",
        "Silencioso"
      ],
      "forma": "atx",
      "color": "#0B8F7A",
      "uso": "Juego en 1080p y 1440p con el menor ruido posible.",
      "resumen": "Ryzen 5 5600 · RTX 3060 · 32 GB",
      "piezas": {
        "cpu": "AMD Ryzen 5 5600",
        "placa": "B550 ATX",
        "ram": "32 GB DDR4-3200 CL16 (2×16)",
        "gpu": "GeForce RTX 3060 12 GB",
        "almacenamiento": "1 TB NVMe PCIe 3.0",
        "refrigeracion": "Torre de aire de 120 mm, doble ventilador",
        "fuente": "650 W 80+ Gold",
        "caja": "Blanca, frontal de malla, 4 ventiladores de 120 mm"
      },
      "pruebas": [
        {
          "n": "Cinebench R23 (multi)",
          "v": 10450
        },
        {
          "n": "3DMark Time Spy",
          "v": 8800
        },
        {
          "n": "Cyberpunk 2077, 1080p alto (FPS)",
          "v": 72
        }
      ],
      "cargas": {
        "cpu": 66,
        "gpu": 64,
        "ruido": 33
      },
      "nota": {
        "titulo": "Problema resuelto",
        "texto": "Con la memoria a 3600 MHz había reinicios aleatorios en juegos. La bajé a 3200 CL16 y quedó estable tras 6 horas de pruebas."
      },
      "fotos": [],
      "ejemplo": true
    },
    {
      "id": "estacion-edicion-4k",
      "nombre": "Estación de edición 4K",
      "fecha": "2026-08",
      "precio": 1650,
      "etiquetas": [
        "Trabajo"
      ],
      "forma": "atx",
      "color": "#3563E9",
      "uso": "Edición de vídeo 4K y renders en DaVinci Resolve.",
      "resumen": "Core i7-12700 · RTX 4060 · 64 GB",
      "piezas": {
        "cpu": "Intel Core i7-12700",
        "placa": "B660 ATX",
        "ram": "64 GB DDR4-3200 (2×32)",
        "gpu": "GeForce RTX 4060 8 GB",
        "almacenamiento": "2 TB NVMe + 4 TB HDD de archivo",
        "refrigeracion": "Torre de aire de 120 mm",
        "fuente": "750 W 80+ Gold",
        "caja": "Negra, flujo de aire reforzado"
      },
      "pruebas": [
        {
          "n": "Cinebench R23 (multi)",
          "v": 18900
        },
        {
          "n": "3DMark Time Spy",
          "v": 10200
        }
      ],
      "cargas": {
        "cpu": 74,
        "gpu": 62,
        "ruido": 38
      },
      "nota": {
        "titulo": "Decisión de ajuste",
        "texto": "El i7 subía demasiado al renderizar. Ajusté la curva de ventiladores y limité PL2 a 150 W: perdí un 3 % de rendimiento y gané 9 °C."
      },
      "fotos": [],
      "ejemplo": true
    },
    {
      "id": "gaming-economico",
      "nombre": "Gaming económico",
      "fecha": "2026-05",
      "precio": 620,
      "etiquetas": [
        "Gaming",
        "Económico"
      ],
      "forma": "atx",
      "color": "#E07A1F",
      "uso": "Primer PC para jugar en 1080p con presupuesto ajustado.",
      "resumen": "Ryzen 5 5500 · RX 6600 · 16 GB",
      "piezas": {
        "cpu": "AMD Ryzen 5 5500",
        "placa": "A520 micro-ATX",
        "ram": "16 GB DDR4-3200 (2×8)",
        "gpu": "Radeon RX 6600 8 GB",
        "almacenamiento": "500 GB NVMe",
        "refrigeracion": "Disipador de serie (Wraith Stealth)",
        "fuente": "550 W 80+ Bronze",
        "caja": "Negra con frontal de malla"
      },
      "pruebas": [
        {
          "n": "Cinebench R23 (multi)",
          "v": 9400
        },
        {
          "n": "3DMark Time Spy",
          "v": 7500
        },
        {
          "n": "Cyberpunk 2077, 1080p alto (FPS)",
          "v": 64
        }
      ],
      "cargas": {
        "cpu": 71,
        "gpu": 68,
        "ruido": 41
      },
      "nota": {
        "titulo": "Decisión de diseño",
        "texto": "Prioricé la gráfica sobre el procesador. Con 620 € rinde mejor un Ryzen 5 5500 con RX 6600 que un i5 con gráfica integrada."
      },
      "fotos": [],
      "ejemplo": true
    },
    {
      "id": "mini-itx-compacto",
      "nombre": "Mini-ITX compacto",
      "fecha": "2025-12",
      "precio": 1280,
      "etiquetas": [
        "Gaming",
        "Compacto"
      ],
      "forma": "itx",
      "color": "#7A4FD6",
      "uso": "Un PC de juego que cabe en una estantería.",
      "resumen": "Ryzen 7 5700X · RTX 4060 · 32 GB",
      "piezas": {
        "cpu": "AMD Ryzen 7 5700X",
        "placa": "B550 Mini-ITX",
        "ram": "32 GB DDR4-3600 CL18 (2×16)",
        "gpu": "GeForce RTX 4060, doble ventilador",
        "almacenamiento": "1 TB NVMe PCIe 4.0",
        "refrigeracion": "Torre de perfil bajo (hasta 65 mm)",
        "fuente": "SFX 650 W 80+ Gold",
        "caja": "Mini-ITX de 14 litros"
      },
      "pruebas": [
        {
          "n": "Cinebench R23 (multi)",
          "v": 14100
        },
        {
          "n": "3DMark Time Spy",
          "v": 10400
        },
        {
          "n": "Cyberpunk 2077, 1080p alto (FPS)",
          "v": 88
        }
      ],
      "cargas": {
        "cpu": 79,
        "gpu": 71,
        "ruido": 44
      },
      "nota": {
        "titulo": "Limitación del espacio",
        "texto": "El ventilador de la CPU competía con la gráfica por el aire. Invertí el flujo de la caja y puse Curve Optimizer en −15: bajaron 8 °C."
      },
      "fotos": [],
      "ejemplo": true
    },
    {
      "id": "xeon-x99-reacondicionado",
      "nombre": "Xeon X99 reacondicionado",
      "fecha": "2025-06",
      "precio": 390,
      "etiquetas": [
        "Económico",
        "Trabajo"
      ],
      "forma": "atx",
      "color": "#D6456B",
      "uso": "Muchos núcleos baratos para compilar, virtualizar y jugar de vez en cuando.",
      "resumen": "Xeon E5-2680 v4 · RX 580 · 32 GB",
      "piezas": {
        "cpu": "Xeon E5-2680 v4 (14 núcleos)",
        "placa": "X99 con soporte DDR4",
        "ram": "32 GB DDR4-2400 (4×8)",
        "gpu": "Radeon RX 580 8 GB",
        "almacenamiento": "480 GB SSD SATA",
        "refrigeracion": "Torre de aire para LGA 2011-3",
        "fuente": "600 W 80+ Bronze",
        "caja": "Negra básica"
      },
      "pruebas": [
        {
          "n": "Cinebench R23 (multi)",
          "v": 11800
        },
        {
          "n": "3DMark Time Spy",
          "v": 4200
        },
        {
          "n": "Cyberpunk 2077, 1080p alto (FPS)",
          "v": 34
        }
      ],
      "cargas": {
        "cpu": 70,
        "gpu": 74,
        "ruido": 42
      },
      "nota": {
        "titulo": "Piezas de segunda mano",
        "texto": "Pasé MemTest 4 horas antes de montar y un módulo de RAM dio errores. Lo cambié en la tienda antes de instalar nada."
      },
      "fotos": [],
      "ejemplo": true
    },
    {
      "id": "streaming-y-juego",
      "nombre": "Streaming y juego",
      "fecha": "2026-02",
      "precio": 1780,
      "etiquetas": [
        "Gaming",
        "Streaming"
      ],
      "forma": "atx",
      "color": "#1396B8",
      "uso": "Jugar a 1440p y emitir en directo desde el mismo equipo.",
      "resumen": "Ryzen 7 7700X · RX 7800 XT · 32 GB",
      "piezas": {
        "cpu": "AMD Ryzen 7 7700X",
        "placa": "B650 ATX",
        "ram": "32 GB DDR5-6000 CL30 (2×16)",
        "gpu": "Radeon RX 7800 XT 16 GB",
        "almacenamiento": "2 TB NVMe PCIe 4.0",
        "refrigeracion": "Refrigeración líquida de 360 mm",
        "fuente": "850 W 80+ Gold, ATX 3.0",
        "caja": "Cristal templado, 3 ventiladores en el frontal"
      },
      "pruebas": [
        {
          "n": "Cinebench R23 (multi)",
          "v": 19500
        },
        {
          "n": "3DMark Time Spy",
          "v": 19500
        },
        {
          "n": "Cyberpunk 2077, 1080p alto (FPS)",
          "v": 138
        }
      ],
      "cargas": {
        "cpu": 72,
        "gpu": 66,
        "ruido": 36
      },
      "nota": {
        "titulo": "Prueba de emisión",
        "texto": "Emitiendo a 1080p60 con la gráfica codificando en AV1, la media de FPS en juego bajó unos 4. Sin saltos de imagen en el directo."
      },
      "fotos": [],
      "ejemplo": true
    }
  ]
};
