export interface MemoryNote {
  id: string;
  number: string;
  title: string;
  frontHint: string;
  image: string;
  alt: string;
  message: string;
  signoff: string;
}

export interface GalaxyStar {
  id: string;
  name: string;
  shortLabel: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  size: number;
  tone: 'gold' | 'lavender' | 'lilac' | 'pearl';
  title: string;
  message: string;
  whisper: string;
}

export interface MelodyOption {
  id: 'waltz' | 'musicbox' | 'birthday';
  label: string;
  description: string;
}

export const IMAGES = {
  heroBirthday: '/src/assets/images/snoopy_hero_birthday_1798210924993.jpg',
  doghouseRose: '/src/assets/images/snoopy_doghouse_rose_1798210927029.jpg',
  birthdayCake: '/src/assets/images/snoopy_birthday_cake_1798210926887.jpg',
  starryNight: '/src/assets/images/snoopy_starry_night_1798210926861.jpg',
  cardEyes: '/src/assets/images/snoopy_card_eyes_1798211962689.jpg',
  cardLaugh: '/src/assets/images/snoopy_card_laugh_1798211962527.jpg',
  cardHeart: '/src/assets/images/snoopy_card_heart_1798211962650.jpg',
  cardPicnic: '/src/assets/images/snoopy_card_picnic_1798211962644.jpg',
  cardFuture: '/src/assets/images/snoopy_card_future_1798211962084.jpg',
} as const;

export const DEFAULT_LETTER = {
  greeting: 'Mi Ojitos Lindos,',
  body: [
    'Hoy el cielo parece haberse vestido de morado solo para celebrar el día en que llegaste a este mundo. No tienes idea de lo feliz y afortunado que me siento de poder felicitarte, de mirarte a los ojos y de llamarte la persona más especial de mi vida.',
    'Desde que apareciste en mi historia, los días cambiaron de color. Las tardes se volvieron más tranquilas, las risas empezaron a durar mucho más y hasta los momentos más pequeños —una conversación cualquiera, un abrazo largo o verte sonreír— se convirtieron en recuerdos que guardo como un tesoro.',
    'Como Snoopy acostado sobre su casita mirando la luna llena, contigo descubrí que la felicidad verdadera no hace ruido: se siente en la calma de tomarte de la mano, en la ternura con la que miras el mundo y en esa forma tan bonita que tienes de querer sin medida.',
    'En este nuevo año de tu vida te deseo que cada sueño que hoy guardas en el corazón florezca con fuerza. Que nunca te falten motivos para reír hasta que te duela la pancita, que siempre sientas lo muchísimo que vales y que, sin importar cuán largo o difícil sea el camino, recuerdes que aquí estoy yo para cuidarte, escucharte y amarte en cada capítulo.',
    'Gracias por existir, por elegirme y por dejarme celebrar tu cumpleaños a tu lado. Te amo más de lo que caben en todas las estrellas de esta galaxia.',
  ],
  closing: 'Con todo mi corazón, hoy y cada día de mi vida,',
  sender: 'Quien vive enamorado de tus ojitos lindos',
};

