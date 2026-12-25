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
 const groupId=x=>x.soloGroup||x.room||keyOf(x);
 const liveTeams={"L2111":"focus-rattan-ve-cosmos-uclu-yemek-odasi-takimi-l2111","L2114":"ganos-ve-cosmos-uclu-takim-bej-grej-ve-mese-l2114","L2108":"nebula-ve-cosmos-uclu-takim-grej-ve-mese-l2108","L2105":"cosmos-uclu-takim-orta-sehpa-yan-sehpa-ve-kitaplik-l2105","L2102":"alaca-ve-cosmos-uclu-takim-traverten-ve-ceviz-l2102","L2099":"madra-ve-cosmos-uclu-takim-kare-yan-ve-kitaplik-l2099","L2096":"elvora-rattan-ve-cosmos-uclu-takim-siyah-cam-ve-ceviz-l2096","L2093":"atlas-ganos-ve-harmonia-uclu-takim-siyah-mese-ve-grej-l2093","L2070":"vista-ve-menora-uclu-takim-orta-sehpa-yan-sehpa-ve-puf","L2018":"amora-sehpa-takimi","L1861":"alaca-sehpa-takimi","L1862":"mercan-i%CC%87kili-sehpa-takimi-ceviz","L2063":"kuvars-sehpa-takimi?mekan=L2063","L2060":"delta-uclu-sehpa-takimi-orta-70-ve-50-cm-ahsap-yan?mekan=L2060","L2040":"lucea-sehpa-takimi?mekan=L2040","L2007":"lucea-sehpa-takimi?mekan=L2007","L1875":"alaca-i%CC%87kili-sehpa-takimi-dikdortgen-ve-yan?mekan=L1875","L1864":"addis-sehpa-takimi?mekan=L1864","L1851":"addis-sehpa-takimi?mekan=L1851","L1853":"amora-sehpa-takimi?mekan=L1853"};
 const teamKey=x=>({code:'T-'+x.teamScene});
 function prepareTeams(pool,rooms){
  const candidates=new Map();
  for(const x of pool.values()){
   if(x.kind!=='photo')continue;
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
 function groupSingles(pool){
  const byProduct=new Map();
  for(const x of pool.values()){
   if(x.kind!=='photo')continue;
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
 function summary(items){
  const n=count(items),rooms=group(items).filter(a=>a.length>1&&a[0].room).length;
  const parts=[n+(inspiration?' ilham görseli':' fotoğraf')];
  if(rooms)parts.push(rooms+' mekân grubu');
  const singles=group(items).filter(a=>a.length>1&&a[0].soloGroup).length;
  if(singles)parts.push(singles+' tekil ürün grubu');
  if(items.length>n)parts.push((items.length-n)+' kopya birleştirildi');
  $('summary').textContent=parts.join(' · ');
 }
 function face(list){
  return list.find(x=>x.code===selected.get(groupId(x)))||list.find(coverPicker.selected)||list[0]
 }
 function strip(x,list,modal){
  const div=node('div','room');
  if(list.length<2)return div;
  const title=x.room?x.room+' · '+list.length+' kare':x.soloGroup?'Tekil ürün · '+list.length+' kare':'Aynı fotoğraf · '+list.length+' kayıt';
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
   a.href='https://lagoma.com/products/'+x.teamPath;a.target='_blank';a.rel='noopener noreferrer';a.title=x.teamScene+' · Mağazadaki takımı aç';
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
 let audit26=false;
 async function reconcile26(){
  if(audit26||new URLSearchParams(location.search).get('yayinKontrol')!=='26aralik')return;
  audit26=true;
  const list=[["L2018","var",4],["L1907","var",1],["L1861","var",5],["L1883","var",4],["L1929","var",1],["L1934","var",1],["L2192","var",0],["L2172","var",1],["L1843","var",2],["L1949","var",2],["L1915","var",1],["L2002","var",2],["L1986","var",1],["G0650","var",1],["G0477","yok",1],["L0046","yok",1],["L0043","yok",1],["L0052","yok",1],["L0059","yok",1],["L0056","yok",1],["L0060","yok",1],["L0055","yok",1],["L0075","yok",1],["L0089","yok",1],["L0094","yok",1],["L0096","yok",1],["L0102","yok",1],["L0108","yok",1],["L0125","yok",1],["L0129","yok",1],["L0131","yok",1],["L0140","yok",1],["L0147","yok",1],["L0137","yok",1],["L0152","yok",1],["L0174","yok",1],["L0195","yok",1],["L0191","yok",1],["L0197","yok",1],["L0206","yok",1],["L0443","yok",1],["L0444","yok",1],["L0454","yok",1],["L0452","yok",1],["L0566","yok",1],["L0603","yok",1],["L1449","yok",1],["L1461","yok",1],["L1477","yok",1],["L1486","yok",1],["L1478","yok",1],["L1493","yok",1],["L1489","yok",1],["L1529","yok",1],["L1705","yok",1]];
  const control=node('button','', 'Yayın durumlarını eşitle · 26 Aralık');
  control.type='button';$('summary').after(control);
  control.onclick=async()=>{
   control.disabled=true;let count=0,done=0;
   async function work(){
    while(list.length){
     const [code,state,version]=list.shift(),record=places.get(code)||blank;
     if(record.state===state&&!record.requested){count++}
     else if(record.version===version&&!busy.has(code)){
      try{
       const response=await fetch(api+'yayin',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',body:JSON.stringify({code,state,requested:false,version}),signal:AbortSignal.timeout(18000)});
       if(response.ok){const row=await response.json();if(row.code===code&&row.version===version+1&&row.state===state){apply(row);count++}}
      }catch{}
     }
     control.textContent='Yayın kontrolü · '+count+' doğrulandı · '+(++done)+' incelendi'
    }
   }
   await Promise.all([work(),work(),work()]);repaint()
  }
 }
 async function sync(){
  if(inspiration||fetching||document.hidden||!data.length)return;
  fetching=true;
  let changed=!ready||!!syncError;
  try{
   const res=await fetch(api+'yayin',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(12000)});
   if(!res.ok)throw Error();
   const out=await res.json();
   for(const p of out.rows)if(apply(p))changed=true;
   ready=true;syncError='';reconcile26()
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
