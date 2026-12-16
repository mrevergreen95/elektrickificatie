export interface ServiceSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceSEOContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  subheading: string;
  benefits: string[];
  sections: ServiceSection[];
  faqs: ServiceFAQ[];
}

export const serviceContent: Record<string, ServiceSEOContent> = {

  'groepenkast-meterkast-vervangen': {
    metaTitle: 'Meterkast vervangen Maasbommel | ElektRickificatie',
    metaDescription:
      'Uw oude groepenkast vervangen door een moderne, veilige installatie volgens NEN 1010. Van advies tot strakke oplevering. Vraag vandaag nog uw offerte aan.',
    keywords:
      'meterkast vervangen Maasbommel, groepenkast vervangen, nieuwe meterkast kosten, groepenkast moderniseren, NEN 1010 groepenkast, elektricien meterkast Gelderland',
    subheading:
      'Een verouderde groepenkast met losse zekeringen of smeltveiligheden is vaak het zwakke punt in uw installatie. Wij vervangen uw meterkast volledig volgens NEN 1010, met hoofdschakelaar, aardlekautomaten en overspanningsbeveiliging — klaar voor inductie, warmtepomp, laadpaal en zonnepanelen.',
    benefits: [
      'Volledige vervanging volgens de actuele NEN 1010-norm',
      'Altijd inclusief overspanningsbeveiliging type 1+2',
      'Overzichtelijk gelabelde groepen en nette kabelgoten',
      'Direct geschikt voor 3-fase verbruikers en laadinfrastructuur',
      'Eén aanspreekpunt van inventarisatie tot oplevering',
      'Werkrapport en installatiecertificaat bij oplevering',
    ],
    sections: [
      {
        id: 'signalen',
        heading: 'Wanneer uw groepenkast aan vervanging toe is',
        paragraphs: [
          'Herkenbaar aan smeltveiligheden in plaats van automaten, een kast zonder aardlekbeveiliging, of warme geleidingen bij het koken met meerdere apparaten tegelijk. Ook een kast die geen ruimte meer biedt voor extra groepen is een duidelijk signaal dat moderniseren slimmer is dan uitbreiden.',
          'In veel oudere woningen in Maas en Waal treft nog een 1-fase installatie aan uit de jaren zestig en zeventig. Die installaties zijn berekend op een fractie van het huidige verbruik en zijn praktisch onmogelijk uit te breiden naar 3-fase zonder volledige vervanging.',
        ],
        bullets: [
          'Smeltveiligheden of keramische zekeringen',
          'Geen of verouderde aardlekbeveiliging',
          'Kast zonder overspanningsbeveiliging',
          'Ruimtegebrek voor extra groepen of krachtstroom',
        ],
      },
      {
        id: 'werkwijze',
        heading: 'Onze vervangingsprocedure stap voor stap',
        paragraphs: [
          'We starten met een inventarisatie van uw huidige installatie en gewenste verbruikers. Vervolgens berekenen wij het juiste aantal groepen, de juiste aardlekverdeling en de benodigde aansluitcapaciteit bij de netbeheerder. Alleen als die berekening klopt, bestellen wij de kast.',
          'Op de werkdag zelf wordt de stroom planmatig afgekoppeld, wordt de oude installatie ontmanteld en wordt de nieuwe kast aangesloten met splijtbuis, nieuwe zekeringenkabels en correcte labelvoorziening. Wij testen elke groep met een installatiemeter en leveren uw kast op met een werkrapport.',
        ],
        bullets: [
          'Adviesgesprek en groepenberekening vooraf',
          'Aanvraag aansluitingswijziging bij de netbeheerder',
          'Vakkundige ontmanteling en nieuwe aansluiting',
          'Meetrapport en labelvoorziening bij oplevering',
        ],
      },
      {
        id: 'na-vervangen',
        heading: 'Wat u na de vervanging allemaal kunt',
        paragraphs: [
          'Met een moderne 3-fase groepenkast schakelt u probleemloos een inductiekookplaat, warmtepomp, laadpaal of thuisbatterij in. De overspanningsbeveiliging beschermt bovendien al uw elektronica bij blikseminslag of netstoringen.',
          'Wij documenteren elke groep overzichtelijk, zodat latere uitbreidingen of een keuring eenvoudig en snel kunnen plaatsvinden. Dat bespaart op termijn aanzienlijk op servicebezoeken.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang duurt het vervangen van een complete meterkast?',
        answer:
          'Een standaard vervanging doet onze monteur doorgaans binnen één werkdag, inclusief testen en oplevering. Bij een complexere situatie, bijvoorbeeld met krachtstroom of een verzwaring door de netbeheerder, rekenen wij twee dagen.',
      },
      {
        question: 'Kan ik zelf de netbeheerder bellen voor een verzwaring?',
        answer:
          'Dat kan, maar het is handiger als wij dit regelen. Wij weten precies welke documentatie de netbeheerder nodig heeft en kunnen de verzwaring combineren met de vervanging, zodat u één keer zonder stroom zit.',
      },
      {
        question: 'Welke norm geldt er voor een nieuwe groepenkast?',
        answer:
          'Wij werken uitsluitend volgens NEN 1010, de Nederlandse veiligheidsnorm voor laagspanningsinstallaties. Uw installatie krijgt aardlekautomaten, een hoofdschakelaar en overspanningsbeveiliging conform deze norm.',
      },
      {
        question: 'Moet de stroom de hele dag uit tijdens de vervanging?',
        answer:
          'Nee, wij plannen de uitschakeling zorgvuldig. In de meeste gevallen is de stroom slechts enkele uren afgekoppeld, zodat u aan het eind van de dag weer volledig kunt beschikken over uw installatie.',
      },
    ],
  },

  '1-fase-naar-3-fase-ombouwen': {
    metaTitle: 'Verzwaren naar 3-fase aansluiting | ElektRickificatie',
    metaDescription:
      'Van 1-fase naar 3-fase: uw meterkast vakkundig verzwaard voor laadpaal, warmtepomp of zonnepanelen. Regeling met netbeheerder mogelijk. Offerte aanvragen.',
    keywords:
      '1-fase naar 3-fase, aansluiting verzwaren, krachtstroom aanvragen, 3-fase meterkast, verzwaring aanvragen netbeheerder, elektricien Gelderland',
    subheading:
      'Een 1-fase aansluiting levert maximaal zo’n 3,7 kW, terwijl een moderne huishouding met laadpaal, warmtepomp en zonnepanelen ruim daarboven zit. Wij verzwaren uw installatie naar 3-fase, regelen de netbeheerder en bouwen uw meterkast vakkundig om.',
    benefits: [
      'Volledige regeling met de netbeheerder door ons',
      'Nieuwe 3-fase meter en omgebouwde groepenkast',
      'Klaar voor laadpaal, warmtepomp, thuisbatterij en PV',
      'Minimale stroomonderbreking tijdens de ombouw',
      'Conforme installatie volgens NEN 1010',
      'Meetrapport en certificaat bij oplevering',
    ],
    sections: [
      {
        id: 'waarom-3-fase',
        heading: 'Waarom verzwaren naar 3-fase?',
        paragraphs: [
          'Met een 3-fase aansluiting verdeelt u uw verbruik over drie fasen, waardoor u aanzienlijk meer vermogen kunt afnemen zonder overbelasting. Dat is essentieel zodra u een laadpaal met meer dan 11 kW, een all-electric warmtepomp of een groter zonnepanelenarray met omvormer wilt plaatsen.',
          'Ook voor een thuisbatterij met 3-fase omvormer of een zakelijke installatie is 3-fase vrijwel altijd de juiste keuze. Zonder verzwaring loopt u tegen netcongestie en veelvuldig uitslaande automaten aan.',
        ],
        bullets: [
          'Laadpaal boven 3,7 kW vraagt vaak 3-fase',
          'Warmtepomp all-electric vraagt krachtstroom',
          'PV-installatie met 3-fase omvormer',
          'Toekomstbestendigheid voor extra verbruikers',
        ],
      },
      {
        id: 'procedure',
        heading: 'Van aanvraag tot 3-fase installatie',
        paragraphs: [
          'Wij starten met een aansluitingscontrole en dienen namens u de verzwaring in bij de netbeheerder. De netbeheerder plaatst een nieuwe 3-fase meter, waarna wij uw groepenkast ombouwen met de juiste hoofdschakelaar, aardlekverdeling en labelvoorziening.',
          'De totale doorlooptijd hangt af van de planning van de netbeheerder, vaak enkele weken. Wij coördineren beide partijen zodat de ombouw van uw kast zo kort mogelijk na de meterwissel plaatsvindt en u zonder dubbele kosten zit.',
        ],
      },
      {
        id: 'na-verzwaring',
        heading: 'Wat verzwaring u verder oplevert',
        paragraphs: [
          'Na de verzwaring kunt u alle elektrische plannen uitvoeren zonder nóg een keer te hoeven verzwaren. Dat maakt de investering op termijn aantrekkelijk, zeker wanneer u in stappen verduurzaamt.',
          'Wij leveren een complete documentatie op, zodat latere installateurs, keurders of kopers van uw woning direct zien wat er aangelegd is.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel kost een verzwaring naar 3-fase?',
        answer:
          'De netbeheerder hanteert een eigen tarief voor de verzwaring en de meterwissel. Onze offerte omvat de ombouw van uw groepenkast en de elektrotechnische aanpassingen. Wij lichten vooraf precies toe wat van wie komt, zodat u nooit voor verrassingen komt te staan.',
      },
      {
        question: 'Hoe lang duurt het voordat de verzwaring gereed is?',
        answer:
          'De netbeheerder heeft doorgaans enkele weken nodig voor de meterwissel. Onze ombouw van uw groepenkast plannen wij direct na die meterwissel in, zodat alles in één keer klopt.',
      },
      {
        question: 'Kan ik ook tijdelijk 3-fase aanvragen, bijvoorbeeld voor een bouwplaats?',
        answer:
          'Ja, wij verzorgen ook tijdelijke krachtstroomaansluitingen voor bouwplaatsen of evenementen. Neem contact op zodat wij uw situatie kunnen inventariseren.',
      },
      {
        question: 'Moet mijn hele woning opnieuw bekabeld worden?',
        answer:
          'Nee, in de meeste gevallen volstaat het ombouwen van de groepenkast en het aanpassen van de hoofdaansluiting. Bestaande groepen en leidingen blijven intact, tenzij de isolatie of beveiliging verouderd is.',
      },
    ],
  },

  'elektra-renovatie-nieuwbouw': {
    metaTitle: 'Elektra bij renovatie & nieuwbouw | ElektRickificatie',
    metaDescription:
      'Volledige elektrotechnische installatie voor nieuwbouw, verbouwing, keuken of badkamer. Van leidingwerk tot domotica. Plan een vrijblijvend adviesgesprek.',
    keywords:
      'elektra nieuwbouw, elektra renovatie, elektra verbouwing, complete installatie woning, elektricien nieuwbouw Maasbommel, elektrotechnisch installateur',
    subheading:
      'Bij nieuwbouw of een ingrijpende verbouwing is de elektra het zenuwstelsel van uw woning. Wij ontwerpen en realiseren de complete elektrotechnische installatie — van leidingwerk en schakelmateriaal tot data, verlichting en slimme domotica.',
    benefits: [
      'Eén aanspreekpunt voor alle elektrotechnische disciplines',
      'Afstemming met uw aannemer en andere bouwpartners',
      'Toekomstbestendig ontwerp met voldoende reserveruimte',
      'Integratie van zonnepanelen, laadpaal en domotica vooraf meegenomen',
      'Strakke afwerking in splijtbuis of free-of-charge ingefreesd',
      'Oplevering volgens NEN 1010 met meetrapport',
    ],
    sections: [
      {
        id: 'ontwerpfase',
        heading: 'Van plattegrond naar elektrisch ontwerp',
        paragraphs: [
          'Wij vertalen uw plattegrond naar een doordacht elektrisch schema: waar komen de wandcontactdozen, waar hangt de verlichting, waar loopt data en waar moet ruimte zijn voor toekomstige verbruikers. Deze fase bepaalt het gebruikscomfort van de komende decennia.',
          'We kijken verder dan de basis. Denk aan een aparte groep voor een toekomstige laadpaal, een leidingvoering richting dak voor zonnepanelen en een centrale plek voor een thuisbatterij of slimme meterkast. Dat soort voorbereiding is achteraf niet meer goedkoop in te halen.',
        ],
        bullets: [
          'Schakel- encontactdozenschema per ruimte',
          'Datavoorzieningen en UTP-netwerk ingepland',
          'Reserveruimte in de groepenkast voor uitbreiding',
          'Leidingvoering richting dak en technische ruimte',
        ],
      },
      {
        id: 'uitvoering',
        heading: 'Strakke uitvoering in de bouw',
        paragraphs: [
          'Tijdens de ruwbouwfase freesen of sawen wij de leidingen in, monteren wij inbouwdozen en leggen wij de kabeltrajecten. In de afbouwfase volgen schakelmateriaal, armaturen en de uiteindelijke aansluiting op de groepenkast.',
          'Wij stemmen ons werk af met uw aannemer, timmerlieden en installateurs, zodat er geen wachttijden of dubbel werk ontstaat. Na oplevering testen wij elke groep, elke schakelaar en elk stopcontact.',
        ],
      },
      {
        id: 'keuken-badkamer',
        heading: 'Keuken, badkamer en andere sfeergebieden',
        paragraphs: [
          'De keuken en badkamer vragen bijzondere aandacht: vochtige ruimtes hebben eigen eisen aan beveiliging, IP-waarde en afstand tot waterpunten. Wij ontwerpen deze ruimtes conform de norm en met oog voor afwerking.',
          'Ook aanbouwen, zolders en garages leggen wij compleet aan, inclusief buitenverlichting, waterdichte stopcontacten en eventuele laadinfrastructuur bij een carport.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Op welk moment in de bouw moet ik jullie inschakelen?',
        answer:
          'Het beste moment is vóór het plaatsen van de vloeren en wanden, zodat leidingen nog mooi ingefreesd kunnen worden. Maar ook bij een lopende verbouwing kunnen wij vaak nog slim meeschuiven.',
      },
      {
        question: 'Leveren jullie ook het schakelmateriaal?',
        answer:
          'Ja, wij leveren en monteren schakelmateriaal van gerenommeerde merken. Heeft u een eigen smaak of merkvoorkeur, dan stemmen wij daar onze inkoop op af.',
      },
      {
        question: 'Kunnen jullie ook domotica integreren in de nieuwbouw?',
        answer:
          'Zeker. Van slimme verlichting en verwarming tot een volledige Home Assistant-installatie. We adviseren vooraf welke kabels en voorzieningen er dan nodig zijn.',
      },
      {
        question: 'Krijgen wij een certificaat bij oplevering?',
        answer:
          'Ja, na oplevering ontvangt u een meetrapport en installatiecertificaat. Dat is belangrijk voor verzekeringen, garantie en een latere verkoop van de woning.',
      },
    ],
  },

  'spoed-storingsdienst-24-7': {
    metaTitle: '24/7 Spoedservice bij stroomstoring | ElektRickificatie',
    metaDescription:
      'Dag en nacht direct hulp bij stroomuitval, kortsluiting of uitslaande aardlekschakelaar. Snelle storingsdiagnose en herstel. Bel onze 24/7-lijn nu.',
    keywords:
      'elektricien spoed, stroomuitval hulp, kortsluiting elektricien, aardlek stroom uit, 24/7 elektricien, spoed storingsdienst Gelderland',
    subheading:
      'Plotseling stroom uit, brandlucht in de meterkast of een aardlekschakelaar die steeds opnieuw uitslaat: dit zijn situaties waarin u niet kunt wachten. Onze storingsdienst is dag en nacht bereikbaar en komt zo snel mogelijk ter plaatse om uw installatie weer veilig werkend te maken.',
    benefits: [
      '24/7 bereikbaar, ook ’s nachts en in weekenden',
      'Snelle storingsdiagnose met professionele meetapparatuur',
      'Directe herstelmogelijkheden ter plaatse',
      'Veilige werkwijze volgens NEN 3140',
      'Heldere communicatie over oorzaak en oplossing',
      'Opvolgend onderhoudsadvies om herhaling te voorkomen',
    ],
    sections: [
      {
        id: 'eerste-hulp',
        heading: 'Wat u zelf al kunt controleren',
        paragraphs: [
          'Wanneer de stroom uitvalt, controleer dan eerst of de hoofdschakelaar en de aardlekautomaten in uw groepenkast omhoog staan. Reset nooit herhaaldelijk een aardlekschakelaar die steeds uitslaat: dat is vaak een teken van een isolatiefout of een defect apparaat.',
          'Koppel verdachte apparaten — wasmachine, droger, boiler, laadpaal — los en probeer opnieuw. Blijft de stroom uit of ruikt u brandlucht, schakel dan de hoofdschakelaar uit en bel direct onze storingsdienst.',
        ],
        bullets: [
          'Controleer hoofdschakelaar en aardlekautomaten',
          'Ontkoppel zware apparaten en probeer opnieuw',
          'Reset nooit herhaaldelijk een uitslaande aardlek',
          'Bij brandlucht: hoofdschakelaar uit en direct bellen',
        ],
      },
      {
        id: 'onze-diagnose',
        heading: 'Gerichte diagnose in plaats van gokken',
        paragraphs: [
          'Met isolatieweerstandsmeters, installatietesters en thermografische camera’s lokaliseren wij de storing doorgaans binnen korte tijd. Vaak zit het probleem in een losse klem, een defect apparaat, beschadigde bedrading of een verouderde aardlek.',
          'Wij herstellen niet alleen de acute storing, maar lichten ook toe wat de onderliggende oorzaak was. Zo voorkomt u dat u over twee weken weer voor hetzelfde probleem staat.',
        ],
      },
      {
        id: 'nazorg',
        heading: 'Na de spoed: preventie en advies',
        paragraphs: [
          'Na herstel ontvangt u indien gewenst een adviesrapport met aanbevelingen. Denk aan het vervangen van een verouderde groepenkast, het verdelen van belasting over extra groepen of het plaatsen van een overspanningsbeveiliging.',
          'Voor bedrijven en VvE’s bieden wij ook preventief onderhoudscontracten aan, zodat storingen zoveel mogelijk worden voorkomen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunnen jullie er zijn bij een spoedstoring?',
        answer:
          'Wij streven ernaar om bij spoed binnen een uur ter plaatse te zijn in onze directe omgeving. In de ruime regio Maas en Waal, Nijmegen en Arnhem hanteren wij een snelle opkomsttijd.',
      },
      {
        question: 'Wat kost een spoedoproep?',
        answer:
          'Voor spoed buiten kantoortijden hanteren wij een hoger uurtarief. U hoort vooraf precies waar u aan toe bent; wij werken nooit zonder dat u de prijs kent.',
      },
      {
        question: 'Kan ik zelf een aardlekschakelaar resetten?',
        answer:
          'Eenmalig resetten mag, maar als de aardlek steeds opnieuw uitslaat is er een onderliggende oorzaak. Herhaaldelijk resetten kan schade veroorzaken; bel dan onze storingsdienst.',
      },
      {
        question: 'Werken jullie ook op zondag en feestdagen?',
        answer:
          'Ja, onze storingsdienst is 24/7 actief, dus ook op zondagen en feestdagen. U kunt ons altijd bellen op ons normale telefoonnummer.',
      },
    ],
  },

  'zonnepanelen-installeren': {
    metaTitle: 'Zonnepanelen laten plaatsen Maasbommel | ElektRickificatie',
    metaDescription:
      'Maatwerk PV-systemen voor schuin en plat dak, inclusief omvormer, monitoring en meterkastaansluiting. Reken met onze besparingscheck uw voordeel uit.',
    keywords:
      'zonnepanelen plaatsen Maasbommel, PV-installatie laten leggen, zonnepanelen elektricien, omvormer installeren, zonnepanelen Gelderland, zonne-energie thuis',
    subheading:
      'Zonnepanelen zijn pas interessant als het complete systeem klopt: dak, omvormer, meterkastaansluiting en monitoring. Wij ontwerpen en plaatsen PV-systemen op maat, van zes panelen op een schuin dak tot een volwaardige installatie met thuisbatterij.',
    benefits: [
      'Eigen montage door gediplomeerde elektriciens',
      'Maatwerkontwerp op basis van uw dak en verbruik',
      'Omvormer, monitoring en meterkastaansluiting inbegrepen',
      'Geschikt voor koppeling met thuisbatterij of laadpaal',
      'Strakke dakmontage met hoogwaardige montagesystemen',
      'Inbedrijfstelling met meetrapport en uitleg',
    ],
    sections: [
      {
        id: 'ontwerp',
        heading: 'Een systeem dat bij uw woning past',
        paragraphs: [
          'We starten met een dakanalyse: richting, hellingshoek, schaduwval en constructie bepalen het maximaal rendabele aantal panelen. Daarnaast kijken we naar uw verbruiksprofiel, zodat het systeem aansluit bij wat u werkelijk gebruikt.',
          'Op basis daarvan kiezen wij panelen, omvormer en eventuele opslag. Wij werken met gerenommeerde merken en geven eerlijk advies over wat zinvol is — en wat niet.',
        ],
        bullets: [
          'Dakanalyse en schaduwstudie vooraf',
          'Afstemming op uw verbruik en toekomstige verbruikers',
          'Keuze uit hoogrendamentele panelen en hybride omvormers',
          'Optie voor uitbreiding met thuisbatterij of laadpaal',
        ],
      },
      {
        id: 'montage',
        heading: 'Vakkundige montage op elk daktype',
        paragraphs: [
          'Op een schuin dak werken wij met dakpanhaken en aluminium rails die strak in het pannendak verankeren. Op een plat dak gebruiken wij ballastbakken met de juiste windbelastingberekening en optimale hellingshoek.',
          'De leidingvoering van dak naar omvormer en groepenkast leggen wij netjes en duurzaam aan. Na montage configureren wij de omvormer, koppelen wij monitoring en controleren wij de veiligheid volgens NEN 1010.',
        ],
      },
      {
        id: 'na-plaatsing',
        heading: 'Rendement bewaken en uitbreiden',
        paragraphs: [
          'Via de monitoring ziet u dagelijks wat uw systeem produceert. Wij leggen uit hoe u die data leest en wanneer een afwijking reden is om contact op te nemen.',
          'Wilt u later uitbreiden met een thuisbatterij, laadpaal of extra panelen? Dan is dat met een goede voorbereiding meestal eenvoudig mogelijk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel panelen passen op mijn dak?',
        answer:
          'Dat hangt af van uw dakoppervlak, richting en schaduwval. Tijdens de dakanalyse berekenen wij het maximaal zinvolle aantal, rekening houden met uw verbruik en eventuele toekomstige uitbreiding.',
      },
      {
        question: 'Is een omgekeerde meter nodig na de salderingsafschaffing?',
        answer:
          'Richting 2027 verandert de regelgeving rond teruglevering. Wij adviseren u over de juiste configuratie van uw omvormer en over de zinvolheid van een thuisbatterij in uw situatie.',
      },
      {
        question: 'Kunnen jullie ook bestaande installaties uitbreiden?',
        answer:
          'Ja, wij breiden bestaande systemen uit met extra panelen, een nieuwere omvormer of opslag. Wij toetsen daarbij of uw meterkast en omvormer voldoende capaciteit hebben.',
      },
      {
        question: 'Verzorgen jullie ook de aanmelding bij de netbeheerder?',
        answer:
          'Ja, wij melden uw installatie aan bij de netbeheerder en zorgen dat de meterconfiguratie klopt voordat het systeem in bedrijf gaat.',
      },
    ],
  },

  'thuisbatterij-installeren': {
    metaTitle: 'Thuisbatterij installeren Gelderland | ElektRickificatie',
    metaDescription:
      'Slimme thuisopslag gekoppeld aan zonnepanelen, laadpaal en dynamische tarieven. Bereken met onze check wat u kunt besparen. Offerte binnenkort.',
    keywords:
      'thuisbatterij installeren, thuisbatterij kopen, BESS thuis, energieopslag woning, thuisbatterij bij zonnepanelen, elektricien thuisbatterij Gelderland',
    subheading:
      'Met een thuisbatterij bewaart u uw eigen zonnestroom voor de momenten dat u hem werkelijk gebruikt. Wij leveren en installeren slimme thuisbatterijen, gekoppeld aan uw zonnepanelen, laadpaal en dynamische energietarieven.',
    benefits: [
      'Onafhankelijk advies over capaciteit en merk',
      'Integratie met zonnepanelen, laadpaal en EMS',
      'Geschikt voor dynamische uurtarieven',
      'Veilige installatie volgens NEN 1010',
      'Monitoring van rendement en eigen gebruik',
      'Schaalbaar: uitbreiden met extra modules mogelijk',
    ],
    sections: [
      {
        id: 'waarom-batterij',
        heading: 'Waarom een thuisbatterij richting 2027',
        paragraphs: [
          'Met de afschaffing van saldering wordt uw eigen zonnestroom meer waard dan ooit. Zonder opslag levert u overdag goedkoop terug en koopt u ’s avonds duur in. Een thuisbatterij klap die beweging om.',
          'Bovendien verlaagt u met opslag uw piekbelasting, wat handig is bij netcongestie of als u een laadpaal of warmtepomp wilt toevoegen zonder te verzwaren.',
        ],
        bullets: [
          'Eigen zonnestroom ’s avonds zelf gebruiken',
          'Laden op goedkope uren bij een dynamisch contract',
          'Minder piekbelasting op uw aansluiting',
          'Ruimte voor laadpaal of warmtepomp zonder verzwaring',
        ],
      },
      {
        id: 'capaciteit',
        heading: 'Welke capaciteit past bij u?',
        paragraphs: [
          'De juiste capaciteit hangt af van uw verbruik, uw zonneproductie en uw gewenste eigen gebruik. Als vuistregel: een huishouden met 12 panelen en 4.000 kWh verbruik zit vaak goed met 10 kWh opslag.',
          'Onze besparingscheck op deze website geeft u direct een eerste indicatie. Daarna stemmen wij in een persoonlijk gesprek de exacte capaciteit en het merk af op uw situatie.',
        ],
      },
      {
        id: 'installatie',
        heading: 'Veilige installatie en integratie',
        paragraphs: [
          'Wij monteren de batterij in een geschikte technische ruimte, leggen de voeding en communicatiekabels aan en koppelen de opslag aan uw omvormer of EMS. Bij een 3-fase systeem wordt de batterij met een aparte groep aangesloten.',
          'Na installatie configureren wij de laad- en ontlaadstrategie: op zonne-energie, op dynamische uurtarieven of op een combinatie daarvan. U krijgt uitleg over monitoring en eventuele toekomstige uitbreiding.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waar mag een thuisbatterij geplaatst worden?',
        answer:
          'In een koele, droge, goed geventileerde ruimte zoals een garage, technische ruimte of schuur. In een woonkamer of slaapkamer raden wij af; ook de brandveiligheid speelt een rol bij de keuze van de locatie.',
      },
      {
        question: 'Hoeveel jaar gaat een thuisbatterij mee?',
        answer:
          'Moderne lithium-ijzer-fosfaat (LiFePO4) batterijen gaan doorgaans 10 tot 15 jaar mee, met een garantie van vaak 10 jaar op het aantal laadcycli.',
      },
      {
        question: 'Kan een thuisbatterij ook als noodstroom dienen?',
        answer:
          'Sommige systemen bieden back-upfuncties, maar dat vereist extra schakelapparatuur. Wij adviseren u over de mogelijkheden per merk en situatie.',
      },
      {
        question: 'Kan ik later uitbreiden met extra capaciteit?',
        answer:
          'Bij modulaire systemen is dat meestal goed mogelijk. Wij nemen uitbreidingsruimte al mee in het eerste ontwerp, zodat u later alleen modules toevoegt.',
      },
    ],
  },

  'laadpaal-thuis-installeren': {
    metaTitle: 'Laadpaal thuis laten installeren | ElektRickificatie',
    metaDescription:
      'Complete thuislaadpaal van 3,7 tot 22 kW met dynamic load balancing en zonnestroomkoppeling. Vakkundig gemonteerd. Vraag vandaag uw offerte aan.',
    keywords:
      'laadpaal thuis installeren, laadpaal laten plaatsen, thuislader elektrische auto, load balancing laadpaal, laadpaal Maasbommel, elektricien laadpaal',
    subheading:
      'Een laadpaal thuis is comfortabeler en vaak voordeliger dan publiek laden. Wij leveren en installeren complete thuislaadpalen van 3,7 tot 22 kW, met dynamic load balancing en optionele koppeling op uw zonnepanelen.',
    benefits: [
      'Volledig verzorgde montage, van groep tot laadpunt',
      'Dynamic load balancing voorkomt overbelasting',
      'Koppeling met zonnepanelen mogelijk',
      'Geschikt voor alle gangbare merkauto’s',
      'Strakke muur- of paalmontage op uw oprit',
      'Registratie bij de netbeheerder door ons geregeld',
    ],
    sections: [
      {
        id: 'welke-paal',
        heading: 'Welke laadpaal past bij uw situatie?',
        paragraphs: [
          'Bij een 1-fase aansluiting laadt u maximaal rond 3,7 kW, bij een 3-fase aansluiting tot 22 kW. Welke optie het beste past hangt af van uw aansluiting, uw rijgedrag en de mogelijkheden van uw meterkast.',
          'Wij adviseren onafhankelijk over merk en vermogen, op basis van wat werkelijk rendabel is. Soms is verzwaring naar 3-fase een betere investering dan een zwaardere laadpaal; wij leggen dat eerlijk uit.',
        ],
        bullets: [
          '1-fase of 3-fase laadpunt op maat',
          'Dynamic load balancing tegen overbelasting',
          'Zonnestroomkoppeling mogelijk',
          'Kwaliteitsmerken met garantie en updates',
        ],
      },
      {
        id: 'montage',
        heading: 'Strak gemonteerd, netjes afgewerkt',
        paragraphs: [
          'Wij monteren uw laadpaal aan de muur of op een vrijstaande paal, leggen de leiding vanaf de groepenkast — eventueel door de kruipruimte of via een grastraject — en zorgen voor de juiste beveiliging in de meterkast.',
          'Na montage registreren wij het laadpunt bij de netbeheerder, testen wij de installatie en lichten wij het gebruik toe, inclusief eventuele app-koppeling.',
        ],
      },
      {
        id: 'laadbeheer',
        heading: 'Slim laden op uw eigen voorwaarden',
        paragraphs: [
          'Met dynamic load balancing verdeelt uw installatie de beschikbare capaciteit slim over laadpaal, kookplaat, warmtepomp en andere verbruikers. U kunt nooit overbelast raken.',
          'Combineert u met zonnepanelen? Dan stemmen wij de laadstrategie af op uw productie, zodat u zoveel mogelijk op eigen zonnestroom rijdt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet ik de laadpaal registreren bij de netbeheerder?',
        answer:
          'Ja, elk laadpunt moet aangemeld worden bij de netbeheerder. Dat verzorgen wij volledig voor u als onderdeel van de installatie.',
      },
      {
        question: 'Kan ik ook laden zonder eigen oprit?',
        answer:
          'Ja, met een kabelgoot over een privépad of met een muurunit aan de gevel is dat vaak mogelijk. Wij beoordelen uw situatie ter plaatse en adviseren over de beste oplossing.',
      },
      {
        question: 'Wat is dynamic load balancing precies?',
        answer:
          'Een slimme stuursysteem dat de laadstroom aanpast aan het beschikbare vermogen van uw aansluiting. Zo kunt u laden terwijl de kookplaat, wasdroger en warmtepomp tegelijk draaien zonder dat de automaten uitslaan.',
      },
      {
        question: 'Kan mijn laadpaal ook op zonnepanelen draaien?',
        answer:
          'Ja, met een geschikte laadpaal en eventueel een EMS kan de laadstroom afgestemd worden op uw zonneproductie. Wij configureren dit tijdens de installatie.',
      },
    ],
  },

  'installatie-voorbereiden-warmtepomp': {
    metaTitle: 'Installatie klaarmaken voor warmtepomp | ElektRickificatie',
    metaDescription:
      'Aansluitcapaciteit optimaliseren, warmtepomp-voedingen aanleggen en slimme oplossingen bij netcongestie. Klaar voor uw verduurzaming. Vraag advies.',
    keywords:
      'elektra warmtepomp voorbereiden, krachtstroom warmtepomp, meterkast klaarmaken verduurzaming, netcongestie oplossing, warmtepomp elektricien',
    subheading:
      'Een warmtepomp vraagt aanzienlijk meer elektrische capaciteit dan een CV-ketel. Wij bereiden uw installatie hierop voor: verzwaring, aparte voedingen en slimme oplossingen wanneer de netbeheerder met netcongestie de deuren dichtgooit.',
    benefits: [
      'Aansluitcapaciteit berekend en geoptimaliseerd',
      'Aparte warmtepompgroep volgens NEN 1010',
      'Advies over verzwaring bij de netbeheerder',
      'Alternatieve oplossingen bij netcongestie',
      'Coördinatie met uw installateur warmte',
      'Klaar voor all-electric of hybride oplossing',
    ],
    sections: [
      {
        id: 'wat-vraagt-warmtepomp',
        heading: 'Wat vraagt een warmtepomp van uw elektra?',
        paragraphs: [
          'Een hybride warmtepomp past vaak binnen een bestaande 1-fase aansluiting, mits er een aparte groep wordt aangelegd. Een all-electric warmtepomp vraagt in veel gevallen 3-fase, zeker bij een groter vermogen of met aanvullende verbruikers zoals een laadpaal.',
          'Wij berekenen de benodigde capaciteit op basis van het warmteverlies van uw woning, het gekozen type warmtepomp en uw overige verbruik. Dat voorkomt verrassingen op het moment van installatie.',
        ],
        bullets: [
          'Warmteverliesberekening in combinatie met uw warmte-installateur',
          'Keuze tussen hybride en all-electric scenario',
          'Aansluitcapaciteit en verzwaringsopties',
          'Extra groepen en beveiliging in de meterkast',
        ],
      },
      {
        id: 'netcongestie',
        heading: 'Slim omgaan met netcongestie',
        paragraphs: [
          'In sommige gebieden is er onvoldoende netcapaciteit om direct te verzwaren. Wij kennen de alternatieve oplossingen: load balancing, batterijopslag als piekbuffer, of het uitstellen van verzwaring door slimme aansturing van verbruikers.',
          'Wij bespreken deze opties eerlijk en concreet, zodat u weet wat er vandaag mogelijk is en wat eventueel later aan de orde komt.',
        ],
      },
      {
        id: 'uitvoering',
        heading: 'Van voorbereiding tot koppelingsmoment',
        paragraphs: [
          'Wij leggen de benodigde groepen, leidingen en beveiligingen aan in uw meterkast, eventueel in een keer samen met een verzwaring. Uw warmte-installateur vindt een volledig voorbereide elektrische situatie aan.',
          'Na installatie van de warmtepomp controleren wij de elektrotechnische aansluiting en doen wij de eindmeting. Zo zit de hele keten goed in elkaar.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Heb ik 3-fase nodig voor een warmtepomp?',
        answer:
          'Niet altijd. Hybride warmtepompen passen vaak binnen 1-fase met een aparte groep. All-electric systemen vragen doorgaans 3-fase, zeker bij grotere woningen of met extra verbruikers zoals een laadpaal.',
      },
      {
        question: 'Wat is netcongestie en hoe beïnvloedt dat mijn plannen?',
        answer:
          'Netcongestie betekent dat het elektriciteitsnet in uw gebied vol zit. De netbeheerder kan dan geen verzwaring toestaan. Wij kennen de alternatieve oplossingen en adviseren u over wat er mogelijk is.',
      },
      {
        question: 'Kunnen jullie samenwerken met mijn warmte-installateur?',
        answer:
          'Ja, wij werken regelmatig samen met warmte-installateurs en verwarmingsbedrijven. Wij zorgen voor de elektrische voorbereiding, zij voor de warmteinstallatie zelf.',
      },
      {
        question: 'Kan ik ook eerst voorbereiden en later verzwaren?',
        answer:
          'Ja, wij kunnen de voorbereiding zó aanleggen dat een latere verzwaring eenvoudig is in te tekenen. Zo verspreidt u de investering over meerdere jaren.',
      },
    ],
  },

  'binnen-buitenverlichting-led': {
    metaTitle: 'LED-verlichting binnen & buiten | ElektRickificatie',
    metaDescription:
      'Sfeervolle LED-inbouwspots, gevel- en tuinverlichting en waterdichte buitenstopcontacten. Strak gemonteerd en veilig. Vraag vandaag een offerte aan.',
    keywords:
      'LED inbouwspots plaatsen, tuinverlichting laten aanleggen, buitenverlichting elektricien, gevellampen installeren, verlichting Maasbommel, LED spots keuken',
    subheading:
      'Goede verlichting maakt het verschil tussen een huis en een thuis. Wij ontwerpen en monteren LED-inbouwspots, gevel- en tuinverlichting en waterdichte buitenstopcontacten, met oog voor sfeer en strakke afwerking.',
    benefits: [
      'Advies over kleurtemperatuur en lichtopbrengst',
      'Strakke montage van inbouwspots in plafond of keuken',
      'Waterdichte oplossingen voor buiten (IP44 en hoger)',
      'Dimbare en scènegerichte verlichting mogelijk',
      'Duurzame LED-oplossingen met laag verbruik',
      'Nette afwerking zonder kabels zichtbaar',
    ],
    sections: [
      {
        id: 'binnen',
        heading: 'Binnenverlichting met karakter',
        paragraphs: [
          'In de keuken werken inbouwspots boven het aanrecht prettig, in de woonkamer is een combinatie van indirect licht en gerichte spots sfeervoller. Wij denken mee over kleurtemperatuur, lichtsterkte en het aantal spots per ruimte.',
          'Dimmers, bewegingssensoren en timers maken het geheel compleet. Ook het vervangen van oude spots door efficiënte LED-exemplaren behoort tot de mogelijkheden.',
        ],
        bullets: [
          'LED-inbouwspots in keuken, badkamer en woonkamer',
          'Dimmers en scènegroepen voor sfeerregeling',
          'Bewegingssensoren in gang, toilet en kast',
          'Vervanging van oude spots door efficiënte LED',
        ],
      },
      {
        id: 'buiten',
        heading: 'Buitenverlichting die jaar na jaar blijft werken',
        paragraphs: [
          'Buiten is de norm strenger: vocht, vorst en UV vragen om waterdichte materialen en correcte aansluitingen. Wij werken met IP44 of hoger en leggen ondergrondse kabels in beschermde buizen.',
          'Denk aan gevelverlichting aan de entree, padverlichting langs het tuinpad en waterdichte stopcontacten bij het terras of de carport. Alles netjes geschakeld en eventueel gecombineerd met bewegingssensoren of timers.',
        ],
      },
      {
        id: 'slim-licht',
        heading: 'Slimme verlichting en automatisering',
        paragraphs: [
          'Wilt u dat uw verlichting meebeweegt met uw dagritme? Met slimme schakelingen en domotica kunt u scènes aanmaken, automatisch dimmen bij avondlicht of verlichting aan laten gaan bij beweging.',
          'Wij integreren uw verlichting in een domotica-oplossing of werken met losse slimme schakelaars — precies zoals het bij u past.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel LED-inbouwspots heb ik per ruimte nodig?',
        answer:
          'Dat hangt af van de oppervlakte, de plafondhoogte en de gewenste sfeer. Vuistregel voor een woonkamer is één spot per 1,5 tot 2 m², maar wij rekenen het vooraf precies uit op basis van uw situatie.',
      },
      {
        question: 'Kunnen jullie ook buitenverlichting op zonnepanelen aansluiten?',
        answer:
          'Direct op zonnepanelen niet, maar via een EMS of thuisbatterij kunt u uw buitenverlichting indirect op eigen zonnestroom laten draaien. Wij adviseren over de mogelijkheden.',
      },
      {
        question: 'Werken jullie ook met bestaande armaturen?',
        answer:
          'Ja, wij kunnen bestaande armaturen heraansluiten of vervangen. Is een armatuur niet geschikt voor LED, dan adviseren we over een passend alternatief.',
      },
      {
        question: 'Moeten buitenstopcontacten een aardlek hebben?',
        answer:
          'Ja, alle buiteninstallaties worden aangesloten op een aardlekbeveiliging en hebben een waterdichte uitvoering. Dat is een veiligheidseis die wij altijd in acht nemen.',
      },
    ],
  },

  'smart-home-domotica-home-assistant': {
    metaTitle: 'Smart home & Home Assistant | ElektRickificatie',
    metaDescription:
      'Slimme schakelingen, geautomatiseerde scènes en lokale Home Assistant-koppelingen op maat. Uw data blijft van u. Plan een vrijblijvend advies.',
    keywords:
      'smart home installatie, domotica elektricien, Home Assistant installeren, slim huis automatisering, slimme schakelaar, domotica Maasbommel',
    subheading:
      'Domotica is pas echt slim als het u werk uit handen neemt in plaats van omkeert. Wij bouwen slimme woningen met lokale automatisering, waarbij uw data bij u blijft en uw huis blijft werken — ook als de cloud het laat afweten.',
    benefits: [
      'Lokale automatisering, geen verplichte cloud',
      'Home Assistant als open platform, volledig uw eigendom',
      'Integratie van verlichting, verwarming, energiemanagement',
      'Werkt met gangbare merken en protocollen',
      'Persoonlijke instructie en nazorg',
      'Uitbreidbaar naarmate uw wensen groeien',
    ],
    sections: [
      {
        id: 'mogelijkheden',
        heading: 'Wat is er allemaal mogelijk met domotica?',
        paragraphs: [
          'Van eenvoudige automatisering — verlichting die dimt bij zonsondergang, verwarming die zich terugtrekt als niemand thuis is — tot complete scènes voor aanwezigheid, veiligheid en energiemanagement.',
          'Wij koppelen uw verlichting, gordijnen, verwarming, camera’s en energiemanagement tot één samenhangend geheel dat u bedient vanuit één app of met uw stem.',
        ],
        bullets: [
          'Slimme verlichting met scènes en schema’s',
          'Verwarming en koeling automatisch sturen',
          'Energiemanagement: batterij, laadpaal, zonnepanelen',
          'Beveiliging met camera’s, sensoren en notificaties',
        ],
      },
      {
        id: 'home-assistant',
        heading: 'Waarom wij fan zijn van Home Assistant',
        paragraphs: [
          'Home Assistant is een open platform dat lokaal draait, op een klein apparaat in uw eigen woning. U bent niet afhankelijk van cloudabonnementen en uw data verlaat uw huis niet.',
          'Het platform ondersteunt duizenden integraties, waardoor u vrij blijft kiezen welke merken u gebruikt. Wij installeren, configureren en onderhouden het voor u.',
        ],
      },
      {
        id: 'aanpak',
        heading: 'Van wensenlijst naar werkend slim huis',
        paragraphs: [
          'We starten met uw wensen en gebruiken in plaats van met gadgets. Wat wilt u dat uw huis automatisch doet, en wat vindt u juist irritant? Die vragen staan centraal.',
          'Daarna ontwerpen we de automatisering, leggen we eventueel extra bedrading of sensoren aan en configureren we het geheel. U ontvangt een korte instructie en wij blijven beschikbaar voor onderhoud en uitbreiding.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Werkt domotica ook zonder internet?',
        answer:
          'Bij lokale automatisering zoals Home Assistant ja, de basisfuncties blijven werken. Cloudafhankelijke systemen vallen uit zonder internet; daarom adviseren wij vaak lokale oplossingen.',
      },
      {
        question: 'Kunnen jullie ook bestaande slimme apparaten integreren?',
        answer:
          'Meestal wel. Home Assistant ondersteunt duizenden integraties. We toetsen vooraf welke apparaten geschikt zijn en adviseren over eventuele vervanging.',
      },
      {
        question: 'Is domotica geschikt voor oudere woningen?',
        answer:
          'Zeker, met slimme schakelaars en draadloze sensoren kunt u ook zonder grootschalige verbouwing veel automatiseren. Waar nodig combineren we draadloze en bedrade oplossingen.',
      },
      {
        question: 'Wat kost een slim huis gemiddeld?',
        answer:
          'Dat hangt sterk af van uw wensen. Wij maken een voorstel op basis van uw wensenlijst, zodat u zelf kunt kiezen welke onderdelen u eerst wilt realiseren.',
      },
    ],
  },

  'montage-bedrijfshal-industriele-elektra': {
    metaTitle: 'Elektro bedrijfshal & industrie | ElektRickificatie',
    metaDescription:
      'Complete AC/DC-installaties, lichtlijnen, verdeelinrichtingen en inbedrijfstelling voor bedrijfspanden. Van ontwerp tot keuring. Vraag een offerte aan.',
    keywords:
      'elektra bedrijfshal, industriële installatie, elektrotechniek bedrijfspand, verdeelinrichting bedrijf, lichtlijnen hal, inbedrijfstelling elektra',
    subheading:
      'Bedrijfshallen en industriële installaties vragen meer dan woningen: hogere stromen, strikte normen en minimale stilstandtijd. Wij ontwerpen, realiseren en onderhouden complete elektrotechnische installaties voor bedrijfspanden.',
    benefits: [
      'Complete AC/DC-installaties op maat',
      'Lichtlijnen, LED-verlichting en daglichtkoppeling',
      'Verdeelinrichtingen en onderverdeling per afdeling',
      'Inbedrijfstelling met meetrapport en documentatie',
      'Minimale productieonderbreking tijdens uitvoering',
      'Onderhouds- en servicecontracten mogelijk',
    ],
    sections: [
      {
        id: 'ontwerp',
        heading: 'Ontwerp op maat van uw productieproces',
        paragraphs: [
          'Wij starten met een inventarisatie van uw machines, verbruiksprofiel en toekomstplannen. Daarna ontwerpen wij de verdeelinrichting, de kabelinfrastructuur en de beveiliging die bij uw proces past.',
          'Aandachtspunten zijn onder meer piekbelasting, vermogensfactor, noodstroomvereisten en uitbreidingsruimte. Wij documenteren het ontwerp volledig, zodat u er ook later nog mee verder kunt.',
        ],
        bullets: [
          'Verbruiksanalyse en capaciteitsberekening',
          'Verdeelinrichting met duidelijke onderverdeling',
          'Kabelinfrastructuur en goten op maat',
          'Noodstroom en back-up indien gewenst',
        ],
      },
      {
        id: 'uitvoering',
        heading: 'Uitvoering met minimale stilstand',
        paragraphs: [
          'Wij plannen de uitvoering zó dat uw productie zo min mogelijk stilvalt: in weekends, avonduren of in fasen per afdeling. Wij werken met uw planning mee in plaats van tegenin.',
          'Na montage volgt een zorgvuldige inbedrijfstelling met metingen, testen en opleverdocumentatie conform NEN 1010 en NEN 3140.',
        ],
      },
      {
        id: 'verlichting',
        heading: 'Bedrijfsverlichting en LED-modernisering',
        paragraphs: [
          'Oude TL-armaturen kosten onnodig veel stroom en onderhoud. Met LED-lichtlijnen en daglichtkoppeling verlaagt u uw verbruik aanzienlijk en verbetert u de werkomstandigheden.',
          'Wij berekenen de juiste lux-waarden per werkplek, leveren en monteren de armaturen en verzorgen de eventuele aanpassing van de verdeelkast.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie ook werken buiten productietijden?',
        answer:
          'Ja, wij plannen regelmatig in de avonduren, weekenden of tijdens bedrijfsvakanties om stilstand te beperken. Wij stemmen de planning af op uw productieagenda.',
      },
      {
        question: 'Verzorgen jullie ook de keuring en documentatie?',
        answer:
          'Ja, wij leveren meetrapporten en installatiedocumentatie op conform NEN 1010 en NEN 3140, zodat u goed zit bij verzekeringskeuringen en Arbo-inspecties.',
      },
      {
        question: 'Kunnen jullie mijn bestaande installatie moderniseren?',
        answer:
          'Zeker. Van gedeeltelijke vervanging van een verdeelinrichting tot een complete modernisering in fasen tijdens de productie. Wij maken een plan dat bij uw situatie past.',
      },
      {
        question: 'Werken jullie ook met onze eigen onderhoudsdienst?',
        answer:
          'Ja, wij werken graag samen met uw eigen technici en delen documentatie en meetgegevens, zodat onderhoud en storingen goed gecoördineerd kunnen worden.',
      },
    ],
  },

  'freelance-elektricien-projectondersteuning': {
    metaTitle: 'Freelance elektricien inhuuren | ElektRickificatie',
    metaDescription:
      'Flexibele zakelijke inzet van een gediplomeerde elektricien voor industriële projecten, DC-techniek, BESS, PV en laadinfrastructuur. Plan een kennismaking.',
    keywords:
      'freelance elektricien inhuuren, elektricien projectondersteuning, elektricien inhuren B2B, DC-techniek specialist, freelance monteur elektrotechniek',
    subheading:
      'Een extra paar handen met vakkennis wanneer uw project het vraagt: dat is wat onze freelance-projectondersteuning biedt. Wij springen bij op industriële projecten, DC-techniek, BESS, PV en laadinfrastructuur — gediplomeerd en met eigen gereedschap.',
    benefits: [
      'Flexibele inzet per dag, week of projectfase',
      'Gediplomeerde elektricien met eigen gereedschap en PBM',
      'Ervaring met industriële en zakelijke projecten',
      'Direct productief zonder lange inwerktijd',
      'Werkt onder uw leiding of zelfstandig met rapportage',
      'Heldere uurtarieven en duidelijke afspraken',
    ],
    sections: [
      {
        id: 'inzet',
        heading: 'Waar wij u mee kunnen ontzorgen',
        paragraphs: [
          'Denk aan piekbelasting op uw project, vakanties of ziekte in uw team, of specialistische werkzaamheden waarvoor u tijdelijk extra capaciteit nodig heeft. Wij schuiven in op uw project met de ervaring die daarvoor nodig is.',
          'Ook voor specifieke nichekennis — DC-techniek, batterijopslag, laadinfrastructuur of PLC — kunt u ons inhuren zonder dat u zelf specialisten in dienst hoeft te nemen.',
        ],
        bullets: [
          'Industriële installaties en bedrijfshallen',
          'DC-techniek en industriële bussystemen',
          'BESS, PV en laadinfrastructuur',
          'Ondersteuning bij inbedrijfstelling en keuringen',
        ],
      },
      {
        id: 'samenwerking',
        heading: 'Werken onder uw regie of zelfstandig',
        paragraphs: [
          'U bepaalt de vorm van samenwerking: werken onder uw uitvoering, zelfstandig een afgebakende taak oppakken, of als verlengstuk van uw eigen team met rapportage aan uw projectleider.',
          'Wij zijn gewend aan professionele bouwplaatsen, werkvergunningen en LMRA-afspraken, en beschikken over eigen vervoer en gereedschap.',
        ],
      },
      {
        id: 'tarieven',
        heading: 'Transparante afspraken, geen verrassingen',
        paragraphs: [
          'Wij werken met heldere uurtarieven en duidelijke afspraken over reistijd, overwerk en materiaal. U weet vooraf waar u aan toe bent.',
          'Voor langere projecten bieden wij voordeelgunstige dagtarieven. Neem contact op voor een voorstel op maat.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Op welke termijn kunnen jullie beschikbaar zijn?',
        answer:
          'Dat hangt af van onze lopende projecten, maar we streven ernaar om binnen enkele dagen te kunnen schuiven. Voor langere projecten plannen we graag vooruit met u.',
      },
      {
        question: 'Brengen jullie eigen gereedschap en meetapparatuur mee?',
        answer:
          'Ja, wij beschikken over eigen professioneel gereedschap, meetapparatuur en persoonlijke beschermingsmiddelen. U hoeft niets te lenen.',
      },
      {
        question: 'Kunnen jullie ook op basis van een raamcontract werken?',
        answer:
          'Ja, voor bedrijven met regelmatige vraag kunnen wij een raamovereenkomst opstellen met voordeelgunstige tarieven en vaste beschikbaarheid.',
      },
      {
        question: 'Zijn jullie ook beschikbaar buiten de regio?',
        answer:
          'Onze focus ligt op Gelderland en omliggende provincies. Voor langere projecten buiten de regio kunnen we in overleg wel beschikbaar zijn, mits reistijd en logistiek redelijk zijn.',
      },
    ],
  },

  'scope-10-nen-1010-nen-3140-inspecties': {
    metaTitle: 'Scope 10 & NEN 3140 inspectie | ElektRickificatie',
    metaDescription:
      'Opleverings- en veiligheidskeuringen, afkeurpunten uit Scope 10 vakkundig hersteld en meetrapportages. Snel opgelost door specialisten. Vraag advies.',
    keywords:
      'Scope 10 inspectie, NEN 1010 keuring, NEN 3140 inspectie, Scope 10 afkeurpunten herstellen, elektrische veiligheidskeuring, installatiekeuring bedrijf',
    subheading:
      'Een afkeuring op een Scope 10-inspectie of een constatering tijdens een NEN 3140-keuring legt uw bedrijfsvoering stil. Wij herstellen afkeurpunten snel en vakkundig, leveren meetrapportages en zorgen dat uw installatie weer de norm haalt.',
    benefits: [
      'Snel herstel van Scope 10-afkeurpunten',
      'Volledige NEN 1010- en NEN 3140-toetsing',
      'Opleveringskeuring bij nieuwbouw of verbouwing',
      'Meetrapportages ter onderbouwing richting keurder',
      'Coördinatie met uw inspectie-instelling',
      'Herstel met minimale productieonderbreking',
    ],
    sections: [
      {
        id: 'scope-10',
        heading: 'Wat betekent een Scope 10-afkeuring?',
        paragraphs: [
          'Scope 10 is een veelgebruikte inspectiemethode voor bestaande elektrische installaties, met genummerde aandachtspunten. Een afkeuring betekent dat een of meer punten niet aan de norm voldoen en hersteld moeten worden om veilig te kunnen blijven werken.',
          'Wij analyseren het inspectierapport, lokaliseren de afkeurpunten in uw installatie en herstellen ze met de juiste materialen en methoden. Na herstel ontvangt u een meetrapport waarmee u de herinspectie in kunt.',
        ],
        bullets: [
          'Analyse van het Scope 10-inspectierapport',
          'Lokaliseren en herstellen van afkeurpunten',
          'Meetrapportage na herstel',
          'Coördinatie met de herinspectie',
        ],
      },
      {
        id: 'nen-normen',
        heading: 'NEN 1010 en NEN 3140 in de praktijk',
        paragraphs: [
          'NEN 1010 beschrijft hoe een elektrische installatie aangelegd moet zijn; NEN 3140 beschrijft hoe u deze veilig exploiteert, onderhoudt en keurt. Voor bedrijven is NEN 3140 onderdeel van de Arbowet-verplichtingen.',
          'Wij toetsen uw installatie aan beide normen, doen de benodigde metingen en rapporteren helder wat er klopt en wat er verbeterd moet worden.',
        ],
      },
      {
        id: 'preventie',
        heading: 'Voorkomen is beter dan afkeuren',
        paragraphs: [
          'Met periodieke inspectie en preventief onderhoud voorkomt u dat afkeurpunten zich oplopen en dat uw installatie plotseling stilgelegd wordt. Wij stellen samen met u een inspectie- en onderhoudsplan op.',
          'Zo zit u altijd goed bij verzekeringskeuringen, Arbo-inspecties en eventuele audits van uw afnemers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunnen jullie afkeurpunten herstellen?',
        answer:
          'Dat hangt af van het aantal en de aard van de punten, maar wij plannen Scope 10-herstel met prioriteit in. Bij productiekritische installaties doen wij onze uiterste best om snel ter plaatse te zijn.',
      },
      {
        question: 'Mag de installatie blijven draaien tijdens herstel?',
        answer:
          'Soms wel, soms niet — dat hangt af van het soort afkeurpunt. Wij geven vooraf aan wat er nodig is en plannen de stilstand zó dat de overlast voor u minimaal is.',
      },
      {
        question: 'Werken jullie samen met inspectie-instellingen?',
        answer:
          'Ja, wij werken regelmatig samen met inspectie-instellingen en leveren meetrapportages in het formaat dat zij verwachten, zodat de herinspectie vlot loopt.',
      },
      {
        question: 'Wat kost een volledige NEN 3140-keuring?',
        answer:
          'Dat hangt af van de grootte en complexiteit van uw installatie. Wij maken vooraf een heldere prijsindicatie op basis van het aantal verdeelkasten en kringen.',
      },
    ],
  },
  'extra-groepen-aanleggen': {
    metaTitle: 'Extra groepen aanleggen Maasbommel | ElektRickificatie',
    metaDescription:
      'Nieuwe kookplaat, airco of wasdroger? Wij berekenen de belasting, leggen extra groepen aan volgens NEN 1010 en leveren een meetrapport. Vraag uw offerte.',
    keywords:
      'extra groepen aanleggen, groep toevoegen groepenkast, groep voor inductie, groep voor airco, elektricien extra groep Maasbommel',
    subheading:
      'Elke zware verbruiker verdient een eigen groep; deelt u apparaten één groep, dan valt uw aardlek steeds uit en belast u kabels waarvoor ze niet bedoeld zijn. Wij berekenen vooraf hoeveel groepen uw kast nog aankan en leggen ze netjes, gelabeld en met de juiste kabeldikte aan.',
    benefits: [
      'Belastingberekening vooraf, zodat de kast het houdt',
      'Juiste kabeldikte en beveiliging per nieuwe groep',
      'Strak gelabelde kast volgens NEN 1010',
      'Leidingvoering netjes in splijtbuis of muurgoot',
      'Meetrapport bij oplevering',
    ],
    sections: [
      {
        id: 'groep-berekenen',
        heading: 'Eerst rekenen, dan aanleggen',
        paragraphs: [
          'Een inductiekookplaat trekt kort meer dan 7 kW, een airconditioner blijft uren continu belast en een wasdroger heeft een flinke aanloopstroom. Die eigenschappen bepalen hoeveel groepen u nodig heeft en of uw hoofdaansluiting dat aan kan.',
          'Wij toetsen uw installatie op de eisen van NEN 1010 en leggen de groepen aan waar de norm ze voorschrijft — met de juiste kabeldikte, het juiste verschilbeveiligingstype en een logische indeling in uw kast.',
        ],
        bullets: [
          'Inductiekookplaat: eigen groep of Perilex',
          'Airconditioning: aparte aardlekgroep volgens fabrikantvoorschrift',
          'Warmtepomp: eigen groep met correcte beveiliging',
          'Oven, vaatwasser of wasdroger: eigen groep bij hoge belasting',
        ],
      },
      {
        id: 'aanleg-in-praktijk',
        heading: 'Zo leggen wij uw groepen aan',
        paragraphs: [
          'We schakelen de stroom kort uit, klikken de nieuwe groep in de rail, leggen de leiding naar het aansluitpunt en koppelen alles aan de juiste aardlekrail. Daarna testen we elke kring met een installatiemeter en labelen we de kast overzichtelijk.',
          'U ontvangt na oplevering een meetrapport waarmee u goed zit bij een keuring, verzekering of verkoop van uw woning.',
        ],
      },
      {
        id: 'duur-en-planning',
        heading: 'Tijdsduur en overlast',
        paragraphs: [
          'De aanleg van één extra groep met leidingvoering is doorgaans binnen een halve dag afgerond. We plannen de werkzaamheden op een moment dat de stroomuitval voor u het minst hinderlijk is.',
          'Na oplevering lopen we samen alle aangesloten apparaten na en beantwoorden we direct uw vragen over het gebruik van de nieuwe aansluiting.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel groepen passen er nog bij in mijn kast?',
        answer:
          'Dat hangt af van het merk, het formaat en de vrije rails in uw huidige kast. Tijdens een korte inventarisatie zien we direct wat er past en adviseren we desnoods over een modernisering of verzwaring van de installatie.',
      },
      {
        question: 'Moet de stroom uit tijdens het aanleggen?',
        answer:
          'Ja, kortdurend. Bij een of twee extra groepen staat de installatie doorgaans slechts enkele uren uit; we plannen dat op een moment dat het voor u het minst hinderlijk is.',
      },
      {
        question: 'Wat kost een extra groep?',
        answer:
          'De prijs hangt af van de afstand tussen kast en aansluitpunt en van de leidingvoering. U ontvangt vooraf een heldere offerte, zodat u nooit voor verrassingen komt te staan.',
      },
      {
        question: 'Helpt een extra groep tegen uitvallende aardlek?',
        answer:
          'Vaak wel: de belasting wordt beter verdeeld over meerdere groepen. Bij een structureel tekort op de hoofdaansluiting adviseren we echter een 1-fase naar 3-fase ombouw als duurzame oplossing.',
      },
    ],
  },
  'hoofdschakelaar-aardlek-installatieautomaten': {
    metaTitle: 'Hoofdschakelaar, aardlek en automaten | ElektRickificatie',
    metaDescription:
      'Hoofdschakelaar vervangen of aardlekschakelaars en installatieautomaten vernieuwen? Veilig gemonteerd, getest en gelabeld volgens NEN 1010. Plan direct.',
    keywords:
      'hoofdschakelaar vervangen, aardlekschakelaar installeren, installatieautomaten vervangen, beveiliging groepenkast, automaat plaatsen elektricien',
    subheading:
      'De hoofdschakelaar, uw aardlekschakelaars en de installatieautomaten vormen samen de beveiligingsketen van uw installatie. Is een van deze onderdelen defect, verouderd of onvoldoende gedimensioneerd, dan vervangen wij hem vakkundig en testen we de hele keten opnieuw.',
    benefits: [
      'Merkonafhankelijk advies over het juiste schakelmateriaal',
      'Correcte aardlekkenning per groepenkoppeling',
      'Volledige test van alle beveiligingen na montage',
      'Ook vervanging in oudere en volgebouwde kasten',
      'Overzichtelijk gelabelde kast na oplevering',
    ],
    sections: [
      {
        id: 'wanneer-vervangen',
        heading: 'Wanneer vervangen?',
        paragraphs: [
          'Aardlekschakelaars uit de jaren zeventig en tachtig voldoen vaak niet meer aan de huidige eisen en schakelen te traag of juist spontaan uit. Ook automaten die zonder belasting vallen, een vastzittende testknop of een warm aanvoelende hoofdschakelaar zijn duidelijke vervangingsredenen.',
          'Wij inspecteren de complete beveiligingsketen en vervangen alleen wat werkelijk nodig is; gezonde onderdelen blijven gewoon zitten.',
        ],
        bullets: [
          'Aardlek ouder dan ± 30 jaar of met testknopprobleem',
          'Automaat die zonder belasting uitschakelt',
          'Hoofdschakelaar die warm wordt of niet meer schakelt',
          'Beveiliging die niet meer past bij een uitgebreide installatie',
        ],
      },
      {
        id: 'uitvoering',
        heading: 'Vakkundige uitvoering',
        paragraphs: [
          'We schakelen de hoofdstroom uit, bouwen de oude onderdelen zorgvuldig om en monteren de nieuwe schakelaars op de juiste plaats in de kast. Kabels worden opnieuw aangeklemd en gecontroleerd op koperlijten en losse aders.',
          'Na montage testen we elke aardlekschakelaar op schakeltijd en elke automaat op correcte beveiliging. De kast wordt volledig gelabeld opgeleverd.',
        ],
      },
      {
        id: 'keuze-materiaal',
        heading: 'Welk materiaal passen wij in?',
        paragraphs: [
          'Wij werken met A-merk componenten van gangbare fabrikanten en stemmen de keuze af op uw bestaande kast. Zo blijven reservedelen verkrijgbaar en past alles strak in de bestaande railopbouw.',
          'Bij een kast met te weinig ruimte adviseren we een combi-aardlekschakelaar of een vervolgmodernisering; u krijgt altijd een eerlijk advies met de opties op een rij.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang gaat een aardlekschakelaar mee?',
        answer:
          'Fabrikanten hanteren een levensduur van circa 30 jaar. Ouderdom, vocht en overspanning verkorten die levensduur; daarom testen we bij elk bezoek ook de bestaande beveiligingen mee.',
      },
      {
        question: 'Kunnen jullie ook een defecte hoofdschakelaar vervangen?',
        answer:
          'Ja, dat is een vaste klus voor ons. We schakelen de netbeheerdervoorziening correct om, vervangen de hoofdschakelaar en testen de complete installatie daarna opnieuw.',
      },
      {
        question: 'Kan ik het zelf testen met de testknop?',
        answer:
          'Een periodieke druk op de testknop is verstandig, maar een echte beoordeling vergt een installatiemeter met schakeltijdmeting. Dat doen wij bij een onderhouds- of keuringsbezoek.',
      },
      {
        question: 'Vervangen jullie ook automaten van een ander merk dan mijn kast?',
        answer:
          'Ja, wij passen het materiaal aan op uw bestaande kast en adviseren indien nodig over een passend vervolgtraject. U zit nooit vast aan één merk.',
      },
    ],
  },
  'overspanningsbeveiliging-installeren': {
    metaTitle: 'Overspanningsbeveiliging installeren | ElektRickificatie',
    metaDescription:
      'Bescherm uw apparatuur tegen blikseminslag en overspanning met type 1, 2 of 3 beveiliging volgens NEN 1010. Vandaag nog een afspraak maken.',
    keywords:
      'overspanningsbeveiliging installeren, overspanningsafleider, type 2 overspanningsbeveiliging, bliksembeveiliging woning, SPD installeren elektricien',
    subheading:
      'Eén blikseminslag in de buurt of een spanningspiek op het net kan uw tv, warmtepomp of laadpaal in één keer slopen. Overspanningsbeveiliging vangt die pieken af in de meterkast, voordat ze uw apparatuur bereiken.',
    benefits: [
      'Bescherming voor alle apparatuur in huis',
      'Type 1-, 2- of 3-afleider passend bij uw situatie',
      'Correcte aarding en klemvolgorde volgens NEN 1010',
      'Controle van uw bestaande aardingsvoorziening',
      'Vaak nodig bij zonnepanelen, laadpaal of warmtepomp',
    ],
    sections: [
      {
        id: 'typen',
        heading: 'Type 1, 2 en 3 uitgelegd',
        paragraphs: [
          'Een type 1-afleider vangt enorme pieken op, bijvoorbeeld na een blikseminslag in de gebouwbeveiliging. Type 2 is de standaard in woningen en schakelt spanningspieken van het openbare net weg. Type 3 beschermt gevoelige apparatuur op contactdoosniveau.',
          'Bij een installatie met zonnepanelen, een laadpaal of een warmtepomp is overspanningsbeveiliging vrijwel altijd noodzakelijk; fabrikanten schrijven het zelfs voor als garantievoorwaarde.',
        ],
        bullets: [
          'Type 1: bij bliksembeveiliging van het gebouw',
          'Type 2: standaard beveiliging in de meterkast',
          'Type 3: extra bescherming voor gevoelige apparatuur',
          'Combinatieunits besparen ruimte in een volle kast',
        ],
      },
      {
        id: 'installatie',
        heading: 'Installatie in de meterkast',
        paragraphs: [
          'Wij monteren de afleider zo dicht mogelijk bij de hoofdschakelaar, met korte kabels naar de hoofdaardedrail. Die klemvolgorde en afstand bepalen hoe effectief de beveiliging werkt.',
          'Daarnaast controleren we de aardingsvoorziening; een slechte aarding maakt de beste afleider nutteloos. Bij een te hoge aardingswaarde adviseren we direct een verbetering.',
        ],
      },
      {
        id: 'onderhoud-afleider',
        heading: 'Levensduur en controle',
        paragraphs: [
          'Overspanningsafleiders slijten per afgevangen piek. Moderne units hebben een statusvenster waarop u ziet of ze nog werken; wij controleren de status bij elk onderhoudsbezoek.',
          'Na een forse blikseminslag in uw straat is een gratis check verstandig; zo weet u zeker dat de beveiliging nog werkzaam is.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is overspanningsbeveiliging verplicht bij zonnepanelen?',
        answer:
          'In de praktijk schrijven installateurs en fabrikanten het vrijwel altijd voor als garantievoorwaarde, en NEN 1010 vraagt beveiliging passend bij de installatie. Wij adviseren standaard een type 2-afleider bij een PV-installatie.',
      },
      {
        question: 'Beschermt het ook tegen blikseminslag in huis?',
        answer:
          'Een type 1-afleider vangt een groot deel van een bliksempiek op, mits uw gebouw een goede aarding heeft. Voor volledige bliksembeveiliging hoort er ook een buitenlichtgeleiding bij; wij adviseren u daar graag over.',
      },
      {
        question: 'Kan ik de beveiliging achteraf uitbreiden?',
        answer:
          'Ja, een type 3-unit voor specifieke apparatuur is altijd later nog toe te voegen. De basisinstalatie leggen we meteen volledig goed.',
      },
      {
        question: 'Hoe weet ik of de afleider nog werkt?',
        answer:
          'Moderne units hebben een statusvenster ofLED-indicatie die groen of rood kleurt. Twijfelt u na een storm, bel ons dan; een controle is snel uitgevoerd.',
      },
    ],
  },
  'perilex-krachtstroom-aanleggen': {
    metaTitle: 'Perilex en krachtstroom aanleggen | ElektRickificatie',
    metaDescription:
      'Perilex-contactdoos of krachtstroomleiding nodig voor uw kookplaat, laadpaal of machine? Correct berekend, aangelegd en gemeten. Vraag een offerte.',
    keywords:
      'Perilex aanleggen, krachtstroom aansluiting woning, krachtstroom contactdoos, 3-fase contactdoos, elektricien krachtstroom Maasbommel',
    subheading:
      'Perilex is de vijfpolige contactdoos waarmee u 3-fase 400 V in huis haalt, standaard bij de meeste moderne inductiekookplaten. Krachtstroom gaat verder dan Perilex en wordt toegepast bij zware motoren, laadpalen met hogere laadstroom en zakelijke installaties.',
    benefits: [
      'Correcte berekening van belasting en kabeldikte',
      'Perilex-, 1-fase- of 3-fase aansluiting op maat',
      'Nette leidingvoering in splijtbuis of kabelgoot',
      'Directe aansluiting op uw aardlekkoppeling',
      'Inclusief installatiemeting en rapportage',
    ],
    sections: [
      {
        id: 'toepassing',
        heading: 'Waarvoor gebruikt u Perilex of krachtstroom?',
        paragraphs: [
          'De meeste hedendaagse inductiekookplaten vereisen een Perilexaansluiting. Ook zware laadpalen, hefboomwerktuigen in de schuur, een boa of houtbewerkingmachine thuis en allerlei zakelijke apparatuur lopen op driefasige voeding.',
          'Wij bepalen welk type aansluiting past bij uw apparaat, leggen de leiding vanaf de groepenkast aan en monteren de juiste contactdoos of vaste aansluiting.',
        ],
        bullets: [
          'Inductiekookplaat met Perilexstekker',
          'Laadpaal of wallbox met 3-fase voeding',
          'Compressoren, hefboomwerktuigen en machines',
          'Vaste aansluiting van warmtepomp of aggregaat',
        ],
      },
      {
        id: 'uitvoering-krachtstroom',
        heading: 'Vakkundig aangelegd en gemeten',
        paragraphs: [
          'We leggen de leiding zorgvuldig aan, met de juiste aderdikte voor het benodigde vermogen en de juiste beveiliging in de kast. De contactdoos wordt correct gedraaid, met fasevolgorde en spanning gecontroleerd.',
          'U ontvangt een meetrapport waarmee u bij latere keuring of verkoop goed zit.',
        ],
      },
      {
        id: 'kosten-planning',
        heading: 'Wat u van ons mag verwachten',
        paragraphs: [
          'Wij plannen de werkzaamheden op een rustig moment en geven vooraf een heldere offerte. De aanleg van één krachtstroomleiding met leidingvoering is doorgaans binnen een halve dag afgerond.',
          'Na oplevering testen we samen de aangesloten apparatuur en beantwoorden we direct al uw vragen over het gebruik.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat is het verschil tussen Perilex en krachtstroom?',
        answer:
          'Perilex is de standaard vijfpolige contactdoos in woningen voor 3-fase 400 V, bijvoorbeeld voor een inductiekookplaat. Krachtstroom is de bredere term voor driefasige voeding, toegepast bij zwaardere aansluitingen zoals machines en laadpalen.',
      },
      {
        question: 'Kan ik zelf een Perilexdoos monteren?',
        answer:
          'Wij raden dit ten sterkste af. De juiste aderdikte, beveiliging en fasevolgorde bepalen of uw apparaat veilig werkt; een fout daarin kan de kookplaat of machine beschadigen of gevaar opleveren.',
      },
      {
        question: 'Heb ik een 3-fase aansluiting van de netbeheerder nodig?',
        answer:
          'Voor zware apparatuur meestal wel. Bij woningen met alleen 1-fase adviseren wij eerst een ombouw naar 3-fase; die verzorgen wij volledig, inclusief de aanvraag bij de netbeheerder.',
      },
      {
        question: 'Hoe lang duurt de aanleg?',
        answer:
          'Eén leiding met contactdoos is doorgaans binnen een halve dag afgelegd. Bij langere leidingroutes of extra groepen ontvangt u vooraf een duidelijke tijdsplanning.',
      },
    ],
  },
  'stopcontacten-schakelaars-plaatsen': {
    metaTitle: 'Stopcontacten en schakelaars plaatsen | ElektRickificatie',
    metaDescription:
      'Extra wandcontactdozen, verplaatste schakelaars of USB- en datadozen? Netjes ingewerkt, correct beveiligd en direct gecontroleerd. Vraag een offerte.',
    keywords:
      'stopcontact plaatsen, extra wandcontactdoos, schakelaar verplaatsen, USB stopcontact installeren, elektricien contactdoos Maasbommel',
    subheading:
      'Te weinig stopcontacten leidt tot een wirwar van verlengsnoeren, en een schakelaar op de verkeerde plek stoort u elke dag opnieuw. Wij plaatsen en verplaatsen contactdozen en schakelaars waar u ze werkelijk nodig heeft, netjes ingewerkt in de muur of in opbouw.',
    benefits: [
      'Extra contactdozen precies waar u ze wilt',
      'Keuze uit inbouw, opbouw, USB- of datadozen',
      'Nette afwerking met bijpassende afdekkingen',
      'Correcte beveiliging en aarding per doos',
      'Ook verplaatsen bij verbouwing of nieuwe keuken',
    ],
    sections: [
      {
        id: 'mogelijkheden',
        heading: 'Welke dozen zijn er mogelijk?',
        paragraphs: [
          'Naast gewone wandcontactdozen plaatsen wij USB-dozen voor oplaadplekken, datadozen voor netwerk, bewakingscontacten in de muur en vochtige-ruimte-dozen voor badkamer en buiten. Ook schakelaars plaatsen we in elke uitvoering: wissel-, kruis- of(COM-)schakeling.',
          'Voor elke toepassing bestaat een passende doos; wij adviseren over merk, kleur en uitvoering die bij uw interieur passen.',
        ],
        bullets: [
          'Wandcontactdozen inbouw of opbouw',
          'USB-A/USB-C laaddozen',
          'Datadozen voor netwerk (UTP)',
          'Vochtdozen voor buiten en vochtige ruimtes',
        ],
      },
      {
        id: 'verplaatsen',
        heading: 'Verplaatsen of toevoegen?',
        paragraphs: [
          'Bij een verbouwing of nieuwe keuken verplaatsen wij bestaande dozen zonder breekwerk waar dat kan: via een muurgoot, plintkanaal of kabelgoot. Nieuwe kringen leggen wij aan vanaf de groepenkast met de juiste beveiliging.',
          'Elke nieuwe of verplaatste doos meten we na op correcte aarding en beveiliging, zodat u er jaren zorgeloos van gebruik kunt maken.',
        ],
      },
      {
        id: 'afwerking',
        heading: 'Strakke afwerking',
        paragraphs: [
          'Wij werken zo mogelijk in zonder breekwerk en herstellen elke doorvoering netjes met bijpassend plamuur en verfbeurte-advies. Het resultaat is een doos die eruitziet alsof hij er altijd al heeft gezeten.',
          'Ook op moeilijke plekken, zoals betonwand of spouwmuur, vinden wij een werkbare oplossing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie een doos plaatsen zonder breekwerk?',
        answer:
          'Vaak wel, via een muurgoot, plintkanaal of opbouwoplossing. Is breekwerk onvermijdelijk, dan herstellen wij het stucwerk netjes en adviseren we u over de afwerking.',
      },
      {
        question: 'Wat is een wisselschakeling?',
        answer:
          'Een wisselschakeling laat u één lamp vanaf twee punten schakelen, bijvoorbeeld boven en onder de trap. Wij controleren of uw bestaande bedrading daarvoor geschikt is en passen de schakelaars aan.',
      },
      {
        question: 'Hoeveel extra dozen kan ik op één groep plaatsen?',
        answer:
          'Dat hangt af van de bestaande belasting van de groep. Wij rekenen het vooraf door en leggen zo nodig een nieuwe kring aan met eigen beveiliging.',
      },
      {
        question: 'Plaatsen jullie ook dozen in de badkamer?',
        answer:
          'Ja, met vochtwerende dozen op de juiste zone en beveiliging. De norm schrijft voor welke zones in een badkamer toegestaan zijn; daar houden wij ons precies aan.',
      },
    ],
  },
  'bedrading-leidingwerk-vervangen': {
    metaTitle: 'Bedrading en leidingwerk vervangen | ElektRickificatie',
    metaDescription:
      'Oude of onveilige bedrading vervangen? Wij vernieuwen kabels en leidingwerk volgens NEN 1010, met minimale overlast en nette afwerking. Plan inbreng.',
    keywords:
      'bedrading vervangen, oude elektra vernieuwen, leidingwerk aanleggen, kabels vervangen woning, elektricien bedrading Maasbommel',
    subheading:
      'Oude bedrading met krimpende isolatie, aluminium geleiders of te smalle aders is een veelvoorkomende oorzaak van kortsluiting en brand. Wij vernieuwen het leidingwerk van uw woning of pand, kring voor kring, met minimale overlast en een nette afwerking.',
    benefits: [
      'Grondige inventarisatie van risicovolle kringen',
      'Vervanging kring voor kring, zo mogelijk zonder breekwerk',
      'Juiste aderdikte per kring volgens NEN 1010',
      'Nette afwerking van doorvoeringen en dozen',
      'Meetrapport van de vernieuwde installatie',
    ],
    sections: [
      {
        id: 'waarom-vervangen',
        heading: 'Wanneer is vervanging nodig?',
        paragraphs: [
          'Rubber- of katoenomhulsel dat bros is geworden, PVC dat verkleurt of scheurt, enaadseverhoudingen die niet meer bij het huidige verbruik passen: dit zijn duidelijke signalen. Ook bij terugkerende storingen of een warme leiding is meten nodig.',
          'Wij inspecteren uw installatie en geven een eerlijk oordeel: soms volstaat vervanging van enkele kringen, soms is een volledige vernieuwing verstandiger.',
        ],
        bullets: [
          'Brosse of gescheurde isolatie',
          'Aluminium geleiders uit oudere woningen',
          'Te dunne aders voor huidige belasting',
          'Ongeaarde bedrading zonder beschermaarde',
        ],
      },
      {
        id: 'aanpak',
        heading: 'Onze aanpak per kring',
        paragraphs: [
          'Wij vervangen zover mogelijk kring voor kring, zodat u per moment slechts beperkt zonder stroom zit. Leidingen trekken we via bestaande buizen waar mogelijk; anders via gerichte sleufjes of kabelgoten die wij netjes herstellen.',
          'Elke nieuwe kring wordt aangesloten op een correcte beveiliging, gelabeld en gemeten op isolatieweerstand, continuïteit en aardloopimpedantie.',
        ],
      },
      {
        id: 'afwerking-rapport',
        heading: 'Afwerking en oplevering',
        paragraphs: [
          'Na de werkzaamheden herstellen wij doorvoeringen, sluiten we open dozen af en krijgt u een compleet meetrapport van de vernieuwde kringen. Uw installatie is dan klaar voor decennia vooruit.',
          'Combineert u met een groepenkastmodernisering? Dan leveren we het complete pakket in één traject af.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet ik uit huis tijdens het vervangen?',
        answer:
          'In de meeste gevallen niet. We werken kring voor kring, zodat er altijd stroom is op essentiële punten. Bij een volledige vernieuwing plannen we samen een planning die het beste past.',
      },
      {
        question: 'Hoe weet ik of mijn bedrading verouderd is?',
        answer:
          'Woningen van vóór 1975 met originele bedrading verdienen altijd een inspectie. Broze isolatie, verkleuring en warme schakelaars zijn duidelijke signalen; een meting geeft uiteindelijk uitsluitsel.',
      },
      {
        question: 'Kunnen jullie leidingwerk aanleggen zonder muren open te breken?',
        answer:
          'Vaak wel, via bestaande leidingbuizen, plintkanaal, kabelgoot of correct aangelegde muurgoten. Wij laten u vooraf zien welke opties er zijn en wat elk vraagt aan herstel.',
      },
      {
        question: 'Wat kost het vervangen van alle bedrading?',
        answer:
          'Dat hangt af van de woninggrootte, het aantal kringen en de leidingvoering. Wij inventariseren eerst en geven een transparante offerte per onderdeel.',
      },
    ],
  },
  'elektra-keuken-badkamer-aanbouw': {
    metaTitle: 'Elektra keuken, badkamer of aanbouw | ElektRickificatie',
    metaDescription:
      'Elektra voor nieuwe keuken, badkamer of aanbouw: eigen kringen, vochtwerende dozen en keurige aansluiting op uw kast. Vraag vandaag een offerte.',
    keywords:
      'elektra keuken aanleggen, elektra badkamer, elektra aanbouw, installatie verbouwing, elektricien keuken badkamer Maasbommel',
    subheading:
      'Een nieuwe keuken, badkamer of aanbouw vraagt om eigen kringen, vochtwerende dozen en doordachte schakelplekken. Wij verzorgen de complete elektra voor uw verbouwing, van groepenkast tot laatste contactdoos, en stemmen af met uw aannemer of keukenbouwer.',
    benefits: [
      'Eigen kringen voor keukenapparatuur en verlichting',
      'Vochtdozen op de juiste zone in natte ruimtes',
      'Afstemming met uw aannemer of keukenbouwer',
      'Voorbereiding op toekomstige apparatuur',
      'Oplevering met meetrapport',
    ],
    sections: [
      {
        id: 'keuken',
        heading: 'Elektra in de keuken',
        paragraphs: [
          'Inductiekookplaat, oven, vaatwasser en koelkast vragen elk een eigen kring, en vaak Perilex of krachtstroom voor de kookplaat. Wij leggen die kringen aan, inclusief de juiste schakelplekken en stopcontacten op werkhoogte.',
          'We stemmen de aansluitpunten precies af op de tekening van uw keukenbouwer, zodat elke kabel op het juiste moment op de juiste plek zit.',
        ],
        bullets: [
          'Eigen groep voor inductie, oven en vaatwasser',
          'Werkbladstopcontacten en USB-laadplekken',
          'Ventilatie en verlichting geschakeld per zone',
          'Voorbereiding voor latere apparatuur',
        ],
      },
      {
        id: 'badkamer',
        heading: 'Elektra in de badkamer',
        paragraphs: [
          'In badkamers zijn de zones strikt: waar dozen mogen, welke beveiliging verplicht is en hoe de aarding moet. Wij installeren vochtwerende dozen, verwarming, ventilatie en verlichting precies volgens NEN 1010.',
          'Ook een elektrische boiler, inftaruimte of badkamerradiatoren sluiten wij veilig aan op een eigen beveiligde kring.',
        ],
      },
      {
        id: 'aanbouw-uitbouw',
        heading: 'Aanbouw, uitbouw of tuinkamer',
        paragraphs: [
          'Voor een aanbouw leggen wij de voeding aan vanaf de groepenkast, met eigen kringen voor verlichting, stopcontacten en eventueel een aparte verwarming. Ondergronds of via de bestaande plint, afhankelijk van uw situatie.',
          'Wij berekenen vooraf of uw kast de extra belasting aankan en adviseren desnoods over extra groepen of verzwaring.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wanneer moet ik jullie erbij halen tijdens mijn verbouwing?',
        answer:
          'Zo vroeg mogelijk, idealiter vóór het stuc- en tegelwerk. Wij bepalen samen met uw aannemer de aansluitpunten en leggen de leidingwerk voordat de wanden dichtgaan.',
      },
      {
        question: 'Mag er een stopcontact in de badkamer?',
        answer:
          'Ja, maar alleen buiten de directe zones rond bad en wasbak en met vochtwerende uitvoering op een correct beveiligde kring. Wij toetsen uw situatie aan de norm.',
      },
      {
        question: 'Kan mijn huidige groepenkast de extra belasting aan?',
        answer:
          'Wij rekenen dat vooraf door. Bij een kookplaat, warmtepomp of uitgebreide keuken is een extra groep of 3-fase aansluiting vaak nodig; dat adviseren wij vóór de werkzaamheden.',
      },
      {
        question: 'Krijg ik ook een meetrapport?',
        answer:
          'Ja, elke nieuwe kring meten we op isolatieweerstand, continuïteit en aardloopimpedantie. U ontvangt het rapport digitaal bij de oplevering.',
      },
    ],
  },
  'kortsluiting-isolatie-aardlekstoring-opsporen': {
    metaTitle: 'Kortsluiting & aardlekstoring opsporen | ElektRickificatie',
    metaDescription:
      'Valt de aardlek steeds uit of ruikt u brandlucht? Wij lokaliseren kortsluitingen en isolatiefouten gericht met meetapparatuur. 24/7 belbaar.',
    keywords:
      'kortsluiting opsporen, aardlekstoring vinden, isolatiefout elektra, aardlek valt steeds uit, elektricien storing Maasbommel',
    subheading:
      'Een aardlek die steeds uitschakelt, een knetterende schakelaar of een brandlucht uit de muur: dit zijn storingen waar u niet mee moet wachten. Wij lokaliseren de fout met gerichte metingen in plaats van raden, en herstellen hem direct ter plaatse.',
    benefits: [
      'Gerichte lokalisatie met installatiemeter en isolatietester',
      'Minder breekwerk door precieze foutlokalisatie',
      'Direct herstel in hetzelfde bezoek waar mogelijk',
      '24/7 bereikbaar voor acute situaties',
      'Uitleg over de oorzaak en preventie daarna',
    ],
    sections: [
      {
        id: 'symptomen',
        heading: 'Herkende situaties',
        paragraphs: [
          'De aardlek valt uit zodra u een bepaald apparaat aanzet, de installatie valt terug bij regen of vocht in de schuur, of een groep doet het helemaal niet meer. Soms knettert het zichtbaar in een contactdoos of ruikt u een verbrande geur bij een schakelaar.',
          'In al deze gevallen ligt er een isolatiefout, kortsluiting of aardlekstoring in het spel. Wacht u hiermee, dan kan de schade alleen maar groter worden.',
        ],
        bullets: [
          'Aardlek die direct of na enkele minuten uitschakelt',
          'Groep zonder spanning na eenpiek',
          'Knetterende of warme contactdozen en schakelaars',
          'Storing die optreedt bij vocht of regen',
        ],
      },
      {
        id: 'opsporen',
        heading: 'Hoe wij de fout opsporen',
        paragraphs: [
          'Wij scheiden de installatie in kringen, meten isolatieweerstand per kring en lokaliseren de fout met een isolatietester of foutstroomzoeker. Zo komt u bij de exacte plek: een geperste doos, een beschadigde kabel in de muur of een vochtige buitenleiding.',
          'Die werkwijze bespaart breekwerk: in plaats van de hele muur open hoeft vaak maar één punt vrijgemaakt te worden.',
        ],
      },
      {
        id: 'herstel',
        heading: 'Herstel en preventie',
        paragraphs: [
          'Kleine fouten herstellen we ter plaatse: doos vervangen, kabel koppelen, leiding vervangen op dat traject. Bij grotere schade aan vast leidingwerk ontvangt u direct een heldere offerte voor de vervanging.',
          'Na herstel meten we de installatie opnieuw en krijgt u uitleg over de oorzaak, zodat de situatie zich niet herhaalt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat kost het opsporen van een storing?',
        answer:
          'Wij rekenen doorgaans een vast tarief voor de diagnosebeurt, inclusief het eerste herstel van een gevonden punt. Vooraf krijgt u altijd duidelijkheid over de kosten.',
      },
      {
        question: 'Moet ik de stroom uit laten tot jullie er zijn?',
        answer:
          'Bij knetterende dozen, brandlucht of een warme schakelaar: ja, schakel de betreffende groep of hoofdschakelaar uit. Bij een aardlek die uitvalt maar weer aangaat, mag u de installatie voorzichtig blijven gebruiken tot wij komen.',
      },
      {
        question: 'Kunnen jullie ook \'s nachts komen?',
        answer:
          'Ja, onze storingsdienst is 24/7 belbaar, ook in weekends en feestdagen. Bij acute situaties met brandgevaar adviseren we u eerst de stroom uit te schakelen.',
      },
      {
        question: 'Waardoor ontstaat een isolatiefout?',
        answer:
          'Meestal door ouderdom, vocht, mechanische beschadiging of overbelasting. Soms zit de fout in een apparaat in plaats van in de installatie; dat vinden we met de gerichte metingen.',
      },
    ],
  },
  'overbelasting-installatie-oplossen': {
    metaTitle: 'Overbelasting installatie oplossen | ElektRickificatie',
    metaDescription:
      'Vallen groepen uit bij koken, drogen of opladen? Wij meten de belasting, verdelen kringen opnieuw en lossen overbelasting structureel op. Plan nu.',
    keywords:
      'overbelasting installatie oplossen, groep valt steeds uit, te weinig groepen woning, belasting elektrische installatie, elektricien overbelasting',
    subheading:
      'Groepen die uitvallen zodra kookplaat, wasdroger en laadpaal tegelijk draaien zijn geen toeval, maar een teken dat uw installatie te zwaar belast wordt. Wij meten de werkelijke belasting, verdelen kringen opnieuw en verzwaren waar nodig.',
    benefits: [
      'Belastingsmeting in plaats van gokken',
      'Slimme herverdeling van kringen over groepen',
      'Advies over extra groepen of 3-fase ombouw',
      'Direct opgelost in hetzelfde bezoek waar mogelijk',
      'Voorkomt slijtage aan kabels en beveiliging',
    ],
    sections: [
      {
        id: 'oorzaken',
        heading: 'Waarom valt mijn installatie steeds uit?',
        paragraphs: [
          'Moderne woningen hebben steeds meer zware verbruikers: inductiekookplaat, warmtepomp, laadpaal, wasdroger en airco. Een installatie uit de jaren negentig met een paar groepen is daar simpelweg niet op gebouwd.',
          'Soms ligt de oorzaak ook bij één apparaat met een hoge aanloopstroom, of bij een kring waar te veel dozen op aangesloten zijn. De meting vertelt ons welk verhaal bij u speelt.',
        ],
        bullets: [
          'Te weinig groepen voor het huidige verbruik',
          'Zware apparaten die één groep delen',
          'Apparaten met hoge aanloopstromen',
          'Beveiliging met te lage waarde voor de belasting',
        ],
      },
      {
        id: 'oplossingen',
        heading: 'Welke oplossing past bij u?',
        paragraphs: [
          'Soms volstaat het herverdelen van dozen over de bestaande groepen of het vervangen van de beveiliging door een juist gedimensioneerde variant. Bij structureel te weinig capaciteit leggen we extra groepen aan of adviseren we een ombouw naar 3-fase.',
          'Wij leggen de opties en kosten vooraf naast elkaar, zodat u een onderbouwde keuze maakt.',
        ],
      },
      {
        id: 'voorkomen',
        heading: 'Overbelasting voorkomen',
        paragraphs: [
          'Met een correct verdeelde installatie en een juiste beveiliging voorkomt u de meeste uitvallen. Bij uitbreiding met een laadpaal, warmtepomp of thuisbatterij denken wij mee over de capaciteitsplanning.',
          'Zo blijft uw installatie ook na de volgende aankoop betrouwbaar.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe weet ik of mijn installatie overbelast is?',
        answer:
          'Groepen die regelmatig uitvallen, warme schakelaars of een brommend geluid uit de kast zijn signalen. Met een belastingsmeting zien we binnen een bezoek wat er werkelijk gebeurt.',
      },
      {
        question: 'Is een uitvallende groep gevaarlijk?',
        answer:
          'De beveiliging doet precies wat hij moet: afschakelen vóórdat er schade ontstaat. Maar de onderliggende oorzaak, een te zwaar belaste kring, slijt uw kabels en moet opgelost worden.',
      },
      {
        question: 'Los ik het op met een sterkere automaat?',
        answer:
          'Nee, een zwaardere automaat zonder zwaardere kabel is gevaarlijk: de beveiliging moet altijd passen bij de geleider die hij beschermt. Wij rekenen de juiste waarden uit.',
      },
      {
        question: 'Kan een thuisbatterij overbelasting oplossen?',
        answer:
          'In sommige situaties wel, door pieken af te vangen. Maar bij een tekort op de hoofdaansluiting is een 3-fase ombouw meestal de betere investering; wij rekenen beide scenario\'s door.',
      },
    ],
  },
  'storingsdiagnose-reparatie': {
    metaTitle: 'Storingsdiagnose en reparatie elektra | ElektRickificatie',
    metaDescription:
      'Geen stroom in een deel van huis, apparaat doet het niet of installatie valt uit? Wij stellen de diagnose en repareren direct ter plaatse. 24/7 belbaar.',
    keywords:
      'storingsdiagnose elektricien, elektra reparatie, installatie valt uit, geen stroom in huis, storing oplossen elektricien Maasbommel',
    subheading:
      'Geen spanning in een deel van de woning, een apparaat dat plotseling stopt of een installatie die onverklaard uitschakelt: wij stellen met gerichte metingen de juiste diagnose en repareren waar mogelijk direct ter plaatse.',
    benefits: [
      'Systematische diagnose in plaats van gokken',
      'Gangbare reservedelen direct in de bus',
      'Reparatie in hetzelfde bezoek waar mogelijk',
      '24/7 bereikbaar, ook weekenden en feestdagen',
      'Duidelijke uitleg over oorzaak en oplossing',
    ],
    sections: [
      {
        id: 'aanpak',
        heading: 'Onze diagnose-aanpak',
        paragraphs: [
          'We beginnen bij de meterkast: alle beveiligingen getest, spanningen gemeten, belastingen gecontroleerd. Daarna volgen we de betreffende kring met een spanningstester en continuïteitsmeting tot we het defecte punt hebben.',
          'Die systematische werkwijze voorkomt dat we symboolmatig onderdelen vervangen; u betaalt alleen voor wat werkelijk kapot is.',
        ],
        bullets: [
          'Volledige test van kast en beveiligingen',
          'Spannings- en continuïteitsmetingen per kring',
          'Controle van aansluitpunten en klemmen',
          'Zoektocht naar de exacte foutlocatie',
        ],
      },
      {
        id: 'reparatie',
        heading: 'Reparatie ter plaatse',
        paragraphs: [
          'Defecte schakelaars, contactdozen, aardlekautomaten en kabelverbindingen vervangen we meestal in hetzelfde bezoek. Onze servicebus is uitgerust met de meest voorkomende onderdelen van gangbare merken.',
          'Is een groot onderdeel nodig, bijvoorbeeld een complete kast of een specifieke omvormer, dan maken we de installatie eerst veilig en plannen we de vervanging zo snel mogelijk in.',
        ],
      },
      {
        id: 'nazorg',
        heading: 'Nazorg en preventie',
        paragraphs: [
          'Na elke reparatie meten we de betreffende kring opnieuw en lopen we samen met u na wat de oorzaak was. Vaak zien we tijdens de diagnose ook punten die later problemen gaan geven; die melden we apart bij u.',
          'Voor terugkerende klachten adviseren we een onderhoudsbezoek of periodieke inspectie, zodat de storing niet jaarlijks terugkomt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat kost een diagnosebeurt?',
        answer:
          'Wij rekenen doorgaans een vast tarief voor de diagnose inclusief het eerste eenvoudige herstel. Vooraf krijgt u altijd duidelijkheid over de kosten voordat we starten.',
      },
      {
        question: 'Kunnen jullie alle merken repareren?',
        answer:
          'Ja, onze monteurs werken merkoverstijgend en onze servicebussen zijn ingericht op de meest gangbare componenten. Zeldzame onderdelen bestellen we snel na.',
      },
      {
        question: 'Hoe snel kunnen jullie er zijn bij een storing?',
        answer:
          'Voor spoed geldt: zo snel mogelijk, vaak dezelfde dag. Onze storingsdienst is 24/7 belbaar. Voor minder urgente reparaties plannen we een moment dat u uitkomt.',
      },
      {
        question: 'Wat als de storing terugkomt?',
        answer:
          'Dan komt onze diagnosewerk pas echt van pas: we zoeken dan naar de onderliggende oorzaak, zoals een losse klem, vocht of een te zwakke beveiliging, in plaats van het symptoom te behandelen.',
      },
    ],
  },
  'preventief-correctief-onderhoud': {
    metaTitle: 'Preventief & correctief onderhoud | ElektRickificatie',
    metaDescription:
      'Periodiek onderhoud aan uw elektrische installatie: thermografie, metingen en preventieve vervanging. Contracten voor woning en bedrijf. Plan bezoek.',
    keywords:
      'preventief onderhoud elektra, correctief onderhoud installatie, onderhoudscontract elektricien, thermografie groepenkast, installatie onderhouden',
    subheading:
      'Niet elke storing is acuut; veel problemen ontstaan sluipend door losse klemmen, verouderde isolatie of overbelaste groepen. Met periodiek preventief onderhoud vangt u die problemen vóór ze uitvallen, en met correctief onderhoud is er altijd iemand belbaar als het tóch gebeurt.',
    benefits: [
      'Thermografische inspectie van kasten en rails',
      'Metingen volgens NEN 1010 en NEN 3140',
      'Preventief aandraaien en vervangen van slijtageonderdelen',
      'Digitaal onderhoudsdossier als onderleg',
      'Contracten voor woningen, VvE\'s en bedrijven',
    ],
    sections: [
      {
        id: 'preventief',
        heading: 'Wat doet preventief onderhoud?',
        paragraphs: [
          'Wij controleren de beveiligingen, meten isolatieweerstand en impedantie, maken thermografische opnames van de kast en draaien klemmen en aansluitpunten na. Zo zien we slijtage voordat die uitval geeft.',
          'Voor woningen volstaat doorgaans een bezoek elke drie tot vijf jaar; voor bedrijfspanden, installaties met zware motoren of veel schakelcycli is jaarlijks verstandig.',
        ],
        bullets: [
          'Thermografie van verdeelkasten en aansluitpunten',
          'Isolatieweerstand- en impedantiemetingen',
          'Test van aardlekschakelaars en beveiligingen',
          'Digitaal rapport met bevindingen en advies',
        ],
      },
      {
        id: 'correctief',
        heading: 'Correctief onderhoud: snel geholpen als het misgaat',
        paragraphs: [
          'Gaat er ondanks het onderhoud iets kapot, dan komt onze storingsdienst in actie. Kleine herstellingen doen we direct ter plaatse; grotere vervangingen plannen we snel in met een heldere offerte.',
          'Met een onderhoudscontract heeft u voorrang en vaste tarieven, en weet u dat uw dossier bij ons ligt als we langskomen.',
        ],
      },
      {
        id: 'contract',
        heading: 'Onderhoudscontract op maat',
        paragraphs: [
          'Onze contracten omvatten vaste bezoekmomenten, thermografie en een digitaal dossier per pand of woning. VvE\'s gebruiken het dossier voor het beheer van gemeenschappelijke ruimtes; bedrijven voor hun Arbo- en verzekeringseisen.',
          'Wij stellen het interval samen op basis van uw installatie, niet op basis van een standaardmodel.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe vaak moet een installatie gecontroleerd worden?',
        answer:
          'Voor woningen bestaat geen wettelijk interval, maar elke drie tot vijf jaar is verstandig. Zakelijke installaties volgen het interval uit Arbowet en NEN 3140, vaak jaarlijks of tweejaarlijks.',
      },
      {
        question: 'Wat meet u precies bij onderhoud?',
        answer:
          'Onder meer isolatieweerstand, aardloop- en circuitimpedantie, aardlektesttijden en belastingsstromen, plus thermografische opnames van de kast. Alle waarden leggen we naast de normwaarden.',
      },
      {
        question: 'Voorkomt thermografie echt storingen?',
        answer:
          'Ja, warme klemmen en overbelaste rails zijn op een thermische opname zichtbaar vóór dat ze uitvallen. Zo voorkomt u stilstand, schade en spoedoproepen.',
      },
      {
        question: 'Bieden jullie ook onderhoudscontracten voor VvE\'s?',
        answer:
          'Ja, voor verdeelinstallaties, trappenhuisverlichting, deurentelefoon en gemeenschappelijke ruimtes, met vaste bezoekmomenten en een digitaal dossier per complex.',
      },
    ],
  },
  'pv-installatie-uitbreiden': {
    metaTitle: 'Zonnepanelen uitbreiden of verplaatsen | ElektRickificatie',
    metaDescription:
      'Meer panelen op uw bestaande installatie, extra dakvlak of verplaatsing bij dakvernieuwing? Wij maken uw PV-systeem klaar voor meer. Vraag offerte.',
    keywords:
      'zonnepanelen uitbreiden, PV-installatie uitbreiden, extra zonnepanelen plaatsen, zonnepanelen verplaatsen dakvernieuwing, elektricien zonnepanelen',
    subheading:
      'Meer panelen op hetzelfde dak, een extra dakvlak erbij of een tijdelijke verplaatsing bij dakvernieuwing: uitbreiden is vaak goedkoper dan een compleet nieuw systeem, mits omvormer, kast en aansluiting het aan kunnen. Wij rekenen dat vooraf precies door.',
    benefits: [
      'Toetsing of omvormer, kast en aansluiting uitbreiding aan kunnen',
      'Meer opbrengst uit bestaande installatie',
      'Coördinatie met uw dakdekker bij dakvernieuwing',
      'Herinstelling van de omvormer en monitoring',
      'Bijgewerkt meetrapport na oplevering',
    ],
    sections: [
      {
        id: 'toetsing',
        heading: 'Kan mijn installatie meer aan?',
        paragraphs: [
          'Drie dingen bepalen of uitbreiden kan: de resterende capaciteit van uw omvormer, de ruimte en beveiliging in uw groepenkast en de capaciteit van uw aansluiting. Wij meten alles uit en rekenen het door.',
          'Soms is een kleinere uitbreiding zonder vervanging mogelijk; soms adviseren we een grotere omvormer of een tweede MPP-tracker. U krijgt de opties helder naast elkaar.',
        ],
        bullets: [
          'Controle van omvormercapaciteit en MPP-bereik',
          'Ruimte en beveiliging in de meterkast',
          'Aansluitcapaciteit bij de netbeheerder',
          'Schaduw- en dakvlakanalyse voor de nieuwe panelen',
        ],
      },
      {
        id: 'uitbreiden-dak',
        heading: 'Uitbreiden of verplaatsen',
        paragraphs: [
          'Bij dakvernieuwing demonteer en hermonteren wij uw panelen snel en veilig, samen met uw dakdekker. Bij uitbreiding plaatsen we nieuwe panelen passend bij het bestaande merk of een efficiënter model.',
          'Ook herverdeling over dakvlakken, bijvoorbeeld een extra oost-west oppervlak, behoort tot de mogelijkheden.',
        ],
      },
      {
        id: 'herinstellen',
        heading: 'Herinstelling en oplevering',
        paragraphs: [
          'Na de werkzaamheden stellen we de omvormer opnieuw in, koppelen we de nieuwe panelen aan de monitoring en leveren we een bijgewerkt meetrapport op.',
          'Zo weet u precies wat uw uitgebreide installatie levert en blijft alles overzichtelijk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik panelen van een ander merk bijmengen?',
        answer:
          'Ja, mits de elektrische kenmerken passen binnen het MPP-bereik van uw omvormer. Wij controleren dat vooraf; anders adviseren we een aparte groep of een nieuwe omvormer.',
      },
      {
        question: 'Wat als mijn omvormer te klein is?',
        answer:
          'Dan wisselen we de omvormer om voor een groter model, of voegen we een tweede omvormer toe. Beide opties rekenen we door, met de bijbehorende kosten en opbrengstverwachting.',
      },
      {
        question: 'Kunnen jullie panelen tijdelijk demontageren?',
        answer:
          'Ja, bij dakvernieuwing demontage en hermonteren we uw installatie en stemmen we af met uw dakdekker. De panelen worden veilig opgeslagen tijdens de werkzaamheden.',
      },
      {
        question: 'Moet ik de uitbreiding aanmelden bij de netbeheerder?',
        answer:
          'Ja, een uitbreiding hoort net zoals een nieuwe installatie gemeld te worden. Wij verzorgen die aanmelding voor u.',
      },
    ],
  },
  'omvormer-installeren-vervangen': {
    metaTitle: 'Omvormer installeren of vervangen | ElektRickificatie',
    metaDescription:
      'Defecte omvormer vervangen of nieuwe hybride omvormer installeren? Merkonafhankelijk advies, snelle montage en correcte instelling. Plan montage.',
    keywords:
      'omvormer vervangen, omvormer installeren, hybride omvormer plaatsen, defecte omvormer PV, omvormer elektricien',
    subheading:
      'De omvormer is het hart van uw PV-installatie en het onderdeel dat het eerst uitvalt. Is de uwe defect of verouderd, dan vervangen of installeren wij hem merkonafhankelijk, met correcte instelling en aansluiting op uw monitoring.',
    benefits: [
      'Merkonafhankelijk advies over het juiste model',
      'Snelle vervanging bij defect of uitval',
      'Correcte instelling op uw panelen en aansluiting',
      'Koppeling met bestaande monitoring of app',
      'Controle van beveiliging en overspanningsafleider',
    ],
    sections: [
      {
        id: 'defect',
        heading: 'Omvormer defect: snel herstel',
        paragraphs: [
          'Een omvormer die stopt met produceren, foutcodes geeft of bromt, levert u dagelijks geldverlies. Wij stellen de oorzaak vast, vervangen het apparaat waar nodig en testen de installatie daarna volledig.',
          'Is de omvormer nog onder garantie, dan begeleiden wij de claim bij de leverancier en plannen we de vervanging zodra het nieuwe toestel binnen is.',
        ],
        bullets: [
          'Diagnose van het defecte apparaat',
          'Vervanging door een vergelijkbaar of beter model',
          'Volledige test van kabels, beveiliging en aarding',
          'Begeleiding bij garantiesituaties',
        ],
      },
      {
        id: 'hybride',
        heading: 'Overstappen op hybride of groter',
        paragraphs: [
          'Overweegt u een thuisbatterij of meer panelen, dan is een hybride omvormer vaak de slimste stap: die is voorbereid op batterijopslag en stuurt de energie stromen strak aan.',
          'Wij adviseren over het juiste vermogen, de juiste fase-aansluiting en de integratie met eventuele bestaande apparatuur.',
        ],
      },
      {
        id: 'instelling',
        heading: 'Correct ingesteld en gemonitord',
        paragraphs: [
          'Een omvormer die verkeerd staat ingesteld levert minder op dan de panelen aankunnen. Wij stellen het apparaat in op uw paneelkenmerken, uw netbeheerder-eisen en uw monitoringssysteem.',
          'Bij oplevering lopen we samen met u de app na, zodat u zelf kunt volgen wat de installatie presteert.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang gaat een omvormer mee?',
        answer:
          'Fabrikanten geven doorgaans 10 tot 15 jaar garantie aan kwantiteit en sterven meestal rond die levensduur. Panelen gaan aanzienlijk langer; verwacht dus minimaal één omvormerwisseling binnen de levensduur van uw installatie.',
      },
      {
        question: 'Kan ik zelf een omvormer vervangen?',
        answer:
          'Wij raden dit af. De omvormer is verbonden met DC-spanning van de panelen en 230/400 V aan de netkant, en de instelling bepaalt of u garantie en opbrengst behoudt. Dat is vakwerk.',
      },
      {
        question: 'Wat kost het vervangen van een omvormer?',
        answer:
          'De prijs hangt af van het vermogen, het type (1- of 3-fase, hybride of niet) en de montageomstandigheden. U ontvangt vooraf een duidelijke offerte.',
      },
      {
        question: 'Kan mijn nieuwe omvormer met mijn thuisbatterij?',
        answer:
          'Met een hybride omvormer in principe wel; sommige batterijsystemen werken ook los van de omvormer. Wij toetsen de combinatie vooraf, zodat alles samen werkt zoals het moet.',
      },
    ],
  },
  'pv-monitoring-configureren': {
    metaTitle: 'PV-monitoring configureren Maasbommel | ElektRickificatie',
    metaDescription:
      'Live inzicht in wat uw zonnepanelen opleveren, per dag of per paneel. Wij configureren monitoring, koppelen apps en stellen meldingen in. Plan nu.',
    keywords:
      'PV-monitoring configureren, zonnepanelen monitoring app, opbrengst zonnepanelen volgen, omvormer monitoring instellen, SolarEdge Fronius monitoring',
    subheading:
      'Monitoring maakt het verschil tussen een installatie die zomaar draait en een systeem waar u het maximale uit haalt. Wij configureren de monitoring van uw PV-installatie, koppelen apps en dashboards en stellen meldingen in zodat u bij uitval direct weet.',
    benefits: [
      'Live opbrengstinzicht per dag, maand of paneel',
      'Koppeling met app of dashboard naar keuze',
      'Melding bij uitval of afwijkende productie',
      'Inzicht in eigen verbruik versus teruglevering',
      'Geschikt voor woningen en zakelijke installaties',
    ],
    sections: [
      {
        id: 'wat-monitoring',
        heading: 'Wat levert monitoring op?',
        paragraphs: [
          'Met goede monitoring ziet u direct of de installatie presteert zoals bedoeld: een vuil paneel, een falende string of een omvormer die uitvalt valt in de cijfers op voordat het omvangrijkt.',
          'Daarnaast is monitoring onmisbaar als u een thuisbatterij of een dynamisch energiecontract heeft; die systemen sturen op de cijfers die uw monitoring levert.',
        ],
        bullets: [
          'Opbrengst per dag, maand, jaar of paneel',
          'Vergelijking met verwachte opbrengst',
          'Inzicht in eigen verbruik en teruglevering',
          'Meldingen bij uitval of afwijking',
        ],
      },
      {
        id: 'configuratie',
        heading: 'Wij regelen de configuratie',
        paragraphs: [
          'Wij verbinden de omvormer met het netwerk, activeren het monitoringplatform en koppelen de app aan uw account. Bestaande systemen zonder netwerkkoppeling maken we alsnog online via een extra communicatiemodule.',
          'Voor zakelijke installaties koppelen we desgewenst aan uw energiedashboard of bouwen we een aparte rapportage.',
        ],
      },
      {
        id: 'problemen',
        heading: 'Monitoring die niet werkt?',
        paragraphs: [
          'Is uw monitoring gestopt met bijwerken, verdwenen uw data of kloppen de cijfers niet? Wij diagnose de oorzaak: netwerk, firmware of een defecte communicatiemodule.',
          'Vaak is de oplossing een update of een kleine toevoeging; u hoeft uw installatie niet te vervangen om weer inzicht te krijgen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Welke monitoringplatforms ondersteunen jullie?',
        answer:
          'Wij werken met de gangbare platformen van A-merk omvormers, zoals de portals van SolarEdge, Fronius, Growatt en SMA, en met open systemen zoals Home Assistant. Wij adviseren wat bij uw installatie past.',
      },
      {
        question: 'Heb ik internet nodig voor monitoring?',
        answer:
          'Ja, voor live monitoring verbindt de omvormer zich via uw netwerk. Is dat niet mogelijk, dan bestaan er oplossingen met een mobiele module; die installeren wij desgewenst.',
      },
      {
        question: 'Kan ik ook zien hoeveel stroom ik zelf verbruik?',
        answer:
          'Ja, met een energiemeter bij de meterkast ziet u zowel productie als eigen verbruik en teruglevering. Die meter installeren en configureren wij bij de monitoring.',
      },
      {
        question: 'Kan ik de monitoring koppelen aan Home Assistant?',
        answer:
          'Ja, voor veel omvormers bestaat een koppeling met Home Assistant. Wij configureren die integratie en stellen desgewenst automatiseringen in, bijvoorbeeld op basis van de opbrengst.',
      },
    ],
  },
  'pv-onderhoud-storingen-oplossen': {
    metaTitle: 'PV-onderhoud en zonnepanelenstoringen | ElektRickificatie',
    metaDescription:
      'Uw zonnepanelen minder opbrengst of storing op de omvormer? Wij onderhouden, meten en herstellen uw PV-installatie. Plan een onderhoudsbeurt.',
    keywords:
      'zonnepanelen onderhoud, PV-installatie storing, zonnepanelen minder opbrengst, omvormer storing oplossen, zonnestelsel inspectie elektricien',
    subheading:
      'Zonnepanelen hebben weinig onderhoud nodig, maar uitval is niet altijd zichtbaar: een falende string of vuile panelen kost u dagelijks opbrengst zonder dat u het merkt. Wij onderhouden uw installatie, meten de prestaties en herstellen storingen.',
    benefits: [
      'Vroege detectie van opbrengstverlies',
      'Diagnose van omvormer- en stringstoringen',
      'Controle van bekabeling, connectoren en beveiliging',
      'Thermografische controle van kast en verbindingen',
      'Rapport met bevindingen en prestatieadvies',
    ],
    sections: [
      {
        id: 'onderhoud',
        heading: 'Wat doen wij bij onderhoud?',
        paragraphs: [
          'Wij controleren de bevestiging en afdichting van de panelen, inspecteren de bekabeling en connectoren op veroudering, meten de spanning en stroom per string en vergelijken de opbrengst met de verwachting.',
          'In de meterkast kijken we naar de beveiliging, de overspanningsafleider en de temperatuur van de aansluitpunten. Alles leggen we vast in een rapport.',
        ],
        bullets: [
          'Visuele inspectie van panelen en montagesysteem',
          'Meting van spanning en stroom per string',
          'Thermografie van omvormer en aansluitpunten',
          'Vergelijking met de verwachte opbrengst',
        ],
      },
      {
        id: 'storingen',
        heading: 'Storingen herstellen',
        paragraphs: [
          'Veel voorkomende storingen zijn een falende string door een defecte connector, een omvormer met foutcode, of opbrengstverlies door schaduw of vervuiling. Wij lokaliseren de oorzaak met gerichte metingen en herstellen wat nodig is.',
          'Defecte onderdelen vervangen wij merkonafhankelijk; bij garantiegevallen begeleiden wij de claim bij de leverancier.',
        ],
      },
      {
        id: 'interval',
        heading: 'Hoe vaak onderhoud?',
        paragraphs: [
          'Voor woningen volstaat doorgaans een controle elke twee tot drie jaar, of zodra de opbrengst afwijkt. Voor zakelijke installaties adviseren wij een jaarlijkse inspectie, gekoppeld aan de businesscase van het systeem.',
          'Wij plannen het onderhoud op een moment dat het uitvalt, zodat u geen opbrengst misloopt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe weet ik of mijn panelen minder presteren?',
        answer:
          'Vergelijk uw opbrengst met dezelfde periode vorig jaar, of kijk of het verschil tussen zonnige dagen groot is. Twijfelt u, dan wijst een onderhoudsbezoek met metingen het precies aan.',
      },
      {
        question: 'Moeten zonnepanelen schoongemaakt worden?',
        answer:
          'In Nederland regen dat doorgaans grotendeels voor u op. Alleen bij zware vervuiling, zoals bladeren of landbouwstof, is reiniging zinvol; wij adviseren eerlijk of het in uw situatie iets oplevert.',
      },
      {
        question: 'Mijn omvormer geeft een foutcode, wat nu?',
        answer:
          'Noteer de code en bel ons; vaak kunnen we al aan de hand van de code inschatten of het urgent is. In de meeste gevallen herstellen wij de storing in één bezoek.',
      },
      {
        question: 'Verzorgen jullie ook onderhoudscontracten voor PV?',
        answer:
          'Ja, met vaste inspectiemomenten, rapportages en voorrang bij storing. Dat is vooral zinvol voor zakelijke installaties en grotere systemen.',
      },
    ],
  },
  'batterijsystemen-configureren-integreren': {
    metaTitle: 'Batterijsystemen configureren | ElektRickificatie',
    metaDescription:
      'Uw batterijsysteem correct ingesteld en geïntegreerd met zonnepanelen, laadpaal en warmtepomp. Van instelling tot inbedrijfstelling. Plan configurering.',
    keywords:
      'batterijsysteem configureren, thuisbatterij instellen, batterij integreren zonnepanelen, energiemanagement batterij instellen, inbedrijfstelling batterij',
    subheading:
      'Een batterij die verkeerd staat ingesteld levert u geld in plaats van het op te leveren. Wij configureren uw batterijsysteem volledig, koppelen het aan uw zonnepanelen, laadpaal en warmtepomp en stellen de energiemanagementsystemen in op uw doelen.',
    benefits: [
      'Instelling op uw werkelijke verbruiksprofiel',
      'Integratie met PV, laadpaal, warmtepomp en EMS',
      'Correcte koppelingslogica met de netbeheerder-eisen',
      'Ondersteuning voor de meeste gangbare merken',
      'Instructie voor uzelf, zodat u het systeem snapt',
    ],
    sections: [
      {
        id: 'configuratie',
        heading: 'Wat configureren wij precies?',
        paragraphs: [
          'Wij stellen de laad- en ontlaadstrategie in: wanneer de batterij leert, wanneer ze ontladen en met welke reserve. Die strategie hangt af van uw tarief, uw zonnestroom en uw doelen.',
          'Daarnaast configureren we de communicatie tussen batterij, omvormer, energiemeter en eventueel uw EMS-platform, en toetsen we de beveiliging op correcte werking.',
        ],
        bullets: [
          'Laad- en ontlaadstrategie op uw tarieven',
          'Koppeling met omvormer en energiemeter',
          'Integratie met laadpaal en warmtepomp',
          'Reservestrategie voor back-up of avonduren',
        ],
      },
      {
        id: 'integratie',
        heading: 'Integratie met uw andere systemen',
        paragraphs: [
          'Een batterij werkt het beste als hij samenwerkt met de rest van uw installatie: zonnepanelen die oversturen, een laadpaal die alleen op zonnestroom draait, of een warmtepomp die het meeste uit goedkope uren haalt.',
          'Wij koppelen die systemen aan elkaar en stellen de prioriteiten in die bij uw gezin of bedrijf passen.',
        ],
      },
      {
        id: 'instructie',
        heading: 'Uitleg en overdracht',
        paragraphs: [
          'Na de configuratie lopen we samen met u het systeem na: wat u in de app ziet, hoe u de strategie aanpast en wanneer u ons belt. U ontvangt een overzicht van de instellingen.',
          'Wilt u later wijzigingen, bijvoorbeeld bij een nieuw tarief of een uitbreiding, dan passen we alles op afstand of met een bezoek aan.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waarom is de instelling van mijn batterij zo belangrijk?',
        answer:
          'De strategie bepaalt hoeveel u bespaart. Een batterij die op het verkeerde moment laadt of ontlaadt kost u stroom in plaats van dat die oplevert. Met de juiste instelling haalt u het maximale uit uw investering.',
      },
      {
        question: 'Kunnen jullie mijn bestaande batterij opnieuw instellen?',
        answer:
          'Ja, wij werken merkoverstijgend en stellen ook bestaande systemen opnieuw in, bijvoorbeeld bij een nieuw energiecontract of een uitbreiding van uw installatie.',
      },
      {
        question: 'Kan de batterij communiceren met mijn laadpaal?',
        answer:
          'Ja, bij de meeste systemen is dat mogelijk via het EMS of de omvormer. Wij configureren de prioriteit: eerst uw auto laden op zonnestroom, of eerst de batterij vullen, dat stelt u samen met ons in.',
      },
      {
        question: 'Kan ik de instellingen later zelf aanpassen?',
        answer:
          'Gedeeltelijk; veel apps laten u een strategie kiezen. Voor de fijne instelling en de integratie met andere systemen zijn wij erbij, maar u blijft altijd de baas over uw eigen systeem.',
      },
    ],
  },
  'ems-energiemanagementsystemen-installeren': {
    metaTitle: 'EMS energiemanagement installeren | ElektRickificatie',
    metaDescription:
      'Energiemanagementsysteem dat uw batterij, laadpaal en warmtepomp automatisch stuurt op zonnestroom en dynamische tarieven. Plan adviesgesprek.',
    keywords:
      'energiemanagementsysteem installeren, EMS installatie woning, EMS koppelen zonnepanelen, slim energiemanagement huis, elektricien EMS Maasbommel',
    subheading:
      'Een energiemanagementsysteem is de brein achter uw verduurzamingsinvesteringen: het stuurt batterij, laadpaal, warmtepomp en verlichting automatisch aan op zonnestroom, verbruik en actuele tarieven. Wij installeren en configureren EMS-systemen voor woningen en bedrijven.',
    benefits: [
      'Automatisch maximaal rendement uit uw installaties',
      'Stuurt op zonnestroom, verbruik én uurtarieven',
      'Integratie met batterij, laadpaal en warmtepomp',
      'Open standaarden zoals Home Assistant mogelijk',
      'Real-time inzicht in productie en verbruik',
    ],
    sections: [
      {
        id: 'wat-is-ems',
        heading: 'Wat doet een energiemanagementsysteem?',
        paragraphs: [
          'Een EMS leest continu uw productie, verbruik en de actuele energietarieven uit en stuurt daarop uw verbruikers aan. Denk aan een batterij die leert op goedkope uren, een laadpaal die draait op zonnestroom of een boiler die verhit als de stroom goedkoop is.',
          'Het resultaat is een lager energieverbruik bij hetzelfde comfort, zonder dat u er omkijken naar heeft.',
        ],
        bullets: [
          'Slim laden van batterij op lage uurtarieven',
          'Zonnestroom direct sturen naar laadpaal of boiler',
          'Warmtepomp aansturen op het gunstigste moment',
          'Real-time inzicht in productie en verbruik',
        ],
      },
      {
        id: 'installatie-ems',
        heading: 'Van meting tot automatisering',
        paragraphs: [
          'Wij leggen de nodige meetvoorzieningen aan in de meterkast, configureren de EMS-software en koppelen uw verbruikers. Waar nodig upgraden we de communicatie of voegen we extra sensoren toe.',
          'U ontvangt een korte instructie over de app of het dashboard, en wij stellen samen met u de automatiseringsregels in die bij uw gezin of bedrijf passen.',
        ],
      },
      {
        id: 'open-standaarden',
        heading: 'Open standaarden, eigen keuzevrijheid',
        paragraphs: [
          'Wij werken graag met open standaarden zoals Home Assistant en gangbare energiemeters, zodat u niet vastzit aan één leverancier. Uw data blijft van u.',
          'Wilt u later uitbreiden met een thuisbatterij, extra laadpaal of meer verbruikers? Dan is dat met een open EMS eenvoudig te integreren.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Heb ik een dynamisch energiecontract nodig voor een EMS?',
        answer:
          'Nee, ook met een vast of variabel contract profiteert u van slim inzetten van eigen zonnestroom. Met een dynamisch contract worden de besparingen groter, omdat het systeem dan op uurtarieven kan sturen.',
      },
      {
        question: 'Werkt een EMS ook zonder zonnepanelen?',
        answer:
          'Ja, bijvoorbeeld om te laden op goedkope nachturen of om piekbelasting af te vlakken. Zonnepanelen maken het verhaal interessanter, maar zijn geen voorwaarde.',
      },
      {
        question: 'Kan ik zelf meekijken in het systeem?',
        answer:
          'Zeker, via een app of dashboard ziet u real-time wat er geproduceerd, verbruikt en opgeslagen wordt. Wij leggen u precies uit hoe u dat leest.',
      },
      {
        question: 'Ondersteunen jullie ook Home Assistant?',
        answer:
          'Ja, wij installeren en configureren ook Home Assistant als centraal platform voor uw energiemanagement en domotica.',
      },
    ],
  },
  'noodstroom-backup-voorzieningen': {
    metaTitle: 'Noodstroom en back-upvoorzieningen | ElektRickificatie',
    metaDescription:
      'Stroom uitvalt? Met een back-upvoorziening of noodstroomsysteem blijven uw koelkast, internet en verwarming doorwerken. Advies en installatie. Plan nu.',
    keywords:
      'noodstroomvoorziening thuis, back-up stroom woning, noodstroom installatie, stroomuitval opvangen, noodaggregaat aansluiten elektricien',
    subheading:
      'Een korte stroomonderbreking is meestal een overlast, maar voor koelcellen, medische apparatuur, werksystemen of een thuisbatterij met back-upfunctie kan het serieus worden. Wij adviseren en installeren noodstroomvoorzieningen die automatisch inschakelen wanneer het net uitvalt.',
    benefits: [
      'Automatische overschakeling bij stroomuitval',
      'Back-up van de kringen die er voor u toe doen',
      'Integratie met thuisbatterij of noodaggregaat',
      'Correcte scheiding tussen net en noodvoeding',
      'Getest bij inbedrijfstelling, zodat het echt werkt',
    ],
    sections: [
      {
        id: 'mogelijkheden',
        heading: 'Welke noodstroomoplossingen zijn er?',
        paragraphs: [
          'Van een eenvoudige aansluitdoos voor een noodaggregaat tot een volledige back-upinstallatie met uw thuisbatterij: de juiste oplossing hangt af van wat u bij stroomuitval aan de gang wilt houden.',
          'Bij batterijsystemen met back-upfunctie schakelt de installatie automatisch over binnen enkele seconden; met een aggregaat regelt een handmatige schakelvoorziening de overschakeling veilig.',
        ],
        bullets: [
          'Back-upgroep uit uw thuisbatterij',
          'Schakelvoorziening voor noodaggregaat',
          'Aparte noodstroomkring voor kritische apparatuur',
          'UPS-oplossing voor internet en IT',
        ],
      },
      {
        id: 'installatie-noodstroom',
        heading: 'Veilig geïnstalleerd',
        paragraphs: [
          'Een noodstroomvoorziening mag nooit samen met het openbare net op dezelfde kring zitten; daarvoor is een correcte scheiding en beveiliging nodig. Wij installeren de voorziening volgens de norm, met de juiste schakelapparatuur.',
          'Bij de inbedrijfstelling testen we de overschakeling werkelijk, met het net uit, zodat u weet dat het werkt op het moment dat u het nodig heeft.',
        ],
      },
      {
        id: 'onderhoud-noodstroom',
        heading: 'Onderhoud en periodieke test',
        paragraphs: [
          'Noodstroom die niet getest wordt, is een gok. Wij adviseren een periodieke test van de overschakeling en van de batterij of het aggregaat, zodat u erop kunt vertrouwen.',
          'Voor bedrijven en VvE\'s nemen we die tests op in het onderhoudscontract.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat is het verschil tussen noodstroom en UPS?',
        answer:
          'Een UPS overbrugt enkele minuten voor specifieke apparatuur zoals een computer of router. Een noodstroomvoorziening houdt hele kringen urenlang aan de gang, bijvoorbeeld met een batterij of aggregaat.',
      },
      {
        question: 'Kan mijn thuisbatterij als noodstroom dienen?',
        answer:
          'Alleen als het systeem een back-upfunctie heeft en de installatie daarop is aangelegd met een aparte back-upgroep. Wij adviseren of uw systeem dat ondersteunt en wat de installatie vraagt.',
      },
      {
        question: 'Mag ik zelf een noodaggregaat aansluiten?',
        answer:
          'Niet zomaar: een aggregaat dat verbonden is met het net zonder correcte scheiding kan monteurs van de netbeheerder in gevaar brengen. Gebruik altijd een goedgekeurde schakelvoorziening; die installeren wij vakkundig.',
      },
      {
        question: 'Welke kringen kan ik op noodstroom zetten?',
        answer:
          'Meestal koelkast, internet, verlichting en één stopcontactkring; zware verbruikers zoals kookplaat of laadpaal zijn niet zinvol op noodstroom. Wij helpen u bij het kiezen van de juiste kringen.',
      },
    ],
  },
  'peak-shaving-vermogensmanagement': {
    metaTitle: 'Peak shaving en vermogensmanagement | ElektRickificatie',
    metaDescription:
      'Piekbelasting afvlakken met batterijopslag of slimme aansturing: lagere transportkosten en ruimte op uw aansluiting. Wij rekenen het door. Vraag advies.',
    keywords:
      'peak shaving bedrijf, piekbelasting afvlakken, vermogensmanagement installatie, transportkosten verlagen batterij, netcongestie oplossing bedrijf',
    subheading:
      'Bij veel bedrijven en steeds vaker ook bij woningen met warmtepomp en laadpaal bepaalt het kortste piekmoment wat u betaalt of wat uw aansluiting aan kan. Peak shaving vlakt die pieken af met batterijopslag of slimme aansturing, zonder dat u comfort of productie inlevert.',
    benefits: [
      'Lagere transportkosten door vlakkere pieken',
      'Ruimte op een volbelaste aansluiting',
      'Zowel met batterij als met slimme aansturing',
      'Gebaseerd op uw werkelijke verbruiksprofiel',
      'Meetbare resultaten in monitoring en rapportage',
    ],
    sections: [
      {
        id: 'hoe-werkt',
        heading: 'Hoe werkt peak shaving?',
        paragraphs: [
          'Wij meten uw verbruiksprofiel over een langere periode en bepalen hoe hoog uw pieken zijn en wanneer ze optreden. Vervolgens ontwerpen we een oplossing die die pieken afvangt: een batterij die op het juiste moment levert, of aansturing die verbruikers verspreid over de dag verdeelt.',
          'Het resultaat ziet u terug in uw energierekening en in de monitoring van het systeem.',
        ],
        bullets: [
          'Verbruiksanalyse over meerdere weken',
          'Bepaling van piekmomenten en oorzaken',
          'Ontwerp van batterij- of aansturingsoplossing',
          'Finetuning na inbedrijfstelling',
        ],
      },
      {
        id: 'voor-wie',
        heading: 'Voor wie is peak shaving zinvol?',
        paragraphs:
          [
            'Voor bedrijven met hoge transporttarieven, zware machines of veel laadpunten is het vaak direct rendabel. Ook bij een volbelaste aansluiting waarbij verzwaring duur of onmogelijk is, biedt peak shaving uitkomst.',
            'Voor woningen met warmtepomp, laadpaal en thuisbatterij helpt het om binnen de 1-fase of 3-fase capaciteit te blijven zonder in te leveren op comfort.',
          ],
      },
      {
        id: 'resultaten',
        heading: 'Meetbare resultaten',
        paragraphs: [
          'Wij rapporteren het effect op basis van de werkelijke cijfers: piekverlaging, kostenbesparing en resterende ruimte op de aansluiting. Zo weet u precies wat de investering u oplevert.',
          'Bij batterijopslag koppelen we die rapportage aan het EMS, zodat het systeem zichzelf continu blijft optimaliseren.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat kost peak shaving voor mijn bedrijf?',
        answer:
          'De investering hangt af van de benodigde capaciteit en de gekozen oplossing: batterijopslag of aansturing. Onze businesscase laat vooraf zien wat het kost en wat het oplevert per jaar.',
      },
      {
        question: 'Kan peak shaving zonder batterij?',
        answer:
          'Ja, deels: met slimme aansturing van verbruikers zoals laadpalen, warmtepompen en machines kunt u pieken al aanzienlijk vlakken. Een batterij biedt meer controle maar is niet altijd nodig; wij rekenen beide opties door.',
      },
      {
        question: 'Helpt peak shaving bij netcongestie?',
        answer:
          'Ja, door binnen uw bestaande transportcapaciteit te blijven kunt u groeien zonder wachten op verzwaring. Wij adviseren over de combinatie met een flexibel transportcontract.',
      },
      {
        question: 'Hoe lang duurt het voordat ik resultaat zie?',
        answer:
          'De meting loopt doorgaans twee tot vier weken, waarna we het ontwerp maken. Installatie en inbedrijfstelling zijn vaak binnen enkele weken afgerond; het effect ziet u direct in de monitoring.',
      },
    ],
  },
  'batterij-onderhoud-storingsdiagnose': {
    metaTitle: 'Batterijonderhoud en storingsdiagnose | ElektRickificatie',
    metaDescription:
      'Uw thuisbatterij of BESS presteert niet meer zoals verwacht? Wij diagnosticeren en onderhouden batterijsystemen van alle merken. Plan een bezoek.',
    keywords:
      'batterij onderhoud, thuisbatterij storing, BESS storingsdiagnose, batterijsysteem presteert niet, batterij inspectie elektricien',
    subheading:
      'Een batterijsysteem hoort jarenlang zorgeloos te werken, maar softwarefouten, communicatieproblemen of verouderde componenten kunnen het rendement aantasten. Wij diagnosticeren en onderhouden thuisbatterijen en zakelijke BESS-systemen, merkoverstijgend.',
    benefits: [
      'Diagnose van laadgedrag, communicatie en beveiliging',
      'Onderhoud van alle gangbare merken',
      'Controle van kabels, beveiliging en overspanningsafleider',
      'Firmware- en instellingsupdates waar nodig',
      'Rapport met prestatieanalyse en advies',
    ],
    sections: [
      {
        id: 'symptomen',
        heading: 'Wanneer is diagnose nodig?',
        paragraphs: [
          'De batterij leert niet meer op zonnestroom, stopt vroegtijdig met ontladen, geeft foutcodes of staaturenlang onbenut. Ook communicatieproblemen met de omvormer of het EMS zijn een teken dat er iets niet klopt.',
          'Vaak ligt de oorzaak bij een instelling, een firmwareversie of een communicatiemodule en niet bij de batterij zelf; dat vinden wij met gerichte diagnose uit.',
        ],
        bullets: [
          'Batterij leert niet of ontladen niet zoals verwacht',
          'Foutcodes of waarschuwingen in de app',
          'Geen communicatie met omvormer of EMS',
          'Prestatie duidelijk lager dan bij installatie',
        ],
      },
      {
        id: 'onderhoud-batterij',
        heading: 'Wat doen wij bij onderhoud?',
        paragraphs: [
          'Wij controleren de bekabeling, beveiliging en communicatie, meten de systeemspanningen, controleren de laad- en ontlaadstrategie en updaten waar nodig de firmware en instellingen.',
          'In de meterkast kijken we naar de beveiliging en de overspanningsafleider die bij het systeem horen. U ontvangt een rapport met bevindingen en advies.',
        ],
      },
      {
        id: 'preventie',
        heading: 'Prestatie behouden',
        paragraphs: [
          'Een jaarlijkse controle houdt uw systeem rendabel: de strategie wordt bijgesteld op uw huidige tarieven, de firmware blijft actueel en afwijkingen worden vroegtijdig opgemerkt.',
          'Voor zakelijke BESS-systemen bieden wij onderhoudscontracten met vaste inspectiemomenten en prestatiemonitoring.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Mijn batterij laadt niet meer, wat kan het zijn?',
        answer:
          'Meestal een communicatieprobleem met de omvormer of het EMS, een verkeerde strategie-instelling of een firmwarefout. In zeldzame gevallen is een batterijmodule defect; onze diagnose wijst het uit.',
      },
      {
        question: 'Hoe vaak heeft een batterij onderhoud nodig?',
        answer:
          'Voor woningen volstaat doorgaans een jaarlijkse controle, gekoppeld aan een bijstelling van de strategie op uw actuele tarieven. Zakelijke systemen vragen vaker controle vanwege hun omvang en eisen.',
      },
      {
        question: 'Werken jullie ook aan batterijen die jullie niet zelf hebben geïnstalleerd?',
        answer:
          'Ja, wij werken merkoverstijgend en diagnosticeren ook systemen van andere installateurs. Bij garantiegevallen begeleiden wij de claim bij de leverancier.',
      },
      {
        question: 'Wat als een batterijmodule defect is?',
        answer:
          'Bij modulaire systemen is één module vaak los te vervangen zonder het hele systeem te vervangen. Wij stellen de diagnose, bestellen het onderdeel en monteren het zo snel mogelijk in.',
      },
    ],
  },
  'zakelijke-laadinfrastructuur-realiseren': {
    metaTitle: 'Zakelijke laadinfrastructuur | ElektRickificatie',
    metaDescription:
      'Laadpalen voor uw bedrijf, parkeerterrein of VvE: ontwerp, capaciteit, beveiliging en beheer. Van enkele palen tot grootschalige laadhof. Vraag advies.',
    keywords:
      'zakelijke laadpalen, laadinfrastructuur bedrijf, laadpalen parkeerterrein, laadplein realiseren, laadpalen VvE installeren',
    subheading:
      'Medewerkers, bezoekers, klanten of een wachtrij elektrische bedrijfswagens: elke situatie vraagt om een eigen laadinfrastructuur. Wij ontwerpen en realiseren zakelijke laadvoorzieningen, van enkele palen bij een bedrijfshal tot een volwaardige laadhof met load balancing.',
    benefits: [
      'Ontwerp passend bij uw aansluiting en verbruik',
      'Load balancing zodat uw aansluiting niet overbelast',
      'Integratie met zakelijke PV en batterijopslag',
      'Beheersysteem met pasjes, apps of facturering',
      'Onderhoud en storingsservice uit één hand',
    ],
    sections: [
      {
        id: 'ontwerp-laadinfra',
        heading: 'Ontwerp op basis van uw situatie',
        paragraphs: [
          'We starten met de vraag wie er laadt, hoe vaak en met welk vermogen. Daarnaast bekijken we uw aansluiting, de afstanden op uw terrein en de toekomstige groei van het aantal elektrische voertuigen.',
          'Het ontwerp omvat het aantal en type laadpunten, de leidinginfrastructuur, de benodigde beveiliging en het laadbeheersysteem dat bij uw organisatie past.',
        ],
        bullets: [
          'Inventarisatie van laadbehoefte en groei',
          'Toetsing van aansluitcapaciteit en verzwaring',
          'Keuze tussen AC-laden en snelladen',
          'Laadbeheer met toegangscontrole of facturering',
        ],
      },
      {
        id: 'realisatie-laadinfra',
        heading: 'Realisatie met minimale overlast',
        paragraphs: [
          'Wij leggen de kabelinfrastructuur aan, monteren de laadpalen en regelen de aanmelding bij de netbeheerder. Bij bestaande terreinen plannen we de werkzaamheden rond uw bedrijfsvoering.',
          'Na oplevering testen we elk laadpunt en krijgt uw team een korte uitleg over het beheersysteem.',
        ],
      },
      {
        id: 'beheer-onderhoud',
        heading: 'Beheer, onderhoud en storingsservice',
        paragraphs: [
          'Een laadpunt dat uitvalt is een frustratie voor medewerkers en klanten. Met ons onderhoudscontract controleren wij de installatie periodiek en lossen storingen snel op.',
          'Bij uitbreiding van uw wagenpark of terrein breiden we de infrastructuur mee uit, met dezelfde beheersystematiek.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel laadpunten kan mijn aansluiting aan?',
        answer:
          'Dat hangt af van uw transportcapaciteit en de toepassing van load balancing. Met een laadbeheersysteem laden meerdere auto\'s na elkaar of met gedeeld vermogen, vaak zonder verzwaring; wij rekenen het door.',
      },
      {
        question: 'Kunnen medewerkers hun laadkosten declareren?',
        answer:
          'Ja, met een beheersysteem met pasjes of apps wordt per gebruiker geregistreerd hoeveel er geladen is. Dat maakt declareren of doorbelasten eenvoudig en nauwkeurig.',
      },
      {
        question: 'Verzorgen jullie ook laadpalen voor VvE\'s?',
        answer:
          'Ja, wij adviseren besturen over de opzet, realiseren de infrastructuur en regelen het beheer, zodat elke bewoner of huurder netjes laadt en betaalt.',
      },
      {
        question: 'Kan de laadinfrastructuur op onze zonnepanelen draaien?',
        answer:
          'Ja, met een energiemanagementsysteem sturen we de laadpalen aan op uw eigen zonnestroom. Dat verlaagt de laadkosten en verhoogt het rendement van uw PV-installatie.',
      },
    ],
  },
  'ac-dc-snellaadstations-installeren': {
    metaTitle: 'AC, DC en snellaadstations installeren | ElektRickificatie',
    metaDescription:
      'Van 11 kW AC-laadpunt tot DC-snellaadstation: installatie, krachtstroom en beveiliging door een erkend elektricien. Vraag vandaag nog een offerte.',
    keywords:
      'DC snellaadstation installeren, AC laadpaal plaatsen, snellader installeren, laadstation krachtstroom, snellaadpaal elektricien Maasbommel',
    subheading:
      'Wilt u sneller laden dan een gewone wandcontactdoos of AC-laadpaal toestaat, dan komt u uit bij driefasige AC-laadpunten of een DC-snellaadstation. Deze zware installaties vragen krachtstroom, serieuze beveiliging en vakkundige berekening; precies ons vakgebied.',
    benefits: [
      'Correct gedimensioneerde krachtstroomvoorziening',
      'Beveiliging en aarding volgens de norm voor snelladen',
      'Merkeonafhankelijk advies over het juiste station',
      'Aanmelding bij de netbeheerder volledig geregeld',
      'Onderhoud en storingsservice beschikbaar',
    ],
    sections: [
      {
        id: 'ac-of-dc',
        heading: 'AC-laden of DC-snelladen?',
        paragraphs: [
          'Een AC-laadpunt levert 11 of 22 kW via de omvormer van de auto en is voor thuis, werk en langere parkeertijden meestal de slimste keuze. Een DC-snellaadstation zet de stroom zelf om en laadt direct in de accu, met vermogens van 25 kW tot ver boven 100 kW.',
          'Snelladen vraagt een aanzienlijke aansluiting, koeling en vaak een eigen transportverbinding; wij rekenen vooraf uit wat uw situatie aan kan en wat het oplevert.',
        ],
        bullets: [
          'AC 1-fase en 3-fase, 7,4 tot 22 kW',
          'DC-snellaadstations van 25 kW tot meer dan 100 kW',
          'Toetsing van aansluitcapaciteit en verzwaring',
          'Advies over plaatsing, bereikbaarheid en veiligheid',
        ],
      },
      {
        id: 'installatie-snelladen',
        heading: 'Zware installatie, vakkundig uitgevoerd',
        paragraphs: [
          'Snellaadstations vragen een eigen krachtstroomvoorziening, speciale beveiliging en vaak een aparte meetvoorziening. Wij leggen de leidingwerk aan, monteren het station en configureren het laadbeheer.',
          'Na installatie testen we de volledige keten, van hoofdaansluiting tot connector, en leveren we het meetrapport op.',
        ],
      },
      {
        id: 'toepassingen',
        heading: 'Voor wie is snelladen zinvol?',
        paragraphs: [
          'Voor bedrijfswagens die tussendoor snel moeten laden, voor laadhoven langs doorgaande routes en voor locaties waar laadtijd geld is, zoals horeca en retail. Voor een nacht thuisladen is AC vrijwel altijd voldoende en goedkoper.',
          'Wij adviseren eerlijk wanneer snelladen bij u zin is en wanneer het geldverspilling is.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel vermogen kan mijn aansluiting leveren?',
        answer:
          'Dat hangt af van uw aansluitcapaciteit en uw overige verbruik. Wij meten uw verbruiksprofiel en rekenen door welke laadcapaciteit erbij past, eventueel met dynamic load balancing.',
      },
      {
        question: 'Is een DC-snellaadstation vergunningsvrij?',
        answer:
          'Op eigen terrein vaak wel, maar bij openbare plaatsing of zware aansluitingen spelen regels van gemeente en netbeheerder. Wij controleren dat vooraf en begeleiden de aanvragen.',
      },
      {
        question: 'Wat kost een snellaadstation inclusief installatie?',
        answer:
          'De kosten bestaan uit het station, de krachtstroomvoorziening en de aanpassingen aan uw aansluiting. Wij geven vooraf een transparante offerte met alle onderdelen.',
      },
      {
        question: 'Kan een snellaadstation ook op zonnepanelen draaien?',
        answer:
          'Bij een zware DC-installatie is dat beperkt mogelijk en vaak niet rendabel; uw PV-productie is daarvoor doorgaans te klein. Met een thuisbatterij of zakelijke BESS wordt de combinatie wel interessanter; wij rekenen het door.',
      },
    ],
  },
  'dynamic-load-balancing-configureren': {
    metaTitle: 'Dynamic load balancing configureren | ElektRickificatie',
    metaDescription:
      'Laad meerdere auto\'s of een zware laadpaal zonder uw aansluiting te overbelasten. Wij configureren dynamic load balancing op uw situatie. Plan nu.',
    keywords:
      'dynamic load balancing configureren, load balancing laadpaal, slim laden meerdere auto\'s, laadvermogen verdelen, laadpaal load balancing installatie',
    subheading:
      'Dynamic load balancing verdeelt het beschikbare vermogen slim over uw laadpunten, zodat meerdere auto\'s tegelijk laden zonder dat uw hoofdaansluiting overbelast raakt. Wij configureren het systeem op uw aansluiting, uw verbruik en uw laadgedrag.',
    benefits: [
      'Meer laadpunten zonder verzwaring van de aansluiting',
      'Automatische verdeling van laadvermogen',
      'Combinatie met zonnepanelen en thuisbatterij',
      'Ondersteuning van de meeste laadpaalmerken',
      'Finetuning op uw werkelijke verbruiksprofiel',
    ],
    sections: [
      {
        id: 'hoe-werkt-lb',
        heading: 'Hoe werkt dynamic load balancing?',
        paragraphs: [
          'Een energiemeter meet continu wat uw aansluiting levert en verbruikt. Het laadsysteem stuurt daarop het laadvermogen bij: draait er veel anders, dan laden de auto\'s langzamer; valt de belasting terug, dan gaat het vermogen omhoog.',
          'Zo benut u uw aansluiting maximaal zonder ooit de transportcapaciteit te overschrijden, en dat maakt het verschil tussen nu laden of jaren wachten op verzwaring.',
        ],
        bullets: [
          'Real-time meting van uw totale verbruik',
          'Automatische aanpassing van het laadvermogen',
          'Ondersteuning voor 1-fase en 3-fase systemen',
          'Prioritering per laadpunt of gebruiker mogelijk',
        ],
      },
      {
        id: 'configuratie-lb',
        heading: 'Configuratie op uw situatie',
        paragraphs: [
          'Wij installeren of controleren de energiemeter, configureren het laadsysteem en stellen de grenswaarden en prioriteiten in. Bij meerdere laadpunten verdelen we het vermogen logisch over de gebruikers.',
          'Wilt u dat de auto\'s vooral op zonnestroom laden? Dan koppelen we de load balancing aan uw PV-productie of thuisbatterij.',
        ],
      },
      {
        id: 'ondersteuning',
        heading: 'Welke systemen ondersteunen wij?',
        paragraphs: [
          'De meeste gangbare laadpaalmerken bieden load balancing aan, vaak met een eigen energiemeter. Wij werken merkoverstijgend en configureren het systeem dat bij uw palen en uw situatie hoort.',
          'Bestaat uw systeem nog niet, dan adviseren wij over een samenhangende opzet die later uitbreidbaar is.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan load balancing voorkomen dat ik mijn aansluiting moet verzwaren?',
        answer:
          'Vaak wel. Door het laadvermogen aan te passen aan de vrije capaciteit laden meerdere auto\'s binnen de bestaande aansluiting. Bij een echt tekort op de hoofdaansluiting is een ombouw naar 3-fase soms alsnog nodig; wij rekenen het door.',
      },
      {
        question: 'Werkt load balancing ook met één laadpaal?',
        answer:
          'Ja, bijvoorbeeld als u naast de laadpaal ook een warmtepomp of elektrische kookplaat heeft. Het systeem zorgt dan dat het totale verbruik binnen de perken blijft.',
      },
      {
        question: 'Kan ik bepaalde auto\'s voorrang geven?',
        answer:
          'Ja, met prioritering per laadpunt of gebruiker. De bedrijfsauto laadt bijvoorbeeld eerst, daarna de privéauto; of juist omgekeerd, dat stelt u samen met ons in.',
      },
      {
        question: 'Wat als het systeem uitvalt?',
        answer:
          'Gangbare systemen hebben een noodmodus die het laadvermogen beperkt tot een veilige waarde als de communicatie wegvalt. Bij storing komt onze servicedienst in actie.',
      },
    ],
  },
  'laadstation-onderhoud-reparatie': {
    metaTitle: 'Laadstation onderhoud & reparatie | ElektRickificatie',
    metaDescription:
      'Uw laadpaal laadt niet of geeft foutmeldingen? Wij diagnosticeren, repareren en onderhouden laadstations merkoverstijgend. Plan direct een bezoek.',
    keywords:
      'laadpaal storing oplossen, laadstation reparatie, laadpaal onderhoud, laadpaal laadt niet, laadpunt inspectie elektricien',
    subheading:
      'Een laadpaal die niet of traag laadt, connectiefouten geeft of spontaan stopt is een storing die u elke dag merkt. Wij diagnosticeren en repareren laadstations merkoverstijgend, en houden uw installatie met periodiek onderhoud betrouwbaar.',
    benefits: [
      'Diagnose van spanning, beveiliging en communicatie',
      'Merkoverstijgend onderhoud en reparatie',
      'Controle van bekabeling, aardlek en overspanningsbeveiliging',
      'Firmware-updates en herconfiguratie waar nodig',
      'Snel geholpen, ook via onze 24/7 storingsdienst',
    ],
    sections: [
      {
        id: 'symptomen-laadpaal',
        heading: 'Herkenbare storingen',
        paragraphs: [
          'De auto laadt niet meer, de paal geeft een foutmelding, laden stopt halverwege of het vermogen is veel lager dan verwacht. Soms zit de oorzaak in de paal, maar net zo vaak in de voeding, de beveiliging of de communicatie tussen paal en auto.',
          'Wij meten de volledige keten uit, van hoofdaansluiting tot connector, en vinden de werkelijke oorzaak.',
        ],
        bullets: [
          'Laadpunt laadt niet of stopt spontaan',
          'Foutmeldingen of rood LED-signaal op de paal',
          'Laadvermogen duidelijk lager dan beloofd',
          'Problemen na aarding, werkzaamheden of storm',
        ],
      },
      {
        id: 'reparatie-laadpaal',
        heading: 'Reparatie en herconfiguratie',
        paragraphs: [
          'Defecte onderdelen zoals de laadkabel, het laadmodule of de communicatiekaart vervangen wij waar mogelijk; bij softwarefouten volgt een herconfiguratie of firmware-update.',
          'Is de paal defect buiten garantie, dan adviseren wij eerlijk over vervanging, inclusief het hergebruik van leidingwerk en beveiliging die nog goed zijn.',
        ],
      },
      {
        id: 'onderhoud-laadpaal',
        heading: 'Periodiek onderhoud',
        paragraphs: [
          'Voor zakelijke laadpunten en laadhoven adviseren wij periodiek onderhoud: controle van de beveiliging, thermografie van de aansluitpunten, firmwarebeheer en een functionele test van elke laadpaal.',
          'Zo voorkomt u dat klanten of medewerkers voor een dode paal staan.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Mijn laadpaal laadt niet, kan ik zelf iets controleren?',
        answer:
          'Controleer of de beveiliging in de kast aan staat en of uw auto een laadsessie goed wil starten. Blijft de storing, bel dan; vaak kunnen we aan de hand van de LED-status al veel zeggen.',
      },
      {
        question: 'Repareren jullie ook laadpalen van andere installateurs?',
        answer:
          'Ja, wij werken merkoverstijgend en diagnosticeren ook systemen die wij niet zelf hebben geplaatst. Bij garantiegevallen begeleiden wij de claim bij de fabrikant.',
      },
      {
        question: 'Hoe vaak heeft een laadpunt onderhoud nodig?',
        answer:
          'Voor particuliere wandstations volstaat een controle bij storing of elke paar jaar. Zakelijke laadpunten en laadhoven adviseren wij jaarlijks, vanwege het intensievere gebruik en de beheerseisen.',
      },
      {
        question: 'Kunnen jullie mijn oude laadpaal vervangen?',
        answer:
          'Ja, wij vervangen het station en hergebruiken waar mogelijk het bestaande leidingwerk en de beveiliging, mits die aan de huidige eisen voldoet. Dat houdt de kosten laag.',
      },
    ],
  },
  'energieverbruik-analyseren-optimaliseren': {
    metaTitle: 'Energieverbruik analyseren | ElektRickificatie',
    metaDescription:
      'Inzicht in uw verbruik met gerichte metingen en een optimalisatieplan dat echt besparingen oplevert. Voor woningen en bedrijven. Plan analyse.',
    keywords:
      'energieverbruik analyseren, energieverbruik optimaliseren, verbruiksanalyse woning, stroomverbruik inzicht, energiebesparing elektricien',
    subheading:
      'Besparen begint bij weten: wat verbruikt u, wanneer en waarom? Wij meten uw verbruik per kring of apparaat, analyseren de patronen en leveren een optimalisatieplan met besparingen die u kunt aanrekenen, geen adviezen uit een model maar cijfers uit uw eigen installatie.',
    benefits: [
      'Metingen op basis van uw werkelijke verbruik',
      'Inzicht per kring, apparaat of afdeling',
      'Concreet optimalisatieplan met besparingscijfers',
      'Direct toepasbaar op tarieven en gewenste aanpassingen',
      'Geschikt voor woningen en zakelijke panden',
    ],
    sections: [
      {
        id: 'meting',
        heading: 'Hoe meten wij uw verbruik?',
        paragraphs: [
          'Wij plaatsen tijdelijke of vaste meetapparatuur op uw kringen of verdeelkasten en registreren over meerdere dagen of weken. Zo ziet u niet alleen hoeveel u verbruikt, maar vooral wanneer en waaraan.',
          'Bij bedrijven koppelen we desgewenst aan bestaande dataloggers of vermogensanalyzers voor een gedetailleerde analyse per afdeling.',
        ],
        bullets: [
          'Verbruik per kring of apparaat',
          'Piekbelasting en gebruikspatronen',
          'Sluipverbruik en onnodige continue lasten',
          'Vergelijking met vergelijkbare installaties',
        ],
      },
      {
        id: 'optimaliseren',
        heading: 'Van analyse naar besparing',
        paragraphs: [
          'De analyse levert een plan op met concrete maatregelen: sluipverbruik elimineren, verbruikers verplaatsen naar goedkope uren, onnodig continue draaiende apparatuur aanpassen of investeren in opslag en aansturing.',
          'Elke maatregel rekenen we door naar de besparing per jaar, zodat u op volgorde van rendement kunt investeren.',
        ],
      },
      {
        id: 'vervolgstappen',
        heading: 'Vervolg: realisatie en monitoring',
        paragraphs: [
          'Wilt u de maatregelen ook uitgevoerd hebben? Wij realiseren de aanpassingen in uw installatie en zetten desgewenst monitoring op waarmee u de besparing blijvend volgt.',
          'Zo blijft de analyse niet liggen in een rapport, maar levert die meetbare resultaten op.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang duurt een verbruiksanalyse?',
        answer:
          'De meetperiode loopt doorgaans één tot drie weken, afhankelijk van uw verbruikspatronen. Daarna ontvangt u het rapport met het optimalisatieplan.',
      },
      {
        question: 'Kan ik ook zien wat mijn zonnepanelen opleveren versus verbruiken?',
        answer:
          'Ja, met een energiemeter bij de meterkast registreren wij productie, eigen verbruik en teruglevering apart. Dat is juist de kern van de analyse als u zonnestroom heeft.',
      },
      {
        question: 'Wat levert een analyse gemiddeld op?',
        answer:
          'Dat verschilt sterk per situatie, maar sluipverbruik, verkeerd getimede verbruikers en onnodige pieken leveren bij vrijwel elke installatie besparingspotentieel op. De cijfers uit uw eigen meting zeggen meer dan een gemiddelde.',
      },
      {
        question: 'Is de analyse ook zinvol voor mijn bedrijf?',
        answer:
          'Zeker: voor bedrijven is verbruiksanalyse vaak de basis voor investeringen in opslag, load balancing of aansturing. Wij koppelen de analyse desgewenst aan een businesscase.',
      },
    ],
  },
  'slimme-energiemeters-meetapparatuur': {
    metaTitle: 'Slimme energiemeters en meetapparatuur | ElektRickificatie',
    metaDescription:
      'Energiemeters en meetvoorzieningen voor inzicht in uw verbruik, eigen productie of zakelijke rapportage. Geïnstalleerd en geconfigureerd. Plan montage.',
    keywords:
      'slimme energiemeter installeren, energiemonitoring meter, energiemeter plaatsen, meetapparatuur elektra, kWh-meter installeren elektricien',
    subheading:
      'Zonder meting geen inzicht: een slimme energiemeter of extra meetvoorziening laat u zien wat u verbruikt, produceert of teruglevert. Wij installeren en configureren energiemeters voor woningen, VvE\'s en bedrijven, gekoppeld aan uw monitoring of EMS.',
    benefits: [
      'Inzicht in verbruik, productie en teruglevering',
      'Koppeling met apps, dashboards of Home Assistant',
      'Losse meters per kring of afdeling mogelijk',
      'Geschikt voor zakelijke rapportage en vereisten',
      'Correct aangesloten volgens de norm',
    ],
    sections: [
      {
        id: 'welke-meters',
        heading: 'Welke meters zijn er mogelijk?',
        paragraphs: [
          'Naast de slimme meter van de netbeheerder zijn er losse energiemeters voor specifieke kringen, genestelde meters voor zonnepanelen of een laadpaal, en zakelijke vermogensmeters met protocolondersteuning voor uw energiemanagementsysteem.',
          'Wij adviseren welke meetpunten zinvol zijn voor uw doel: besparen, rapporteren of aansturen.',
        ],
        bullets: [
          'Losse kWh-meters per kring of apparaat',
          'Meetvoorziening voor PV en teruglevering',
          'Vermogensmeters met Modbus of vergelijkbaar protocol',
          'Meetpunten voor laadpalen en batterijsystemen',
        ],
      },
      {
        id: 'installatie-meters',
        heading: 'Installatie en configuratie',
        paragraphs: [
          'Wij monteren de meters in de meterkast of verdeelkast, leggen de meetleidingen correct aan en configureren de uitlezing naar uw app, dashboard of EMS-systeem.',
          'Voor zakelijke installaties zorgen we dat de meetwaarden in het juiste format beschikbaar komen voor uw rapportages.',
        ],
      },
      {
        id: 'toepassingen',
        heading: 'Waarvoor worden meters gebruikt?',
        paragraphs: [
          'Voor particulier inzicht in eigen verbruik, bij VvE\'s voor verdeling van energiekosten per unit, bij bedrijven voor rapportage en vermogensanalyse, en als basis voor EMS-systemen die op de cijfers sturen.',
          'Ook bij een laadpaal of thuisbatterij hoort correcte meting bij; zonder die data kan het systeem niet slim sturen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet de netbeheerder de slimme meter plaatsen?',
        answer:
          'De hoofdmeter van uw aansluiting hoort bij de netbeheerder. Losse energiemeters voor eigen meetpunten, zoals uw zonnepanelen of laadpaal, installeren wij zelf; die registreren alleen uw eigen verbruik.',
      },
      {
        question: 'Kan ik per kring zien wat ik verbruik?',
        answer:
          'Ja, met losse meters of een multi-kanaals meter leest u meerdere kringen apart uit. Dat geeft precies het inzicht dat u nodig heeft om gericht te besparen.',
      },
      {
        question: 'Werken de meters ook met Home Assistant?',
        answer:
          'Ja, de meeste gangbare meters hebben een protocol of uitlezing die met Home Assistant samenwerkt. Wij configureren die koppeling voor u.',
      },
      {
        question: 'Hoe nauwkeurig zijn losse energiemeters?',
        answer:
          'Goede A-merkmeters meten binnen een fractie van een procent, ruim nauwkeurig genoeg voor inzicht en aansturing. Voor facturering zijn soms gekalibreerde meters vereist; daar adviseren wij over.',
      },
    ],
  },
  'dynamische-energieaansturing': {
    metaTitle: 'Dynamische aansturing op uurtarieven | ElektRickificatie',
    metaDescription:
      'Uw verbruikers automatisch laten draaien op de goedkoopste uren van de dag. Aansturing van boiler, warmtepomp, batterij en laadpaal. Plan advies.',
    keywords:
      'dynamische energieaansturing, verbruik sturen op uurtarieven, slim draaien op dynamisch contract, boiler laten draaien goedkope uren, elektricien dynamische tarieven',
    subheading:
      'Een dynamisch energiecontract kent elk uur een andere prijs, maar wie zelf per uur moet schakelen haalt dat voordeel nauwelijks binnen. Wij koppelen uw verschuifbare verbruikers aan de actuele marktprijzen, zodat warm water, wassen, laden en koelen precies op de voordelige momenten gebeuren.',
    benefits: [
      'Marktprijzen bepalen automatisch uw schakelmomenten',
      'Geschikt voor warm water, wasprogramma’s, laden en koelen',
      'Werkt naast uw bestaande dynamische leverancier',
      'U behoudt zelf de regie met eigen grenzen en prioriteiten',
      'Uitleg en bijstelling bij oplevering inbegrepen',
    ],
    sections: [
      {
        id: 'werkwijze-aansturing',
        heading: 'Hoe wij uw verbruik aan de prijs koppelen',
        paragraphs: [
          'We inventariseren eerst welke verbruikers zich in tijd laten verschuiven: warm wateropwekking, droger, vaatwasser, laadsessies of een zwembadpomp. Daarna plaatsen we schakelmodules en een koppeling die elk uur de actuele marktprijs ophaalt.',
          'Vervolgens programmeren we de regels: welk apparaat mag verschuiven, binnen welke grenzen en met welke prioriteit. Uw economische voordeel staat daarin centraal, zonder dat comfort inleveren aan de orde komt.',
        ],
        bullets: [
          'Inventarisatie van verschuifbare verbruikers',
          'Schakelmodules en prijskoppeling geïnstalleerd',
          'Regels afgestemd op uw huishouden of bedrijf',
          'Testronde met de eerste tariefuren',
        ],
      },
      {
        id: 'grenzen',
        heading: 'Grenzen die comfort beschermen',
        paragraphs: [
          'Sparen op stroom mag nooit ten koste gaan van een warme douche of een volle accu op maandagochtend. Daarom werken alle regels met harde tijdsgrenzen en minimale niveaus: komt de prijs niet laag genoeg, dan draait het apparaat gewoon.',
          'Tijdens de oplevering lopen we die grenzen met u na en stellen ze bij op uw ritme, zodat de automatisering zich aan uw leven aanpast in plaats van andersom.',
        ],
      },
      {
        id: 'meten-van-resultaat',
        heading: 'Wat het u oplevert',
        paragraphs: [
          'Na enkele weken maken we de balans op: hoeveel verbruik is verplaatst en wat heeft dat in euro’s opgeleverd. Op basis daarvan finetunen we de regels bij apparaten die nog meer verschuiving toelaten.',
          'Groeit uw situatie mee, bijvoorbeeld met een batterij of warmtepomp erbij, dan breiden we het aansturingspakket stap voor stap uit.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Verschilt dit van een gewone thermostaat of timer?',
        answer:
          'Zeker: een timer werkt op vaste klokuren, terwijl deze aansturing elke ochtend opnieuw kijkt naar de échte prijzen van die dag. Bij extreem dure uren wordt verbruik juist overgeslagen of uitgesteld.',
      },
      {
        question: 'Welke apparaten kunnen meedoen?',
        answer:
          'Alles wat zijn werkdag mag verschuiven: boiler of warmwaterunit, wasmachine en droger via slimme stekkers, zwembadpomp, laadpaal en bij veel systemen ook de warmtepomp. Wij toetsen per apparaat wat veilig en zinvol is.',
      },
      {
        question: 'Moet mijn leverancier ergens aan meewerken?',
        answer:
          'Nee, wij lezen de publieke tariefinformatie van uw dynamische contract uit via een tussenkoppeling. Uw leverancier hoeft daarvoor niets te veranderen en u kunt gewoon tussentijds van contract wisselen.',
      },
      {
        question: 'Wat gebeurt er bij een internetstoring?',
        answer:
          'Verliest het systeem de prijsinformatie, dan schakelen de apparaten gewoon op hun normale momenten. Niets valt uit; er wordt alleen tijdelijk niet geoptimaliseerd totdat de verbinding terug is.',
      },
    ],
  },
  'aansluitcapaciteit-netcongestie': {
    metaTitle: 'Aansluitcapaciteit & netcongestie | ElektRickificatie',
    metaDescription:
      'Te weinig aansluitcapaciteit voor uw laadpaal, warmtepomp of productie? Wij analyseren, rekenen door en vinden de oplossing. Vraag adviesgesprek.',
    keywords:
      'netcongestie oplossing, aansluitcapaciteit vergroten, transportcapaciteit bedrijf, aansluiting verzwaren, capaciteitsprobleem elektricien',
    subheading:
      'Netcongestie en een volbelaste aansluiting houden groei tegen: geen laadpaal, geen warmtepomp, geen uitbreiding van productie. Wij analyseren uw situatie, rekenen de werkelijke capaciteit door en vinden de oplossing die bij u past, van slimme aansturing tot verzwaring.',
    benefits: [
      'Toetsing van uw werkelijke aansluitcapaciteit',
      'Advies over verzwaring en aanvraag bij de netbeheerder',
      'Alternatieven zoals load balancing en opslag',
      'Rekenwerk vooraf, zodat u weet wat mogelijk is',
      'Ook voor woningen met 1-fase aansluiting',
    ],
    sections: [
      {
        id: 'situatie',
        heading: 'Wat is uw werkelijke capaciteit?',
        paragraphs: [
          'De aansluitcapaciteit staat beschreven in uw aansluitovereenkomst, maar wat die in de praktijk betekent hangt af van uw verbruikspatroon. Vaak is er meer ruimte dan u denkt, omdat de pieken niet samenvallen; soms is er echt een tekort.',
          'Wij meten uw verbruik over een periode en rekenen door wat er bij past, zodat u weet of verzwaring nodig is of dat een slimme oplossing volstaat.',
        ],
        bullets: [
          'Verbruiksmeting over meerdere weken',
          'Analyse van piekmomenten en oorzaken',
          'Doorrekening van uw plannen bij de huidige capaciteit',
          'Advies over 1-fase naar 3-fase ombouw',
        ],
      },
      {
        id: 'verzwaring',
        heading: 'Verzwaring bij de netbeheerder',
        paragraphs: [
          'Is meer capaciteit nodig, dan loopt de aanvraag via de netbeheerder. Wij begeleiden die aanvraag, verzorgen de technische onderbouwing en realiseren de aanpassingen aan uw installatie die de verzwaring vraagt.',
          'Bij bedrijven kijken we ook naar flexibele transportcontracten en de vraag of batterijopslag de verzwaring kan uitstellen of voorkomen.',
        ],
      },
      {
        id: 'alternatieven',
        heading: 'Alternatieven zonder verzwaring',
        paragraphs: [
          'Met dynamic load balancing, een thuisbatterij of zakelijke BESS en slimme aansturing van verbruikers kunt u vaak binnen de bestaande capaciteit blijven. Dat is sneller en vaak goedkoper dan wachten op verzwaring.',
          'Wij rekenen de opties door en leggen de kosten en baten naast elkaar, zodat u een onderbouwde keuze maakt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang duurt een verzwaring van mijn aansluiting?',
        answer:
          'Dat hangt af van de netbeheerder en de beschikbare capaciteit in uw gebied; de wachttijden lopen op. Daarom adviseren wij eerst de slimme alternatieven, zodat u niet op een wachtlijst hoeft te blijven zitten.',
      },
      {
        question: 'Kan ik met een 1-fase aansluiting een laadpaal en warmtepomp hebben?',
        answer:
          'Vaak wel, mits met dynamic load balancing en slimme aansturing de pieken verdeeld worden. Wij rekenen door of dat bij uw verbruik past, of dat ombouw naar 3-fase verstandiger is.',
      },
      {
        question: 'Wat kost het om mijn aansluiting te verzwaren?',
        answer:
          'De kosten bestaan uit bijdragen van de netbeheerder en aanpassingen aan uw eigen installatie. Wij geven vooraf een overzicht van wat u kunt verwachten en welke aanpassingen wij daarbij verzorgen.',
      },
      {
        question: 'Helpt een batterij tegen netcongestie?',
        answer:
          'Ja, een batterij vangt pieken op en houdt u binnen uw transportcapaciteit, ook bij groei van uw verbruik of productie. Dat is voor veel bedrijven de snelste oplossing terwijl de netverzwaring op zich laat wachten.',
      },
    ],
  },
  'advies-elektrificatie-verduurzaming': {
    metaTitle: 'Advies elektrificatie en verduurzaming | ElektRickificatie',
    metaDescription:
      'Stap-voor-stap richting all-electric: wat kan mijn installatie aan, wat levert het op en wat is de juiste volgorde? Onafhankelijk advies. Plan gesprek.',
    keywords:
      'advies elektrificatie woning, verduurzaming advies elektricien, all-electric woning, stappenplan verduurzaming, elektrificatie plan elektricien',
    subheading:
      'Warmtepomp, laadpaal, zonnepanelen, thuisbatterij, inductie: elk onderdeel apart is te overzien, maar de volgorde en de samenhang bepalen of u er optimaal van profiteert. Wij geven onafhankelijk advies over uw elektrificatie, met een stappenplan dat bij uw woning en budget past.',
    benefits: [
      'Stappenplan in plaats van losse investeringen',
      'Onafhankelijk advies, wij installeren ook zelf',
      'Rekening houdend met uw aansluiting en kast',
      'Businesscase met realistische terugverdientijden',
      'Eén aanspreekpunt voor de uitvoering',
    ],
    sections: [
      {
        id: 'stappenplan',
        heading: 'Het stappenplan',
        paragraphs: [
          'We beginnen bij de basis: wat kan uw meterkast en aansluiting aan, en wat is de staat van uw installatie? Daarna volgen de stappen die het meeste rendement geven, in de volgorde die logisch is: eerst de installatie voorbereiden, dan investeren.',
          'Zo voorkomt u dat u twee keer betaalt, bijvoorbeeld een omvormer die vervangen moet worden zodra de batterij erbij komt.',
        ],
        bullets: [
          'Toetsing van meterkast, aansluiting en bedrading',
          'Prioritering van maatregelen op rendement',
          'Doorrekening van opties en volgordes',
          'Planning die met uw verbouwing of plannen meebeweegt',
        ],
      },
      {
        id: 'onafhankelijk',
        heading: 'Onafhankelijk maar praktisch',
        paragraphs: [
          'Wij verkopen geen apparaatjes met marge maar adviseren over het geheel, en dat mag breder zijn dan alleen elektra: isolatie en ventilatie bepalen mede hoeveel vermogen uw warmtepomp nodig heeft.',
          'Omdat wij zelf ook installeren, weet ons advies precies wat het in de praktijk kost en levert. En wilt u de uitvoering zelf organiseren, dan is het advies ook zonder opdracht bruikbaar.',
        ],
      },
      {
        id: 'uitvoering',
        heading: 'Van advies naar uitvoering',
        paragraphs: [
          'Kiest u voor uitvoering door ons, dan plannen we de stappen in zoals het stappenplan dat voorschrijft: eerst de meterkast, dan de zware verbruikers, daarna opslag en aansturing.',
          'Elke stap levert u een werkend en veilig resultaat op; u zit nooit halverwege met een installatie die niet af is.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waarom een stappenplan in plaats van alles tegelijk?',
        answer:
          'Omdat de volgorde veel geld bespaart: een omvormer die te klein is voor een latere batterij, een kast die opnieuw moet als de warmtepomp erbij komt. Met een plan koopt u elk onderdeel maar één keer.',
      },
      {
        question: 'Adviseert jullie ook over isolatie en verwarming?',
        answer:
          'Wij adviseren over de elektrotechnische kant van verduurzaming en benoemen eerlijk waar andere vakmensen aan te pas komen. Waar nodig werken we samen met uw aannemer of installateur verwarming.',
      },
      {
        question: 'Wat kost zo\'n adviestraject?',
        answer:
          'Dat hangt af van de omvang van uw situatie en plannen. Wij noemen vooraf het tarief voor het adviesgesprek en de doorrekening, zodat u weet waar u aan toe bent.',
      },
      {
        question: 'Kan ik het advies ook zonder uitvoering gebruiken?',
        answer:
          'Ja, het rapport is geschreven om zelfstandig bruikbaar te zijn, inclusief cijfers en volgorde. Wilt u later alsnog dat wij een stap uitvoeren, dan staat dat plan klaar.',
      },
    ],
  },
  'buitenstopcontacten-aanleggen': {
    metaTitle: 'Buitenstopcontacten aanleggen | ElektRickificatie',
    metaDescription:
      'Vochtdichte stopcontacten voor tuin, terras, oprit of schuur: veilig aangelegd met aardlek en juiste kabels. Ook elektrisch tuin wielding. Vraag offerte.',
    keywords:
      'buitenstopcontact plaatsen, stopcontact tuin aanleggen, wandcontactdoos buiten, buiten elektra aanleggen, elektricien buitenstopcontact',
    subheading:
      'Een elektrische grasmaaier, tuinverlichting, kerstverlichting of een boiler in de schuur: zonder buitenstopcontact wordt het een tokketwerkerij van verlengsnoeren door een open raam. Wij leggen veilige, vochtwerende buitencontacten aan waar u ze nodig heeft.',
    benefits: [
      'Vochtdichte contactdozen met deksel',
      'Veilig op een correcte aardlek beveiligd',
      'Leidingwerk buiten of ondergronds correct aangelegd',
      'Ook in schuur, carport en tuinhuis',
      'Kan gecombineerd met tuinverlichting',
    ],
    sections: [
      {
        id: 'plaatsing',
        heading: 'Waar heeft u stroom nodig?',
        paragraphs: [
          'Bij het terras, bij de oprit voor een laadpunt van een fiets of maaier, in de schuur voor gereedschap, of bij de vijver voor pomp en verlichting. Elke locatie vraagt een eigen route en uitvoering.',
          'Wij lopen samen met u de tuin of het terrein rond en bepalen de beste plekken en de netste route voor het leidingwerk: ondergronds in beschermbuis, via de gevel of in een kabelgoot.',
        ],
        bullets: [
          'Terras, balkon en overdekte plekken',
          'Schuur, garage en tuinhuis',
          'Vijverpomp en tuinberegening',
          'Oprit voor acculaders en gereedschap',
        ],
      },
      {
        id: 'veiligheid',
        heading: 'Veiligheid buiten komt eerst',
        paragraphs: [
          'Buiten wordt een contactdoos blootgesteld aan regen, vorst en vocht. Wij gebruiken uitsluitend vochtwerende dozen met deksel, beveiligen de kring met een aardlekschakelaar en leggen ondergrondse kabels op de juiste diepte in beschermbuis.',
          'Zo kunt u veilig elektrisch werken in de tuin, zonder risico op kortsluiting of schokken.',
        ],
      },
      {
        id: 'uitbreiding',
        heading: 'Mee laten groeien met uw tuin',
        paragraphs: [
          'Bent u van plan later tuinverlichting, een elektrische poort of een extra schuur te plaatsen? Dan leggen wij de leiding meteen ruimer aan, zodat uitbreiden later zonder graafwerk kan.',
          'Een kleine voorbereiding nu scheelt u een tweede traject met breekwerk later.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Welke stopcontacten zijn geschikt voor buiten?',
        answer:
          'Vochtdichte wandcontactdozen met veer- of schroefdeksel, minimaal IP44, en bij blootstelling aan weer en wind liever IP55. Wij gebruiken uitsluitend uitvoeringen die daar voldoen.',
      },
      {
        question: 'Kan ik zelf een verlengsnoer gebruiken als alternatief?',
        answer:
          'Voor incidenteel gebruik kan het, maar permanent buiten is een verlengsnoer niet veilig: het is niet vochtdicht, slijt en wordt een struikelgevaar. Een aangelegde buitencontactdoos is de duurzame en veilige oplossing.',
      },
      {
        question: 'Hoe diep moet de kabel ondergronds?',
        answer:
          'Voor eigen terrein geldt doorgaans een minimale diepte van 50 cm in beschermbuis; bij kruisingen of belaste zones is meer diepte nodig. Wij leggen het leidingwerk normconform aan.',
      },
      {
        question: 'Kan het buitencontact ook geschakeld zijn vanuit huis?',
        answer:
          'Ja, met een wisselschakeling of slimme schakelaar bedient u het buitencontact vanuit huis of via uw telefoon. Dat is handig voor verlichting of pompinstallaties.',
      },
    ],
  },
  'slimme-schakelingen-automatiseringen': {
    metaTitle: 'Slimme schakelingen en automatisering | ElektRickificatie',
    metaDescription:
      'Lampen, gordijnen, ventilatie en apparatuur automatisch laten schakelen op tijd, aanwezigheid of zonnestroom. Wij realiseren het in uw huis. Plan advies.',
    keywords:
      'slimme schakelingen, automatisering verlichting, schakelen op aanwezigheid, gordijnen automatisch, domotica automatisering elektricien',
    subheading:
      'Waarom zelf schakelen als uw huis het ook kan? Slimme schakelingen laten verlichting, verduistering, ventilatie en apparatuur automatisch werken op tijd, aanwezigheid, lichtniveau of zonnestroom. Wij realiseren die automatiseringen in uw woning of pand.',
    benefits: [
      'Automatisch schakelen op tijd, aanwezigheid of licht',
      'Koppeling met verlichting, gordijnen en ventilatie',
      'Werkt met bestaande of nieuwe bedrading',
      'Integratie met Home Assistant of uw domoticaplatform',
      'Comfort en verbruikswinst tegelijk',
    ],
    sections: [
      {
        id: 'mogelijkheden-slim',
        heading: 'Wat kunt u automatiseren?',
        paragraphs: [
          'Denk aan verlichting die aangaat als u binnenkomt en uitgaat als de kamer leeg raakt, gordijnen die sluiten bij zonsondergang, ventilatie die draait op vochtigheid, of apparatuur die alleen draait als de zonnestroom het toelaat.',
          'Ook scènes voor filmavond, werk of aanwezigheid op vakantie horen erbij, bediend vanaf de muur of uw telefoon.',
        ],
        bullets: [
          'Verlichting op aanwezigheid of schemering',
          'Verduistering en gordijnen automatisch',
          'Ventilatie op vochtigheid of CO2',
          'Verbruikers aansturen op zonnestroom of tarief',
        ],
      },
      {
        id: 'techniek',
        heading: 'Met of zonder nieuwe bedrading',
        paragraphs: [
          'Sommige automatiseringen zijn mogelijk met uw bestaande bedrading door slimme schakelaars in de doos te plaatsen. Voor uitgebreidere oplossingen leggen wij extra leidingwerk of communicatie aan.',
          'Wij adviseren wat in uw situatie het beste werkt: radiofrequent, bedraad of een combinatie, met oog op betrouwbaarheid en uitbreidbaarheid.',
        ],
      },
      {
        id: 'bediening',
        heading: 'Bediening zoals u wilt',
        paragraphs: [
          'Automatisch betekent niet dat u de controle verliest: alles blijft handmatig te bedienen vanaf de muur, met afstandsbediening of via uw telefoon. De automatisering is een hulp, geen dwang.',
          'Wij leggen uit hoe elke scène en regel werkt en passen alles aan op uw gewoonten.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet ik al domotica hebben om te beginnen?',
        answer:
          'Nee, u kunt starten met één schakeling, bijvoorbeeld verlichting in de hal op aanwezigheid. Uitbreiden gaat daarna stap voor stap, in uw eigen tempo.',
      },
      {
        question: 'Werken slimme schakelaars ook zonder internet?',
        answer:
          'De meeste basisfuncties, zoals schakelen op aanwezigheid of tijd, draaien lokaal en blijven werken zonder internet. Alleen externe bediening en meldingen vragen een verbinding.',
      },
      {
        question: 'Kan ik bestaande schakelaars behouden?',
        answer:
          'Vaak wel: slimme modules achter uw bestaande schakelaars houden het vertrouwde look en feel, met de automatisering eromheen. Wij toetsen wat er bij uw materiaal mogelijk is.',
      },
      {
        question: 'Kan de automatisering koppelen met mijn zonnepanelen?',
        answer:
          'Ja, met een energiemeter of integratie met uw omvormer laat de automatisering verbruikers draaien op het moment dat uw zonnestroom het toelaat. Dat verhoogt uw eigen verbruik en bespaart op de rekening.',
      },
    ],
  },
  'rook-koolmonoxidemelders-installeren': {
    metaTitle: 'Bedrade rook- en koolmonoxidemelders | ElektRickificatie',
    metaDescription:
      'Bedrade rook- en CO-melders die nooit batterijproblemen geven, gekoppeld aan uw installatie. Veilig volgens de norm. Plan uw installatie.',
    keywords:
      'bedrade rookmelder installeren, koolmonoxidemelder plaatsen, rookmelders koppelen, brandbeveiliging woning, CO-melder elektricien',
    subheading:
      'Losse rookmelders op batterij hebben één zwakte: de batterij. Bedrade melders staan altijd aan, zijn aan elkaar gekoppeld en geven bij alarm overal in huis tegelijk geluid. Wij installeren bedrade rook- en koolmonoxidemelders volgens de norm.',
    benefits: [
      'Geen batterijvervanging of piepjes om 3 uur nachts',
      'Gekoppeld: alarm in de hele woning tegelijk',
      'Correcte plaatsing volgens de richtlijnen',
      'Ook koolmonoxidemelders bij gastoestellen',
      'Koppeling met domotica of buitensirene mogelijk',
    ],
    sections: [
      {
        id: 'plaatsing',
        heading: 'Waar horen melders te hangen?',
        paragraphs: [
          'In elke woning horen rookmelders op elke verdieping, in de gang of vluchtroute en bij risicovolle ruimtes zoals de keuken of meterkast. Koolmonoxidemelders horen bij ruimtes met gastoestellen, zoals de keuken met geiser of de ruimte met een HR-ketel.',
          'Wij bepalen samen met u de juiste plekken en monteren de melders op de juiste hoogte en afstand, volgens de richtlijnen.',
        ],
        bullets: [
          'Elke verdieping minimaal één rookmelder',
          'Vluchtroute en gang gedekt',
          'CO-melders bij gastoestellen en garage',
          'Keukenmelder die niet vals alarmeert',
        ],
      },
      {
        id: 'bedraad',
        heading: 'Waarom bedraad?',
        paragraphs: [
          'Bedrade melders worden gevoed vanuit de installatie en hebben geen batterij die op kan; een reservespanningsbron zorgt dat ze ook bij stroomuitval blijven werken. Alle melders zijn met elkaar gekoppeld: gaat er één af, dan klinkt het alarm overal.',
          'Dat is veiliger en onderhoudsarm, en het is de standaard voor nieuwe woningen en verbouwingen.',
        ],
      },
      {
        id: 'koppeling',
        heading: 'Uitbreiden met domotica',
        paragraphs: [
          'Wilt u dat uw slimme woning reageert op alarm, bijvoorbeeld verlichting aan, deur open of een melding op uw telefoon? Dat kan met een koppeling naar uw domoticaplatform.',
          'Ook een buitensirene of koppeling met een beveiligingssysteem behoort tot de mogelijkheden.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Zijn rookmelders verplicht in Nederland?',
        answer:
          'Sinds 2023 zijn rookmelders in alle woningen verplicht, minimaal op elke verdieping in de vluchtroute. Voor nieuwbouw gelden strengere eisen, vaak met bedrade systemen.',
      },
      {
        question: 'Waar plaats ik een koolmonoxidemelder?',
        answer:
          'In de ruimte waar het gastoestel staat of vlakbij, meestal op ademhoogte, want CO mengt zich met de lucht. Wij bepalen de juiste plek volgens de richtlijnen van fabrikant en norm.',
      },
      {
        question: 'Hoe vaak moet een melder vervangen worden?',
        answer:
          'Bedrade melders gaan doorgaans 10 jaar mee; daarna vervangen wij ze periodiek, vaak gekoppeld aan een onderhoudsbezoek. Losse batterijmelders vragen jaarlijks vervanging van de batterij.',
      },
      {
        question: 'Kunnen jullie ook melders in bedrijfsruimtes plaatsen?',
        answer:
          'Ja, voor bedrijfspanden en gemeenschappelijke ruimtes installeren wij bedrade systemen die aansluiten op de bestaande brandmeldinstallatie of die als zelfstandig systeem werken.',
      },
    ],
  },
  'camerabeveiliging-intercom-deurbel': {
    metaTitle: 'Camerabeveiliging, intercom en deurbel | ElektRickificatie',
    metaDescription:
      'Camera\'s, videodeurbel of intercom plaatsen? Vakkundig aangelegd, correct geconfigureerd en privacybewust ingesteld. Vraag vandaag nog een offerte.',
    keywords:
      'camerabeveiliging plaatsen, videodeurbel installeren, intercom aanleggen, security camera woning, camerabeveiliging elektricien Maasbommel',
    subheading:
      'Wie aan de deur staat, wat er rond uw huis gebeurt en of alles in orde is als u weg bent: camerabeveiliging, videodeurbel en intercom geven u dat overzicht. Wij leggen de bekabeling aan, monteren de apparatuur en configureren alles correct en privacybewust.',
    benefits: [
      'Bedraad waar het kan, voor betrouwbaarheid',
      'Beelden lokaal opgeslagen, geen verplichte cloud',
      'Correct geconfigureerd binnen privacyregels',
      'Koppeling met domotica of meldingsdienst mogelijk',
      'Ook intercom en toegangscontrole',
    ],
    sections: [
      {
        id: 'cameras',
        heading: 'Camera\\\'s op de juiste plekken',
        paragraphs: [
          'Een camera aan de oprit, bij de achteringang of gericht op de tuin bedekken de meeste situaties. Wij bepalen samen met u de juiste posities, leggen de bekabeling (UTP of voeding) netjes aan en monteren de camera\'s strak uitgelijnd.',
          'Waar bedrading lastig is, werken wij met goede draadloze uitvoeringen; waar het kan, kiezen wij voor bedraad om betrouwbaarheid en beeldkwaliteit te garanderen.',
        ],
        bullets: [
          'IP-camera\'s met nachtzicht en bewegingsdetectie',
          'Videodeurbel met spraak op uw telefoon',
          'Ook camera\'s in bedrijfsomgeving',
          'Beeldopslag lokaal of privé-cloud',
        ],
      },
      {
        id: 'intercom',
        heading: 'Intercom en deurbel',
        paragraphs: [
          'Met een intercom of videodeurbel ziet en spreekt u bezoekers voordat u opendoet, waar u ook bent. Wij vervangen of upgraden uw bestaande deurbelinstallatie en configureren de app op uw telefoon.',
          'Bij meerdere bewoners of een bedrijf realiseren wij ook meerdere belpunten en toegangscontrole.',
        ],
      },
      {
        id: 'privacy',
        heading: 'Privacybewust ingesteld',
        paragraphs: [
          'Camera\'s mogen niet zomaar in de openbare ruimte of op het terrein van buren gericht staan. Wij richten de camera\'s correct in, stellen bewegingszones in die niet op andermans terrein vallen en adviseren over de vereisten zoals informeren.',
          'Uw beelden slaan wij bij voorkeur lokaal op, met voldoende opslag voor de periode die u wilt terugkijken.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Mag ik mijn openbare stoep filmen?',
        answer:
          'Beperkt: de camera mag de eigenaar of een openbare ruimte waar u bezoekers verwacht filmen, maar niet structureel het openbare verkeer. Wij richten de camera\'s zo in dat u binnen de regels blijft.',
      },
      {
        question: 'Werkt de videodeurbel ook als ik niet thuis ben?',
        answer:
          'Ja, met de app ziet en spreekt u bezoekers waar u ook bent, mits de installatie met uw netwerk verbonden is. Wij configureren dat volledig voor u.',
      },
      {
        question: 'Kan ik beelden zonder abonnement opslaan?',
        answer:
          'Ja, met een lokaal opslagpunt zoals een NVR of een netwerkschijf slaat u beelden op zonder maandelijkse kosten. Dat is bovendien privacyvriendelijker dan een cloud-oplossing.',
      },
      {
        question: 'Kan de beveiliging koppelen met Home Assistant?',
        answer:
          'Ja, veel gangbare IP-camera\'s en deurbellen integreren met Home Assistant. Wij configureren die koppeling, met bijvoorbeeld meldingen of automatische verlichting bij beweging.',
      },
    ],
  },
  'utp-bekabeling-netwerkaansluitingen': {
    metaTitle: 'UTP-bekabeling en netwerkaansluitingen | ElektRickificatie',
    metaDescription:
      'Bedraad internet voor werk, streaming en camera\\\'s: UTP-bekabeling en netwerkdozen vakkundig aangelegd en getest. Vraag vandaag nog een offerte.',
    keywords:
      'UTP bekabeling aanleggen, netwerkdoos plaatsen, bedraad internet woning, ethernet installeren, netwerkbekabeling elektricien',
    subheading:
      'Wi-Fi is handig, maar bedraad is betrouwbaar: geen storingen, hogere snelheden en stabiele verbindingen voor werken, streamen, gamen of camera\\\'s. Wij leggen UTP-bekabeling aan van uw netwerkkast naar de plekken waar u een vaste aansluiting wilt.',
    benefits: [
      'Stabiele en snelle verbinding per aansluitpunt',
      'Nette leidingvoering en nette inbouwdozen',
      'Patching en labeling in de netwerkkast',
      'PoE voor camera\\\'s en access points mogelijk',
      'Getest per aansluitpunt',
    ],
    sections: [
      {
        id: 'waarom-utp',
        heading: 'Waarom bedraad boven Wi-Fi?',
        paragraphs: [
          'Wi-Fi deelt de lucht met de buren, uw apparaten en allerlei storingen. Voor taken waar het aan komt, werken vanuit huis, streams in hoge resolutie, camera\\\'s of games, is een bedrade aansluiting merkbaar stabieler en sneller.',
          'Met een goede UTP-infrastructuur heeft u op elk gewenst punt een vaste aansluiting, en uw Wi-Fi wordt beter omdat er minder apparaten op de lucht concurreren.',
        ],
        bullets: [
          'Werkplek met vaste verbinding',
          'Smart-tv, decoder en gameconsole',
          'IP-camera\\\'s en access points via PoE',
          'Netwerkopslag en thuisserver',
        ],
      },
      {
        id: 'aanleg-utp',
        heading: 'Hoe leggen wij het aan?',
        paragraphs: [
          'Wij bepalen samen met u de aansluitpunten, kiezen het netste route vanaf uw meterkast of netwerkkast en trekken de kabels via muurgoten, plintkanalen of bestaande leidingbuizen.',
          'In de netwerkkast patchen we alles overzichtelijk op een paneel, met labeling per aansluitpunt. Elke doos wordt getest op doorverbinding en snelheid.',
        ],
      },
      {
        id: 'poen-uitbreiding',
        heading: 'PoE en uitbreidingen',
        paragraphs: [
          'Met Power over Ethernet (PoE) voedt de netwerkkabel zelf uw camera\\\'s, access points of intercom, zonder aparte voeding. Wij adviseren over de juiste switch en configureren alles.',
          'Wilt u later uitbreiden naar meer aansluitpunten of een compleet cameranetwerk? Dan leggen we de basis ruimer aan.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Welke UTP-categorie heb ik nodig?',
        answer:
          'Voor gangbaar gebruik thuis is Cat6 een goede keuze, met marge voor hogere snelheden. Voor zakelijke of zware toepassingen adviseren wij Cat6a of hoger; wij stemmen het af op uw situatie.',
      },
      {
        question: 'Kunnen jullie bekabeling aanleggen zonder breekwerk?',
        answer:
          'Vaak wel, via muurgoten, plintkanalen, kabelgoten of bestaande leidingbuizen. Is breekwerk onvermijdelijk, dan herstellen wij het stucwerk netjes.',
      },
      {
        question: 'Waar moet de netwerkkast komen?',
        answer:
          'Meestal bij de meterkast of op een centrale plek in huis. Wij adviseren over de locatie, de stroomvoorziening en de koeling van de apparatuur.',
      },
      {
        question: 'Werkt mijn Wi-Fi beter met UTP-bekabeling?',
        answer:
          'Ja, indirect: met bedrade aansluitpunten voor zware apparaten blijft er meer luchtruimte over voor mobiele apparaten. Met access points via PoE verbetert bovendien de dekking van uw Wi-Fi.',
      },
    ],
  },
  'besturingskasten-installeren-aanpassen': {
    metaTitle: 'Besturingskasten installeren | ElektRickificatie',
    metaDescription:
      'Besturingskasten gebouwd en aangepast voor machines en installaties. Overzichtelijke bedrading, klemmerken en documentatie. Vraag uw offerte.',
    keywords:
      'besturingskast bouwen, besturingskast installeren, stuurkast aanpassen, electrische besturing kast, industriële besturingskast elektricien',
    subheading:
      'De besturingskast is het zenuwcentrum van uw machine of installatie: daar komen motoren, sensoren, beveiligingen en aansturing samen. Wij bouwen, monteren en passen besturingskasten aan, met overzichtelijke bedrading, correcte klemmerken en complete documentatie.',
    benefits: [
      'Kastontwerp passend bij uw machine of proces',
      'Overzichtelijke bedrading en klemmerken',
      'Correcte scheiding van vermogen en besturing',
      'Complete schema\'s en labeling meegeleverd',
      'Ook aanpassing van bestaande kasten',
    ],
    sections: [
      {
        id: 'nieuwe-kast',
        heading: 'Nieuwe besturingskasten bouwen',
        paragraphs: [
          'Van een eenvoudige stuurkast voor één machine tot een verdeelkast met motorafrierschakelaars, frequentieregelaars en PLC: wij bouwen de kast volgens uw specificaties of samen met u ontworpen. Componenten van gangbare fabrikanten, zodanig dat onderhoud later eenvoudig blijft.',
          'Elke kast wordt in onze werkplaats voorgemonteerd en getest, zodat de inbouw op locatie snel en voorspelbaar verloopt.',
        ],
        bullets: [
          'Motor- en machinebeveiliging correct gedimensioneerd',
          'Scheiding van vermogen en besturingsspanning',
          'Klemmerken en aderlabels overal aangebracht',
          'Testrapport van de kast vóór inbouw',
        ],
      },
      {
        id: 'aanpassen',
        heading: 'Bestaande kasten aanpassen',
        paragraphs: [
          'Een machine krijgt een extra functie, een veiligheidsschakelaar erbij of een nieuwe aansturing: bestaande kasten passen wij aan, met respect voor wat er al staat. We documenteren de wijzigingen zodat de schema\'s actueel blijven.',
          'Bij kasten die te vol, te oud of onveilig zijn geworden adviseren we eerlijk over herbouw in plaats van opnieuw plakken.',
        ],
      },
      {
        id: 'documentatie',
        heading: 'Documentatie die blijft',
        paragraphs: [
          'Bij elke kast hoort een schema, een klemmenlijst en een onderdelenlijst. Wij leveren die compleet en actueel, zodat uw eigen monteurs of een andere partij later door kan werken zonder te raden.',
          'Voor bedrijven met meerdere kasten houden we desgewenst het complete schemaarchief bij.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Bouwen jullie kasten voor elke machine?',
        answer:
          'Wij bouwen kasten voor machines, installaties en processen in de meeste sectoren, van eenvoudige motorsturingen tot kasten met PLC en frequentieregelaars. Voor specifieke branche-eisen overleggen we vooraf wat er nodig is.',
      },
      {
        question: 'Kunnen jullie kasten van een ander merk aanpassen?',
        answer:
          'Ja, wij passen bestaande kasten aan ongeacht wie ze heeft gebouwd, mits de onderdelen toegankelijk en veilig zijn. Bij twijfel doen we eerst een inventarisatie met advies.',
      },
      {
        question: 'Leveren jullie ook schema\'s bij een aangepaste kast?',
        answer:
          'Altijd. Actuele schema\'s zijn niet alleen handig, maar ook vereist voor veilig werken aan de installatie. Wij leveren ze digitaal en geprint mee.',
      },
      {
        question: 'Hoe lang duurt het bouwen van een besturingskast?',
        answer:
          'Een eenvoudige kast is binnen enkele dagen klaar; grotere kasten met PLC en testen vragen meer tijd. Wij geven vooraf een planning, inclusief de inbouw op locatie.',
      },
    ],
  },
  'plc-besturingstechniek': {
    metaTitle: 'PLC-besturingstechniek programmeren | ElektRickificatie',
    metaDescription:
      'PLC-programmering en besturingstechniek voor machines en processen: programmeren, aanpassen en in bedrijf stellen door ervaren technici. Vraag advies.',
    keywords:
      'PLC programmeren, besturingstechniek machine, PLC engineer, Siemens Allen-Bradley programmering, industriële besturing elektricien',
    subheading:
      'De PLC bepaalt hoe uw machine of proces draait, en een goede besturing maakt het verschil tussen stilstand en continuïteit. Wij programmeren en configureren PLC\'s van gangbare merken, passen bestaande programma\'s aan en stellen installaties in bedrijf.',
    benefits: [
      'PLC-programmering bij Siemens, Allen-Bradley en meer',
      'Aanpassing van bestaande programma\'s en logica',
      'HMI-schermen ontworpen op uw operators',
      'Inbedrijfstelling op locatie, samen met uw mensen',
      'Gedocumenteerde programma\'s met uitleg',
    ],
    sections: [
      {
        id: 'programmeren',
        heading: 'Programmeren en aanpassen',
        paragraphs: [
          'Nieuwe machines die een besturing nodig hebben, bestaande installaties waar een functie bij komt, of een programma dat niet meer klopt met de werkelijkheid: wij schrijven of passen de PLC-logica aan, in de programmeeromgeving van uw merk.',
          'Wij lezen bestaande programma\'s uit, begrijpen wat er staat en documenteren wat we wijzigen, zodat uw installatie niet afhankelijk raakt van één persoon.',
        ],
        bullets: [
          'Logica voor motoren, ventielen en sequenties',
          'Veiligheidsketens correct in de besturing',
          'Communicatie met sensoren en bovenliggende systemen',
          'Back-up van programma vóór elke wijziging',
        ],
      },
      {
        id: 'hmi',
        heading: 'Bediening via HMI-schermen',
        paragraphs: [
          'Een goed HMI-scherm maakt een machine werkbaar voor uw operators: duidelijke statussen, logische meldingen en bediening die snapt. Wij ontwerpen en bouwen de schermen die bij uw proces passen.',
          'Ook alarmhandling en logging richten we in, zodat u ziet wat er gebeurt is als er iets misgaat.',
        ],
      },
      {
        id: 'inbedrijfstelling-plc',
        heading: 'Inbedrijfstelling op locatie',
        paragraphs: [
          'De echte test gebeurt op locatie: bij uw machine, met uw mensen. Wij stellen de besturing in bedrijf, testen elke stap van het proces en stellen de parameters af tot alles zoals bedoeld loopt.',
          'Uw operators krijgen instructie, en u ontvangt de gedocumenteerde programma\'s en een korte handleiding.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Welke PLC-merken ondersteunen jullie?',
        answer:
          'Wij werken met de gangbare merken zoals Siemens, Allen-Bradley, Schneider, Omron en Mitsubishi, en met open platforms waar dat zinvol is. Voor elk project kiezen we wat het beste past.',
      },
      {
        question: 'Kunnen jullie een oud programma van een andere partij overnemen?',
        answer:
          'In de meeste gevallen wel, mits we toegang hebben tot het programma en de documentatie. Is die er niet, dan lezen we de logica uit en bouwen we die gestructureerd opnieuw op.',
      },
      {
        question: 'Wat kost PLC-programmering?',
        answer:
          'Dat hangt af van de omvang van de logica, het aantal componenten en de inbedrijfstelling. Wij geven vooraf een heldere inschatting per onderdeel.',
      },
      {
        question: 'Kunnen jullie ook op afstand ondersteunen?',
        answer:
          'Ja, bij veel installaties is een beveiligde externe verbinding mogelijk. Daarmee diagnosticeren en passen we programma\'s aan zonder bezoek, wat tijd en stilstand bespaart.',
      },
    ],
  },
  'industriele-communicatie-bussystemen': {
    metaTitle: 'Industriële bussystemen aanleggen | ElektRickificatie',
    metaDescription:
      'Modbus, Profibus, Profinet of IO-Link: wij leggen industriële communicatienetwerken aan, configureren ze en lossen storingen op. Vraag advies.',
    keywords:
      'industriële bussystemen, Modbus TCP configureren, Profinet installatie, Profibus storing, communicatie netwerk machine elektricien',
    subheading:
      'Machines, sensoren, regelaars en bovenliggende systemen moeten met elkaar praten; zonder goede communicatie staat uw proces stil. Wij leggen industriële communicatienetwerken aan, configureren bussystemen als Modbus, Profibus en Profinet en lossen communicatiestoringen op.',
    benefits: [
      'Aanleg van bus- en netwerkbekabeling in uw bedrijf',
      'Configuratie van Modbus, Profibus, Profinet en IO-Link',
      'Diagnose bij communicatiestoringen en uitval',
      'Koppeling tussen machine en bovenliggende systemen',
      'Gedocumenteerde netwerkopbouw',
    ],
    sections: [
      {
        id: 'aanleg-bus',
        heading: 'Aanleg van communicatie-infrastructuur',
        paragraphs: [
          'Wij leggen de bus- en netwerkbekabeling aan tussen uw kasten, machines en besturingscomponenten, met aandacht voor scheiding van vermogen en communicatie, juiste kabeltypen en correcte afsluiting van de bus.',
          'Bij nieuwe machines of uitbreidingen zorgen we dat de infrastructuur meegroeit, met reserveleidingen en een logische kastindeling.',
        ],
        bullets: [
          'Busbekabeling correct getypeerd en afgesloten',
          'Netwerkinfrastructuur met switches en patching',
          'Scheiding van vermogen en dataverkeer',
          'Reserveruimte voor latere uitbreiding',
        ],
      },
      {
        id: 'configureren-bus',
        heading: 'Configureren en koppelen',
        paragraphs: [
          'Elk deelnemend component heeft een adres, een profiel en parameters die kloppen moeten. Wij configureren de componenten, stellen de communicatie in en testen de complete keten van sensor tot besturing.',
          'Bij koppelingen met bovenliggende systemen, zoals een SCADA-omgeving of een productiesysteem, werken we samen met uw leverancier of IT-partij.',
        ],
      },
      {
        id: 'storing-bus',
        heading: 'Communicatiestoringen oplossen',
        paragraphs: [
          'Treffende foutmeldingen, apparaten die regelmatig uit de verbinding vallen of een bus die incidenteel uitvalt: de oorzaak zit vaak in bekabeling, afsluiting, aarding of een enkel defect component.',
          'Wij diagnosticeren met de juiste meet- en analyseapparatuur en herstellen de communicatie structureel, niet symptomatisch.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Welke bussystemen ondersteunen jullie?',
        answer:
          'Wij werken met Modbus RTU en TCP, Profibus, Profinet, IO-Link en de gangbare fabrikantvarianten. Voor elk project kiezen we het systeem dat bij uw machines en besturing past.',
      },
      {
        question: 'Mijn machine verliest regelmatig de verbinding, wat kan het zijn?',
        answer:
          'Vaak een afsuitingsprobleem, een beschadigde kabel, interferentie van vermogen naast data, of één component dat uit de pas loopt. Met een busscanner zien we meestal snel waar het zit.',
      },
      {
        question: 'Kunnen jullie oude Profibus koppelen aan modern Profinet?',
        answer:
          'Ja, met gateway-oplossingen laten we oude en nieuwe systemen samenwerken. Dat maakt een gefaseerde modernisering mogelijk zonder alles tegelijk te vervangen.',
      },
      {
        question: 'Documenteren jullie ook de netwerkopbouw?',
        answer:
          'Ja, wij leveren een overzicht van adressen, componenten en bekabeling. Dat is goud waard bij latere storingen of uitbreidingen.',
      },
    ],
  },
  'ac-dc-installaties-industrieel': {
    metaTitle: 'AC- en DC-installaties industrieel | ElektRickificatie',
    metaDescription:
      'Zware AC- en DC-installaties voor motoren, machinerij en productieprocessen: berekening, aanleg en beveiliging door specialisten. Vraag advies.',
    keywords:
      'AC DC installatie industrieel, krachtstroom machines, motorsturing industrie, gelijkstroom installatie bedrijf, industriële elektrotechniek',
    subheading:
      'Zware motoren, gelijkrichters, hefwerktuigen en productieprocessen lopen op AC- en DC-installaties met eigen eisen aan beveiliging, kabels en schakelingen. Wij ontwerpen, leggen aan en onderhouden die installaties, met oog voor continuïteit van uw productie.',
    benefits: [
      'Correct gedimensioneerd voor uw motoren en processen',
      'Beveiliging passend bij aanloopstromen en belasting',
      'Motorsturingen en frequentieregelaars geïntegreerd',
      'Werken in fasen rond uw productieplanning',
      'Onderhoud en storingsdienst uit één hand',
    ],
    sections: [
      {
        id: 'ontwerp-ac-dc',
        heading: 'Ontwerp en berekening',
        paragraphs: [
          'Elke zware installatie begint met rekenwerk: welke stromen lopen er, welke aanloopstromen zijn te verwachten, welke kabeldikten en beveiligingen horen daarbij? Wij rekenen het uit en ontwerpen de installatie die daarbij past.',
          'Ook de wisselwerking met de netvoeding nemen we mee: een zware motorstart mag uw overige installatie niet storen.',
        ],
        bullets: [
          'Belastingberekening en kabeldimensionering',
          'Beveiliging passend bij aanloop en korte sluiting',
          'Frequentieregelaars en softstarters geïntegreerd',
          'DC-installaties voor gelijkrichters en specifieke processen',
        ],
      },
      {
        id: 'aanleg-industrieel',
        heading: 'Aanleg en montage',
        paragraphs: [
          'Wij leggen de krachtleidingen aan, monteren schakel- en beveiligingsapparatuur en koppelen de installatie aan uw machines. Bij bestaande panden werken we in fasen, met schakelmomenten die samen met u worden gekozen.',
          'Na montage volgt een complete test- en meetronde vóórdat de installatie in dienst gaat.',
        ],
      },
      {
        id: 'onderhoud-ac-dc',
        heading: 'Onderhoud voor continuïteit',
        paragraphs: [
          'Een productiestillstand kost geld, dus preventie loont: thermografie van de aansluitpunten, metingen aan de beveiligingen en periodieke controle van motoren en regelaars houden de installatie betrouwbaar.',
          'Valt er toch iets uit, dan komt onze storingsdienst met de juiste meetapparatuur en kennis van uw installatie in actie.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie ook DC-installaties verzorgen?',
        answer:
          'Ja, voor processen die met gelijkstroom werken, zoals bepaalde aandrijvingen en galvanische installaties, verzorgen wij de complete installatie inclusief gelijkrichters en beveiliging.',
      },
      {
        question: 'Kan een zware motorstart mijn installatie storen?',
        answer:
          'Bij directe aanloop kan de spanningsdip storend zijn voor gevoelige apparatuur. Met een softstarter of frequentieregelaar wordt die aanloop gefaseerd; wij rekenen door wat bij uw situatie past.',
      },
      {
        question: 'Werken jullie ook \'s nachts of in de weekenden?',
        answer:
          'Ja, voor schakelmomenten en werkzaamheden die alleen buiten productietijd kunnen, plannen wij avond-, nacht- of weekendwerk in.',
      },
      {
        question: 'Documenteren jullie de installatie voor onze keuring?',
        answer:
          'Altijd: schema\'s, meetrapporten en een volledige opleveringsmap, zodat u goed zit bij inspecties, verzekering en Arbo-toetsing.',
      },
    ],
  },
  'technische-modificaties-inbedrijfstelling': {
    metaTitle: 'Modificaties & inbedrijfstelling | ElektRickificatie',
    metaDescription:
      'Machines en installaties aanpassen, optimaliseren en in bedrijf stellen. Van kleine modificatie tot complete ombouw, met documentatie. Vraag advies.',
    keywords:
      'technische modificaties machine, inbedrijfstelling installatie, machine aanpassen elektra, optimalisatie productielijn, inbedrijfstellen elektricien',
    subheading:
      'Uw machine moet anders draaien, sneller werken of een nieuwe functie krijgen; uw installatie is uitgebreid of verplaatst. Wij voeren technische modificaties uit en stellen machines en installaties in bedrijf, met testen en documentatie zodat alles aantoonbaar goed werkt.',
    benefits: [
      'Modificaties op elektrische en besturingstechnisch gebied',
      'Inbedrijfstelling met functionele tests',
      'Minimale stilstand door goede voorbereiding',
      'Actuele schema\'s en documentatie na oplevering',
      'Ook modificaties op installaties van andere partijen',
    ],
    sections: [
      {
        id: 'modificaties',
        heading: 'Wat veranderen wij?',
        paragraphs: [
          'Een extra aandrijving, een nieuwe veiligheidsketen, een machine die verplaatst wordt, een besturing die met een nieuw systeem moet praten: dit zijn typische modificaties die wij uitvoeren.',
          'Wij bereiden elke wijziging voor met schema\'s en materialijst, zodat de stilstand van uw machine of installatie zo kort mogelijk is.',
        ],
        bullets: [
          'Uitbreiden of verplaatsen van installaties',
          'Aanpassen van veiligheidsketens en noodstoppen',
          'Koppelen van nieuwe componenten aan bestaande besturing',
          'Omboeuwen voor nieuwe producteisen',
        ],
      },
      {
        id: 'inbedrijfstelling-mod',
        heading: 'Inbedrijfstelling met testplan',
        paragraphs: [
          'Inbedrijfstelling is meer dan de stroom erop zetten: met een testplan lopen we alle functies na, testen we beveiligingen en stellen we parameters af tot de installatie doet wat bedoeld is.',
          'Pas als alles getest is, draagt u over; wij lopen samen met uw operators de nieuwe situatie door.',
        ],
      },
      {
        id: 'documentatie-mod',
        heading: 'Documentatie na oplevering',
        paragraphs: [
          'Na elke modificatie zijn de schema\'s, labeling en documentatie bijgewerkt. Zo blijft uw dossier kloppen, wat van belang is voor veilig werken, keuringen en toekomstige wijzigingen.',
          'Ook bij installaties die oorspronkelijk door anderen zijn gebouwd, leveren wij dat dossier compleet op.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie ook aanpassen aan machines van een leverancier?',
        answer:
          'Ja, wij voeren modificaties uit op installaties ongeacht wie ze heeft geleverd, in overleg met de leverancier als garantievoorwaarden dat vragen.',
      },
      {
        question: 'Hoeveel stilstand betekent een modificatie?',
        answer:
          'Dat hangt af van de omvang, maar door goede voorbereiding en testwerk vóór het schakelmoment is de werkelijke stilstand vaak veel korter dan verwacht. Wij geven vooraf een realistische inschatting.',
      },
      {
        question: 'Leveren jullie ook een testrapport?',
        answer:
          'Ja, bij de inbedrijfstelling hoort een testrapport met alle gecontroleerde functies en metingen. Dat is uw bewijs dat de installatie veilig en correct werkt.',
      },
      {
        question: 'Kunnen jullie ook voorbereiden zonder uitvoeren?',
        answer:
          'Ja, wij kunnen het voorbereidend werk en de documentatie leveren terwijl uw eigen monteurs de uitvoering doen, of andersom. We denken mee in wat uw situatie het beste past.',
      },
    ],
  },
  'industriele-storingsdiagnose-onderhoud': {
    metaTitle: 'Industriële storingsdienst & onderhoud | ElektRickificatie',
    metaDescription:
      'Machine stil, besturing faalt of terugkerende storingen? Snelle diagnose en structureel onderhoud voor industriële installaties. 24/7 belbaar. Bel nu.',
    keywords:
      'industriële storingsdienst, machine storing oplossen, onderhoud productie-installatie, elektrische stilstand bedrijf, storingsdiagnose industrie elektricien',
    subheading:
      'Als een machine stilvalt, kost elke minuut geld; en terugkerende storingen zonder duidelijke oorzaak raken uw vertrouwen in de installatie. Wij diagnosticeren industriële storingen met de juiste meetapparatuur, herstellen snel en voorkomen herhaling met gericht onderhoud.',
    benefits: [
      'Snelle diagnose met industrieel meetapparatuur',
      'Ervaring met machines, motoren en besturingen',
      'Terugkerende storingen structureel opgelost',
      '24/7 bereikbaar voor productiekritieke stilstand',
      'Onderhoudscontracten met inspectiemomenten',
    ],
    sections: [
      {
        id: 'diagnose-industrieel',
        heading: 'Gerichte diagnose bij stilstand',
        paragraphs: [
          'We starten waar de stroom stopt: verdeelkasten, beveiligingen, motoren, regelaars en besturing worden systematisch nagelopen en gemeten. Met industrieel meetapparatuur en ervaring met machines vinden we de fout snel, zonder conserveren op onderdelen.',
          'Bij besturingen lezen we de foutgeheugens van de PLC uit; die vertellen vaak precies wat er gebeurde vóór de stilstand.',
        ],
        bullets: [
          'Metingen aan motoren, kabels en beveiligingen',
          'Uitlezen van foutgeheugens en alarmlog',
          'Thermografische controle van kasten',
          'Test van veiligheidsketens en noodstops',
        ],
      },
      {
        id: 'herstel-industrieel',
        heading: 'Herstel met minimale stilstand',
        paragraphs: [
          'Kleine defecten herstellen we direct; grotere vervangingen plannen we zo dat uw productie zo min mogelijk stil staat, eventueel met een noodoplossing tussentijds.',
          'Na herstel toetsen we de installatie en leggen we vast wat de oorzaak was, zodat u die in uw onderhoud op kunt nemen.',
        ],
      },
      {
        id: 'onderhoud-industrieel',
        heading: 'Onderhoud dat stilstand voorkomt',
        paragraphs: [
          'Met periodiek onderhoud, thermografie en metingen volgens NEN 3140 vangt u slijtage vóórdat die uitval geeft. Onze contracten omvatten vaste inspectiemomenten en een digitaal dossier per machine of installatie.',
          'Zo verschuiven we uw onderhoud van reactief naar gepland, en dat is goedkoper.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunnen jullie er zijn bij een stilstand?',
        answer:
          'Voor productiekritieke stilstand bent u 24/7 bij ons aan het juiste adres; we streven naar dezelfde dag, en bij acute situaties zo snel mogelijk. Bel ons en we geven direct een inschatting.',
      },
      {
        question: 'Kunnen jullie storingen ook op afstand diagnosticeren?',
        answer:
          'Bij installaties met een beveiligde externe verbinding lezen we foutgeheugens en statussen op afstand uit. Dat scheelt vaak een bezoek en maakt de diagnose sneller.',
      },
      {
        question: 'Werken jullie ook aan machines van andere leveranciers?',
        answer:
          'Ja, wij diagnosticeren en herstellen installaties ongeacht wie ze heeft gebouwd. Waar garantie een rol speelt, stemmen we af met de leverancier.',
      },
      {
        question: 'Wat kost een onderhoudscontract?',
        answer:
          'Dat hangt af van de omvang van uw installatie en het gewenste interval. Wij doen een inventarisatie en geven een heldere prijs per jaar, met vaste inspectiemomenten.',
      },
    ],
  },
  'isolatie-weerstand-impedantie-metingen': {
    metaTitle: 'Isolatieweerstand & impedantie meten | ElektRickificatie',
    metaDescription:
      'Isolatieweerstand-, aardloop- en circuitimpedantiemetingen door een erkend meetbedrijf. Betrouwbaar, gerapporteerd en direct geïnterpreteerd. Plan meting.',
    keywords:
      'isolatieweerstand meten, aardloopimpedantie meting, circuitimpedantie bepalen, isolatiemeting installatie, elektra meting elektricien',
    subheading:
      'Metingen vertellen wat het oog niet ziet: een kabel met verslechterde isolatie of een kring met te hoge impedantie is vóór uitval onzichtbaar, maar meetbaar. Wij doen isolatieweerstands-, aardloop- en circuitimpedantiemetingen en interpreteren de waarden direct voor u.',
    benefits: [
      'Metingen met gekeurde professionele apparatuur',
      'Waarden direct naast de norm geïnterpreteerd',
      'Per kring gemeten en gerapporteerd',
      'Vroege detectie van slijtage en fouten',
      'Meetrapport bruikbaar voor keuring en verzekering',
    ],
    sections: [
      {
        id: 'isolatie',
        heading: 'Isolatieweerstand: de conditie van uw kabels',
        paragraphs: [
          'De isolatieweerstand vertelt of de isolatie van uw kabels nog gezond is. Lage waarden wijzen op vocht, veroudering of beschadiging, ruim vóórdat er kortsluiting of uitval optreedt.',
          'Wij meten per kring met een isolatietester en leggen de waarden vast; bij meerdere metingen door de jaren heen ziet u de trend en weet u wanneer vervangen zinvol is.',
        ],
        bullets: [
          'Meting per kring, inclusief netwerken met apparatuur losgekoppeld',
          'Waarden vergeleken met de normgrenzen',
          'Trendmeting mogelijk bij herhaling',
          'Direct advies bij lage waarden',
        ],
      },
      {
        id: 'impedantie',
        heading: 'Aardloop- en circuitimpedantie',
        paragraphs: [
          'De aardloopimpedantie bepaalt of uw beveiliging bij een fout snel genoeg aanslaat; de circuitimpedantie vertelt of de kabel niet te lang of te dun is voor zijn beveiliging. Beide zijn essentieel voor een veilige installatie.',
          'Wij meten beide waarden per kring en berekenen of de uitschakeltijden binnen de norm blijven.',
        ],
      },
      {
        id: 'wanneer-meten',
        heading: 'Wanneer zijn deze metingen zinvol?',
        paragraphs: [
          'Bij oplevering van nieuwe installaties, bij periodieke keuringen, bij terugkerende storingen zonder duidelijke oorzaak, en bij oudere installaties waar u de conditie wilt weten.',
          'Wij adviseren welke metingen in uw situatie zinvol zijn; onnodige metingen laten wij achterwege.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet de installatie uit voor deze metingen?',
        answer:
          'Voor isolatieweerstandsmetingen moet de betreffende kring spanningloos en van apparatuur losgekoppeld worden; dat vraagt enige uitvalstijd. Impedantiemetingen kunnen meestal onder spanning.',
      },
      {
        question: 'Wat betekent een lage isolatieweerstand?',
        answer:
          'Dat de isolatie van die kring verzwakt is, door vocht, ouderdom of beschadiging. Het is een signaal om actie te ondernemen vóórdat er uitval of kortsluiting optreedt; wij adviseren over herstel of vervanging.',
      },
      {
        question: 'Hoe lang duurt een meetronde?',
        answer:
          'Voor een woning met een tiental kringen rekenen op een paar uur. Voor grotere zakelijke installaties plannen we een dag of meerdere momenten in, afhankelijk van de omvang.',
      },
      {
        question: 'Krijg ik een rapport van de metingen?',
        answer:
          'Ja, alle waarden worden per kring vastgelegd in een meetrapport, bruikbaar voor keuringen, verzekeringen en als vergelijkingspunt voor latere metingen.',
      },
    ],
  },
  'aardlekschakelaar-testen': {
    metaTitle: 'Aardlekschakelaar professioneel testen | ElektRickificatie',
    metaDescription:
      'Uw aardlekschakelaar echt laten testen op schakeltijd en functie, niet alleen met de testknop. Professioneel gemeten en gerapporteerd. Plan test.',
    keywords:
      'aardlekschakelaar testen, aardlek meten schakeltijd, aardlek professioneel testen, aardlekautomaat controle, beveiliging testen elektricien',
    subheading:
      'De testknop op uw aardlekschakelaar vertelt u slechts dat het mechanisme beweegt; of hij werkelijk snel genoeg aanslaat bij een echte fout, weet u alleen met een professionele meting. Wij testen aardlekschakelaars op schakeltijd, functie en juiste koppeling.',
    benefits: [
      'Echte schakeltijdmeting in plaats van testknop',
      'Test bij helfte van de nominale foutstroom',
      'Controle van koppeling en juiste groepsindeling',
      'Direct advies bij te trage of defecte beveiliging',
      'Resultaat vastgelegd in een rapport',
    ],
    sections: [
      {
        id: 'waarom-testen',
        heading: 'Waarom de testknop niet volstaat',
        paragraphs: [
          'De testknop sluit een klein teststroompje kort, en ziet u of het schakelmechanisme nog beweegt. Maar of de schakelaar binnen de voorgeschreven tijd en stroomwaarde uitschakelt bij een echte fout door het lichaam, is met die knop niet te bepalen.',
          'Met een aardlektester meten wij de werkelijke schakeltijd bij verschillende foutstromen; alleen die meting zegt of uw beveiliging nog doet waarvoor hij staat.',
        ],
        bullets: [
          'Schakeltijdmeting bij meerdere foutstromen',
          'Test van nominale en helftwaarde',
          'Controle of de juiste groepen aan de juiste aardlek hangen',
          'Rapport met alle meetwaarden',
        ],
      },
      {
        id: 'uitvoering-test',
        heading: 'Hoe verloopt de test?',
        paragraphs: [
          'Wij sluiten de aardlektester aan op de kring, laten de tester meerdere foutstromen simuleren en lezen de schakeltijden af. Die waarden vergelijken we met de normgrenzen.',
          'Buiten de test controleren we ook de koppeling: welke groepen hangen aan welke aardlek, en klopt dat nog met de huidige installatie? Bij uitbreidingen gaat dat regelmatig mis.',
        ],
      },
      {
        id: 'defect',
        heading: 'Wat als de schakelaar te traag is?',
        answer_placeholder: '',
        paragraphs: [
          'Bij een te trage of buiten norm vallende beveiliging adviseren wij direct vervanging; dat is geen Discussie maar een veiligheidskwestie. De vervanging is doorgaans in hetzelfde bezoek uitgevoerd.',
          'Na vervanging meten wij opnieuw, zodat u weet dat de nieuwe beveiliging correct werkt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe vaak moet een aardlekschakelaar getest worden?',
        answer:
          'Voor woningen adviseren wij een professionele test bij elke keuring, dus elke drie tot vijf jaar. Voor zakelijke installaties volgt het interval uit NEN 3140, vaak jaarlijks.',
      },
      {
        question: 'Kan ik zelf de testknop gebruiken?',
        answer:
          'Ja, druk er periodiek op; het is een minimale controle. Maar onthoud: de testknop zegt niets over de schakeltijd bij een echte fout. Voor dat zekerheid is een meting nodig.',
      },
      {
        question: 'Wat kost een aardlektest?',
        answer:
          'De test kan vaak combineren worden met een keuring of onderhoudsbezoek, wat de kosten laag houdt. Los of in een traject: vooraf weet u precies wat het kost.',
      },
      {
        question: 'Kunnen jullie ook oude aardlekken vervangen?',
        answer:
          'Ja, dat is een vaste klus. Ouderdom is een van de belangrijkste oorzaken van te trage beveiliging; wij vervangen de schakelaar en testen de nieuwe direct.',
      },
    ],
  },
  'aardpennen-slaan-aardingsvoorzieningen': {
    metaTitle: 'Aardpennen & aardingsvoorzieningen | ElektRickificatie',
    metaDescription:
      'Aardpennen geslagen en aardingsvoorzieningen aangelegd met aardverspreidingsmeting als bewijs. Voor woning en bedrijf. Vraag vandaag een offerte.',
    keywords:
      'aardpen slaan, aardingsvoorziening aanleggen, aardverspreidingsmeting, hoofdaarding verbeteren, aarding aanleggen elektricien',
    subheading:
      'Zonder goede aarding doet uw beveiliging het niet: bij een fout moet de stroom een veilige weg naar de aarde vinden zodat de aardlek aanslaat. Wij slaan aardpennen, leggen aardingsvoorzieningen aan en bewijzen met een aardverspreidingsmeting dat het goed zit.',
    benefits: [
      'Aardpennen van goede kwaliteit op de juiste diepte',
      'Correcte verbinding met de hoofdaardedrail',
      'Aardverspreidingsmeting als bewijs',
      'Advies bij onvoldoende aardingswaarde',
      'Ook voor bedrijven en nieuwe aansluitingen',
    ],
    sections: [
      {
        id: 'waarom-aarding',
        heading: 'Waarom een goede aarding zo belangrijk is',
        paragraphs: [
          'Bij een fout in uw installatie moet de foutstroom een laag-ohmige weg naar de aarde vinden; alleen dan slaat uw aardlekschakelaar snel genoeg aan. Een te hoge aardingsweerstand betekent te late of uitblijvende beveiliging.',
          'Wij slaan aardpennen op de juiste locatie en diepte, verbinden ze koppig met de hoofdaardedrail en meten de aardverspreidingsweerstand om te bevestigen dat de waarde binnen de norm ligt.',
        ],
        bullets: [
          'Aardpennen in de juiste grondlaag geslagen',
          'Klemverbindingen corrosiebestendig uitgevoerd',
          'Aardverspreidingsmeting met rapportage',
          'Advies bij onvoldoende waarde',
        ],
      },
      {
        id: 'aanleg-aarding',
        heading: 'Aanleg en verbetering',
        paragraphs: [
          'Bij nieuwbouw of een nieuwe aansluiting leggen wij de complete aardingsvoorziening aan. Bij bestaande installaties met een te hoge waarde verbeteren we het systeem met extra pennen, een aardlint of een betere locatie.',
          'Wij werken zo minimaal mogelijk ingrijpend en herstellen de doorvoeringen netjes.',
        ],
      },
      {
        id: 'bedrijf-aarding',
        heading: 'Aarding voor bedrijven',
        paragraphs: [
          'Voor bedrijfspanden, machines en installaties met specifieke eisen gelden strengere aardingsvoorschriften, bijvoorbeeld voor overspanningsbeveiliging, ESD-veilige werkplekken of machineaansluitingen.',
          'Wij ontwerpen en realiseren die voorzieningen en leveren de meetrapporten die inspecties en verzekeraars vragen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe diep wordt een aardpen geslagen?',
        answer:
          'Dat hangt af van de grondsoort en de benodigde weerstandswaarde. Vaak is een paar meter voldoende, maar in droge of rotsachtige grond zijn meerdere pennen in serie of een diepere plaatsing nodig.',
      },
      {
        question: 'Hoe weet ik of mijn aarding goed genoeg is?',
        answer:
          'Alleen met een aardverspreidingsmeting; van buitenaf is dat niet te zien. Die meting is in een bezoek gedaan en levert direct uitsluitsel plus een rapport.',
      },
      {
        question: 'Wat als de aardingswaarde te hoog is?',
        answer:
          'Dan adviseren wij over verbetering: extra pennen, een aardlint, geleidend materiaal of een andere locatie. Wij leggen de opties en bijbehorende kosten vooraf helder uit.',
      },
      {
        question: 'Kunnen jullie ook aarden bij een machinesinstallatie?',
        answer:
          'Ja, voor machineaansluitingen en specifieke installaties ontwerpen wij aardingsvoorzieningen die aan de eisen van de machinefabrikant en de normen voldoen, met bijbehorende meting.',
      },
    ],
  },
  'vermogensmetingen-netkwaliteitsanalyses': {
    metaTitle: 'Vermogensmetingen & netkwaliteit meten | ElektRickificatie',
    metaDescription:
      'Belastingsmetingen, harmonischen, cos-phi en piekanalyse voor uw bedrijf: inzicht in uw netkwaliteit en besparingspotentieel. Plan meting.',
    keywords:
      'vermogensmeting bedrijf, netkwaliteit analyseren, harmonischen meten, cos-phi verbeteren, belastingsmeting installatie elektricien',
    subheading:
      'Harmonischen, een lage cos-phi, piekbelasting of spanningsafwijkingen: slechte netkwaliteit kost u geld in onnodig verbruik, slijtage en transportkosten. Met vermogensmetingen over een langere periode brengen wij dat in kaart en vertalen we het naar concrete maatregelen.',
    benefits: [
      'Langdurige meting met professionele vermogensanalyzers',
      'Inzicht in harmonischen, cos-phi en pieken',
      'Directe koppeling met besparingsmaatregelen',
      'Basis voor batterijopslag of load balancing',
      'Rapportage geschikt voor intern overleg',
    ],
    sections: [
      {
        id: 'wat-meten',
        heading: 'Wat meten wij precies?',
        paragraphs: [
          'Met vermogensanalyzers registreren wij over enkele dagen tot weken: spanning en stroom per fase, harmonischen, cos-phi, piekbelasting en de verdeling van uw verbruik over de dag.',
          'Die cijfers laten zien waar uw verbruik vandaan komt, waar uw pieken zitten en of uw installatie energie verbruikt die er niet toe doet.',
        ],
        bullets: [
          'Belastingsprofiel per fase over de dag',
          'Harmonischen en vervuiling van het net',
          'Cos-phi en eventuele blindstroomkosten',
          'Piekbelasting en transportcapaciteit',
        ],
      },
      {
        id: 'analyse-bedrijf',
        heading: 'Van meting naar maatregel',
        paragraphs: [
          'De analyse krijgt alleen waarde als er actie op volgt. Wij vertalen de cijfers naar concrete maatregelen: cos-phi-correctie, verplaatsen van verbruik, een batterij voor peak shaving of een gespreide aansturing van zware verbruikers.',
          'Elke maatregel rekenen we door naar de besparing, zodat u op rendement kunt prioriteren.',
        ],
      },
      {
        id: 'toepassing-netkwaliteit',
        heading: 'Wanneer is dit zinvol?',
        paragraphs: [
          'Bij hoge transportkosten, terugkerende storingen of foutmeldingen in machines, bij aansluitproblemen of als voorbereiding op batterijopslag, zonnepanelen of uitbreiding van productie.',
          'Ook als basis voor uw energiemanagement of verduurzamingsplan geeft de meting een onderbouwd startpunt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang duurt een vermogensmeting?',
        answer:
          'Voor een betrouwbaar beeld adviseren wij een meetperiode van één tot drie weken, afhankelijk van uw productiecyclus. Kortere metingen zijn mogelijk maar geven een beperkter beeld.',
      },
      {
        question: 'Betekent harmonischen ook hogere kosten?',
        answer:
          'Ja, harmonischen zorgen voor extra verliezen in kabels, transformatoren en apparatuur, en kunnen beveiligingen storen. Hoeveel dat bij u kost, laat de meting precies zien.',
      },
      {
        question: 'Wat is cos-phi en waarom is die belangrijk?',
        answer:
          'Cos-phi is de verhouding tussen werkelijk vermogen en schijnbaar vermogen. Bij een lage cos-phi levert u blindstroom mee waarvoor soms extra kosten gelden en die capaciteit in beslag neemt.',
      },
      {
        question: 'Kan de meting mijn plannen voor batterijopslag onderbouwen?',
        answer:
          'Ja, juist: een vermogensmeting is de beste basis voor de capaciteitsberekening van een batterij of load balancing-oplossing. Wij koppelen de analyse desgewenst aan een businesscase.',
      },
    ],
  },
  'elektrotechnische-meetrapportages': {
    metaTitle: 'Elektrotechnische meetrapportages | ElektRickificatie',
    metaDescription:
      'Volledige meetrapportage van uw installatie voor oplevering, keuring, verzekering of verkoop. Compleet, normconform en digitaal geleverd. Plan meting.',
    keywords:
      'meetrapport elektra, elektrotechnische rapportage, installatierapport oplevering, meetrapport NEN 1010, keuringsrapport installatie',
    subheading:
      'Een meetrapport is het bewijs dat uw installatie veilig en normconform werkt: bij oplevering, bij keuring, voor uw verzekeraar of bij verkoop van een pand. Wij meten uw installatie volledig uit en leveren een compleet, normconform rapport.',
    benefits: [
      'Volledige meting volgens NEN 1010 of NEN 3140',
      'Rapport per kring met alle waarden',
      'Bruikbaar voor oplevering, keuring en verkoop',
      'Digitaal geleverd, altijd vindbaar',
      'Advies bij afwijkende waarden inbegrepen',
    ],
    sections: [
      {
        id: 'inhoud-rapport',
        heading: 'Wat staat er in het rapport?',
        paragraphs: [
          'Per kring leggen wij vast: isolatieweerstand, aardloop- en circuitimpedantie, aardlektesttijden, continuïteit van de beschermende aarde en de resultaten van de visuele inspectie. De meetwaarden worden naast de normwaarden gezet en beoordeeld.',
          'Het rapport bevat verder de installatiegegevens, de gebruikte meetapparatuur en de datum, zodat het rapport aantoonbaar en herhaalbaar is.',
        ],
        bullets: [
          'Meetwaarden per kring en per aardlekgroep',
          'Beoordeling tegen de normgrenzen',
          'Bevindingen en prioriteiten',
          'Installatiegegevens en meetapparatuur',
        ],
      },
      {
        id: 'doel-rapport',
        heading: 'Waarvoor gebruikt u het rapport?',
        paragraphs: [
          'Bij oplevering van nieuwe of gewijzigde installaties, bij periodieke zakelijke keuringen conform NEN 3140, bij aanvragen of claims bij uw verzekeraar, en bij verkoop of overdracht van een pand.',
          'Ook als vergelijkingspunt voor latere metingen is het rapport waardevol: zo ziet u de trend van uw installatie door de jaren heen.',
        ],
      },
      {
        id: 'levering-rapport',
        heading: 'Digitaal geleverd',
        paragraphs: [
          'U ontvangt het rapport digitaal, in een overzichtelijk formaat dat u kunt delen met uw verzekeraar, keurmeester of koper. Wij bewaren het desgewenst in ons dossier voor latere referentie.',
          'Bij vragen over de inhoud leggen wij de waarden graag persoonlijk toe.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Voor welke installaties is een meetrapport bruikbaar?',
        answer:
          'Voor woningen, VvE\'s, bedrijfspanden en machines: overal waar een elektrische installatie staat en u die wilt bewijzen, keuren of overdragen.',
      },
      {
        question: 'Hoe lang is een meetrapport geldig?',
        answer:
          'Een rapport beschrijft de toestand op de meetdatum; het verloopt dus niet, maar wordt met de tijd minder representatief. Voor zakelijke installaties volgt de herhaling uit NEN 3140, voor woningen adviseren wij elke paar jaar.',
      },
      {
        question: 'Kan ik het rapport gebruiken bij de verkoop van mijn huis?',
        answer:
          'Ja, een actueel meetrapport geeft kopers en makelaars zekerheid over de staat van de installatie. Dat voorkomt discussies in het verkoopproces.',
      },
      {
        question: 'Wat als er afwijkende waarden in het rapport staan?',
        answer:
          'Dan ontvangt u direct een advies met prioriteit en kosten. Kleine bevindingen herstellen wij vaak in hetzelfde bezoek; grotere aanpassingen plannen we in met een offerte.',
      },
    ],
  }
};
