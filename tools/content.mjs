// Each case documents a published product and a path visitors can try.
export const cases = [
  {
    slug: 'checklist-ccxp', name: 'Checklist CCXP', image: 'ccxp', alt: 'ccxpAlt', action: 'openList',
    'pt-BR': [
      'Um roteiro de bolso para a CCXP',
      'Como reuni o mapa, os brindes e os painéis da CCXP em um checklist independente que guarda o roteiro no celular.',
      'Por onde começar no pavilhão?',
      'Eu queria decidir o que visitar sem ficar alternando entre o mapa e uma lista de anotações. Um brinde só entra no meu roteiro se eu souber onde buscá-lo e em qual dia estarei no evento.',
      'Primeiro o dia, depois o mapa',
      'Organizei o checklist por dia de visita. Dá para marcar os brindes de interesse, consultar o mapa oficial e conferir os horários dos painéis antes de montar o roteiro. As escolhas ficam no próprio aparelho.',
      'O que fica salvo',
      'Se você planeja a visita no computador e leva o celular para a feira, precisa fazer suas marcações no celular. O roteiro não é sincronizado entre aparelhos.',
      'Experimente marcar uma atividade e reabrir o checklist no mesmo navegador. O roteiro continua ali. O projeto é gratuito e não oficial.'
    ],
    en: [
      'A pocket guide to CCXP',
      'How I brought the CCXP map, giveaways and panels together in an independent checklist that saves your itinerary on your phone.',
      'Where do you start on the show floor?',
      'I wanted to plan a visit without switching between a map and a notes app. To fit a giveaway into my day, I need to know where to pick it up and when I’ll be there.',
      'Pick a day, then check the map',
      'I organized the checklist around the day of the visit. You can mark giveaways, consult the official map and check panel times before planning your route. Your choices stay on your device.',
      'Where the plan lives',
      'If you plan on a computer but take your phone to the event, make your selections on your phone. Plans don’t sync between devices.',
      'Mark an activity and reopen the checklist in the same browser. Your plans are still there. This is a free, unofficial project.'
    ],
    es: [
      'Una guía de bolsillo para la CCXP',
      'Cómo reuní el mapa, los regalos y las charlas de la CCXP en una lista independiente que guarda el itinerario en tu móvil.',
      '¿Por dónde empezar en el recinto?',
      'Quería organizar mi visita sin ir y venir entre un mapa y una aplicación de notas. Para incluir un regalo en mi recorrido necesito saber dónde recogerlo y qué día voy a estar allí.',
      'Primero el día, después el mapa',
      'Organicé la lista por día de visita. Puedes marcar los regalos que te interesan, consultar el mapa oficial y revisar los horarios de las charlas antes de planear la ruta. Tus elecciones se guardan en tu dispositivo.',
      'Dónde se guarda el plan',
      'Si preparas la visita en el ordenador, pero llevas el móvil a la feria, marca tus opciones en el móvil. El itinerario no se sincroniza entre dispositivos.',
      'Marca una actividad y vuelve a abrir la lista en el mismo navegador. Tu itinerario sigue ahí. Es un proyecto gratuito y no oficial.'
    ]
  },
  {
    slug: 'zipy', name: 'Zipy', image: 'zipy', alt: 'zipyAlt', action: 'openZipy',
    'pt-BR': [
      'Conversão de arquivos no navegador',
      'Como organizei no Zipy a conversão de documentos e planilhas, da escolha do arquivo ao download do resultado.',
      'Um arquivo, destinos diferentes',
      'Uma planilha pode virar um CSV para importar em outro sistema. Já um documento de texto pode precisar de uma versão em PDF para compartilhar. Queria resolver as duas tarefas sem instalar outro programa.',
      'O arquivo é o ponto de partida',
      'No Zipy, você arrasta ou cola o arquivo, escolhe o formato de saída e baixa o resultado. A conversão local aproveita o próprio navegador. Também incluí a opção de juntar vários PDFs em um documento.',
      'Quando escolher CSV',
      'Para importar uma lista de produtos, o que importa são os valores de cada coluna. O CSV serve para essa troca, mas não conserva cores, fórmulas ou várias abas. Para continuar editando a planilha, guarde também o original.',
      'Para testar, converta uma planilha de exemplo em CSV. Abra o resultado em um editor de texto para conferir como as colunas ficaram separadas.'
    ],
    en: [
      'File conversion in the browser',
      'How I designed the Zipy workflow for documents and spreadsheets, from selecting a file to downloading the result.',
      'One file, different destinations',
      'A spreadsheet might need to become a CSV for another system. A text document might need a PDF copy to share. I wanted to handle both tasks without installing another program.',
      'Start with the file',
      'In Zipy, you can drag or paste a file, pick the output format and download the result. Local conversions run in the browser. I also added an option to merge several PDFs into one document.',
      'When to choose CSV',
      'A product import needs the values in each column. CSV works for that exchange, but it doesn’t preserve colors, formulas or multiple sheets. Keep the original if you plan to keep editing it.',
      'Try converting a sample spreadsheet to CSV. Open the result in a text editor to see how the columns are separated.'
    ],
    es: [
      'Conversión de archivos en el navegador',
      'Cómo organicé en Zipy la conversión de documentos y hojas de cálculo, desde la selección del archivo hasta la descarga.',
      'Un archivo, distintos destinos',
      'A veces necesito pasar una hoja de cálculo a CSV para importarla en otro sistema. Otras veces necesito compartir un documento en PDF. Quería resolver ambas tareas sin instalar otro programa.',
      'El archivo es el punto de partida',
      'En Zipy puedes arrastrar o pegar el archivo, elegir el formato de salida y descargar el resultado. Las conversiones locales se ejecutan en el navegador. También añadí la opción de unir varios PDF en un documento.',
      'Cuándo elegir CSV',
      'Al importar una lista de productos, lo importante son los valores de cada columna. El CSV sirve para ese intercambio, pero no conserva colores, fórmulas ni varias hojas. Guarda el original si vas a seguir editándolo.',
      'Prueba a convertir una hoja de cálculo de ejemplo a CSV. Abre el resultado en un editor de texto para ver cómo se separan las columnas.'
    ]
  },
  {
    slug: 'maramaria', name: 'MaraMária', image: 'maramaria', alt: 'maraAlt', action: 'visit',
    'pt-BR': [
      'Da escolha da massagem ao WhatsApp',
      'Como organizei o site de massoterapia da MaraMária para apresentar os tratamentos e facilitar o contato pelo WhatsApp.',
      'O que perguntar antes de agendar?',
      'Quem chega ao site pode estar em dúvida entre uma massagem relaxante e uma drenagem linfática. Por isso, comecei pelas informações que ajudam a escolher o atendimento.',
      'Uma conversa com contexto',
      'Separei os tratamentos por nome e descrição. Depois de ler as opções e consultar os valores, a pessoa pode abrir o WhatsApp e perguntar pelos horários disponíveis diretamente à profissional.',
      'Do celular para a conversa',
      'Pense em quem procura uma massagem com pedras quentes. Ao encontrar o nome e o valor do serviço na página, a pessoa já pode perguntar se há horário para esse tratamento no sábado.',
      'O site apresenta os serviços. A escolha do horário e a confirmação do atendimento acontecem na conversa.'
    ],
    en: [
      'From choosing a massage to WhatsApp',
      'How I organized the MaraMária massage therapy website to explain treatments and make it easy to ask about appointments on WhatsApp.',
      'What do you need to know before booking?',
      'Visitors may be deciding between a relaxation massage and lymphatic drainage. I started with the information that helps them choose a treatment.',
      'A more focused conversation',
      'I gave each treatment a name and description. After reviewing the options and prices, visitors can open WhatsApp to ask the therapist directly about available times.',
      'From browsing to a specific request',
      'Consider someone looking for a hot stone massage. Once they find the treatment and its price on the page, they can ask whether that particular session is available on Saturday.',
      'The website explains the services. The visitor and therapist agree on a time and confirm the appointment in the chat.'
    ],
    es: [
      'De elegir un masaje a consultar por WhatsApp',
      'Cómo organicé el sitio de masoterapia de MaraMária para explicar los tratamientos y facilitar las consultas por WhatsApp.',
      '¿Qué conviene saber antes de reservar?',
      'Quien visita el sitio puede estar dudando entre un masaje relajante y un drenaje linfático. Empecé por la información que ayuda a elegir el tratamiento.',
      'Una consulta más concreta',
      'Organicé los tratamientos por nombre y descripción. Después de comparar las opciones y los precios, la persona puede abrir WhatsApp y consultar los horarios directamente con la profesional.',
      'De la página a la consulta',
      'Imagina que buscas un masaje con piedras calientes. Cuando encuentras el tratamiento y su precio en la página, ya puedes preguntar si hay un turno disponible para ese masaje el sábado.',
      'El sitio presenta los servicios. La hora se acuerda y la cita se confirma en la conversación.'
    ]
  }
];

