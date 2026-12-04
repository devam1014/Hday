
/**
 * ==============================================================================
 * CINEMATIC BIRTHDAY SURPRISE — CENTRALIZED CONFIGURATION SYSTEM
 * ==============================================================================
 * This is the SINGLE SOURCE OF TRUTH where all personal messages, dates, times,
 * images, videos, passwords, hints, and music settings are managed.
 *
 * ORGANIZED IN THE EXACT ORDER VISITORS EXPERIENCE THE WEBSITE:
 * 1. Opening Page / Cover Page
 * 2. First Countdown (Timer 1)
 * 3. Second Countdown (Timer 2)
 * 4. Fireworks & Reveal Message
 * 5. Main Birthday Page (13 Sections, Message Letter, Scratch Card, Clip Button)
 * 6. Sad Gallery (One folder: public/sad/ for both images & videos)
 * 7. Happy Gallery (One folder: public/happy/ for both images & videos)
 * 8. Password & Hint Settings (Single source of truth)
 * 9. Music Player & Volume Settings (Default Volume 0.60, Playlists)
 * 10. General Website & Developer Settings
 * ==============================================================================
 */

// Import default assets
import coverImg from '../cover.png';
import bgImg from '../background.png';
import sadBg from '../sad.png';
import sadCover from '../sad-cover.jpg';
import qnaBg from '../QNA-cover.png';

export const MAIN_PAGE_VIDEOS_BASE = '/video-for-main-page';

export const SECTION_VIDEO_MAP = Object.freeze({
  1: `${MAIN_PAGE_VIDEOS_BASE}/1.mp4`,
  2: `${MAIN_PAGE_VIDEOS_BASE}/2.mp4`,
  3: `${MAIN_PAGE_VIDEOS_BASE}/3.mp4`,
  4: `${MAIN_PAGE_VIDEOS_BASE}/4.mp4`,
  5: `${MAIN_PAGE_VIDEOS_BASE}/5.mp4`,
  6: `${MAIN_PAGE_VIDEOS_BASE}/6.mp4`,
  7: `${MAIN_PAGE_VIDEOS_BASE}/7.mp4`,
  8: `${MAIN_PAGE_VIDEOS_BASE}/8.mp4`,
  9: `${MAIN_PAGE_VIDEOS_BASE}/9.mp4`,
  10: `${MAIN_PAGE_VIDEOS_BASE}/10.mp4`,
  11: `${MAIN_PAGE_VIDEOS_BASE}/11.mp4`,
  12: `${MAIN_PAGE_VIDEOS_BASE}/12.mp4`,
  13: `${MAIN_PAGE_VIDEOS_BASE}/13.mp4`,
});

export function getSectionVideoSrc(sectionId) {
  const id = Number(sectionId) || 1;
  return SECTION_VIDEO_MAP[id] || `${MAIN_PAGE_VIDEOS_BASE}/${id}.mp4`;
}

/**
 * Resolves a date and optional time in Indian Standard Time (IST, UTC+05:30).
 * Handles:
 * - parseISTTarget(dateStr, timeStr) -> e.g. ("2026-11-19", "01:30:00")
 * - parseISTTarget({ targetDate, targetTime })
 * - parseISTTarget("2026-11-19 01:30:00")
 * - parseISTTarget("2026-11-19T01:30:00+05:30")
 * - parseISTTarget(timestampInMs) or parseISTTarget(dateObj)
 * Returns UTC timestamp (milliseconds) representing that exact moment in IST.
 */
