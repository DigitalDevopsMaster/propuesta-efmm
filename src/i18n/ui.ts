/* ============================================================
   TEXTOS DE INTERFAZ · ES / FR / EN
   Se usan con t("clave") desde useT(idioma).
   ============================================================ */
import { tr, type Idioma, type Texto } from "./idiomas";

export const UI = {
  /* SEO */
  "seo.titulo": {
    es: "Escuela Franco-Mexicana de Mérida · Educación francesa de preescolar a preparatoria",
    fr: "École franco-mexicaine de Mérida · Enseignement français de la maternelle au lycée",
    en: "Franco-Mexican School of Mérida · French education from preschool to high school",
  },
  "seo.descripcion": {
    es: "Escuela con programa oficial francés en Mérida, Yucatán. Clases en francés, español e inglés, de preescolar a preparatoria. Agenda una visita.",
    fr: "École suivant les programmes officiels français à Mérida, Yucatán. Enseignement en français, espagnol et anglais, de la maternelle au lycée. Prenez rendez-vous.",
    en: "School following the official French curriculum in Mérida, Yucatán. Taught in French, Spanish and English, from preschool to high school. Book a visit.",
  },

  /* Navegación y controles */
  "nav.principal": { es: "Principal", fr: "Principale", en: "Main" },
  "nav.modelo": { es: "Modelo", fr: "Notre école", en: "Our school" },
  "nav.oferta": { es: "Oferta académica", fr: "Scolarité", en: "Programmes" },
  "nav.admisiones": { es: "Admisiones", fr: "Inscriptions", en: "Admissions" },
  "nav.equipo": { es: "Equipo", fr: "Équipe", en: "Team" },
  "nav.noticias": { es: "Noticias", fr: "Actualités", en: "News" },
  "nav.contacto": { es: "Contacto", fr: "Contact", en: "Contact" },
  "nav.historia": { es: "Historia", fr: "Histoire", en: "Our story" },
  "nav.menu": { es: "Menú", fr: "Menu", en: "Menu" },
  "nav.inicio": { es: "Escuela Franco-Mexicana de Mérida, inicio", fr: "École franco-mexicaine de Mérida, accueil", en: "Franco-Mexican School of Mérida, home" },
  "nav.portal": { es: "Portal de familias", fr: "Espace familles", en: "Family portal" },
  "ui.saltar": { es: "Saltar al contenido", fr: "Aller au contenu", en: "Skip to content" },
  "ui.idioma": { es: "Idioma", fr: "Langue", en: "Language" },
  "ui.modo": { es: "Apariencia", fr: "Apparence", en: "Appearance" },
  "ui.modo.claro": { es: "Modo claro", fr: "Mode clair", en: "Light mode" },
  "ui.modo.oscuro": { es: "Modo oscuro", fr: "Mode sombre", en: "Dark mode" },
  "ui.modo.contraste": { es: "Alto contraste", fr: "Contraste élevé", en: "High contrast" },
  "ui.pendiente": { es: "Dato pendiente", fr: "Information à compléter", en: "Pending information" },
  "ui.nueva": { es: "(se abre en otra pestaña)", fr: "(s’ouvre dans un nouvel onglet)", en: "(opens in a new tab)" },

  /* Llamadas a la acción */
  "cta.visita": { es: "Agenda una visita", fr: "Prendre rendez-vous", en: "Book a visit" },
  "cta.oferta": { es: "Conoce la oferta", fr: "Découvrir la scolarité", en: "See our programmes" },
  "cta.whatsapp": { es: "Escríbenos por WhatsApp", fr: "Écrivez-nous sur WhatsApp", en: "Message us on WhatsApp" },
  "cta.llamar": { es: "Llamar", fr: "Appeler", en: "Call" },
  "cta.mapa": { es: "Cómo llegar", fr: "Itinéraire", en: "Directions" },
  "cta.leer": { es: "Leer nota", fr: "Lire l’article", en: "Read more" },
  "cta.todas": { es: "Todas las noticias", fr: "Toutes les actualités", en: "All news" },
  "cta.portal": { es: "Entrar al portal", fr: "Accéder à l’espace", en: "Open the portal" },
  "cta.enviar": { es: "Solicitar visita", fr: "Demander un rendez-vous", en: "Request a visit" },
  "cta.confirmar": { es: "Confirmar visita", fr: "Confirmer le rendez-vous", en: "Confirm visit" },
  "cta.prerregistro": { es: "Iniciar prerregistro", fr: "Commencer la préinscription", en: "Start pre-registration" },

  /* Héroe */
  "hero.eyebrow": { es: "Escuela francesa en Mérida", fr: "École française à Mérida", en: "French school in Mérida" },
  "hero.titulo": {
    es: "La educación francesa, en el corazón de Yucatán",
    fr: "L’école française, au cœur du Yucatán",
    en: "A French education in the heart of Yucatán",
  },
  "hero.texto": {
    es: "Programa oficial del Ministerio de Educación de Francia, de preescolar a preparatoria. Tres idiomas, grupos reducidos y una comunidad que celebra las dos culturas.",
    fr: "Les programmes officiels de l’Éducation nationale, de la maternelle au lycée. Trois langues, de petits effectifs et une communauté qui fête les deux cultures.",
    en: "The official French Ministry of Education curriculum, from preschool to high school. Three languages, small classes and a community that celebrates both cultures.",
  },
  "hero.datos.niveles": { es: "de 3 a 17 años", fr: "de 3 à 17 ans", en: "ages 3 to 17" },
  "hero.datos.idiomas": { es: "idiomas", fr: "langues", en: "languages" },
  "hero.datos.desde": { es: "año de fundación en Mérida", fr: "fondée à Mérida", en: "founded in Mérida" },

  /* Modelo */
  "modelo.eyebrow": { es: "Por qué la EFMM", fr: "Pourquoi l’EFMM", en: "Why EFMM" },
  "modelo.titulo": {
    es: "Lo mismo que en Francia, con todo lo que nos da México",
    fr: "Comme en France, avec tout ce que le Mexique nous apporte",
    en: "Just like in France, with everything Mexico brings",
  },
  "modelo.mision": {
    es: "Ofrecemos una educación francesa de alta calidad en México. Seguimos fielmente los programas del Ministerio de Educación de Francia, con una pedagogía personalizada que abarca lo intelectual, lo moral y lo físico.",
    fr: "Nous proposons un enseignement français de grande qualité au Mexique. Nous suivons fidèlement les programmes de l’Éducation nationale, avec une pédagogie personnalisée qui embrasse les dimensions intellectuelle, morale et physique.",
    en: "We offer a high-quality French education in Mexico. We closely follow the French Ministry of Education programmes, with personalised teaching that covers intellectual, moral and physical development.",
  },
  "modelo.valores": {
    es: "Excelencia y exigencia, respeto al prójimo y convivencia en armonía: «ser indiferente a las diferencias».",
    fr: "Excellence et exigence, respect d’autrui et vivre-ensemble : « être indifférent aux différences ».",
    en: "Excellence and high standards, respect for others and living together in harmony: “to be indifferent to differences”.",
  },

  /* Oferta */
  "oferta.eyebrow": { es: "Oferta académica", fr: "Scolarité", en: "Programmes" },
  "oferta.titulo": { es: "De preescolar a preparatoria", fr: "De la maternelle au lycée", en: "From preschool to high school" },
  "oferta.texto": {
    es: "Cada grado francés tiene su equivalente en el sistema mexicano. Así se ve el camino completo.",
    fr: "Chaque niveau français a son équivalent dans le système mexicain. Voici le parcours complet.",
    en: "Every French grade has a Mexican equivalent. Here is the full path.",
  },
  "oferta.equivale": { es: "Equivale a", fr: "Équivaut à", en: "Equivalent to" },
  "oferta.sistemaFr": { es: "Sistema francés", fr: "Système français", en: "French system" },
  "oferta.sistemaMx": { es: "Sistema mexicano", fr: "Système mexicain", en: "Mexican system" },
  "oferta.ciclo": { es: "Ciclo", fr: "Cycle", en: "Cycle" },
  "oferta.grado": { es: "Grado en Francia", fr: "Classe", en: "French grade" },
  "oferta.areas": { es: "Áreas de aprendizaje", fr: "Domaines d’apprentissage", en: "Learning areas" },
  "oferta.diploma": { es: "Diploma", fr: "Diplôme", en: "Diploma" },

  /* Admisiones */
  "adm.eyebrow": { es: "Admisiones 2027-2028", fr: "Inscriptions 2027-2028", en: "Admissions 2027-2028" },
  "adm.titulo": { es: "Cuatro pasos para unirse a la escuela", fr: "Quatre étapes pour nous rejoindre", en: "Four steps to join the school" },
  "adm.texto": {
    es: "Las familias inician el proceso con una visita. Los grupos son limitados y el ingreso depende de los lugares disponibles.",
    fr: "Les familles commencent par une visite. Les effectifs sont limités et l’admission dépend des places disponibles.",
    en: "Families start with a visit. Classes are small and admission depends on available places.",
  },
  "adm.fechas": { es: "Fechas de admisión", fr: "Calendrier des inscriptions", en: "Admission dates" },
  "costos.titulo": { es: "Costos del ciclo", fr: "Frais de scolarité", en: "Fees" },
  "costos.colegiatura": { es: "Colegiatura mensual", fr: "Scolarité mensuelle", en: "Monthly tuition" },
  "costos.inscripcion": { es: "Inscripción", fr: "Inscription", en: "Enrollment fee" },
  "costos.cupo": { es: "Alumnos por grupo", fr: "Élèves par classe", en: "Students per class" },

  /* Formulario de visita */
  "visita.titulo": { es: "Agenda tu visita", fr: "Prenez rendez-vous", en: "Book your visit" },
  "visita.texto1": {
    es: "Déjanos tus datos y te escribimos por WhatsApp para acordar el día.",
    fr: "Laissez-nous vos coordonnées, nous vous écrirons sur WhatsApp pour fixer la date.",
    en: "Leave your details and we’ll message you on WhatsApp to set a date.",
  },
  "visita.texto2": {
    es: "Elige el día y la hora. Recibes la confirmación y un recordatorio un día antes.",
    fr: "Choisissez le jour et l’heure. Vous recevez une confirmation et un rappel la veille.",
    en: "Choose a day and time. You get a confirmation and a reminder the day before.",
  },
  "visita.nombre": { es: "Nombre de la madre, padre o tutor", fr: "Nom du parent ou tuteur", en: "Parent or guardian name" },
  "visita.telefono": { es: "WhatsApp", fr: "WhatsApp", en: "WhatsApp" },
  "visita.correo": { es: "Correo electrónico", fr: "E-mail", en: "Email" },
  "visita.nivel": { es: "Nivel de interés", fr: "Niveau souhaité", en: "Level of interest" },
  "visita.dia": { es: "Día", fr: "Jour", en: "Day" },
  "visita.hora": { es: "Hora", fr: "Heure", en: "Time" },
  "visita.privacidad": {
    es: "Usamos tus datos solo para contactarte sobre la admisión. Aviso de privacidad.",
    fr: "Vos données servent uniquement à vous contacter au sujet de l’inscription. Politique de confidentialité.",
    en: "We only use your details to contact you about admission. Privacy notice.",
  },
  "pre.titulo": { es: "Prerregistro en línea", fr: "Préinscription en ligne", en: "Online pre-registration" },
  "pre.texto": {
    es: "Después de la visita, sube acta de nacimiento, CURP, boletas y comprobante de domicilio desde el celular. Los documentos se guardan cifrados y solo los ve la dirección.",
    fr: "Après la visite, déposez acte de naissance, CURP, bulletins et justificatif de domicile depuis votre téléphone. Les documents sont chiffrés et seule la direction y a accès.",
    en: "After your visit, upload birth certificate, CURP, report cards and proof of address from your phone. Documents are encrypted and only the school office can see them.",
  },

  /* Equipo */
  "equipo.eyebrow": { es: "Equipo", fr: "Équipe", en: "Team" },
  "equipo.titulo": { es: "Maestros nativos, formados en Francia", fr: "Des enseignants natifs, formés en France", en: "Native teachers, trained in France" },
  "equipo.director": { es: "Dirección", fr: "Direction", en: "Head of school" },
  "equipo.cita": {
    es: "«Si creo que el niño al que enseño es incapaz de aprender, esta creencia lo volverá estúpido; al contrario, mi confianza es como el sol que hará madurar las flores y los frutos del hombrecito».",
    fr: "« Si je crois que l’enfant que j’enseigne est incapable d’apprendre, cette croyance le rendra stupide ; au contraire, ma confiance est comme le soleil qui fera mûrir les fleurs et les fruits du petit homme. »",
    en: "“If I believe the child I teach is unable to learn, that belief will make him so; my confidence, instead, is like the sun that ripens the flowers and fruit of the little one.”",
  },
  "equipo.autor": { es: "Alain, filósofo francés", fr: "Alain, philosophe", en: "Alain, French philosopher" },

  /* Noticias */
  "noticias.eyebrow": { es: "Vida escolar", fr: "Vie scolaire", en: "School life" },
  "noticias.titulo": { es: "Lo que pasa en la escuela", fr: "Ce qui se passe à l’école", en: "What’s happening at school" },

  /* Portal (bloque en la portada) */
  "portal.eyebrow": { es: "Para familias inscritas", fr: "Pour les familles", en: "For enrolled families" },
  "portal.titulo": { es: "Todo de la escuela, en el celular", fr: "Toute l’école dans votre téléphone", en: "The whole school on your phone" },
  "portal.texto": {
    es: "Circulares, calendario, boletas, colegiaturas con pago en línea y las fotos de su hijo, que solo ve su familia.",
    fr: "Circulaires, agenda, bulletins, frais de scolarité payables en ligne et les photos de votre enfant, visibles par votre seule famille.",
    en: "Notices, calendar, report cards, online tuition payment and photos of your child that only your family can see.",
  },
  "portal.i1": { es: "Circulares y autorizaciones con firma digital", fr: "Circulaires et autorisations signées en ligne", en: "Notices and permission slips signed online" },
  "portal.i2": { es: "Pago de colegiaturas y recibos", fr: "Paiement de la scolarité et reçus", en: "Tuition payment and receipts" },
  "portal.i3": { es: "Recordatorios por WhatsApp", fr: "Rappels par WhatsApp", en: "WhatsApp reminders" },
  "portal.i4": { es: "Galería privada por familia", fr: "Galerie privée par famille", en: "Private photo gallery per family" },

  /* Calendario bicultural */
  "cal.eyebrow": { es: "Dos culturas, un calendario", fr: "Deux cultures, un calendrier", en: "Two cultures, one calendar" },
  "cal.titulo": { es: "Aquí se celebra dos veces", fr: "Ici, on fête deux fois", en: "Here we celebrate twice" },
  "cal.francia": { es: "Francia", fr: "France", en: "France" },
  "cal.mexico": { es: "México", fr: "Mexique", en: "Mexico" },

  /* Historia */
  "historia.eyebrow": { es: "Nuestra historia", fr: "Notre histoire", en: "Our story" },
  "historia.titulo": { es: "Una escuela que nació de las familias", fr: "Une école née des familles", en: "A school born from its families" },
  "historia.2019": {
    es: "Abrimos en 2019, con el respaldo de la Alianza Francesa. La pandemia nos obligó a cerrar temporalmente.",
    fr: "Ouverture en 2019, avec le soutien de l’Alliance française. La pandémie nous oblige à fermer temporairement.",
    en: "We opened in 2019 with the support of the Alliance Française. The pandemic forced us to close temporarily.",
  },
  "historia.2022": {
    es: "Reabrimos a petición de familias francesas que buscaban una escuela francesa para sus hijos, con preescolar y primaria.",
    fr: "Réouverture à la demande de familles françaises qui cherchaient une école française, avec maternelle et élémentaire.",
    en: "We reopened at the request of French families looking for a French school, starting with preschool and primary.",
  },
  "historia.2023": {
    es: "Por la demanda de la comunidad, sumamos secundaria y preparatoria, y nos mudamos a una sede más amplia en Kanasín.",
    fr: "Face à la demande, nous ouvrons le collège et le lycée et déménageons dans des locaux plus grands à Kanasín.",
    en: "Driven by demand, we added middle and high school and moved to a larger campus in Kanasín.",
  },
  "historia.fundadores": { es: "Primeros fundadores", fr: "Membres fondateurs", en: "Founding members" },
  "testimonio.eyebrow": { es: "Familias EFMM", fr: "Familles EFMM", en: "EFMM families" },

  /* FAQ */
  "faq.eyebrow": { es: "Preguntas frecuentes", fr: "Questions fréquentes", en: "FAQ" },
  "faq.titulo": { es: "Lo que más nos preguntan", fr: "Vos questions", en: "What families ask us" },

  /* Contacto */
  "contacto.eyebrow": { es: "Visítanos", fr: "Nous rendre visite", en: "Visit us" },
  "contacto.titulo": { es: "Te esperamos en Kanasín", fr: "Nous vous attendons à Kanasín", en: "We look forward to seeing you in Kanasín" },
  "contacto.direccion": { es: "Dirección", fr: "Adresse", en: "Address" },
  "contacto.horario": { es: "Atención, lunes a viernes", fr: "Accueil, du lundi au vendredi", en: "Office hours, Monday to Friday" },
  "contacto.telefonos": { es: "Teléfonos", fr: "Téléphones", en: "Phone" },
  "contacto.correo": { es: "Correo", fr: "E-mail", en: "Email" },
  "contacto.redes": { es: "Redes sociales", fr: "Réseaux sociaux", en: "Social media" },

  /* Pie */
  "pie.privacidad": { es: "Aviso de privacidad", fr: "Politique de confidentialité", en: "Privacy notice" },
  "pie.fotos": {
    es: "Las fotografías de alumnos se publican solo con autorización de su familia.",
    fr: "Les photos d’élèves ne sont publiées qu’avec l’accord de leur famille.",
    en: "Photos of students are only published with their family’s consent.",
  },

  /* Demostraciones (avisos emergentes) */
  "demo.visita1": {
    es: "En el sitio final se abre WhatsApp con tus datos y la escuela recibe la solicitud.",
    fr: "Sur le site final, WhatsApp s’ouvre avec vos données et l’école reçoit la demande.",
    en: "On the live site, WhatsApp opens with your details and the school receives the request.",
  },
  "demo.visita2": {
    es: "Visita apartada (demostración). En el sitio final llega la confirmación por correo y WhatsApp, y la cita aparece en el panel de la escuela.",
    fr: "Rendez-vous réservé (démonstration). Sur le site final, la confirmation arrive par e-mail et WhatsApp, et la visite apparaît dans le tableau de bord de l’école.",
    en: "Visit booked (demo). On the live site, confirmation arrives by email and WhatsApp, and the visit shows up on the school dashboard.",
  },
  "demo.pre": {
    es: "En el Plan 2 se abre el formulario de prerregistro con carga de documentos protegidos.",
    fr: "Avec le Plan 2, le formulaire de préinscription s’ouvre avec dépôt sécurisé des documents.",
    en: "With Plan 2, the pre-registration form opens with secure document upload.",
  },
  "demo.noticia": {
    es: "En el sitio final cada noticia tiene su propia página, indexable en Google.",
    fr: "Sur le site final, chaque actualité a sa propre page, indexée par Google.",
    en: "On the live site, each story has its own page, indexed by Google.",
  },
  "demo.elige": { es: "Elige un día y una hora.", fr: "Choisissez un jour et une heure.", en: "Choose a day and a time." },

  /* Portal (página) */
  "pp.titulo": { es: "Portal de familias", fr: "Espace familles", en: "Family portal" },
  "pp.ejemplo": {
    es: "Datos de ejemplo. Así vería el portal una familia con dos hijos inscritos.",
    fr: "Données d’exemple. Voici l’espace d’une famille avec deux enfants inscrits.",
    en: "Sample data. This is the portal for a family with two enrolled children.",
  },
  "pp.soloPlan3": {
    es: "El portal de familias es parte del Plan 3 · Comunidad. Cambia de plan en la banda superior para verlo completo.",
    fr: "L’espace familles fait partie du Plan 3 · Communauté. Changez de plan dans la barre du haut pour le voir.",
    en: "The family portal is part of Plan 3 · Community. Switch plans in the top bar to see it.",
  },
  "pp.hola": { es: "Bonjour", fr: "Bonjour", en: "Bonjour" },
  "pp.hijos": { es: "Sus hijos", fr: "Vos enfants", en: "Your children" },
  "pp.avisos": { es: "Avisos y circulares", fr: "Circulaires", en: "Notices" },
  "pp.nuevo": { es: "Nuevo", fr: "Nouveau", en: "New" },
  "pp.agenda": { es: "Próximas fechas", fr: "Prochaines dates", en: "Upcoming dates" },
  "pp.pagos": { es: "Colegiaturas", fr: "Scolarité", en: "Tuition" },
  "pp.diciembre": { es: "Diciembre", fr: "Décembre", en: "December" },
  "pp.vence": { es: "Vence el 10 de diciembre", fr: "Échéance le 10 décembre", en: "Due 10 December" },
  "pp.pagar": { es: "Pagar en línea", fr: "Payer en ligne", en: "Pay online" },
  "pp.recibos": { es: "Recibos y facturas", fr: "Reçus et factures", en: "Receipts and invoices" },
  "pp.galeria": { es: "Galería privada", fr: "Galerie privée", en: "Private gallery" },
  "pp.galeriaTexto": {
    es: "Las fotos de eventos se etiquetan por alumno. Cada familia ve solo las de sus hijos, y nada se publica sin su autorización.",
    fr: "Les photos d’événements sont classées par élève. Chaque famille ne voit que celles de ses enfants, et rien n’est publié sans son accord.",
    en: "Event photos are tagged per student. Each family only sees their own children’s photos, and nothing is published without consent.",
  },
  "pp.autorizacion": { es: "Autorización de uso de imagen: no otorgada", fr: "Droit à l’image : non accordé", en: "Photo consent: not given" },
  "pp.cambiar": { es: "Cambiar", fr: "Modifier", en: "Change" },
  "pp.reinscripcion": { es: "Reinscripción 2027-2028", fr: "Réinscription 2027-2028", en: "Re-enrollment 2027-2028" },
  "pp.reinscribir": { es: "Reinscribir", fr: "Réinscrire", en: "Re-enroll" },
  "pp.boleta": { es: "Boleta", fr: "Bulletin", en: "Report card" },
  "pp.firmar": { es: "Firmar", fr: "Signer", en: "Sign" },
  "pp.demo": {
    es: "Demostración: en el sitio final esta acción funciona con las cuentas de la escuela.",
    fr: "Démonstration : sur le site final, cette action fonctionne avec les comptes de l’école.",
    en: "Demo: on the live site this action works with the school’s accounts.",
  },
  "pp.volver": { es: "Volver al sitio", fr: "Retour au site", en: "Back to the site" },
} satisfies Record<string, Texto>;

export type ClaveUI = keyof typeof UI;

export const useT = (l: Idioma) => (k: ClaveUI) => tr(UI[k], l);
