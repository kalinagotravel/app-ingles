/**
 * Contenido de la Fase 1 (5 lecciones, B1).
 * Fuente: claude/fase1-contenido-lecciones.md (v0.3, 22 dic 2026).
 * Estado: NO revisado por hablante nativo. Hasta la Fase 3, toda lección
 * se muestra con la etiqueta "no revisado por nativo".
 * No incluir precios, tarifas, netos ni datos personales en este archivo.
 */

export type Category =
  | 'atencion-viajero'
  | 'turismo-hoteleria'
  | 'ventas-servicio'
  | 'negocios'
  | 'conversacion-general';

export interface Phrase {
  en: string;
  es: string;
}

export interface Lesson {
  id: string;
  category: Category;
  categoryLabel: string;
  level: 'B1';
  title: string;
  phrases: Phrase[];
  /** Siempre false en la Fase 1. Solo un revisor nativo lo cambia (Fase 3). */
  reviewedByNative: false;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  'atencion-viajero': 'Atención al viajero',
  'turismo-hoteleria': 'Turismo y hotelería',
  'ventas-servicio': 'Ventas y servicio',
  negocios: 'Negocios',
  'conversacion-general': 'Conversación general',
};

export const LESSONS: Lesson[] = [
  {
    id: 'l1-aeropuerto',
    category: 'atencion-viajero',
    categoryLabel: CATEGORY_LABELS['atencion-viajero'],
    level: 'B1',
    title: 'Recibir al viajero en el aeropuerto',
    reviewedByNative: false,
    phrases: [
      { en: "Good morning, sir (ma'am). My name is Karlos, and I'm the person in charge of taking you from the airport to your hotel.", es: 'Buenos días, señor(a). Mi nombre es Karlos y soy la persona encargada de llevarlo desde el aeropuerto hasta su hotel.' },
      { en: 'Please let me know when you have cleared immigration, so I can wait for you at the meeting point.', es: 'Por favor, avíseme cuando haya pasado migración para esperarle en el punto de encuentro.' },
      { en: 'When you leave the airport, please turn left.', es: 'Cuando salga del aeropuerto, diríjase hacia su izquierda.' },
      { en: 'I will be waiting for you in my vehicle. The license plate is [plate].', es: 'Yo estaré esperándole en mi vehículo. La placa es [placa].' },
      { en: 'Welcome to Cartagena! How was your flight?', es: '¡Bienvenido a Cartagena! ¿Cómo estuvo su vuelo?' },
      { en: 'Let me help you with your luggage.', es: 'Permítame ayudarle con su equipaje.' },
      { en: 'The plan you purchased with our company includes the following activities: [lista de actividades].', es: 'El plan que usted adquirió con nuestra empresa incluye las siguientes actividades: [lista de actividades].' },
      { en: "It's about [X] minutes to your hotel. Please make yourself comfortable.", es: 'Son unos [X] minutos hasta su hotel. Póngase cómodo, por favor.' },
    ],
  },
  {
    id: 'l2-tour',
    category: 'turismo-hoteleria',
    categoryLabel: CATEGORY_LABELS['turismo-hoteleria'],
    level: 'B1',
    title: 'Explicar un tour al viajero',
    reviewedByNative: false,
    phrases: [
      { en: 'Let me explain your tour. The Playa Tranquila Barú and Four Islands tour starts at 7:30 a.m. and returns to Cartagena at about 3:00 p.m.', es: 'Permítame explicarle su tour. El tour Playa Tranquila Barú más 4 Islas sale a partir de las 7:30 a. m. y regresa a Cartagena hacia las 3:00 p. m.' },
      { en: 'We will pick you up at your hotel from 7:30 a.m. and travel by land to Playa Tranquila Barú.', es: 'Lo recogeremos en su hotel a partir de las 7:30 a. m. y viajaremos por tierra hasta Playa Tranquila Barú.' },
      { en: 'At Playa Tranquila, you will take a boat and visit four stops in one day.', es: 'En Playa Tranquila tomará una lancha y visitará cuatro paradas en un solo día.' },
      { en: 'You will feed the raccoons, snorkel at Isla Fiesta, visit the sunken airplane, and spend time at Cholón.', es: 'Dará de comer a los mapaches, hará snorkel en Isla Fiesta, visitará la avioneta hundida y pasará un rato en Cholón.' },
      { en: 'Your guide, the snorkel equipment, and the food for the raccoons are included.', es: 'Su guía, el equipo de snorkel y la comida para los mapaches están incluidos.' },
      { en: 'Lunch at Playa Tranquila is included. You can choose fried mojarra, grilled pork chop, grilled chicken breast, or a vegetarian dish.', es: 'El almuerzo en Playa Tranquila está incluido. Puede elegir mojarra frita, chuleta de cerdo a la plancha, pechuga de pollo a la plancha o un plato vegetariano.' },
      { en: 'Beach chairs or beds are available, subject to availability, and you can use the restrooms.', es: 'Puede usar sillas o camas de playa, según disponibilidad, y los baños.' },
      { en: 'Please bring a swimsuit, sunscreen, a towel, sunglasses, and a hat.', es: 'Por favor, traiga traje de baño, bloqueador solar, toalla, gafas de sol y gorra o sombrero.' },
    ],
  },
  {
    id: 'l3-cotizar',
    category: 'ventas-servicio',
    categoryLabel: CATEGORY_LABELS['ventas-servicio'],
    level: 'B1',
    title: 'Cotizar y confirmar una reserva por llamada o WhatsApp',
    reviewedByNative: false,
    phrases: [
      { en: 'Thank you for contacting Kalinago Travel. How can I help you?', es: 'Gracias por contactar a Kalinago Travel. ¿En qué puedo ayudarle?' },
      { en: 'For which date would you like to book, and how many people are traveling?', es: '¿Para qué fecha desea reservar y cuántas personas viajan?' },
      { en: 'Would you prefer a private tour or a shared tour?', es: '¿Prefiere un tour privado o compartido?' },
      { en: 'The private city tour lasts three hours and includes a guide and a private vehicle.', es: 'El city tour privado dura tres horas e incluye guía y vehículo privado.' },
      { en: 'The price is [price] per person.', es: 'El precio es [price] por persona.' },
      { en: 'Please note that the entrance to San Felipe Castle is not included.', es: 'Tenga en cuenta que la entrada al Castillo de San Felipe no está incluida.' },
      { en: 'To confirm your booking, I need your full name, your hotel, and a contact number.', es: 'Para confirmar su reserva necesito su nombre completo, su hotel y un número de contacto.' },
      { en: 'I will send you the confirmation by WhatsApp and by email. Is that okay?', es: 'Le enviaré la confirmación por WhatsApp y por correo electrónico. ¿Le parece bien?' },
    ],
  },
  {
    id: 'l4-agencia',
    category: 'negocios',
    categoryLabel: CATEGORY_LABELS.negocios,
    level: 'B1',
    title: 'Acordar condiciones con una agencia o proveedor',
    reviewedByNative: false,
    phrases: [
      { en: 'Hello, this is Karlos from Kalinago Travel. I\'m calling about your [tour] for our guests.', es: 'Hola, habla Karlos de Kalinago Travel. Llamo por su [tour] para nuestros clientes.' },
      { en: 'Could you confirm your availability for [date]?', es: '¿Podría confirmarme su disponibilidad para el [fecha]?' },
      { en: 'How many seats do you have for that day?', es: '¿Cuántos cupos tiene para ese día?' },
      { en: 'We would like to work with a net rate for [tour].', es: 'Nos gustaría trabajar con una tarifa neta para [tour].' },
      { en: 'What are your payment terms?', es: '¿Cuáles son sus condiciones de pago?' },
      { en: 'What are your cancellation terms?', es: '¿Cuáles son sus condiciones de cancelación?' },
      { en: 'Could you send us the rates, inclusions, and conditions in writing?', es: '¿Podría enviarnos por escrito las tarifas, las inclusiones y las condiciones?' },
      { en: 'We will confirm the final number of passengers by [day].', es: 'Confirmaremos el número final de pasajeros a más tardar el [día].' },
    ],
  },
  {
    id: 'l5-charla',
    category: 'conversacion-general',
    categoryLabel: CATEGORY_LABELS['conversacion-general'],
    level: 'B1',
    title: 'Charla casual con el viajero durante el trayecto',
    reviewedByNative: false,
    phrases: [
      { en: 'Is this your first time in Cartagena?', es: '¿Es su primera vez en Cartagena?' },
      { en: 'Where are you traveling from?', es: '¿De dónde viaja?' },
      { en: 'Are you traveling with family or friends?', es: '¿Viaja con familia o con amigos?' },
      { en: 'What kind of food do you like?', es: '¿Qué tipo de comida le gusta?' },
      { en: 'I can recommend a good local restaurant.', es: 'Puedo recomendarle un buen restaurante local.' },
      { en: 'It is usually hot and humid here, so please drink plenty of water.', es: 'Aquí suele hacer calor y humedad, así que tome bastante agua.' },
      { en: 'What would you like to see during your stay?', es: '¿Qué le gustaría conocer durante su estadía?' },
      { en: 'If you need anything, just let me know.', es: 'Si necesita algo, solo avíseme.' },
    ],
  },
];

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}
