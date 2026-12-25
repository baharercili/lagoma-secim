'use strict';
const lagomaProducts=(()=>{
 const details={"1":["Addis Yuvarlak Orta Sehpa","addis-yuvarlak-orta-sehpa","Addis Yuvarlak Orta Sehpa"],"2":["Addis Yuvarlak Yan Sehpa","addis-yuvarlak-yan-sehpa","Addis Yuvarlak Yan Sehpa"],"3":["Alaca Dikdörtgen Orta Sehpa","alaca-dikdortgen-orta-sehpa-traverten-tabla-ahsap-ayak","Alaca Dikdörtgen Orta Sehpa Traverten Tabla Ahşap Ayak"],"4":["Alaca Kare Yan Sehpa","alaca-kare-yan-sehpa-traverten-tabla-ahsap-ayak","Alaca Kare Yan Sehpa Traverten Tabla Ahşap Ayak"],"5":["Alaca Yuvarlak Orta Sehpa","alaca-yuvarlak-orta-sehpa-traverten-tabla-ahsap-ayak","Alaca Yuvarlak Orta Sehpa Traverten Tabla Ahşap Ayak"],"6":["Amora Üçgen Orta Sehpa · 100 × 72,8 × 36,8 cm","amora-ucgen-orta-sehpa-i","Amora Üçgen Orta Sehpa I"],"7":["Amora Üçgen Orta Sehpa · 100 × 72,8 × 29,8 cm","amora-ucgen-orta-sehpa-ii","Amora Üçgen Orta Sehpa II"],"8":["Amora Üçgen Yan Sehpa","amora-ucgen-yan-sehpa","Amora Üçgen Yan Sehpa"],"9":["Andora Dikdörtgen Yemek Masası","andora-dikdortgen-yemek-masasi","Andora Dikdörtgen Yemek Masası"],"10":["Atlas Amorf Orta Sehpa · 125,3 × 80,9 × 41 cm","atlas-amorf-orta-sehpa-125-cm","Atlas Amorf Orta Sehpa - 125 cm"],"11":["Atlas Amorf Orta Sehpa · 84,5 × 55,4 × 48 cm","atlas-amorf-orta-sehpa-85-cm","Atlas Amorf Orta Sehpa - 85 cm"],"12":["Atlas Amorf Yan Sehpa","atlas-amorf-yan-sehpa","Atlas Amorf Yan Sehpa"],"13":["Avina Amorf Orta Sehpa","avina-amorf-orta-sehpa","Avina Amorf Orta Sehpa"],"14":["Avina Yuvarlak Yan Sehpa","avina-yuvarlak-yan-sehpa","Avina Yuvarlak Yan Sehpa"],"15":["Bianca Orta Sehpa · 130 × 74,2 × 31,5 cm","bianca-trapezoid-orta-sehpa-i","Bianca Orta Sehpa I"],"16":["Bianca Orta Sehpa · 60 × 73,2 × 31,5 cm","bianca-trapezoid-orta-sehpa-ii","Bianca Orta Sehpa II"],"17":["Cosmos Modüler Yan Sehpa","cosmos-moduler-yan-sehpa","Cosmos Modüler Yan Sehpa"],"18":["Cosmos Modüler Orta Sehpa","cosmos-orta-sehpa-ozellestirilebilir-moduler-ahsap-tabla-masif-ayak","Cosmos Özelleştirilebilir Modüler Orta Sehpa"],"19":["Cosmos Kitaplık · 3 modül","cosmos-ozellestirilebilir-moduler-kitaplik","Cosmos Özelleştirilebilir Modüler Kitaplık"],"20":["Cosmos Kitaplık · Orta ve yan modül","cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-orta-yan","Cosmos Özelleştirilebilir Modüler Kitaplık - 2 Modül (Orta ve Yan)"],"21":["Cosmos Kitaplık · İki yan modül","cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-yan","Cosmos Özelleştirilebilir Modüler Kitaplık - 2 Modül (Yan)"],"22":["Cosmos Kitaplık · Orta modül","cosmos-ozellestirilebilir-moduler-kitaplik-tek-modul-orta","Cosmos Özelleştirilebilir Modüler Kitaplık - Tek Modül (Orta)"],"23":["Cosmos Kitaplık · Yan modül","cosmos-ozellestirilebilir-moduler-kitaplik-tek-modul-yan","Cosmos Özelleştirilebilir Modüler Kitaplık - Tek Modül (Yan)"],"24":["Cosmos Modüler TV Sehpası","cosmos-ozellestirilebilir-moduler-tv-sehpasi","Cosmos Özelleştirilebilir Modüler TV Sehpası"],"25":["Delta Dörtgen Orta Sehpa","delta-dortgen-orta-sehpa","Delta Dörtgen Orta Sehpa"],"26":["Delta Dörtgen Yan Sehpa · 49,4 × 43,7 × 51,5 cm","delta-dortgen-yan-sehpa-50-cm","Delta Dörtgen Yan Sehpa - 50 cm"],"27":["Delta Dörtgen Yan Sehpa · 70,8 × 64,6 × 42,5 cm","delta-dortgen-yan-sehpa-70-cm","Delta Dörtgen Yan Sehpa - 70 cm"],"28":["Elvora Yuvarlak Orta Sehpa","elvora-yuvarlak-orta-sehpa","Elvora Yuvarlak Orta Sehpa"],"29":["Elvora Yuvarlak Yan Sehpa","elvora-yuvarlak-yan-sehpa","Elvora Yuvarlak Yan Sehpa"],"30":["Focus Yuvarlak Yemek Masası","focus-yuvarlak-yemek-masasi","Focus Yuvarlak Yemek Masası"],"31":["Ganos Orta Sehpa","ganos-amorf-orta-sehpa","Ganos Orta Sehpa"],"32":["Ganos Yan Sehpa","ganos-amorf-yan-sehpa","Ganos Yan Sehpa"],"33":["Harmonia Kitaplık · 170 × 35,5 × 181,1 cm","harmonia-kitaplik-ahsap-raf-metal-cerceve-170cm","Harmonia Kitaplık Ahşap Raf Metal Çerçeve - 170 cm"],"34":["Harmonia Kitaplık · 75,5 × 34,4 × 180 cm","harmonia-kitaplik-ahsap-raf-metal-cerceve-75-cm","Harmonia Kitaplık Ahşap Raf Metal Çerçeve - 75 cm"],"35":["Harmonia Kitaplık · 94,5 × 34,4 × 180 cm","harmonia-kitaplik-ahsap-raf-metal-cerceve-95-cm","Harmonia Kitaplık Ahşap Raf Metal Çerçeve - 95 cm"],"36":["Harmonia Kapaklı ve Çekmeceli Konsol","harmonia-konsol-ahsap-cekmece-ve-kapak-metal-ayak","Harmonia Konsol Ahşap Çekmece ve Kapak Metal Ayak"],"37":["Harmonia Çekmeceli ve Raflı Konsol","harmonia-konsol-ahsap-cekmece-ve-raf-metal-ayak","Harmonia Konsol Ahşap Çekmece ve Raf Metal Ayak"],"38":["Harmonia Raflı Konsol","harmonia-konsol-ahsap-tabla-ve-raf-metal-ayak","Harmonia Konsol Ahşap Tabla ve Raf Metal Ayak"],"39":["Harmonia Çekmeceli TV Sehpası · 141,8 × 43,7 × 50,9 cm","harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak","Harmonia TV Sehpası Ahşap Çekmece Metal Ayak"],"40":["Harmonia Çekmeceli TV Sehpası · 180 × 43,6 × 50,5 cm","harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak-180cm","Harmonia TV Sehpası Ahşap Çekmece Metal Ayak - 180 cm"],"41":["Harmonia Raflı TV Sehpası","harmonia-tv-sehpasi-ahsap-tabla-ve-raf-metal-ayak","Harmonia TV Sehpası Ahşap Tabla ve Raf Metal Ayak"],"42":["Harmonia Yuvarlak Orta Sehpa · 103,4 × 103,4 × 40,5 cm","harmonia-yuvarlak-orta-sehpa-ahsap-raf-metal-ayak-100-cm","Harmonia Yuvarlak Orta Sehpa Ahşap Raf Metal Ayak - 100 cm"],"43":["Harmonia Yuvarlak Orta Sehpa · 63,4 × 63,4 × 40,5 cm","harmonia-yuvarlak-orta-sehpa-ahsap-raf-metal-ayak-60-cm","Harmonia Yuvarlak Orta Sehpa Ahşap Raf Metal Ayak - 60 cm"],"44":["Harmonia Yuvarlak Orta Sehpa · 83,4 × 83,4 × 40,5 cm","harmonia-yuvarlak-orta-sehpa-ahsap-raf-metal-ayak-80-cm","Harmonia Yuvarlak Orta Sehpa Ahşap Raf Metal Ayak - 80 cm"],"45":["Harmonia Yuvarlak Yan Sehpa · 51,7 × 51,7 × 58,5 cm","harmonia-yuvarlak-yan-sehpa-ahsap-raf-metal-ayak-59cm","Harmonia Yuvarlak Yan Sehpa Ahşap Raf Metal Ayak - 59 cm"],"46":["Harmonia Yuvarlak Yan Sehpa · 51,7 × 51,7 × 63,5 cm","harmonia-yuvarlak-yan-sehpa-ahsap-raf-metal-ayak-64cm","Harmonia Yuvarlak Yan Sehpa Ahşap Raf Metal Ayak - 64 cm"],"47":["Helsinki Dikdörtgen Yemek Masası","helsinki-dikdortgen-yemek-masasi","Helsinki Dikdörtgen Yemek Masası"],"48":["Kuvars Orta Sehpa · 69 × 69 × 40 cm","kuvars-orta-sehpa-i","Kuvars Orta Sehpa I"],"49":["Kuvars Orta Sehpa · 59 × 59 × 45 cm","kuvars-orta-sehpa-ii","Kuvars Orta Sehpa II"],"50":["Kuvars Yan Sehpa","kuvars-yan-sehpa","Kuvars Yan Sehpa"],"51":["Lirya Orta Sehpa","lirya-yuvarlak-rafli-orta-sehpa","Lirya Orta Sehpa"],"52":["Lirya Yan Sehpa","lirya-yuvarlak-rafli-yan-sehpa","Lirya Yan Sehpa"],"53":["Lucea Orta Sehpa · 118 × 71,2 × 42,4 cm","lucea-orta-sehpa-i","Lucea Orta Sehpa I"],"54":["Lucea Orta Sehpa · 80 × 80 × 37,4 cm","lucea-orta-sehpa-ii","Lucea Orta Sehpa II"],"55":["Lucea Yan Sehpa","lucea-yuvarlak-yan-sehpa","Lucea Yan Sehpa"],"56":["Madra Dikdörtgen Orta Sehpa","madra-dikdortgen-orta-sehpa-ahsap-tabla-metal-ayak","Madra Dikdörtgen Orta Sehpa Ahşap Tabla Metal Ayak"],"57":["Madra Kare Orta Sehpa","madra-kare-orta-sehpa-ahsap-tabla-metal-ayak","Madra Kare Orta Sehpa Ahşap Tabla Metal Ayak"],"58":["Madra Kare Yan Sehpa","madra-kare-yan-sehpa-ahsap-tabla-metal-ayak","Madra Kare Yan Sehpa Ahşap Tabla Metal Ayak"],"59":["Menora Kare Yan Sehpa","menora-kare-yan-sehpa","Menora Kare Yan Sehpa"],"60":["Mercan Amorf Orta Sehpa","mercan-amorf-orta-sehpa","Mercan Amorf Orta Sehpa"],"61":["Mercan Amorf Yan Sehpa","mercan-amorf-yan-sehpa","Mercan Amorf Yan Sehpa"],"62":["Morienn Dikdörtgen Yemek Masası","morienn-dikdortgen-yemek-masasi","Morienn Dikdörtgen Yemek Masası"],"63":["Moro Orta Sehpa","moro-dikdortgen-orta-sehpa","Moro Orta Sehpa"],"64":["Moro Yan Sehpa","moro-yuvarlak-yan-sehpa","Moro Yan Sehpa"],"65":["Nebula Orta Sehpa","nebula-amorf-orta-sehpa","Nebula Orta Sehpa"],"66":["Nebula Yan Sehpa","nebula-amorf-yan-sehpa","Nebula Yan Sehpa"],"67":["Neva Orta Sehpa · 110 × 72 × 37,8 cm","neva-l-sekilli-orta-sehpa-i","Neva Orta Sehpa I"],"68":["Neva Orta Sehpa · 110 × 60 × 37,8 cm","neva-l-sekilli-orta-sehpa-ii","Neva Orta Sehpa II"],"69":["Neva Yuvarlak Puf","neva-yuvarlak-puf","Neva Yuvarlak Puf"],"70":["Pena Yuvarlak Puf","pena-yuvarlak-puf","Pena Yuvarlak Puf"],"71":["Pena Üçgen Orta Sehpa · 139,1 × 108,6 × 38,3 cm","pena-yuvarlatilmis-ucgen-orta-sehpa-i","Pena Üçgen Orta Sehpa I"],"72":["Pena Üçgen Orta Sehpa · 113,6 × 99,2 × 37,3 cm","pena-yuvarlatilmis-ucgen-orta-sehpa-ii","Pena Üçgen Orta Sehpa II"],"73":["Rattan Modüler Kitaplık","rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak","Rattan Özelleştirilebilir Modüler Kitaplık"],"74":["Rattan Konsol","rattan-konsol-ahsap-govde-masif-ayak","Rattan Konsol Ahşap Gövde Masif Ayak"],"75":["Rattan Kitaplık · Set 06","rattan-moduler-kitaplik-set-s5-k2-r1","Rattan Modüler Kitaplık Set 06 – Premium Denge (5 Raf)"],"76":["Rattan TV Sehpası","rattan-tv-sehpasi-ahsap-govde-masif-ayak","Rattan TV Sehpası Ahşap Gövde Masif Ayak"],"77":["Raven Orta Sehpa · 130,2 × 80 × 39,5 cm","raven-amorf-orta-sehpa-i","Raven Orta Sehpa · 130,2 × 80 × 39,5 cm"],"78":["Raven Orta Sehpa · 119,4 × 77,8 × 32 cm","raven-amorf-orta-sehpa-ii","Raven Orta Sehpa · 119,4 × 77,8 × 32 cm"],"79":["Spil Yan Sehpa","spil-yan-sehpa-masif-ahsap","Spil Yan Sehpa"],"80":["Tigris Orta Sehpa","tigris-dikdortgen-rafli-orta-sehpa","Tigris Orta Sehpa"],"81":["Tigris Yan Sehpa","tigris-kare-rafli-yan-sehpa","Tigris Yan Sehpa"],"82":["Velora Yuvarlak Orta Sehpa","velora-yuvarlak-orta-sehpa","Velora Yuvarlak Orta Sehpa"],"83":["Vista Üçgen Orta Sehpa","vista-ucgen-orta-sehpa","Vista Üçgen Orta Sehpa"],"84":["Vista Yuvarlak Puf","vista-yuvarlak-puf","Vista Yuvarlak Puf"]},byVar={"44840563507254":1,"44840565309494":2,"44840562196534":3,"44840562098230":4,"44840556331062":5,"44840560623670":6,"44840560525366":7,"44840560361526":8,"44840560197686":9,"44840562458678":10,"44840562491446":10,"44840562360374":11,"44840562393142":11,"46531918233654":11,"44840561016886":12,"44840561049654":12,"46502186123318":12,"44840566554678":13,"44840566587446":13,"44840566358070":14,"44840566390838":14,"44840560099382":15,"44840560001078":16,"44840562655286":17,"44840563277878":18,"44840562819126":19,"44840562950198":19,"44840562982966":19,"44840563015734":19,"44840563048502":19,"44840561737782":20,"44840561770550":20,"44840561803318":20,"44840561508406":21,"46560629424182":21,"44840561573942":21,"46560629489718":21,"44840561606710":21,"46560629522486":21,"44840561344566":22,"44840561410102":22,"44840561442870":22,"44840561147958":23,"44840561180726":23,"44840561246262":23,"44840562753590":24,"44840560951350":25,"44840560721974":26,"44840560754742":26,"44840560885814":27,"44840559607862":28,"44840559509558":29,"44840559444022":30,"44840559378486":31,"44840559247414":32,"44840569634870":33,"44840569110582":34,"44840569143350":34,"44840568979510":35,"44840569012278":35,"44840569045046":35,"44840569831478":36,"44840569864246":36,"44840569897014":36,"46548583481398":36,"41411554705462":37,"48243699974198":37,"41685206270006":38,"41685206302774":38,"41685206335542":38,"44840570093622":39,"44840570126390":39,"44840570159158":39,"47280874618934":39,"44840556396598":40,"44840556429366":40,"46502233407542":40,"44840568356918":41,"44840568389686":41,"44840568422454":41,"44840558919734":47,"44840558952502":47,"44840558133302":48,"44840558067766":49,"44840557969462":50,"46801656709174":51,"44840558493750":52,"46801697538102":52,"44840559935542":53,"44840559837238":54,"44840559738934":55,"44840563605558":56,"44840564162614":57,"44840564457526":58,"44840556625974":59,"44840566980662":60,"44840567013430":60,"44840562556982":61,"44840559673398":62,"44840559149110":63,"44840559050806":64,"44840558428214":65,"44840558297142":66,"44840556658742":69,"44840556757046":70,"44840557477942":71,"42911917637686":73,"42951975370806":73,"42951975436342":73,"42951975501878":73,"42951975534646":73,"42951975567414":73,"42951975665718":73,"42951975698486":73,"42951975829558":73,"42911917670454":73,"42951976157238":73,"42951976190006":73,"42951976222774":73,"42951976255542":73,"42951976288310":73,"42951976321078":73,"42951976353846":73,"42951976386614":73,"42951976452150":73,"42951976484918":73,"42951976517686":73,"42951976615990":73,"42911944998966":73,"42951976943670":73,"42951976976438":73,"42951977009206":73,"42951977074742":73,"42951977107510":73,"42951977140278":73,"42951977173046":73,"42951977402422":73,"42951977435190":73,"42911945031734":73,"42951977893942":73,"42951977926710":73,"42951978057782":73,"42951978090550":73,"42951978188854":73,"42951978254390":73,"42951978352694":73,"44840563343414":74,"44840556232758":75,"44840563408950":76,"44840557609014":77,"44840557543478":78,"44840566915126":79,"44840557805622":80,"44840557674550":81,"44840557183030":82,"44840557117494":83,"44840556888118":84,"49599079612470":85,"49599478759478":86,"49598858199094":87,"49599485280310":88,"49599082954806":89,"49599049433142":91,"49599491342390":92,"49599494160438":93,"49599501205558":94,"49599504810038":95,"49599502286902":96,"49599094161462":97,"49599499730998":103,"49599495667766":104,"49599100256310":105,"49599106678838":106,"49599531286582":108,"49608749252662":109,"49608761147446":110,"49608749318198":112,"49608861286454":117,"49608749285430":124,"49608673001526":125,"49608749219894":126,"49608761180214":127},plans={"1":"Addis · Orta sehpa","2":"Addis · Yan sehpa","3":"Alaca · Dikdörtgen orta sehpa","4":"Alaca · Kare yan sehpa","5":"Alaca · Yuvarlak orta sehpa","6":"Amora · Orta sehpa · 36,8 cm yükseklik","7":"Amora · Orta sehpa · 29,8 cm yükseklik","8":"Amora · Yan sehpa","9":"Andora · Yemek masası","10":"Atlas · Orta sehpa · 125 cm","11":"Atlas · Orta sehpa · 85 cm","12":"Atlas · Amorf yan sehpa","13":"Avina · Amorf orta sehpa","14":"Avina · Yuvarlak yan sehpa","15":"Bianca · Orta sehpa · 130 × 74,2 cm","16":"Bianca · Orta sehpa · 60 × 73,2 cm","17":"Cosmos · Yan sehpa","18":"Cosmos · Orta sehpa","24":"Cosmos · TV sehpası","25":"Delta · Orta sehpa","26":"Delta · Yan sehpa · 50 cm","27":"Delta · Yan sehpa · 70 cm","28":"Elvora · Yuvarlak orta sehpa","29":"Elvora · Yuvarlak yan sehpa","30":"Focus · Yuvarlak yemek masası","31":"Ganos · Orta sehpa","32":"Ganos · Yan sehpa","33":"Harmonia · Kitaplık · 170 cm","34":"Harmonia · Kitaplık · 75 cm","35":"Harmonia · Kitaplık · 95 cm","36":"Harmonia · Kapaklı ve çekmeceli konsol","37":"Harmonia · Çekmeceli ve raflı konsol","38":"Harmonia · Raflı konsol","39":"Harmonia · Çekmeceli TV sehpası · 141,6 cm","40":"Harmonia · Çekmeceli TV sehpası · 180 cm","41":"Harmonia · Raflı TV sehpası","42":"Harmonia · Orta sehpa · Ø100 cm","43":"Harmonia · Orta sehpa · Ø60 cm","44":"Harmonia · Orta sehpa · Ø80 cm","45":"Harmonia · Yan sehpa · 59 cm yükseklik","46":"Harmonia · Yan sehpa · 64 cm yükseklik","47":"Helsinki · Yemek masası","48":"Kuvars · Orta sehpa","49":"Kuvars · Orta sehpa","50":"Kuvars · Yan sehpa","51":"Lirya · Orta sehpa","52":"Lirya · Yan sehpa","53":"Lucea · Orta sehpa · 118 × 71 cm","54":"Lucea · Orta sehpa · Ø 80 cm","55":"Lucea · Yan sehpa","56":"Madra · Dikdörtgen orta sehpa","57":"Madra · Kare orta sehpa","58":"Madra · Kare yan sehpa","59":"Menora · Kare yan sehpa","60":"Mercan · Amorf orta sehpa","61":"Mercan · Amorf yan sehpa","62":"Morienn · Yemek masası","63":"Moro · Orta sehpa","64":"Moro · Yan sehpa","65":"Nebula · Orta sehpa","66":"Nebula · Yan sehpa","67":"Neva · Orta sehpa · 110 × 72 cm","68":"Neva · Orta sehpa · 110 × 60 cm","69":"Neva · Yuvarlak puf","70":"Pena · Yuvarlak puf","71":"Pena · Üçgen orta sehpa · 139,1 × 108,6 cm","72":"Pena · Üçgen orta sehpa · 113,6 × 99,2 cm","74":"Rattan · Konsol","75":"Rattan · Modüler kitaplık · Set 06 · 5 raf","76":"Rattan · TV sehpası","77":"Raven · Orta sehpa · 130,2 × 80 × 39,5 cm","78":"Raven · Orta sehpa · 119,4 × 77,8 × 32 cm","79":"Spil · Yan sehpa","80":"Tigris · Orta sehpa","81":"Tigris · Yan sehpa","82":"Velora · Yuvarlak orta sehpa","83":"Vista · Üçgen orta sehpa","84":"Vista · Yuvarlak puf"};
 const resolve=(x,dk=false)=>{
 const norm=v=>String(v||'').toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const direct=dk&&x.sources.find(s=>s.area==='Ürün'||s.area==='Yedek parça');
 const part=dk&&x.sources.find(s=>s.area==='Takım'&&s.label?.includes(' · '));
 const original=direct?.title||((/takım/i.test(x.title)&&part)?x.family+' '+part.label.split(' · ')[0]:x.title);
 const t=norm(original),fam=norm(dk?x.family:x.family?.[0]),h=direct?.href?.split('?')[0].split('/').pop();
 const vari=dk?String(direct?.href||'').split('variant=')[1]:x.cover;
 const titles=Object.entries(details);
 let id=+(byVar[vari]||titles.find(([,p])=>h&&p[1]===h)?.[0]||titles.find(([,p])=>norm(p[2])===t||norm(p[0])===t)?.[0]||0);
 let team=!dk&&(id>=85||/(\btakim|kuvars i .*kuvars ii|ikili |uclu |dortlu |besli |orta ve yan sehpa|sehpa.+sehpa|sehpa.+puf|sehpa.+kitaplik|konsol.+kitaplik|125 cm 85 cm ve yan|130 2 .+ve 119 4)/.test(t)||/\+/.test(original)||x.family?.length>1||/\b(takim|ikili|uclu|dortlu)\b/.test(norm(x.tags?.join(' '))));
 if(team)return ['T',original];
 if(direct?.area==='Yedek parça')return ['yedek/'+h,original];
 const partType=/kitaplik/.test(t)?'kitaplik':/tv /.test(t)?'tv':/konsol/.test(t)?'konsol':/yan sehpa/.test(t)?'yan':/orta sehpa/.test(t)?'orta':/yemek masa/.test(t)?'yemek':/puf/.test(t)?'puf':'';
 if(!id&&fam&&partType){
  const candidates=titles.filter(([i,p])=>norm(p[0]).startsWith(fam+' ')&&norm(p[0]).includes(partType)&&!(partType==='yan'&&p[0].includes('Kitaplık')));
  let directId=candidates.find(([i,p])=>norm(p[2])===t||norm(p[0])===t||t===norm(plans[i]));
  if(directId)id=+directId[0];
  if(!id&&candidates.length===1)id=+candidates[0][0];
  if(!id&&partType==='orta'&&candidates.length===2&&/^(amora|atlas|kuvars|lucea|neva|raven|bianca|pena)$/.test(fam)){
   if(/\bii\b|29 8 cm|85 cm|119 4|32 cm|60 73|110 60|113 6|59 cm|80 cm/.test(t))id=+candidates[1][0];
   else if(/\bi\b|36 8|125|130|118|139 1|110 72|70 cm|69 69|40 cm/.test(t))id=+candidates[0][0];
  }
  if(!id&&fam==='delta'&&partType==='yan')id=/\b50\b/.test(t)?26:/\b70\b/.test(t)?27:0;
  if(!id&&fam==='harmonia'&&partType==='konsol')id=/kapak/.test(t)?36:/cekmece/.test(t)?37:/rafli/.test(t)?38:0;
  if(!id&&fam==='rattan'&&partType==='kitaplik')id=/set 06/.test(t)?75:73;
 }
 if(!id&&fam==='delta'&&partType==='yan')id=/\bii\b/.test(t)?26:/\bi\b/.test(t)?27:0;
 if(!id&&fam==='harmonia'&&partType==='yan'&&/64 cm/.test(t))id=46;
 if(id&&details[id]){
  let title=details[id][0],group=norm(title.split(' · ')[0]);
  if(id===75)group+=' 06';
  return [group,title,id]
 }
 if(fam&&partType&&t.startsWith(fam+' ')){
  const group=({'harmonia orta':'harmonia yuvarlak orta sehpa','harmonia yan':'harmonia yuvarlak yan sehpa','amora orta':'amora ucgen orta sehpa','pena orta':'pena ucgen orta sehpa','harmonia tv':'harmonia cekmeceli tv sehpasi'})[fam+' '+partType]||fam+' '+partType;
  return [group,original]
 }
 return [dk?norm(original)||x.code:'',original]
};
 return {resolve,title:(id,text)=>details[id]?.[0]||text}
})();

