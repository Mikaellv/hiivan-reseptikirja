import type { SeedRecipe } from "./seed";

export const SWEET: SeedRecipe[] = [
  {
    id: "korvapuustit",
    title: "Korvapuustit",
    category: "Pullat",
    flavours: ["kaneli", "kardemumma"],
    servings: "30 kpl",
    description: "Klassiset kanelipullat mehevällä voitäytteellä.",
    ing: `Taikina:
5 dl maito
40 g hiiva
120 g sokeri
2 tl suola
1 tl kardemumma
150 g voi
800 g vehnäjauho*
Täyte:
100 g voi
100 g fariinisokeri
2 rkl kaneli
Voiteluun:
1 kananmuna`,
    steps: `Lämmitä maito kädenlämpöiseksi ja liuota hiiva siihen.
Sulata voi ja sekoita se maitoon sokerin, suolan ja kardemumman kanssa.
Lisää jauhot vähitellen ja vaivaa taikinaa noin kymmenen minuuttia.
Anna taikinan kohota liinan alla noin 40 minuuttia.
Levitä taikina suorakaiteeksi, sivele täytteellä ja kääri tiukasti rullalle.
Leikkaa 3 cm paloiksi, nosta pellille ja anna kohota 20 minuuttia.
Sivele munalla ja paista 225 °C:ssa 8–10 minuuttia.`,
  },
  {
    id: "kardemummapulla",
    title: "Kardemummapulla",
    category: "Pullat",
    flavours: ["kardemumma"],
    servings: "24 kpl",
    description: "Pehmeä pullataikina, jossa kardemumma tuntuu joka puraisussa.",
    ing: `Taikina:
4 dl maito
30 g hiiva
110 g sokeri
2 tl suola
2 tl kardemumma
120 g voi
1 kananmuna
700 g vehnäjauho*
Päällä:
2 rkl raesokeri
1 kananmuna`,
    steps: `Lämmitä maito kädenlämpöiseksi ja sekoita siihen hiiva.
Lisää sokeri, suola, kardemumma, sulatettu voi ja kananmuna.
Vaivaa jauhot joukkoon vähitellen, noin 10 minuuttia.
Anna taikinan kohota liinan alla noin 45 minuuttia.
Muotoile 24 pullaa ja anna kohota pellillä 30 minuuttia.
Sivele pinta kananmunalla ja ripottele raesokeri päälle.
Paista 225 °C:ssa 8–10 minuuttia.`,
  },
  {
    id: "vaniljapullat",
    title: "Vaniljapullat",
    category: "Pullat",
    flavours: ["vanilja"],
    servings: "20 kpl",
    description: "Vaaleat, pehmeät pullat, joissa on vaniljasokeria.",
    ing: `Taikina:
2,5 dl maito
25 g hiiva
75 g sokeri
1 tl vaniljasokeri
1,5 tl suola
75 g voi
1 kananmuna
500 g vehnäjauho*`,
    steps: `Lämmitä maito haaleaksi ja liuota hiiva siihen.
Sekoita joukkoon sokeri, vaniljasokeri, suola ja sulatettu voi.
Lisää kananmuna ja jauhot, ja vaivaa noin kymmenen minuuttia.
Anna taikinan kohota peitettynä noin puolen tunnin ajan.
Muotoile 20 pullaa, nosta leivinpaperin päälle ja anna kohota 30 minuuttia.
Paista 225 °C:ssa 8–10 minuuttia.`,
  },
  {
    id: "mustikkapullat",
    title: "Mustikkapullat",
    category: "Pullat",
    flavours: ["mustikka", "vanilja"],
    servings: "12 kpl",
    description: "Pullat, joiden sisällä on mehukas mustikkatäyte.",
    ing: `Taikina:
2 dl maito
20 g hiiva
60 g sokeri
1 tl suola
80 g voi
1 kananmuna
400 g vehnäjauho*
Täyte:
150 g mustikka
1 rkl sokeri
1 rkl perunajauho`,
    steps: `Sulata voi ja lämmitä maito haaleaksi.
Liuota hiiva maitoon ja sekoita joukkoon sokeri, suola, voi ja kananmuna.
Vaivaa jauhot joukkoon ja anna taikinan kohota kulhossa noin tunnin.
Sekoita mustikat, sokeri ja perunajauho keskenään.
Jaa taikina 12 palaan, painele pohjat litteiksi ja nosta täyte keskelle.
Nypi reunat kiinni ja anna kohota 30 minuuttia.
Paista 200 °C:ssa noin 12 minuuttia.`,
  },
  {
    id: "mustikkapiirakka",
    title: "Mustikkapiirakka",
    category: "Piirakat",
    flavours: ["mustikka"],
    servings: "1 vuoka (24 cm)",
    description: "Murupohjainen mustikkapiirakka, joka ei vaadi kaulimista.",
    ing: `Pohja:
125 g voi
1 dl sokeri
1 kananmuna
1 tl leivinjauhe
210 g vehnäjauho*
Täyte:
400 g mustikka
2 rkl sokeri
1 rkl perunajauho`,
    steps: `Vaivaa pehmeä voi, sokeri ja kananmuna tasaiseksi massaksi.
Sekoita joukkoon vehnäjauho ja leivinjauhe.
Painele kaksi kolmasosaa taikinasta voideltuun vuokaan.
Sekoita mustikat, sokeri ja perunajauho ja levitä ne taikinan päälle.
Murenna loppu taikina täytteen päälle.
Paista 200 °C:ssa 30–35 minuuttia.`,
  },
  {
    id: "omenapiirakka",
    title: "Omenapiirakka",
    category: "Piirakat",
    flavours: ["omena", "kaneli"],
    servings: "1 vuoka (24 cm)",
    description: "Kanelinen omenapiirakka, jossa taikina on kevyt ja omenat ovat esillä.",
    ing: `Taikina:
150 g voi
1,5 dl sokeri
2 kananmunaa
240 g vehnäjauho*
1 tl leivinjauhe
Täyte:
4 omena
1 rkl sokeri
1 tl kaneli`,
    steps: `Vaivaa voi ja sokeri vaahdoksi.
Lisää munat yksi kerrallaan ja sekoita joukkoon jauhot ja leivinjauhe.
Levitä taikina voideltuun vuokaan.
Kuori omenat, leikkaa lohkoiksi ja sekoita ne sokerin ja kanelin kanssa.
Asettele omenat taikinan päälle ja paina niitä hieman.
Paista 175 °C:ssa noin 40 minuuttia.`,
  },
  {
    id: "raparperipiirakka",
    title: "Raparperipiirakka",
    category: "Piirakat",
    flavours: ["raparperi", "vanilja"],
    servings: "1 vuoka (24 cm)",
    description: "Happamuudeltaan raikas raparperipiirakka kesän ensimmäisistä varsista.",
    ing: `Pohja:
125 g voi
1 dl sokeri
1 kananmuna
210 g vehnäjauho*
1 tl leivinjauhe
Täyte:
400 g raparperi
1 dl sokeri
1 tl vanilja
1 rkl perunajauho`,
    steps: `Pilko raparperit noin kahden sentin paloiksi.
Vaivaa voi, sokeri ja kananmuna tasaiseksi.
Lisää vehnäjauho ja leivinjauhe ja painele taikina voideltuun vuokaan pohjaksi.
Sekoita raparperit, sokeri, vanilja ja perunajauho keskenään.
Levitä täyte taikinan päälle.
Paista 200 °C:ssa noin 40 minuuttia.`,
  },
  {
    id: "puolukkapiirakka",
    title: "Puolukkapiirakka",
    category: "Piirakat",
    flavours: ["puolukka", "kaneli"],
    servings: "1 vuoka (24 cm)",
    description: "Kanelinen pohja ja puolukkatäyte, joka on hieman hapokas.",
    ing: `Pohja:
125 g voi
1 dl sokeri
1 kananmuna
210 g vehnäjauho*
1 tl leivinjauhe
1 tl kaneli
Täyte:
300 g puolukka
1 dl sokeri
1 rkl perunajauho`,
    steps: `Sekoita voi ja sokeri, lisää kananmuna ja kaneli.
Lisää vehnäjauho ja leivinjauhe, ja vaivaa lyhyeksi taikinaksi.
Painele taikina vuoan pohjalle ja reunoille.
Sekoita puolukat, sokeri ja perunajauho ja levitä täyte pohjalle.
Paista 200 °C:ssa noin 35 minuuttia.
Anna jäähtyä ennen leikkaamista.`,
  },
  {
    id: "mustikkamuffinit",
    title: "Mustikkamuffinit",
    category: "Muffinit",
    flavours: ["mustikka", "vanilja"],
    servings: "12 kpl",
    description: "Kevyet muffinit, joissa mustikat pysyvät kypsinä ja mehukkaina.",
    ing: `Taikina:
2 kananmunaa
1,5 dl sokeri
1 dl rypsiöljy
1,5 dl piimä
1 tl vanilja
270 g vehnäjauho*
2 tl leivinjauhe
0,5 tl suola
150 g mustikka`,
    steps: `Lämmitä uuni 200 °C:seen ja vuoraa muffinivuoka paperikupeilla.
Vatkaa munat ja sokeri vaahdoksi.
Lisää öljy, piimä ja vanilja ja sekoita.
Sekoita jauhot, leivinjauhe ja suola erikseen ja lisää ne taikinaan.
Kääntele mustikat varovasti taikinaan.
Jaa taikina kupeihin ja paista 20 minuuttia.`,
  },
  {
    id: "suklaamuffinit",
    title: "Suklaamuffinit",
    category: "Muffinit",
    flavours: ["suklaa", "kahvi"],
    servings: "12 kpl",
    description: "Tummat ja mehevät suklaamuffinit kahvin kanssa.",
    ing: `Taikina:
2 kananmunaa
2 dl sokeri
1 dl öljy
1,5 dl piimä
0,5 dl kahvi
240 g vehnäjauho*
3 rkl kaakaojauhe
1 tl leivinjauhe
1 tl ruokasooda
100 g tumma suklaa`,
    steps: `Lämmitä uuni 180 °C:seen ja vuoraa muffinivuoka paperikupeilla.
Vatkaa munat ja sokeri vaahdoksi.
Lisää öljy, piimä ja kahvi.
Sekoita vehnäjauho, kaakao, leivinjauhe ja ruokasooda keskenään ja yhdistä taikinaan.
Hienonna suklaa ja sekoita se taikinaan.
Jaa taikina kupeihin ja paista 18–20 minuuttia.`,
  },
  {
    id: "banaanimuffinit",
    title: "Banaanimuffinit",
    category: "Muffinit",
    flavours: ["kaneli"],
    servings: "12 kpl",
    description: "Ylikypsistä banaaneista tehdyt muffinit, joihin ei tarvita kermaa.",
    ing: `Taikina:
2 banaania
2 kananmunaa
1 dl fariinisokeri
1 dl öljy
240 g vehnäjauho*
1 tl kaneli
1 tl leivinjauhe
0,5 tl ruokasooda
Muut:
1 dl rusina`,
    steps: `Lämmitä uuni 180 °C:seen ja vuoraa muffinivuoka paperikupeilla.
Muussaa banaanit haarukalla kulhossa.
Lisää munat, sokeri ja öljy ja sekoita.
Sekoita vehnäjauho, kaneli, leivinjauhe ja ruokasooda erikseen ja yhdistä taikinaan.
Lisää rusinat ja jaa taikina kupeihin.
Paista 20–22 minuuttia, kunnes piikki tulee kuivana.`,
  },
  {
    id: "appelsiinimuffinit",
    title: "Appelsiinimuffinit",
    category: "Muffinit",
    flavours: ["appelsiini"],
    servings: "12 kpl",
    description: "Raikkaat appelsiinimuffinit ohuella sokerikuorrutteella.",
    ing: `Taikina:
125 g voi
1,5 dl sokeri
2 kananmunaa
1 tl appelsiinin kuori
2 dl kermaviili
240 g vehnäjauho*
2 tl leivinjauhe
Kuorrute:
1 dl hienosokeri
1 rkl appelsiinimehu`,
    steps: `Lämmitä uuni 180 °C:seen.
Vaivaa pehmeä voi sokerin kanssa vaaleaksi.
Lisää munat, raastettu appelsiinin kuori ja kermaviili.
Sekoita vehnäjauho ja leivinjauhe joukkoon ja jaa taikina kupeihin.
Paista 20 minuuttia ja anna jäähtyä.
Sekoita hienosokeri ja appelsiinimehu sakeaksi kuorruteksi ja levitä muffinien päälle.`,
  },
  {
    id: "voikakku",
    title: "Voikakku",
    category: "Kakut",
    flavours: ["vanilja"],
    servings: "12 annosta",
    description: "Perinteinen vaniljainen voikakku, joka pysyy pehmeänä pari päivää.",
    ing: `Taikina:
200 g voi
2 dl sokeri
3 kananmunaa
1 tl vanilja
180 g vehnäjauho*
1 tl leivinjauhe
1 dl maito`,
    steps: `Lämmitä uuni 175 °C:seen ja voitele 22 cm irtopohjavuoka.
Vaivaa pehmeä voi ja sokeri vaaleaksi, noin viisi minuuttia.
Lisää munat yksi kerrallaan ja vanilja.
Sekoita jauho ja leivinjauhe, ja lisää ne vuorotellen maidon kanssa.
Kaada taikina vuokaan ja tasoita pinta.
Paista 175 °C:ssa 45–50 minuuttia, kunnes piikki tulee kuivana.`,
  },
  {
    id: "porkkanakakku",
    title: "Porkkanakakku",
    category: "Kakut",
    flavours: ["kaneli"],
    servings: "12 annosta",
    description: "Mehukas porkkanakakku pähkinöillä ja kanelilla.",
    ing: `Taikina:
3 kananmunaa
2 dl fariinisokeri
2 dl rypsiöljy
240 g vehnäjauho*
1 tl kaneli
1 tl leivinjauhe
1 tl ruokasooda
3 dl porkkanaraaste
1 dl saksanpähkinä`,
    steps: `Lämmitä uuni 175 °C:seen ja voitele 22 cm irtopohjavuoka.
Vatkaa munat ja sokeri vaahdoksi.
Lisää öljy hitaasti vatkaten.
Sekoita vehnäjauho, kaneli, leivinjauhe ja ruokasooda ja lisää taikinaan.
Sekoita porkkanaraaste ja pähkinät taikinaan.
Paista 175 °C:ssa 40–45 minuuttia.`,
  },
  {
    id: "suklaakakku",
    title: "Suklaakakku",
    category: "Kakut",
    flavours: ["suklaa", "kahvi"],
    servings: "12 annosta",
    description: "Tumma suklaakakku kermaisella suklaakuorrutteella.",
    ing: `Taikina:
150 g voi
2,5 dl sokeri
3 kananmunaa
180 g vehnäjauho*
1 dl kaakaojauhe
1 tl leivinjauhe
1 dl maito
Kuorrute:
100 g tumma suklaa
1 dl kerma`,
    steps: `Lämmitä uuni 175 °C:seen ja voitele 22 cm irtopohjavuoka.
Sulata voi ja anna sen jäähtyä hieman.
Vatkaa munat ja sokeri vaahdoksi, ja lisää voi ja maito.
Sekoita vehnäjauho, kaakao ja leivinjauhe taikinaan.
Paista 175 °C:ssa noin 35 minuuttia.
Kuumenna kerma ja kaada se hienonnetun suklaan päälle.
Sekoita tasaiseksi kuorrutteeksi ja levitä jäähtyneen kakun päälle.`,
  },
  {
    id: "juustokakku",
    title: "Mansikkajuustokakku",
    category: "Kakut",
    flavours: ["mansikka", "vanilja"],
    servings: "12 annosta",
    description: "Kevyt rahkajuustokakku, jonka päällä on tuoreita mansikoita.",
    ing: `Pohja:
100 g voi
1 dl kaurahiutale
150 g vehnäjauho*
1 dl fariinisokeri
Täyte:
500 g rahka
200 g tuorejuusto
1 dl sokeri
3 kananmunaa
1 tl vanilja
1 dl kerma
Päällä:
200 g mansikka`,
    steps: `Lämmitä uuni 160 °C:seen.
Sulata voi ja sekoita siihen pohjan kuivat aineet.
Painele seos irtopohjavuoan pohjalle ja esipaista 8 minuuttia.
Vatkaa rahka, tuorejuusto ja sokeri tasaiseksi.
Lisää munat, vanilja ja kerma.
Kaada täyte pohjalle ja paista 160 °C:ssa noin 55 minuuttia.
Jäähdytä uunissa ja tarjoa mansikoiden kanssa.`,
  },
  {
    id: "kookoskakku",
    title: "Kookoskakku",
    category: "Kakut",
    flavours: ["kookos"],
    servings: "12 annosta",
    description: "Kevyt kakku kookosmaidolla ja kookoshiutaleilla.",
    ing: `Taikina:
125 g voi
1,5 dl sokeri
2 kananmunaa
150 g vehnäjauho*
1 dl kookoshiutale
1 tl leivinjauhe
1 dl kookosmaito
Päällä:
2 rkl kookoshiutale
2 rkl sokeri`,
    steps: `Lämmitä uuni 175 °C:seen ja voitele 22 cm vuoka.
Vaivaa voi ja sokeri vaahdoksi.
Lisää munat yksi kerrallaan.
Sekoita vehnäjauho, kookoshiutaleet ja leivinjauhe, ja lisää ne vuorotellen kookosmaidon kanssa.
Levitä taikina vuokaan.
Ripottele kookoshiutaleet ja sokeri päälle.
Paista 175 °C:ssa 35–40 minuuttia.`,
  },
  {
    id: "piparkakut",
    title: "Piparkakut",
    category: "Keksit",
    flavours: ["kaneli"],
    servings: "40 kpl",
    description: "Tummat piparkakut, joissa on paljon mausteita.",
    ing: `Taikina:
125 g voi
1,5 dl fariinisokeri
1 dl siirappi
1 kananmuna
1 tl ruokasooda
3 tl piparkakkumauste
500 g vehnäjauho*`,
    steps: `Sulata voi kattilassa ja sekoita siihen sokeri ja siirappi.
Anna seoksen jäähtyä hieman ja lisää kananmuna.
Sekoita vehnäjauho, ruokasooda ja piparkakkumauste keskenään ja yhdistä taikinaan.
Kääri taikina muoviin ja jäähdytä jääkaapissa noin tunti.
Kauli taikina ohuelle levylle ja leikkaa muotein.
Paista 200 °C:ssa 6–8 minuuttia.`,
  },
  {
    id: "voikeksit",
    title: "Voikeksit",
    category: "Keksit",
    flavours: ["vanilja"],
    servings: "30 kpl",
    description: "Pehmeät voikeksit, jotka sulavat suussa.",
    ing: `150 g voi
1 dl sokeri
1 kananmuna
1 tl vanilja
225 g vehnäjauho*
1 dl perunajauho`,
    steps: `Vaivaa pehmeä voi, sokeri ja vanilja vaahdoksi.
Lisää muna ja sekoita joukkoon jauhot.
Muotoile taikinasta pieniä palloja ja litistä ne kämmenellä.
Paista 175 °C:ssa 10–12 minuuttia.
Anna jäähtyä ritilällä.`,
  },
  {
    id: "kaurakeksit",
    title: "Kaurakeksit",
    category: "Keksit",
    flavours: ["appelsiini"],
    servings: "30 kpl",
    description: "Rouhevat kaurakeksit appelsiinin kuoren kanssa.",
    ing: `125 g voi
1 dl sokeri
1 dl fariinisokeri
1 kananmuna
1 tl appelsiinin kuori
2 dl kaurahiutale
1 dl kaurajauho*
150 g vehnäjauho*
1 tl leivinjauhe`,
    steps: `Lämmitä uuni 175 °C:seen ja vuoraa uunipelti leivinpaperilla.
Vaivaa pehmeä voi ja sokerit tasaiseksi.
Lisää muna ja appelsiinin kuori.
Sekoita kaurahiutaleet, jauhot ja leivinjauhe joukkoon.
Muotoile pieniä palloja ja litistä niitä haarukalla.
Paista 10–12 minuuttia.`,
  },
  {
    id: "suklaakeksit",
    title: "Suklaakeksit",
    category: "Keksit",
    flavours: ["suklaa"],
    servings: "30 kpl",
    description: "Suklaiset keksit, jotka ovat sisältä vähän pehmeitä.",
    ing: `125 g voi
1 dl sokeri
1 kananmuna
190 g vehnäjauho*
2 rkl kaakaojauhe
1 tl leivinjauhe
100 g suklaarouhe`,
    steps: `Lämmitä uuni 180 °C:seen.
Vaivaa voi ja sokeri tasaiseksi.
Lisää muna ja sekoita joukkoon vehnäjauho, kaakao ja leivinjauhe.
Sekoita suklaarouhe taikinaan.
Muotoile palloja ja aseta ne pellille kahden sentin päähän toisistaan.
Paista 10 minuuttia ja anna jäähtyä.`,
  },
  {
    id: "hillotorttu",
    title: "Hillotorttu",
    category: "Leivokset",
    flavours: ["vadelma"],
    servings: "16 palaa",
    description: "Murutaikinainen torttu vadelmahillolla.",
    ing: `Taikina:
200 g voi
1,5 dl sokeri
1 kananmuna
270 g vehnäjauho*
1 tl leivinjauhe
Täyte:
2 dl vadelmahillo`,
    steps: `Lämmitä uuni 200 °C:seen.
Vaivaa voi ja sokeri, ja lisää muna.
Sekoita vehnäjauho ja leivinjauhe joukkoon ja jaa taikina kahteen osaan.
Painele puolet taikinasta voideltuun vuokaan pohjaksi ja levitä hillo päälle.
Murenna loppu taikina hillon päälle.
Paista 200 °C:ssa noin 25 minuuttia, kunnes pinta on kullanruskea.`,
  },
  {
    id: "mantelileivos",
    title: "Mantelileivos",
    category: "Leivokset",
    flavours: ["mantelit"],
    servings: "20 kpl",
    description: "Ohut mantelileivos, joka on rapea reunoilta.",
    ing: `100 g voi
1 dl sokeri
1 kananmuna
1 dl mantelijauho
150 g vehnäjauho*
Päällä:
1 dl mantelilastu`,
    steps: `Lämmitä uuni 175 °C:seen.
Vaivaa voi ja sokeri tasaiseksi.
Lisää muna, mantelijauho ja vehnäjauho ja sekoita taikinaksi.
Painele taikina leivinpaperille noin puolen sentin paksuiseksi levyksi.
Levitä mantelilastut päälle ja painele ne kevyesti kiinni.
Paista 15–18 minuuttia ja leikkaa palat heti.`,
  },
  {
    id: "vaniljasarvet",
    title: "Vaniljasarvet",
    category: "Leivokset",
    flavours: ["vanilja"],
    servings: "24 kpl",
    description: "Mantelisia vaniljasarvia tomusokerissa.",
    ing: `150 g voi
1 dl hienosokeri
1 tl vanilja
1 dl mantelijauho
225 g vehnäjauho*
Päällä:
2 dl tomusokeri`,
    steps: `Lämmitä uuni 175 °C:seen.
Vaivaa pehmeä voi, sokeri ja vanilja vaahdoksi.
Lisää mantelijauho ja vehnäjauho ja sekoita nopeasti taikinaksi.
Muotoile taikinasta pieniä sarvia ja aseta ne pellille.
Paista 12–15 minuuttia, kunnes reunat ovat vaaleanruskeat.
Rullaa sarvet vielä lämpiminä tomusokerissa.`,
  },
  {
    id: "suklaaleivokset",
    title: "Suklaaleivokset",
    category: "Leivokset",
    flavours: ["suklaa"],
    servings: "16 palaa",
    description: "Kaakaoinen pohja ja päälle kerma-suklaaseos.",
    ing: `Pohja:
150 g voi
1 dl sokeri
1 kananmuna
225 g vehnäjauho*
1 rkl kaakaojauhe
Päällä:
100 g tumma suklaa
1 dl kerma`,
    steps: `Lämmitä uuni 180 °C:seen.
Vaivaa voi ja sokeri vaahdoksi ja lisää muna.
Lisää vehnäjauho ja kaakao ja painele taikina tasaiseksi vuokaan.
Paista 15–18 minuuttia.
Kuumenna kerma ja sekoita siihen hienonnettu suklaa.
Levitä suklaakerma pohjan päälle ja anna jähmettyä.`,
  },
  {
    id: "puolukkakiisseli",
    title: "Puolukkakiisseli",
    category: "Jälkiruoat",
    flavours: ["puolukka"],
    servings: "6 annosta",
    description: "Hapokas puolukkakiisseli kerman kanssa.",
    ing: `4 dl puolukka
9 dl vesi
1 dl sokeri
4 rkl perunajauho
1 dl kerma`,
    steps: `Keitä puolukat ja sokeri 8 dl vedessä kypsiksi, noin kymmenen minuuttia.
Sekoita perunajauho 1 dl kylmään veteen tasaiseksi liemeksi.
Lisää liemi kiehuvaan marjakeittoon ja kiehauta sekoittaen.
Anna kiisselin jäähtyä ja tarjoa kerman kanssa.`,
  },
  {
    id: "mannapuuro",
    title: "Mannapuuro",
    category: "Jälkiruoat",
    flavours: ["vanilja"],
    servings: "4 annosta",
    description: "Lempeä mannapuuro vaniljalla ja marjoilla.",
    ing: `8 dl maito
1 dl mannasuurimo
2 rkl sokeri
1 tl vanilja
3 dl mustikka`,
    steps: `Kiehauta maito kattilassa.
Kaada mannasuurimo maitoon hitaasti ja sekoita.
Keitä miedolla lämmöllä, kunnes puuro sakenee, noin viisi minuuttia.
Lisää sokeri ja vanilja.
Tarjoa lämpimänä mustikoiden kanssa.`,
  },
  {
    id: "omenapaistos",
    title: "Omenapaistos",
    category: "Jälkiruoat",
    flavours: ["omena", "kaneli"],
    servings: "6 annosta",
    description: "Kaneliset omenat murupäällisen alla.",
    ing: `5 omena
2 rkl sokeri
1 tl kaneli
Päällä:
2 dl kaurahiutale
60 g vehnäjauho*
2 rkl fariinisokeri
70 g voi`,
    steps: `Lämmitä uuni 200 °C:seen.
Kuori omenat, poista siemenkodat ja leikkaa lohkoiksi.
Sekoita omenat sokerin ja kanelin kanssa ja levitä vuokaan.
Sekoita kaurahiutaleet, vehnäjauho ja fariinisokeri, ja murenna sulatettu voi joukkoon.
Ripottele murukset omenien päälle.
Paista 200 °C:ssa noin 30 minuuttia.`,
  },
  {
    id: "rahkajalkiruoka",
    title: "Rahkajälkiruoka",
    category: "Jälkiruoat",
    flavours: ["mansikka", "vanilja"],
    servings: "4 annosta",
    description: "Kerroksellinen rahkajälkiruoka tuoreilla mansikoilla.",
    ing: `500 g rahka
2 dl vispikerma
2 rkl sokeri
1 tl vanilja
250 g mansikka`,
    steps: `Vatkaa kerma vaahdoksi.
Sekoita rahka, sokeri ja vanilja tasaiseksi.
Lisää kerma rahkaseokseen varovasti.
Pese mansikat ja pilko ne.
Kerrosta rahkavaahto ja mansikat lasiastioihin.
Jäähdytä 30 minuuttia ennen tarjoamista.`,
  },
  {
    id: "suklaamousse",
    title: "Suklaamousse",
    category: "Jälkiruoat",
    flavours: ["suklaa", "vanilja"],
    servings: "4 annosta",
    description: "Kevyt suklaamousse ilman liivatetta. Mousse sisältää raakoja kananmunia, joten käytä tuoreita pastöroituja munia.",
    ing: `150 g tumma suklaa
3 dl kerma
2 kananmunaa
2 rkl sokeri
1 tl vanilja`,
    steps: `Sulata suklaa vesihauteessa tai mikrossa.
Vatkaa kerma vaahdoksi ja pidä se kylmänä.
Erottele munat ja vatkaa keltuaiset sokerin kanssa.
Sekoita keltuaisseos sulaneeseen suklaaseen ja vanilja joukkoon.
Vaahdota valkuaiset ja sekoita ne varovasti massaan.
Jäähdytä mousse jääkaapissa vähintään kaksi tuntia.`,
  },
];
