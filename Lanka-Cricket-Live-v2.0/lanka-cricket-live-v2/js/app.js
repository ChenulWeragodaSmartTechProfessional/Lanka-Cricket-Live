const translations = {
  en: {
    navHome:"Home",navWatch:"Watch",navFixtures:"Fixtures",navResults:"Results",navAbout:"About",
    eyebrow:"YOUR CRICKET HOME",heroTitle:"Cricket belongs<br><em>to everyone.</em>",
    heroText:"Find official live broadcasts, follow match information and never miss a fixture.",
    watchNow:"Explore live coverage",viewFixtures:"View fixtures",freeNote:"Free to use. Official sources only. No account required.",
    noticeLabel:"OUR PROMISE",noticeText:"We link to or embed broadcasts only when the rights holder makes them available for public viewing and embedding.",
    watchEyebrow:"OFFICIAL COVERAGE",watchTitle:"Watch cricket, the right way.",
    livePanelTitle:"Automatic official live-stream finder",livePanelText:"Checking approved cricket broadcasters. Streams are shown only from the approved channel list. Official watch links are used by default; embedded players require separate permission.",
    checkingStreams:"Checking official channels…",noLiveNow:"No approved live cricket broadcast found right now.",apiNotConfigured:"Live discovery is not configured yet. The site owner must add a YouTube Data API key in Netlify.",
    streamLoadError:"Could not check live streams right now. Please use the official broadcaster links below.",watchOfficial:"Watch on official YouTube ↗",liveNow:"LIVE NOW",embedPermissionNote:"Embedded player enabled for this approved channel.",officialLinkOnly:"Official link only — embedding permission not configured.",channelUnknown:"Official broadcaster",updatedLabel:"Last checked",
    noStreamTitle:"No verified live stream added yet",noStreamText:"When an official broadcaster publishes a free stream and permits embedding, it will appear here. Until then, use the official source links below.",
    slcDescription:"Official cricket board updates, videos and selected live coverage.",talentDescription:"Check its official platform for available domestic and youth cricket coverage.",papareDescription:"Sri Lankan sports coverage and selected cricket broadcasts.",iccDescription:"Official international cricket news, video and tournament information.",
    visitChannel:"Visit official channel ↗",visitSite:"Visit official website ↗",rightsNote:"Availability, geographic restrictions and embedding permissions are controlled by each rights holder. A free television broadcast does not automatically mean a free online stream.",
    fixturesEyebrow:"WHAT'S COMING UP",fixturesTitle:"Match fixtures",fixturesEmptyTitle:"Fixtures will appear here",fixturesEmptyText:"We have not connected a verified fixtures data source yet. Check the official cricket calendars for confirmed schedules.",officialCalendar:"Sri Lanka Cricket ↗",
    resultsEyebrow:"THE SCOREBOARD",resultsTitle:"Latest results",resultsEmptyTitle:"Results coming soon",resultsEmptyText:"We will show results when a reliable, permitted score source is connected.",
    aboutEyebrow:"BUILT FOR SRI LANKA",aboutTitle:"A home for every cricket fan.",aboutText:"Lanka Cricket Live is an independent cricket discovery website. We do not own, host, record or retransmit match broadcasts. All video remains on the official broadcaster's platform.",
    footerText:"Independent fan platform. Not affiliated with Sri Lanka Cricket or the ICC.",copyrightPolicy:"Copyright & source policy"
  },
  si: {
    navHome:"මුල් පිටුව",navWatch:"නරඹන්න",navFixtures:"තරග කාලසටහන",navResults:"ප්‍රතිඵල",navAbout:"අප ගැන",
    eyebrow:"ඔබේ ක්‍රිකට් නිවහන",heroTitle:"ක්‍රිකට් සැමටම<br><em>අයිතියි.</em>",
    heroText:"නිල සජීවී විකාශන සොයාගන්න. තරග තොරතුරු දැනගන්න. කිසිම තරගයක් මඟ නොහරින්න.",
    watchNow:"සජීවී විකාශන බලන්න",viewFixtures:"තරග කාලසටහන",freeNote:"නොමිලේ භාවිතා කළ හැකියි. නිල මූලාශ්‍ර පමණයි. ගිණුමක් අවශ්‍ය නැහැ.",
    noticeLabel:"අපේ පොරොන්දුව",noticeText:"විකාශන අයිතිකරු මහජන නැරඹීමට සහ embed කිරීමට අවසර දී ඇති විට පමණක් අපි සබැඳි හෝ වීඩියෝ ඇතුළත් කරමු.",
    watchEyebrow:"නිල විකාශන",watchTitle:"නිවැරදි ක්‍රමයට ක්‍රිකට් නරඹන්න.",
    livePanelTitle:"නිල සජීවී විකාශන ස්වයංක්‍රීයව සොයයි",livePanelText:"අනුමත ක්‍රිකට් විකාශක නාලිකා පරීක්ෂා කරයි. පෙරනිමියෙන් නිල නැරඹුම් සබැඳි පමණක් පෙන්වයි. වීඩියෝ embed කිරීමට වෙනම අවසර අවශ්‍ය වේ.",
    checkingStreams:"නිල නාලිකා පරීක්ෂා කරමින්…",noLiveNow:"මේ මොහොතේ අනුමත සජීවී ක්‍රිකට් විකාශනයක් හමු නොවීය.",apiNotConfigured:"සජීවී විකාශන සෙවීම තවම සකසා නැත. වෙබ් අඩවියේ හිමිකරු Netlify හි YouTube API යතුරක් එක් කළ යුතුය.",
    streamLoadError:"දැනට සජීවී විකාශන පරීක්ෂා කළ නොහැක. පහත නිල විකාශක සබැඳි භාවිතා කරන්න.",watchOfficial:"නිල YouTube හි නරඹන්න ↗",liveNow:"දැන් සජීවීයි",embedPermissionNote:"මෙම අනුමත නාලිකාව සඳහා වීඩියෝ embed කිරීමට අවසර සකසා ඇත.",officialLinkOnly:"නිල සබැඳිය පමණි — embed අවසරය සකසා නැත.",channelUnknown:"නිල විකාශකයා",updatedLabel:"අවසන් පරීක්ෂාව",
    noStreamTitle:"තහවුරු කළ සජීවී විකාශනයක් තවම නැහැ",noStreamText:"නිල විකාශකයෙකු නොමිලේ විකාශනයක් ලබාදී embed කිරීමට අවසර දුන් විට එය මෙහි පෙන්වනු ඇත. එතෙක් පහත නිල සබැඳි භාවිතා කරන්න.",
    slcDescription:"ශ්‍රී ලංකා ක්‍රිකට් නිල පුවත්, වීඩියෝ සහ තෝරාගත් සජීවී විකාශන.",talentDescription:"දේශීය සහ යොවුන් ක්‍රිකට් විකාශන සඳහා නිල වේදිකාව පරීක්ෂා කරන්න.",papareDescription:"ශ්‍රී ලංකා ක්‍රීඩා පුවත් සහ තෝරාගත් ක්‍රිකට් විකාශන.",iccDescription:"ජාත්‍යන්තර ක්‍රිකට් නිල පුවත්, වීඩියෝ සහ තරගාවලි තොරතුරු.",
    visitChannel:"නිල YouTube නාලිකාව ↗",visitSite:"නිල වෙබ් අඩවියට යන්න ↗",rightsNote:"විකාශන ලබාගත හැකිද, රට අනුව සීමා තිබේද සහ embed කිරීමට අවසර තිබේද යන්න අයිතිකරු තීරණය කරයි. නොමිලේ රූපවාහිනී විකාශනයක් තිබීමෙන් නොමිලේ අන්තර්ජාල විකාශනයක් ඇති බව අදහස් නොවේ.",
    fixturesEyebrow:"ඉදිරියේදී",fixturesTitle:"තරග කාලසටහන",fixturesEmptyTitle:"තරග මෙහි පෙන්වනු ඇත",fixturesEmptyText:"තහවුරු කළ කාලසටහන් දත්ත මූලාශ්‍රයක් තවම සම්බන්ධ කර නැහැ. නිල ක්‍රිකට් දින දර්ශන පරීක්ෂා කරන්න.",officialCalendar:"ශ්‍රී ලංකා ක්‍රිකට් ↗",
    resultsEyebrow:"ලකුණු පුවරුව",resultsTitle:"අලුත්ම ප්‍රතිඵල",resultsEmptyTitle:"ප්‍රතිඵල ඉක්මනින්",resultsEmptyText:"විශ්වාසදායක සහ අවසර ලත් ලකුණු මූලාශ්‍රයක් සම්බන්ධ කළ පසු ප්‍රතිඵල පෙන්වමු.",
    aboutEyebrow:"ශ්‍රී ලංකාව වෙනුවෙන්",aboutTitle:"සෑම ක්‍රිකට් රසිකයෙකුටම නිවහනක්.",aboutText:"Lanka Cricket Live යනු ස්වාධීන ක්‍රිකට් තොරතුරු වෙබ් අඩවියකි. අපි තරග විකාශනවල හිමිකරුවන් නොවෙමු. ඒවා අපගේ සේවාදායකවල ගබඩා කිරීම, පටිගත කිරීම හෝ නැවත විකාශනය කිරීම සිදු නොකරමු. සියලු වීඩියෝ නිල විකාශකයාගේ වේදිකාවේම පවතී.",
    footerText:"ස්වාධීන රසික වේදිකාවකි. ශ්‍රී ලංකා ක්‍රිකට් හෝ ICC සමඟ අනුබද්ධ නොවේ.",copyrightPolicy:"හිමිකම් සහ මූලාශ්‍ර ප්‍රතිපත්තිය"
  }
};