const album=(()=>{
 const selected=new Map(),places=new Map(),busy=new Set();
 let fetching=false,ready=false,syncError='',saveError='';
 const keyOf=x=>x.copy||x.code;
 const groupId=x=>x.setKey||x.soloGroup||x.room||keyOf(x);
 const liveTeams={"L1040":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1040","L1054":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1054","L1067":"lucea-sehpa-takimi","L1068":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1068","L1072":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1072","L1120":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1120","L1123":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1123","L1175":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1175","L1177":"madra-sehpa-takimi","L1178":"madra-i%CC%87kili-sehpa-takimi-dikdortgen-ve-yan","L1225":"mercan-sehpa-takimi","L1433":"raven-sehpa-takimi","L1457":"tigris-sehpa-takimi","L1459":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1459","L1501":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1501","L1510":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1510","L1515":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1515","L1847":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1847","L1851":"addis-sehpa-takimi?mekan=L1851","L1853":"amora-sehpa-takimi?mekan=L1853","L1860":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1860","L1861":"alaca-sehpa-takimi","L1862":"mercan-i%CC%87kili-sehpa-takimi-ceviz","L1863":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1863","L1864":"addis-sehpa-takimi?mekan=L1864","L1872":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1872","L1874":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1874","L1875":"alaca-i%CC%87kili-sehpa-takimi-dikdortgen-ve-yan?mekan=L1875","L1903":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1903","L1917":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1917","L1918":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1918","L1921":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1921","L1922":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1922","L1924":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1924","L1928":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1928","L1935":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1935","L1936":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1936","L1940":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1940","L1941":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1941","L1943":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1943","L1945":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1945","L1950":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1950","L1951":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1951","L1955":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1955","L1956":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1956","L1957":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1957","L1959":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1959","L1961":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1961","L1962":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1962","L1966":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1966","L1969":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1969","L1971":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1971","L1978":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1978","L1979":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1979","L1983":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1983","L1985":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1985","L1987":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1987","L1989":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1989","L1995":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1995","L1996":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L1996","L2001":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2001","L2007":"lucea-sehpa-takimi?mekan=L2007","L2010":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2010","L2018":"amora-sehpa-takimi","L2026":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2026","L2029":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2029","L2032":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2032","L2040":"lucea-sehpa-takimi?mekan=L2040","L2043":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2043","L2052":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2052","L2060":"delta-uclu-sehpa-takimi-orta-70-ve-50-cm-ahsap-yan?mekan=L2060","L2063":"kuvars-sehpa-takimi?mekan=L2063","L2066":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2066","L2070":"vista-ve-menora-uclu-takim-orta-sehpa-yan-sehpa-ve-puf","L2072":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2072","L2075":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2075","L2093":"atlas-ganos-ve-harmonia-uclu-takim-siyah-mese-ve-grej-l2093","L2096":"elvora-rattan-ve-cosmos-uclu-takim-siyah-cam-ve-ceviz-l2096","L2099":"madra-ve-cosmos-uclu-takim-kare-yan-ve-kitaplik-l2099","L2102":"alaca-ve-cosmos-uclu-takim-traverten-ve-ceviz-l2102","L2105":"cosmos-uclu-takim-orta-sehpa-yan-sehpa-ve-kitaplik-l2105","L2108":"nebula-ve-cosmos-uclu-takim-grej-ve-mese-l2108","L2111":"focus-rattan-ve-cosmos-uclu-yemek-odasi-takimi-l2111","L2114":"ganos-ve-cosmos-uclu-takim-bej-grej-ve-mese-l2114","L2135":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2135","L2144":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2144","L2156":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2156","L2159":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2159","L2168":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2168","L2181":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2181","L2183":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2183","L2186":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2186","L2187":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2187","L2188":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2188","L2193":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2193","L2194":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2194","L2195":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2195","L2196":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2196","L2200":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2200","L2201":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2201","L2202":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2202","L2210":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L2210","L0164":"atlas-sehpa-takimi","L0244":"bianca-sehpa-takimi","L0404":"delta-i%CC%87kili-sehpa-takimi-orta-ve-70-cm-yan","L0397":"delta-uclu-sehpa-takimi-orta-70-ve-50-cm-cam-yan","L0398":"delta-i%CC%87kili-sehpa-takimi-orta-ve-50-cm-ahsap-yan","L0400":"delta-i%CC%87kili-sehpa-takimi-orta-ve-50-cm-cam-yan","L0402":"delta-uclu-sehpa-takimi-orta-ve-i%CC%87ki-50-cm-yan","L0403":"delta-sehpa-takimi","L0405":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L0405","L0407":"delta-uclu-sehpa-takimi-orta-70-ve-50-cm-ahsap-yan","L0428":"elvora-sehpa-takimi","L0451":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L0451","L0019":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=L0019","G0597":"/collections/sehpalar?deneyim=sehpa-takimlari&mekan=G0597"};
 const teamKey=x=>({code:'T-'+x.teamScene});
 function prepareTeams(pool,rooms){
  const candidates=new Map();
  for(const x of pool.values()){
   if(x.kind!=='photo')continue;
   if(x.setKey){x.teamScene=x.setKey;if(liveTeams[x.setKey])x.teamPath=liveTeams[x.setKey];else candidates.set(x.teamScene,teamKey(x));continue}
   const scene=rooms[x.room]||[keyOf(x)],live=scene.find(c=>Object.hasOwn(liveTeams,c))||(Object.hasOwn(liveTeams,x.code)?x.code:'');
   if(!live&&!x.isTeam)continue;
   x.teamScene=live||scene[0];
   if(live)x.teamPath=liveTeams[live];
   else candidates.set(x.teamScene,teamKey(x))
  }
  if(candidates.size)infVotes.init([{photos:[...candidates.values()],posts:[]}],()=>{
   if($('siteFilter').value==='teamQueue'&&synced)draw()
  })
 }
 // Reviewed product, colour and scene assignments. Votes and site status remain keyed by photo.
 const stylingByCode=new Map(),suitesByCode=new Map();
 for(const [row,codes] of [[[39,"Bordo Mat Lake",""],"L2221"],[[37,"Bordo Mat Lake","Doğal Ahşap Kaplama"],"L2220 L0560 L0563"],[[13,"Ceviz",""],"L2211 L0218 L0221 L0222 G0841"],[[14,"Ceviz",""],"L2212"],[[2,"Ceviz",""],"L2213 L2214 L1930 L0072 L0074 L0075 L0076 L0077 L0079"],[[31,"Bej",""],"L2215 L1980 L0452 L0454 L0455 L0456 L0457 G0036 G0043 G0359 G0444 G0450 G0803"],[[32,"Grej",""],"L2216 G0833"],[[6,"Meşe",""],"L2217 L1998 L0124 L0125 L0129 L0131 G0056 G0917"],[[7,"İnci Beyazı",""],"L2218 L1852 L1901 L0137 L0140 G0017 G0028 G0060 G0458 G0953 G0983"],[[36,"Bordo Mat Lake",""],"L2219 L0507 L0533 L0535 L0537 L0539 L0548 L0550 L1835 G0035 G0040 G0041 G0051 G0061 G0062 G0063 G0064 G0065 G0068 G0069 G0070 G0071 G0072 G0073 G0074 G0075 G0077 G0078 G0083 G0084 G0085 G0086 G0087 G0088 G0089 G0090 G0091 G0092 G0093 G0094 G0095 G0353 G0363 G0369 G0373 G0386 G0399 G0400 G0406 G0418 G0419 G0430 G0431 G0432 G0433 G0437 G0441 G0452 G0454 G0455 G0456 G0457 G0459 G0460 G0461 G0462 G0465 G0467 G0471 G0472 G0473 G0474 G0475 G0476 G0478 G0479 G0481 G0482 G0486 G0489 G0491 G0492 G0494 G0495 G0496 G0497 G0498 G0500 G0502 G0504 G0506 G0508 G0509 G0511 G0513 G0515 G0517 G0518 G0520 G0521 G0524 G0526 G0528 G0529 G0531 G0532 G0533 G0534 G0537 G0538 G0547 G0549 G0550 G0551 G0552 G0559 G0560 G0563 G0564 G0565 G0567 G0568 G0573 G0574 G0576 G0577 G0578 G0579 G0646 G0684 G0711 G0716 G0776 G0806 G1006 G1007 G1008 G1009 G1010 G1011 G1012 G1013 G1014 G1015 G1016 G1017 G1018 G1019 G1020 G1021 G1022 G1023 G1024 G1025 G1026 G1027 G1028 G1029 G1030 G1031 G1032 G1033 G1034 G1035 G1036 G1037 G1038 G1039 G1040 G1041 G1042 G1043 G1044 G1045 G1046 G1047 G1048 G1049 G1050 G1051 G1052 G1053 G1054 G1055 G1056 G1057"],[[11,"Meşe",""],"L2197 L2176 L0185"],[[12,"Ceviz",""],"L2198 L2178 L0195 L0196 L0197 L0198 L0199 L0201"],[[10,"Ceviz",""],"L2199 L2173 L1868 L0166 G0014"],[[79,"Ceviz",""],"L2191 L2192 L1449 G0757 G0937"],[[10,"Siyah Meşe",""],"L2172 L2180 L0042 L0043 L0046 G0018 G0313 G0324 G0470 G0477 G0557 G0580 G0589 G0927 G0930"],[[11,"Siyah Meşe",""],"L2174 L0173 L0174 L0179 G0791 G0923"],[[11,"Ceviz",""],"L2175 G0013"],[[12,"Siyah Meşe",""],"L2177 L1866 L1942 L0191 G0020 G0970 G1000"],[[12,"Meşe",""],"L2179 L0193 L0206"],[[82,"Bronz Füzyon Cam",""],"L2189 L2190 L1482 L1485 L1486 L1487 L1488 L1489 L1490 L1491 L1493 L1494 L1495 L1496 G0493 G0572 G0778 G0808 G0969 G0999"],[[1,"Ceviz",""],"L1844 L1845 L1846 L1900 L1836 L1837 L1838 L1843 L0051 L0052 L0055 L0056 L0059 L0060 L0061 L0067 L0068 L0069"],[[19,"Ceviz","6 raf"],"L1848 L0292"],[[63,"Siyah",""],"L1849 L1925 L1934 L1250 L1251 L1253 L1254 G0027 G0048 G0055 G0792 G0918"],[[30,"Kahverengi Meşe",""],"L1850 L1991 L0440 L0441 L0443 L0444 G0800 G0993"],[[73,"Ceviz","3 raf"],"L1854 L1888 L1973 L1324 L1325 L1326 L1329 L1330 L1331 L1333 L1338 L1340 L1344 L1345 L1347 L1350 L1352 L1353 L1354 L1362 L1363 G0744 G0802 G0952 G0982"],[[53,"Hardal",""],"L1855 L1982 L1069 L1071 L1092 G0047 G0971"],[[14,"Meşe",""],"L1856 L1927 L0228"],[[80,"Bronz Füzyon Cam",""],"L1857 L1895 L1455 L1458 L1461 L1462 L1464 L1465 G0924"],[[9,"Ceviz",""],"L1858 L1859 L0151 L0152 G0799 G0949"],[[47,"Meşe",""],"L1865 L2004 L1004 L1010 L1011 L1013"],[[15,"Bej",""],"L1867 L1910 L0021 L0247 L0248 L0249 L0252 L0254 L0255 L0256 G0050 G0058 G0354 G0790 G0951 G0981"],[[50,"Bej Meşe",""],"L1869 L1907 L1908 L1036 G0022 G0360 G0466 G0793 G0925"],[[52,"Kahverengi Meşe",""],"L1870 L1972 L1056 G0794 G0926"],[[56,"Ceviz / Antrasit",""],"L1871 L1912 L1174 L1181 L1182 L1183 L1184 L1188 L1189 L1190 G0316 G0932"],[[21,"Ceviz","6 raf"],"L1873 L0338 L0339"],[[65,"Grej",""],"L1876 L1964 L1261 L1264 L1265 L1266"],[[17,"Ceviz",""],"L1877 L0270 L0271 L0275 L0276 G0630 G0784 G0814 G0972 G1002"],[[18,"Ceviz",""],"L1878 L0280 L0281 L0283 L0285 G0638"],[[76,"Ceviz",""],"L1879 L1984 L1988 L0011 L0012 L0013 L0014 L0015 L1424 G0044 G0777 G0807 G0974 G0994 G1004"],[[78,"Siyah Meşe",""],"L1880 L1442 L1443 L1444 G0944"],[[24,"Ceviz",""],"L1881 L1952 L0387 G0754 G0801 G0965 G0995"],[[20,"Ceviz","6 raf"],"L1882 L0323 L0324 L0326"],[[13,"Meşe",""],"L1883 L0213 G0631 G0637 G0947 G0977"],[[69,"Bej",""],"L1884 L1914 L1295 L1298"],[[48,"Siyah Meşe",""],"L1885 L0016 L0017 L0018 L1023 L1026 L1027 G0916"],[[84,"Hardal",""],"L1886 L1965 L1526 L1529"],[[75,"Ceviz",""],"L1887 L1926 L1415 L1416 L1417 L1418 L1419"],[[51,"Kahverengi Meşe",""],"L1889 L1944 L1042 L1043 L1044 L1045 L1047 G0356 G0934"],[[70,"Bej",""],"L1890 L1302 L1303 L1305"],[[71,"Ceviz",""],"L1891 L1315 G0943"],[[55,"Bej",""],"L1892 L1898 L1147 L1167 L1169 G0961 G0991"],[[22,"Ceviz","6 raf"],"L1893 L0362 L0363 L0364"],[[54,"Tarçın",""],"L1894 L1994 L1118 L1126 L1135 G0372 G0374 G0376 G0384 G0447 G0448 G0779 G0809 G0959 G0989"],[[72,"Ceviz",""],"L1896 L1933 G0941"],[[62,"Siyah Meşe",""],"L1897 L2003 L0039 L0040 L1241 L1242 L1244 L1245 G0347 G0780 G0810 G0992"],[[45,"Meşe","Siyah ayak"],"L1899 L1960 L1992"],[[25,"Siyah Meşe",""],"L1902 L0394 L0399 L0401 G0339 G0677 G0765 G0915 G0945"],[[27,"Siyah Meşe",""],"L1904 L0424 G0046 G0940"],[[28,"Siyah Füzyon Cam",""],"L1905 L1986 G0975 G1005"],[[29,"Siyah Füzyon Cam",""],"L1906 L0435 G0789 G0929"],[[19,"Ceviz","5 raf"],"L1909 L1937"],[[39,"Meşe",""],"L1911 L0024 L0634 L0635 L0637"],[[44,"Meşe","Siyah ayak"],"L1913 L1939 G0787"],[[3,"Ceviz",""],"L1915 L1999 L0089 L0094 L0096"],[[21,"Ceviz","5 raf"],"L1916 L1967"],[[33,"Ceviz",""],"L1919 L1938 L0007 L0475 L0477"],[[60,"Meşe",""],"L1920 L1226 G0781 G0811 G0946 G0976"],[[64,"Siyah",""],"L1923 L1258 G0948 G0978"],[[74,"Ceviz",""],"L1929 L1931 L1993 L1396 L1397 L1399 L1400 L1401 L1402 L1404 L1405 L1406 L1407 L1408 L1409 L1410 L1411 L1412 G0798 G0964"],[[49,"Grej Meşe",""],"L1932 L1997"],[[45,"Ceviz","Siyah ayak"],"L1946"],[[44,"Ceviz ve Meşe","Siyah ayak"],"L1947"],[[23,"Ceviz","6 raf"],"L1948 L1953 L0376 L0377 L0378"],[[5,"Ceviz",""],"L1949 L2000 L0111 L0117 L0119 G0788 G0818 G0931"],[[57,"Ceviz / Antrasit",""],"L1954 L1195 L1197 L1198 L1199 L1200 L1201 L1202 L1203 L1205 L1206 G0021 G0045 G0942"],[[59,"Kahverengi",""],"L1958 L1217 L1220"],[[35,"Meşe",""],"L1968 L1981 L0493"],[[42,"Meşe","Siyah ayak"],"L1970"],[[22,"Ceviz","5 raf"],"L1974"],[[34,"Meşe",""],"L1975 L0483 L0484"],[[36,"Meşe",""],"L1976 L0500 L0504 L0505 G0054 G0057"],[[66,"Grej",""],"L1977 L1271 L1274 L1275 G0322 G0698"],[[83,"Siyah Füzyon Cam",""],"L1990 L1506 L1508 L1512 L1513 L1514 L1516 L1517 L1519 L1520 G0939"],[[4,"Ceviz",""],"L2002 L0102 L0106 L0108 G0958"],[[77,"Siyah Meşe",""],"L2005 L1431 L1435 L1436 L1437 L1438"],[[26,"Siyah Meşe",""],"L2006 L0413 G0935"],[[58,"Ceviz / Antrasit",""],"L1839 L1840 L1841 L1842 L1211 L1212 L1213 G0920"],[[8,"Zeytin Yeşili",""],"L0146 L0147 G0775 G0805 G0955 G0985"],[[16,"Bej",""],"L0261 L0263 G0921"],[[19,"Ceviz","3 raf"],"L0295 L0300"],[[19,"Meşe","4 raf"],"L0298"],[[19,"Meşe","3 raf"],"L0301"],[[19,"Ceviz","4 raf"],"L0302"],[[22,"Ceviz","3 raf"],"L0365"],[[22,"Ceviz","4 raf"],"L0369"],[[20,"Ceviz","4 raf"],"L0327"],[[20,"Ceviz","5 raf"],"L0332"],[[23,"Ceviz","5 raf"],"L0379"],[[23,"Ceviz","3 raf"],"L0382"],[[21,"Meşe","3 raf"],"L0340"],[[21,"Ceviz","3 raf"],"L0343"],[[21,"Meşe","4 raf"],"L0344"],[[21,"Ceviz","4 raf"],"L0346 L0348"],[[21,"Meşe","6 raf"],"L0347"],[[26,"Siyah Füzyon Cam",""],"L0416"],[[36,"Ceviz",""],"L0506 L0510 L0520 L0521 G0314 G0368 G0649 G0650"],[[36,"Siyah Meşe",""],"L0508 L0514 L1834"],[[33,"Beyaz",""],"L0003 L0005 L0006"],[[33,"Siyah Meşe",""],"L0470 L0473 L0474 L0476"],[[34,"Ceviz",""],"L0488"],[[35,"Ceviz",""],"L0496"],[[35,"Siyah Meşe",""],"L0498"],[[41,"Meşe",""],"L0672"],[[41,"Siyah Meşe",""],"L0677"],[[41,"Ceviz",""],"L0682"],[[38,"Meşe",""],"L0591 L0597 L0598"],[[38,"Siyah Meşe",""],"L0599 L0600 L0602 L0603 L0611 L0612 L0613 L0614"],[[38,"Ceviz",""],"L0601 L0604 L0605 L0621 L0622 L0623 L0626 L0628 L0629"],[[38,"Bordo Mat Lake",""],"L0607"],[[39,"Siyah Meşe",""],"L0023 L0645 L0646 L0648 L0649"],[[39,"Ceviz",""],"L0025 L0651"],[[40,"Meşe",""],"L0656 L0657 L0658 G0398 G0422"],[[40,"Siyah Meşe",""],"L0659 G0312 G0445 G0613 G0618 G0621"],[[37,"Siyah Meşe","Doğal Ahşap Kaplama"],"L0557 L0561 L0562 L0566 L0570"],[[47,"Siyah Meşe",""],"L1003 L1005 L1006 L1007 L1008 L1009 G0429 G0446 G0469 G0752 G0797 G0956 G0986"],[[51,"Meşe",""],"L1052"],[[52,"Meşe",""],"L1061"],[[60,"Ceviz",""],"L1231"],[[61,"Meşe",""],"L1234 G0922"],[[73,"Ceviz","5 raf"],"L1334 L1339 L1342 L1346 L1351 L1355 L1356 L1359 L1377 L1379 L1380 L1381 L1382 L1383 L1385 L1386 L0010"],[[73,"Ceviz","4 raf"],"L1341 L1343 L1348 L1364 L1366 L1367 L1368 L1369 L1370 L1373 L1374 L1375 L1376"],[[73,"Ceviz","6 raf"],"L1349 L1387 L1390 L1391 L1392 L1393 L1394 L1395 G0772"],[[81,"Bronz Füzyon Cam",""],"L1473 L1475 L1477 L1478 G0785 G0815 G0973 G1003"],[[40,"Ceviz",""],"G0367 G0657"],[[40,"Bordo Mat Lake",""],"G0673"],[[68,"Kahverengi Meşe",""],"G0783 G0813 G0938"],[[43,"Meşe","Siyah ayak"],"G0933"],[[67,"Kahverengi Meşe",""],"G0960 G0990"]]){
  for(const code of codes.split(' '))stylingByCode.set(code,row)
 }
 for(const [id,[title,colors,family,codes]] of Object.entries({"L1040":["Lirya İkili Takım",["Kahverengi Meşe"],["Lirya"],["L1040"]],"L1054":["Lirya İkili Takım",["Meşe"],["Lirya"],["L1054"]],"L1067":["Lucea Üçlü Takım",["Hardal","Tarçın","Bej"],["Lucea"],["L1067"]],"L1068":["Lucea İkili Takım",["Hardal","Tarçın"],["Lucea"],["L1068"]],"L1072":["Lucea İkili Takım",["Hardal","Bej"],["Lucea"],["L1072"]],"L1120":["Lucea Üçlü Takım",["Hardal","Tarçın","Bej"],["Lucea"],["L1120"]],"L1123":["Lucea Üçlü Takım",["Hardal","Tarçın","Bej"],["Lucea"],["L1123"]],"L1175":["Madra Üçlü Takım",["Ceviz / Antrasit"],["Madra"],["L1175"]],"L1177":["Madra Üçlü Takım",["Ceviz / Antrasit"],["Madra"],["L1177"]],"L1178":["Madra İkili Takım",["Ceviz / Antrasit"],["Madra"],["L1178"]],"L1225":["Mercan İkili Takım",["Meşe"],["Mercan"],["L1225"]],"L1433":["Raven İkili Takım",["Siyah Meşe"],["Raven"],["L1433"]],"L1457":["Tigris İkili Takım",["Bronz Füzyon Cam"],["Tigris"],["L1457"]],"L1459":["Tigris İkili Takım",["Bronz Füzyon Cam"],["Tigris"],["L1459"]],"L1501":["Vista İkili Takım",["Siyah Füzyon Cam","Hardal"],["Vista"],["L1501","L1507"]],"L1510":["Vista İkili Takım",["Siyah Füzyon Cam","Hardal"],["Vista"],["L1510"]],"L1515":["Vista İkili Takım",["Siyah Füzyon Cam","Hardal"],["Vista"],["L1515"]],"L1847":["Madra İkili Takım",["Ceviz / Antrasit"],["Madra"],["L1847"]],"L1851":["Addis İkili Takım",["Ceviz"],["Addis"],["L1851"]],"L1853":["Amora Üçlü Takım",["Meşe","İnci Beyazı","Zeytin Yeşili"],["Amora"],["L1853"]],"L1860":["Delta İkili Takım",["Siyah Meşe","Siyah Füzyon Cam"],["Delta"],["L1860"]],"L1861":["Alaca Üçlü Takım",["Ceviz"],["Alaca"],["L1861"]],"L1862":["Mercan İkili Takım",["Ceviz"],["Mercan"],["L1862"]],"L1863":["Delta Üçlü Takım",["Siyah Meşe"],["Delta"],["L1863"]],"L1864":["Addis İkili Takım",["Ceviz"],["Addis"],["L1864"]],"L1872":["Delta İkili Takım",["Siyah Meşe"],["Delta"],["L1872"]],"L1874":["Harmonia Beşli Takım",["Ceviz"],["Harmonia"],["L1874"]],"L1875":["Alaca İkili Takım",["Ceviz"],["Alaca"],["L1875"]],"L1903":["Madra İkili Takım",["Ceviz / Antrasit"],["Madra"],["L1903"]],"L1917":["Cosmos İkili Takım",["Ceviz"],["Cosmos"],["L1917"]],"L1918":["Delta İkili Takım",["Siyah Meşe"],["Delta"],["L1918"]],"L1921":["Madra İkili Takım",["Ceviz / Antrasit"],["Madra"],["L1921"]],"L1922":["Atlas Üçlü Takım",["Ceviz"],["Atlas"],["L1922"]],"L1924":["Madra Üçlü Takım",["Ceviz / Antrasit"],["Madra"],["L1924"]],"L1928":["Alaca İkili Takım",["Ceviz"],["Alaca"],["L1928"]],"L1935":["Lucea İkili Takım",["Hardal","Tarçın"],["Lucea"],["L1935"]],"L1936":["Delta İkili Takım",["Siyah Meşe"],["Delta"],["L1936"]],"L1940":["Harmonia Üçlü Takım",["Meşe"],["Harmonia"],["L1940"]],"L1941":["Lucea Üçlü Takım",["Hardal","Tarçın","Bej"],["Lucea"],["L1941"]],"L1943":["Lirya İkili Takım",["Meşe"],["Lirya"],["L1943"]],"L1945":["Delta Üçlü Takım",["Siyah Meşe"],["Delta"],["L1945"]],"L1950":["Alaca İkili Takım",["Ceviz"],["Alaca"],["L1950"]],"L1951":["Madra İkili Takım",["Ceviz / Antrasit"],["Madra"],["L1951"]],"L1955":["Delta Üçlü Takım",["Siyah Meşe"],["Delta"],["L1955"]],"L1956":["Delta Üçlü Takım",["Siyah Meşe","Siyah Füzyon Cam"],["Delta"],["L1956"]],"L1957":["Delta Üçlü Takım",["Siyah Meşe"],["Delta"],["L1957"]],"L1959":["Ganos İkili Takım",["Bej","Grej"],["Ganos"],["L1959"]],"L1961":["Harmonia İkili Takım",["Meşe"],["Harmonia"],["L1961"]],"L1962":["Mercan İkili Takım",["Ceviz"],["Mercan"],["L1962"]],"L1966":["Atlas Üçlü Takım",["Ceviz"],["Atlas"],["L1966"]],"L1969":["Delta Dörtlü Takım",["Siyah Meşe","Siyah Füzyon Cam"],["Delta"],["L1969"]],"L1971":["Harmonia İkili Takım",["Meşe"],["Harmonia"],["L1971"]],"L1978":["Delta İkili Takım",["Siyah Meşe"],["Delta"],["L1978"]],"L1979":["Lucea İkili Takım",["Tarçın","Bej"],["Lucea"],["L1979"]],"L1983":["Nebula İkili Takım",["Grej"],["Nebula"],["L1983"]],"L1985":["Nebula İkili Takım",["Grej"],["Nebula"],["L1985"]],"L1987":["Lucea İkili Takım",["Hardal","Tarçın"],["Lucea"],["L1987"]],"L1989":["Delta Üçlü Takım",["Siyah Meşe"],["Delta"],["L1989"]],"L1995":["Ganos İkili Takım",["Bej","Grej"],["Ganos"],["L1995"]],"L1996":["Harmonia İkili Takım",["Meşe"],["Harmonia"],["L1996"]],"L2001":["Pena İkili Takım",["Ceviz"],["Pena"],["L2001"]],"L2007":["Lucea Üçlü Takım",["Hardal","Tarçın","Bej"],["Lucea"],["L2007","L2008","L2009"]],"L2010":["Cosmos Üçlü Takım",["Ceviz"],["Cosmos"],["L2010","L2011","L2012"]],"L2018":["Amora Üçlü Takım",["Meşe","İnci Beyazı","Zeytin Yeşili"],["Amora"],["L2017","L2018","L2019"]],"L2026":["Nebula ve Vista Üçlü Takım",["Grej","Hardal"],["Nebula","Vista"],["L2026","L2027","L2028"]],"L2029":["Atlas Üçlü Takım",["Ceviz"],["Atlas"],["L2029","L2030","L2031"]],"L2032":["Bianca ve Spil Üçlü Takım",["Bej","Ceviz"],["Bianca","Spil"],["L2032"]],"L2040":["Lucea Üçlü Takım",["Hardal","Tarçın","Bej"],["Lucea"],["L2040","L2041","L2042"]],"L2043":["Ganos ve Cosmos Üçlü Takım",["Bej","Grej","Meşe"],["Ganos","Cosmos"],["L2043","L2044"]],"L2052":["Lirya ve Cosmos Üçlü Takım",["Kahverengi Meşe","Ceviz"],["Lirya","Cosmos"],["L2052","L2053"]],"L2060":["Delta Üçlü Takım",["Siyah Meşe"],["Delta"],["L2060","L2061","L2062"]],"L2063":["Kuvars Üçlü Takım",["Siyah Meşe","Grej Meşe","Bej Meşe"],["Kuvars"],["L2063","L2064","L2065"]],"L2066":["Pena Üçlü Takım",["Ceviz","Bej"],["Pena"],["L2067","L2068"]],"L2070":["Vista ve Menora Üçlü Takım",["Siyah Füzyon Cam","Kahverengi","Hardal"],["Vista","Menora"],["L2070","L2071"]],"L2072":["Raven ve Spil Üçlü Takım",["Siyah Meşe","Ceviz"],["Raven","Spil"],["L2072","L2073"]],"L2075":["Bianca ve Ganos Üçlü Takım",["Bej","Grej"],["Bianca","Ganos"],["L2075","L2076"]],"L2093":["Atlas, Ganos ve Harmonia Üçlü Takım",["Siyah Meşe","Grej"],["Atlas","Ganos","Harmonia"],["L2093","L2094","L2095"]],"L2096":["Elvora, Rattan ve Cosmos Üçlü Takım",["Siyah Füzyon Cam","Ceviz"],["Elvora","Rattan","Cosmos"],["L2096","L2097"]],"L2099":["Madra ve Cosmos Üçlü Takım",["Ceviz / Antrasit","Ceviz"],["Madra","Cosmos"],["L2099","L2100"]],"L2102":["Alaca ve Cosmos Üçlü Takım",["Ceviz"],["Alaca","Cosmos"],["L2102","L2103"]],"L2105":["Cosmos Üçlü Takım",["Ceviz"],["Cosmos"],["L2105","L2106"]],"L2108":["Nebula ve Cosmos Üçlü Takım",["Grej","Meşe"],["Nebula","Cosmos"],["L2108","L2109","L2110"]],"L2111":["Focus, Rattan ve Cosmos Üçlü Takım",["Kahverengi Meşe","Ceviz"],["Focus","Rattan","Cosmos"],["L2111","L2112"]],"L2114":["Ganos ve Cosmos Üçlü Takım",["Bej","Grej","Meşe"],["Ganos","Cosmos"],["L2114","L2115"]],"L2135":["Lirya ve Rattan Üçlü Takım",["Kahverengi Meşe","Ceviz"],["Lirya","Rattan"],["L2135","L2136","L2137"]],"L2144":["Atlas Üçlü Takım",["Ceviz"],["Atlas"],["L2144","L2145"]],"L2156":["Amora Üçlü Takım",["Meşe","İnci Beyazı","Zeytin Yeşili"],["Amora"],["L2156","L2157"]],"L2159":["Elvora, Vista ve Rattan Üçlü Takım",["Siyah Füzyon Cam","Hardal","Ceviz"],["Elvora","Vista","Rattan"],["L2160","L2161"]],"L2168":["Focus, Rattan ve Cosmos Üçlü Takım",["Kahverengi Meşe","Ceviz"],["Focus","Rattan","Cosmos"],["L2168","L2171"]],"L2181":["Atlas İkili Takım",["Siyah Meşe"],["Atlas"],["L2181"]],"L2183":["Atlas İkili Takım",["Siyah Meşe"],["Atlas"],["L2183"]],"L2186":["Velora ve Delta İkili Takım",["Bronz Füzyon Cam","Siyah Meşe"],["Velora","Delta"],["L2186"]],"L2187":["Velora ve Delta İkili Takım",["Bronz Füzyon Cam","Siyah Füzyon Cam"],["Velora","Delta"],["L2187"]],"L2188":["Velora ve Delta İkili Takım",["Bronz Füzyon Cam","Siyah Meşe"],["Velora","Delta"],["L2188"]],"L2193":["Lirya İkili Takım",["Meşe"],["Lirya"],["L2193"]],"L2194":["Lirya İkili Takım",["Meşe"],["Lirya"],["L2194"]],"L2195":["Mercan İkili Takım",["Meşe"],["Mercan"],["L2195"]],"L2196":["Mercan İkili Takım",["Ceviz"],["Mercan"],["L2196"]],"L2200":["Atlas İkili Takım",["Ceviz"],["Atlas"],["L2200"]],"L2201":["Atlas İkili Takım",["Meşe"],["Atlas"],["L2201"]],"L2202":["Atlas İkili Takım",["Ceviz"],["Atlas"],["L2202"]],"L2210":["Avina İkili Takım",["Ceviz"],["Avina"],["L2210"]],"L0164":["Atlas Üçlü Takım",["Ceviz","Siyah Meşe"],["Atlas"],["L0164"]],"L0244":["Bianca İkili Takım",["Bej"],["Bianca"],["L0244"]],"L0404":["Delta İkili Takım",["Siyah Meşe"],["Delta"],["L0395","L0404"]],"L0397":["Delta Üçlü Takım",["Siyah Meşe","Siyah Füzyon Cam"],["Delta"],["L0397"]],"L0398":["Delta İkili Takım",["Siyah Meşe"],["Delta"],["L0398"]],"L0400":["Delta İkili Takım",["Siyah Meşe","Siyah Füzyon Cam"],["Delta"],["L0400"]],"L0402":["Delta Üçlü Takım",["Siyah Meşe","Siyah Füzyon Cam"],["Delta"],["L0402"]],"L0403":["Delta Dörtlü Takım",["Siyah Meşe","Siyah Füzyon Cam"],["Delta"],["L0403"]],"L0405":["Delta İkili Takım",["Siyah Meşe"],["Delta"],["L0405"]],"L0407":["Delta Üçlü Takım",["Siyah Meşe"],["Delta"],["L0407"]],"L0428":["Elvora İkili Takım",["Siyah Füzyon Cam"],["Elvora"],["L0428"]],"L0451":["Ganos İkili Takım",["Bej","Grej"],["Ganos"],["L0451"]],"L0019":["Kuvars Üçlü Takım",["Siyah Meşe","Grej Meşe","Bej Meşe"],["Kuvars"],["L0019"]],"G0597":["Lirya İkili Takım",["Kahverengi Meşe"],["Lirya"],["G0597"]]})){
  for(const code of codes)suitesByCode.set(code,{id,title,colors,family,codes})
 }
 function groupSingles(pool){
  const byProduct=new Map();
  for(const x of pool.values()){
   if(x.kind!=='photo')continue;
   const suite=suitesByCode.get(x.code),item=stylingByCode.get(x.code);
   if(suite){
    x.setKey=suite.id;x.isTeam=true;x.colors=suite.colors;x.family=suite.family;x.originalTitle=x.title;
    if(!x.room&&suite.codes.length>1)x.room=suite.title+' · '+suite.id;
    if(!/takım|[+]/i.test(x.title)||/^L18(47|60|63|72)$/.test(x.code))x.title=suite.title;
    if(/^L18(60|63|72)$/.test(x.code))x.originalTitle=x.title;
    continue
   }
   if(item){
    const [id,color,spec]=item;
    x.isTeam=false;x.originalTitle=x.title;x.title=lagomaProducts.title(id,x.title);
    x.family=[x.title.split(' ')[0]];x.colors=[color];x.color=color;
    if(x.room){x.scene=x.scene||x.room;delete x.room}
    const label=[color,spec].filter(Boolean).join(' · ');
    x.soloGroup='tekil/'+id+'/'+label;x.soloLabel=label;
    const scene=(x.desc||'').replace(/^(?:koyu meşe|siyah meşe|kahverengi meşe|ceviz|meşe|bordo(?: mat lake)?|bej|grej|inci beyazı|hardal|tarçın|zeytin yeşili|bronz füzyon cam|siyah füzyon cam|mekân fotoğrafı|[0-9]+ (?:üründe|seçenekte))(?: · |$)/i,'');
    x.desc=scene&&scene!==color&&scene!==x.title?label+' · '+scene:label;
    continue
   }
   const [product,title]=lagomaProducts.resolve(x);
   x.isTeam=product==='T'||Object.hasOwn(liveTeams,x.code);
   if(x.isTeam)continue;
   if(!product)continue;
   x.originalTitle=x.title;
   if(x.room){x.scene=x.scene||x.room;delete x.room}
   if(title&&title!==x.title){
    const color=x.title.split(' · ').at(-1);
    if(/^(koyu meşe|ceviz|meşe|siyah meşe|bordo|bej|grej|inci beyazı|hardal)$/i.test(color)&&!x.desc.includes(color))x.desc=color+' · '+x.desc;
    x.title=title
   }
   if(!byProduct.has(product))byProduct.set(product,[]);
   byProduct.get(product).push(x)
  }
  for(const [key,items] of byProduct)if(items.length>1){
   for(const x of items){x.soloGroup='tekil/'+key;x.soloLabel=x.title.split(' · ')[0]}
  }
 }
 const blank={state:'',requested:false,version:0};
 const place=x=>places.get(keyOf(x))||blank;
 const node=(tag,cls,text)=>{
  const el=document.createElement(tag);el.className=cls;
  if(text)el.textContent=text;
  return el
 };
 function combine(styling,images,groups){
  const pool=new Map();
  for(const x of styling)pool.set(x.code,{...x,fromStyle:true,kind:'photo'});
  for(const x of images){
   if(x.kind==='cutout')continue;
   if(!revisionPage&&x.kind!==(inspiration?'ref':'photo'))continue;
   const first=pool.get(x.code),info=groups.details[x.code];
   pool.set(x.code,{...x,...first,fromPrompt:true,info,
    family:[...new Set([...x.family,...(first?.family||[])])]})
  }
  for(const [room,codes] of Object.entries(groups.rooms)){
   for(const code of codes)if(pool.has(code)&&!(codes.length===1&&pool.get(code).cover&&pool.get(code).family?.length===1&&!/takım|\+| ve /i.test(pool.get(code).title)))pool.get(code).room=room
  }
  for(const codes of groups.copies){
   for(const code of codes)if(pool.has(code))pool.get(code).copy=codes[0]
  }
  if(!inspiration)groupSingles(pool);
  if(!inspiration&&typeof infVotes!=='undefined')prepareTeams(pool,groups.rooms);
  return [...pool.values()]
 }
 const accepted=x=>choices(x.code).some(r=>r.choice==='k');
 function visible(x){
  if(stats(x).blocked)return false;
  if(revisionPage)return revisions.get(x).requested;
  return inspiration||x.fromStyle||!x.fromPrompt||accepted(x)
 }
 function group(items){
  const map=new Map();
  for(const x of items){
   const id=groupId(x);
   if(!map.has(id))map.set(id,[]);
   map.get(id).push(x)
  }
  return [...map.values()]
 }
 const count=items=>new Set(items.map(keyOf)).size;
 let lastCode;
 function searchRoom(items,q){
  const target=/^[lg][0-9]{4}$/.test(q)?items.find(x=>x.code===q.toUpperCase()):null;
  if(target&&(target.room||target.soloGroup)&&lastCode!==target.code)selected.set(groupId(target),target.code);
  lastCode=target?.code;
  return target?.room||target?.soloGroup
 }
 function bySite(items){
  const rule=$('siteFilter').value;
  if(!rule)return items;
  return items.filter(x=>{
   const p=place(x);
   if(rule==='teamQueue')return !!x.teamScene&&!x.teamPath&&infVotes.matches(teamKey(x),'k');
   if(rule==='teamOpen')return !!x.teamPath;
   return rule==='add'?p.requested&&p.state==='yok':rule==='none'?!p.state:p.state===rule
  })
 }
 function filter(items,kind){
  if(kind==='teams'||kind==='solo')return items.filter(x=>kind==='teams'?x.isTeam:!x.isTeam);
  if(!kind)return items;
  if(kind==='room')return group(items).filter(a=>a.length>1&&(a[0].room||a[0].soloGroup)).flat();
  const property=kind==='room'?'room':'copy';
  const multiple=new Set(group(items).filter(a=>a.length>1).map(a=>a[0][property]));
  return items.filter(x=>x[property]&&multiple.has(x[property]))
 }
 function summary(items,kind){
  const n=count(items),rooms=group(items).filter(a=>a.length>1&&a[0].room).length;
  const parts=[n+(inspiration?' ilham görseli':' fotoğraf')];
  if(kind==='teams')parts.unshift(group(items).length+' takım kartı');
  else if(rooms)parts.push(rooms+' mekân grubu');
  const singles=group(items).filter(a=>a.length>1&&a[0].soloGroup).length;
  if(kind==='solo')parts.unshift(group(items).length+' ürün kartı');
  else if(singles)parts.push(singles+' tekil ürün grubu');
  if(items.length>n)parts.push((items.length-n)+' kopya birleştirildi');
  $('summary').textContent=parts.join(' · ');
 }
 function face(list){
  return list.find(x=>x.code===selected.get(groupId(x)))||list.find(coverPicker.selected)||list[0]
 }
 function strip(x,list,modal){
  const div=node('div','room');
  if(list.length<2)return div;
  const title=x.room?x.room+' · '+list.length+' kare':x.soloGroup?(x.soloLabel||'Tekil ürün')+' · '+list.length+' kare':'Aynı fotoğraf · '+list.length+' kayıt';
  const bar=node('div','thumbs');
  bar.setAttribute('role','group');bar.setAttribute('aria-label',title);
  for(const y of list){
   const btn=node('button','thumb'),img=node('img','');
   img.src=y.src;img.alt='';img.loading='lazy';
   btn.title=[y.code,y.title,y.desc].filter(Boolean).join(' · ');
   btn.setAttribute('aria-label',btn.title);
   btn.setAttribute('aria-pressed',String(y===x));
   btn.append(img);
   btn.onclick=()=>{
    if(y===x)return;
    if(modal){
     if($('note').value.trim()!==mine(x.code).note&&!window.confirm('Kaydetmediğin notu bırakıp diğer kareye geçmek istiyor musun?'))return;
     zoom(y)
    }else{
     selected.set(groupId(y),y.code);draw();
     const active=$('grid').querySelector('[data-code="'+y.code+'"] .thumb[aria-pressed=true]');
     if(active){active.focus({preventScroll:true});active.parentNode.scrollLeft=active.offsetLeft-active.parentNode.clientWidth/2+active.offsetWidth/2}
    }
   };
   bar.append(btn)
  }
  div.append(node('span','roomTitle',title),bar);
  return div
 }
 function siteActions(x){
  const p=place(x),code=keyOf(x),el=node('div','placement');
  el.setAttribute('role','group');el.setAttribute('aria-label',x.code+' · Site durumu');
  for(const [key,label] of [['var','Sitede var'],['yok','Yok'],['add','Eklensin']]){
   if(key==='add'&&p.state!=='yok')continue;
   const b=node('button',key,label);
   const active=key==='add'?p.requested:p.state===key;
   b.setAttribute('aria-pressed',String(active));
   b.title=key==='add'?(active?'Ekleme listesinden çıkar':'Ekleme listesine al'):active?'İşareti kaldır':key==='var'?label:'Sitede yok';
   b.disabled=!ready||busy.has(code);
   b.onclick=()=>savePlace(x,key);
   el.append(b)
  }
  if(coverPicker.eligible(x))el.append(coverPicker.button(x),bannerPicker.button(x));
  if(x.teamPath){
   const a=node('a','teamOpen','Takım açık ↗');
   a.href='https://lagoma.com'+(x.teamPath.startsWith('/')?'':'/products/')+x.teamPath;a.target='_blank';a.rel='noopener noreferrer';a.title=x.teamScene+' · Mağazadaki takımı aç';
   el.append(a)
  }else if(x.teamScene)el.append(infVotes.siteControl(teamKey(x)));
  return el
 }
 function decorate(el,x,list){
  el.dataset.code=x.code;
  const row=strip(x,list,false);
  if(row.childElementCount)el.querySelector('.frame').after(row);
  if(x.kind!=='ref')el.querySelector('.pick').after(siteActions(x))
 }
 const icons={
  classification:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  revFlag:'M5 22V4m0 10c5-4 9 4 15 0V4C14 8 10 0 5 4',
  markArea:'M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M9 12h6m-3-3v6',
  write:'M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-5 3v-4a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3ZM8 9h8m-8 4h5'
 };
 function tool(button,kind,label,count){
  const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
  icon.setAttribute('viewBox','0 0 24 24');
  icon.setAttribute('aria-hidden','true');
  const path=document.createElementNS(icon.namespaceURI,'path');
  path.setAttribute('d',icons[kind]);
  icon.append(path);
  if(!button.title)button.title=button.textContent;
  if(!button.hasAttribute('aria-label'))button.setAttribute('aria-label',label+' · '+button.title);
  button.replaceChildren(icon,document.createTextNode(label));
  if(count)button.append(node('span','toolCount',String(count)))
 }
 function footer(card,x,{k,g,notes,action}){
  const part=selector=>card.querySelector(selector);
  card.classList.add('compactCard');
  const info=node('div','cardInfo');
  part('.name').before(info);
  info.append(part('.name'),part('.caption'),part('.download'));
  if(x.desc?.length>18)info.classList.add('longCaption');
  for(const [cls,count] of [['k',k],['g',g]]){
   if(count)part('.'+cls).append(node('span','voteCount',String(count)))
  }
  if(k&&g)part('.pick').before(node('span','voteConflict','Oylar farklı'));
  const rev=revisions.get(x),write=part('.write');
  part('.revTools').append(write);
  write.title=action;
  tool(part('.classification'),'classification','Gerçek ev');
  tool(part('.revFlag'),'revFlag',rev.requested?(revisionPage?'Bitir':'Revizede'):'Revize');
  tool(part('.markArea'),'markArea',rev.marks.length?'Bölgeler':'İşaretle',rev.marks.length);
  tool(write,'write',mine(x.code).note?'Notum':notes?'Notlar':'Not ekle',notes)
 }
 function modal(x){
  const list=view.filter(y=>groupId(y)===groupId(x));
  $('angles').replaceChildren();
  if(list.includes(x)){
   selected.set(groupId(x),x.code);
   if(list.length>1){
    $('angles').append(strip(x,list,true));
    const bar=$('angles').querySelector('.thumbs');
    bar.scrollLeft=bar.querySelector('[aria-pressed=true]').offsetLeft-bar.clientWidth/2
   }
  }
  $('modalStatus').replaceChildren();
  if(x.kind!=='ref'){
   const msg=node('p','warning',saveError||syncError);
   msg.setAttribute('role','status');
   $('modalStatus').append(siteActions(x),msg)
  }
 }
 function repaint(){
  const el=$('syncPlace'),message=saveError||syncError;
  el.hidden=!message;el.replaceChildren();
  if(message){
   const b=node('button','','Durumu yenile');
   b.onclick=()=>{saveError='';repaint();sync()};
   el.append(document.createTextNode(message+' '),b)
  }
  if(!synced)return;
  draw();
  if(dlg.open&&current){
   modal(current);
   $('pos').textContent=view.includes(current)?(view.indexOf(current)+1)+' / '+view.length:'—'
  }
 }
 function apply(row){
  if(!row.code||!Number.isSafeInteger(row.version))throw Error();
  if((places.get(row.code)?.version||0)>=row.version)return false;
  places.set(row.code,row);return true
 }


// Begin sync55
 let attempted55=false;
 function reconciliation55(){
 if(attempted55||new URLSearchParams(location.search).get('yayinKontrol')!=='ek55')return;
 attempted55=true;const list=[["L2221",0],["L2220",0],["L2210",0],["L2211",0],["L2212",0],["L2213",0],["L2214",0],["L2215",0],["L2216",0],["L2217",0],["L2218",0],["L2219",0],["L2193",0],["L2194",0],["L2195",0],["L2196",0],["L2197",0],["L2198",0],["L2199",0],["L2200",0],["L2201",0],["L2202",0],["L2191",0],["L2174",1],["L2175",1],["L2177",1],["L2179",1],["L2180",0],["L2181",1],["L2183",1],["L2186",0],["L2187",0],["L2188",0],["L2189",0],["L2190",0],["L2168",0],["L2171",0],["L2156",1],["L2157",1],["L2160",0],["L2161",0],["L2102",3],["L2075",1],["L2076",1],["L2052",1],["L2017",3],["L2019",3],["L1847",2],["L1860",2],["L1863",2],["L1872",2],["L1874",2],["L1875",4],["L1890",1],["L1892",1],["L1893",1],["L1894",1],["L1895",1],["L1896",1],["L1897",1],["L1898",1],["L1899",1],["L1902",1],["L1903",1],["L1904",1],["L1905",1],["L1906",1],["L1909",1],["L1910",1],["L1911",1],["L1912",1],["L1913",1],["L1914",1],["L1916",1],["L1917",1],["L1918",1],["L1919",1],["L1920",1],["L1921",1],["L1922",1],["L1923",1],["L1924",1],["L1925",1],["L1926",1],["L1927",2],["L1928",2],["L1931",1],["L1932",1],["L1933",1],["L1935",1],["L1936",1],["L1937",1],["L1938",1],["L1939",1],["L1940",1],["L1941",1],["L1942",1],["L1943",1],["L1944",1],["L1945",1],["L1946",1],["L1947",1],["L1948",1],["L1950",2],["L1951",1],["L1952",1],["L1953",1],["L1954",1],["L1955",1],["L1956",1],["L1957",1],["L1958",1],["L1959",1],["L1960",1],["L1961",1],["L1962",1],["L1964",1],["L1965",1],["L1966",1],["L1967",1],["L1968",1],["L1969",1],["L1970",1],["L1971",1],["L1972",1],["L1973",1],["L1974",1],["L1975",1],["L1976",1],["L1977",1],["L1978",1],["L1979",1],["L1980",1],["L1981",1],["L1982",1],["L1983",1],["L1984",1],["L1985",1],["L1987",1],["L1988",1],["L1989",1],["L1991",1],["L1992",1],["L1993",1],["L1994",1],["L1995",1],["L1996",1],["L1997",1],["L1998",2],["L1999",2],["L2001",1],["L2003",1],["L2004",1],["L2005",1],["L2006",1],["L1837",1],["L1838",1],["L1842",1],["L0221",2],["L0222",2],["G0014",1],["G0018",1],["G0020",1],["G0044",1],["G0045",1],["G0047",1],["G0048",1],["G0050",1],["G0054",1],["G0057",1],["G0058",1],["G0061",1],["G0063",1],["G0064",1],["G0065",1],["G0068",1],["G0069",1],["G0071",1],["G0072",1],["G0074",1],["G0083",1],["G0084",1],["G0085",1],["G0086",1],["G0087",1],["G0088",1],["G0089",1],["G0090",1],["G0091",1],["G0092",1],["G0094",1],["G0312",1],["G0314",1],["G0339",1],["G0347",1],["G0353",1],["G0356",1],["G0359",1],["G0360",1],["G0363",1],["G0367",1],["G0368",1],["G0372",1],["G0374",1],["G0376",1],["G0384",1],["G0398",1],["G0399",1],["G0422",1],["G0431",1],["G0432",1],["G0445",1],["G0446",1],["G0452",1],["G0461",1],["G0462",1],["G0467",1],["G0469",1],["G0471",1],["G0472",1],["G0473",1],["G0474",1],["G0479",1],["G0481",1],["G0486",1],["G0491",1],["G0492",1],["G0493",1],["G0495",1],["G0496",1],["G0500",1],["G0502",1],["G0508",1],["G0511",1],["G0515",1],["G0526",1],["G0528",1],["G0529",1],["G0532",1],["G0533",1],["G0534",1],["G0538",1],["G0547",1],["G0550",1],["G0551",1],["G0559",1],["G0560",1],["G0563",1],["G0565",1],["G0572",1],["G0573",1],["G0578",1],["G0597",1],["G0618",1],["G0621",1],["G0630",1],["G0631",2],["G0637",2],["G0638",1],["G0649",1],["G0657",1],["G0716",1],["G0765",1],["G0772",1],["G0841",2],["G0927",1],["G0945",1],["G0994",1],["G1006",1],["G1008",1],["G1010",1],["G1023",1],["G1029",1],["G1034",1],["G1036",1],["G1037",1],["G1038",1],["G1039",1],["G1044",1],["G1046",1],["G1049",1],["G1052",1],["G1054",1],["G1055",1],["G1056",1],["G1057",1]],b=node('button','','Yayın durumlarını eşitle');b.type='button';$('summary').after(b);
 b.onclick=async()=>{b.disabled=true;let n=0,j=0;
 async function work(){while(list.length){let [code,version]=list.shift(),record=places.get(code)||blank;
 if(record.state==='var'&&!record.requested)n++;else if(record.version===version&&!busy.has(code)){
 try{const r=await fetch(api+'yayin',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',body:JSON.stringify({code,state:'var',requested:false,version}),signal:AbortSignal.timeout(18000)});
 if(r.ok){let saved=await r.json();if(saved.code===code&&saved.version===version+1&&saved.state==='var'&&!saved.requested){apply(saved);n++}}}catch{}}
 b.textContent='Yayın kontrolü · '+n+' doğrulandı · '+(++j)+' incelendi'}}
 await Promise.all([work(),work(),work(),work()]);repaint()}}
 // End sync55
 async function sync(){
  if(inspiration||fetching||document.hidden||!data.length)return;
  fetching=true;
  let changed=!ready||!!syncError;
  try{
   const res=await fetch(api+'yayin',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(12000)});
   if(!res.ok)throw Error();
   const out=await res.json();
   for(const p of out.rows)if(apply(p))changed=true;
   ready=true;syncError='';reconciliation55()
  }catch{syncError='Site durumları güncellenemedi.';changed=true}
  finally{fetching=false;if(changed)repaint()}
 }
 async function savePlace(x,key){
  const code=keyOf(x),old=place(x);
  if(!ready||busy.has(code)||(key==='add'&&old.state!=='yok'))return;
  const state=key==='add'?'yok':old.state===key?'':key;
  const requested=key==='add'&&!old.requested;
  busy.add(code);saveError='';repaint();
  try{
   const res=await fetch(api+'yayin',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',
    body:JSON.stringify({code,state,requested,version:old.version}),keepalive:true,signal:AbortSignal.timeout(12000)});
   if(res.status===409){
    saveError=x.code+' başka bir ekranda değişti. Güncel durumu kontrol et.';
    await sync();return
   }
   if(!res.ok)throw Error();
   const saved=await res.json();
   if(saved.code!==code||saved.version!==old.version+1||saved.state!==state||saved.requested!==requested)throw Error();
   apply(saved)
  }catch{saveError=x.code+' için kayıt doğrulanamadı. Durumu yenileyip tekrar dene.'}
  finally{busy.delete(code);repaint()}
 }
 return {combine,visible,accepted,group,bySite,filter,searchRoom,face,count,summary,decorate,footer,modal,sync}
})();
