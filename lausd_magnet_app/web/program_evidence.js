// Curated program facts, separate from the CDE campus directory.
// checkedAt is the date the linked official source was read, not an assurance
// of available seats, admission eligibility, or future course availability.
// Add records only after checking a school/LAUSD program source; see
// docs/PROGRAM_EVIDENCE.md for the evidence and conservative tagging rules.
const PROGRAM_EVIDENCE = [
  {
    schoolId: '19647330133736',
    schoolName: 'Science Academy STEM Magnet',
    programName: 'The Science Academy STEM Magnet',
    interests: ['science', 'tech', 'engineer'],
    description: 'A college-preparatory program that integrates science, technology, engineering, and mathematics across subjects. The 2026–27 profile lists computer science, programming and game design, science courses, and robotics teams.',
    descriptionEs: 'Un programa de preparación universitaria que integra las ciencias, la tecnología, la ingeniería y las matemáticas en distintas materias. El perfil de 2026–27 incluye informática, programación y diseño de videojuegos, cursos de ciencias y equipos de robótica.',
    sourceUrl: 'https://scienceacademy.lausd.org/apps/pages/TSASchoolProfile',
    checkedAt: '2026-10-21',
    eligibilityNote: 'Applicants must meet academic prerequisites through a mandatory assessment before entering the admissions lottery.',
    eligibilityNoteEs: 'Para participar en el sorteo de admisión, los solicitantes deben cumplir los requisitos académicos mediante una evaluación obligatoria.'
  },
  {
    schoolId: '19647330128710',
    schoolName: 'Dr. Sammy Lee Medical and Health Science Magnet Elementary',
    programName: 'Dr. Sammy Lee Medical and Health Science Magnet',
    interests: ['science', 'medical'],
    description: 'Students investigate human body systems, anatomy, and physiology through hands-on projects and scientific inquiry. The school describes classroom learning activities with visiting doctors from Children’s Hospital Los Angeles.',
    descriptionEs: 'Los estudiantes investigan los sistemas del cuerpo humano, la anatomía y la fisiología mediante proyectos prácticos e investigación científica. La escuela describe actividades en el aula con médicos visitantes de Children’s Hospital Los Angeles.',
    sourceUrl: 'https://leemedes.lausd.org/apps/pages/index.jsp?uREC_ID=3794958&type=d&pREC_ID=2525857',
    checkedAt: '2026-10-21'
  },
  {
    schoolId: '19647330130997',
    schoolName: 'Sylmar Biotech Health and Engineering Magnet',
    programName: 'Sylmar Biotech Health and Engineering Magnet',
    interests: ['science', 'medical', 'engineer'],
    description: 'Biotechnology, health, and engineering pathway classes accompany college-preparatory courses. The school describes project-based learning, medical and engineering labs, and tuition-free classes through Los Angeles Mission College.',
    descriptionEs: 'Las clases de las especialidades de biotecnología, salud e ingeniería complementan los cursos de preparación universitaria. La escuela describe aprendizaje basado en proyectos, laboratorios médicos y de ingeniería, y clases sin costo de matrícula a través de Los Angeles Mission College.',
    sourceUrl: 'https://sbhem.lausd.org/apps/pages/index.jsp?uREC_ID=4388281&type=d&pREC_ID=2597472',
    checkedAt: '2026-10-21'
  },
  {
    schoolId: '19647330137083',
    schoolName: 'University Pathways Medical Magnet Academy',
    programName: 'University Pathways Medical Magnet Academy (UMED)',
    interests: ['science', 'medical'],
    description: 'Medical science and patient care are woven into coursework. The school describes a patient-care lab with a 3-D anatomy table, virtual dissection, and manikins used for medical scenario simulations.',
    descriptionEs: 'Las ciencias médicas y la atención al paciente se integran en los cursos. La escuela describe un laboratorio de atención al paciente con una mesa de anatomía 3D, disección virtual y maniquíes para simular situaciones médicas.',
    sourceUrl: 'https://umedmag.lausd.org/',
    checkedAt: '2026-10-21'
  },
  {
    schoolId: '19647336058382',
    schoolName: 'Orville Wright Engineering and Design Magnet',
    programName: 'Wright Engineering and Design (STEAM) Magnet',
    interests: ['tech', 'engineer'],
    description: 'Wright’s CTE elective pathway explores engineering design, robotics, product construction, and computer programming. Families can ask the school about requesting this elective pathway.',
    descriptionEs: 'La especialidad optativa de educación técnica y profesional (CTE) de Wright explora el diseño de ingeniería, la robótica, la construcción de productos y la programación informática. Las familias pueden consultar a la escuela cómo solicitar esta especialidad optativa.',
    sourceUrl: 'https://wrightms.lausd.org/apps/pages/index.jsp?uREC_ID=4422382&type=d&pREC_ID=2657037',
    checkedAt: '2026-10-21',
    eligibilityNote: 'Wright Engineering/Design (STEAM) and Wright Gifted are separate application choices. The Gifted choice requires LAUSD gifted identification or verification by the current school.',
    eligibilityNoteEs: 'Wright Engineering/Design (STEAM) y Wright Gifted son opciones distintas en la solicitud. La opción Gifted requiere la identificación como estudiante dotado por LAUSD o la verificación de su escuela actual.',
    eligibilitySourceUrl: 'https://wrightms.lausd.org/apps/pages/index.jsp?uREC_ID=4184457&type=d&pREC_ID=2504113'
  },
  {
    schoolId: '19647331939040',
    schoolName: 'Venice Senior High',
    programName: 'Venice High School STEMM Magnet',
    interests: ['science', 'tech', 'medical', 'engineer'],
    description: 'After admission to STEMM, students choose Engineering or Biomedical Science. The engineering sequence includes programming and 3-D design; biomedical courses examine body systems, medical interventions, and health problems.',
    descriptionEs: 'Tras ingresar en STEMM, los estudiantes eligen Ingeniería o Ciencias Biomédicas. La secuencia de ingeniería incluye programación y diseño 3D; los cursos biomédicos estudian los sistemas del cuerpo humano, las intervenciones médicas y los problemas de salud.',
    sourceUrl: 'https://venicehs.lausd.org/apps/pages/STEMM',
    checkedAt: '2026-10-21'
  },
  {
    schoolId: '19647331995448',
    schoolName: 'Francisco Bravo Medical Magnet High',
    programName: 'Francisco Bravo Medical Magnet',
    interests: ['medical'],
    description: 'A medical magnet with programs offered in partnership with USC Health Sciences Campus, LA General Hospital, and Keck Hospital. The school encourages prospective families to tour and explore its program before applying.',
    descriptionEs: 'Un programa magnet médico con programas ofrecidos en colaboración con USC Health Sciences Campus, LA General Hospital y Keck Hospital. La escuela recomienda a las familias interesadas visitar la escuela y conocer su programa antes de solicitar ingreso.',
    sourceUrl: 'https://bravomedhs.lausd.org/apps/pages/index.jsp?uREC_ID=3800696&type=d&pREC_ID=2460573',
    checkedAt: '2026-10-21',
    eligibilityNote: 'The school states that it has no academic screening for enrollment; students must live within LAUSD boundaries and apply through Choices. Selection and seat availability still apply.',
    eligibilityNoteEs: 'La escuela indica que no exige una evaluación académica para ingresar; los estudiantes deben vivir dentro de los límites de LAUSD y presentar su solicitud mediante Choices. El ingreso sigue sujeto al proceso de selección y a la disponibilidad de plazas.'
  },
  {
    schoolId: '19647331936350',
    schoolName: 'North Hollywood Senior High',
    programName: 'North Hollywood Biological Sciences/Zoo Magnet',
    interests: ['science'],
    description: 'Animal studies and biological science include observation and research at zoo facilities, nearby parks, and museums. This program is located beside the Los Angeles Zoo, away from the main high-school campus; confirm the program location before planning travel.',
    descriptionEs: 'Los estudios de animales y las ciencias biológicas incluyen observación e investigación en las instalaciones del zoológico, parques cercanos y museos. Este programa está junto al Zoológico de Los Ángeles, separado del campus principal de la preparatoria; confirme su ubicación antes de planificar el traslado.',
    offCampus: true,
    locationNote: 'The Zoo Magnet meets away from the main North Hollywood High campus. Confirm the program address with the school before traveling.',
    locationNoteEs: 'El Zoo Magnet funciona fuera del campus principal de North Hollywood High. Confirme la dirección del programa con la escuela antes de trasladarse.',
    sourceUrl: 'https://northhollywoodhs.lausd.org/apps/pages/index.jsp?uREC_ID=4192124&type=d&pREC_ID=2505670',
    checkedAt: '2026-10-21'
  },
  {
    schoolId: '19647331939305',
    schoolName: 'George Washington Preparatory High',
    programName: 'Washington Preparatory STEAM Magnet',
    interests: ['science', 'tech', 'engineer', 'arts'],
    description: 'A magnet center on the Washington Preparatory campus with an introduction to science, technology, engineering, art, and mathematics. Magnet students share the larger school’s extracurricular activities and may pursue local community-college coursework.',
    descriptionEs: 'Un centro magnet en el campus de Washington Preparatory que ofrece una introducción a las ciencias, la tecnología, la ingeniería, el arte y las matemáticas. Los estudiantes del magnet participan en las actividades extracurriculares de la escuela y pueden cursar materias en un colegio comunitario local.',
    sourceUrl: 'https://washingtonprephs.lausd.org/apps/pages/index.jsp?uREC_ID=3755455&type=d&pREC_ID=2437110',
    checkedAt: '2026-10-21'
  },
  {
    schoolId: '19647336017933',
    schoolName: 'Lomita Math/Science/Technology Magnet',
    programName: 'Lomita STEAM Magnet',
    interests: ['tech'],
    description: 'The program describes hands-on project-based learning, digital citizenship, and a one-to-one student device program. Technology is the interest documented in the program information reviewed for this record.',
    descriptionEs: 'El programa describe aprendizaje práctico basado en proyectos, ciudadanía digital y un dispositivo para cada estudiante. La tecnología es el área de interés documentada en la información del programa revisada para esta ficha.',
    sourceUrl: 'https://lomitaes.lausd.org/apps/pages/index.jsp?uREC_ID=4239209&type=d&pREC_ID=2514817',
    checkedAt: '2026-10-21'
  },
  {
    schoolId: '19647330106997',
    schoolName: 'Orthopaedic Hospital',
    programName: 'Orthopaedic Hospital Medical Magnet',
    interests: ['science', 'medical'],
    description: 'Medical-themed interdisciplinary projects connect biotechnology and public health career study. The school describes community volunteering, science-related internship opportunities, and tuition-free Los Angeles Trade-Technical College courses.',
    descriptionEs: 'Los proyectos interdisciplinarios sobre temas médicos conectan el estudio de carreras en biotecnología y salud pública. La escuela describe voluntariado comunitario, oportunidades de prácticas relacionadas con las ciencias y cursos sin costo de matrícula en Los Angeles Trade-Technical College.',
    sourceUrl: 'https://sites.google.com/lausd.net/orthoprojects/about',
    checkedAt: '2026-10-21'
  },
  {
    schoolId: '19647336017503',
    schoolName: 'Haskell Elementary Science Technology Engineering Arts And Mathematics (STEAM) Magnet',
    programName: 'Haskell STEAM Magnet',
    interests: ['science', 'tech', 'engineer', 'arts'],
    description: 'A self-contained K–5 STEAM magnet. The school describes regular music, art, engineering, and computer science classes, with students applying science and math to real-world problems.',
    descriptionEs: 'Un magnet STEAM independiente de kínder a 5.º grado. La escuela describe clases regulares de música, arte, ingeniería e informática, en las que los estudiantes aplican las ciencias y las matemáticas a problemas reales.',
    sourceUrl: 'https://haskelles.lausd.org/apps/pages/index.jsp?uREC_ID=3797827&type=d&pREC_ID=2725860',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336016083',
    schoolName: 'Brentwood Science',
    programName: 'Brentwood Science Magnet',
    interests: ['science', 'tech'],
    description: 'Two full-time science teachers lead hands-on lab classes in earth, physical, life, and computer science, including robotics, for every K–5 student.',
    descriptionEs: 'Dos maestros de ciencias de tiempo completo dirigen clases prácticas de laboratorio en ciencias de la tierra, físicas, de la vida e informática, incluida la robótica, para todos los estudiantes de kínder a 5.º grado.',
    sourceUrl: 'https://brentwoodsm.lausd.org/apps/pages/index.jsp?uREC_ID=3773904&type=d&pREC_ID=2445073',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336016372',
    schoolName: 'Carthay Elementary Of Environmental Studies Magnet',
    programName: 'Carthay Environmental Studies Magnet',
    interests: ['science'],
    description: 'An environmental studies magnet that combines the sciences and humanities through project-based learning. The school describes a Garden Science program.',
    descriptionEs: 'Un magnet de estudios ambientales que combina las ciencias y las humanidades mediante el aprendizaje basado en proyectos. La escuela describe un programa de ciencias en el huerto (Garden Science).',
    sourceUrl: 'https://carthayes.lausd.org/apps/pages/index.jsp?uREC_ID=3801497&type=d&pREC_ID=2460919',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336016513',
    schoolName: 'Clifford Street Elementary Math & Technology Magnet',
    programName: 'Clifford Street Math & Technology Magnet',
    interests: ['tech', 'engineer'],
    description: 'Computer science and makerspace classes use design thinking. Students build prototypes, work in Minecraft Education, and make cardboard engineering projects with 3-D printed parts.',
    descriptionEs: 'Las clases de informática y del espacio maker usan el pensamiento de diseño. Los estudiantes construyen prototipos, trabajan en Minecraft Education y crean proyectos de ingeniería con cartón y piezas impresas en 3D.',
    sourceUrl: 'https://cliffordstes.lausd.org/apps/pages/index.jsp?uREC_ID=3815920&type=d',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647331932128',
    schoolName: 'Crenshaw Science, Technology, Engineering, Math and Medicine Magnet',
    programName: 'Crenshaw High School Magnet',
    interests: ['science', 'tech', 'medical', 'arts'],
    description: 'A full magnet school whose pathways include science and technology, sports medicine, visual and performing arts, and business. The district profile describes job shadows, internships, and job-skills preparation within each pathway.',
    descriptionEs: 'Una escuela magnet completa cuyas especialidades incluyen ciencias y tecnología, medicina deportiva, artes visuales y escénicas, y negocios. El perfil del distrito describe observación de empleos, prácticas y preparación laboral en cada especialidad.',
    sourceUrl: 'https://explore.lausd.org/school/1859601/Crenshaw-Magnets:-Science-Tech-Engineer-Math-&-Medicine',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336017230',
    schoolName: 'Garvanza Elementary School Technology and Leadership Magnet',
    programName: 'Garvanza Technology and Leadership Magnet',
    interests: ['tech'],
    description: 'An LAUSD Instructional Technology Initiative practitioner school that integrates technology into learning and has a hands-on Innovation Lab. It is also a Leader in Me school.',
    descriptionEs: 'Una escuela modelo (practitioner school) de la Iniciativa de Tecnología Educativa de LAUSD que integra la tecnología en el aprendizaje y tiene un Innovation Lab práctico. También es una escuela Leader in Me.',
    sourceUrl: 'https://garvanzaes.lausd.org/apps/pages/index.jsp?uREC_ID=3801738&type=d&pREC_ID=2461507',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336017271',
    schoolName: 'Glassell Park ES Science, Technology, Engineering, Arts and Math Magnet',
    programName: 'Glassell Park STEAM Magnet',
    interests: ['science', 'tech', 'engineer', 'arts'],
    description: 'The school’s mission describes real-world learning in science, technology, engineering, the arts, and math. Its vision emphasizes environmental literacy and sustainability.',
    descriptionEs: 'La misión de la escuela describe aprendizaje con experiencias reales en ciencias, tecnología, ingeniería, artes y matemáticas. Su visión destaca la educación ambiental y la sostenibilidad.',
    sourceUrl: 'https://glassellparkes.lausd.org/apps/pages/index.jsp?uREC_ID=4371328&type=d&pREC_ID=2573537',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647331933001',
    schoolName: 'King/Drew Medical Magnet High',
    programName: 'King/Drew Medicine and Science Careers Program',
    interests: ['science', 'medical'],
    description: 'The Medicine and Science Careers Program is the center of the school’s college-preparatory curriculum. The district profile describes experience-based learning in hospitals, clinics, research laboratories, and university facilities.',
    descriptionEs: 'El Medicine and Science Careers Program es el centro del plan de estudios de preparación universitaria de la escuela. El perfil del distrito describe aprendizaje práctico en hospitales, clínicas, laboratorios de investigación e instalaciones universitarias.',
    sourceUrl: 'https://explore.lausd.org/school/1872701/King-Drew-Senior-High-Medicine-and-Science-Magnet',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336017974',
    schoolName: 'Los Feliz Science/Tech/Engineer/Math/Medicine Magnet',
    programName: 'Los Feliz STEMM Magnet',
    interests: ['science'],
    description: 'The school describes two full-size science labs, one for younger grades and one for upper grades, where students do hands-on experiments.',
    descriptionEs: 'La escuela describe dos laboratorios de ciencias de tamaño completo, uno para los grados menores y otro para los mayores, donde los estudiantes hacen experimentos prácticos.',
    sourceUrl: 'https://losfelizes.lausd.org/apps/pages/index.jsp?uREC_ID=3798220&type=d&pREC_ID=2457760',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336057897',
    schoolName: 'Luther Burbank Middle School Science, Technology, Engineering, Arts and Math Magnet',
    programName: 'Luther Burbank Arts/Tech/Community Magnet',
    interests: ['arts'],
    description: 'The school now calls this program its Arts/Tech/Community Magnet. It describes themed advisory classes and electives including theater, rock band, visual arts, languages, and a makerspace.',
    descriptionEs: 'La escuela ahora llama a este programa Arts/Tech/Community Magnet. Describe clases de orientación (advisory) con temas y materias optativas como teatro, banda de rock, artes visuales, idiomas y un espacio maker.',
    sourceUrl: 'https://burbankms.lausd.org/apps/pages/index.jsp?uREC_ID=4480438&type=d&pREC_ID=2711578',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647330122333',
    schoolName: 'Math, Science, & Technology Magnet Academy at Roosevelt High',
    programName: 'Math, Science, and Technology Magnet Academy (MSTMA)',
    interests: ['science', 'tech', 'engineer'],
    description: 'An interdisciplinary science, technology, engineering, and math magnet with a social-justice focus and humanities courses. The school expects students to use technology across core subjects in a college-preparatory program.',
    descriptionEs: 'Un magnet interdisciplinario de ciencias, tecnología, ingeniería y matemáticas con un enfoque de justicia social y cursos de humanidades. La escuela espera que los estudiantes usen la tecnología en las materias básicas dentro de un programa de preparación universitaria.',
    sourceUrl: 'https://mstma-roosevelths.lausd.org/apps/pages/index.jsp?uREC_ID=4366453&type=d&pREC_ID=2566682',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647331931070',
    schoolName: "Mid-City's Prescott School of Enriched Sciences",
    programName: "Mid-City's Prescott School of Enriched Sciences",
    interests: ['science'],
    description: 'A grades 1–5 magnet built on problem-based learning in the three branches of science: life, earth, and physical. The district profile also describes systems thinking and real-world connections.',
    descriptionEs: 'Un magnet de 1.º a 5.º grado basado en el aprendizaje por problemas en las tres ramas de la ciencia: de la vida, de la tierra y física. El perfil del distrito también describe el pensamiento sistémico y conexiones con el mundo real.',
    sourceUrl: 'https://explore.lausd.org/school/1350001/Mid-city-PSES-Mag',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336019046',
    schoolName: 'San Pascual Elementary Science Technology Engineering Arts And Mathematics (STEAM) Magnet',
    programName: 'San Pascual STEAM Magnet',
    interests: ['science', 'tech', 'engineer', 'arts'],
    description: 'STEAM projects tie together science, technology, engineering, art and design, and math. The school describes a Design Lab for engineering and design and a Robotics Room for computer science with physical computing devices.',
    descriptionEs: 'Los proyectos STEAM unen las ciencias, la tecnología, la ingeniería, el arte y el diseño, y las matemáticas. La escuela describe un Design Lab para ingeniería y diseño y un Robotics Room para informática con dispositivos de computación física.',
    sourceUrl: 'https://sanpascuales.lausd.org/apps/pages/index.jsp?uREC_ID=3812700&type=d&pREC_ID=2512460',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647330124412',
    schoolName: 'Sotomayor Arts and Sciences Magnet',
    programName: 'Sotomayor Arts and Sciences Magnet',
    interests: ['science', 'arts'],
    description: 'A grades 6–12 arts and sciences magnet. The school lists electives including art, agriscience, technical theater, theatre, and music, plus Advanced Placement math and science courses.',
    descriptionEs: 'Un magnet de artes y ciencias de 6.º a 12.º grado. La escuela enumera materias optativas como arte, ciencias agrícolas (agriscience), teatro técnico, teatro y música, además de cursos Advanced Placement de matemáticas y ciencias.',
    sourceUrl: 'https://sotomayor.lausd.org/apps/pages/index.jsp?uREC_ID=4373692&type=d&pREC_ID=2576153',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336019343',
    schoolName: 'Stonehurst Avenue Elementary School Science, Technology, Engineering, Arts and Math Magnet',
    programName: 'Stonehurst STEAM Magnet',
    interests: ['science', 'tech', 'engineer', 'arts'],
    description: 'The school describes integrating science, technology, engineering, arts, and math into hands-on, real-world learning. It is also a Leader in Me school.',
    descriptionEs: 'La escuela describe la integración de las ciencias, la tecnología, la ingeniería, las artes y las matemáticas en un aprendizaje práctico y conectado con el mundo real. También es una escuela Leader in Me.',
    sourceUrl: 'https://stonehurstes.lausd.org/apps/spotlightmessages/18804',
    checkedAt: '2026-12-19',
    eligibilityNote: 'The school says its STEAM magnet serves first through fifth grade, although the campus also has kindergarten.',
    eligibilityNoteEs: 'La escuela indica que su magnet STEAM atiende de 1.º a 5.º grado, aunque el plantel también tiene kínder.',
    eligibilitySourceUrl: 'https://stonehurstes.lausd.org/apps/pages/index.jsp?uREC_ID=3813251&type=d&pREC_ID=2466564'
  },
  {
    schoolId: '19647336019798',
    schoolName: 'Vintage Math/Science/Technology Magnet',
    programName: 'Vintage Math/Science/Technology Magnet',
    interests: ['science', 'tech', 'engineer'],
    description: 'A dedicated K–5 magnet that integrates science, technology, engineering, and math throughout the school day. Students use inquiry and project-based learning to investigate questions and design solutions.',
    descriptionEs: 'Un magnet dedicado de kínder a 5.º grado que integra las ciencias, la tecnología, la ingeniería y las matemáticas a lo largo del día escolar. Los estudiantes usan la indagación y el aprendizaje basado en proyectos para investigar preguntas y diseñar soluciones.',
    sourceUrl: 'https://vintagees.lausd.org/apps/pages/index.jsp?uREC_ID=4359013&type=d&pREC_ID=2557400',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336058077',
    schoolName: 'Washington Irving Middle School Math, Music and Engineering Magnet',
    programName: 'Irving STEAM Magnet',
    interests: ['science', 'tech', 'engineer', 'arts'],
    description: 'The school’s mission describes a STEAM curriculum in which design thinking, technology integration, and project-based learning connect the arts and sciences.',
    descriptionEs: 'La misión de la escuela describe un plan de estudios STEAM en el que el pensamiento de diseño, la integración de la tecnología y el aprendizaje basado en proyectos conectan las artes y las ciencias.',
    sourceUrl: 'https://irvingmag.lausd.org/apps/pages/index.jsp?uREC_ID=3816895&type=d&pREC_ID=2468918',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647331939479',
    schoolName: 'WESM Health/Sports Medicine',
    programName: 'WESM Health & Sports Medicine Magnet',
    interests: ['science', 'medical'],
    description: 'A curriculum that connects athletics to biological principles, with health-career exploration events. This is one of three magnets on the Westchester campus; the other two are not covered by this record.',
    descriptionEs: 'Un plan de estudios que conecta el deporte con principios biológicos, con actividades para explorar carreras de salud. Es uno de los tres magnets del plantel de Westchester; los otros dos no están incluidos en esta ficha.',
    sourceUrl: 'https://westchesterhs.lausd.org/apps/pages/index.jsp?uREC_ID=4287062&type=d&pREC_ID=2525284',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336019905',
    schoolName: 'Western Avenue Technology Magnet',
    programName: 'Western Avenue T.E.C.H. Magnet',
    interests: ['tech'],
    description: 'The school lists a K–5 coding curriculum, a makerspace and STEM lab, digital literacy, and a one-to-one Chromebook or iPad program.',
    descriptionEs: 'La escuela menciona un plan de estudios de programación de kínder a 5.º grado, un espacio maker y laboratorio STEM, alfabetización digital y un Chromebook o iPad para cada estudiante.',
    sourceUrl: 'https://westerntechmagnet.lausd.org/',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336058374',
    schoolName: 'Wilmington Middle Science, Technology, Engineering, Arts, Mathematics (STEAM) Magnet',
    programName: 'Wilmington Middle School STEAM Magnet',
    interests: ['science', 'tech', 'arts'],
    description: 'The school lists STEAM electives recently or currently offered, including robotics, digital arts, science explorations, marine science, forensics, environmental studies, band, art, and photography. Elective offerings can change.',
    descriptionEs: 'La escuela enumera materias optativas STEAM ofrecidas recientemente o en la actualidad, como robótica, artes digitales, exploraciones científicas, ciencias marinas, ciencias forenses, estudios ambientales, banda, arte y fotografía. La oferta de materias optativas puede cambiar.',
    sourceUrl: 'https://wilmingtonms.lausd.org/apps/pages/index.jsp?uREC_ID=4179695&type=d',
    checkedAt: '2026-12-19'
  },
  {
    schoolId: '19647336019996',
    schoolName: 'Windsor Hills Math Science',
    programName: 'Windsor Hills Math/Science/Aerospace Magnet',
    interests: ['science', 'engineer'],
    description: 'A math, science, and aerospace magnet with hands-on lessons. The school describes a STEM maker space where students design, test, and improve their builds, and a Black Wings Museum on Black aviators with flight simulators and a wind tunnel.',
    descriptionEs: 'Un magnet de matemáticas, ciencias y aeroespacial con clases prácticas. La escuela describe un espacio maker STEM donde los estudiantes diseñan, prueban y mejoran sus construcciones, y un Black Wings Museum sobre aviadores afroamericanos con simuladores de vuelo y un túnel de viento.',
    sourceUrl: 'https://windsormagnet.lausd.org/apps/pages/index.jsp?uREC_ID=3813927&type=d&pREC_ID=2467849',
    checkedAt: '2026-12-19'
  }
];
