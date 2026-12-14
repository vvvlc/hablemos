// Věty a mini-dialogy. es = španělsky, cs = česky.
// d = dialog: q = otázka (kterou vám "položí" aplikace), a = vzorová odpověď.
window.SESSIONS = {
  morning: {
    title: "Ráno",
    icon: "☀️",
    sub: "Probuzení, snídaně, cesta do práce",
    phrases: [
      { es: "¡Buenos días! ¿Has dormido bien?", cs: "Dobré ráno! Spal jsi dobře?" },
      { es: "Dormí muy bien, gracias. ¿Y tú?", cs: "Spal jsem velmi dobře, díky. A ty?" },
      { es: "Me he despertado a las siete.", cs: "Vzbudil jsem se v sedm." },
      { es: "Todavía tengo mucho sueño.", cs: "Pořád jsem hodně ospalý." },
      { es: "Voy a darme una ducha.", cs: "Jdu se osprchovat." },
      { es: "¿Qué quieres desayunar?", cs: "Co chceš k snídani?" },
      { es: "Quiero un café con leche y una tostada.", cs: "Chci kafe s mlékem a toast." },
      { es: "¿Me pasas el azúcar, por favor?", cs: "Podáš mi cukr, prosím?" },
      { es: "Hoy hace mucho frío, ponte un abrigo.", cs: "Dnes je velká zima, vezmi si kabát." },
      { es: "¿Qué tiempo hace hoy?", cs: "Jaké je dnes počasí?" },
      { es: "Se me hace tarde, tengo que irme.", cs: "Zpožďuji se, musím jít." },
      { es: "¿Has visto mis llaves?", cs: "Neviděl jsi moje klíče?" },
      { es: "Voy al trabajo en tren.", cs: "Do práce jedu vlakem." },
      { es: "Hoy tengo una reunión a las diez.", cs: "Dnes mám v deset schůzku." },
      { es: "¿Qué planes tienes para hoy?", cs: "Jaké máš plány na dnešek?" },
      { es: "Hoy quiero terminar el informe.", cs: "Dnes chci dokončit zprávu." },
      { es: "Voy a comprar pan en la panadería.", cs: "Jdu koupit chleba do pekárny." },
      { es: "Que tengas un buen día.", cs: "Měj se krásný den." },
      { es: "Nos vemos esta tarde.", cs: "Uvidíme se odpoledne." },
      { es: "Perdona, ¿a qué hora sale el autobús?", cs: "Promiňte, v kolik jede autobus?" }
    ],
    dialogs: [
      { q: "¡Buenos días! ¿Cómo has dormido?", a: "Buenos días. He dormido bien, pero todavía tengo sueño.", cs: "Dobré ráno! Jak ses vyspal? – Dobře, ale pořád jsem ospalý." },
      { q: "¿Qué quieres desayunar?", a: "Quiero un café y una tostada con mermelada.", cs: "Co chceš k snídani? – Kafe a toast s marmeládou." },
      { q: "¿Qué tiempo hace hoy?", a: "Hace frío y está nublado. Mejor llevar un paraguas.", cs: "Jaké je počasí? – Je zima a zataženo. Radši vezmi deštník." },
      { q: "¿Qué planes tienes para hoy?", a: "Tengo una reunión por la mañana y luego trabajo en casa.", cs: "Jaké máš plány? – Ráno schůzku, pak pracuju doma." },
      { q: "¿A qué hora sales de casa?", a: "Salgo a las ocho y media. Voy andando a la estación.", cs: "V kolik odcházíš? – V půl deváté. Jdu pěšky na nádraží." }
    ]
  },
  evening: {
    title: "Večer",
    icon: "🌙",
    sub: "Návrat domů, večeře, odpočinek",
    phrases: [
      { es: "¡Buenas noches! ¿Qué tal el día?", cs: "Dobrý večer! Jaký byl den?" },
      { es: "Ha sido un día largo, pero bien.", cs: "Byl to dlouhý den, ale dobrý." },
      { es: "Estoy muy cansado, necesito descansar.", cs: "Jsem hodně unavený, potřebuji odpočinout." },
      { es: "Acabo de llegar a casa.", cs: "Právě jsem přišel domů." },
      { es: "¿Qué hay para cenar?", cs: "Co je k večeři?" },
      { es: "Voy a preparar algo ligero.", cs: "Připravím něco lehkého." },
      { es: "¿Quieres que cocine yo hoy?", cs: "Chceš, abych dnes vařil já?" },
      { es: "La cena está lista.", cs: "Večeře je hotová." },
      { es: "Estaba todo delicioso, gracias.", cs: "Všechno bylo výborné, díky." },
      { es: "¿Qué te apetece hacer esta noche?", cs: "Co máš chuť dělat dnes večer?" },
      { es: "Podemos ver una película.", cs: "Můžeme se podívat na film." },
      { es: "Hoy he practicado español durante media hora.", cs: "Dnes jsem cvičil španělštinu půl hodiny." },
      { es: "Mañana tengo que madrugar.", cs: "Zítra musím brzy vstávat." },
      { es: "¿A qué hora pongo el despertador?", cs: "Na kolik si nařídím budík?" },
      { es: "Voy a lavarme los dientes.", cs: "Jdu si vyčistit zuby." },
      { es: "Me voy a la cama, estoy agotado.", cs: "Jdu spát, jsem vyčerpaný." },
      { es: "Apaga la luz, por favor.", cs: "Zhasni, prosím." },
      { es: "Que descanses.", cs: "Odpočiň si / dobrou noc." },
      { es: "Hasta mañana. ¡Dulces sueños!", cs: "Do zítřka. Sladké sny!" },
      { es: "Hoy he aprendido algo nuevo.", cs: "Dnes jsem se naučil něco nového." }
    ],
    dialogs: [
      { q: "¡Hola! ¿Qué tal el día?", a: "Ha sido largo, pero ha ido bien. ¿Y el tuyo?", cs: "Jaký byl den? – Dlouhý, ale dobrý. A tvůj?" },
      { q: "¿Qué quieres cenar?", a: "Algo ligero, una ensalada y un poco de pescado.", cs: "Co chceš k večeři? – Něco lehkého, salát a trochu ryby." },
      { q: "¿Qué te apetece hacer esta noche?", a: "Me apetece ver una película y descansar.", cs: "Co máš chuť dělat? – Podívat se na film a odpočívat." },
      { q: "¿Qué has hecho hoy?", a: "He trabajado, he hecho la compra y he estudiado español.", cs: "Co jsi dnes dělal? – Pracoval jsem, nakoupil a učil se španělsky." },
      { q: "¿A qué hora te acuestas?", a: "Me acuesto sobre las once, porque mañana madrugo.", cs: "V kolik chodíš spát? – Kolem jedenácté, zítra vstávám brzy." }
    ]
  }
};

