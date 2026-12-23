/**
 * Every spoken line in PAKOPLY, with its own delivery settings.
 *
 * `say` is the exact text sent to Eleven v4. Mood and pace come from the tags
 * in square brackets, because v4 has no speed or style setting.
 * `stability`: low is wild and varied, high is steady and dry.
 * `similarity`: high stays close to the voice. Shouted lines sit lower so the
 * voice does not strain.
 */
export interface VoiceLine {
  id: string;
  when: string;
  say: string;
  roman: string;
  stability: number;
  similarity: number;
}

type Row = [id: string, when: string, say: string, roman: string, stability: number, similarity: number];

const rows: Row[] = [
  // Lobby and connection
  ['V01', 'room opens', '[excited] [shouting] آؤ جی آؤ! [laughs] مِحفِل سَج گَئی ہے!', 'Aao ji aao! Mehfil saj gayi hai!', 0.28, 0.78],
  ['V02', 'host joins', '[warmly] لو جی! کُرسی مِل گَئی... [mischievously] اَب حُکُم چَلاؤ!', 'Lo ji! Kursi mil gayi, ab hukum chalao!', 0.4, 0.86],
  ['V03', 'player joins', '[whispers] ایک اَور شِکار... [mischievously] آ گَیا! [chuckles]', 'Ek aur shikaar aa gaya!', 0.36, 0.85],
  ['V04', 'player joins', '[shouting] جَگَہ دو بھئی، [breathless] جَگَہ دو!', 'Jagah do bhai, jagah do!', 0.3, 0.76],
  ['V05', 'joined from another network', '[sarcastic] پَڑوسی کا وائی فائی چھوڑو! [warmly] گھَر والے پہ آؤ!', 'Parosi ka Wi-Fi chhoro, ghar wale pe aao!', 0.42, 0.86],
  ['V06', 'bad ping', '[tired] نیٹ ہے... [short pause] یا بَیل گاڑی؟ [sighs]', 'Net hai ya bail gaari?', 0.64, 0.88],
  ['V07', 'player rejoins', '[surprised] آ گئے واپَس؟ [chuckles] ہَم سَمجھے بھاگ گئے!', 'Aa gaye wapas? Hum samjhe bhaag gaye!', 0.38, 0.85],
  ['V08', 'game starts', '[excited] چَلو بھئی! [shouting] قَبضَہ شُروع!', 'Chalo bhai! Qabza shuru!', 0.26, 0.76],

  // Turns and dice
  ['V09', 'your turn', '[shouting] اُٹھو! [excited] تُمہاری باری ہے!', 'Utho! Tumhari baari hai!', 0.34, 0.79],
  ['V10', 'your turn', '[sarcastic] پانسَہ پھینکو... [short pause] فَلسَفَہ نَہیں!', 'Paansa phenko, falsafa nahi!', 0.46, 0.87],
  ['V11', 'player too slow', '[tired] سو گئے کیا؟ [short pause] [softly] چائے بھِجواؤں؟', 'So gaye kya? Chai bhijwaun?', 0.62, 0.88],
  ['V12', 'big roll', '[gasps] اوئے ہوئے! [excited] کیا ہاتھ ہے!', 'Oye hoye! Kya haath hai!', 0.24, 0.8],
  ['V13', 'tiny roll', '[tired] بَس؟ [long pause] اِتنا سا؟', 'Bas? Itna sa?', 0.7, 0.9],

  // Buying and building
  ['V14', 'bought a place', '[happy] مُبارَک ہو! [mischievously] اَب قِسطیں بھی بھَرو! [chuckles]', 'Mubarak ho! Ab qistein bhi bharo!', 0.38, 0.85],
  ['V15', 'bought a place', '[excited] رَجِسٹری پَکّی! [curious] مِٹھائی کِدھَر ہے؟', 'Registry pakki! Mithai kidhar hai?', 0.34, 0.83],
  ['V16', 'cannot afford it', '[sighs] جیب خالی... [sarcastic] شَوق نَوابی!', 'Jaib khaali, shauq nawabi!', 0.5, 0.88],
  ['V17', 'skipped buying', '[mischievously] ڈَر گئے؟ [chuckles] چَلو، کوئی بات نَہیں!', 'Dar gaye? Chalo, koi baat nahi!', 0.42, 0.86],
  ['V21', 'upgraded a place', '[excited] ایک مَنزِل اَور! [laughs] پَڑوسی جَل گئے!', 'Ek manzil aur! Parosi jal gaye!', 0.3, 0.82],
  ['V22', 'owns a whole city', '[dramatically] پُورا شَہَر تُمہارا! [shouting] سَلام سیٹھ!', 'Poora shehar tumhara! Salaam Seth!', 0.32, 0.79],

  // Rent
  ['V18', 'pay rent', '[angry] کِرایَہ نِکالو! [sarcastic] بَہانَہ نَہیں!', 'Kiraya nikalo, bahana nahi!', 0.4, 0.83],
  ['V19', 'huge rent', '[gasps] ہائے! [crying] بَٹوا رو پَڑا!', 'Haaye! Batwa ro para!', 0.28, 0.82],
  ['V20', 'received rent', '[happy] بَیٹھے بِٹھائے پَیسے! [laughs] واہ!', 'Baithe bithaye paise! Wah!', 0.3, 0.84],

  // Trades
  ['V23', 'trade offer', '[jumping in] رُکو رُکو! [dramatically] سَودا آیا ہے!', 'Ruko ruko! Sauda aaya hai!', 0.36, 0.81],
  ['V24', 'trade accepted', '[happy] ڈَن! ہاتھ مِلاؤ... [whispers] اُنگلِیاں گِن لو!', 'Done! Haath milao, ungliyan gin lo!', 0.4, 0.86],
  ['V25', 'trade refused', '[sarcastic] نَہ جی نَہ! [laughs] مُنہ دھو کے آؤ!', 'Na ji na! Munh dho ke aao!', 0.36, 0.85],
  ['V26', 'trade timed out', '[tired] [slowly] اِتنی دیر میں تو... [sighs] پلاٹ مِہنگا ہو گَیا!', 'Itni der mein to plot mehnga ho gaya!', 0.6, 0.88],
  ['V27', 'trade limit reached', '[tired] بَس! [short pause] آج کی دُکان بَند!', 'Bas! Aaj ki dukaan band!', 0.66, 0.88],

  // Qabza
  ['V28', 'Qabza starts', '[deep voice] قَبضَہ! [long pause] [dramatically] اَب یِہ جَگَہ ہَماری!', 'Qabza! Ab yeh jagah hamari!', 0.48, 0.84],
  ['V29', 'Qabza wins', '[excited] تالا توڑ دِیا! [mischievously] کام ہو گَیا! [laughs]', 'Taala tor diya! Kaam ho gaya!', 0.3, 0.82],
  ['V30', 'Qabza fails', '[angry] پَکّی رَجِسٹری تھی! [shouting] نِکلو یَہاں سے!', 'Pakki registry thi! Niklo yahan se!', 0.36, 0.77],

  // Special tiles
  ['V31', 'Police Naka', '[deep voice] گاڑی سائیڈ پہ لَگاؤ! [short pause] کاغَذ دِکھاؤ!', 'Gaari side pe lagao! Kaghaz dikhao!', 0.58, 0.85],
  ['V32', 'Naka cleared', '[softly] ہو گَیا، ہو گَیا! [tired] جاؤ، شاباش!', 'Ho gaya, ho gaya! Jao, shabash!', 0.6, 0.88],
  ['V33', 'load shedding starts', '[sighs] لو! [short pause] [tired] بَتّی گَئی!', 'Lo! Batti gayi!', 0.68, 0.9],
  ['V34', 'load shedding ends', '[excited] آ گَئی! آ گَئی! [shouting] بَتّی آ گَئی!', 'Aa gayi! Aa gayi! Batti aa gayi!', 0.22, 0.76],
  ['V35', 'Rishta Aunty', '[elderly voice] [warmly] بیٹا... [curious] تَنخواہ کِتنی ہے؟', 'Beta, tankhwah kitni hai?', 0.44, 0.74],
  ['V36', 'Committee', '[dramatically] کَمیٹی نِکَل آئی! [pause] [whispers] کِس کی؟', 'Committee nikal aayi! Kis ki?', 0.44, 0.84],
  ['V37', 'Chai Dhaba', '[shouting] ایک کَڑَک چائے! [happy] مَلائی مار کے!', 'Ek karak chai! Malai maar ke!', 0.34, 0.78],

  // Endgame
  ['V38', 'nearly broke', '[sarcastic] پَیسے خَتَم! [mischievously] اَب کیا بیچو گے؟', 'Paise khatam! Ab kya becho ge?', 0.42, 0.86],
  ['V39', 'bankrupt', '[dramatically] [slowly] دِیوالِیَہ! [pause] [sighs] چَلو، بَرتَن دھوؤ!', 'Diwaliya! Chalo, bartan dhoo!', 0.5, 0.86],
  ['V40', 'five minutes left', '[breathless] پانچ مِنَٹ باقی! [shouting] جَلدی کَماؤ!', 'Paanch minute baqi! Jaldi kamao!', 0.3, 0.77],
  ['V41', 'winner', '[dramatically] یِہ ہے... اَصلی سیٹھ! [excited] تالِیاں! [clapping]', 'Yeh hai asli Seth! Taliyan!', 0.3, 0.81],
  ['V42', 'paused', '[deep voice] وَقفَہ! [short pause] [whispers] کوئی ہِلے گا نَہیں!', 'Waqfa! Koi hile ga nahi!', 0.52, 0.86],

  // Lahore
  ['L1', 'enter Lahore', '[excited] [shouting] لَہور لَہور اے!', 'Lahore Lahore aye!', 0.26, 0.77],
  ['L2', 'Lahore', '[happy] پِہلے کھانا... [laughs] پھِر کِرایَہ!', 'Pehle khana, phir kiraya!', 0.36, 0.86],
  ['L3', 'Lahore', '[warmly] سیدھا جا کے... [pause] [nervous] بَس کِسی سے پُوچھ لینا!', 'Seedha ja ke, bas kisi se pooch lena!', 0.46, 0.87],
  ['L4', 'Lahore', '[surprised] بھُوک لَگی ہے؟ [sarcastic] ابھی تو ناشتَہ کِیا تھا!', 'Bhook lagi hai? Abhi to nashta kiya tha!', 0.4, 0.86],
  ['E1', 'nihari cart tapped 5 times', '[angry] نِہاری والے کو مَت چھیڑو! [whispers] وہ مَصروف ہے!', 'Nihari wale ko mat chhero! Woh masroof hai!', 0.34, 0.82],
  ['E2', 'smog', '[softly] یِہ دُھند نَہیں... [short pause] [sarcastic] ماحول ہے!', 'Yeh dhund nahi, mahaul hai!', 0.56, 0.88],

  // Karachi
  ['K1', 'enter Karachi', '[excited] کَراچی آ گئے! [whispers] موبائل سَنبھال کے!', 'Karachi aa gaye! Mobile sambhal ke!', 0.36, 0.84],
  ['K2', 'Karachi', '[angry] بِریانی میں آلُو ہوگا! [short pause] بَحَث خَتَم!', 'Biryani mein aloo hoga! Behes khatam!', 0.44, 0.84],
  ['K3', 'Karachi', '[warmly] بھائی... [excited] سین آن ہے!', 'Bhai, scene on hai!', 0.32, 0.84],
  ['K4', 'Karachi', '[curious] نَلکے میں پانی نَہیں؟ [sarcastic] سَمُندَر ہے نا!', 'Nalke mein pani nahi? Samundar hai na!', 0.46, 0.87],
  ['E3', 'double 1 in Karachi', '[shouting] بارِش ہو گَئی! [breathless] گاڑی نَہیں، کَشتی نِکالو!', 'Barish ho gayi! Gaari nahi, kashti nikalo!', 0.26, 0.77],
  ['E4', 'sea swiped', '[gasps] آرام سے! [angry] کَپڑے نَئے ہَیں!', 'Aaram se! Kapray naye hain!', 0.32, 0.83],

  // Faisalabad: jugat needs a straight face, then the punch
  ['F1', 'enter Faisalabad', '[excited] فَیصَل آباد! [mischievously] یَہاں ہَوا بھی جُگَت مارتی ہے!', 'Faisalabad! Yahan hawa bhi jugat maarti hai!', 0.34, 0.84],
  ['F2', 'jugat', '[tired] گاڑی اِتنی سُست... [short pause] [laughs] پِیچھے گھونگا ہارن دے رَہا ہے!', 'Gaari itni sust, peeche ghonga horn de raha hai!', 0.44, 0.86],
  ['F3', 'jugat', '[sad] تیرا بَٹوا دیکھ کے... [short pause] [chuckles] اے ٹی ایم رو پَڑا!', 'Tera batwa dekh ke ATM ro para!', 0.46, 0.86],
  ['F4', 'jugat', '[surprised] اِتنا چھوٹا پلاٹ؟ [sarcastic] مُرغی بھی کِرایَہ نَہ دے!', 'Itna chhota plot? Murghi bhi kiraya na de!', 0.4, 0.85],
  ['E5', 'jugat battle', '[sarcastic] شَکَل ایسی... [short pause] [laughs harder] جَیسے بِجلی کا بِل آیا ہو!', 'Shakal aisi jaise bijli ka bill aaya ho!', 0.38, 0.84],
  ['E6', 'Ghanta Ghar tapped 8 times', '[tired] آٹھ بار چھیڑا؟ [dramatically] لو، گھَنٹَہ گھَر ناراض!', 'Aath baar chhera? Lo, Ghanta Ghar naraz!', 0.48, 0.86],

  // Multan
  ['M1', 'enter Multan', '[warmly] مُلتان! [breathless] سایَہ ڈھُونڈو، سائیں!', 'Multan! Saya dhoondo, saien!', 0.36, 0.86],
  ['M2', 'Multan', '[exhales] گَرمی اِتنی کِہ... [surprised] اَنڈا خُود فَرائی ہو گَیا!', 'Garmi itni ke anda khud fry ho gaya!', 0.42, 0.86],
  ['M3', 'Multan', '[warmly] سوہَن حَلوَہ کھاؤ... [chuckles] دانت بَعد میں گِننا!', 'Sohan halwa khao, daant baad mein ginna!', 0.42, 0.87],
  ['M4', 'Multan', '[happy] آم مِیٹھے... [sighs] کِرایَہ کَڑوا!', 'Aam meethe, kiraya karwa!', 0.5, 0.88],
  ['E7', 'sun tapped 3 times', '[nervous] سُورَج کو مَت چھیڑو! [whispers] پِہلے ہی غُصّے میں ہے!', 'Suraj ko mat chhero! Pehle hi ghusse mein hai!', 0.38, 0.85],
  ['E8', 'mango tree held', '[angry] آم چُرایا؟ [short pause] [sarcastic] گُٹھلی واپَس کَرو!', 'Aam churaya? Guthli wapas karo!', 0.42, 0.85],

  // Islamabad: quiet and official
  ['I1', 'enter Islamabad', '[whispers] اِسلام آباد! آہِستَہ بولو... [softly] دَرَخت سو رَہے ہَیں!', 'Islamabad! Ahista bolo, darakht so rahe hain!', 0.62, 0.9],
  ['I2', 'Islamabad', '[curious] اِیف سیوَن یا جی سیوَن؟ [sighs] کِسی کو نَہیں پَتا!', 'F-7 ya G-7? Kisi ko nahi pata!', 0.52, 0.88],
  ['I3', 'Islamabad', '[tired] [slowly] فائِل آگے گَئی ہے... [short pause] کام نَہیں!', 'File aage gayi hai, kaam nahi!', 0.72, 0.9],
  ['I4', 'Islamabad', '[surprised] رات کے دَس بَجے؟ [tired] شَہَر بَند!', 'Raat ke das baje? Shehar band!', 0.56, 0.88],
  ['E9', 'wild boars cross', '[breathless] ہَٹو ہَٹو! [dramatically] مَرگَلَّہ کے اَصلی مالِک آ گئے!', 'Hato hato! Margalla ke asli malik aa gaye!', 0.3, 0.81],
  ['E10', 'protocol motorcade', '[deep voice] رُک جاؤ! [tired] پروٹوکول گُزَر رَہا ہے!', 'Ruk jao! Protocol guzar raha hai!', 0.56, 0.86],
];

export const LINES: VoiceLine[] = rows.map(([id, when, say, roman, stability, similarity]) => ({
  id,
  when,
  say,
  roman,
  stability,
  similarity,
}));

export const lineById = new Map(LINES.map((line) => [line.id, line]));

/** Subtitle text: the spoken line without its delivery tags. */
export const plainUrdu = (line: VoiceLine): string =>
  line.say.replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
