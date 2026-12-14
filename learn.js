/* 闖關學習：題目取自這本手冊的牌義；標「學思酷」的來自塔羅課程筆記 */
document.getElementById("learn").innerHTML="<div id=\"tl\">\n<div class=\"top\"><div class=\"logo\">✦</div><h2>塔羅闖關</h2>\n<span class=\"stat\" title=\"連續學習天數\">🔥 <span id=\"tlStreak\">0</span></span><span class=\"stat\" title=\"經驗值\">💎 <span id=\"tlXp\">0</span></span><span class=\"stat\" title=\"愛心\">❤️ <span id=\"tlHeart\">5</span></span></div>\n<p class=\"sync\" id=\"tlSync\"></p>\n<div class=\"tl-view on\" id=\"tl-v-learn\"></div><div class=\"tl-view\" id=\"tl-v-practice\"></div><div class=\"tl-view\" id=\"tl-v-dex\"></div><div class=\"tl-view\" id=\"tl-v-me\"></div>\n<div class=\"tl-nav\"><div class=\"in\"><button type=\"button\" class=\"on\" data-tab=\"learn\"><span>📖</span>學習</button><button type=\"button\" data-tab=\"practice\"><span>✨</span>練習</button><button type=\"button\" data-tab=\"dex\"><span>🃏</span>牌義圖鑑</button><button type=\"button\" data-tab=\"me\"><span>👤</span>我的</button></div></div>\n<div class=\"ls\" id=\"tlLs\"><div class=\"hd\"><button type=\"button\" class=\"x\" id=\"tlX\" aria-label=\"離開\">✕</button><div class=\"pb\"><i id=\"tlPb\"></i></div><span class=\"stat\">❤️ <span id=\"tlLsHeart\">5</span></span></div><div class=\"bd\" id=\"tlBd\"></div><div class=\"ft\" id=\"tlFt\"></div></div>\n<div class=\"sheet\" id=\"tlSheet\"><div class=\"panel\" id=\"tlPanel\"></div></div>\n</div>\n";
(function(){
const XSK={"hero":[["1. 普通世界","世界"],["2. 呼喚冒險","愚人、魔法師"],["3. 拒絕召喚","女祭司、女皇、國王"],["4. 遇見導師（靈性夥伴）","戀人、教皇、隱士"],["5. 跨越門檻","戰車、力量"],["6. 接近深淵（鯨魚之腹）","隱士、吊人"],["7. 試煉、誘惑","正義、惡魔"],["8. 嚴酷考驗","死神、高塔"],["9. 獲得獎賞","節制"],["10. 回歸之路","星星、月亮"],["11. 兩個世界的大師","審判"],["12. 自在的生活","太陽"]],"maj":{"愚人":["呼喚冒險","誕生|蛋|站在交界處|新的靈魂|沒有防備|狂人"],"魔法師":["呼喚冒險","溝通與學習能力強|創造力十足|新的開始|條件充足|好奇心旺盛|抓周|小孩|擁有天賦的人|串聯者"],"女祭司":["拒絕召喚","靈性冷靜|得到啟發與洞察|神祕學|查閱資料|過度空洞與窒息"],"女皇":["拒絕召喚","豐收|生命力|穩定|和諧|美麗|隨性自在|在乎權柄的人"],"國王":["拒絕召喚","父權宰制|自律與威信|會成功但需要時間|社會的穩定性|穩定有序的時期"],"教皇":["遇見導師","年長的貴人|宗教儀式|信仰|懂得表演|會賺到錢也有貴人協助|心靈導師|內在的服從感"],"戀人":["遇見導師（靈性夥伴）","有選擇權|有貴人（媒介）|真誠的夥伴關係"],"戰車":["跨越門檻","胸甲|守護|為理念而戰|懂得駕馭|準備好再出發"],"力量":["跨越門檻","以柔克剛|溫柔體貼|展現權力|有耐心|從事寵物相關行業"],"隱士":["接近深淵（鯨魚之腹）","與世隔絕|追求理想（靈性）|智慧老人|上帝之光|深度學習"],"命運之輪":["旅程中的機緣","拓展|貴人|讀書會|我們與眾生的關係|幸運與意外的機會|有證書|外國事務"],"正義":["啟蒙・試煉","相對應的結果|排除情感|中正公平|努力會獲得回報|交易|法院與紛爭"],"吊人":["接近深淵","停滯|綁約|人生中的不如意|跳脫框架與認清束縛|犧牲與奉獻|下半身難以行動"],"死神":["嚴酷考驗","大破大立|與權威對抗|掌控|靈性枯竭|清除老舊習慣與僵化固著|允許新生命浮現"],"節制":["獲得獎賞","新的情感連結|良善的合作機會|正向的肯定與收穫|人生往新階段前進"],"惡魔":["試煉、誘惑","束縛|因慾望（貪欲）而結合|被物質考量所困|傳統思維（父權）"],"高塔":["嚴酷考驗","毀壞|突如其來的意外|巴比倫之塔|政權被威脅|舒適的生活突然崩壞|努力建構的一切被摧毀"],"星星":["回歸之路","希望與守護|和平|神聖橋梁|真誠對待他人|該是往內看的時候"],"月亮":["回歸之路","思緒複雜|恐懼|模糊不清的未來|防備心重|回家"],"太陽":["自在的生活","幸運|欣喜與成功|天真純淨|沒有防備心|事業上的成就|美好果實"],"審判":["兩個世界的大師","重生|死而復生|傳播|期末考|重見天日|善意的告知|傳染疾病|重新甦醒"],"世界":["宇宙舞者","一切告一段落|內在獲得整合|擁有想要的成就|喜悅與幸福感"]},"suit":{"wand":["火","我創造","閃閃發亮、熱情、行動、燃燒、野火、激勵、自信、啟發、喜愛冒險與追求新的人事物","沒耐性、沒大沒小、難以掌控（森林大火）、具有毀滅性",[["生命之愛的禮物","直覺性的衝動|生命力的展現|原始的能量"],["圈禁的成就","抉擇與取捨|展望過去與眺望未來|三心二意"],["等待開展","欣羨與規劃|決斷力與野心|準備展開新的旅程"],["歡慶的聚會","樂觀的心態|結合|穩定且有發展性|歡樂與短暫的成果"],["競爭與衝突","穩定的現狀被破壞|爭執|誤會|混亂|虛張聲勢|明顯的競爭與較勁"],["榮耀時刻","強勢的能量介入|發揮引導力|上與下的關係|被他人肯定與認同|為自己的成就感到驕傲"],["不屈不撓的毅力","決心與勇氣|具有壓力的狀態|堅定的意志|生死攸關的戰鬥"],["積極的行動","巨大的爆發力|自由且興奮的氛圍|奮力向前|同心協力|衝刺的爆發力"],["防備與思考","受傷的士兵|防備心重|獨樹一格|暫時休戰|療傷|可喘息的空檔"],["繁重的責任與負擔","壓力與束縛|不認輸|被壓得喘不過氣也看不見遠方"]]],"pent":["土","我擁有","支持、滋養、產物、物質、身體與感官的愉快感、務實、有耐性","缺乏彈性、無新意（講義此處部分文字不清）",[["大地的禮物","物質界的種子|目前擁有的本錢|賺錢的新機會"],["平衡與調度","不確定的選項|調整與運用資源的能力|衡量|留意風險管控"],["合作構築夢想","分工合作|歡喜的合作方式|共同打造專業的成果"],["穩定與掌控","封閉|守舊|不願放手與冒險|固執|高度佔有慾"],["艱困的時光","進度遲緩|重重障礙|艱辛的過程|在惡劣的環境下求生存"],["衡量過的慷慨","有意識地付出|物質上的投資與衡量|給予他人所能接受的|上與下的關係"],["評估收成","停下來檢視現有的資產|耐心等候|耕耘沒有想像中順利"],["築夢踏實","專注打造|辛勤經營|穩紮穩打|腳踏實地|付諸心血的勞動結果"],["為了安逸而犧牲自由","累積的財富|豐盛的莊園|困在華麗奢侈的園地|被豢養的人物"],["財富的累積與傳承","兩個家庭|豐盛與拓展財務|傳承|養老金|有形或無形遺產的移轉"]]],"sword":["風","我思考","思考、表達、心智、理性、知識、溝通、協調","冷酷、善變、犀利、害怕無聊、天馬行空、思慮太多反而難有行動",[["理性的思維","新的發想與靈光|理性思考|決斷與不近人情的判斷"],["逃避抉擇","拒絕|否定|暫時休戰|因內在混亂而封閉內心"],["受傷的心","心痛|心碎|失落與絕望|悲傷到了極致"],["自我隔離","暫停|逃避困難的狀況|固執與僵化|麻木"],["意氣之爭","損人不利己|意氣之爭|贏了面子輸了裡子"],["緩慢療癒的旅程","走水路的旅程|從此岸到彼岸|安靜的過渡之旅|擺渡人"],["發動奇襲","自欺欺人|臨場反應佳|投機取巧而贏得勝利|掩耳盜鈴"],["恐懼限制了行動","自我設限|過度恐懼與混亂"],["苦惱","悲傷到極致|負向信念過度嚴重|悔恨|被恐懼淹沒"],["被痛苦填滿","磨難與痛苦|慘痛與絕望|被遺棄的崩潰|哀莫大於心死"]]],"cup":["水","我感受","情感、流動、滋養、感性、溫暖、撫育","敏感、界線模糊、情緒化、沉浸、同情與愛情傻傻分不清、拯救與被拯救的議題",[["美好的開端","新的情感關係或連結|新的學習契機|新的信仰"],["和諧的交流","溝通良好|戀愛的開端|融合與交流|協商|相互配合"],["歡慶豐收","慶祝|享樂|豐盛的成果|享受當下的氛圍|三人行"],["想像出來的煩惱","劃地自限|被動與消極|充滿想像卻不想改變或行動"],["苦澀與失落","悲傷與失落|無能為力|自我壓抑|執著於失去而難以自拔"],["兩小無猜","施與受的關係|給予智慧與安全感|不求回報的付出與照顧|真摯的情感交流"],["虛擬的幻想","不切實際的想像|往外求的情感連結|自我安慰的幻想"],["離開現狀","追求新的可能與學習|出國進修深造|尋求人生意義感"],["專注於享樂","志得意滿|滿足於現狀|過度誇耀與自滿|不願意付出"],["和諧與圓滿","圓滿與充滿希望|最美好的景象|富足與歡樂|迎向璀璨的未來"]]]},"court":{"權杖侍者":["我創造","活潑熱情|勇於嘗試|樂觀開朗|三分鐘熱度"],"聖杯侍者":["我感覺看看","隨遇而安|情感勝於一切|對愛情充滿憧憬|富有創造力與想像"],"寶劍侍者":["說完就忘了","過度好奇|思想跳躍|機靈善變|紙上談兵|逆風而行"],"錢幣侍者":["種子放進去試試","具有熱情與理想的學徒|種下種子的人|築夢踏實|善良與柔美"],"權杖騎士":["我排除一切障礙","體力旺盛|企圖心強烈|行事衝動|熱情洋溢"],"聖杯騎士":["追逐情感的刺激","浪漫情人|主動追求愛情的人|溫柔且會主動關懷他人"],"寶劍騎士":["語言是最強而有力的武器","邏輯分析理性聰穎|快速傳遞消息來不及消化|為戰而戰（口舌是非）"],"錢幣騎士":["我堅守崗位","積極主動且務實|堅毅耐心且願意行動|對承諾具有責任感"],"權杖皇后":["讓別人感受到我的熱情，就能擁有認可與權力","熱情且具有主導性|能力卓越且事業有成|有魅力、成熟堅強|主動助人"],"聖杯皇后":["","將重心放在情感關係|溫暖慈愛的形象|體貼且情感豐富細膩"],"寶劍皇后":["我關心你的理念是否中正","公正無私|絕頂聰明|言辭鋒利|知識是她關照自己和別人的方式"],"錢幣皇后":["讓萬物繁榮是我的本事","賢慧樸實而發家致富|繁榮興旺的氛圍|雍容華貴且慈祥"],"權杖國王":["我有信心與權力身為領導者","魅力十足、擁有權力的領導者|豪爽與慷慨|有熱情的成熟男性"],"聖杯國王":["我用照顧滋養領導王國","圓滑待人|交友廣闊|情感歷練豐富|具有關懷和照顧他人的溫暖特質"],"寶劍國王":["我用理性邏輯來領導","高度專注且懂得順勢而為|有自己的邏輯架構|懂得運用表達和思想發揮影響力"],"錢幣國王":["錢當然是越多越好","擁有不動產與豐富資產|對物質謹慎使用|喜歡用務實的方法領導和決策|較不易動搖"]}};
/* 手冊「看牌技巧」裡的元素筆記 */
const ELN={wand:"表行動 → 行動力強、積極冒險 → 熱情行動。個性外放、熱情、主動、較不受控",pent:"表物質（資源、錢）→ 著重現實 → 物質財富（較貪婪）。個性實際、重現實面、較小氣",sword:"表心智（傷害）→ 溝通思考（腦）。個性直接、口才好、有專業度，但表達較傷人、說話易失控",cup:"表情感 → 情感豐富感性 → 人際關係。情感上的經驗值是所有元素最足的"};
const SN={wand:"權杖",cup:"聖杯",sword:"寶劍",pent:"錢幣"};
const ALL=CARDS.map((c,i)=>i);
const h=s=>String(s==null?"":s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const IDX={};CARDS.forEach((c,i)=>IDX[c.name]=i);
const C=i=>CARDS[i];
const UP=i=>{const c=C(i);return c.court?[...(c.tu||[]),...(c.eu||[])]:(c.up||[])};
const RV=i=>{const c=C(i);return c.court?[...(c.tr||[]),...(c.er||[])]:(c.rev||[])};
const short=a=>{const s=a.filter(x=>x.length<=40);return s.length?s:a};
const img=i=>`cards/${rKey(C(i),i)}.jpg`;
const pipIdx=c=>c.num==="A"?0:(+c.num-1);
const xTitle=i=>{const c=C(i);if(c.suit==="maj"||c.court)return null;const s=XSK.suit[c.suit];return s?s[4][pipIdx(c)]:null};
const xMotto=i=>{const m=XSK.court[C(i).name];return m&&m[0]?m[0]:null};
const xStage=i=>{const n=C(i).name;return XSK.hero.filter(x=>x[1].split("、").map(s=>s==="皇后"?"女皇":s).includes(n)).map(x=>x[0])};
const suitIdx=s=>ALL.filter(i=>C(i).suit===s);
const pipsOf=s=>suitIdx(s).filter(i=>!C(i).court);
const courtsOf=s=>suitIdx(s).filter(i=>C(i).court);
const MAJS=suitIdx("maj");

/* ===== 學習路徑 ===== */
const UNITS=[
 {t:"大阿爾克那（上）",d:"0 愚人～10 命運之輪",ls:[{k:"learn",c:[0,1,2]},{k:"learn",c:[3,4,5]},{k:"learn",c:[6,7,8]},{k:"learn",c:[9,10]},{k:"review",c:MAJS.slice(0,11),n:"單元複習"}]},
 {t:"大阿爾克那（下）",d:"11 正義～21 世界",ls:[{k:"learn",c:[11,12,13]},{k:"learn",c:[14,15,16]},{k:"learn",c:[17,18,19]},{k:"learn",c:[20,21]},{k:"review",c:MAJS.slice(11),n:"單元複習"},{k:"hero",n:"英雄之旅（學思酷）"},{k:"flow",n:"流變之輪"},{k:"review",c:MAJS,n:"22 張大牌總複習"}]}
];
["wand","cup","sword","pent"].forEach(s=>{const p=pipsOf(s),ct=courtsOf(s);
 UNITS.push({t:SN[s]+"（"+XSK.suit[s][0]+"）",d:SN[s]+" ACE～十＋宮廷牌",s,ls:[{k:"suit",s,n:SN[s]+"・"+XSK.suit[s][0]+"元素"},{k:"learn",c:p.slice(0,3)},{k:"learn",c:p.slice(3,6)},{k:"learn",c:p.slice(6,10)},{k:"review",c:p,n:"數字牌複習"},{k:"learn",c:ct,n:SN[s]+"宮廷牌"},{k:"review",c:suitIdx(s),n:"單元複習"}]})});
UNITS.push({t:"正逆位與總複習",d:"78 張混合練習",ls:[{k:"updown",c:ALL,n:"正位還是逆位？"},{k:"rev",c:ALL,n:"看逆位找牌義"},{k:"sym",c:ALL.filter(i=>(C(i).sym||[]).length),n:"牌面象徵"},{k:"xsk",c:ALL,n:"學思酷講義"},{k:"review",c:ALL,n:"78 張總複習"}]});
const CN="一二三四五六七八九十";
const LESSONS=[];UNITS.forEach((u,ui)=>u.ls.forEach((l,li)=>{l.id=`u${ui}l${li}`;l.u=ui;l.name=l.n||("認識 "+l.c.map(i=>C(i).name).join("・"));LESSONS.push(l)}));

/* ===== 狀態與儲存 ===== */
const DAY=()=>{const t=new Date();return Math.floor((t.getTime()-t.getTimezoneOffset()*6e4)/864e5)};
const BLANK=()=>({xp:0,streak:0,lastDay:-1,hearts:5,heartDay:DAY(),done:{},srs:{},right:0,total:0,daily:{}});
let ST=BLANK(),DB=null,saveT=null;
const LKEY="tarot_learn";
function load(){try{const v=JSON.parse(localStorage.getItem(LKEY)||"null");if(v)ST=Object.assign(BLANK(),v)}catch(e){}}
function save(){try{localStorage.setItem(LKEY,JSON.stringify(ST))}catch(e){}
 if(DB){clearTimeout(saveT);saveT=setTimeout(()=>{DB.collection("learnApp").doc("state").set({v:JSON.stringify(ST),ts:Date.now()}).catch(()=>{})},800)}}
function dayCheck(){const d=DAY();if(ST.heartDay!==d){ST.hearts=5;ST.heartDay=d}if(ST.lastDay>=0&&d-ST.lastDay>1)ST.streak=0}
function addXp(n){const d=DAY();ST.xp+=n;ST.daily[d]=(ST.daily[d]||0)+n;if(ST.lastDay!==d){ST.streak=(ST.lastDay===d-1)?ST.streak+1:1;ST.lastDay=d}}
const GAP=[0,1,2,4,7,14];
function srsMark(n,ok){const s=ST.srs[n]||{b:0,d:DAY()};if(ok)s.b=Math.min(5,s.b+1);else s.b=0;s.d=DAY()+GAP[s.b];ST.srs[n]=s}
const learned=()=>Object.keys(ST.srs).map(Number);
const due=()=>learned().filter(n=>ST.srs[n].d<=DAY());
const unlockedIdx=()=>{let i=0;while(i<LESSONS.length&&ST.done[LESSONS[i].id])i++;return i};

/* ===== 小工具 ===== */
const $=s=>document.querySelector(s);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>sh(a).slice(0,n);
const one=a=>a[Math.floor(Math.random()*a.length)];
function others(n,k,pool){let p=[...new Set(pool||ALL)].filter(x=>x!==n);if(p.length<k)p=ALL.filter(x=>x!==n);return pick(p,k)}
function face(i,cls,rev){return `<span class="tf ${cls||""}${rev?" rv":""}"><img src="${img(i)}" alt="${h(C(i).name)}" decoding="async"></span>`}
/* 從其他牌的牌義拿干擾選項（不會跟這張牌自己的正逆位重複） */
function wrongMeanings(n,k,get,pool){const mine=new Set([...UP(n),...RV(n)]);const out=[];
 for(const x of sh(others(n,77,pool)).concat(sh(ALL))){if(x===n)continue;for(const w of short(get(x))){if(!mine.has(w)&&!out.includes(w)){out.push(w);break}}if(out.length>=k)break}return out}

/* ===== 題型 ===== */
const QT={
 img2name(n,pool){return{t:"看圖認牌",q:"這張是哪一張牌？",card:n,opts:sh([n,...others(n,3,pool)]).map(x=>({v:x,l:C(x).name})),a:n,ex:`${C(n).name}（${C(n).en}）：${C(n).key}`}},
 name2key(n,pool){const os=sh([n,...others(n,3,pool)]);return{t:"關鍵",q:`「${C(n).name}」的關鍵是？`,card:n,opts:os.map(x=>({v:x,l:C(x).key})),a:n,ex:`${C(n).name}：${C(n).key}`}},
 key2card(n,pool){return{t:"關鍵",q:`哪張牌的關鍵是「${C(n).key}」？`,g2:true,opts:sh([n,...others(n,3,pool)]).map(x=>({v:x,card:x,l:C(x).name})),a:n,ex:`${C(n).name}：${C(n).key}`}},
 up(n,pool){const a=one(short(UP(n)));if(!a)return null;return{t:"正位牌義",q:`哪一個是「${C(n).name}」的正位牌義？`,card:n,opts:sh([a,...wrongMeanings(n,3,UP,pool)]).map(x=>({v:x,l:x})),a,ex:`${C(n).name}正位：${short(UP(n)).slice(0,5).join("、")}`}},
 rev(n,pool){const a=one(short(RV(n)));if(!a)return null;return{t:"逆位牌義",q:`這是逆位的「${C(n).name}」，哪一個是它的逆位牌義？`,card:n,rv:true,opts:sh([a,...wrongMeanings(n,3,RV,pool)]).map(x=>({v:x,l:x})),a,ex:`${C(n).name}逆位：${short(RV(n)).slice(0,5).join("、")}`}},
 updown(n){const u=UP(n),r=RV(n);const cand=[...short(u).filter(x=>!r.includes(x)).map(x=>[x,"正位"]),...short(r).filter(x=>!u.includes(x)).map(x=>[x,"逆位"])];if(!cand.length)return null;const [m,a]=one(cand);
  return{t:"正位還是逆位",q:`「${m}」是「${C(n).name}」的正位還是逆位？`,card:n,opts:[{v:"正位",l:"正位"},{v:"逆位",l:"逆位"}],a,ex:`${C(n).name}${a}：${m}`}},
 mean2card(n,pool){const isUp=Math.random()<.5,get=isUp?UP:RV;const ms=short(get(n));if(!ms.length)return null;
  const os=others(n,12,pool),m=sh(ms).find(w=>os.every(x=>!UP(x).includes(w)&&!RV(x).includes(w)));if(!m)return null;
  const ds=os.slice(0,3);return{t:isUp?"正位找牌":"逆位找牌",q:`哪張牌的${isUp?"正位":"逆位"}有「${m}」？`,g2:true,opts:sh([n,...ds]).map(x=>({v:x,card:x,l:C(x).name,rv:!isUp})),a:n,ex:`${C(n).name}${isUp?"正位":"逆位"}：${m}`}},
 sym(n,pool){const ss=short(C(n).sym||[]);if(!ss.length)return null;const os=others(n,12,pool).filter(x=>!(C(x).sym||[]).some(s=>ss.includes(s)));const m=one(ss);
  return{t:"牌面象徵",q:`牌面象徵「${m}」出自哪張牌？`,g2:true,opts:sh([n,...os.slice(0,3)]).map(x=>({v:x,card:x,l:C(x).name})),a:n,ex:`${C(n).name}：${m}`}},
 title(n,pool){const t=xTitle(n);if(!t)return null;const c=C(n);const sib=pipsOf(c.suit).filter(x=>x!==n);
  return{t:"學思酷講義",q:`學思酷講義裡，「${t[0]}」是哪一張？`,opts:sh([n,...pick(sib,3)]).map(x=>({v:x,l:C(x).name})),a:n,ex:`${c.name}：${t[0]}（${t[1].split("|").join("、")}）`}},
 motto(n){const m=xMotto(n);if(!m)return null;const c=C(n);const pool=Object.keys(XSK.court).filter(k=>k!==c.name&&XSK.court[k][0]);
  return{t:"學思酷講義",q:`「${m}」是哪張宮廷牌說的話？`,opts:sh([c.name,...pick(pool,3)]).map(x=>({v:x,l:x})),a:c.name,ex:`${c.name}：「${m}」`}},
 stage(n){const st=xStage(n);if(st.length!==1)return null;const all=XSK.hero.map(x=>x[0]);
  return{t:"英雄之旅",q:`在英雄之旅裡，「${C(n).name}」在哪個階段？`,card:n,opts:sh([st[0],...pick(all.filter(x=>x!==st[0]),3)]).map(x=>({v:x,l:x})),a:st[0],ex:`${C(n).name}：${st[0]}`}},
 pair(n){const f=C(n).flow;if(!f)return null;const p=IDX[f[0]];if(p==null)return null;
  return{t:"流變之輪",q:`流變之輪裡，「${C(n).name}」的對牌是？`,card:n,g2:true,opts:sh([p,...others(p,3,MAJS.filter(x=>x!==n))]).map(x=>({v:x,card:x,l:C(x).name})),a:p,ex:`${C(n).name} ↔ ${f[0]}：${f[1]}`}},
 cure(n){const f=C(n).flow;if(!f)return null;const ds=pick(MAJS.filter(x=>x!==n&&C(x).flow),3).map(x=>C(x).flow[3]);
  return{t:"逆位解藥",q:`「${C(n).name}」逆位時的解藥是？`,card:n,rv:true,opts:sh([f[3],...ds]).map(x=>({v:x,l:x})),a:f[3],ex:`${C(n).name}逆位 → 用 ${f[0]} 當解藥：${f[3]}`}}
};
const ok=q=>q;
function firstQ(list){for(const f of sh(list)){const q=f();if(q)return q}return null}
function cardQs(n,pool){const out=[];
 out.push(firstQ([()=>QT.img2name(n,pool),()=>QT.key2card(n,pool),()=>QT.name2key(n,pool)]));
 out.push(firstQ([()=>QT.up(n,pool),()=>QT.updown(n)]));
 out.push(firstQ([()=>QT.rev(n,pool),()=>QT.updown(n)]));
 const x=firstQ([()=>QT.title(n,pool),()=>QT.motto(n)]);if(x&&Math.random()<.6)out.push(x);
 return out.filter(Boolean)}
function mixedQ(n,pool){return firstQ([()=>QT.img2name(n,pool),()=>QT.key2card(n,pool),()=>QT.name2key(n,pool),()=>QT.up(n,pool),()=>QT.rev(n,pool),()=>QT.updown(n),()=>QT.mean2card(n,pool),()=>QT.sym(n,pool),()=>QT.title(n,pool),()=>QT.motto(n)])||QT.img2name(n,pool)}
function setOf(gen,pool,k){const out=[];for(const n of sh(pool)){const q=gen(n,pool);if(q)out.push({q,n});if(out.length>=k)break}return out}

/* ===== 課程進行 ===== */
let LS=null;
function buildLesson(les){
 let steps=[];
 if(les.k==="learn"){les.c.forEach(n=>steps.push({learn:n}));const pool=[...new Set(les.c.concat(suitIdx(C(les.c[0]).suit)))];const qs=[];les.c.forEach(n=>cardQs(n,pool).forEach(q=>qs.push({q,n})));steps=steps.concat(sh(qs))}
 else if(les.k==="review")pick(les.c,10).forEach(n=>steps.push({q:mixedQ(n,les.c),n}));
 else if(les.k==="suit"){const s=les.s,x=XSK.suit[s];steps.push({intro:"suit",s});
  steps.push({q:{t:"元素",q:`${SN[s]}對應哪個元素？`,opts:["火","水","風","土"].map(v=>({v,l:v})),a:x[0],ex:`${SN[s]}・${x[0]}元素：${ELN[s]}`}});
  steps.push({q:{t:"學思酷講義",q:`「${x[1]}」是哪個牌組？`,opts:Object.keys(SN).map(k=>({v:k,l:SN[k]+"（"+XSK.suit[k][0]+"）"})),a:s,ex:`${SN[s]}：${x[1]}`}});
  const os=Object.keys(SN).filter(k=>k!==s);
  steps.push({q:{t:"元素筆記",q:`哪一個是${SN[s]}的元素筆記？`,opts:sh([s,...os]).map(k=>({v:k,l:ELN[k]})),a:s,ex:`${SN[s]}・${x[0]}元素：${ELN[s]}`}})}
 else if(les.k==="hero"){steps.push({intro:"hero"});
  const qs=[];XSK.hero.forEach(st=>{const cs=st[1].split("、").map(s=>s==="皇后"?"女皇":s).filter(s=>IDX[s]!=null);if(!cs.length)return;const a=IDX[one(cs)];const ds=pick(MAJS.filter(x=>!cs.includes(C(x).name)),3);
   qs.push({q:{t:"英雄之旅",q:`英雄之旅「${st[0]}」對應哪張牌？`,g2:true,opts:sh([a,...ds]).map(x=>({v:x,card:x,l:C(x).name})),a,ex:`${st[0]}：${st[1]}`},n:a})});
  steps=steps.concat(pick(qs,6));MAJS.map(n=>QT.stage(n)).filter(Boolean).slice(0).sort(()=>Math.random()-.5).slice(0,3).forEach(q=>steps.push({q,n:q.card}))}
 else if(les.k==="flow"){steps.push({intro:"flow"});
  pick(MAJS.filter(n=>C(n).flow),6).forEach(n=>steps.push({q:QT.pair(n),n}));
  pick(MAJS.filter(n=>C(n).flow),3).forEach(n=>steps.push({q:QT.cure(n),n}))}
 else if(les.k==="updown")steps=setOf(n=>QT.updown(n),les.c,10);
 else if(les.k==="rev")steps=setOf((n,p)=>QT.rev(n,p),les.c,10);
 else if(les.k==="sym")steps=setOf((n,p)=>QT.sym(n,p),les.c,10);
 else if(les.k==="xsk")steps=setOf((n,p)=>firstQ([()=>QT.title(n,p),()=>QT.motto(n),()=>QT.stage(n)]),les.c,10);
 return steps}
function startLesson(les,mode){
 dayCheck();
 if(mode!=="practice"&&ST.hearts<=0){openSheet(`<h3>愛心用完了</h3><p>到「練習」做每日複習，答對一題就能拿回一顆愛心；明天也會補滿 5 顆。</p><button class="btn w100" onclick="TL.closeSheet();TL.tab('practice')">去練習</button>`);return}
 const steps=les.steps||buildLesson(les);
 if(!steps.length)return;
 LS={les,mode:mode||"lesson",steps,i:0,right:0,wrong:0,answered:false,sel:null};
 $("#tlLs").classList.add("on");document.documentElement.classList.add("tl-lock");renderStep()}
function list(a,n){return `<ul>${a.slice(0,n||a.length).map(x=>`<li>${h(x)}</li>`).join("")}</ul>`}
function learnCard(n){const c=C(n),t=xTitle(n),m=xMotto(n),st=c.suit==="maj"?xStage(n):[],f=c.flow;
 let x="";
 if(t)x+=`<div class="row"><b>學思酷講義</b>${h(t[0])}<br><small>${h(t[1].split("|").join("、"))}</small></div>`;
 if(m)x+=`<div class="row"><b>學思酷・心聲</b>「${h(m)}」</div>`;
 if(st.length)x+=`<div class="row"><b>英雄之旅（學思酷）</b>${h(st.join("、"))}</div>`;
 if(f)x+=`<div class="row"><b>流變之輪</b>對牌：${h(f[0])}<br><small>逆位解藥：${h(f[3])}</small></div>`;
 return `${face(n,"lg")}<div class="nm">${h(c.name)}<small>${h(c.en)}</small></div><div class="key">${h(c.key)}</div>
 <div class="rows">${c.court&&(c.p||[]).length?`<div class="row"><b>與問題相關的本人或他人</b>${h(c.p.join("、"))}</div>`:""}
 <div class="row r-up"><b>正位</b>${list(UP(n),8)}</div><div class="row r-rv"><b>逆位</b>${list(RV(n),8)}</div>${x}</div>`}
function renderStep(){
 const st=LS.steps[LS.i];$("#tlLsHeart").textContent=LS.mode==="practice"?"∞":ST.hearts;
 $("#tlPb").style.width=(LS.i/LS.steps.length*100)+"%";
 const bd=$("#tlBd"),ft=$("#tlFt");ft.className="ft";LS.answered=false;LS.sel=null;bd.scrollTop=0;
 if(st.learn!=null){bd.innerHTML=`<div class="learn"><p class="qt">新牌</p>${learnCard(st.learn)}</div>`;
  ft.innerHTML=`<button class="btn w100" onclick="TL.next()">記住了，下一張</button>`;return}
 if(st.intro==="suit"){const s=st.s,x=XSK.suit[s];
  bd.innerHTML=`<div class="learn"><p class="qt">牌組</p><div class="fan2">${pipsOf(s).slice(0,3).map(i=>face(i,"md")).join("")}</div>
  <div class="nm">${SN[s]}・${x[0]}元素</div><div class="key">${h(x[1])}<small>（學思酷）</small></div>
  <div class="rows"><div class="row"><b>手冊筆記</b>${h(ELN[s])}</div><div class="row r-up"><b>正向（學思酷）</b>${h(x[2])}</div><div class="row r-rv"><b>陰影面（學思酷）</b>${h(x[3])}</div></div></div>`;
  ft.innerHTML=`<button class="btn w100" onclick="TL.next()">開始練習</button>`;return}
 if(st.intro==="hero"){bd.innerHTML=`<div class="learn"><p class="qt">學思酷講義</p><div class="nm">英雄之旅</div>
  <div class="rows">${XSK.hero.map(x=>`<div class="row"><b>${h(x[0])}</b>${h(x[1].replace(/皇后/g,"女皇"))}</div>`).join("")}</div></div>`;
  ft.innerHTML=`<button class="btn w100" onclick="TL.next()">開始練習</button>`;return}
 if(st.intro==="flow"){const seen=new Set();const pairs=MAJS.filter(n=>{const f=C(n).flow;if(!f||seen.has(C(n).name))return false;seen.add(f[0]);return true});
  bd.innerHTML=`<div class="learn"><p class="qt">看牌技巧</p><div class="nm">流變之輪</div>
  <div class="rows"><div class="row">兩兩牌（編號相加為 20）互為「解藥」，命運之輪跟世界除外</div><div class="row">用法：一張牌出現逆位時，拿它的對牌（正位）來當解藥</div>
  <div class="row pairs">${pairs.map(n=>`<span>${h(C(n).name)} ↔ ${h(C(n).flow[0])}</span>`).join("")}</div></div></div>`;
  ft.innerHTML=`<button class="btn w100" onclick="TL.next()">開始練習</button>`;return}
 const q=st.q;
 bd.innerHTML=`<p class="qt">${h(q.t)}</p><h2 class="qq">${h(q.q)}</h2>${q.card!=null?`<div class="qcard">${face(q.card,"md",q.rv)}</div>`:""}
 <div class="opts ${q.g2?"g2":""}">${q.opts.map((o,i)=>`<button type="button" class="opt${o.card!=null?" wc":""}" data-i="${i}">${o.card!=null?face(o.card,"",o.rv):""}${o.l?`<span>${h(o.l)}</span>`:""}</button>`).join("")}</div>`;
 ft.innerHTML=`<button class="btn w100" id="tlChk" disabled>確認</button>`;
 bd.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(LS.answered)return;bd.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");LS.sel=+b.dataset.i;$("#tlChk").disabled=false});
 $("#tlChk").onclick=check}
function check(){
 const st=LS.steps[LS.i],q=st.q,o=q.opts[LS.sel];if(!o)return;LS.answered=true;
 const good=String(o.v)===String(q.a),bd=$("#tlBd"),ft=$("#tlFt");
 bd.querySelectorAll(".opt").forEach((b,i)=>{b.disabled=true;if(String(q.opts[i].v)===String(q.a))b.classList.add("right");else if(i===LS.sel)b.classList.add("wrong")});
 ST.total++;if(good){ST.right++;LS.right++}else{LS.wrong++;if(!st.again)LS.steps.push(Object.assign({},st,{again:true}))}
 if(st.n!=null)srsMark(st.n,good);
 if(LS.mode==="practice"&&good&&ST.hearts<5)ST.hearts++;
 if(LS.mode!=="practice"&&!good){ST.hearts=Math.max(0,ST.hearts-1);$("#tlLsHeart").textContent=ST.hearts}
 save();paintTop();
 ft.className="ft "+(good?"ok":"bad");
 const out=LS.mode!=="practice"&&ST.hearts<=0&&!good;
 ft.innerHTML=`<div class="fbk">${good?one(["答對了！","太棒了！","記得很清楚！","沒錯！"]):"再想想看"}</div><div class="fbd">${h(q.ex)}</div>
 <button class="btn ${good?"green":""} w100" onclick="${out?"TL.heartOut()":"TL.next()"}">${out?"結束":"繼續"}</button>`;
 if(!good)bd.querySelector(".opts").classList.add("shake")}
function next(){LS.i++;if(LS.i>=LS.steps.length)finish();else renderStep()}
function heartOut(){$("#tlBd").innerHTML=`<div class="end"><div class="big">💔</div><h2>愛心用完了</h2><p class="muted">剛剛答錯的牌已經加進每日複習。<br>到「練習」答對題目可以拿回愛心，明天也會補滿。</p></div>`;
 $("#tlFt").className="ft";$("#tlFt").innerHTML=`<button class="btn w100" onclick="TL.closeLesson();TL.tab('practice')">去練習</button>`}
function finish(){
 const tot=LS.right+LS.wrong,acc=tot?Math.round(LS.right/tot*100):100;
 let gain=LS.right+(LS.mode==="lesson"?10:0);
 if(LS.mode==="lesson"){const first=!ST.done[LS.les.id];ST.done[LS.les.id]=Math.max(ST.done[LS.les.id]||0,acc>=90?3:acc>=70?2:1);if(!first)gain=Math.round(gain/2)}
 addXp(gain);save();paintTop();$("#tlPb").style.width="100%";
 $("#tlBd").innerHTML=`<div class="end"><div class="big">${acc>=90?"🌟":acc>=70?"✨":"🌱"}</div><h2>${LS.mode==="lesson"?"完成這一關！":"複習完成！"}</h2><p class="muted">${h(LS.les.name||"")}</p>
 <div class="kpi"><div><b>經驗值</b><span>+${gain}</span></div><div><b>正確率</b><span>${acc}%</span></div><div><b>連續天數</b><span>🔥 ${ST.streak}</span></div><div><b>今天</b><span>${ST.daily[DAY()]||0}<small>／30</small></span></div></div></div>`;
 $("#tlFt").className="ft";$("#tlFt").innerHTML=`<button class="btn green w100" onclick="TL.closeLesson()">繼續</button>`}
function closeLesson(){$("#tlLs").classList.remove("on");document.documentElement.classList.remove("tl-lock");LS=null;renderAll()}
$("#tlX").onclick=()=>{if(LS&&LS.i>0&&!confirm("確定要離開嗎？這一關的進度不會保留。"))return;closeLesson()};

/* ===== 畫面 ===== */
function paintTop(){$("#tlStreak").textContent=ST.streak;$("#tlXp").textContent=ST.xp;$("#tlHeart").textContent=ST.hearts}
function lessonCards(l){return l.c?l.c:l.s?pipsOf(l.s):l.k==="flow"?[0,20,1]:[0,1,2]}
function renderLearn(){
 const ui=unlockedIdx(),cur=LESSONS[Math.min(ui,LESSONS.length-1)],u=UNITS[cur.u];
 const uDone=u.ls.filter(l=>ST.done[l.id]).length,hr=new Date().getHours(),greet=hr<11?"早安":hr<18?"午安":"晚安";
 const fan=lessonCards(cur).slice(0,3);
 let html=`<div class="hello">今日學習・5 分鐘</div><div class="hello-t">${greet}，一起來認識塔羅</div>
 <div class="hero"><small>第${CN[cur.u]}單元・${h(u.t)}</small><h2>${ui>=LESSONS.length?"78 張都學完了，繼續每日複習吧":h(cur.name)}</h2>
 <div class="pbar"><i style="width:${uDone/u.ls.length*100}%"></i></div>
 <div class="fan">${fan.map((n,i)=>`<span style="transform:rotate(${(i-(fan.length-1)/2)*12}deg);margin-left:-22px">${face(n,"sm")}</span>`).join("")}</div>
 ${ui<LESSONS.length?`<button type="button" class="go" onclick="TL.startById('${cur.id}')">開始學習</button>`:""}</div>
 <div class="two"><button type="button" class="tl-sc" onclick="TL.tab('dex')"><span class="ic">🃏</span><span><b>牌義圖鑑</b><span>${learned().length}／78 張</span></span></button>
 <button type="button" class="tl-sc" onclick="TL.startReview()"><span class="ic">🔁</span><span><b>每日複習</b><span>${due().length} 張到期</span></span></button></div>`;
 let k=0;
 UNITS.forEach((un,i)=>{
  html+=`<div class="unit" style="--uc:var(--s-${un.s||(i<2?"maj":"maj")})"><small>第${CN[i]}單元</small><h3>${h(un.t)}</h3><p>${h(un.d)}</p></div><div class="path">`;
  un.ls.forEach(l=>{const idx=LESSONS.indexOf(l),st=ST.done[l.id]?"done":idx===ui?"cur":"lock";const off=[0,60,100,60,0,-50,-80,-50][k%8];k++;
   html+=`<div class="node ${st}" style="margin-left:calc(50% - 36px + ${off}px)">${st==="cur"?'<span class="start">開始</span>':""}
   <button type="button" class="dot ${st}" ${st==="lock"?"disabled":`onclick="TL.startById('${l.id}')"`}>${st==="done"?"✓":st==="cur"?(l.k==="review"?"★":"✦"):"🔒"}</button>
   <div class="lb">${h(l.name)}${ST.done[l.id]?"<br>"+"⭐".repeat(ST.done[l.id]):""}</div></div>`});
  html+=`</div>`});
 $("#tl-v-learn").innerHTML=html}
function startById(id){startLesson(LESSONS.find(x=>x.id===id),"lesson")}
function startReview(){const d=due(),pool=learned();
 if(!pool.length){openSheet(`<h3>還沒有學過的牌</h3><p>先到「學習」完成第一關，學過的牌就會出現在每日複習。</p><button class="btn w100" onclick="TL.closeSheet()">好</button>`);return}
 const cs=(d.length?sh(d):pick(pool,10)).slice(0,10);
 startLesson({name:d.length?"每日複習":"隨機複習",steps:cs.map(n=>({q:mixedQ(n,pool),n}))},"practice")}
function practiceSet(kind){
 const pool=learned().length>=4?learned():ALL;let steps;
 if(kind==="img")steps=setOf((n,p)=>QT.img2name(n,p),pool,10);
 else if(kind==="updown")steps=setOf(n=>QT.updown(n),pool,10);
 else if(kind==="rev")steps=setOf((n,p)=>QT.rev(n,p),pool,10);
 else if(kind==="sym")steps=setOf((n,p)=>QT.sym(n,p),pool.filter(n=>(C(n).sym||[]).length).length>=4?pool.filter(n=>(C(n).sym||[]).length):ALL,10);
 else if(kind==="xsk")steps=setOf((n,p)=>firstQ([()=>QT.title(n,p),()=>QT.motto(n),()=>QT.stage(n)]),ALL,10);
 else if(kind==="flow")steps=setOf(n=>firstQ([()=>QT.pair(n),()=>QT.cure(n)]),MAJS,8);
 else steps=pick(pool,10).map(n=>({q:mixedQ(n,pool),n}));
 startLesson({name:"練習",steps},"practice")}
function renderPractice(){const d=due().length,p=learned().length;
 const b=(k,ic,t,s)=>`<button type="button" class="tl-sc" onclick="TL.practiceSet('${k}')"><span class="ic">${ic}</span><span><b>${t}</b><span>${s}</span></span></button>`;
 $("#tl-v-practice").innerHTML=`<div class="hello">練習</div><div class="hello-t">答對可以拿回愛心</div>
 <div class="box"><h3>🔁 每日複習</h3><p class="muted">${p?`今天有 <b>${d}</b> 張牌到期。答錯的牌會很快再出現，答對的會間隔越來越久。`:"先完成第一關，學過的牌就會出現在這裡。"}</p>
 <button type="button" class="btn w100" onclick="TL.startReview()">${d?"開始複習":"隨機複習 10 題"}</button></div>
 <div class="box"><h3>✨ 主題練習</h3><p class="muted">${p>=4?`從你學過的 ${p} 張牌出題`:"還沒學滿 4 張，先從 78 張出題"}，不扣愛心。</p>
 <div class="two">${b("mix","🎲","綜合","各種題型")}${b("img","🖼","看圖認牌","看牌面猜牌名")}${b("updown","🔃","正位還是逆位","分辨牌義")}${b("rev","🙃","逆位牌義","看逆位找意思")}${b("sym","🔍","牌面象徵","象徵出自哪張")}${b("flow","☯️","流變之輪","對牌與解藥")}${b("xsk","📘","學思酷","講義標題・心聲")}</div></div>`}
let dexF="all";
function renderDex(){const lv=n=>ST.srs[n]?ST.srs[n].b:-1;
 const fl=ALL.filter(n=>dexF==="all"||(dexF==="learned"&&lv(n)>=0)||(dexF==="weak"&&lv(n)>=0&&lv(n)<2)||C(n).suit===dexF);
 $("#tl-v-dex").innerHTML=`<div class="hello">牌義圖鑑</div><div class="hello-t">78 張牌</div>
 <div class="tl-chips">${[["all","全部"],["maj","大牌"],["wand","權杖"],["cup","聖杯"],["sword","寶劍"],["pent","錢幣"],["learned","學過的"],["weak","還不熟"]].map(([k,l])=>`<button type="button" class="${dexF===k?"on":""}" onclick="TL.dex('${k}')">${l}</button>`).join("")}</div>
 <div class="grid">${fl.map(n=>`<button type="button" class="gt ${lv(n)<0?"new":""}" onclick="TL.openCard(${n})">${lv(n)>=0?`<span class="lv">${"●".repeat(lv(n))||"○"}</span>`:""}${face(n)}<span class="mk">${h(C(n).name)}</span></button>`).join("")||'<p class="muted">沒有符合的牌</p>'}</div>
 <p class="muted">圓點代表熟練度，越多越熟。牌義來自這本手冊；標「學思酷」的來自塔羅課程筆記。</p>`}
function openCard(n){const s=ST.srs[n],pv=(n+77)%78,nx=(n+1)%78;
 openSheet(`<button type="button" class="close" onclick="TL.closeSheet()">×</button><div class="learn">${learnCard(n)}
 <p class="muted">${s?`熟練度 ${s.b}／5・${s.d<=DAY()?"今天要複習":`${s.d-DAY()} 天後複習`}`:"還沒學過"}</p>
 <button type="button" class="btn ghost w100" data-go="${n}" onclick="TL.closeSheet()">在「牌義」分頁看完整內容</button>
 <div class="nav2"><button type="button" class="btn ghost w100" onclick="TL.openCard(${pv})">‹ 上一張</button><button type="button" class="btn ghost w100" onclick="TL.openCard(${nx})">下一張 ›</button></div></div>`)}
function renderMe(){
 const acc=ST.total?Math.round(ST.right/ST.total*100):0,lr=learned(),ms=lr.filter(n=>ST.srs[n].b>=4).length,done=Object.keys(ST.done).length;
 const d=DAY(),week=[0,1,2,3,4,5,6].map(i=>d-6+i),mx=Math.max(30,...week.map(x=>ST.daily[x]||0)),wk="日一二三四五六";
 const weak=lr.filter(n=>ST.srs[n].b<2);
 $("#tl-v-me").innerHTML=`<div class="hello">我的</div><div class="hello-t">學習紀錄</div>
 <div class="box"><div class="kpi"><div><b>連續天數</b><span>🔥 ${ST.streak}</span></div><div><b>經驗值</b><span>💎 ${ST.xp}</span></div>
 <div><b>學過的牌</b><span>${lr.length}<small>／78</small></span></div><div><b>熟練的牌</b><span>${ms}<small>／78</small></span></div>
 <div><b>完成關卡</b><span>${done}<small>／${LESSONS.length}</small></span></div><div><b>總正確率</b><span>${acc}%</span></div></div></div>
 <div class="box"><h3>這 7 天</h3><div class="wk">${week.map(x=>{const v=ST.daily[x]||0;return `<div><small>${v||""}</small><i style="height:${Math.max(4,v/mx*80)}px" class="${v>=30?"full":v?"some":""}"></i><small>${wk[new Date(x*864e5).getUTCDay()]}</small></div>`}).join("")}</div>
 <p class="muted">每天目標 30 經驗值，大約一關。</p></div>
 <div class="box"><h3>還不熟的牌</h3>${weak.length?`<div class="weak">${weak.map(n=>`<button type="button" onclick="TL.openCard(${n})">${face(n,"sm")}</button>`).join("")}</div>`:'<p class="muted">目前沒有，太棒了！</p>'}</div>
 <div class="box"><h3>重新開始</h3><p class="muted">清除所有闖關進度，從第一關重來（不影響手冊其他資料）。</p><button type="button" class="btn ghost" id="tlRst">清除進度</button></div>`;
 $("#tlRst").onclick=function(){if(this.dataset.a!=="1"){this.dataset.a="1";this.textContent="確定清除？再按一次";return}ST=BLANK();save();renderAll()}}
function renderAll(){dayCheck();paintTop();renderLearn();renderPractice();renderDex();renderMe()}
function tab(t){document.querySelectorAll("#tl .tl-nav button").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));document.querySelectorAll("#tl .tl-view").forEach(v=>v.classList.toggle("on",v.id==="tl-v-"+t));const s=document.getElementById("learn");if(s)s.scrollIntoView({block:"start"})}
document.querySelectorAll("#tl .tl-nav button").forEach(b=>b.onclick=()=>tab(b.dataset.tab));
function openSheet(x){$("#tlPanel").innerHTML=x;$("#tlSheet").classList.add("on");$("#tlPanel").scrollTop=0}
function closeSheet(){$("#tlSheet").classList.remove("on")}
$("#tlSheet").onclick=e=>{if(e.target.id==="tlSheet")closeSheet()};

load();renderAll();
(async()=>{let db=null;try{db=window.claude&&claude.use?await claude.use("db"):null}catch(e){db=null}
 const note=$("#tlSync");
 if(!db){note.textContent="進度先存在這台裝置；在 Claude 登入後打開，就會同步到雲端。";return}
 DB=db;let first=true;const timer=setTimeout(()=>{note.textContent="暫時連不上雲端，進度先存在這台裝置。"},10000);
 db.collection("learnApp").doc("state").onSnapshot(s=>{clearTimeout(timer);note.textContent="";
  const d=s.exists?s.data():null;
  if(first){first=false;
   if(d){let r=null;try{r=JSON.parse(d.v)}catch(e){}
    if(r&&(r.xp||0)>=(ST.xp||0)){ST=Object.assign(BLANK(),r);try{localStorage.setItem(LKEY,JSON.stringify(ST))}catch(e){}if(!LS)renderAll()}
    else if(ST.xp)save()}
   else if(ST.xp)save()}
 },()=>{clearTimeout(timer);note.textContent="雲端讀取失敗，進度先存在這台裝置。"})})();

window.TL={startById,tab,closeSheet,openCard,next,heartOut,closeLesson,practiceSet,startReview,dex:k=>{dexF=k;renderDex()}};

/* 接上手冊的分頁切換 */
const SEC=document.getElementById("learn");
function sync(){const on=TAB==="learn";SEC.hidden=!on;if(on){const b=barEl,c=countEl;b.hidden=true;c.hidden=true;listEl.hidden=true;elList.hidden=true}}
const baseRender=render;render=function(){baseRender.apply(this,arguments);sync()};
sync();
})();
