// Built-in ingredient catalogue and flavour pairings.
//
// Catalogue lines: "name | alias | alias". A "!" after the name marks a staple
// (flour, sugar, butter...): staples are in the graph but never suggested as flavours.
// Pairings: "a + b" lines, canonical names only. Recipes add more edges on top of these.
import type { CatalogItem, Family } from "../types";

const CATALOG: Record<Family, string> = {
  jauhot: `
vehnäjauho! | vehnäjauhot | puolikarkea vehnäjauho | jauho | jauhot | taikinajauho
erikoisvehnäjauho! | erikoisvehnäjauhot | leipäjauho | pizzajauho | tipo 00 -jauho
perunajauho! | perunatärkkelys | maissitärkkelys | maizena
korppujauho! | korppujauhot
ruisjauho | ruisjauhot | täysjyväruisjauho | hiivaleipäjauho
grahamjauho | grahamjauhot | täysjyvävehnäjauho
spelttijauho | spelttijauhot | täysjyväspelttijauho
kaurahiutale | kaurahiutaleet | kaurahiutaleita | kaura | kaurahiutaleita
kaurajauho | kaurajauhot | kauralese
ohrajauho | ohrajauhot | ohrahiutale
mannasuurimo | mannaryyni | mannasuurimoita
tattarijauho | tattari
ruismallas | ruismallasjauho | mallas | maltaat
`,
  neste: `
maito! | täysmaito | kevytmaito | maitoa
vesi! | vettä | lämmin vesi | haalea vesi | kylmä vesi | kiehuva vesi
kerma | kuohukerma | vispikerma | kermaa | kuohukermaa | vaahtoutuva kerma
ruokakerma | ruokakermaa | kaurakerma
kermaviili | kermaviiliä | smetana | ranskankerma | creme fraiche
piimä | piimää | kefiri
jogurtti | maustamaton jogurtti | turkkilainen jogurtti | jogurttia | kreikkalainen jogurtti
maitotiiviste | kondensoitu maito | makeutettu maitotiiviste
olut | tumma olut | porter | vaalea olut
vaniljakastike | vaniljakastiketta | vaniljakreemi
`,
  rasva: `
voi! | voita | suolaton voi | suolainen voi | sulatettu voi | margariini | leivontamargariini
öljy! | rypsiöljy | ruokaöljy | öljyä | neutraali öljy
oliiviöljy | oliiviöljyä | ekstra-neitsytoliiviöljy
kookosöljy
`,
  sokeri: `
sokeri! | sokeria | hienosokeri | kidesokeri
fariinisokeri | ruskea sokeri | fariinisokeria | ruokosokeri | muscovado
tomusokeri! | tomusokeria
raesokeri | helmisokeri | raesokeria
siirappi | tumma siirappi | vaalea siirappi | siirappia | kultasiirappi
hunaja | hunajaa
vaahterasiirappi
kinuski | karamelli | toffee | kinuskikastike | dulce de leche | kinuskia
`,
  kohote: `
hiiva! | tuorehiiva | hiivaa | kuivahiiva | kuivahiivaa | leivinhiiva
leivinjauhe! | leivinjauhetta
ruokasooda! | soodaa | sooda | natriumbikarbonaatti
hapanjuuri | juuri | ruisjuuri | raski
`,
  muna: `
kananmuna! | muna | munaa | kananmunaa | kananmunat | munat | munankeltuainen | keltuainen | keltuaista | munanvalkuainen | valkuainen | valkuaista | voiteluun muna
`,
  mauste: `
suola! | suolaa | hienosuola | merisuola | sormisuola | ripaus suolaa
kaneli | kanelia | jauhettu kaneli | kanelitanko
kardemumma | kardemummaa | jauhettu kardemumma | kardemummansiemen | kardemummansiemeniä | murskattu kardemumma
vanilja | vaniljatanko | vaniljauute | vaniljauutetta | vaniljajauhe | vaniljasokeri | vaniljasokeria | vaniljapasta
inkivääri | inkivääriä | jauhettu inkivääri | tuore inkivääri | raastettu inkivääri
neilikka | neilikkaa | jauhettu neilikka
muskottipähkinä | muskotti | raastettu muskottipähkinä
anis | tähtianis | aniksensiemen
fenkoli | fenkolinsiemen | fenkolinsiemeniä
kumina | kuminaa | kuminansiemen | jeeprakumina | juustokumina
pomeranssi | pomeranssinkuori | pomeranssinkuorta
piparkakkumauste | piparkakkumaustetta | maustepippuri
chili | chilihiutale | chilihiutaleet | chiliä | chilijauhe
mustapippuri | pippuri | pippuria | mustapippuria | rouhittu mustapippuri
paprikajauhe | savupaprika | savupaprikajauhe
kurkuma
sahrami
`,
  yrtti: `
rosmariini | rosmariinia | tuore rosmariini
timjami | timjamia | tuore timjami
basilika | basilikaa | tuore basilika
oregano | oreganoa
tilli | tilliä
persilja | persiljaa
ruohosipuli | ruohosipulia
minttu | minttua
salvia | salviaa
laventeli
`,
  marja: `
mustikka | mustikoita | mustikat | pakastemustikka | pakastemustikoita | metsämustikka
puolukka | puolukoita | puolukat
vadelma | vadelmia | vadelmat | pakastevadelma
mansikka | mansikoita | mansikat
lakka | hilla | lakkoja | hillaa
karpalo | karpaloita | kuivattu karpalo | kuivattuja karpaloita
herukka | mustaherukka | punaherukka | herukoita | mustaherukoita
tyrni | tyrnimarja | tyrnimehu
kirsikka | kirsikoita | hapankirsikka
karviainen | karviaisia
hillo | hilloa | vadelmahillo | mansikkahillo | luumuhillo | hilloja
`,
  hedelmä: `
omena | omenaa | omenat | omenoita | omenasose | happamia omenoita | hapan omena
päärynä | päärynää | päärynöitä
banaani | banaania | banaanit | kypsä banaani | kypsää banaania | ylikypsää banaania
sitruuna | sitruunaa | sitruunamehu | sitruunan mehu | sitruunankuori | sitruunan kuori | sitruunan raastettu kuori
appelsiini | appelsiinia | appelsiinimehu | appelsiinin mehu | appelsiininkuori | appelsiinin kuori | appelsiinin raastettu kuori
lime | limetti | limen kuori | limen mehu
raparperi | raparperia | raparperin varsia
luumu | luumuja | kuivattu luumu | luumusose | kuivattuja luumuja
rusina | rusinoita | rusinat
taateli | taateleita | kuivattu taateli
aprikoosi | aprikooseja | kuivattu aprikoosi | kuivattuja aprikooseja
kookos | kookoshiutale | kookoshiutaleita | kookoshiutaleet | kookosmaito
ananas | ananasta
`,
  pähkinä: `
manteli | manteleita | mantelit | mantelijauhe | mantelijauho | mantelirouhe | mantelilastu | mantelilastuja | mantelimassa | kuoritut mantelit
hasselpähkinä | hasselpähkinöitä | hasselpähkinärouhe | hasselpähkinät
saksanpähkinä | saksanpähkinöitä | saksanpähkinät
pekaanipähkinä | pekaanipähkinöitä | pekaanipähkinät
pistaasi | pistaasipähkinä | pistaaseja | pistaasipähkinöitä
maapähkinä | maapähkinöitä | maapähkinävoi
auringonkukansiemen | auringonkukansiemeniä | auringonkukansiemenet
kurpitsansiemen | kurpitsansiemeniä | kurpitsansiemenet
seesaminsiemen | seesaminsiemeniä | seesami | seesaminsiemenet
pellavansiemen | pellavansiemeniä | pellavarouhe | pellavarouhetta
unikonsiemen | unikonsiemeniä | unikko
`,
  suklaa: `
tumma suklaa | tummaa suklaata | suklaa | suklaata | suklaarouhe | tumma levysuklaa | suklaanappi | suklaanappeja | leivontasuklaa | suklaarouhetta
maitosuklaa | maitosuklaata
valkosuklaa | valkoinen suklaa | valkosuklaata | valkosuklaarouhe
kaakaojauhe | kaakao | kaakaota | kaakaojauhetta | tummaa kaakaojauhetta
kahvi | vahva kahvi | espresso | kahvia | pikakahvi | vahvaa kahvia | pikakahvijauhe
lakritsi | lakritsijauhe | salmiakki
`,
  juusto: `
juusto | juustoraaste | emmental | raastettu juusto | edam | kermajuusto | juustoa | cheddar | gouda
parmesaani | parmesaanijuusto | grana padano | parmesaania
feta | fetajuusto | salaattijuusto | fetaa
mozzarella | mozzarellaa
tuorejuusto | tuorejuustoa | maustamaton tuorejuusto
mascarpone | mascarponea
vuohenjuusto | vuohenjuustoa
sinihomejuusto | aura | gorgonzola
rahka | maitorahka | rahkaa | kvarkki
`,
  liha: `
kinkku | savukinkku | keittokinkku | kinkkua | kinkkusuikale
pekoni | pekonia | pekonisuikale
jauheliha | naudan jauheliha | jauhelihaa
kana | broileri | kananpaisti | broilerinsuikale
lohi | savulohi | kylmäsavulohi | lohta
tonnikala | tonnikalaa
salami | chorizo
`,
  kasvis: `
sipuli | sipulia | keltasipuli | punasipuli | kevätsipuli | silottisipuli
valkosipuli | valkosipulinkynsi | valkosipulinkynttä | valkosipulia | valkosipulinkynnet
tomaatti | kirsikkatomaatti | tomaatteja | tomaattimurska | tomaattipyree | tomaattipyreetä | tomaattimurskaa
aurinkokuivattu tomaatti | aurinkokuivattuja tomaatteja
oliivi | oliiveja | mustat oliivit | kalamata | vihreät oliivit | kalamata-oliivit
pinaatti | pinaattia | pakastepinaatti | lehtipinaatti
sieni | sieniä | herkkusieni | herkkusieniä | suppilovahvero | kantarelli | metsäsieni
peruna | perunaa | perunat | keitetty peruna | perunamuusi | keitettyjä perunoita
porkkana | porkkanaa | porkkanaraaste | raastettu porkkana | porkkanoita
kesäkurpitsa | kesäkurpitsaa
kurpitsa | kurpitsasose | myskikurpitsa | kurpitsaa
paprika | paprikaa | punainen paprika
purjo | purjoa | purjosipuli
parsakaali | parsakaalia
kaali | valkokaali | kaalia
riisi | puuroriisi | riisiä | riisipuuro
maissi | maissia
punajuuri | punajuurta
kapris | kapriksia
`,
  muu: `
pesto | basilikapesto | pestoa
sinappi | dijonsinappi | sinappia
liivate | liivatelehti | liivatelehteä | gelatiini
etikka | viinietikka | omenaviinietikka | väkiviinaetikka
rommi | tumma rommi | rommia
`,
};

