const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const S=(soru,d,y1,y2,ac)=>({soru,d:String(d),y:[String(y1),String(y2)],ac});
const OYUN={
5:[
["Geometrik Şekiller",()=>{const [ad,n]=[["Üçgen",3],["Dörtgen",4],["Beşgen",5],["Altıgen",6]][R(0,3)];return S(`${ad} kaç köşelidir?`,n,n+1,n+2,`${ad}: ${n} kenar, ${n} köşe.`)}],
["Sayılar ve Nicelikler",()=>{const a=R(12,89),b=R(11,99),c=R(2,9),x=a*1000+b*10+c;return S(`${x.toLocaleString("tr")} sayısında binler bölüğü kaçtır?`,a,b*10+c,a*10,"Sağdan ilk üç basamak birler, sonraki bölük binlerdir.")}],
["İşlemlerle Cebirsel Düşünme",()=>{const a=R(2,9),b=R(2,9),c=R(2,9);return S(`${a} + ${b} × ${c} = ?`,a+b*c,(a+b)*c,a*b+c,"Önce çarpma yapılır.")}],
["Geometrik Nicelikler",()=>{const a=R(3,12),b=a+R(1,6);return S(`Kenarları ${a} cm ve ${b} cm olan dikdörtgenin alanı kaç cm²’dir?`,a*b,2*(a+b),a+b,"Alan = kısa kenar × uzun kenar.")}],
["İstatistiksel Araştırma Süreci",()=>{const a=R(8,15),b=R(16,25),c=R(2,7);return S(`Sıklıklar: Elma ${a}, Muz ${b}, Çilek ${c}. En çok tercih edilen?`,"Muz","Elma","Çilek","Sıklığı en büyük olan en çok tercih edilendir.")}],
["Veriden Olasılığa",()=>{const k=R(6,9),m=R(1,4);return S(`Torbada ${k} kırmızı, ${m} mavi top var. Hangi rengi çekmek daha olası?`,"Kırmızı","Mavi","Eşit","Sayısı çok olanı çekmek daha olasıdır.")}]],
6:[
["Sayılar ve Nicelikler (1): Çarpanlar",()=>{const k=R(3,30)*3;return S(`Hangisi ${k} sayısını kalansız böler?`,3,k+1,k-1,"Rakamları toplamı 3’ün katı olan sayı 3’e bölünür.")}],
["Sayılar ve Nicelikler (2): Yüzde",()=>{const p=[10,20,25,50][R(0,3)],n=R(2,9)*20;return S(`${n} sayısının %${p}’i kaçtır?`,n*p/100,n*p/100+5,n-p,`${n} × ${p} ÷ 100`)}],
["İşlemlerle Cebirsel Düşünme ve Değişimler",()=>{const a=R(2,6),b=R(1,9),x=R(2,9);return S(`x = ${x} ise ${a}x + ${b} = ?`,a*x+b,a+x+b,a*(x+b),"x yerine değerini yaz; önce çarp.")}],
["Geometrik Şekiller",()=>{const a=R(20,160);return S(`Bütünler iki açıdan biri ${a}°. Diğeri?`,180-a+"°",360-a+"°",a+"°","Bütünler açıların toplamı 180°’dir.")}],
["Geometrik Nicelikler",()=>{const a=R(3,12)*2,h=R(3,10);return S(`Tabanı ${a} cm, yüksekliği ${h} cm üçgenin alanı (cm²)?`,a*h/2,a*h,a+h,"Alan = taban × yükseklik ÷ 2")}],
["İstatistiksel Araştırma Süreci",()=>{const a=R(3,9),v=[a-2,a,a+2];return S(`${v.join(", ")} verilerinin aritmetik ortalaması?`,a,a+1,3*a,"Toplamı veri sayısına böl.")}],
["Veriden Olasılığa",()=>{const n=R(2,8)*5;return S(`Para 50 kez atıldı, ${n} kez yazı geldi. Yazının göreli sıklığı?`,n+"/50","1/2 kesin",(50-n)+"/50","Göreli sıklık = gerçekleşme ÷ deneme.")}]],
7:[
["Sayılar ve Nicelikler (1): Tam Sayılar",()=>{const a=R(2,9),b=R(10,19);return S(`(−${b}) + (+${a}) = ?`,a-b,b-a,-(a+b),"Zıt işaretlilerde fark alınır, büyüğün işareti yazılır.")}],
["Sayılar ve Nicelikler (2): Oran Orantı",()=>{const n=R(2,6),f=R(3,9),m=n+R(1,5);return S(`${n} kalem ${n*f} TL ise ${m} kalem kaç TL?`,m*f,n*f+m-n,m*n,"Birim fiyatı bul, adetle çarp.")}],
["Cebirsel Düşünme: Denklem",()=>{const a=R(2,6),x=R(2,9),b=R(1,9);return S(`${a}x + ${b} = ${a*x+b} ise x = ?`,x,x+1,a*x,"Sabiti çıkar, katsayıya böl.")}],
["Dönüşüm: Yansıma",()=>{const x=R(1,9),y=R(1,9);return S(`A(${x}, ${y}) noktasının y eksenine göre yansıması?`,`(−${x}, ${y})`,`(${x}, −${y})`,`(−${x}, −${y})`,"y eksenine göre yansımada x’in işareti değişir.")}],
["Geometrik Nicelikler",()=>{const r=R(2,12);return S(`Yarıçapı ${r} cm çemberin uzunluğu? (π = 3)`,6*r,3*r*r,3*r,"Çevre = 2πr")}],
["Geometrik Şekiller",()=>{const n=R(5,10);return S(`${n} kenarlı çokgenin iç açıları toplamı?`,(n-2)*180+"°",n*180+"°","360°","(n − 2) × 180°")}],
["İstatistiksel Araştırma Süreci",()=>{const a=R(2,9);return S(`${a}, ${a+1}, ${a+1}, ${a+4}, ${a+9} verilerinin tepe değeri?`,a+1,a+3,a+9,"Tepe değer en sık yinelenendir.")}],
["Veriden Olasılığa",()=>{const p=R(1,8);return S(`Bir olayın olasılığı ${p}/10. Olmama olasılığı?`,10-p+"/10",p+"/10","10/10","Olay ve tümleyeninin olasılıkları toplamı 1’dir.")}]],
8:[
["Çarpanlar, Katlar ve Üslü İfadeler",()=>{const a=R(2,5),b=R(2,4),c=R(2,4);return S(`${a}<sup>${b}</sup> · ${a}<sup>${c}</sup> = ?`,`${a}<sup>${b+c}</sup>`,`${a}<sup>${b*c}</sup>`,`${a*a}<sup>${b+c}</sup>`,"Tabanlar aynıysa üsler toplanır.")}],
["Kareköklü İfadeler",()=>{const n=R(2,6),m=[2,3,5,7][R(0,3)];return S(`√${n*n*m} = ?`,`${n}√${m}`,`${m}√${n}`,`${n*n}√${m}`,"Tam kare çarpan kök dışına çıkar.")}],
["Veri Analizi ve Olasılık",()=>{const k=R(1,5),m=k+R(1,5);return S(`${k} kırmızı, ${m} mavi top: kırmızı çekme olasılığı?`,`${k}/${k+m}`,`${k}/${m}`,`${m}/${k+m}`,"İstenen ÷ tüm durumlar.")}],
["Cebirsel İfadeler ve Özdeşlikler",()=>{const a=R(2,9);return S(`(x − ${a})(x + ${a}) = ?`,`x² − ${a*a}`,`x² + ${a*a}`,`x² − ${2*a}x`,"İki kare farkı.")}],
["Doğrusal Denklemler ve Eşitsizlikler",()=>{const a=R(2,6),x=R(2,9);return S(`${a}x > ${a*x} eşitsizliğinin çözümü?`,`x > ${x}`,`x < ${x}`,`x > ${a*x}`,"Pozitif sayıya bölünce yön değişmez.")}],
["Üçgenler, Dönüşüm ve Geometrik Cisimler",()=>{const k=R(1,5);return S(`Dik kenarları ${3*k} ve ${4*k} olan üçgenin hipotenüsü?`,5*k,7*k,6*k,"Pisagor: a² + b² = c²")}]]
};
if(typeof module!=="undefined")module.exports=OYUN;
