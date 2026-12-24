import type { SiteContent } from './types';
import { yearsInTech } from '../site';

export const lv: SiteContent = {
  meta: {
    title: 'Aleksejs Kovaļovs | Programmatūra jūsu uzņēmumam',
    description:
      'Projektēju, izstrādāju un uzturu programmatūru uzņēmumiem, kuri vēlas, lai rīki pieder viņiem, nevis tiek īrēti. Rīga, Latvija.'
  },
  nav: {
    cases: 'Darbi',
    process: 'Kā tas notiek',
    ownership: 'Neatkarība',
    background: 'Pieredze',
    contact: 'Aprakstīt uzdevumu',
    menu: 'Atvērt vai aizvērt izvēlni',
    language: 'Valoda',
    theme: 'Pārslēgt gaišo un tumšo motīvu',
    main: 'Galvenā navigācija',
    skip: 'Pāriet uz saturu'
  },
  hero: {
    titleStart: 'Programmatūra jūsu uzņēmumam.',
    titleAccent: 'Pilnībā jūsu.',
    lead:
      'Veidoju iekšējās sistēmas, automatizāciju un risinājumus klientiem. Strādāju uzņēmumiem, kuriem ar Excel tabulām vairs nepietiek vai kuriem apnicis pielāgoties piegādātājam.',
    support:
      'Ar mākslīgo intelektu šādas sistēmas izveidoju ātri. Bet to, ko nozīmē uzticamība, iemācījos bankā, nacionālajā e-pasta servisā ar miljoniem lietotāju un autoparku telemātikā.',
    primaryCta: 'Aprakstīt uzdevumu',
    secondaryCta: 'Apskatīt darbus',
    photoAlt: 'Alekseja Kovaļova portrets',
    location: 'Rīga, Latvija',
    facts: [
      { label: 'Pieredze IT nozarē', value: `${yearsInTech} gadi` },
      { label: 'Banku sistēmās', value: '5,5 gadi' },
      { label: '4m.lv uzņēmumu katalogs', value: '~490 tūkst.' },
      { label: 'Savi produkti', value: 'kopš 2012. g.' }
    ]
  },
  signals: {
    title: 'Jūsu uzņēmumam nav jāpielāgojas svešai programmatūrai.',
    lead: 'Ja kaut kas no šī ir pazīstams, sava sistēma šodien var izmaksāt mazāk nekā darbs bez tās.',
    items: [
      { title: 'Uzņēmums balstās uz vienu tabulu', text: 'Viens fails, vairākas versijas un viens cilvēks, kurš zina, kā tas viss darbojas.' },
      { title: 'Maksājat par 100%, lietojat 10%', text: 'Abonementa maksa aug par katru darbinieku, bet tieši vajadzīgās funkcijas joprojām nav.' },
      { title: 'Datus pārvieto manuāli', text: 'Vienus un tos pašus skaitļus pārraksta no e-pasta uz grāmatvedību un pēc tam uz atskaiti.' },
      { title: 'Piegādātājs atbild: „nākamgad”', text: 'Jūsu pieprasījums gaida rindā aiz lielākiem klientiem.' }
    ]
  },
  cases: {
    title: 'Sistēmas, ko esmu projektējis, izstrādājis un ieviesis.',
    lead: 'Šeit ir tikai daļa darbu: mani produkti un izstrāde pēc pasūtījuma. Daudzi pasūtījumi un ārštata projekti šeit nav iekļauti, tāpēc jautājiet, ja meklējat ko līdzīgu savam uzdevumam.',
    shotAlts: {
      catalog: '4m.lv lapa ar Latvijas lielākajiem uzņēmumiem',
      invoice: '4m.lv rēķina veidlapa ar priekšskatījumu',
      aml: 'Valstu riska tabula ar sankciju sarakstiem un reitingiem',
      encrypted1on1: 'Encrypted 1-on-1 sarunas lapa',
      makers: 'makers.lv projektu katalogs'
    },
    codeLabel: 'Pirmkods',
    items: {
      '4m': {
        title: '4m.lv',
        kind: 'Rīki un dati uzņēmējiem',
        problem:
          'Latvijas grāmatveži un mazie uzņēmumi ikdienā vajadzīgo informāciju meklē dažādās vietās: uzņēmumu rekvizītus, nodokļu termiņus, algas aprēķinus, rēķinu veidlapas.',
        built:
          'Katalogs ar aptuveni 490 000 reģistrētu uzņēmumu un organizāciju (no tiem ap 223 000 aktīvu), kas katru nakti atjaunojas no atvērtajiem reģistriem. Līdzās ir rēķinu ģenerators ar PDF un e-rēķinu, algas kalkulators, nodokļu kalendāri un atsevišķs skripts, kas atrod uzņēmumu mājaslapas un pārbauda tās pēc reģistrācijas numura.',
        result:
          'Piecos mēnešos ar mākslīgā intelekta palīdzību no vienkārša rīka, kas skaitļus pārvērš vārdos, izveidoju pilnvērtīgu platformu. Katru izmaiņu pārbauda vairāk nekā 1400 automātisku servera puses testu.'
      },
      aml: {
        title: 'Klientu pārbaude regulētām profesijām',
        kind: 'AML / KYC, pēc pasūtījuma',
        problem:
          'Nekustamā īpašuma aģentam ir jāpārbauda, kas ir viņa klients, kam patiesībā pieder uzņēmums un cik riskants ir darījums. Atbildes ir izkaisītas pa reģistriem, sankciju sarakstiem un valstu reitingiem.',
        built:
          'Sistēma automātiski ielasa uzņēmuma datus, parāda īpašniekus un patiesos labuma guvējus, pārbauda sankcijas, aprēķina risku un sagatavo PDF atskaiti.',
        result:
          'Viens produkts aģentiem, grāmatvežiem un revidentiem, katrai profesijai savas anketas. Katram klientam ir atsevišķa, izolēta instalācija, bet jautājumus, nosacījumus un riska punktus var mainīt vienā centrālā panelī bez programmētāja.'
      },
      zardi: {
        title: 'Zārdi',
        kind: 'Īpašnieku biedrības pārvaldības sistēma',
        problem: 'Rēķinus, bankas maksājumus, elektrības skaitītājus un paziņojumus apstrādāja manuāli, bet gatavie produkti nederēja.',
        built: 'Vienota sistēma: rēķini, bankas izrakstu imports un salīdzināšana, skaitītāju rādījumi, tarifi, e-pasta un SMS paziņojumi.',
        result:
          'Izveidota vēl pirms mākslīgā intelekta laikmeta un darbojās līdz 2026. gadam, kad to slēdza pēc manas aiziešanas no valdes. Šī pieredze nosaka, kā strādāju tagad: sistēmai jādarbojas arī bez autora, tāpēc par piekļuvi, datiem un nodošanu vienojamies pašā sākumā.'
      },
      encrypted1on1: {
        title: 'Encrypted 1-on-1',
        kind: 'Alternatīva HR servisam uz sava servera',
        problem: 'Vadītājam un darbiniekam vajag godīgus sarunu pierakstus, bet reti kurš vēlas, lai tos varētu izlasīt svešā mākonī.',
        built: 'Platforma individuālām sarunām: pilnīga šifrēšana starp dalībniekiem, sešas valodas, veidnes un pārskati. To uzstāda uz paša uzņēmuma servera.',
        result: 'Atvērts pirmkods, gatava darbam. Atbildes, komentāri un privātās piezīmes tiek šifrētas pārlūkā, tāpēc servera administrators tās nevar izlasīt.'
      },
      makers: {
        title: 'makers.lv',
        kind: 'Kopienas platforma',
        problem: 'Latvijā radītiem projektiem nebija vienkāršas kopīgas vietas, kur tos atrast un apspriest.',
        built: 'Katalogs trīs valodās: meklēšana, profili, komentāri, moderēšana un pieslēgšanās bez paroles.',
        result: 'Darbojas, pirmkods ir atvērts. Viss produkts ietilpst vienā aptuveni 17 MB pakotnē: to ir lēti uzturēt un viegli pārcelt uz jebkuru serveri.'
      },
      ari: {
        title: 'Ari CRM',
        kind: 'CRM ar piekļuvi MI aģentiem',
        problem: 'Parasta CRM sistēma glabā kontaktu vēsturi svešā mākonī, un droši pieslēgt tai MI palīgu ir grūti.',
        built: 'CRM sistēma uz sava servera: pilna izmaiņu vēsture, spraudņi, atvērts API un pieslēgums MI aģentiem (MCP).',
        result: 'Pirmkods un dokumentācija ir publiski pieejami. Īpašnieks pats izlemj, kur glabājas dati un kuri aģenti tos redz.'
      },
      receipts: {
        title: 'Rimi čeku nolasītājs',
        kind: 'No dokumenta līdz datiem',
        problem: 'Rimi čekus sūta e-pastā kā attēlu PDF failā. Cilvēks to var izlasīt, bet ne Excel, ne grāmatvedības programma ar to strādāt nevar.',
        built: 'Programma no čeka nolasa preces, cenas, atlaides, PVN un maksājumus. Tā darbojas lokāli, bez mākoņpakalpojumiem un MI, un katru rezultātu pārbauda pēc paša čeka kopsummām.',
        result: 'Pārbaudīta ar aptuveni 1000 īstiem 2021.–2026. gada čekiem: visos summas sakrīt, un viena čeka apstrāde aizņem ap 0,3 sekundēm. Pirmkods ir atvērts.'
      },
      automation: {
        title: 'Privāta automatizācija',
        kind: 'Lokāls MI un integrācijas',
        problem: 'Parasti e-pasts, dokumenti un sensori nav savstarpēji saistīti, bet sūtīt privātus datus uz svešu mākoni, lai tos savienotu, negribas.',
        built: 'E-pasta apstrāde ar čatbotu, datu vākšana no dažādiem avotiem vienā datubāzē un datorredze, kas pilnībā darbojas uz lokāla datora.',
        result: 'Katru dienu darbojas uz maniem serveriem. Kods ir slēgts, bet pieeju varu parādīt un izskaidrot.'
      }
    },
    moreTitle: 'Citi strādājoši projekti',
    more: {
      yolo: 'Filmu katalogs: vairāk nekā miljons lapu uz servera ar 1 kodolu un 1 GB atmiņas.',
      obsidian: 'Google Contacts sinhronizācija ar Obsidian, pieejama oficiālajā spraudņu katalogā.',
      minimalist: 'Ātra statiska vietne trīs valodās, bez izsekotājiem.'
    },
    since: 'Produktus veidoju un ieviešu kopš 2012. gada.'
  },
  process: {
    title: 'Īsa, mērķtiecīga izstrāde. Pēc tam mierīga uzturēšana par nelielu maksu.',
    lead: 'Jūs maksājat par intensīvu darbu, kamēr sistēma top, nevis uzturat pastāvīgu komandu pēc nodošanas.',
    steps: [
      { title: 'Izpēte', text: 'Izejam cauri reālajam procesam ar cilvēkiem, kuri to veic, un vienojamies, kāds uzdevums jāatrisina pirmajai versijai.' },
      { title: 'Prototips', text: 'Jūs jau agri izmēģināt strādājošu prototipu, kamēr mainīt virzienu vēl ir lēti.' },
      { title: 'Ieviešana', text: 'Pārceļam datus, komanda sāk strādāt, un es pielaboju to, ko atklāj ikdienas darbs.' },
      { title: 'Nodošana', text: 'Jūs saņemat kodu, piekļuves tiesības, dokumentāciju un pārbaudītu veidu, kā atjaunot datus no rezerves kopijas.' }
    ],
    phases: [
      {
        name: 'Izstrāde',
        tempo: 'Dažas nedēļas, intensīvā tempā',
        text: 'Par apjomu, cenu un termiņiem vienojamies pirms sākuma. Mērķis ir strādājoša sistēma, nevis stundu skaits.',
        points: ['Tieša saziņa ar to, kurš izstrādā', 'Redzams rezultāts katru nedēļu', 'Testi, drošība un rezerves kopijas iekļautas']
      },
      {
        name: 'Uzturēšana',
        tempo: 'Neliela fiksēta maksa mēnesī',
        text: 'Stabilai sistēmai vajadzīga uzturēšana, nevis komanda. Par lielākām jaunām funkcijām vienojamies kā par atsevišķu posmu.',
        points: ['Savlaicīgi drošības atjauninājumi', 'Uzraudzība un rezerves kopiju pārbaude', 'Nelieli labojumi saskaņotā apjomā']
      }
    ]
  },
  ownership: {
    title: 'Neatkarība no piegādātājiem. Arī no manis.',
    lead: 'Nav jēgas nomainīt piegādātāju pret vienu neaizstājamu izstrādātāju. Tāpēc veidoju tā, lai jūs varētu turpināt bez manis.',
    items: [
      { title: 'Jūsu kods', text: 'No pirmās dienas atrodas jūsu repozitorijā, bez licences maksas par katru lietotāju.' },
      { title: 'Jūsu dati', text: 'Glabājas uz jūsu izvēlētiem serveriem. Mana piekļuve ir ierobežota, un jūs to varat atsaukt jebkurā brīdī.' },
      { title: 'Ierastas tehnoloģijas', text: 'Pārbaudīti atvērtā koda rīki, ko pazīst citi izstrādātāji, nevis slēgta, tikai man zināma tehnoloģija.' },
      { title: 'Viegli nodot citam', text: 'Dokumentācija un automātiskie testi ļauj darbu pārņemt citam izstrādātājam.' }
    ],
    proof: 'To var pārbaudīt manos atvērtā koda projektos. Obsidian spraudnim jaunas funkcijas ir pievienojuši trīs ārēji izstrādātāji. Projektam Encrypted 1-on-1 ir publisks lēmumu žurnāls: kas izlemts un kāpēc.',
    contributingLabel: 'Obsidian spraudnis: ceļvedis izstrādātājiem (angļu valodā)',
    decisionsLabel: 'Encrypted 1-on-1: lēmumu žurnāls (angļu valodā)',
    notTitle: 'Kad ieteikšu savu sistēmu neveidot',
    notLead: 'Pat ja programmatūru var izveidot ātri, ne katru sistēmu ir vērts veidot pašiem.',
    notItems: [
      'Gatavs produkts par saprātīgu cenu jau nosedz gandrīz visu vajadzīgo.',
      'Jums vajadzīga grāmatvedība vai maksājumu pieņemšana. Rakstīt to no nulles ir riskanti un dārgi. Labāk izvēlēties gatavu programmu, un es to savienošu ar jūsu sistēmu.',
      'Par pašu procesu vēl nav vienošanās. Programmatūra tikai nostiprinātu neskaidrību.'
    ]
  },
  background: {
    title: 'Pieredze, uz kuras tas balstās.',
    lead: 'Ko nozīmē uzticamība, iemācījos tur, kur kļūdas maksā dārgi, un vēlāk vadīju komandas, kas par to atbild.',
    items: [
      { period: '2025 — pašlaik', role: 'Engineering Manager', company: 'Mapon', text: 'Autoparku telemātika un IoT. Vadu izstrādes komandu un esmu ieviesis mākslīgo intelektu tās ikdienas darbā.' },
      { period: '2022 — 2025', role: 'Tehnisko projektu vadītājs', company: 'inbox.lv', text: 'Vadīju nacionālā e-pasta servisa un portāla izstrādes un infrastruktūras projektus, tostarp valodas modeļus uz paša uzņēmuma serveriem.' },
      { period: '2016 — 2021', role: 'Backend izstrādātājs', company: 'inbox.lv', text: 'Augstas slodzes servisi PHP valodā, datubāzes, kešatmiņa un rindas.' },
      { period: '2011 — 2016', role: 'Funkcionālais analītiķis', company: 'DNB banka', text: 'Bankas pamatsistēma: biznesa prasības pārvērtu risinājumos, kuros jāsakrīt katram centam.' }
    ],
    cvLabel: 'Pilns CV (angļu valodā)',
    writing: 'Rakstu arī par drošību un praktiskām tehnoloģijām. Maniem rakstiem vietnē Habr ir vairāk nekā 180 000 skatījumu.',
    writingLabel: 'Lasīt rakstus (krievu valodā)'
  },
  contact: {
    title: 'Pastāstiet, kas bremzē jūsu uzņēmumu.',
    lead: 'Pietiks ar dažiem teikumiem. Godīgi pateikšu, vai to ir vērts izstrādāt.',
    promptsLabel: 'Varat vienkārši atbildēt uz šiem trim jautājumiem:',
    prompts: ['Kas šobrīd tiek darīts manuāli?', 'Kādus rīkus izmantojat tagad?', 'Kam pēc diviem mēnešiem jābūt citādi?'],
    emailLabel: 'Rakstīt e-pastu',
    emailSubject: 'Uzdevums programmatūras izstrādei',
    copyLabel: 'Kopēt e-pasta adresi',
    copiedLabel: 'Nokopēts'
  },
  footer: { tagline: 'Programmatūra, kas pieder jums', top: 'Uz augšu' },
  notFound: { text: 'Šādas lapas nav.', link: 'Uz sākumlapu' }
};