export const copy = {
  'pt-BR': {
    job: 'Analista de dados e desenvolvedor de produtos digitais',
    home: 'Analista de Dados e Desenvolvedor Web',
    description: 'Portfólio de Felipe Barbosa Franceliano, analista de dados e desenvolvedor web. Conheça meu trabalho com Python, SQL, Power BI e criação de sites para negócios.',
    service: 'Criação de sites, páginas e portfólios',
    intro: 'Desenvolvo sites para pequenos negócios e profissionais autônomos. O primeiro passo é definir o que a pessoa precisa fazer depois de chegar à página.',
    offers: [
      ['Sites para negócios', 'Para quem oferece vários serviços. Organizo a apresentação, os detalhes de cada atendimento e o caminho para falar com você.'],
      ['Páginas de divulgação', 'Para apresentar uma oferta ou um evento. Reúno as informações essenciais e destaco uma ação, como pedir um orçamento.'],
      ['Portfólios profissionais', 'Para mostrar seu trabalho. Selecionamos os projetos, explicamos sua participação e deixamos currículo e contato fáceis de encontrar.']
    ],
    quote: 'Conversar pelo WhatsApp', brief: 'Conte o que você faz, quem quer alcançar e se já tem fotos ou textos. Com isso, podemos definir o escopo e discutir prazo e orçamento.',
    examples: 'Projetos publicados', back: 'Voltar ao portfólio', language: 'Idioma', cases: 'Estudos de caso', details: 'Ver serviços'
  },
  en: {
    job: 'Data analyst and digital product developer',
    service: 'Websites, landing pages and portfolios',
    intro: 'I build websites for small businesses and independent professionals. I start by asking what visitors should be able to do when they land on the page.',
    offers: [
      ['Business websites', 'For businesses with several services. I organize the overview, the details of each service and how visitors can reach you.'],
      ['Landing pages', 'For a specific offer or event. I bring the essentials together and highlight one action, such as requesting a quote.'],
      ['Professional portfolios', 'To showcase your work. We choose projects, explain your contribution and make your résumé and contact details easy to find.']
    ],
    quote: 'Chat on WhatsApp', brief: 'Tell me what you do, who you want to reach and whether you have photos or copy ready. We can then discuss scope, timing and cost.',
    examples: 'Published projects', back: 'Back to portfolio', language: 'Language', cases: 'Case studies', details: 'View services'
  },
  es: {
    job: 'Analista de datos y desarrollador de productos digitales',
    service: 'Creación de sitios, páginas y portafolios',
    intro: 'Desarrollo sitios web para pequeños negocios y profesionales independientes. Empiezo por definir qué necesita hacer la persona al llegar a la página.',
    offers: [
      ['Sitios para negocios', 'Para quienes ofrecen varios servicios. Organizo la presentación, los detalles de cada servicio y la forma de contactarte.'],
      ['Páginas de promoción', 'Para presentar una oferta o un evento. Reúno lo esencial y destaco una acción, como pedir un presupuesto.'],
      ['Portafolios profesionales', 'Para mostrar tu trabajo. Elegimos los proyectos, explicamos tu participación y facilitamos el acceso a tu currículum y tus datos de contacto.']
    ],
    quote: 'Hablar por WhatsApp', brief: 'Cuéntame qué haces, a quién quieres llegar y si ya tienes fotos o textos. Así podremos definir el alcance y hablar de plazos y presupuesto.',
    examples: 'Proyectos publicados', back: 'Volver al portafolio', language: 'Idioma', cases: 'Casos de estudio', details: 'Ver servicios'
  }
};
