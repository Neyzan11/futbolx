const players = [
{ id: 'martin', photo: 'https://images.unsplash.com/photo-1560272564-de3932e39068?auto=format&fit=crop&w=400&q=80', name: 'Martín Ruiz', initials: 'MR', pos: 'Delantero', cat: 'Sub-19', age: 18, nac: 'España', pie: 'Derecho', goles: 14, asist: 6, partidos: 18, nota: 8.9,
bio: 'Delantero goleador nato. Hat-trick en la última jornada. Gran olfato de gol y potente remate de cabeza.',
responses: [
"¡Hola! Soy Martín. ¿Has visto mi hat-trick de la última jornada? 🔥",
"Entreno todos los días para seguir mejorando. La clave es la constancia.",
"Mi sueño es llegar al fútbol profesional. ¡Gracias por el apoyo!",
"El gol que más me gusta es el de cabeza. Hay que ser agresivo en el área.",
"¿Tú también juegas al fútbol? ¡Cuéntame!"
]},
{ id: 'sofia', photo: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?auto=format&fit=crop&w=400&q=80', name: 'Sofía Gómez', initials: 'SG', pos: 'Centrocampista', cat: 'Sub-17', age: 16, nac: 'España', pie: 'Izquierdo', goles: 5, asist: 11, partidos: 17, nota: 8.6,
bio: 'Cerebro del equipo. Excelente visión de juego y capacidad de llegar desde segunda línea.',
responses: [
"¡Hey! Sofía por aquí. Me encanta controlar el ritmo del partido ⚽",
"Desde pequeña siempre quise ser centrocampista. Es el corazón del equipo.",
"La última jornada fue especial. Ese gol desde fuera del área... ¡qué sensación!",
"Entreno mucho la visión de juego. Hay que ver el partido antes de que ocurra.",
"¡Gracias por escribirme! ¿Quieres algún consejo de entrenamiento?"
]},
{ id: 'alex', photo: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=400&q=80', name: 'Álex López', initials: 'AL', pos: 'Portero', cat: 'Sub-16', age: 15, nac: 'España', pie: 'Derecho', goles: 0, asist: 0, partidos: 16, nota: 8.8,
bio: 'Portero con reflejos excepcionales. Detuvo un penalti clave la pasada jornada.',
responses: [
"¡Hola! Álex, el portero. Parar un penalti es de las mejores sensaciones del mundo 🧤",
"La concentración es todo para un guardameta. Un segundo de despiste y te la cuelan.",
"Mi ídolo siempre fue Casillas. Aprendí mucho viendo sus partidos.",
"En la última jornada hice 7 paradas. El equipo me ayudó mucho también.",
"¿Alguna vez has probado a jugar de portero? ¡Es otro deporte!"
]},
{ id: 'laura', photo: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=400&q=80', name: 'Laura Fernández', initials: 'LF', pos: 'Defensa', cat: 'Sub-18', age: 17, nac: 'España', pie: 'Derecho', goles: 1, asist: 2, partidos: 19, nota: 8.4,
bio: 'Central con gran colocación y salida de balón. Lidera la zaga con personalidad.',
responses: [
"¡Hola! Soy Laura. Defensa central y orgullosa de ello 💪",
"Defender bien es un arte. Anticipación, colocación y mucha personalidad.",
"Me gusta salir jugando desde atrás. El fútbol moderno lo exige.",
"El equipo es lo primero. Sin una buena defensa no se gana nada.",
"¡Encantada de charlar contigo! ¿Sigues al equipo?"
]},
{ id: 'diego', photo: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=400&q=80', name: 'Diego Torres', initials: 'DT', pos: 'Extremo', cat: 'Sub-19', age: 18, nac: 'España', pie: 'Izquierdo', goles: 7, asist: 9, partidos: 17, nota: 8.5,
bio: 'Extremo rapidísimo. Desborde y centros precisos. Una de las perlas de la cantera.',
responses: [
"¡Qué pasa! Diego Torres, extremo. Me encanta desbordar y centrar ⚡",
"La velocidad es mi arma, pero también trabajo mucho el último pase.",
"En la última jornada asistí dos veces. ¡El delantero me lo puso fácil!",
"Mi objetivo es ser titular indiscutible esta temporada.",
"¡Gracias por el mensaje! ¿Cuál es tu posición favorita?"
]},
{ id: 'carmen', photo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=400&q=80', name: 'Carmen Vidal', initials: 'CV', pos: 'Mediapunta', cat: 'Sub-17', age: 16, nac: 'España', pie: 'Derecho', goles: 8, asist: 7, partidos: 16, nota: 8.7,
bio: 'Mediapunta creativa. Último pase y llegada al área. Gran lectura del juego ofensivo.',
responses: [
"¡Hola! Carmen aquí. Me encanta crear ocasiones de gol 🎯",
"Juego entre líneas y busco siempre el espacio libre.",
"La última asistencia fue un pase filtrado de 30 metros. ¡Qué gustazo!",
"Entreno mucho el control orientado y el disparo lejano.",
"¿Quieres que te cuente cómo entrenamos los pases finales?"
]},
{ id: 'pablo', photo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=400&q=80', name: 'Pablo Herrera', initials: 'PH', pos: 'Lateral', cat: 'Sub-18', age: 17, nac: 'España', pie: 'Derecho', goles: 2, asist: 5, partidos: 18, nota: 8.2,
bio: 'Lateral derecho ofensivo. Sube la banda con potencia y regresa a defender.',
responses: [
"¡Ey! Pablo, lateral derecho. Me gusta atacar y defender por igual 🏃",
"Un buen lateral tiene que tener pulmones de acero.",
"La última jornada subí mucho. Centré 8 veces al área.",
"Trabajo mucho la intensidad y el 1 vs 1 defensivo.",
"¡Gracias por el mensaje! ¿Sigues los partidos?"
]},
{ id: 'irene', photo: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=400&q=80', name: 'Irene Castro', initials: 'IC', pos: 'Portera', cat: 'Sub-15', age: 14, nac: 'España', pie: 'Izquierdo', goles: 0, asist: 0, partidos: 14, nota: 8.3,
bio: 'Joven promesa bajo los palos. Gran agilidad y salida de balón con el pie.',
responses: [
"¡Hola! Soy Irene, la portera de Sub-15 🧤",
"Me encanta jugar con los pies. El portero moderno tiene que saber salir jugando.",
"Cada parada me hace más fuerte. La confianza es clave.",
"Entreno reflejos y colocación todos los días.",
"¡Qué ilusión que me escribas! ¿Quieres ser portero/a?"
]},
{ id: 'nico', photo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=400&q=80', name: 'Nico Santos', initials: 'NS', pos: 'Delantero', cat: 'Sub-16', age: 15, nac: 'España', pie: 'Derecho', goles: 11, asist: 3, partidos: 15, nota: 8.6,
bio: 'Delantero centro con gran presencia física. Remate potente y juego de espaldas.',
responses: [
"¡Qué tal! Nico, delantero centro. Me gusta pelear cada balón 💪",
"En el área soy un animal. No dejo escapar ninguna ocasión.",
"La última jornada marqué doblete. ¡Qué sensación!",
"Trabajo mucho la potencia y el juego aéreo.",
"¡Gracias! ¿Tú también eres delantero?"
]},
{ id: 'maria', photo: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=400&q=80', name: 'María Ortega', initials: 'MO', pos: 'Centrocampista', cat: 'Sub-18', age: 17, nac: 'España', pie: 'Derecho', goles: 3, asist: 8, partidos: 19, nota: 8.5,
bio: 'Mediocentro organizador. Primer pase y recuperación. El equilibrio del equipo.',
responses: [
"¡Hola! María Ortega, mediocentro. Organizo el juego desde atrás 🧠",
"Me gusta dar el primer pase y recuperar balones.",
"Un buen mediocentro tiene que pensar rápido y ejecutar mejor.",
"Entreno mucho la toma de decisiones bajo presión.",
"¡Encantada de hablar contigo!"
]}
];
