// Wide-open prompts, built from the written answer lists.
//   ANY:  "Name anything to do with Linux" pools every related list, plus the obvious words below
//   PAIR: "Name a data structure or a sorting algorithm" accepts answers to either
// No spelling rules, and nothing with fewer than MIN_ANSWERS answers is ever dealt.
const SRC = typeof module !== "undefined" ? require("./twists.js") : { WRITTEN, BY_ID };
const parse_ = typeof module !== "undefined" ? require("./bank.js").parse : parse;
const MIN_ANSWERS = 20, PAIR_COUNT = 705, PAIR_PER = 25;
// category | topic | prompts to pool ("cat:X" takes a whole category) | obvious answers to add
const ANY_LINES = `
Computer science|computer science|cat:Computer science cat:Programming cat:Data and cloud 60 61 71 33 7 0|Computer,Algorithm,Coding=programming,Code,Data,Software,Binary,Hardware,AI=artificial intelligence,Internet,Math=maths
Computer science|computers|cat:Hardware 18 33 34 73 79 129 231 240|Computer,Laptop,Keyboard,Mouse,Screen=monitor,Internet,Software
Networking|networking|cat:Networking|Network,Internet,Router,Wi-Fi=wifi,Server,IP address=ip
Networking|the internet|0 5 20 83 86 140 141 142 144 148 149 192 237 134 29 153 230|Internet,Website=web page=webpage,Wi-Fi=wifi,Web=world wide web=www,Email,Router,Online,Link=hyperlink
Networking|Wi-Fi or wireless tech|36 37 158 177 157 159|Wi-Fi=wifi,Router,Password=wifi password,Signal,Hotspot,Antenna
Networking|a home network|1 38 47 140 149 156 159 158 234|Router,Modem,Wi-Fi=wifi,Smart TV,Phone,Laptop
Networking|servers|68 120 160 190 32 6 119|Server,Rack,Web server,Cloud,Data center=data centre
Networking|IP addresses and DNS|5 42 44 146 147 163 141|IP address=ip,DNS,Domain=domain name,Subnet
Networking|network cables and signals|38 14 157 140 145|Cable,Ethernet,Fiber=fibre
Security|cybersecurity|cat:Security|Hacker,Hacking,Password,Virus,Antivirus,Firewall,Encryption
Security|hacking|8 9 12 48 49 136 155 167 168 169 170 177 178|Hacker,Hacking,Password,Virus,Dark web,Code
Security|passwords and logging in|11 59 171 172 174 170|Password,Username,Login=log in=sign in,Email,Account
Security|encryption and secret codes|10 165 166 43|Encryption,Key,Password,Code,Cipher
Security|malware and viruses|9 48 175 179 173|Virus=computer virus,Malware,Antivirus,Hacker
Security|privacy|176 164 43 59 54 174|Privacy,Password,Cookies,VPN,Tracking
Security|scams and online crime|8 52 168 170 172 176|Scam,Phishing,Hacker,Spam,Fraud
Hardware|computer hardware|cat:Hardware|Computer,Laptop,Hardware,Screen
Hardware|building a gaming PC|13 60 61 63 138 180 181 182 183 185 187|PC=computer,Monitor,Keyboard,Mouse,RGB=rgb lights
Hardware|storage and memory|16 61 69 118 78 119 138|Hard drive=hard disk=hdd,SSD,Memory,Storage,USB drive=usb stick=flash drive,Cloud
Hardware|processors and chips|17 60 107 181 189 66|CPU=processor,Chip=microchip,Core,Silicon,GPU
Hardware|graphics and displays|64 180 187 220|Screen,Monitor,Pixel,Graphics card=gpu,HDMI
Hardware|keyboards and mice|15 184 185 81|Keyboard,Mouse,Click,Typing,Key
Hardware|sound and audio tech|186 232 194|Headphones,Speaker,Microphone=mic,Bluetooth,Volume
Hardware|phones and mobile tech|70 188 149 74 192|Phone=smartphone=cell phone,iPhone,Android,App,Charger,Screen
Hardware|power and batteries|183 191 182|Battery,Charger,Power cord=power cable,Electricity,Plug
Hardware|printers|62 236|Printer,Paper,Ink,Toner,Printing
Hardware|electronics and circuits|189 183 66 101|Circuit,Battery,Wire,Chip,Circuit board=pcb
Hardware|robots, gadgets or smart devices|66 156 188 223|Robot,Smart home,Alexa=echo,Drone,Smart watch=smartwatch
Software|software|cat:Software|Software,App=application,Program,Windows,Update
Software|Windows|73 79 80 81 75 231 202 41|Windows,Microsoft,Start menu,Taskbar,Update=windows update,Blue screen=bsod
Software|Linux|19 21 78 82 196 197 199|Linux,Terminal,Penguin=tux,Open source,Kernel
Software|Apple|201 74|Apple,iPhone,Mac,iPad,Steve Jobs,App Store,Siri
Software|Google|200 104 83|Google,Search,Android,Chrome
Software|Microsoft|202 73 75 79|Microsoft,Windows,Bill Gates,Xbox,Office
Software|video games or gaming|139 206 96 34 220|Video game=game,Controller,Console,Gaming PC,Xbox,PlayStation
Software|web browsers and searching|20 83 164|Browser,Google,Tab=tabs,Search,Bookmark,Website
Software|apps on your phone|72 192 193 59 82|App,Messages=texting,Camera,Game
Software|files and folders|22 78 194 195 231 118|File,Folder,Document,Download=downloads,Zip=zip file
Software|photos, video or design|76 194 203 204|Photo,Video,Photoshop,Camera,Filter
Software|operating systems|18 19 73 74 78 106 129|Operating system=os,Windows,Mac=macos,Linux,Desktop
Software|working from home|72 75 193 118 84|Laptop,Email,Video call,Webcam,Wi-Fi=wifi
Software|spreadsheets and office work|75 205 193 116|Spreadsheet,Excel,Email,Table,Document,Printer
Programming|programming|cat:Programming|Code,Coding,Programming,Bug,Computer,Programmer=developer
Programming|making a website|28 86 87 97 120 121 214 230 212|Website,HTML,CSS,JavaScript=js,Domain=domain name,Code
Programming|Python or data science|93 105 213 228 27|Python,Data,Code,Snake
Programming|bugs, errors or crashes|88 123 130 216 29 49|Bug,Error,Crash,Glitch,Blue screen=bsod
Programming|working on a coding team|89 90 92 95 91 217 211|Code,Team,Meeting,Git,Bug,Deadline
Programming|making a video game|96 220 139 24|Game,Code,Character,Level,Graphics
Programming|programming languages|24 208 209 210 111 85|Language=programming language,Code,Syntax,Variable
Programming|things you see in code|85 27 94 98 211 213 216|Code,Variable,Function,Comment,Bug,Semicolon,Bracket=brackets
Computer science|AI or machine learning|104 105 228 93|AI=artificial intelligence,Robot,Chatbot,Data,Machine learning
Computer science|algorithms and data structures|25 26 99 100 109 108|Algorithm,Sorting=sort,Search,Data
Computer science|math used in computing|221 228 101 102 100|Math=maths,Number,Binary,Addition=add,Algebra
Computer science|binary, logic or bits|101 102 71 94 27|Binary,Bit,Byte,One=1,Zero=0,Logic
Computer science|crypto, blockchain or quantum computing|224 165 10|Crypto=cryptocurrency,Bitcoin,Blockchain,Quantum computer
Data and cloud|data|30 31 115 116 117 225 226 227 228 97|Data,Database,Spreadsheet,Table,Number=numbers
Data and cloud|the cloud|32 112 114 118 229 113|Cloud,Server,Storage,AWS=amazon web services,iCloud
Data and cloud|databases|30 31 115 117 225|Database,Data,SQL,Table,Row,Column
Data and cloud|charts, numbers and statistics|226 228 116 205|Chart,Graph,Number=numbers,Average,Percentage=percent,Data
IT support|IT support|cat:IT support|Restart=reboot,Computer,Password,Ticket,Phone call=phone,Internet
IT support|a computer that will not work|122 123 129 130 179 191 232 234|Restart=reboot,Virus,Broken,Slow,Frozen=freeze,Error
IT support|a job in tech|124 125 53 95 233 235|Programmer=developer=software engineer,Laptop,Office,Computer,Meeting,Salary
History|the history of computing|cat:History|Computer,Internet,Apple,Microsoft,Windows
History|1990s or early internet tech|34 135 237 73 131 206 134|Internet,Dial-up=dialup,Windows 95,Nokia,Floppy disk=floppy,Email
History|tech companies|17 39 51 65 110 132 187 239|Apple,Google,Microsoft,Amazon,Samsung
History|famous people in tech|33 132 169 238|Bill Gates=gates,Steve Jobs=jobs,Elon Musk=musk,Mark Zuckerberg=zuckerberg
`;
const hash_ = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
// joins lists: an answer found twice keeps its commonest rarity and every alias; one 100-point answer survives
const pool = (id, lists) => {
  const by = new Map();
  for (const a of lists.flat()) {
    const old = by.get(a.keys[0]);
    if (!old) by.set(a.keys[0], { name: a.name, tier: a.tier, keys: [...a.keys] });
    else { old.tier = Math.min(old.tier, a.tier); old.keys = [...new Set([...old.keys, ...a.keys])]; }
  }
  const answers = [...by.values()], top = Math.max(...answers.map(a => a.tier)), best = answers.filter(a => a.tier === top), gem = best[hash_(id) % best.length];
  answers.forEach(a => { if (a === gem) a.tier = 5; else if (a.tier === 5) a.tier = 4; });
  return answers;
};
const ANY = ANY_LINES.trim().split("\n").map(l => {
  const [cat, topic, from, basics] = l.split("|");
  const src = [...new Set(from.split(/ (?=cat:|\d)/).flatMap(t => t.startsWith("cat:") ? SRC.WRITTEN.filter(p => p.cat === t.slice(4)) : [SRC.WRITTEN[+t]]))];
  const id = "a" + topic.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { id, cat, q: `Name anything to do with ${topic}`, answers: pool(id, [parse_(basics, 0), ...src.map(p => p.answers)]), src: src.map(p => p.id), wide: 1 };
});
const PLAY = SRC.WRITTEN.filter(p => p.answers.length >= MIN_ANSWERS);
const NEAR = { Networking: "Security", Hardware: "IT support", Software: "Programming", "Computer science": "Programming", "Data and cloud": "Computer science", History: "Software", Security: "IT support" };
const simple = SRC.WRITTEN.filter(p => !/ or |,|"/.test(p.q)), options = [];
simple.forEach((a, i) => simple.slice(i + 1).forEach(b => {
  if ((a.cat === b.cat || NEAR[a.cat] === b.cat || NEAR[b.cat] === a.cat) && a.answers.length + b.answers.length >= 40) options.push([a, b, hash_(a.id + "+" + b.id) - (a.cat === b.cat ? 3e9 : 0)]);
}));
const usedIn = {}, PAIR = [];
for (const [a, b] of options.sort((x, y) => x[2] - y[2])) {
  if (PAIR.length === PAIR_COUNT) break;
  if ((usedIn[a.id] || 0) >= PAIR_PER || (usedIn[b.id] || 0) >= PAIR_PER) continue;
  usedIn[a.id] = (usedIn[a.id] || 0) + 1; usedIn[b.id] = (usedIn[b.id] || 0) + 1;
  const id = `p${a.id}-${b.id}`;
  PAIR.push({ id, cat: a.cat, q: `${a.q}, or ${b.q.slice(5)}`, answers: pool(id, [a.answers, b.answers]), src: [a.id, b.id], wide: 2 });
}
[...ANY, ...PAIR].forEach(p => SRC.BY_ID.set(p.id, p));
if (typeof module !== "undefined") module.exports = { PLAY, ANY, PAIR, BY_ID: SRC.BY_ID };