Object.assign(window.SESSIONS, {
  restaurant: {
    title: "Restaurace", icon: "🍽️", sub: "Objednání, platba, stížnost",
    phrases: [
      { es: "Una mesa para dos, por favor.", cs: "Stůl pro dva, prosím." },
      { es: "¿Nos puede traer la carta?", cs: "Můžete nám přinést jídelní lístek?" },
      { es: "¿Qué me recomienda?", cs: "Co mi doporučíte?" },
      { es: "Voy a tomar el menú del día.", cs: "Dám si denní menu." },
      { es: "Para beber, agua sin gas, por favor.", cs: "K pití neperlivou vodu, prosím." },
      { es: "Soy alérgico a los frutos secos.", cs: "Jsem alergický na ořechy." },
      { es: "¿Tiene opciones vegetarianas?", cs: "Máte vegetariánská jídla?" },
      { es: "La carne, poco hecha, por favor.", cs: "Maso málo propečené, prosím." },
      { es: "Perdone, esto no es lo que pedí.", cs: "Promiňte, tohle jsem si neobjednal." },
      { es: "Estaba todo muy rico.", cs: "Všechno bylo moc dobré." },
      { es: "¿Nos trae la cuenta, por favor?", cs: "Přinesete nám účet, prosím?" },
      { es: "¿Se puede pagar con tarjeta?", cs: "Dá se platit kartou?" }
    ],
    dialogs: [
      { q: "Buenas tardes, ¿qué van a tomar?", a: "Yo voy a tomar la sopa y de segundo, pescado.", cs: "Co si dáte? – Polévku a jako hlavní chod rybu." },
      { q: "¿Algo de beber?", a: "Una cerveza y un agua sin gas, por favor.", cs: "Něco k pití? – Pivo a neperlivou vodu." },
      { q: "¿Desean postre o café?", a: "Un café solo y la cuenta, por favor.", cs: "Dezert nebo kávu? – Černou kávu a účet." }
    ]
  },
  travel: {
    title: "Cestování", icon: "✈️", sub: "Letiště, hotel, orientace",
    phrases: [
      { es: "¿Dónde está la estación de tren?", cs: "Kde je nádraží?" },
      { es: "Un billete de ida y vuelta a Madrid, por favor.", cs: "Zpáteční jízdenku do Madridu, prosím." },
      { es: "¿De qué andén sale el tren?", cs: "Z kterého nástupiště jede vlak?" },
      { es: "Tengo una reserva a nombre de Novák.", cs: "Mám rezervaci na jméno Novák." },
      { es: "¿A qué hora es el desayuno?", cs: "V kolik je snídaně?" },
      { es: "¿Podría ayudarme? Me he perdido.", cs: "Mohl byste mi pomoct? Ztratil jsem se." },
      { es: "¿Está lejos de aquí?", cs: "Je to odsud daleko?" },
      { es: "Siga todo recto y gire a la izquierda.", cs: "Jděte rovně a zahněte vlevo." },
      { es: "¿Cuánto cuesta una habitación doble?", cs: "Kolik stojí dvoulůžkový pokoj?" },
      { es: "Mi maleta no ha llegado.", cs: "Můj kufr nepřišel." },
      { es: "¿Hablas inglés?", cs: "Mluvíš anglicky?" },
      { es: "Hablo un poco de español.", cs: "Mluvím trochu španělsky." }
    ],
    dialogs: [
      { q: "Buenas tardes, ¿en qué puedo ayudarle?", a: "Tengo una reserva para tres noches a nombre de Novák.", cs: "Mám rezervaci na tři noci na jméno Novák." },
      { q: "¿Adónde va usted?", a: "Voy al centro. ¿Cómo puedo llegar?", cs: "Jedu do centra. Jak se tam dostanu?" },
      { q: "¿Desea billete sencillo o de ida y vuelta?", a: "De ida y vuelta, por favor. ¿Cuánto cuesta?", cs: "Zpáteční, prosím. Kolik to stojí?" }
    ]
  },
  work: {
    title: "Práce", icon: "💼", sub: "Schůzky, e-maily, kolegové",
    phrases: [
      { es: "Encantado de conocerle.", cs: "Těší mě." },
      { es: "¿Podemos programar una reunión para mañana?", cs: "Můžeme domluvit schůzku na zítra?" },
      { es: "Le envío el informe por correo.", cs: "Posílám vám zprávu e-mailem." },
      { es: "Perdone, no he entendido. ¿Puede repetirlo?", cs: "Promiňte, nerozuměl jsem. Můžete to zopakovat?" },
      { es: "¿Puede hablar más despacio, por favor?", cs: "Můžete mluvit pomaleji, prosím?" },
      { es: "Estoy de acuerdo con usted.", cs: "Souhlasím s vámi." },
      { es: "Tengo una pregunta sobre el proyecto.", cs: "Mám otázku k projektu." },
      { es: "El plazo de entrega es el viernes.", cs: "Termín dodání je v pátek." },
      { es: "Voy a hacer un resumen.", cs: "Udělám shrnutí." },
      { es: "Le llamo más tarde.", cs: "Zavolám vám později." },
      { es: "Gracias por su tiempo.", cs: "Děkuji za váš čas." },
      { es: "Quedo a su disposición.", cs: "Jsem vám k dispozici." }
    ],
    dialogs: [
      { q: "¿Cuándo puede estar listo el informe?", a: "Estará listo el viernes por la mañana.", cs: "Kdy bude zpráva hotová? – V pátek ráno." },
      { q: "¿Tiene alguna pregunta?", a: "Sí, tengo una pregunta sobre el plazo de entrega.", cs: "Máte otázku? – Ano, k termínu dodání." },
      { q: "¿Podemos vernos el martes?", a: "El martes me va bien. ¿A las diez?", cs: "Sejdeme se v úterý? – Úterý mi vyhovuje. V deset?" }
    ]
  }
});