const PAIRS = `
kaneli + kardemumma
kaneli + omena
kaneli + päärynä
kaneli + rusina
kaneli + saksanpähkinä
kaneli + pekaanipähkinä
kaneli + kahvi
kaneli + luumu
kaneli + kurpitsa
kaneli + porkkana
kaneli + banaani
kaneli + fariinisokeri
kardemumma + appelsiini
kardemumma + kahvi
kardemumma + raparperi
kardemumma + päärynä
kardemumma + manteli
kardemumma + vanilja
vanilja + mustikka
vanilja + mansikka
vanilja + raparperi
vanilja + vadelma
vanilja + kerma
vanilja + valkosuklaa
vanilja + omena
vanilja + kirsikka
inkivääri + sitruuna
inkivääri + päärynä
inkivääri + appelsiini
inkivääri + kurpitsa
inkivääri + tumma suklaa
inkivääri + raparperi
neilikka + appelsiini
neilikka + piparkakkumauste
piparkakkumauste + siirappi
piparkakkumauste + appelsiini
pomeranssi + siirappi
anis + fenkoli
anis + ruisjauho
fenkoli + ruisjauho
kumina + ruisjauho
kumina + juusto
tumma suklaa + kahvi
tumma suklaa + appelsiini
tumma suklaa + vadelma
tumma suklaa + kirsikka
tumma suklaa + hasselpähkinä
tumma suklaa + chili
tumma suklaa + minttu
tumma suklaa + lakritsi
tumma suklaa + banaani
tumma suklaa + pekaanipähkinä
maitosuklaa + maapähkinä
maitosuklaa + kinuski
valkosuklaa + vadelma
valkosuklaa + sitruuna
valkosuklaa + lakka
valkosuklaa + pistaasi
valkosuklaa + puolukka
valkosuklaa + kookos
kahvi + kinuski
kahvi + hasselpähkinä
kahvi + mascarpone
kinuski + omena
kinuski + banaani
kinuski + pekaanipähkinä
kinuski + suola
lakritsi + valkosuklaa
mustikka + sitruuna
mustikka + rahka
mustikka + kardemumma
mustikka + kaneli
puolukka + kaneli
puolukka + appelsiini
puolukka + omena
puolukka + piparkakkumauste
vadelma + sitruuna
vadelma + manteli
vadelma + rahka
vadelma + mansikka
mansikka + raparperi
mansikka + minttu
mansikka + kerma
lakka + kerma
lakka + manteli
karpalo + appelsiini
karpalo + valkosuklaa
herukka + vanilja
herukka + manteli
tyrni + appelsiini
tyrni + valkosuklaa
kirsikka + manteli
raparperi + appelsiini
omena + manteli
omena + karpalo
omena + rusina
omena + kaurahiutale
omena + juusto
päärynä + sinihomejuusto
päärynä + saksanpähkinä
banaani + saksanpähkinä
banaani + kookos
sitruuna + unikonsiemen
sitruuna + mustikka
sitruuna + timjami
sitruuna + manteli
sitruuna + rahka
appelsiini + manteli
appelsiini + taateli
appelsiini + rommi
luumu + manteli
luumu + rommi
rusina + rommi
taateli + saksanpähkinä
taateli + kahvi
kookos + lime
kookos + ananas
lime + vadelma
manteli + aprikoosi
hasselpähkinä + kaakaojauhe
pistaasi + vadelma
pistaasi + sitruuna
seesaminsiemen + ruisjauho
auringonkukansiemen + ruisjauho
kurpitsansiemen + ruisjauho
pellavansiemen + ruisjauho
auringonkukansiemen + grahamjauho
kaurahiutale + hunaja
kaurahiutale + rusina
hunaja + manteli
hunaja + sitruuna
hunaja + rosmariini
ruisjauho + siirappi
ruisjauho + piimä
ruisjauho + ruismallas
ruisjauho + hapanjuuri
grahamjauho + hunaja
juusto + valkosipuli
juusto + kinkku
juusto + sipuli
juusto + pekoni
juusto + sinappi
juusto + paprika
juusto + parsakaali
parmesaani + basilika
parmesaani + pesto
parmesaani + rosmariini
parmesaani + pinaatti
feta + pinaatti
feta + oliivi
feta + aurinkokuivattu tomaatti
feta + oregano
feta + kesäkurpitsa
feta + punajuuri
mozzarella + tomaatti
mozzarella + basilika
mozzarella + pesto
vuohenjuusto + punajuuri
vuohenjuusto + hunaja
vuohenjuusto + timjami
tuorejuusto + lohi
tuorejuusto + tilli
tuorejuusto + ruohosipuli
rosmariini + oliiviöljy
rosmariini + peruna
rosmariini + valkosipuli
rosmariini + oliivi
rosmariini + sormisuola
timjami + sieni
timjami + sipuli
basilika + tomaatti
oregano + tomaatti
tilli + lohi
tilli + peruna
persilja + valkosipuli
valkosipuli + oliiviöljy
valkosipuli + sieni
valkosipuli + pinaatti
sipuli + pekoni
sipuli + kumina
tomaatti + oliivi
tomaatti + aurinkokuivattu tomaatti
aurinkokuivattu tomaatti + oliivi
aurinkokuivattu tomaatti + basilika
oliivi + oliiviöljy
pinaatti + muskottipähkinä
sieni + kerma
pekoni + purjo
kinkku + purjo
kinkku + sinappi
lohi + purjo
lohi + sitruuna
kana + paprika
jauheliha + sipuli
peruna + sipuli
porkkana + rusina
porkkana + tuorejuusto
kurpitsa + kurpitsansiemen
kesäkurpitsa + sitruuna
paprika + chili
riisi + kananmuna
riisi + voi
chili + juusto
chili + lime
savupaprika + juusto
`;

