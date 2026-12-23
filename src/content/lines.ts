/**
 * Every spoken line in PAKOPLY, with its own delivery settings.
 *
 * `say` is the exact text sent to Eleven v4. Mood and pace come from the tags
 * in square brackets, because v4 has no speed or style setting.
 * `stability`: low is wild and varied, high is steady and dry.
 * `similarity`: high stays close to the voice. Shouted lines sit lower so the
 * voice does not strain.
 * No pause tags and no trailing dots: the game is fast, so the joke lands at once.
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
  ['V01', 'room opens', '[excited] [shouting] آؤ جی آؤ! اِنٹری مُفت، [laughs] کِرایَہ بَعد میں!', 'Aao ji aao! Entry muft, kiraya baad mein!', 0.26, 0.77],
  ['V02', 'host joins', '[mischievously] لو جی، کُرسی مِل گَئی! [laughs] اَب کُرسی چھوڑے گا کَون!', 'Lo ji, kursi mil gayi! Ab kursi chhorega kaun!', 0.4, 0.86],
  ['V03', 'player joins', '[mischievously] ایک اَور بَکرا آ گَیا! [laughs] چھُری تیز کَرو!', 'Ek aur bakra aa gaya! Chhuri tez karo!', 0.34, 0.85],
  ['V04', 'player joins', '[shouting] آگے ہو جاؤ بھئی! [laughs] پِیچھے پُورا خاندان کھَڑا ہے!', 'Aage ho jao bhai! Peeche poora khandan khara hai!', 0.26, 0.77],
  ['V05', 'joined from another network', '[sarcastic] پَڑوسی کا وائی فائی؟ [laughs] شَرَم کَرو، گھَر والے پہ آؤ!', 'Parosi ka Wi-Fi? Sharam karo, ghar wale pe aao!', 0.4, 0.86],
  ['V06', 'bad ping', '[sarcastic] یِہ نیٹ ہے یا نانی کی سِلائی مَشین؟ [laughs]', 'Yeh net hai ya nani ki silai machine?', 0.4, 0.86],
  ['V07', 'player rejoins', '[surprised] آ گئے واپَس؟ [laughs] ہَم نے تو حِصّے بھی بانٹ لِیے تھے!', 'Aa gaye wapas? Hum ne to hissay bhi baant liye thay!', 0.34, 0.85],
  ['V08', 'game starts', '[excited] چَلو بھئی! [shouting] رِشتے داری خَتَم، قَبضَہ شُروع!', 'Chalo bhai! Rishtedari khatam, qabza shuru!', 0.26, 0.77],

  // Turns and dice
  ['V09', 'your turn', '[shouting] اُٹھو نَواب صاحَب! [excited] تُمہاری باری ہے!', 'Utho Nawab sahab! Tumhari baari hai!', 0.26, 0.77],
  ['V10', 'your turn', '[sarcastic] پانسَہ پھینکو، [laughs] اَچار نَہ ڈالو!', 'Paansa phenko, achaar na daalo!', 0.34, 0.85],
  ['V11', 'player too slow', '[sarcastic] سو گئے کیا؟ [laughs] تَکیَہ بھِجواؤں یا ڈاکٹَر؟', 'So gaye kya? Takiya bhijwaun ya doctor?', 0.4, 0.86],
  ['V12', 'big roll', '[gasps] اوئے ہوئے! [excited] ہاتھ ہے یا جِن؟', 'Oye hoye! Haath hai ya jinn?', 0.3, 0.82],
  ['V13', 'tiny roll', '[laughs] بَس؟ [sarcastic] اِتنا تو میری دادی چَل لیتی ہے!', 'Bas? Itna to meri dadi chal leti hai!', 0.34, 0.85],

  // Buying and building
  ['V14', 'bought a place', '[happy] مُبارَک ہو! [laughs] اَب دَس سال قِسطیں بھَرو!', 'Mubarak ho! Ab das saal qistein bharo!', 0.3, 0.82],
  ['V15', 'bought a place', '[excited] رَجِسٹری پَکّی! [mischievously] پَٹواری کا چائے پانی؟', 'Registry pakki! Patwari ka chai pani?', 0.34, 0.85],
  ['V16', 'cannot afford it', '[laughs] جیب میں ٹافی کے پَیسے نَہیں، [sarcastic] شَوق بَنگلے کا!', 'Jaib mein toffee ke paise nahi, shauq bangle ka!', 0.34, 0.85],
  ['V17', 'skipped buying', '[mischievously] ڈَر گئے؟ [laughs] اَمّی سے پُوچھ کے آنا!', 'Dar gaye? Ammi se pooch ke aana!', 0.34, 0.85],
  ['V21', 'upgraded a place', '[excited] ایک مَنزِل اَور! [laughs] پَڑوسی کی دھُوپ بَند!', 'Ek manzil aur! Parosi ki dhoop band!', 0.3, 0.82],
  ['V22', 'owns a whole city', '[dramatically] پُورا شَہَر تُمہارا! [shouting] سیٹھ جی، ایک سیلفی!', 'Poora shehar tumhara! Seth ji, ek selfie!', 0.3, 0.82],

  // Rent
  ['V18', 'pay rent', '[angry] کِرایَہ نِکالو! [sarcastic] پھُوپھو والا بَہانَہ نَہیں چَلے گا!', 'Kiraya nikalo! Phuppho wala bahana nahi chalega!', 0.32, 0.79],
  ['V19', 'huge rent', '[gasps] ہائے! [crying] بَٹوا آئی سی یُو میں ہے!', 'Haaye! Batwa ICU mein hai!', 0.3, 0.82],
  ['V20', 'received rent', '[laughs] بَیٹھے بِٹھائے پَیسے! [excited] کام کَریں دُشمَن!', 'Baithe bithaye paise! Kaam karein dushman!', 0.3, 0.82],

  // Trades
  ['V23', 'trade offer', '[shouting] رُکو رُکو! سَودا آیا ہے، [mischievously] چُونا لَگنے والا ہے!', 'Ruko ruko! Sauda aaya hai, choona lagne wala hai!', 0.3, 0.82],
  ['V24', 'trade accepted', '[happy] ڈَن! ہاتھ مِلاؤ، [laughs] پھِر اُنگلِیاں گِن لینا!', 'Done! Haath milao, phir ungliyan gin lena!', 0.34, 0.85],
  ['V25', 'trade refused', '[sarcastic] نَہ جی نَہ! [laughs] یِہ ریٹ اَپنے پھُوپھا کو دینا!', 'Na ji na! Yeh rate apne phuppha ko dena!', 0.34, 0.85],
  ['V26', 'trade timed out', '[sarcastic] اِتنی دیر میں تو میرا پوتا پلاٹ لے چُکا ہوتا! [laughs]', 'Itni der mein to mera pota plot le chuka hota!', 0.4, 0.86],
  ['V27', 'trade limit reached', '[laughs] بَس کَرو! [angry] مَنڈی سَمَجھ رَکھی ہے کیا؟ دُکان بَند!', 'Bas karo! Mandi samajh rakhi hai kya? Dukaan band!', 0.32, 0.79],

  ['V46', 'auction opens', '[shouting] آؤ جی آؤ، بولی لَگاؤ! [laughs] بیوی سے پُوچھ کے مَت آنا!', 'Aao ji aao, boli lagao! Biwi se pooch ke mat aana!', 0.28, 0.8],
  ['V47', 'auction almost over', '[excited] ایک! دو! [shouting] جَلدی بولو، ہَتھوڑا بھاری ہے!', 'Aik! Do! Jaldi bolo, hathora bhaari hai!', 0.28, 0.8],
  ['V48', 'auction sold', '[shouting] بِک گَیا! [laughs] اَب پَچھتانا گھَر جا کے!', 'Bik gaya! Ab pachtana ghar ja ke!', 0.28, 0.8],
  ['V49', 'auction without a bid', '[sarcastic] کوئی نَہیں؟ [laughs] یِہ پلاٹ تو مَچھَّر بھی مُفت میں نَہ لے!', 'Koi nahi? Yeh plot to machhar bhi muft mein na le!', 0.36, 0.86],
  ['V50', 'money offered for a place', '[mischievously] پَیسے پَکڑو، جَگَہ چھوڑو! [laughs] نَہ کَرو گے تو پَچھتاؤ گے!', 'Paise pakro, jagah chhoro! Na karo ge to pachtao ge!', 0.34, 0.85],
  ['V51', 'very high bid', '[gasps] اوہو! [excited] اِتنے پَیسے؟ [laughs] دُکان بیچ دی کیا؟', 'Oho! Itne paise? Dukaan bech di kya?', 0.3, 0.82],

  // Qabza
  ['V28', 'Qabza starts', '[deep voice] قَبضَہ! [dramatically] اَب یِہ جَگَہ ہَماری!', 'Qabza! Ab yeh jagah hamari!', 0.48, 0.84],
  ['V29', 'Qabza wins', '[excited] تالا توڑ دِیا! [laughs] چاچا، چارپائی باہَر!', 'Taala tor diya! Chacha, charpai bahar!', 0.3, 0.82],
  ['V30', 'Qabza fails', '[angry] پَکّی رَجِسٹری تھی! [laughs] آئے تھے قَبضَہ کَرنے، چَپَّل چھوڑ گئے!', 'Pakki registry thi! Aaye thay qabza karne, chappal chhor gaye!', 0.32, 0.79],

  // Special tiles
  ['V31', 'Police Naka', '[deep voice] گاڑی سائیڈ پہ لَگاؤ! [sarcastic] یِہ ہیلمِٹ ہے یا پَتیلا؟', 'Gaari side pe lagao! Yeh helmet hai ya pateela?', 0.42, 0.84],
  ['V32', 'Naka cleared', '[laughs] جاؤ جاؤ! [happy] آج صاحَب کا مُوڈ اَچھا ہے!', 'Jao jao! Aaj sahab ka mood achha hai!', 0.34, 0.85],
  ['V43', 'held at the Naka', '[excited] [shouting] جَنَرَل عاصِم مُنِیر! [happy] میری جِند، میری جان!', 'General Asim Munir! Meri jind, meri jaan!', 0.3, 0.82],
  ['V33', 'load shedding starts', '[shouting] لو، بَتّی گَئی! [sarcastic] بِل پھِر بھی پُورا آئے گا!', 'Lo, batti gayi! Bill phir bhi poora aayega!', 0.4, 0.86],
  ['V34', 'load shedding ends', '[excited] آ گَئی، آ گَئی! [shouting] جَلدی موٹَر چَلاؤ!', 'Aa gayi, aa gayi! Jaldi motor chalao!', 0.26, 0.77],
  ['V35', 'Rishta Aunty', '[elderly voice] بیٹا، تَنخواہ کِتنی ہے؟ [mischievously] اَور گھَر اَپنا ہے نا؟', 'Beta, tankhwah kitni hai? Aur ghar apna hai na?', 0.44, 0.74],
  ['V36', 'Committee', '[excited] کَمیٹی نِکَل آئی! [laughs] باجی پَیسے لے کے بھاگی نَہیں!', 'Committee nikal aayi! Baji paise le ke bhaagi nahi!', 0.3, 0.82],
  ['V44', 'the wheel spins', '[terrified] [trembling voice] بھائی روک دے! [screaming] بھائی روک دے، اُلٹی آ رَہی ہے!', 'Bhai rok de! Bhai rok de, ulti aa rahi hai!', 0.24, 0.8],
  ['V45', 'rents go up', '[gasps] مِہنگائی آ گَئی! [laughs] اَب کِرایَہ سُن کے رونا مَت!', 'Mehngai aa gayi! Ab kiraya sun ke rona mat!', 0.32, 0.84],
  ['V37', 'Chai Dhaba', '[shouting] ایک کَڑَک چائے! [laughs] کِسی کے کھاتے میں لِکھ دو!', 'Ek karak chai! Kisi ke khaate mein likh do!', 0.3, 0.82],

  // Endgame
  ['V38', 'nearly broke', '[sarcastic] پَیسے خَتَم! [laughs] اَب اَمّی کا ڈِنَر سیٹ بیچو گے؟', 'Paise khatam! Ab ammi ka dinner set becho ge?', 0.34, 0.85],
  ['V39', 'bankrupt', '[dramatically] دِیوالِیَہ! [laughs] کَل سیٹھ تھے، آج بَرتَن دھوؤ!', 'Diwaliya! Kal Seth thay, aaj bartan dho!', 0.42, 0.84],
  ['V40', 'five minutes left', '[shouting] پانچ مِنَٹ باقی! [laughs] جو لُوٹنا ہے، لُوٹ لو!', 'Paanch minute baqi! Jo lootna hai, loot lo!', 0.26, 0.77],
  ['V41', 'winner', '[shouting] یِہ ہے اَصلی سیٹھ! [laughs] باقی سَب کِرائے دار!', 'Yeh hai asli Seth! Baqi sab kirayedar!', 0.26, 0.77],
  ['V42', 'paused', '[deep voice] وَقفَہ! [mischievously] جو ہِلا، بَرتَن دھوئے گا!', 'Waqfa! Jo hila, bartan dhoega!', 0.42, 0.84],

  // Lahore
  ['L1', 'enter Lahore', '[excited] [shouting] لَہور لَہور اے! [laughs] باقی سَب پارکِنگ اے!', 'Lahore Lahore ae! Baqi sab parking ae!', 0.26, 0.77],
  ['L2', 'Lahore', '[happy] پِہلے نِہاری، پھِر پائے، [laughs] پھِر کِرایَہ!', 'Pehle nihari, phir paaye, phir kiraya!', 0.3, 0.82],
  ['L3', 'Lahore', '[mischievously] سیدھا جا کے اُلٹے ہاتھ، [laughs] راستَہ مُجھے بھی نَہیں پَتا!', 'Seedha ja ke ulte haath, rasta mujhe bhi nahi pata!', 0.34, 0.85],
  ['L4', 'Lahore', '[surprised] بھُوک لَگی ہے؟ [laughs] ابھی تو تین ناشتے کِیے تھے!', 'Bhook lagi hai? Abhi to teen nashtay kiye thay!', 0.34, 0.85],
  ['E1', 'nihari cart tapped 5 times', '[angry] نِہاری والے کو مَت چھیڑو! [laughs] وہ کَڑچھا لے کے آ رَہا ہے!', 'Nihari wale ko mat chhero! Woh karchha le ke aa raha hai!', 0.32, 0.79],
  ['E2', 'smog', '[sarcastic] یِہ دُھند نَہیں، [laughs] لَہور کا فِلٹَر ہے!', 'Yeh dhund nahi, Lahore ka filter hai!', 0.4, 0.86],

  // Karachi
  ['K1', 'enter Karachi', '[excited] کَراچی آ گئے! [whispers] موبائل جُراب میں ڈال لو!', 'Karachi aa gaye! Mobile juraab mein daal lo!', 0.34, 0.85],
  ['K2', 'Karachi', '[angry] بِریانی میں آلُو ہوگا! [shouting] جِسے مَسئَلَہ ہے، باہَر جائے!', 'Biryani mein aloo hoga! Jise masla hai, bahar jaye!', 0.32, 0.79],
  ['K3', 'Karachi', '[excited] بھائی، سین آن ہے! [laughs] چھَت پہ بھی جَگَہ ہے!', 'Bhai, scene on hai! Chhat pe bhi jagah hai!', 0.3, 0.82],
  ['K4', 'Karachi', '[sarcastic] نَلکے میں پانی نَہیں؟ [laughs] سَمُندَر تو مُفت ہے!', 'Nalke mein pani nahi? Samundar to muft hai!', 0.4, 0.86],
  ['E3', 'double 1 in Karachi', '[shouting] بارِش ہو گَئی! [laughs] گاڑی چھوڑو، ٹَب نِکالو!', 'Barish ho gayi! Gaari chhoro, tub nikalo!', 0.26, 0.77],
  ['E4', 'sea swiped', '[gasps] ہائے میرے کَپڑے! [laughs] شادی پہ جانا تھا!', 'Haaye mere kapray! Shadi pe jana tha!', 0.3, 0.82],

  // Faisalabad: jugat needs a straight face, then the punch
  ['F1', 'enter Faisalabad', '[excited] فَیصَل آباد! [laughs] یَہاں مُرغا بھی جُگَت مارتا ہے!', 'Faisalabad! Yahan murgha bhi jugat maarta hai!', 0.3, 0.82],
  ['F2', 'jugat', '[sarcastic] گاڑی اِتنی سُست ہے، [laughs] پِیچھے گھونگا ہارن دے رَہا ہے!', 'Gaari itni sust hai, peeche ghonga horn de raha hai!', 0.4, 0.86],
  ['F3', 'jugat', '[laughs] تیرا بَٹوا دیکھ کے اے ٹی ایم نے چَندَہ دے دِیا!', 'Tera batwa dekh ke ATM ne chanda de diya!', 0.34, 0.85],
  ['F4', 'jugat', '[sarcastic] اِتنا چھوٹا پلاٹ؟ [laughs] مَچھَّر بھی کَروَٹ نَہ لے سَکے!', 'Itna chhota plot? Machhar bhi karwat na le sake!', 0.4, 0.86],
  ['E5', 'jugat battle', '[laughs] شَکَل ایسی جَیسے شَناختی کارڈ کی فوٹو زِندَہ ہو گَئی ہو!', 'Shakal aisi jaise shanakhti card ki photo zinda ho gayi ho!', 0.34, 0.85],
  ['E6', 'Ghanta Ghar tapped 8 times', '[shouting] آٹھ بار چھیڑا؟ [laughs] لو، گھَنٹے کا میٹَر گھُوم گَیا!', 'Aath baar chhera? Lo, ghante ka meter ghoom gaya!', 0.26, 0.77],

  // Multan
  ['M1', 'enter Multan', '[breathless] مُلتان آ گَیا سائیں! [laughs] پَنکھا نَہیں، فَرِج میں بَیٹھو!', 'Multan aa gaya saien! Pankha nahi, fridge mein baitho!', 0.3, 0.82],
  ['M2', 'Multan', '[breathless] گَرمی اِتنی کِہ [laughs] مُرغی نے سیدھا آملیٹ دِیا!', 'Garmi itni ke murghi ne seedha omelette diya!', 0.34, 0.85],
  ['M3', 'Multan', '[happy] سوہَن حَلوَہ کھاؤ! [laughs] دانت ہَم سَنبھال لیں گے!', 'Sohan halwa khao! Daant hum sambhal lenge!', 0.3, 0.82],
  ['M4', 'Multan', '[happy] آم مِیٹھے ہَیں سائیں، [laughs] کِرایَہ نیم کا ہے!', 'Aam meethe hain saien, kiraya neem ka hai!', 0.34, 0.85],
  ['E7', 'sun tapped 3 times', '[nervous] سُورَج کو مَت چھیڑو! [laughs] وہ پِہلے ہی ہَم پہ جَلتا ہے!', 'Suraj ko mat chhero! Woh pehle hi hum pe jalta hai!', 0.34, 0.85],
  ['E8', 'mango tree held', '[shouting] آم چُرایا؟ [mischievously] لو سَو رُپے، اَبّا کو مَت بَتانا!', 'Aam churaya? Lo sau rupay, abba ko mat batana!', 0.34, 0.85],

  // Islamabad: quiet and official
  ['I1', 'enter Islamabad', '[whispers] اِسلام آباد آ گَیا! [mischievously] ہارن مَت دو، فائِلیں جاگ جائیں گی!', 'Islamabad aa gaya! Horn mat do, filein jaag jayengi!', 0.46, 0.89],
  ['I2', 'Islamabad', '[curious] یِہ بَندَر ہے یا اَفسَر؟ [laughs] دونوں کُچھ واپَس نَہیں کَرتے!', 'Yeh bandar hai ya afsar? Dono kuch wapas nahi karte!', 0.4, 0.86],
  ['I3', 'Islamabad', '[sarcastic] فائِل آگے گَئی ہے، [laughs] اَفسَر پِیچھے چائے پہ ہے!', 'File aage gayi hai, afsar peeche chai pe hai!', 0.4, 0.86],
  ['I4', 'Islamabad', '[surprised] رات کے نَو بَجے؟ [laughs] یَہاں تو سِگنَل بھی سو گَیا!', 'Raat ke nau baje? Yahan to signal bhi so gaya!', 0.34, 0.85],
  ['E9', 'wild boars cross', '[breathless] ہَٹو ہَٹو! [laughs] اَصلی وی آئی پی آ گئے!', 'Hato hato! Asli VIP aa gaye!', 0.3, 0.82],
  ['E10', 'protocol motorcade', '[deep voice] رُک جاؤ! [sarcastic] صاحَب سَموسے لینے نِکلے ہَیں!', 'Ruk jao! Sahab samosay lene nikle hain!', 0.42, 0.84],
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