export function parseISTTarget(dateInput, timeInput) {
  if (!dateInput && !timeInput) return null;

  // Handle object input: { targetDate, targetTime } or { date, time }
  if (dateInput && typeof dateInput === 'object' && !(dateInput instanceof Date)) {
    timeInput = timeInput || dateInput.targetTime || dateInput.time;
    dateInput = dateInput.targetDate || dateInput.date;
  }

  if (typeof dateInput === 'number') return dateInput;
  if (dateInput instanceof Date) return dateInput.getTime();
  if (typeof dateInput !== 'string') return null;

  let trimmedDate = dateInput.trim();
  let trimmedTime = typeof timeInput === 'string' ? timeInput.trim() : '';

  if (!trimmedDate) return null;

  // If time is provided separately, strip any existing time from date string to avoid conflicts
  if (trimmedTime) {
    const splitMatch = trimmedDate.match(/^(\d{4}[-/]\d{1,2}[-/]\d{1,2})/);
    if (splitMatch) {
      trimmedDate = splitMatch[1];
    }
  }

  // If string already has a complete timezone indicator ('Z' or '+05:30' or '-05:00') and no separate time, parse directly
  if (!trimmedTime && (trimmedDate.includes('Z') || /[+-]\d{2}:\d{2}$/.test(trimmedDate) || /[+-]\d{4}$/.test(trimmedDate))) {
    const parsed = Date.parse(trimmedDate);
    return isNaN(parsed) ? null : parsed;
  }

  // Match YYYY-MM-DD or YYYY/MM/DD
  const dateMatch = trimmedDate.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (dateMatch) {
    const year = dateMatch[1];
    const month = dateMatch[2].padStart(2, '0');
    const day = dateMatch[3].padStart(2, '0');

    let hours = '00';
    let minutes = '00';
    let seconds = '00';

    if (trimmedTime) {
      const timeMatch = trimmedTime.match(/^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?/);
      if (timeMatch) {
        hours = timeMatch[1].padStart(2, '0');
        minutes = timeMatch[2].padStart(2, '0');
        seconds = (timeMatch[3] || '00').padStart(2, '0');
      }
    } else {
      const embeddedTimeMatch = trimmedDate.match(/[T\s](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?/);
      if (embeddedTimeMatch) {
        hours = embeddedTimeMatch[1].padStart(2, '0');
        minutes = embeddedTimeMatch[2].padStart(2, '0');
        seconds = (embeddedTimeMatch[3] || '00').padStart(2, '0');
      }
    }

    const istIsoString = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}+05:30`;
    const parsed = Date.parse(istIsoString);
    if (!isNaN(parsed)) return parsed;
  }

  // Fallback: append +05:30 to treat string as IST
  const fallback = trimmedDate.includes('T') ? `${trimmedDate}+05:30` : `${trimmedDate.replace(' ', 'T')}+05:30`;
  const fallbackParsed = Date.parse(fallback);
  if (!isNaN(fallbackParsed)) return fallbackParsed;

  const standardParsed = Date.parse(trimmedDate);
  return isNaN(standardParsed) ? null : standardParsed;
}

// Export aliases so any spelling/import variation (e.g. parseISSTarget) works seamlessly
export const parseISSTarget = parseISTTarget;

export const BIRTHDAY_CONFIG = {
  // ============================================================================
  // 1. OPENING PAGE & COVER CONTENT
  // ============================================================================
  cover: {
    // Atmospheric cover background image
    backgroundImage: coverImg,

    // Header badge at top of cover page
    pillBadge: "✨ A Moment in Time ✨",

    // Main poetic titles on cover
    heading: "Written in the Stars",
    subtitle: "A silent wish traveling through the twilight sky",

    // Waiting state text (shown when targetDate is null / countdown not yet active)
    waitingState: {
      title: "Counting Down Soon",
      message: "The universe is preparing something truly magical for your special day...",
      hint: "Set the target birthday date in src/config.js to activate the live countdown."
    }
  },

  // Recipient Name (used in titles, greetings, and cards)
  recipientName: "betu",

  // ============================================================================
  // 2. FIRST COUNTDOWN (TIMER 1 — OPENING / COVER PAGE)
  // ============================================================================
  // When this timer reaches 00:00:00:00, it automatically transitions to the Firecracker page.
  // Set in ISO format (e.g. "2026-11-20T00:00:00") or enter targetDate & targetTime below.
  // If left null, the countdown displays awaiting state without inventing fake dates.
  coverTargetDate: null,

  openingCountdown: {
    targetDate: "2026-12-05", // e.g. "2026-11-20"
    targetTime: "15:00:00", // in IST (UTC+05:30)
  },

  // Fallback target date if referencing generic property
  targetDate: null,

  // Optional: Timezone label for display (e.g. "IST", "GMT+5:30")
  timeZoneLabel: "",

  // ============================================================================
  // 3. SECOND COUNTDOWN (TIMER 2 — FIRECRACKER / ROOFTOP PAGE)
  // ============================================================================
  // When this timer reaches 00:00:00:00, it launches colorful fireworks into the sky.
  // Set in ISO format (e.g. "2026-11-20T00:01:00") or enter targetDate & targetTime below.
  // If left null, the countdown displays awaiting state without inventing fake dates.
  firecrackerTargetDate: null,

  secondCountdown: {
    targetDate: "2026-12-05", // e.g. "2026-11-20"
    targetTime: "15:15:00", // in IST (UTC+05:30)
  },

  // ============================================================================
  // 4. FIREWORKS & REVEAL MESSAGE
  // ============================================================================
  // The sparkling message formed in the sky when the floating heart button is clicked.
  // Set as an object { line1, line2 } or a string (e.g. "HAPPY BIRTHDAY").
  fireworksMessage: {
    line1: "HAPPY BIRTHDAY",
    line2: "Moonira",
  },

  // Welcome song during fireworks celebration
  fireworksAudio: "/audio/welcome.mp3",

  // ============================================================================
  // 5. MAIN BIRTHDAY PAGE – 13 SECTIONS & CONTENT
  // ============================================================================
  mainPage: {
    // Atmospheric main page background image
    backgroundImage: bgImg,

    // Hero title banner
    hero: {
      badge: "🎉 Happy Birthday!",
      title: "Happiest Birthday, Miioo!",
      subtitle: "May your heart always be as warm, radiant, and peaceful as tonight's twilight sky."
    },

    // Personal Birthday Message Card (Top Letter)
    messageCard: {
      tag: "A Letter For You",
      dateLabel: "Special Celebration",
      salutation: "Dearest Miioo,",
      paragraphs: [
        "[Your personal birthday message will appear here. Edit src/config.js to replace this placeholder with your own heartfelt words.]"
      ],
      closing: "With love and fondest wishes,",
      sender: "Forever & Always ❤️"
    },

    // Scratch-to-Reveal Image Card (Upper Right)
    scratchCard: {
      title: "A Hidden Memory",
      subtitle: "A special moment preserved just for you",
      instruction: "✨ Scratch to reveal ✨",
      imageSrc: bgImg,
      alt: "Revealed birthday memory",
      revealThreshold: 0.40,
    },

    // "Watch" Button (Directly below scratch card)
    watchButton: {
      label: "Clip for You ↗",
      sublabel: "Special Tribute Video",
      destinationType: "modal", // "modal" or "url"
      externalUrl: "",
      videoSrc: "/video1.mp4",
      modal: {
        title: "A Special Tribute For Miioo",
        subtitle: "Created with love for your birthday",
        placeholderMessage: "This is your dedicated video space. Link your video in src/config.js (under watchButton.videoSrc) to view it here in full cinematic quality!",
        buttonCloseLabel: "Close"
      }
    },

    // --------------------------------------------------------------------------
    // ALL 13 INDEPENDENTLY CONFIGURABLE SECTIONS
    // --------------------------------------------------------------------------
    // For each section, configure:
    // - title: Section heading
    // - salutation: Opening greeting (optional)
    // - paragraphs: Array of message lines (or [] for clean empty state)
    // - closing: Closing signoff (optional)
    // - sender: Sender name / signoff (optional)
    // - imageSrc: Photo path (defaults to /images-for-main-page/[id].jpg)
    // - videoSrc: Video path (defaults to /video-for-main-page/[id].mp4)
    // --------------------------------------------------------------------------
    sections: [
      {
        id: 1,
        title: "Happiest Birthday, Miioo!",
        salutation: "Dearest Miioo,",
        paragraphs: [`start kariye pela please buds peri le  and full screen mode ma open kar(f11 or fn + f11) and volumn laptop mathi bandh na karti if songs na game to and song ma dhyan na rakhti lakhyu che aema focus rakh j start karu have okkkkk..........
and this is little long tane khaso aevo time jovse vanchva so hamna time na hoy k calls chale k paper che to nai vanch half half nai maja aave badhu related che to aaakhu ek jode vanch j please and j lakhyu che a apda 2 vache nu j che so koi na hoy tyare vanch j km k m thodu j che m bav che

Happy Birthday to The girl who is not my girlfriend but more important for me, the girl I have loved most[secret - more than my gf. she doesn't know that i love her that much keep this between us aene khbr na padvi joiye]
I thought k 12 vage call karu but family frnds badha na aavta hase atle rehva didhu k kale madine kais atle na karyo
pn its your birthday yrrr
YK apde banne nana chia ghar ma atle mummy papa bhai didi dada baa badha born thaya tyar thi sathe hoy atle aemno birthday atlo khas hoy pn they are always togather but a special friend or girl friend or any bond j bahar ni duniya ma madyo hoy a bond atlo real hoy k family jevo feel that aemno birthday k aemno koi pn khas divas mne bav j khas lage che just like yours.
Mara pase kai khas nathi tane aapva mate but still just want to let you know what you mean to me what your this special day mean to me atle aa sasti site banavi che.
Tane thatu hase ne k aa navro vare vare site banave che pn just to tell you tara mate jetli banavi badhi jate manually banavi che and i am comfortable badhu j boli saku chu but yk me my mind, thoughts atle jyare face to face vaat kariye tyare mara magaj ma 10000... thoughts chalta hoy che to tane su su kav pela su kav kya thi chalu karu atle chelle kai bolatu j nathi but aavi rite shanti thi lakhi ne kai saku chu atle.....
and if tu ungh ma na hov to j vanch j k pachi tara badha msg call pati gaya hoy to j vanch j dhyan thi baki na vanchti.
I know me 24 hr nu timer hatu atle thodi curiosity hase but free hov to j vanch j ik exam chale che but thodo time kadhi le and please jo tara call nai patya to muki de half half nai maja aave atle badhu ek jode vanch j
`   
        ],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(1),
        imageSrc: "/images-for-main-page/1.jpg",
      },
      {
        id: 2,
        title: "apology",
        salutation: "Dearest Miioo,",
        paragraphs: [`First of all i want to say sorry for all the mistake i have done for all time when i have hurted you atli badhi bhulo kari che gani nai sakati but su karu yrr have thai gayi sorry na nanu please maaf kari deje..
gusso karyo che uncha avaje bolyo chu radi chu mara lidhe fucking such a bad friend but still trying to be better.
just want to say sorry for fucking everything i have done, for times i couldn't help you,for times i couldn't protect you,for not able be the person you wanted me to be
i am sorryy for being worst friend in your life really sorryy

sorry for being rude !
soorry for way i behave !!
soorrry for misunderstanding !!!
soorrryy for hurting you so many time !!!!
sooorrrryy for causing touble dar 4 divas a !!!!!
sooorrrrryy for breaking you peace and distrubing yr life !!!!!!

soooorrrryyy for everything i have done ik i have done nothing good in your life,i haven't made you feek better in fect made you feel bad, worst
you are not my girlfreind but i am so attached k i feel fucking bad when you are sad and most of su most of har time hamna thi to hu j hov chu reason taru sad gusse hovanu so sorrry for this all things i am trying not to do all this but thai jaay che aena jate j
kyare intention nato hurt karvano gusse karva no kharab feel karavano trust me never
i was trying to do everything i can to make you happy life good but i couldn't sorry i did excatly opposite

I AM REALLY SORRYY
`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(2),
        imageSrc: "/images-for-main-page/2.jpg",
      },
      {
        id: 3,
        title: "jealousy",
        salutation: "Dearest Miioo,",
        paragraphs: [`ahhann this topic generally you dont get but Navratri time a te kayu ne me yakuta ne cheeks sathe ramto ne aena sathe pic ma pout karyu and you got little not much but atleast little i fucking loved that man.
sun yrr a bas m j naturally out of knowing thai gayu tu but there are thousands things i only do with you only  you i dont like to be touchy with anyone i hate yrr loko bav ganda hoy su su touch karyu hoy  mane chid mache but aavu hu tara case ma mane feel nai thatu hu pag dabavi aapu shoes hath ma pakdu(i even hate to touch my own shoes)i will never ever do this for anyone means anyone aavu ganu badhu che yrr so relax have dhyan rakhis aavu nai thay betuu pakka promise.
but i loved this was first time you got jealous kelto khush thayo to yrrr nai kai sakto

bhai mane tara thi sikayat che me ketli vaar puchu k hu bija koi thi close thav k tara thi dur thav to taru reaction su hoy te mane m nai kayu k hu tane roku you never take fight for me that makes me sad and disappointed
i belive k jya true bond hoy tya jealousy hoy j you fight to them for them
i belived so many things but all belifes are broken...

but there is same thing on other side mane lagyu tu tu khali mara sathe call par vaat karta suve che but...
mara call kape che nai uthavti....
pela koi divas msg karya vagar nati suti....have kais sui jati ti naa ik it was very rare but now its often...
mara sathe badhu share karti ti badhu means badhu and hamna nu tane lage che 24 hr mangu chu pela to aavu natu bolti ti but kn....
mane lagyu khali mane tara hath thi khavdavti ti pn khush ne pn....
bav badhu che j tu pela mara sathe karti ti j khush sathe karva lagi che khair chhodo....
cuts my call for someone else....


i really wanted to use betu bachhu mino mioo small baby mane atlo pyar aavi rayo to but tane yaad che kyare bolayo to mara koi nickname?? tu have kais debu kon bole che ok ans last time kyare boli to(But kn have may be pyr nai aavto hoy hu pyaru nai lagto hov chhodo jabar jasti thodi karay aama ato have jene j feel karvu hoy a j kare (aa sachi ma kav chu masti ma taunt nai marto))


fights with me for complaining bhai mane tara action thi khotu lagyu to kone kv kai nathi koi mara pase tane j kais ne aene jealousy samji le ha kok time hoy but have tu m bole k tara sathe vaat share karva ma comfortable nai su kav su bolu hu

chhod mane kai nai kevu aa topic pr pachi tu kais vare vare aa topic lave che pachi tu mane kai share nai karti
hmna thi ik tu mane nai karti share have m na keti aevu kai nathi che aevu ja chats call logs joi le jaa joo pachi vadhare j nai karu huuhh...bolvu j nai kai

haaa shaadi time a 1 pic nai moklyo 1 nai and i am fucking sure that te aene moklya hase sachu boll haa nee??bol bol 🤨🤨 haa ik ans I feld bad man bav kharab lagyu 😔😔

but i am really not liking this that tu jevi mara sathe chu aevi bija koi sathe ravv to
ik selfies lagis but i dont want that anyone know you like i do never ever ever


yess i hate when you get close to someone else khush hoy k koi pn hoy nai gamtu to nai gamtu baki tane j karvu hoy a kar hu kai nai kav 😤😤(have vicharis khush kya thi aayo haa tu bav thav chu j badhu mara sathe karti ti a aena sathe pn karu chu)

kn ik how to let go...next please
`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(3),
        imageSrc: "/images-for-main-page/3.jpg",
      },
      {
        id: 4,
        title: "special feeling",
        salutation: "Dearest Miioo,",
        paragraphs: [`mane thoda time pela jyare tu shadi ma busy hati tyare realize thayu k i am still that old devam same as that old one yk hu koni vaat karu chu
its just k hu tara sathe j change thayo chu cause you are special to me
idk how to tell or make you feel special but i hope you know that you are very veryyyyyyyy special to me and i am only comfortable with you only YOU samjuuu
nana bacha jevi harkato mood kharab hovu to sav thi pela tara baju jovu hu kai kharab thay sau thi pela tari yaad aave mane
you are not girlfriend but reall yrr savar uthu tyare sui thi pela tari j vichar aave ne suta pn last though tu j hovv...ik tu kais kevi vaato kare yrr mane nai gamut aa badhu saru pn mane kevu che keva de mane
ik k mane tara jevu koi nai samjtu ne nai samje koi pn nai made tara jevu(ha tu man ma bakwas karis aevu na hoy kok nu kok pakku madse but tu dar vakhate sachi na hov let me remind you hu dar vakhate sacho hov chu okayy)
gani vaar thought aave k jyare tu nai hov tyare su karis km k tu AADAT bani  gayi chu nai rehvatu tara vagar and ik a divas aavse ik but su karu accept karva j ready nathi and ek vastu confirm che k hu aatlo open fari kyare koi sathe nai thavano its 100000% pakki baaat hai
bhai aa lakhyu have maru magaj gandu thai gayu che time jovse have thodo

i still love to be alone i dont like to speak bolvu j nai gamtu aeklu rehvu is my comfort but still in that space i only want you koi pn mtlb koi pn nai jovtu mane bas bav badhi time man thay k bas eklo rav besi rav shanti thi but still a lonely space ma I CRAVE FOR YOU ONLY YOU NANNUU
mane biju koi hoy to na game and in opposite tu hoy to khush thav saru lage mane

`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(4),
        imageSrc: "/images-for-main-page/4.jpg",
      },
      {
        id: 5,
        title: "DAILY THINGS I WANTED TO TELL....",
        salutation: "Dearest Miioo,",
        paragraphs: [`this very boring for you  may be this section have a vaato j mane aa banavu tyar this bday sudhi roj kevi hati...
4th nov == j manas pela vaat karya vagar sutu natu good night kaya vagar and if hu suta msg na karu to gusse thai ne bolti a aaje amj suva lagi (may be tara mate nrml hase but na hovu joiye taramate pn)

5th nov = same thing sui gayu vc karvo to jovi ti but i said good night as always.....

6th nov = kya din tha bhai 37 msgs me apdo divas pati gayo a 37 ma pn 3 msg tara "bhai bhai bhai" hata good mornig good night okay by hy hi hatu || 16th nov lagyu 37 was lowest but aena this gayela  divaso aaya
bro m na keti chat na kari to su thai gayu if aavu sochyu hmna to hu su j kav kai nai chhod

11th nov = 11 11 what a day kale and aaje thodi nrml vaat thai baki to bav khrb rite vaato karta  hata  khrb nai but sari pn nai i really miss yrr i want to see you hug you ik you dont want to now you dont miss me anymore ik that very well there is something you will se later on 		   this topic
	   yk kale hetvi ni atli khbr yaad aavi ne bhai su j kav ik hetvi nu kai leva deva nai but lakhta though aavo lakhi didhu

16th nov = aaje madya and you acted like its all normal bro ik have kais ketli vaar puchu su thayu su thayu  moonira chup besu ne to darpit ne vrusti pn puche but somethings are understood not made understood
and yes mane kai nai thayu moonira i am okay just want peace ✌️✌️ and ............... nothing 	that's it for today
and haa best friend thi vadhare means not gf bf but kai smjavu nai tane but for me you are 	more rest is up to you

19th nov = call karyo tu boli "tne j karvu hoy a kari devanu expect nai karvanu" something like this what is this  achanak su thayu

20th nov = bhai aaje to aevu aevu sambhdu ne hetvi ni vaato this pn aavu to hurt natu thatu yrrrr
	   tne ti yaad hoy nai but "mari ichha mari gayi vaat karvani hamesha mate"
	   me gussa ma bolyo su frnship end tu boli  "tari marji" fuck benchod

	  moonira i thought k tu mara chup thava nu samjis na k a vastu laine mara sathe aavu behave karis reason i dont feel like talking to you dont ask reason jate soch have hu nai kav kai pn this is last time anything i am saying yes tu kayu ne aaje k tu kai vaat nai karto to manas aavi ne kmnu share kare same vastu tara mate che
and haa khali madya madya tyarnu behaviour na jovanu hoy chat call madta na hoiye ne tyare pn frndship hoy j che khotu tyare pn lage tara behaviour thi aakha diwali vacation ma 1 divas sarkhi vaat kari na atle mane aahi aavi ne tara sathe vaat nati karvi same mane share karvu tu diwali ma su su me su karyu tari vaato thi mane hurt thayu biju bav badhu but aakhu vacation te sarkhi vaat na kari to hu pn "comfortable" nato vaat kehva to chup rehto to ok and tu boli bija koina chup thava thi farak nai pade tara thi pade  tu important chu mane important jaray feel nai thatu ok sambhdi le and ha i still want to know everything about you even its about you and mhd
i want to know eveything about you cause i care so please dont force me k bandh kari dav aevu behave nai kar and nai kevu to che ne taro jena sathe vaat kari saku to hu chup chu ne rehva de ja vaat karva che ne to kar aena sathe  one more thing bav khbr thai aaje moonira seriously k now "i have lowered my expectations...........i dont expect anything nothing means nothing sorry" chest ma pain thai rayu bhai anyways chhod now there is nothing left to discuss
`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(5),
        imageSrc: "/images-for-main-page/5.jpg",
      },
      {
        id: 6,
        title: "old things",
        salutation: "Dearest Miioo,",
        paragraphs: [`moonira dont take this in undhi rite but apda vachhe bav badhu change thai gayu che...
bond same che(che ne ??🙄🙄) badhu aevu ne aevu j che tu jetli jaruri che and hu tara mate jetlo jaruri hato atle j chu (chu ne??🙄🙄)but i can strongly fucking feel this k change che bav badhu badlai gayu che

Yaad che last video call kyare karyo to???
Normal call par apde kyare vaat kari ti??tu kav chu k aakho divas sathe hov to rate km pn pela to aakho divas rehta still karti ti tu have su thai gayu bhai not asking 24 hrs but  sav aavu
te last time mane kyare kayu k chal apde banne bahar jaiye(apde banne j)??

now you dont come with that excitement to talk to me(may be aevu nathi but mane feel thayu a kav chu)...

bro pela tane kaya vagar sui jato k time a reply na aapto to tu bolti mane kya che bhai tu but have na tane mara vise kai janvu che na tu keva mangu chu and m bolti j nai aavu kasu nathi aavu j che and hve mane pn kai keva ni ichha nai thati

apda vachhe ek vastu bav complete ne daily chaltu good morning and good night shaadi time a samju but 30 nov this aaje 5 nov thai ek good night nai hase didi hase yakuta sathe vaat kari mummy daddy hase but mane m to nai j keti k suta aatla divas phone joya vagar sui gayi and aavu kav chu to juthhu bolu chu k ignore karu chu whatever your choice but that breaks me little by little but dw its all okay and you are free to do sache feel thay che k aatlo time koi natu to tu mara sathe bav sari rai and have koi aavi gayu to time ma change thavo joiye aaa behavior ma km ?? a pn aatlo badho seriously?? but i have realized its not you its me my fault vadhare expect karu kadach me sorry
aahhhhh....feeling bad yrrr but kn chhod

ik apde time sathe change thaisu nava loko aavse time nai aapay bav badhu change thase but i am not liking this really not i hate this moonira

sachhii ma i read our old chats to feel that close we used to be(reel ma thi laayo) but true che
to see that miioo i read
to see how that my bestieeee used to be i read
to find that nanu bachhu i read
to see how maru bachhu mara sathe rehtu

`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(7),
        imageSrc: "/images-for-main-page/7.jpg",
      },
      
      {
        id: 7,
        title: "I REALLY MISS YRR",
        salutation: "Dearest Miioo,",
        paragraphs: [`I miss that talks we used to do
solaris shaan ma javu
late calls and calls par taru cutelyy ungh ma badhu bolvu  I do miss that
our break ups j dar 2 divas a thata hata 😂😂
I miss j time apde spend karta hata yk apde means bass apde
jagdo kari ne sort karta solaris k shaan jata and aavta tane yaad ni hoy clicking pics in rickshaw
I miss us mane vandho nai  badha apdi sathe hoy pn badha sathe rehva lagya ne khush darpit vrushti yakute aemna apde banne khovai gaya (ik tu nai samje aa vaat but soch badha sathe rehva lagya pachi apde banne gayab thai gaya chiye yaad kar apda banne no koi moment nai aave rehva de)

i miss when you call and say loudly babbyyyyyyyy...i miss that so much

i miss that promises i remember hu apde chat pr koi sweet pyari pyari vaat kariye ne hu pakku m bolu to tu promise kau and pinky finger no pic moklu i miss that
i miss to spank you butt😁😁

dont think i am asking bf things but just missing things that were used to be between us
i miss old us really

ALREADY MISSING YOU IN FUTURE SMALL BABYY(feel bad jyare aa thought aave)

MIIOO I AM GOING TO MISS YOU FOREVER YRRR`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(7),
        imageSrc: "/images-for-main-page/7.jpg"
      },
      {
        id: 8,
        title: "I WANT TO KNOW THAT...(this can be little weird or awkward)",
        salutation: "Dearest Miioo,",
        paragraphs: [`look some questions are so silly like mane lakhta thatu hatu lakhu k nai but mane yaad aayu k this is moonira the my moonira jeni sathe kai pn kari saku boli saku kai saku without any sharam so puchi rayo chu
i want honest ans not fake ans k pachi mane saru lage aevu kai nai badhu sacchu jove mane samjuuu

still i am your comforts person ??
you feel safe ??
you trust me with anything or feel safest to share anything??
do i make you feel good when you  are not okay or feeling low??
still enjoy spending time with me ??

how do i treat you ??
why you dont expect anything from me ??te j kayu tu nai karti or do you?? then tell me what ??
yaad nai mane me upar kayu k nai jya jealousy and expectation nai a sacho true comfort bond nai hu aevu manu chu
aevi vaat j tu mane keva mangti ti but nai kayi??
kyare mane koi vaat keta 2nd thought aavyo che??
whats that one thing i do that you  like the most??
whats favorite name someone gave you ?? is it me by any chance??
upar puchyu m kaya moments sathi happiest hata apda??
whats special about me???
whats that one thing that you miss j me bandh kari didhu karvanu??
arent you not attached anymore ?? km mane lage che tane koi interest j nai sachi me nptle nu resutl keva call karyo to te kayu saru chl call km karo pachi driving test na divas a phone bhuli gayo to reply na aapyo pela to tu gusse thai jati and pela chhod koi pn manas thay ne thavu j joiye and if nai thatu to....(samji javanu)...... and te mane m pn na puchu k su thayu pass fail like doesn't matter chhod aa badhu

aevi kai vaat che j mane j khbr che??

whats your favorite memory of us??

i really wanted to know tu mumbai jai ne su su karyu kaya gayi sex karyu?? bav badhu but leave it its your personal thing now i wont ask

ik bav faltu ne vahiyat quesions che but have puchya aagad chaloo.....
`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(8),
        imageSrc: "/images-for-main-page/8.jpg",
      },
      {
        id: 9,
        title: "I FELT",
        salutation: "Dearest Miioo,",
        paragraphs: [`idk you know or not but i have really loved cared felt you more and more there is not compariosion but yes more than hetvi
she cared & loved me but i haven't felt what you made me
you cared so much loved made me feel much much much better
I AM VERY GREAT FULL MOONIRA
i feel very deeply thats why small changes in your behaviour make me affected su karu have nature che change thodi kari saku

i still hate k tu koi sathe jav its not that mane aevi feelings che k hu m icchu k tane koi made nai but thing is that i am so attached k its very obvious k tu koi sathe attach thais to mara thi detach thais i dont want that man yrr this is only thing i hope samjis undhu nai lav

i wanted to add a whole section for this topic but thought k its your bday to add nai karu but yrr mane tane kehvu che bav nai short ma patai dais

so its about your behaviour you say su change thayu hu kai list lai ne nathi besyo j time feel thay a time a kav to tu bolu vare vare aa topic lave so this is last time and upar upar thi bav deep nai
dhyan thi vanch j aa
basically look at our coversations ummmm...lets go on just chats
you have sent me just 2 reels in whole november its not about just reels.....iykyk(hve m na keti te kya mokli hu to aa site ma nakhva save karto to but tu..........🥺🥺🥺🥺)
whatsapp when your are excited to talk your number of ? increase after que...
number of letter increase when you text or answer when you talk, like it was used to be...
stickers emojis comes out without force and conversation just starts by itself we dont need to initiate by force.....
aaj kal just one word k one line ma vaat thay che, and ek time hato bye kaya pachi vaato chalu j reti......(hve m na bolti aevu hmesha na chle ik just kv chu what i feel)
bro tu kav chu chat ma evo time aave samju tne nai gamtu call pr vaat karvu mane pn natu gamtu...
and tu kav chu kaam hoy to msg call kar hu kaam mate kyare nai karto and if so kaam mate j vaat karvani to kyare nai thay mara taraf thi km k hu kaam mate kyare nai karu....
and so many things come by it self but chhod
i hope you are mature enough to understand this thing and close enough to feel what i felt....
bro next section is waiting go dont think about all this gooooo`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(9),
        imageSrc: "/images-for-main-page/9.jpg",
      },
      {
        id: 10,
        title: "JUST REMEMBER",
        salutation: "Dearest Miioo,",
        paragraphs: [`ik everyone tries to be and act strong like koi ne km potani vaato thi heran karva km share karvu ik tu aevi j chu never share when you are sad even radi hati to natu kayu te kayu tu kli manas ne bav problem share karo kntli jaay but ek vaar soch hu tara thi kantalis???reallly??yk ans right and yk what i want that you tell me evrything badhu means badhu yrr best friend kav chu tara pr man ni vaato mane na kv to mara hovano meaning su  ha ha ik have n kais "hu to j hoy a kai j dav chu"  konkoda juthii 1 no ni
its me you can come to me when you are tired and when world isn't nice to you whem you want to cry come to me when everything feel heavy come to meee
I wish aevu na thay but jyare lage koi nathi koi nai samajtu i hope hu yaad aavu
And tu aavi na saku 1 call karde hu pochi jais udto aavis tara mate
yrr its me devam you can be yourself yaad rakh j

Ik kai farak nai pade but kevu hatu may be changes aave

just remember HINATA you will always have me 😊😊😊`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(10),
        imageSrc: "/images-for-main-page/10.jpg",
      },
      {
        id: 11,
        title: "happiest moments",
        salutation: "Dearest Miioo,",
        paragraphs: [`bro this topic yrr

Mane sachhe mara mind me a scene atlo clear che ne k Navratri ma te kayu hatu tu apda banne ni story mukis and me mane kayu tu repost karis and me jyare haa padi hati ti bhaiii tu literally kudi rai hati like yrrr ketli khush hati a joine mane atlu saru lagyu su kav mee su j kav randomly a vaat yaad karine khush thav k tu aatli nani vaat thi kelti khush thai rai ti🥰🥰🥰🥰🥰

and pachi photos padavta jyare apda banne ni vari aavi tyare j khush thai ne aavi ne mane lapai gayi bro I felt so good km daiict ma hugya pachi jyare tu aam aavi 😘😘😘😘😘

tane bav ajib lagse pn oddo ma gaya hata tyare randomly apde j love you love you keta hata

jyare mino kav and tu kav mio bol bro yrrr su kav ketlu saru lage koi manas aavu hakk thi k

Navratri ma tu gusse hati and pacha jata hata tyare rickshaw ma 1st time te mane cheek to cheek touch karva didhu tu me tane kayu tu a bav bav pyar aave tyare karu but tu koi divas nai ne a divas a karva didhu i loved that ik a divas km kai nati boli but bav achhu lagu tu

hackathons ma spend karelo badho time bav mast hato mane koi no sath aaj pela kyare nai gamyo moonira koi no nai


m to bav badha che but this are the best and this will stay with me forever baki tara mate aeva kai khas hoy to k j mane

hu khav na k suvu na tyare tu gusso karti.....
aa badhu lakhta lakhta mane sachi bav lagi aavyu k apde su hoya karta hata ne su thai gaya moonira koi na aava thi time ma upar niche thay behaviour ma thai jaay???really??? tane ekli ne nai keto hu potane pn atlo j guilty manu chu but hu apda banne ne question karu chu tane ekli k mane nai apda banne ne to us samju chu ne "US"
`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(11),
        imageSrc: "/images-for-main-page/11.jpg",
      },
      {
        id: 12,
        title: "THANK YOU",
        salutation: "Dearest Miioo,",
        paragraphs: [`for me this friendship means 🫠🫠🫠
atlu dhyan may be hetvi a pn natu rakhyu na na rakhyu tu bav rakhti ti but tu j j karyu karu chu thank you for everything MINNOO thank you so much I have done nothing upar thi radavi hurt kari gusso apavo heran nothing did good but still tu bav saru rakhyu bav saru treat karyo reall thank you sooo muchh
thank you for making my life more brighter
thank you for understanding me i thought no one can but then i found you
thank you for being with me maro aavo nature behaviour accept karva
thank you for giving me so much beautiful time and memories that i can have rest of my life
thank you moonira coming in my life()
ha ha have nai bolti k boyfriend jevu lakhe badhu but you are more important to me than you xyz...yaaad rakh j hu biji vaar nai madu ne bestie to banai lais pn challange che mara jevo nai made samjuuuu😤😤😤
`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(12),
        imageSrc: "/images-for-main-page/12.jpg",
      },
      {
        id: 13,
        title: "last thing",
        salutation: "Dearest Miioo,",
        paragraphs: [`ik I am too obsessed with you(and you are not😔😔pela hati have nai) kai kari na sakay have aema to chhodo

have vanchya pachi thatu hase kevo chodu che kevu kevu notice kare its my nature small things affects to su kari saku bhai but this are things i wanted to talk but idk why just boli nato sakto atle ik te bav puchu mane madya tyare but......sorry aatli heran karva and sorry ans na aapva sorry aavu chup chup reva 

but thing is that aama bav badhi aevi vastu a che j bav thi lakhi hati alg alg mood ma lakhyu che to che badhu j sachu but khotu lagyu hoy na gami hoy koi vaat to sorry tari gand sachu sambhdvu pade bday pr mood bagadvano intention nato but badhu sachu che

banavanu me 26 oct no aa banavu chu so vachhe jagda thaya tu ignore karyo hoy 😒😒 to mood khrb hoy aevu badhu thayu hoy to aeva ma lakhyu che to  mind na karti nai kv kar j mind kar j karvu j joiye 

i am scared to lose you i am scared that what will i do without you badhi vastu to tane puchu chu yrr tane kaya vagar vaat karya vagar divas puro nai lagto ik fari bf jevo sound karis but you are addiction part of daily life i am weak not so good not even bare minimun person but still never want to see a day without you really not a day 🥺🥺🥺🥺🥺🥺

Always REMEMBER must do na karu to su karu but haa::
jagdo thase vaat nai kariye future ma hu text call na karu game te thayu hoy apda vachhe but just a call just a,
just one call HINATA and yk what will happened

yes that's all(that's all means not all aato just 15-20% che bav badhu baki che chhod tu kantali gayi hais)

I wish and pray for your better future better life better health and wealth and curse you to be my bestie in every universe really and if there is concept of other life or rebirth I wish to have same family and want to grow up with you from starting this is my actucal wish

byby tata good night(m to hu jagu j chu but dont want to talk just happy birthday badha k mane j kevu hatu a badhu kai didhu and kale apde nai madi raya sachi nai puchti km bas amj nai)

AGAIN THANK YOU MINO(have jyare hakk thi "mio bol" kais tyare j kais huto and jyare tane sunvu hoy ne tyare j bol j baki life time nai😤😤)

`],
        closing: "",
        sender: "",
        linkLabel: "Clip for You ↗",
        linkAction: "video",
        videoSrc: getSectionVideoSrc(13),
        imageSrc: "/images-for-main-page/13.jpg",
      }
      
    ]
  },

  // ============================================================================
  // 6. SAD GALLERY (ATMOSPHERIC MOONLIT TERRACE, ONE FOLDER FOR IMAGES & VIDEOS)
  // ============================================================================
  // Put all Sad Gallery photos and videos directly into:
  //   public/sad/
  // Name them numerically (e.g. 1.jpg, 2.mp4, 3.png, 4.mp4, 5.jpg, 10.jpg).
  // Supported images: .jpg, .jpeg, .png, .webp, .avif
  // Supported videos: .mp4, .webm, .mov
  // Files are automatically discovered and sorted naturally (1, 2, 3... 10).
  // Configure personal messages below (messages[0] for item 1, messages[1] for item 2, etc.):
  sadGallery: {
    albumCover: sadCover,
    background: sadBg,
    messages: [
      "this is all my pain in this images",
      "literally tu boli k dar 4 divas a aa vvat lave so nai kav have kyare khus re",
      "bhai vanch sharam aavi joiye ",
      "bolta 1 vaar na sochyu",
      "su chia ?? kasu nai we are strangers from today yaad rakhi le",
      "this is very true proof pn che jaa atyare j insta ma joi le and haju bav badhu che pn bday che atle nai kevu",
      "A quiet echo of words that we never got to say... ♡",
      "Stars still shine even in the darkest parts of the night... ♡",
      "Every memory has its own bittersweet melody... ♡",
      "Carrying the warmth of yesterday into tomorrow... ♡",
      "Time moves on, but some chapters remain forever written in gold... ♡",
      "In the quiet twilight, every remembered smile is a gentle comfort... ♡",
      "Treasuring every fragile second we ever shared together... ♡"
    ],
    // Optional: override items explicitly if desired
    items: []
  },

  // ============================================================================
  // 7. HAPPY GALLERY (WARM SUNSET GARDEN, ONE FOLDER FOR IMAGES & VIDEOS)
  // ============================================================================
  // Put all Happy Gallery photos and videos directly into:
  //   public/happy/
  // Name them numerically (e.g. 1.jpg, 2.png, 3.mp4, 4.jpg, 5.mp4, 10.jpg).
  // Supported images: .jpg, .jpeg, .png, .webp, .avif
  // Supported videos: .mp4, .webm, .mov
  // Files are automatically discovered and sorted naturally (1, 2, 3... 10).
  // Configure album cover details & personal messages below:
  happyGallery: {
    albumCover: null,
    background: null,
    coverTitle: "Happy Memories",
    edition: "Special Birthday Edition",
    subtitle: "A collection of our happiest moments... ♡",
    coverMessage: "A timeless collection of our happiest smiles & unforgettable moments ♡",
    messages: [
      "yaad che kasu ?? ",
      "joi ne yaad aav che apde su hoya karta ta ",
      "😊😊😊😊",
      "this is you used to be with me and i loved that yrr😘😘😘",
      "cutiee hai re tu meri 🥰🥰",
      "i wish fari apde sathe hackathons ma jaiye ne full day sathe enjoy kariye taru idk but me bv j khush hoto tya tara sathe",
      "beautifull betuu🥰🥰",
      "i miss this old us but tane farak nai padto chhod i love to read old chats sometimes",
      "no caption needed",
      "no caption needed",
      "fari hath na lagavti hakk nathi taro have😤😤",
      "no caption needed",
      "ik im bestie i mean i was but i melted man 🫠🫠🫠",
      "and i am scared of you ",
      "dayan harami",
      "1 no mc",
      "fir kabhi nahi suna mene sayad ab nahi karti hogi  😔😔  🥺🥺",
      "1 no mc",
      "btw yakuta sathe aa pout karto pic mast aavyo che",
      "you are always my cutie bachhuu my cute small babyyy🥰🥰😘😘",
    ],
    // Optional: override items explicitly if desired
    items: []
  },

  // ============================================================================
  // 8. Q&A SECTION (INTERACTIVE MEMORIES & THOUGHTS QUIZ)
  // ============================================================================
  // Appears immediately after Happy Gallery.
  // Visual Asset: QNA-cover.png (daytime nature picnic background).
  // Music: Automatically plays from public/QNA-music/ without any music bar.
  //
  // USER CUSTOMIZATION GUIDE:
  // - You can edit categories (titles, emojis) below.
  // - Each category contains exactly 10 questions.
  // - Each question has 4 options (arranged in a 2x2 grid).
  // - Each option has an emoji, option text, and a personal message card that pops up:
  //     * Option 1 (top-left) & Option 3 (bottom-left) pop up on the LEFT.
  //     * Option 2 (top-right) & Option 4 (bottom-right) pop up on the RIGHT.
  // - Edit completion title and message below.
  // ============================================================================
  // 8. Q&A SECTION (INTERACTIVE MEMORIES & FINAL MESSAGE FOR YOU)
  // ============================================================================
  // Location: Appears immediately after Happy Gallery.
  // Visual Asset: QNA-cover.png (daytime nature picnic background).
  // Music: Automatically plays from public/QNA-music/ without any music bar.
  //
  // USER CUSTOMIZATION GUIDE:
  // 1. EXACTLY 10 QUESTIONS:
  //    - Edit questions, options, emojis, and personal messages below.
  //    - Option 1 (top-left) & Option 3 (bottom-left) pop up on the LEFT.
  //    - Option 2 (top-right) & Option 4 (bottom-right) pop up on the RIGHT.
  // 2. FINAL MESSAGE FOR YOU:
  //    - Appears when user completes Question 10 and clicks Next.
  //    - Shows a single glass button ("💌 Message for You").
  //    - Clicking opens the 3-card surprise: Message Card, Image Card, and Video Card!
  //    - Place your image in: public/last-msg/
  //    - Place your video in: public/last-msg/
  // ============================================================================
  qna: {
    background: qnaBg,
    image: qnaBg,
    coverReference: "/QNA-cover.png",
    heading: "Moments & Memories Q&A",
    subtitle: "A sweet little journey through our favorite questions and thoughts",

    music: {
      folder: "/QNA-music",
      defaultTrackVolume: 0.60,
      playlistOrder: [],
      includeUnlistedFiles: true
    },

    // Exactly 10 questions, each with 4 answer options:
    questions: [
      {
            "id": 1,
            "question": "you still like to be with me ??(click option)",
            "options": [
                  {
                        "id": "option-1",
                        "emoji": "",
                        "text": "yess",
                        "message": "thank you ♡"
                  },
                  {
                        "id": "option-2",
                        "emoji": "",
                        "text": "noo",
                        "message": "ik sorry"
                  },
                  {
                        "id": "option-3",
                        "emoji": "",
                        "text": "will ans personally",
                        "message": "okay tell me in person please i will be happy"
                  },
                  {
                        "id": "option-4",
                        "emoji": "",
                        "text": "dont want to tell ",
                        "message": "ik ans already"
                  }
            ]
      },
      {
            "id": 2,
            "question": "you hate me ??",
            "options": [
                  {
                        "id": "option-1",
                        "emoji": "😌",
                        "text": "yesss",
                        "message": "ik that"
                  },
                  {
                        "id": "option-2",
                        "emoji": "😊",
                        "text": "noo",
                        "message": "ik you are lying "
                  },
                  {
                        "id": "option-3",
                        "emoji": "",
                        "text": "dont want to ans",
                        "message": "ik you really  do"
                  },
                  {
                        "id": "option-4",
                        "emoji": "",
                        "text": "nothing to say ",
                        "message": "ik you do"
                  }
            ]
      },
      {
            "id": 3,
            "question": "i have hurt you a lot???",
            "options": [
                  {
                        "id": "option-1",
                        "emoji": "",
                        "text": "yes ofc ",
                        "message": "mara thi su expect karis"
                  },
                  {
                        "id": "option-2",
                        "emoji": "",
                        "text": "no",
                        "message": "juth matt bol ik i have"
                  },
                  {
                        "id": "option-3",
                        "emoji": "",
                        "text": "no ans ",
                        "message": "juthhu nai sach bol khotu nai lage"
                  },
                  {
                        "id": "option-4",
                        "emoji": "",
                        "text": "nothing to say",
                        "message": ""
                  }
            ]
      },
      {
            "id": 4,
            "question": " tu mne hmna thi buli gayi??",
            "options": [
                  {
                        "id": "option-1",
                        "emoji": "",
                        "text": "yes haa ofc bhuli j gayi chu",
                        "message": "marr khais juthhi"
                  },
                  {
                        "id": "option-2",
                        "emoji": "",
                        "text": "no ",
                        "message": "chl chl mc nikl"
                  },
                  {
                        "id": "option-3",
                        "emoji": "",
                        "text": "aree yrr mc koi na aava thi sav aavu",
                        "message": "♡"
                  },
                  {
                        "id": "option-4",
                        "emoji": "",
                        "text": "aevu nathi che aevu hatt tu nai gamti mane",
                        "message": "♡"
                  }
            ]
      },
      {
            "id": 5,
            "question": "have vaato chupave che??",
            "options": [
                  {
                        "id": "option-1",
                        "emoji": "",
                        "text": "yes",
                        "message": " ik kevani jarur nai"
                  },
                  {
                        "id": "option-2",
                        "emoji": "",
                        "text": "no ",
                        "message": "1 khechi ne mari dais"
                  },
                  {
                        "id": "option-3",
                        "emoji": "",
                        "text": "amuk ",
                        "message": "haa hve to personal aavi gayu badhu"
                  },
                  {
                        "id": "option-4",
                        "emoji": "",
                        "text": "optin 4 ",
                        "message": "su baki rakhyu che jova aavi aahi"
                  }
            ]
      },
      {
            "id": 6,
            "question": "question nai kav chu hu tane",
            "options": [
                  {
                        "id": "option-1",
                        "emoji": "",
                        "text": "1 phone nati aapti na gamu",
                        "message": "♡"
                  },
                  {
                        "id": "option-2",
                        "emoji": "",
                        "text": "2 site na vanchavi aevu to su j personal che mane nai batavi sakti",
                        "message": "httt bc mc htt httt nai jovu kasu nai vanchvu"
                  },
                  {
                        "id": "option-3",
                        "emoji": "",
                        "text": "3 bhai mara thi su chupavanu yrr",
                        "message": "♡"
                  },
                  {
                        "id": "option-4",
                        "emoji": "",
                        "text": "4 really i am so hurt",
                        "message": "♡"
                  }
            ]
      },
      // {
      //       "id": 7,
      //       "question": "What is the biggest wish for your special birthday year ahead?",
      //       "options": [
      //             {
      //                   "id": "option-1",
      //                   "emoji": "🕊️",
      //                   "text": "Deep inner peace, good health, and calm minds",
      //                   "message": "May your heart always be light, your body healthy, and your spirit calm. ♡"
      //             },
      //             {
      //                   "id": "option-2",
      //                   "emoji": "🚀",
      //                   "text": "Exciting new achievements and fulfilling goals",
      //                   "message": "I believe in you completely! You have the talent and drive to touch the sky. ♡"
      //             },
      //             {
      //                   "id": "option-3",
      //                   "emoji": "✈️",
      //                   "text": "Traveling to dreamy destinations and scenic wonders",
      //                   "message": "May this year take you to breathtaking sights that take your breath away! ♡"
      //             },
      //             {
      //                   "id": "option-4",
      //                   "emoji": "💖",
      //                   "text": "Endless laughter, love, and sweet company",
      //                   "message": "Surrounded by genuine warmth and people who cherish you always. ♡"
      //             }
      //       ]
      // },
      {
            "id": 7,
            "question": "Where is one dream place we must visit together one day?",
            "options": [
                  {
                        "id": "option-1",
                        "emoji": "🏔️",
                        "text": "bata me le chalunga",
                        "message": ""
                  },
                  {
                        "id": "option-2",
                        "emoji": "🌊",
                        "text": "have aavani ichha nathi pn tara mate aavis",
                        "message": ""
                  },
                  {
                        "id": "option-3",
                        "emoji": "",
                        "text": "k pachi tane pn nai aavu??",
                        "message": ""
                  },
                  {
                        "id": "option-4",
                        "emoji": "",
                        "text": "jaldi ans aap j hu mari jau a pela",
                        "message": ""
                  }
            ]
      },
      {
            "id": 8,
            "question": "What promise should we make to each other for the future?",
            "options": [
                  {
                        "id": "option-1",
                        "emoji": "",
                        "text": "gantta na promise badha todi nakhya te",
                        "message": ""
                  },
                  {
                        "id": "option-2",
                        "emoji": "",
                        "text": "and tane to nathi gamtu ne promise",
                        "message": ""
                  },
                  {
                        "id": "option-3",
                        "emoji": "",
                        "text": "yaad che mne su boli ti k tu vaato vaato ma promise lai lidha",
                        "message": "♡"
                  },
                  {
                        "id": "option-4",
                        "emoji": "",
                        "text": "lai lidha??hatt mane have kai nai karva tara sathe to nai j",
                        "message": ""
                  }
            ]
      },
      // {
      //       "id": 10,
      //       "question": "And finally: what is today all about for you?",
      //       "options": [
      //             {
      //                   "id": "option-1",
      //                   "emoji": "🎉",
      //                   "text": "Celebrating the amazing human being you are!",
      //                   "message": "Today is YOUR day, and the world is infinitely better because you exist in it! ♡"
      //             },
      //             {
      //                   "id": "option-2",
      //                   "emoji": "🎂",
      //                   "text": "Eating delicious cake, unwrapping wishes, and smiling!",
      //                   "message": "May every single bite and wish bring you pure joy and happiness! ♡"
      //             },
      //             {
      //                   "id": "option-3",
      //                   "emoji": "❤️",
      //                   "text": "Feeling how deeply and truly cherished you are",
      //                   "message": "You are treasured beyond words, today, tomorrow, and every day after. ♡"
      //             },
      //             {
      //                   "id": "option-4",
      //                   "emoji": "✨",
      //                   "text": "Starting the best, most magical year of your life!",
      //                   "message": "Happy Birthday Miioo! Here is to the happiest, brightest year yet! 🎉💖✨"
      //             }
      //       ]
      // }
],

    // Final Message for You screen (after Question 10):
    finalMessage: {
      buttonText: "Message for You",
      heading: "THIS IS MY LAST MSG TO YOU.... ♡",
      paragraphs: [`ik bav bakwas kari chukyo chu like bas lakhto gayo ne aatlu badhu thai gayu yrr and tu bore thai gayi have to tane ungh pn aava lagi hase kai nai short ma patavi dais

pela to images github pr upload karya a mane na maja aavi and bhenchod khbr tne me aakhu 1 month dhyan rakhyu k antigravity ne images and j me tara mate lakhyu na made hu images delete karu prompt aapu pachi pachi nakhu test karu fari delete prompt test pn aaje 29 a 1 vaar badhu bhuli gayo ne amj antigravity ne badhu aa me lakhyu and images madi gayi 😭😭😭😭😭😭😭 bv try karyu pn gaya raya bhul thai gayi sorry

idk last daiict pachi j sorry keva banavi ti gamu tu k nai te kai kayu j natu but i hope aa time a game bhai 26 oct thi banavu yrr and 1-1 vastu jate banavi che 1 image ma 50 vaar changes karya hase ne banai hase and yk what me jevu vicahryu tu ne  anea this 20-30% j banyu yrr ek to te tara jode thi pics na levaya and upar thi time ochho exam and chatgpt nu premium pati gayu atle bas aatlu j banai sakyo and try karyo che error na aave 

gani complains che haju but bhuli gayo hais badhu na lakhay have atle nai lakhyu aato bas thodu j che ha ha tu sochis aa thodu?? but have su karu tara sathe bav badhi vaat karvi hoy che to su karu.....

have m sochu chu ne right side me kon che brbr apde
you like mountains tya pn javu j pade ne 
tane gamtu to karvu j pade ne 

i just want to say yrrr tu mara thi naraj nai reh ne nai gamtu yrrr mane gamtu nai rai sakto bhad ma gayi maturity simply nai gamtu tara vagar ok baki tari marzi j karvu hoy a kar and ha fuck you sali ek no besharam hate you atlu to duniya ma koi ne nai karyu hoy 😤😤😤

yk what I really miss you and hug you so tightly like before jor thi dabai dav a vadu but not anymore I won't do it again I don't want you nikli jaa ik taro bday che but me seriously bav j disappointed kai sakay chu

and haa na have tu maru small baby mino betu nanu bachhu even miioo pn nathi,
na have hu taru dick baby big baby devii betu bacchhu even debu kai pn nathi,tera koi haq nai and dont you dare to touch me or my cheeks butt or chest never ever again
apde banne ek bija na kai pn nathi okk samji leje you are moonira and i am devam okk😤😤😤

ik i am not a good frined really sorry really fucking very bad person and just want to say sorry i wont bother you again ever and this is gift i talked about givin month later
seriously want to say i am not hurt not angry nothing just feeling so bad so so so bad i cant explain and this made me like this video here really 

and i want to say 

kai pn kav badhu bagdyu a pela apdo bond bav mast hato really mtlb bro its was best just think but it was...... 

hve hu tne uthava ni kav aevo bond nathi rayo hve 😤😤
nikli jaa msg call karti nai maar khais gado sambhdis kai special treatment nai made aaje su thayu bday che nai made

and ha me kale k aaje jyare vanchu chu sache tane nai madvano nai aavu by

moonira you are very beautiful and pure soul to have you in life i blessing for any person its very very rare to find such good person so thank you and i am really very sorry fucking from heart sorry for everything thats what i am just i am but you deserve better on each and every point of life like partner success health wealth evrything and friendship too i am really sorry 

once again HAPPY BIRTHDAY MIIIOOOO I WILL ALWAYS PRAY FOR YOUR BEST AND YOUR HEALTHY AND WEALTHY LIFE AND YOU ALWAYS STAY HAPPY AND HAVE WHATEVRY YOU WANT AND MAY NOT MEET PERSON LIKE ME AGAIN...MOONIRA REALLY FUCKING SO HAPPY TO HAVE YOU IN LIFE I HAVE MADE BEST MEMORIES I WILL CHERISH THIS MEMORIES AND YOU FOR REST OF MY LIFE AND YESS YOU ARE MY FAMILY AND PART OF MY HEART AND IK I WILL NEVER HAVE ANY FRIEND LIKE YOU AND YOU ARE PART OF MY 7 MINUTES BACHUUU

yk reel ma joyu tu soulmates are not always partner sometimes they are in best friend
mane to maru madi gayu taru???

and one and only last time aaj pachi nai sambhdava made kyare pn(tne su farak pade tne to m pn nai sambhdvu hoy)

I LOVE YOU BACHHUU FOREVER AND AND EVER 😊😊😊

haju bav badhu kevu che puchvu che but ab chhodo 

but ha last thing i still see you as my nanu bachhu bav pyar aave mane tara pr bav j k have jatavis k batavis to nai saru lage but haa bav aave, i will have other ppl in life but no one will ever be you aevu man thay k dabai dav tane joooorrrr thi tara gall face hath pet sathe ramu but........

vidoe ma che aevu kari ne batav to may be maaf kari dais may be ok but ik tu nai kare chhod to
right side me dekhay che ne aww cute nai bolti tara lidhe aavu feeling aave mane you made me cry really i hate you 
finally last fuck evrything fuck me leave me forget me i want you happy 🥰🥰🥰 signing off byyeeeeeeeee....
[secret = aa badhu lakhta i felt so happy bad sad i got emotional thodu radu aavu tu]
`],
      closing: "",
      signature: ``,

      // ========================================================================
      // FINAL MESSAGE MEDIA CONFIGURATION (STORED IN public/last-msg/)
      // ========================================================================
      // 1. Final Message Image Card Media: Looping, control-free video (or image)
      //    Default: "/last-msg/1.mp4" (automatically loops, muted autoplay, no controls)
      imageCardMedia: "/last-msg/1.mp4",

      // 2. Final Message Video Card Media: Normal controllable video
      //    Default: "/last-msg/2.mp4" (Play/Pause, Volume controls, audio priority)
      videoCardMedia: "/last-msg/2.mp4",

      // Backward compatibility aliases
      image: "/last-msg/1.mp4",
      video: "/last-msg/2.mp4"
    }
  },

  // ============================================================================
  // 8. PASSWORD & HINT SETTINGS (SINGLE SOURCE OF TRUTH)
  // ============================================================================
  // Edit this string to change the password.
  // ONLY this exact password is accepted. No old, default, or alternate passwords work.
  secretPassword: "betu-bachhu-Dickbaby-bigbaby-debuu",
  passwordHint: "The secret password is nicknames... ♡",

  countdownPage: {
    // 1. Personal Message (opened by "Message For You" button on countdown page)
    messageContent: {
      title: "Message For You",
      subtitle: "A heartfelt wish for your special day ♡",
      paragraphs: [
        "Happy Birthday, Miioo! ✨",
        "Even before the countdown reaches zero, I wanted to take a moment to tell you how truly special and cherished you are.",
        "May this new chapter bring endless laughter, peaceful sunsets, warmth in every quiet moment, and every beautiful dream your heart holds dear."
      ],
      closing: "With all my love,",
      signature: "Forever & Always ❤️"
    },

    // 2. Password Hint (opened by "Hint" button on countdown page)
    hintContent: {
      title: "Password Hint",
      subtitle: "Can't wait for the countdown? Here is your clue:",
      hint: "It's her sweet nickname... (Miioo) ♡",
      note: "Type her nickname into the secret box and press Enter to unlock the surprise early."
    }
  },

  // ============================================================================
  // 9. MAIN MUSIC PLAYER
  // ============================================================================
  musicPlayer: {
    folder: "/music",
    defaultTrackVolume: 0.60,
    autoplay: true,
    loop: true,
    // =========================================================================
    // PLAYLIST ORDER (SINGLE SOURCE OF TRUTH)
    // How to change song order:
    // 1. Put the exact audio filename from public/music/ in this array.
    // 2. Move an entry up or down to change its playback and dropdown position.
    // 3. Save the file.
    // 4. Restart the development server if required (npm run dev).
    // 5. Rebuild the production site after changes (npm run build).
    // Songs will play and appear in the dropdown in this exact order.
    // =========================================================================
    playlistOrder: [
      "Dilruba Dilnasheen(Official Audio) I Dilfek EP I Rito Riba.mp3",
      "Aakhri Saans – Iqlipse Nova & Aditya A (Official Video).mp3",
      "Preet Re Dhadak 2 Siddhant Chaturvedi, Triptii Dimri Darshan R, Jonita G, Rochak K, Gurpreet S.mp3"
    ],
    // If true, any audio files found in public/music/ that are NOT listed in playlistOrder
    // will be appended at the end. Set to false to ONLY play songs listed in playlistOrder.
    includeUnlistedFiles: true,
    playlist: [] // Custom override objects { title, src } if desired
  },

  // ============================================================================
  // 10. SAD GALLERY MUSIC PLAYER
  // ============================================================================
  sadMusicPlayer: {
    folder: "/sad-songs",
    defaultTrackVolume: 0.60,
    autoplay: true,
    loop: true,
    playlistOrder: [
      "PHIR KABHI (Reprise) Full Song  M.S. DHONI  Arijit Singh  Sushant Singh, Disha Patani.mp3"
    ],
    includeUnlistedFiles: true,
    playlist: []
  },

  // ============================================================================
  // 11. HAPPY GALLERY MUSIC PLAYER
  // ============================================================================
  happyMusicPlayer: {
    folder: "/happy-songs",
    defaultTrackVolume: 0.30,
    autoplay: true,
    loop: true,
    playlistOrder: [
      "happy-song1.m4a"
    ],
    includeUnlistedFiles: true,
    playlist: []
  },

  // ============================================================================
  // 12. GENERAL WEBSITE SETTINGS
  // ============================================================================
  dev: {}
};

// Standalone editable shortcuts for Countdown Page modals
export const messageContent = BIRTHDAY_CONFIG.countdownPage.messageContent;
export const hintContent = BIRTHDAY_CONFIG.countdownPage.hintContent;

export default BIRTHDAY_CONFIG;
