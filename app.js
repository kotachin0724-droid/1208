const words=[
 {word:'𠊎',six:'ngaiˇ',hai:'ngaiˇ',mandarin:'我',english:'I / me',japanese:'わたし',cat:'日常'},
 {word:'𠊎想你',six:'ngaiˇ siongˋ ngiˇ',hai:'ngaiˇ siongˋ ngiˇ',mandarin:'我想你',english:'I miss you',japanese:'会いたい',cat:'情感'},
 {word:'食飯',six:'siidˋ ponˊ',hai:'shidˋ ponˊ',mandarin:'吃飯',english:'eat a meal',japanese:'ごはんを食べる',cat:'日常'},
 {word:'天光',six:'tienˊ gongˊ',hai:'tienˋ gongˋ',mandarin:'天亮',english:'daybreak',japanese:'夜明け',cat:'自然'},
 {word:'月光',six:'ngiedˋ gongˊ',hai:'ngiedˋ gongˋ',mandarin:'月光',english:'moonlight',japanese:'月明かり',cat:'自然'},
 {word:'山歌',six:'sanˊ goˊ',hai:'sanˋ goˋ',mandarin:'山歌',english:'mountain folk song',japanese:'山の歌',cat:'情感'},
 {word:'茶',six:'caˇ',hai:'caˇ',mandarin:'茶',english:'tea',japanese:'お茶',cat:'日常'},
 {word:'好食',six:'hoˋ siidˋ',hai:'hoˊ shidˋ',mandarin:'好吃',english:'delicious',japanese:'おいしい',cat:'日常'},
 {word:'落雨',six:'logˋ vuˋ',hai:'logˋ vuˋ',mandarin:'下雨',english:'rainfall',japanese:'雨が降る',cat:'自然'},
 {word:'禾埕',six:'voˇ changˇ',hai:'voˇ changˇ',mandarin:'曬穀場',english:'threshing ground',japanese:'脱穀場',cat:'自然'},
 {word:'細人仔',six:'seˋ nginˇ eˋ',hai:'seˋ nginˇ eˋ',mandarin:'孩子',english:'child',japanese:'子ども',cat:'日常'},
 {word:'心肝',six:'simˊ gonˊ',hai:'simˋ gonˋ',mandarin:'心、心肝',english:'heart / dear one',japanese:'心',cat:'情感'},
 {word:'日頭',six:'ngidˋ teuˇ',hai:'ngidˋ teuˇ',mandarin:'太陽',english:'the sun',japanese:'太陽',cat:'自然'},
 {word:'鬧熱',six:'nauˋ ngiedˋ',hai:'nauˊ ngiedˋ',mandarin:'熱鬧',english:'lively',japanese:'にぎやか',cat:'情感'},
 {word:'故鄉',six:'guˋ hiongˊ',hai:'guˋ hiongˋ',mandarin:'故鄉',english:'hometown',japanese:'ふるさと',cat:'情感'},
 {word:'行路',six:'hangˇ luˋ',hai:'hangˇ luˋ',mandarin:'走路',english:'to walk',japanese:'歩く',cat:'日常'}
];
const ideas=[
 {title:'山風吹過茶園',description:'清晨的薄霧，採茶人的歌聲，還有一條慢慢回家的山路。',tags:['回憶','山歌民謠','四縣腔'],icon:'⌁',scene:'清晨的茶園起霧，阿婆哼著老山歌採茶；長大後才發現，那段旋律一直陪我回家。',lyrics:'天光微微 山背白\n阿婆个山歌 隨風來\n茶香青青 𠊎心肝\n行過千里 轉屋下'},
 {title:'灶下个香味',description:'一鍋熱湯、一張餐桌，把很久沒說的話慢慢說完。',tags:['家人','溫暖流行','海陸腔'],icon:'⌂',scene:'灶下的燈還亮著，桌上有一鍋熱湯，家人把想念放在一雙碗筷中間。',lyrics:'火頭細細 燉一鍋香\n你講毋使急 慢慢食飯\n窗外个風 吹過禾埕\n這張桌仔 還有我个位'},
 {title:'落雨以後个街路',description:'雨停了，夜市亮起來，城市忽然有了家的樣子。',tags:['日常','獨立流行','不指定'],icon:'☂',scene:'雨後的老街亮起一盞盞燈，市場收攤了，空氣裡留下青草與泥土的味道。',lyrics:'落雨過後 街路發光\n你个笑聲 還在耳公脣\n轉角个店 煮一碗湯\n城市恁大 𠊎有地方'}
];
const themes=['山風吹過茶園','灶下个香味','落雨以後个街路','禾埕上的月光','第一次離開家','給未來的自己'];
const genres=['山歌民謠','溫暖流行','獨立民謠','Lo-fi 客家流行','電子融合','輕快木吉他'];
const moods=['思念又溫柔','安靜而踏實','明亮有希望','帶一點俏皮','淡淡的鄉愁','勇敢向前'];
const el=id=>document.getElementById(id);let selectedFilter='全部';
function renderWords(){const q=el('searchInput').value.trim().toLowerCase();const rows=words.filter(w=>(selectedFilter==='全部'||w.cat===selectedFilter)&&Object.values(w).join(' ').toLowerCase().includes(q));el('dictionaryBody').innerHTML=rows.map(w=>`<tr><td class="word-cell">${w.word}</td><td class="pinyin-cell">${w.hai}</td><td>${w.mandarin}</td><td>${w.english}</td><td>${w.japanese}</td><td><span class="tag">${w.cat}</span></td></tr>`).join('');el('emptyState').hidden=rows.length>0;el('resultCount').textContent=`顯示 ${rows.length} 筆詞句`}
function fill(id,items){el(id).innerHTML=items.map(x=>`<option>${x}</option>`).join('')}
function pickIdea(idea){el('themeSelect').value=idea.title;el('genreSelect').value=idea.tags[1];el('dialectSelect').value=idea.tags[2];el('generateSong').click();el('studio').scrollIntoView({behavior:'smooth',block:'start'})}
function generateSong(){const theme=el('themeSelect').value,genre=el('genreSelect').value,mood=el('moodSelect').value,tempo=el('tempoSelect').value,dialect=el('dialectSelect').value,instrument=el('instrumentSelect').value;const idea=ideas.find(x=>x.title===theme);const scene=idea?.scene||`以「${theme}」為畫面：從一個熟悉的生活片刻出發，寫下家鄉、牽掛與慢慢長大的心情。`;const lyrics=idea?.lyrics||`風輕輕吹過 ${theme}\n記得那句話 還在耳邊\n行過遠遠个路\n心肝肚還有一盞燈`;const prompt=`創作一首客家歌曲，以${dialect}為主要演唱腔調，主題是「${theme}」。曲風為${genre}，情緒${mood}，${tempo}。使用${instrument}編曲，旋律溫暖、自然、容易跟唱；保留客家語言的韻律與在地感，避免刻板印象。歌曲包含主歌、重複副歌與簡短橋段，歌詞以繁體中文和自然的客語詞句呈現。`;el('outputTitle').textContent=theme;el('outputScene').textContent=scene;el('outputLyrics').textContent=lyrics;el('outputPrompt').textContent=prompt;el('copyStatus').textContent='';el('outputCard').hidden=false;el('outputCard').scrollIntoView({behavior:'smooth',block:'nearest'})}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');selectedFilter=b.dataset.filter;renderWords()}));el('searchInput').addEventListener('input',renderWords);fill('themeSelect',themes);fill('genreSelect',genres);fill('moodSelect',moods);el('randomIdea').addEventListener('click',()=>{const i=ideas[Math.floor(Math.random()*ideas.length)];pickIdea(i)});el('generateSong').addEventListener('click',generateSong);el('copyPrompt').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(el('outputPrompt').textContent);el('copyStatus').textContent='已複製 Prompt，可以貼到音樂生成工具囉。'}catch{el('copyStatus').textContent='請選取上方 Prompt 文字並手動複製。'}});renderWords();