function slash(text: string) {
  return text.trim().split("\n").map((l) => l.trim()).filter(Boolean);
}

export const BUILTIN_CATALOG: CatalogItem[] = (Object.keys(CATALOG) as Family[]).flatMap((family) =>
  slash(CATALOG[family]).map((line) => {
    const [head, ...aliases] = line.split("|").map((s) => s.trim().toLowerCase());
    const staple = head.endsWith("!");
    const name = head.replace(/!$/, "").trim();
    return { name, family, aliases, ...(staple ? { staple: true } : {}) };
  }),
);

export const BUILTIN_PAIRS: [string, string][] = slash(PAIRS).map((line) => {
  const [a, b] = line.split("+").map((s) => s.trim().toLowerCase());
  return [a, b];
});

export const FAMILY_LABELS: Record<Family, string> = {
  jauhot: "Jauhot ja viljat",
  neste: "Maito ja nesteet",
  rasva: "Rasvat",
  sokeri: "Sokerit",
  kohote: "Kohotteet",
  muna: "Munat",
  mauste: "Mausteet",
  yrtti: "Yrtit",
  marja: "Marjat",
  hedelmä: "Hedelmät",
  pähkinä: "Pähkinät ja siemenet",
  suklaa: "Suklaa ja kahvi",
  juusto: "Juustot ja rahka",
  liha: "Liha ja kala",
  kasvis: "Kasvikset",
  muu: "Muut",
};

/** Node colours in the flavour graph, readable on both light and dark backgrounds. */
export const FAMILY_COLORS: Record<Family, string> = {
  jauhot: "#c9a46a",
  neste: "#8fb3c9",
  rasva: "#e6c55a",
  sokeri: "#d9a0b8",
  kohote: "#b8a58c",
  muna: "#f0b94a",
  mauste: "#c4632a",
  yrtti: "#6f9a4e",
  marja: "#7a5bb5",
  hedelmä: "#e8892b",
  pähkinä: "#9a6b3f",
  suklaa: "#6b3d22",
  juusto: "#e0c36e",
  liha: "#c25b5b",
  kasvis: "#4f8f6a",
  muu: "#8a8a8a",
};
