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