export const MEMORY_NOTES: MemoryNote[] = [
  {
    id: 'mirada',
    number: '01',
    title: 'Tu mirada tan bonita',
    frontHint: 'Toca para leer tu carta',
    image: IMAGES.cardEyes,
    alt: 'Perrito blanco estilo Snoopy con ojos brillantes sosteniendo un ramo de lavanda y violetas',
    message:
      'Tus ojitos lindos tienen una magia que todavía me deja sin palabras. Cuando me miras y sonríes al mismo tiempo, siento que todo a nuestro alrededor se detiene y el mundo se vuelve un lugar completamente en paz. En tu cumpleaños solo deseo que esos ojos brillen siempre de ilusión, de alegría y de todo el amor hermoso que mereces recibir.',
    signoff: 'Mi vista favorita en todo el universo',
  },
  {
    id: 'risa',
    number: '02',
    title: 'Tu risa contagiosa',
    frontHint: 'Toca para leer tu carta',
    image: IMAGES.cardLaugh,
    alt: 'Perrito blanco estilo Snoopy bailando feliz entre notas musicales moradas y confeti',
    message:
      'Tu risa es sin exagerar mi canción favorita de toda la vida. Tiene el poder de borrarme cualquier mal día en segundos y de hacerme bailar por dentro como Snoopy en su baile feliz. Me encanta verte reír con ganas, cuando te emocionas por algo bonito o cuando compartimos una broma que solo nosotros entendemos. Que nunca te falte un motivo para reír así de fuerte.',
    signoff: 'La melodía más linda de mis días',
  },
  {
    id: 'corazon',
    number: '03',
    title: 'La dulzura de tu corazón',
    frontHint: 'Toca para leer tu carta',
    image: IMAGES.cardHeart,
    alt: 'Perrito blanco estilo Snoopy abrazando felizmente un corazón esponjoso de color morado',
    message:
      'Si hay algo que me enamora aún más que tu belleza, es la inmensa bondad que llevas dentro. La manera tan tierna en que cuidas a quienes amas, tu paciencia, tus abrazos que curan cualquier cansancio y la sensibilidad con la que ves cada detalle me hacen admirarte cada día más. Eres mi persona favorita y el abrazo más cálido que existe.',
    signoff: 'Mi refugio más dulce',
  },
  {
    id: 'momentos',
    number: '04',
    title: 'Cada momento contigo',
    frontHint: 'Toca para leer tu carta',
    image: IMAGES.cardPicnic,
    alt: 'Perrito blanco estilo Snoopy y pajarito amarillo tomando chocolate caliente con corazones morados sobre una manta de picnic',
    message:
      'Me fascina que contigo hasta el plan más sencillo se vuelva inolvidable. Una tarde tranquila platicando horas sin mirar el reloj, compartir algo rico, mandarnos mensajes tontos o simplemente quedarnos callados disfrutando nuestra compañía… todo sabe más bonito cuando estás tú. Eres la mejor parte de mi rutina y mi recuerdo favorito de cada semana.',
    signoff: 'Mi lugar seguro siempre',
  },
  {
    id: 'futuro',
    number: '05',
    title: 'Todos los cumpleaños que nos faltan',
    frontHint: 'Toca para leer tu carta',
    image: IMAGES.cardFuture,
    alt: 'Perrito blanco estilo Snoopy con bufanda lavanda soltando una linterna morada y dorada al cielo estrellado',
    message:
      'Hoy celebro el día en que naciste, pero también celebro la suerte tan grande de imaginar el futuro contigo. Quiero estar en tus próximos cumpleaños, aplaudir tus logros, acompañarte en tus metas y recordarte en cada paso lo orgulloso que estoy de ti. Si tuviera que pedir un deseo al lanzar una linterna al cielo morado, pediría mil vidas más para volver a encontrarte y volver a amarte.',
    signoff: 'Mi promesa eterna para ti',
  },
];