let currentLanguage = "en";
let latestLiveStreams = null;
const languageToggle = document.getElementById("languageToggle");
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "si" ? "si" : "en";
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  languageToggle.textContent = language === "en" ? "සිංහල" : "English";
  languageToggle.setAttribute("aria-label", language === "en" ? "Switch to Sinhala" : "Switch to English");
  try { localStorage.setItem("lcl-language", language); } catch (_) {}
  if (latestLiveStreams) renderLiveStreams(latestLiveStreams);
}
languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "si" : "en"));

const liveGrid = document.getElementById("liveGrid");
const liveStatus = document.getElementById("liveStatus");

function liveText(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}
function safeText(value) {
  return String(value || "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[char]));
}
function renderLiveStreams(streams) {
  latestLiveStreams = streams;
  if (!streams.length) {
    liveGrid.innerHTML = "";
    liveStatus.innerHTML = `<span class="status-pulse status-muted"></span>${safeText(liveText("noLiveNow"))}`;
    return;
  }
  liveGrid.innerHTML = streams.map(stream => {
    const title = safeText(stream.title);
    const channel = safeText(stream.channelTitle || liveText("channelUnknown"));
    const videoId = encodeURIComponent(stream.videoId);
    const thumbnail = safeText(stream.thumbnail || "");
    const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
    const player = stream.embedAllowed
      ? `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${videoId}?rel=0" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="embed-note">${safeText(liveText("embedPermissionNote"))}</p>`
      : `<a class="live-thumb" href="${watchUrl}" target="_blank" rel="noopener noreferrer"><img src="${thumbnail}" alt="" loading="lazy"><span class="thumb-play">▶</span></a><p class="embed-note">${safeText(liveText("officialLinkOnly"))}</p>`;
    return `<article class="live-card">
      <div class="live-card-top"><span class="live-pill"><span></span>${safeText(liveText("liveNow"))}</span><span class="live-channel">${channel}</span></div>
      ${player}
      <div class="live-card-body"><h3>${title}</h3><a class="text-link" href="${watchUrl}" target="_blank" rel="noopener noreferrer">${safeText(liveText("watchOfficial"))}</a></div>
    </article>`;
  }).join("");
  liveStatus.innerHTML = `<span class="status-pulse"></span>${safeText(streams.length)} live stream(s) found`;
}
async function loadLiveStreams() {
  if (!liveGrid || !liveStatus) return;
  try {
    const response = await fetch("/.netlify/functions/live-streams", { headers: { "Accept":"application/json" } });
    const data = await response.json().catch(() => ({}));
    if (response.status === 503 && data.code === "API_KEY_MISSING") {
      liveStatus.textContent = liveText("apiNotConfigured");
      return;
    }
    if (!response.ok) throw new Error(data.message || "Request failed");
    renderLiveStreams(Array.isArray(data.streams) ? data.streams : []);
  } catch (error) {
    liveStatus.textContent = liveText("streamLoadError");
  }
}

document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
try {
  const savedLanguage = localStorage.getItem("lcl-language");
  if (savedLanguage === "si") setLanguage("si");
} catch (_) {}

loadLiveStreams();
