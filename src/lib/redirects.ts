// Legacy ABC Loodgieter URL -> new ElektRickificatie route (301)
export const legacyRedirects: Record<string, string> = {
  // Sitepagina's (varianten op dezelfde routes)
  '/over_ons': '/over-ons',
  '/privacyverklaring': '/privacy',
  '/voorwaarden': '/algemene-voorwaarden',
  '/beoordelingen': '/review',

  // Blog (oude loodgietersartikelen -> nieuwe elektrische artikelen)
  '/blog/cv-onderhoud-voor-de-winter': '/blog/blog-meterkast-verzwaren',
  '/blog/lekkage-opsporen-zonder-slopen': '/blog/blog-scope-10-keuring',
  '/blog/verstoppingen-voorkomen': '/blog/blog-thuisbatterij-saldering',

  // Diensten (loodgieter -> elektricien mapping)
  '/diensten/lekkages': '/diensten/spoed-storingsdienst-24-7',
  '/diensten/lekkage-opsporen': '/diensten/spoed-storingsdienst-24-7',
  '/diensten/spoed-lekkage': '/diensten/spoed-storingsdienst-24-7',
  '/diensten/loodgieter-spoed': '/diensten/spoed-storingsdienst-24-7',
  '/diensten/verstoppingen': '/diensten/spoed-storingsdienst-24-7',
  '/diensten/rioolontstopping': '/diensten/spoed-storingsdienst-24-7',
  '/diensten/riolering': '/diensten/spoed-storingsdienst-24-7',
  '/diensten/camera-inspectie': '/diensten/scope-10-nen-1010-nen-3140-inspecties',
  '/diensten/waterleidingen': '/diensten/stopcontacten-schakelaars-bedrading',
  '/diensten/gasleidingen': '/diensten/stopcontacten-schakelaars-bedrading',
  '/diensten/kraan-vervangen': '/diensten/stopcontacten-schakelaars-bedrading',
  '/diensten/cv-ketel': '/diensten/installatie-voorbereiden-warmtepomp',
  '/diensten/warmtepomp': '/diensten/installatie-voorbereiden-warmtepomp',
  '/diensten/airco': '/diensten/installatie-voorbereiden-warmtepomp',
  '/diensten/geiser': '/diensten/installatie-voorbereiden-warmtepomp',
  '/diensten/boiler': '/diensten/installatie-voorbereiden-warmtepomp',
  '/diensten/vloerverwarming': '/diensten/binnen-buitenverlichting-led',
  '/diensten/sanitair': '/diensten/binnen-buitenverlichting-led',
  '/diensten/badkamer': '/diensten/binnen-buitenverlichting-led',
  '/diensten/badkamerrenovatie': '/diensten/elektra-renovatie-nieuwbouw',
  '/diensten/dakwerk': '/diensten/zonnepanelen-installeren',
  '/diensten/lekkage-dak': '/diensten/zonnepanelen-installeren',
  '/diensten/dakpan': '/diensten/zonnepanelen-installeren',
  '/diensten/offerte': '/#lead-form',
  '/diensten/loodgieter-zoeken': '/contact',

  // Locaties (Limburg -> Maas en Waal / regio mapping)
  '/locaties/heerlen': '/',
  '/locaties/kerkrade': '/locaties/nijmegen',
  '/locaties/hoensbroek': '/locaties/nijmegen',
  '/locaties/maastricht': '/locaties/nijmegen',
  '/locaties/brunssum': '/locaties/oss',
  '/locaties/geleen': '/locaties/oss',
  '/locaties/landgraaf': '/locaties/wijchen',
  '/locaties/sittard': '/locaties/tiel',
  '/locaties/vaals': '/locaties/groesbeek',
  '/locaties/simpelveld': '/locaties/groesbeek',
  '/locaties/margraten': '/locaties/groesbeek',
  '/locaties/voerendaal': '/locaties/elst',
  '/locaties/nuth': '/locaties/beuningen',
  '/locaties/beek': '/locaties/bemmel',
  '/locaties/steen': '/locaties/druten',
  '/locaties/elsloo': '/locaties/deest',

  // Overige legacy-URL's
  '/offerte': '/#lead-form',
  '/home': '/',
  '/diensten': '/#alle-diensten',
  '/locaties': '/#werkgebied',
};
