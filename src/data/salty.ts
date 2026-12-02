import type { SeedRecipe } from "./seed";

export const SALTY: SeedRecipe[] = [
  // Leivät
  {
    id: "ruisleipa-kumina",
    title: "Kuminaleipä",
    category: "Leivät",
    flavours: ["ruis", "kumina"],
    servings: "1 leipä (ca. 800 g)",
    description: "Tumma ruisleipä, johon tulee kumina ja hieman siirappia.",
    ing: `Taikina:
3,5 dl vesi
25 g hiiva
2 tl suola
2 tl kumina
1 rkl siirappi
400 g ruisjauho*
100 g vehnäjauho*`,
    steps: `Liota hiiva haaleaan veteen ja anna sen vaahtoutua noin 5 minuuttia.
Sekoita jauhot, suola ja kumina kulhossa.
Lisää hiivavesi ja siirappi ja vaivaa taikinaa noin 5 minuuttia. Ruisjauhotaikina on tahmea, joten se ei vaadi pitkää vaivausta.
Nosta taikina peitettynä lämpimään noin tunniksi, kunnes se on kaksinkertaistunut.
Muotoile pitkä leipä ja anna sen kohota leivinpaperilla 30 minuuttia.
Paista 225 °C:ssa noin 35 minuuttia, kunnes pohja kumisee koputettaessa.`,
  },
  {
    id: "juustoleipa",
    title: "Maitoinen juustoleipä",
    category: "Leivät",
    flavours: ["juusto"],
    servings: "1 leipä (ca. 850 g)",
    description: "Maitoinen vaalea leipä, jonka sisään ja päälle tulee juustoa.",
    ing: `Taikina:
3 dl maito
25 g hiiva
1 tl sokeri
2 tl suola
1 rkl öljy
500 g vehnäjauho*
100 g juustoraaste
Päälle:
50 g juustoraaste`,
    steps: `Lämmitä maito haaleaksi ja liuota siihen hiiva ja sokeri.
Sekoita jauhot ja suola, lisää maitoseos ja öljy.
Vaivaa taikinaa noin 8 minuuttia, kunnes se on sileä ja joustava.
Sekoita joukkoon juustoraaste ja anna taikinan kohota peitettynä noin tunti.
Litistä taikina levyksi, kääri se tiukaksi rullaksi ja aseta voidellulle pellille.
Ripottele päälle juustoraaste ja anna kohota 30 minuuttia.
Paista 220 °C:ssa noin 30 minuuttia.`,
  },
  {
    id: "sipulisiemenleipa",
    title: "Sipuli-siemenleipä",
    category: "Leivät",
    flavours: ["sipuli", "siemenet"],
    servings: "1 leipä (ca. 1 kg)",
    description: "Pehmeä leipä, jossa on paahdettua sipulia ja auringonkukansiemeniä.",
    ing: `Taikina:
4 dl vesi
25 g hiiva
1 tl sokeri
2 tl suola
2 rkl öljy
400 g vehnäjauho*
200 g grahamjauho*
Täyte:
2 sipulia
1 rkl öljy
2 rkl auringonkukansiemen
- mustapippuri`,
    steps: `Kuullota sipulisuikaleet öljyssä kullanruskeiksi noin 10 minuuttia ja anna jäähtyä.
Liuota hiiva veteen ja sekoita joukkoon sokeri.
Sekoita jauhot ja suola, lisää hiivavesi ja öljy ja vaivaa taikinaa noin 8 minuuttia.
Taita sipulit, siemenet ja pippuri taikinaan ja anna kohota peitettynä noin tunti.
Muotoile leipä, anna kohota 30 minuuttia ja tee päälle viiltoja.
Paista 225 °C:ssa noin 35 minuuttia.`,
  },
  {
    id: "oliivileipa",
    title: "Oliivi-rosmariinileipä",
    category: "Leivät",
    flavours: ["oliivi", "rosmariini"],
    servings: "1 leipä (ca. 800 g)",
    description: "Vaalea leipä, johon on sekoitettu vihreitä oliiveja ja rosmariinia.",
    ing: `Taikina:
3 dl vesi
25 g hiiva
1 tl sokeri
1,5 tl suola
2 rkl oliiviöljy
500 g vehnäjauho*
Täyte:
100 g vihreät oliivit
1 tl rosmariini`,
    steps: `Liota hiiva veteen ja sekoita joukkoon sokeri.
Sekoita jauhot ja suola, lisää hiivavesi ja öljy ja vaivaa taikinaa noin 8 minuuttia.
Nosta taikina kohoamaan peitettynä noin tunniksi.
Hienonna oliivit karkeasti ja vaivaa ne rosmariinin kanssa taikinaan.
Muotoile leipä pyöreäksi kiekoksi ja anna kohota leivinpaperilla 30 minuuttia.
Paista 225 °C:ssa noin 30 minuuttia, kunnes leipä kumisee pohjaa koputettaessa.`,
  },

  // Sämpylät
  {
    id: "grahamsampylat",
    title: "Grahamsämpylät",
    category: "Sämpylät",
    flavours: ["siemenet"],
    servings: "16 kpl",
    description: "Arjen sämpylät, joissa on lähes puolet grahamjauhoja.",
    ing: `4,5 dl vesi
25 g hiiva
2 tl suola
300 g grahamjauho*
400 g vehnäjauho*
3 rkl öljy`,
    steps: `Liuota hiiva kädenlämpöiseen veteen.
Sekoita jauhot ja suola, lisää hiivavesi ja öljy.
Vaivaa taikinaa noin 10 minuuttia, kunnes se on sileä.
Anna taikinan kohota peitettynä noin tunti.
Jaa taikina 16 palaan ja muotoile sämpylöiksi.
Anna kohota pellillä 30 minuuttia ja paista 225 °C:ssa noin 12 minuuttia.`,
  },
  {
    id: "juustosampylat",
    title: "Juustosämpylät",
    category: "Sämpylät",
    flavours: ["juusto"],
    servings: "12 kpl",
    description: "Pehmeät sämpylät, joiden päällä on rapeaa juustoa.",
    ing: `Taikina:
1,5 dl vesi
1,5 dl maito
25 g hiiva
1 tl sokeri
1,5 tl suola
1 rkl öljy
500 g vehnäjauho*
100 g juustoraaste
Päälle:
50 g juustoraaste`,
    steps: `Liuota hiiva lämpimään veteen ja sekoita siihen sokeri.
Lisää maito ja öljy, sekoita jauhot ja suola joukkoon.
Vaivaa taikinaa noin 8 minuuttia ja sekoita siihen juustoraaste.
Anna taikinan kohota peitettynä noin tunti.
Jaa taikina 12 palaan ja muotoile sämpylöiksi.
Ripottele päälle juustoraaste, anna kohota 30 minuuttia ja paista 220 °C:ssa noin 15 minuuttia.`,
  },
  {
    id: "siemensampylat",
    title: "Siemensämpylät",
    category: "Sämpylät",
    flavours: ["siemenet"],
    servings: "16 kpl",
    description: "Sämpylät, jotka on voideltu munalla ja päällystetty kurpitsan- ja seesaminsiemenillä.",
    ing: `Taikina:
3,5 dl vesi
25 g hiiva
1 tl sokeri
2 tl suola
2 rkl öljy
400 g vehnäjauho*
150 g grahamjauho*
Päälle:
2 rkl kurpitsansiemen
1 rkl seesaminsiemen
Voiteluun:
1 kananmuna`,
    steps: `Liuota hiiva veteen ja sekoita siihen sokeri.
Sekoita jauhot ja suola, lisää hiivavesi ja öljy.
Vaivaa taikinaa noin 10 minuuttia ja anna sen kohota tunti.
Jaa taikina 16 palaan ja muotoile sämpylöiksi.
Voitele sämpylät kananmunalla ja ripottele siemenet päälle.
Anna kohota 30 minuuttia ja paista 225 °C:ssa noin 12 minuuttia.`,
  },
  {
    id: "kinkkusampylat",
    title: "Kinkkusämpylät",
    category: "Sämpylät",
    flavours: ["kinkku", "juusto"],
    servings: "12 kpl",
    description: "Sämpylät, joissa on kinkkukuutioita ja juustoa. Sopivat aamiaiselle sellaisenaan.",
    ing: `Taikina:
3 dl vesi
25 g hiiva
1 tl sokeri
2 tl suola
1 rkl öljy
500 g vehnäjauho*
150 g kinkku
100 g juustoraaste`,
    steps: `Liota hiiva lämpimään veteen ja sekoita siihen sokeri.
Sekoita jauhot ja suola, lisää hiivavesi ja öljy.
Vaivaa taikinaa noin 8 minuuttia.
Sekoita taikinaan kinkkukuutiot ja puolet juustosta.
Anna taikinan kohota peitettynä noin tunti ja jaa se 12 palaan.
Muotoile sämpylät, ripottele loppu juusto päälle ja paista 220 °C:ssa noin 15 minuuttia.`,
  },

  // Piirakat
  {
    id: "karjalanpiirakka",
    title: "Karjalanpiirakka",
    category: "Piirakat",
    flavours: ["ruis"],
    servings: "20 kpl",
    description: "Ohut ruiskuori ja riisipuuro. Voi-maitoseoksella kastettuna parasta heti kuumana.",
    ing: `Kuori:
2 dl vesi
1 tl suola
300 g ruisjauho*
50 g vehnäjauho*
Täyte:
3 dl vesi
5 dl maito
150 g riisi
1 tl suola
1 rkl voi
Voiteluun:
50 g voi
1 dl maito`,
    steps: `Keitä riisi vedessä ja maidossa hiljalleen noin 40 minuuttia, kunnes puuro on paksua.
Sekoita puuroon suola ja voi ja anna sen jäähtyä.
Vaivaa kuoren ainekset kevyesti tasaiseksi taikinaksi ja jaa se 20 palaan.
Pyörittele palat pieniksi kakuiksi ja levitä ne ohuiksi soikioiksi.
Levitä riisipuuro kuoren keskelle ja taita reunat puuron päälle.
Paista 250 °C:ssa 12–15 minuuttia, kunnes reunat ovat ruskeat.
Kuumenna voi ja maito ja kastele kuumat piirakat seoksella heti uunista noston jälkeen.`,
  },
  {
    id: "kaalipiirakka",
    title: "Kaalipiirakka",
    category: "Piirakat",
    flavours: ["sipuli"],
    servings: "8 annosta",
    description: "Kaali ja sipuli kiinni ohuessa taikinassa. Hyvä kylmänä seuraavanakin päivänä.",
    ing: `Taikina:
2 dl vesi
1 tl suola
1 rkl öljy
1 tl leivinjauhe
350 g vehnäjauho*
Täyte:
500 g kaali
1 sipuli
2 rkl öljy
2 kananmunaa
2 dl kermaviili
- mustapippuri`,
    steps: `Kuullota kaali ja sipuli öljyssä pehmeiksi noin 10 minuuttia ja anna jäähtyä.
Sekoita vesi, suola, öljy, leivinjauhe ja jauhot taikinaksi.
Kaulitse kaksi kolmasosaa taikinasta pellin kokoiseksi levyksi ja nosta pellille.
Sekoita munat, kermaviili ja pippuri ja lisää kaaliseos joukkoon.
Levitä täyte taikinalevylle ja nosta loput taikinasta sen päälle reunoja painaen.
Paista 200 °C:ssa noin 35 minuuttia, kunnes pinta on kullanruskea.`,
  },
  {
    id: "sipulipiirakka",
    title: "Sipulipiirakka",
    category: "Piirakat",
    flavours: ["juusto", "sipuli"],
    servings: "8 annosta",
    description: "Murean kuoren päällä kermainen sipulitäyte ja juustoa.",
    ing: `Kuori:
250 g vehnäjauho*
125 g voi
1 kananmuna
1 rkl vesi
1 tl suola
Täyte:
4 sipulia
2 rkl voi
2 dl kermaviili
2 kananmunaa
100 g juustoraaste
- mustapippuri`,
    steps: `Vaivaa kuoren ainekset nopeasti tasaiseksi taikinaksi ja jäähdytä 30 minuuttia.
Kaulitse kuori vuokaan ja pistele se haarukalla.
Kuullota sipulirenkaat voissa kullanruskeiksi noin 15 minuuttia.
Sekoita kermaviili, munat ja pippuri ja lisää joukkoon sipulit ja puolet juustosta.
Kaada täyte kuoren päälle ja ripottele loppu juusto pinnalle.
Paista 200 °C:ssa noin 35 minuuttia, kunnes täyte on hyytynyt.`,
  },
  {
    id: "lihapiirakka",
    title: "Lihapiirakka",
    category: "Piirakat",
    flavours: ["sipuli"],
    servings: "8 annosta",
    description: "Jauhelihatäytteinen piirakka, jossa on mausteista paprikaa.",
    ing: `Kuori:
300 g vehnäjauho*
150 g voi
1 dl vesi
1 tl suola
Täyte:
400 g jauheliha
1 sipuli
1 rkl öljy
1 tl paprikajauhe
1 tl suola
- mustapippuri
1 dl kerma
1 kananmuna`,
    steps: `Vaivaa kuoren ainekset nopeasti taikinaksi ja jäähdytä 20 minuuttia.
Kuullota hienonnettu sipuli öljyssä ja lisää jauheliha ruskistumaan.
Mausta täyte paprikajauheella, suolalla ja pippurilla, sekoita joukkoon kerma ja anna jäähtyä.
Jaa kuori kahtia ja kaulitse toinen puoli vuokaan.
Levitä täyte kuoren päälle, nosta toinen levy päälle ja painele reunat kiinni.
Voitele munalla ja paista 200 °C:ssa noin 35 minuuttia.`,
  },

  // Pizzat ja focacciat
  {
    id: "pizza-margherita",
    title: "Pizza margherita",
    category: "Pizzat ja focacciat",
    flavours: ["juusto", "basilika"],
    servings: "2 pizzaa (ca. 30 cm)",
    description: "Tomaattia, mozzarellaa ja tuoretta basilikaa. Yksinkertainen ja hyvä.",
    ing: `Taikina:
2 dl vesi
15 g hiiva
1 tl sokeri
1 tl suola
350 g erikoisvehnäjauho*
2 rkl oliiviöljy
Päälle:
2 dl tomaattimurska
125 g mozzarella
- tuore basilika`,
    steps: `Liuota hiiva veteen ja sekoita siihen sokeri.
Sekoita jauhot ja suola, lisää hiivavesi ja öljy ja vaivaa taikinaa noin 8 minuuttia.
Anna taikinan kohota peitettynä noin tunti.
Jaa taikina kahdeksi ja kaulitse kumpikin ohueksi pohjaksi.
Levitä tomaattimurska ja mozzarellapalat pohjille.
Paista 250 °C:ssa noin 10 minuuttia ja ripottele päälle basilika heti uunista noston jälkeen.`,
  },
  {
    id: "rosmariinifocaccia",
    title: "Rosmariinifocaccia",
    category: "Pizzat ja focacciat",
    flavours: ["rosmariini"],
    servings: "1 pelti (ca. 30 x 40 cm)",
    description: "Pehmeä ja öljyinen focaccia, jossa on painelluissa kuopissa rosmariinia.",
    ing: `Taikina:
3,5 dl vesi
20 g hiiva
1 tl sokeri
2 tl suola
500 g vehnäjauho*
4 rkl oliiviöljy
Päälle:
2 rkl oliiviöljy
2 rkl rosmariini
- merisuola`,
    steps: `Sekoita hiiva veteen, sokeri, jauhot ja suola ja vaivaa taikinaa noin 6 minuuttia.
Lisää öljy ja vaivaa vielä 3 minuuttia, kunnes taikina on sileä.
Anna taikinan kohota peitettynä noin tunti.
Levitä taikina öljyiselle pellille ja painele sormin kuoppia pintaan.
Valele 2 rkl oliiviöljyä pinnalle, ripottele rosmariini ja merisuola päälle ja anna kohota 30 minuuttia.
Paista 225 °C:ssa noin 20 minuuttia, kunnes pinta on kullanruskea.`,
  },
  {
    id: "pestopizza",
    title: "Pestopizza",
    category: "Pizzat ja focacciat",
    flavours: ["pesto", "juusto"],
    servings: "2 pizzaa (ca. 30 cm)",
    description: "Pizzapohja, jolla on pestoa, mozzarellaa ja kirsikkatomaatteja.",
    ing: `Taikina:
1,8 dl vesi
15 g hiiva
1 tl suola
300 g erikoisvehnäjauho*
1 rkl oliiviöljy
Päälle:
3 rkl pesto
150 g mozzarella
100 g kirsikkatomaatti
30 g parmesaani`,
    steps: `Liuota hiiva veteen ja sekoita joukkoon jauhot, suola ja öljy.
Vaivaa taikinaa noin 8 minuuttia ja anna sen kohota peitettynä tunti.
Kaulitse taikina kahdeksi pohjaksi ja levitä pesto ohuelti niiden päälle.
Lisää mozzarellapalat ja puolitetut kirsikkatomaatit.
Paista 250 °C:ssa noin 10 minuuttia, kunnes juusto kuplii.
Ripottele parmesaani päälle juuri ennen tarjoilua.`,
  },
  {
    id: "fetafocaccia",
    title: "Fetafocaccia",
    category: "Pizzat ja focacciat",
    flavours: ["feta", "aurinkokuivattu tomaatti"],
    servings: "1 pelti (ca. 30 x 40 cm)",
    description: "Focaccia, jonka pinnalla on fetaa, aurinkokuivattua tomaattia ja oreganoa.",
    ing: `Taikina:
3,5 dl vesi
20 g hiiva
1 tl sokeri
2 tl suola
500 g vehnäjauho*
3 rkl oliiviöljy
Päälle:
150 g feta
100 g aurinkokuivattu tomaatti
1 tl oregano
2 rkl oliiviöljy`,
    steps: `Liuota hiiva veteen ja sekoita joukkoon sokeri, jauhot ja suola.
Lisää öljy ja vaivaa taikinaa noin 7 minuuttia, kunnes se on sileä.
Anna taikinan kohota peitettynä noin tunti.
Levitä taikina öljyiselle pellille ja anna kohota 30 minuuttia.
Murenna feta pinnalle ja lisää tomaatit ja oregano.
Paista 225 °C:ssa noin 25 minuuttia ja valele lopuksi öljyllä.`,
  },

  // Suolaiset leivonnaiset
  {
    id: "juustoscones",
    title: "Juustoscones",
    category: "Suolaiset leivonnaiset",
    flavours: ["juusto"],
    servings: "12 kpl",
    description: "Nopeat scones-pullat, joihin tulee juustoa taikinan sekaan.",
    ing: `Taikina:
300 g vehnäjauho*
2 tl leivinjauhe
1 tl suola
75 g voi
1,5 dl maito
1 kananmuna
100 g juustoraaste
Voiteluun:
1 rkl maito`,
    steps: `Sekoita jauhot, leivinjauhe ja suola kulhossa.
Hiero kylmä voi jauhoihin sormin murumaiseksi.
Lisää maito, muna ja juustoraaste ja taputtele taikina noin 2 cm paksuksi levyksi.
Leikkaa 12 kolmioksi ja aseta pellille leivinpaperin päälle.
Voitele maidolla ja paista 225 °C:ssa noin 12 minuuttia, kunnes ovat kullanruskeita.`,
  },
  {
    id: "pekonikeksit",
    title: "Pekonikeksit",
    category: "Suolaiset leivonnaiset",
    flavours: ["pekoni", "juusto"],
    servings: "30 kpl",
    description: "Rapeita keksejä, joissa on pekonisilppua, juustoa ja paprikaa.",
    ing: `Taikina:
200 g vehnäjauho*
1 tl leivinjauhe
1 tl paprikajauhe
1 tl suola
100 g voi
100 g juustoraaste
1 kananmuna
Täyte:
80 g pekoni`,
    steps: `Paista pekoni rapeaksi pannulla, silppua se ja anna jäähtyä.
Sekoita jauhot, leivinjauhe, paprikajauhe ja suola kulhossa.
Hiero voi ja juustoraaste joukkoon ja lisää muna.
Vaivaa pekonisilppu taikinaan tasaiseksi.
Rullaa taikinasta kaksi noin 2 cm paksuista rullaa ja jäähdytä 20 minuuttia.
Leikkaa rullat 5 mm kiekoiksi ja paista 190 °C:ssa noin 12 minuuttia, kunnes ovat kullanruskeita.`,
  },
  {
    id: "parmesaanikeksit",
    title: "Parmesaani-rosmariinikeksit",
    category: "Suolaiset leivonnaiset",
    flavours: ["rosmariini", "juusto"],
    servings: "30 kpl",
    description: "Hauraat keksit, joissa on parmesaania, manteleita ja rosmariinia.",
    ing: `Taikina:
150 g vehnäjauho*
100 g voi
50 g parmesaani
50 g mantelijauho
1 rkl rosmariini
0,5 tl suola
1 keltuainen`,
    steps: `Sekoita jauhot, parmesaani, mantelijauho, rosmariini ja suola kulhossa.
Hiero voi joukkoon ja lisää keltuainen.
Vaivaa taikina tasaiseksi ja kääri se folioon.
Jäähdytä taikinaa jääkaapissa 30 minuuttia.
Kaulitse taikina noin 0,5 cm paksuiseksi ja leikkaa siitä muotoja tai neliöitä.
Paista 180 °C:ssa noin 10 minuuttia, kunnes reunat ovat kullanruskeat.`,
  },
  {
    id: "kinkkukiekot",
    title: "Kinkkukiekot",
    category: "Suolaiset leivonnaiset",
    flavours: ["kinkku", "juusto"],
    servings: "12 kpl",
    description: "Kiekkoja, joissa on kinkkua, juustoa ja hieman sinappia.",
    ing: `Taikina:
300 g vehnäjauho*
2 tl leivinjauhe
1 tl suola
75 g voi
1,8 dl maito
Täyte:
100 g kinkku
100 g juustoraaste
1 tl sinappi`,
    steps: `Sekoita jauhot, leivinjauhe ja suola kulhossa.
Hiero voi joukkoon ja kaada maito sekaan. Vaivaa taikina pehmeäksi.
Kaulitse taikina noin 0,5 cm paksuiseksi neliöksi.
Levitä sinappi, kinkku ja juustoraaste levylle ja kääri tiukaksi rullaksi.
Leikkaa rulla noin 2 cm paksuisiksi kiekoiksi ja aseta ne pellille.
Paista 225 °C:ssa noin 12 minuuttia.`,
  },

  // Piiraat ja quichet
  {
    id: "quiche-lorraine",
    title: "Quiche lorraine",
    category: "Piiraat ja quichet",
    flavours: ["juusto"],
    servings: "8 annosta",
    description: "Pekoni-juustoquiche, jossa on kermainen munatäyte ja voinen pohja.",
    ing: `Pohja:
200 g vehnäjauho*
100 g voi
1 rkl vesi
Täyte:
150 g pekoni
3 kananmunaa
2,5 dl kerma
100 g juustoraaste
- muskottipähkinä
Voiteluun:
1 rkl voi`,
    steps: `Vaivaa pohjan ainekset nopeasti tasaiseksi taikinaksi ja jäähdytä 30 minuuttia.
Kauli pohja vuoan kokoiseksi ja nosta voidellun vuoan pohjalle ja reunoille.
Pistele pohja haarukalla ja esipaista 200 °C:ssa noin 10 minuuttia.
Paista pekonisuikaleet rapeiksi ja levitä ne pohjalle.
Sekoita munat, kerma ja muskottipähkinä ja kaada seos pohjan päälle.
Ripottele juustoraaste päälle ja paista 180 °C:ssa noin 30 minuuttia, kunnes täyte on hyytynyt.`,
  },
  {
    id: "spinaattipiirakka",
    title: "Pinaatti-fetapiirakka",
    category: "Piiraat ja quichet",
    flavours: ["pinaatti", "feta"],
    servings: "8 annosta",
    description: "Kevyt piirakka, jossa on pinaattia, fetaa ja kermaa.",
    ing: `Pohja:
200 g vehnäjauho*
100 g voi
1 kananmuna
Täyte:
200 g pinaatti
1 sipuli
1 rkl oliiviöljy
3 kananmunaa
2 dl kerma
100 g feta
- muskottipähkinä`,
    steps: `Vaivaa pohjan ainekset taikinaksi ja jäähdytä 30 minuuttia.
Kaulitse pohja vuokaan ja esipaista 200 °C:ssa noin 10 minuuttia.
Kuullota hienonnettu sipuli oliiviöljyssä ja lisää pinaatti, kunnes se on kuivunut.
Sekoita munat, kerma ja muskottipähkinä keskenään.
Levitä pinaatti ja murennettu feta pohjalle ja kaada muna-kermaseos päälle.
Paista 180 °C:ssa noin 30 minuuttia, kunnes täyte on kiinteää.`,
  },
  {
    id: "lohipiirakka",
    title: "Lohipiirakka",
    category: "Piiraat ja quichet",
    flavours: ["tilli", "juusto"],
    servings: "8 annosta",
    description: "Kylmäsavulohta, tuorejuustoa ja tilliä murean pohjan päällä.",
    ing: `Pohja:
200 g vehnäjauho*
100 g voi
1 rkl vesi
Täyte:
150 g kylmäsavulohi
100 g tuorejuusto
3 kananmunaa
2 dl kerma
2 rkl tilli
- sitruunan kuori`,
    steps: `Vaivaa pohjan ainekset tasaiseksi taikinaksi ja jäähdytä 30 minuuttia.
Kaulitse pohja vuokaan ja esipaista 200 °C:ssa noin 10 minuuttia.
Murra lohi ja tuorejuusto pohjalle.
Sekoita munat, kerma, tilli ja sitruunankuori keskenään.
Kaada seos lohen päälle.
Paista 175 °C:ssa noin 30 minuuttia, kunnes täyte on juuri hyytynyt.`,
  },
  {
    id: "kanapiirakka",
    title: "Kana-sipulipiirakka",
    category: "Piiraat ja quichet",
    flavours: ["sipuli", "juusto"],
    servings: "8 annosta",
    description: "Kanapaloista ja sipulista tehty täytepiirakka, jossa on juustoa.",
    ing: `Pohja:
200 g vehnäjauho*
100 g voi
1 rkl vesi
Täyte:
300 g kana
1 sipuli
1 rkl öljy
3 kananmunaa
2 dl kerma
100 g juustoraaste
1 tl suola
- mustapippuri`,
    steps: `Vaivaa pohjan ainekset taikinaksi ja jäähdytä 30 minuuttia.
Kaulitse pohja vuokaan ja esipaista 200 °C:ssa noin 10 minuuttia.
Paista kanapalat ja hienonnettu sipuli öljyssä kypsiksi ja anna jäähtyä.
Sekoita munat, kerma, suola ja pippuri keskenään.
Levitä kana ja sipuli pohjalle, ripottele puolet juustosta päälle ja kaada muna-kermaseos joukkoon.
Ripottele loppu juusto pinnalle ja paista 180 °C:ssa noin 30 minuuttia.`,
  },
];
