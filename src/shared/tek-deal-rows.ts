// The category lists of https://www.tek.no/beste-tilbud: the top row, then one row per category.
// Copied 2026-12-28 from the page's own public script (the categories are Prisjakt's slugs). They are
// kept here because the page itself is client-rendered and its script names change with every deploy.
// Tek's API ignores a slug it does not know as long as the row has others.
export const TEK_DEAL_ROWS: ReadonlyArray<{ title: string; categories: string }> = [
  { title: "Dagens gode kjøp", categories:
    "spillkonsoller baerbare-konsoller retro-spillkonsoll handkontroller kontrollere andre-spillkontroller " +
    "ratt-pedaler joystick-og-flykontroller gamingstoler vr-briller vr-tilbehor fpv-briller playstation-5-spill " +
    "ps5-spill xbox-series-x-s-spill nintendo-switch-spill nintendo-switch-2-spill pc-spill mobiltelefoner nettbrett " +
    "smartklokker pulsklokker-og-sportsklokker lesebrett deksel-for-mobiler skjermbeskyttelse mobilladere " +
    "tradlose-ladere portable-batterier ladestasjoner ladekabler usb-kabler usb-hubber apple-tilbehor " +
    "dokkingstasjoner-for-mobiler mobilholdere sporingsbrikker baerbare-datamaskiner stasjonaere-datamaskiner " +
    "pc-skjermer tastatur mus-pekeenheter musematter webkameraer datavesker dokkingstasjoner-for-datamaskiner " +
    "prosessorer-cpu skjermkort hovedkort ram-minne ddr4-minner so-dimm-minner stromforsyning kabinetter pc-vifter " +
    "pc-komponentkjolere skjermkortkjolere harddisk-kjolere vannavkjolingssystemer vannblokker-for-kjoling " +
    "vannradiatorer-for-kjoling vannpumper-for-kjoling vannbeholdere-for-kjoling kjolepasta viftekontrollere " +
    "optiske-enheter eksternt-grafikkortkabinett barebone-kabinetter eksterne-harddisker-ssd interne-harddisker " +
    "intern-solid-state-disker-ssd usb-minne secure-digital compact-flash-kort cfexpress-kort xqd-kort " +
    "minnekortlesere eksterne-harddiskkabinetter dokkingstasjoner-for-harddisker routere aksesspunkter-bro-repeatere " +
    "switcher nettverkskort tradlose-nettverkskort nettverkskabler nettverk-via-stromnettet brannmurer mobilmodem " +
    "bluetooth-adapter tv lydplanke projektorer projektorlerret hodetelefoner tilbehor-til-hodetelefoner " +
    "pc-hoyttalere mobilhoyttalere blu-ray-dvd-spillere dvd-spillere digital-tv-mottakere streaming-tilbehor " +
    "mediesenter radio dab-adaptere fjernkontroller hdmi-lyd-videokabler stromkabler veggfester-for-tv forsterkere " +
    "surroundforsterkere effektforsterkere forforsterkere surroundforforsterkere hoyttalerpakker-for-hjemmekino " +
    "gulvhoyttalere subwoofere senterhoyttalere utendorshoyttalere installasjonhoyttalere hoyttalerstativ-fester " +
    "hifi-mobler platespillere platespiller-tilbehor cd-spillere stereoanlegg digitale-systemkamera " +
    "digitale-kompaktkameraer videokameraer actionkameraer actionkameratilbehor droner tilbehor-til-droner objektiver " +
    "kamerastativ kameravesker batterigrep undervannshus polaroidkameraer instant-film engangskamera fotoskrivere " +
    "studiobelysning kameramonitor digital-fotoramme skrivere-multifunksjonsskrivere laserskrivere blekkskrivere " +
    "skannere dokumentskannere bordskannere blekkpatroner tonerkassetter kalkulatorer makuleringsmaskiner " +
    "robotstovsugere stovsugere sentralstovsugere stovsugerposer luftrensere luftfuktere avfuktere air-conditioners " +
    "varmepumper vifter varmeovner-og-radiatorer varmluftsvifter varmetepper skotorkere vindusvasker vaskemaskiner " +
    "torketromler torkeskap oppvaskmaskiner kjoleskap fryseskap kombiskap frysebokser vinskap-og-vinlagringsskap " +
    "komfyrer hybelkomfyrer innbyggingsovner innebygd-platetopper ventilatorer mikrobolgeovner kaffetraktere " +
    "espressomaskiner kaffekverner kapselmaskiner melkeskummer vannkokere brodristere airfryers-og-frityrgryter " +
    "foodprosessorer-kjokkenmaskiner miksere-og-blendere handmiksere stavmiksere riskokere slowcookers multicookers " +
    "sous-vide vaffeljern smorbrodgriller pizzaovner iskremmaskiner kullsyremaskiner karboneringsflasker " +
    "kullsyrepatron vakuumpakkere kjokkenvekter isbitmaskiner brodbakemaskiner saftsentrifuger pastamaskiner " +
    "skjaeremaskin-og-oppskjaersmaskin eggekokere elektriske-tannborster tannborstehoder barbermaskiner barberblad " +
    "harklippere-trimmer hartorkere harstylere ladyshavere fotbad massasjeapparater blodtrykksmalere febertermometer " +
    "smarte-plugger termostater smarte-laser overvakingskameraer ringeklokker dorklokker sensorer-alarmer " +
    "kontrollenheter-for-hjemmeautomatisering sendere-mottakere-for-hjemmeautomatisering robotgressklipper" },
  { title: "Mobiler og nettbrett", categories:
    "mobiltelefoner nettbrett" },
  { title: "TV", categories:
    "tv" },
  { title: "Hodetelefoner og øreplugger", categories:
    "hodetelefoner baerbare-datamaskiner tilbehor-til-hodetelefoner" },
  { title: "Robotstøvsugere og støvsugere", categories:
    "robotstovsugere stovsugere" },
  { title: "Bærbare datamaskiner", categories:
    "baerbare-datamaskiner" },
  { title: "PC-skjermer", categories:
    "pc-skjermer" },
  { title: "Mus og tastatur", categories:
    "mus-og-tastaturtilbehor kvm-switcher mus-pekeenheter musematter tastatur tegneplater" },
  { title: "Hjem og husholdning", categories:
    "airfryers-og-frityrgryter miksere-og-blendere brodbakemaskiner brodristere dampkokere eggkokere " +
    "foodprosessorer-kjokkenmaskiner handmiksere isbitmaskiner iskremmaskiner kjokkenvekter kjottkverner " +
    "kullsyremaskiner kullsyrepatron mattorker multicookers pastamaskiner pizzaovner popcornmaskiner saftsentrifuger " +
    "skjaeremaskin-og-oppskjaersmaskin smorbrodgriller stavmiksere symaskiner vaffeljern vannkokere oltappemaskiner " +
    "espressokanner-perkolatorer kaffekverner kaffepresser kaffetraktere melkeskummer mikrobolgeovner " +
    "air-conditioners akkumulatortanker avfuktere luftfuktere luftrensere pellets-og-vedbriketter vaerstasjoner " +
    "termostater tilbehor-for-inneklima varmeovner-og-radiatorer varmepumper varmluftsvifter varmvattenberedare " +
    "vedovner-og-peiser vifter dorklokker kontrollenheter-for-hjemmeautomatisering overvakingskameraer " +
    "sendere-mottakere-for-hjemmeautomatisering sensorer-alarmer smarte-laser nuppefjerner strykejern-og-toydampere " +
    "vindusvasker skotorkere" },
  { title: "Datautstyr", categories:
    "ddr4-minner ram-minne merkespesifikke-minner so-dimm-minner hovedkort kabinetter rack-kabinetter stromforsyning " +
    "pc-komponentkjolere minne-kjoler harddisk-kjolere fargeleggingsboker vannblokker-for-kjoling " +
    "vannradiatorer-for-kjoling vannpumper-for-kjoling vannbeholdere-for-kjoling viftegitter viftekontrollere " +
    "pc-vifter kontrollere lydkort optiske-enheter prosessorer-cpu skjermkort tv-kort videoredigering mac-spill " +
    "datamaskinholdere-og-nettbrettholdere dokkingstasjoner-for-datamaskiner dokkingstasjoner-for-harddisker " +
    "eksternt-grafikkortkabinett hardvarekalibratorer pc-hoyttalere sikkerhetsnokler 3d-filament 3d-skriver " +
    "blekkpatroner blekkskrivere fotoskrivere laserskrivere matriseskrivere skrivere-multifunksjonsskrivere " +
    "varmekamera bordskannere dokumentskannere skannere 3d-printertilbehor tonerkassetter etikettskrivere ups " +
    "usb-hubber webkameraer tomme-plater dvd-plater-for-lagring eksterne-harddiskkabinetter eksterne-harddisker-ssd " +
    "interne-harddisker intern-solid-state-disker-ssd cfexpress-kort compact-flash-kort memory-stick-kort " +
    "secure-digital xqd-kort minnekortlesere nas-servere usb-minne aksesspunkter-bro-repeatere antenner " +
    "bluetooth-adapter brannmurer mobilmodem nettverk-via-stromnettet nettverkskort routere skriverservere switcher " +
    "tradlose-nettverkskort barebone-kabinetter enkortsdata lesebrett stasjonare-datamaskiner kontorprogram " +
    "vr-briller vr-tilbehor" },
  { title: "Hi-Fi", categories:
    "lydplanke radio stereoanlegg surroundhoyttalere-stativhoyttalere cd-spillere baerbare-cd-spillere gulvhoyttalere " +
    "senterhoyttalere installasjonhoyttalere mobilhoyttalere hifi-mobler mediesenter effektforsterkere forforsterkere " +
    "forsterkere surround-forforsterkere surroundforsterkere tunere projektorlerret projektorer" },
  { title: "Hygiene", categories:
    "elektriske-tannborster barbermaskiner harstylere hartorkere harklippere-trimmer" },
  { title: "Smartklokker og treningsklokker", categories:
    "pulsklokker-og-sportsklokker aktivitetsmaler smartklokker radiostyrte-leker" },
  { title: "Sport og friluft", categories:
    "termos-og-vakuumflasker stormkjokken multiverktoy telt liggeunderlag roykeavvenning campinglykter campingdusjer " +
    "hodelykter fiskesett myggfeller-myggbeskyttelse" },
  { title: "Spill og gaming", categories:
    "spillkonsoller andre-spillkontroller annet-spilltilbehor handkontroller joystick-og-flykontroller ratt-pedaler " +
    "gamingstoler baerbare-konsoller" },
  { title: "Hage & Verktøy", categories:
    "boremaskiner-og-skrumaskiner skrumaskiner-og-spikerpistoler borhammere-og-betongvibratorer borsett-og-bitssett " +
    "blad-kappeskiver verktoybatterier kompressorer stromstasjon malesproyter-og-airbrush " +
    "multiverktoy-slipe-sag-kutte stromaggregat sveiseapparat soyleboremaskiner verktoypakker handsager " +
    "verktoyoppbevaring betongblandere betongslipemaskiner varmluftspistol metallslipemaskiner elektriske-hovler " +
    "fresmaskin lamellfreser losvipper gjearsager vinkelslipere tigersager sirkelsager vertikaltrimmere snofreser " +
    "maskiner-for-hagemaskiner hoytrykksspylere hagesofaer gassflasker griller grilltilbehor pizza-tilbehor " +
    "pizzaovner hagebelysning lyktestolper taklamper-for-utebruk vegglamper-for-utebruk robotgressklipper" },
];