export const GALAXY_STARS: GalaxyStar[] = [
  {
    id: 'st-ojitos',
    name: 'Estrella de tus Ojitos',
    shortLabel: 'Tus ojitos',
    x: 12,
    y: 44,
    size: 20,
    tone: 'gold',
    title: 'Donde empieza mi universo',
    message:
      'Desde la primera vez que me perdí en tus ojitos lindos, supe que ya no quería buscar ningún otro lugar en el mapa. En tu cumpleaños le doy gracias al cielo por haber creado una mirada tan cálida, tan sincera y tan llena de luz que ilumina hasta mis noches más oscuras.',
    whisper: 'Tu mirada es mi constelación favorita.',
  },
  {
    id: 'st-primera',
    name: 'Aurora de tu Sonrisa',
    shortLabel: 'Tu sonrisa',
    x: 20,
    y: 24,
    size: 16,
    tone: 'lavender',
    title: 'Tu sonrisa es mi amanecer',
    message:
      'No hay regalo más grande para mí que lograr sacarte una sonrisa verdadera. Cuando tus mejillas se iluminan y sonríes con esa dulzura única, siento que todo en mi vida tiene sentido y que soy la persona más afortunada del planeta por poder contemplarla de cerca.',
    whisper: 'Nunca dejes de sonreír así, mi amor.',
  },
  {
    id: 'st-risa',
    name: 'Cometa de tu Risa',
    shortLabel: 'Tu risa',
    x: 31,
    y: 62,
    size: 17,
    tone: 'lilac',
    title: 'El sonido que alegra mi alma',
    message:
      'Si pudiera guardar una sola cosa en una cajita de cristal para escucharla toda la eternidad, guardaría tu risa. Ojalá este nuevo año de vida te regale cientos de tardes de carcajadas, de noticias buenas y de momentos tan alegres que desborden tu corazón.',
    whisper: 'Tu alegría es también la mía.',
  },
  {
    id: 'st-abrazos',
    name: 'Nebulosa de tus Abrazos',
    shortLabel: 'Tus abrazos',
    x: 37,
    y: 34,
    size: 19,
    tone: 'gold',
    title: 'Mi hogar en el mundo',
    message:
      'Entre tus brazos desaparecen las prisas, los miedos y el ruido de afuera. Cuando me abrazas fuerte siento que encajamos como dos piezas hechas a la medida. Hoy en tu cumpleaños te mando un abrazo infinito que te envuelva y te recuerde cuánto te amo.',
    whisper: 'En tus brazos siempre estoy a salvo.',
  },
  {
    id: 'st-ternura',
    name: 'Perla de tu Ternura',
    shortLabel: 'Tu ternura',
    x: 47,
    y: 19,
    size: 15,
    tone: 'pearl',
    title: 'Tan dulce como inolvidable',
    message:
      'Me enamora tu forma delicada de ser, los pequeños gestos con los que demuestras cariño y lo bonito que se siente tu amor. Eres la prueba viviente de que la ternura puede transformar la vida entera de una persona para siempre.',
    whisper: 'Gracias por quererme tan bonito.',
  },
  {
    id: 'st-suenos',
    name: 'Órbita de tus Sueños',
    shortLabel: 'Tus sueños',
    x: 50,
    y: 50,
    size: 24,
    tone: 'gold',
    title: 'Feliz Cumpleaños, amor de mi vida',
    message:
      'En el centro de toda esta galaxia morada estás tú. Que hoy cumplas un año más lleno de salud, paz, orgullo por todo lo que has logrado y fuerza para alcanzar cada sueño que llevas guardado. Confía siempre en lo brillante que eres; yo estaré aquí aplaudiéndote y sosteniendo tu mano en cada logro.',
    whisper: 'Eres el centro más bonito de mi cielo.',
  },
  {
    id: 'st-calma',
    name: 'Luna de tu Calma',
    shortLabel: 'Tu calma',
    x: 56,
    y: 78,
    size: 16,
    tone: 'lavender',
    title: 'Mi paz en medio de todo',
    message:
      'Hay personas que llegan como tormenta, pero tú llegaste como la noche tranquila de verano bajo una luna lavanda. Escuchar tu voz me tranquiliza el pecho y me recuerda lo hermoso que es amar sin miedo, con respeto, paciencia y complicidad.',
    whisper: 'Contigo aprendí lo que es amar en paz.',
  },
  {
    id: 'st-valentia',
    name: 'Lucero de tu Fuerza',
    shortLabel: 'Tu fuerza',
    x: 65,
    y: 28,
    size: 17,
    tone: 'lilac',
    title: 'Lo mucho que te admiro',
    message:
      'Admiro profundamente tu valentía, tu corazón noble y la manera en que sigues adelante incluso en los días pesados. Nunca subestimes lo increíble que eres: inspiras amor, calma y admiración en cada paso que das.',
    whisper: 'Estoy profundamente orgulloso de ti.',
  },
  {
    id: 'st-detalles',
    name: 'Constelación de Nosotros',
    shortLabel: 'Nosotros',
    x: 72,
    y: 58,
    size: 19,
    tone: 'gold',
    title: 'Lo que hemos construido juntos',
    message:
      'Cada foto, cada mensaje de buenos días, cada conversación hasta tarde y cada te amo sincero forma una constelación solo nuestra. No cambiaría ni un segundo de nuestro camino porque cada momento me trajo a este presente tan bonito contigo.',
    whisper: 'Contigo todo vale el doble la pena.',
  },
  {
    id: 'st-magia',
    name: 'Polvo de tu Magia',
    shortLabel: 'Tu magia',
    x: 80,
    y: 22,
    size: 15,
    tone: 'pearl',
    title: 'Todo es morado y brillante contigo',
    message:
      'Si me preguntaran cómo se siente quererte, diría que se siente como caminar bajo una lluvia de confeti lavanda mientras suena una canción romántica de cajita de música. Tienes una esencia tan especial que hace inolvidable todo lo que tocas.',
    whisper: 'Eres pura magia hecha persona.',
  },
  {
    id: 'st-promesa',
    name: 'Estrella de mi Promesa',
    shortLabel: 'Mi promesa',
    x: 85,
    y: 44,
    size: 18,
    tone: 'lavender',
    title: 'Siempre a tu lado',
    message:
      'Te prometo cuidarte, escucharte con paciencia, celebrar tus días felices con todo mi entusiasmo y abrazarte más fuerte todavía en los días difíciles. Mi intención contigo es sincera, bonita y para muchos, muchos cumpleaños más.',
    whisper: 'Te elijo hoy, mañana y siempre.',
  },
  {
    id: 'st-infinito',
    name: 'Vía de Te Amo',
    shortLabel: 'Te amo',
    x: 90,
    y: 74,
    size: 20,
    tone: 'gold',
    title: 'Más allá de todas las estrellas',
    message:
      'Si sumara todas las estrellas de esta galaxia, las flores lavanda del mundo y cada latido que siento cuando pienso en ti, aun así me quedaría corto para explicarte cuánto te amo. Feliz cumpleaños, mi ojitos lindos: gracias por llenar mi vida de amor.',
    whisper: 'Te amo con toda mi alma.',
  },
];

export const MELODY_OPTIONS: MelodyOption[] = [
  {
    id: 'birthday',
    label: 'Cumpleaños suave',
    description: 'Melodía clásica de cumpleaños en cajita de música',
  },
  {
    id: 'waltz',
    label: 'Vals morado',
    description: 'Acordes lentos y románticos de piano suave',
  },
  {
    id: 'musicbox',
    label: 'Noche de estrellas',
    description: 'Arrullo tierno inspirado en Snoopy bajo la luna',
  },
];
