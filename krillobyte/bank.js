// Each prompt: [category, question, six tiers from most common to rarest].
// Answers are comma separated; aliases follow "=".
const BANK = [
["Networking","Name a network protocol",["HTTP=hypertext transfer protocol,HTTPS","FTP=file transfer protocol,TCP=transmission control protocol,IP=internet protocol,DNS=domain name system","SSH=secure shell,UDP=user datagram protocol,SMTP,DHCP,Telnet","ICMP,ARP,SNMP,IMAP,POP3=pop,NTP,TLS=ssl","BGP,OSPF,LDAP,RDP,SIP,QUIC,MQTT,SFTP,TFTP","EIGRP,VRRP,IS-IS,SCTP,CoAP,LLDP,IGMP,Gopher,NNTP,RTP"]],
["Networking","Name a piece of network hardware",["Router","Modem,Switch=network switch","Firewall,Hub,Access point=wap=wireless access point,Server","Repeater=range extender=extender,Bridge,Ethernet cable=patch cable,Network card=nic=network interface card,Gateway","Load balancer,Patch panel,Antenna,Media converter,Wireless controller=wlc","SFP transceiver=sfp=transceiver,Network tap=tap,CSU/DSU=csu,ONT=optical network terminal,DSLAM,CMTS"]],
["Networking","Name a layer of the OSI model",["Physical=layer 1","Application=layer 7","Network=layer 3","Transport=layer 4","Data link=layer 2=datalink","Session=layer 5,Presentation=layer 6"]],
["Networking","Name a type of network by scope or design",["LAN=local area network,WAN=wide area network","WLAN=wireless lan,VPN=virtual private network","MAN=metropolitan area network,PAN=personal area network","VLAN=virtual lan,SAN=storage area network,Intranet","CAN=campus area network,Extranet,Mesh=mesh network,Ad hoc","SD-WAN,Overlay network=overlay,VXLAN,Body area network=ban,DMZ=screened subnet=perimeter network"]],
["Networking","Name a network topology",["Star","Ring","Bus","Mesh=full mesh,Tree","Hybrid,Point to point,Partial mesh","Hub and spoke,Daisy chain,Spine leaf=leaf spine,Extended star,Star bus,Dual ring"]],
["Networking","Name a DNS record type",["A","MX=mail exchange","CNAME=canonical name,AAAA=quad a","TXT=text,NS=name server","PTR=pointer,SOA=start of authority,SRV=service","CAA,DS,DNSKEY,NAPTR,TLSA,RRSIG,SSHFP,HTTPS,SVCB,NSEC"]],
["Networking","Name a service with a well-known TCP or UDP port below 1024",["HTTP,HTTPS","FTP,SSH","DNS,SMTP,Telnet","DHCP,POP3,IMAP,NTP","SNMP,LDAP,SMB,TFTP,Kerberos,LDAPS","Syslog,BGP,Finger,Gopher,NNTP,LPD,Ident,Rsync,Whois,Echo"]],
["Networking","Name a networking command-line tool",["ping","ipconfig,ifconfig","tracert=traceroute,nslookup","netstat,ssh,curl,telnet","dig,arp,route,wget,nmap,ip","tcpdump,mtr,pathping,netsh,ss,iperf=iperf3,ethtool,netcat=nc,whois,nbtstat"]],
["Security","Name a type of cyberattack",["Phishing,DDoS=dos=denial of service","Malware,Ransomware,Virus","SQL injection=sqli,Brute force,Man in the middle=mitm=on path","Spear phishing,XSS=cross site scripting,Social engineering,Trojan=trojan horse,Zero day","CSRF=cross site request forgery,Credential stuffing,DNS spoofing=dns poisoning,Password spraying,Whaling,Smishing,Vishing","ARP spoofing=arp poisoning,Evil twin,Session hijacking,Watering hole,Smurf attack=smurf,VLAN hopping,SSRF,Typosquatting,Buffer overflow,Rainbow table"]],
["Security","Name a kind of malware",["Virus","Trojan=trojan horse,Ransomware","Spyware,Worm","Adware,Rootkit,Keylogger","Botnet=bot,Backdoor,Scareware,Logic bomb","Cryptominer=cryptojacker,Fileless malware=fileless,Infostealer=stealer,Wiper,RAT=remote access trojan,Bootkit,Dropper"]],
["Security","Name an encryption or hashing algorithm",["AES=advanced encryption standard","RSA,SHA-256=sha256=sha","MD5,SHA-1","DES,Triple DES=3des,bcrypt","Blowfish,Diffie-Hellman,ECC=elliptic curve,Argon2,SHA-3","Twofish,ChaCha20,Serpent,RC4,scrypt,ElGamal,Whirlpool,Ed25519,Camellia,RIPEMD-160=ripemd,BLAKE2"]],
["Security","Name an authentication factor or method",["Password","Fingerprint=biometrics,PIN","Face ID=facial recognition=face recognition,2FA=mfa=two factor","Security question,OTP=one time password,Authenticator app","Smart card,Passkey,Security key=yubikey=hardware token,SSO=single sign on","Retina scan=iris scan,Voice recognition,Certificate=client certificate,Kerberos ticket=kerberos,Magic link,Vein scan=palm vein,Gait analysis=gait"]],
["Security","Name a cybersecurity tool",["Antivirus,Firewall","Wireshark,VPN","Nmap,Metasploit,Kali Linux=kali","Burp Suite=burp,John the Ripper=john,Nessus","Hashcat,Snort,Aircrack-ng=aircrack,Splunk,Hydra","Ghidra,Suricata,BloodHound,Mimikatz,Zeek,OSSEC,Nikto,YARA,OpenVAS,Volatility"]],
["Hardware","Name a component inside a desktop PC",["CPU=processor,RAM=memory","GPU=graphics card=video card,Motherboard","Hard drive=hdd,SSD=solid state drive,Power supply=psu","Fan=case fan,Heat sink=heatsink=cpu cooler","Sound card,Network card=nic,CMOS battery=battery,Optical drive=dvd drive","VRM,Chipset,BIOS chip=bios,Thermal paste,Standoff=standoffs,Riser card=riser,Capacitor"]],
["Hardware","Name a computer port or connector",["USB,HDMI","USB-C=type c,Ethernet=rj45","VGA,DisplayPort,Headphone jack=audio jack=3.5mm","DVI,Thunderbolt,SATA","PS/2,Serial=rs232=db9,FireWire=ieee 1394,PCIe=pci express,eSATA","Parallel=lpt,RJ11,Molex,TOSLINK=optical audio=spdif,SCSI,Kensington lock=kensington,M.2,OCuLink"]],
["Hardware","Name a computer input device",["Mouse,Keyboard","Microphone,Touchscreen","Webcam=camera,Trackpad=touchpad,Controller=gamepad","Scanner,Joystick,Stylus=pen","Drawing tablet=graphics tablet,Trackball,Barcode scanner=barcode reader,Fingerprint reader","Light pen,Light gun,MIDI keyboard=midi controller,TrackPoint=pointing stick,Punch card reader,Dance pad,Eye tracker,Data glove"]],
["Hardware","Name a data storage medium",["USB drive=flash drive=thumb drive,Hard drive=hdd","SSD=solid state drive,CD","SD card=memory card,DVD,Floppy disk=floppy","Blu-ray,Cloud=cloud storage,microSD","Magnetic tape=tape,Zip disk,Punch card,LTO=lto tape","Drum memory=magnetic drum,LaserDisc,Jaz disk=jaz,MiniDisc,CompactFlash,Core memory=magnetic core,DNA=dna storage,Punched tape=paper tape"]],
["Hardware","Name a company that makes or designs chips",["Intel,Nvidia","AMD","Apple,Qualcomm","Samsung,TSMC,Arm","MediaTek,Broadcom,Texas Instruments=ti,IBM,Micron","Marvell,NXP,Infineon,STMicroelectronics,Zilog,Renesas,Ampere,SiFive,Cerebras,GlobalFoundries,Analog Devices"]],
["Software","Name an operating system",["Windows","macOS=mac os,Linux,iOS","Android,Ubuntu,ChromeOS","Debian,Unix,MS-DOS=dos,Fedora,iPadOS","FreeBSD,Arch Linux=arch,Red Hat=rhel,Linux Mint=mint,Solaris","Haiku,BeOS,OS/2,Plan 9,AmigaOS,OpenBSD,VMS=openvms,CP/M,ReactOS,TempleOS,MINIX,AIX,QNX"]],
["Software","Name a Linux distribution",["Ubuntu","Debian,Fedora,Kali=kali linux","Arch=arch linux,Linux Mint=mint","Red Hat=rhel,CentOS,Manjaro,Pop!_OS=pop os","openSUSE=suse,Gentoo,Alpine,Rocky Linux=rocky,elementary OS","Slackware,NixOS,Void=void linux,Tails,Puppy Linux=puppy,Qubes OS=qubes,Zorin,AlmaLinux,EndeavourOS,Knoppix"]],
["Software","Name a web browser, past or present",["Chrome=google chrome","Safari,Firefox","Edge=microsoft edge,Internet Explorer=ie,Opera","Brave,DuckDuckGo,Tor=tor browser","Vivaldi,Netscape=netscape navigator,Opera GX,Chromium,Arc","Lynx,Mosaic=ncsa mosaic,Konqueror,Falkon,Waterfox,Pale Moon,Camino,WorldWideWeb=nexus,Ladybird,LibreWolf,SeaMonkey"]],
["Software","Name a Linux or Unix command",["ls,cd","sudo,mkdir,rm","cat,cp,mv,pwd","grep,chmod,touch,echo,man","find,ps,top,kill,chown,tail,head,sed","awk,xargs,tee,strace,uniq,cron=crontab,lsof,dd,nohup,tr,cut,umask,yes"]],
["Software","Name a file extension",[".exe=exe,.pdf=pdf",".doc=doc=docx,.jpg=jpg=jpeg,.png=png,.txt=txt",".mp3=mp3,.mp4=mp4,.zip=zip,.gif=gif",".html=html,.csv=csv,.xls=xls=xlsx,.py=py,.ppt=ppt=pptx",".json=json,.iso=iso,.dll=dll,.svg=svg,.js=js,.css=css,.bat=bat",".yaml=yaml=yml,.tar=tar,.dmg=dmg,.parquet=parquet,.pcap=pcap,.toml=toml,.ps1=ps1,.wasm=wasm,.vmdk=vmdk,.reg=reg"]],
["Software","Name a text editor or IDE",["Notepad,VS Code=visual studio code=vscode","Visual Studio,Notepad++","Vim=vi,PyCharm,Sublime Text=sublime","Eclipse,IntelliJ IDEA=intellij,Xcode,Atom,nano","Emacs,Android Studio,NetBeans,Neovim=nvim,WebStorm,Cursor","Zed,Helix,Kate,gedit,TextMate,BBEdit,ed,Code::Blocks=codeblocks,Geany,Kakoune,acme"]],
["Programming","Name a programming language",["Python,Java","JavaScript=js,C++=cpp,C","C#=c sharp=csharp,Ruby,PHP,Swift","Go=golang,Rust,TypeScript=ts,Kotlin,R","Perl,Scala,COBOL,Fortran,Lua,Pascal,BASIC","Haskell,Erlang,Elixir,Ada,Prolog,APL,OCaml,Zig,Smalltalk,Forth,Julia,Nim,Lisp,Brainfuck,Simula"]],
["Programming","Name a data structure",["Array,List","Linked list,Stack,Queue","Tree,Hash table=hash map=hashmap=dictionary=map,Graph","Binary tree,Heap,Set","Binary search tree=bst,Trie=prefix tree,Priority queue,Deque=double ended queue,Tuple","B-tree,Red-black tree,AVL tree,Skip list,Bloom filter,Segment tree,Disjoint set=union find,Rope,Circular buffer=ring buffer,Fenwick tree,Splay tree"]],
["Programming","Name a sorting algorithm",["Bubble sort=bubble","Quicksort=quick","Merge sort=merge","Insertion sort=insertion,Selection sort=selection","Heapsort=heap,Radix sort=radix,Bucket sort=bucket","Timsort,Shell sort=shell,Counting sort=counting,Bogosort=bogo,Introsort,Cocktail sort=cocktail shaker sort,Comb sort,Gnome sort,Pancake sort,Cycle sort,Tree sort"]],
["Programming","Name a primitive or built-in data type",["Integer=int,String","Boolean=bool,Float","Character=char,Double","Long,Array,Null=none","Short,Byte,Decimal,List,Date","BigInt,Symbol,Unsigned integer=unsigned int=uint,Void,Complex,Enum,Nibble,Undefined"]],
["Programming","Name a web framework or front-end library",["React=reactjs","Angular,Vue=vuejs","Django,Bootstrap,jQuery","Flask,Next.js=nextjs,Laravel,Express=expressjs","Svelte,Ruby on Rails=rails,Spring=spring boot,ASP.NET=asp,Tailwind=tailwind css,FastAPI","Ember=emberjs,Backbone=backbonejs,Solid=solidjs,Phoenix,Astro,Remix,Nuxt=nuxtjs,Symfony,Preact,htmx,Qwik,Gin"]],
["Programming","Name an HTTP status code",["404=not found","200=ok","500=internal server error,403=forbidden","301=moved permanently,400=bad request,401=unauthorized,502=bad gateway","503=service unavailable,201=created,302=found,504=gateway timeout,204=no content,429=too many requests","418=im a teapot=teapot,304=not modified,410=gone,451=unavailable for legal reasons,100=continue,101=switching protocols,409=conflict,307=temporary redirect,308=permanent redirect,507=insufficient storage"]],
["Data and cloud","Name a database system",["MySQL,SQL Server=mssql=microsoft sql server","MongoDB=mongo,Oracle=oracle database,PostgreSQL=postgres","SQLite,Microsoft Access=access,Redis","MariaDB,Firebase=firestore,DynamoDB,Cassandra","Neo4j,Snowflake,Elasticsearch,CouchDB,BigQuery,Db2","CockroachDB,InfluxDB,HBase,DuckDB,ClickHouse,FoxPro,Memcached,dBase,Couchbase,ScyllaDB,TimescaleDB,Informix"]],
["Data and cloud","Name a SQL keyword",["SELECT","FROM,WHERE","INSERT,DELETE,UPDATE,JOIN","ORDER BY=order,GROUP BY=group,CREATE,DROP","HAVING,DISTINCT,ALTER,UNION,LIMIT,INNER JOIN=inner,LEFT JOIN=left","TRUNCATE,COALESCE,MERGE,EXPLAIN,ROLLBACK,INTERSECT,EXCEPT,GRANT,REVOKE,PARTITION BY=partition,CROSS JOIN=cross,COMMIT"]],
["Data and cloud","Name a cloud provider or hosting platform",["AWS=amazon web services=amazon","Google Cloud=gcp=google,Azure=microsoft azure","Oracle Cloud=oracle=oci,IBM Cloud=ibm","DigitalOcean,Cloudflare,Heroku,GoDaddy","Vercel,Netlify,Linode=akamai,Alibaba Cloud=alibaba,Rackspace","Hetzner,Vultr,OVHcloud=ovh,Scaleway,Fly.io=fly,Render,Railway,Tencent Cloud=tencent,Backblaze,UpCloud"]],
["History","Name a pioneer of computing",["Bill Gates=gates,Steve Jobs=jobs","Alan Turing=turing,Steve Wozniak=wozniak","Ada Lovelace=lovelace,Charles Babbage=babbage,Tim Berners-Lee=berners lee","Linus Torvalds=torvalds,Grace Hopper=hopper,Dennis Ritchie=ritchie","John von Neumann=von neumann,Vint Cerf=cerf,Ken Thompson=thompson,Claude Shannon=shannon,Donald Knuth=knuth","Edsger Dijkstra=dijkstra,Radia Perlman=perlman,Margaret Hamilton=hamilton,Konrad Zuse=zuse,Bob Kahn=kahn,Douglas Engelbart=engelbart,Barbara Liskov=liskov,Alan Kay=kay,Tony Hoare=hoare,John McCarthy=mccarthy,Paul Baran=baran"]],
["History","Name a computer or console from before 2000",["PlayStation=ps1,Macintosh=mac","Commodore 64=c64,Nintendo 64=n64,iMac","Apple II=apple 2,Atari 2600=atari,IBM PC,NES","ENIAC,Amiga,ZX Spectrum=spectrum,Game Boy","Altair 8800=altair,TRS-80,UNIVAC,Sega Genesis=mega drive,BBC Micro","Colossus,PDP-11,PDP-8,NeXTcube=next,Xerox Alto=alto,Osborne 1=osborne,Cray-1=cray,Commodore PET=pet,Apple Lisa=lisa,EDSAC,Z3=zuse z3,Acorn Archimedes=archimedes"]]
];

// For each prompt above, in order: the "too clever" answers | the one 100-point answer.
const PICKS = [
"ICMP,BGP|Gopher",
"Repeater,Load balancer|Network tap",
"Presentation|Session",
"VLAN|Body area network",
"Mesh|Spine leaf",
"PTR,SOA|NAPTR",
"NTP,SNMP|Finger",
"netstat,nmap|mtr",
"Man in the middle,Zero day|Smurf attack",
"Rootkit,Keylogger|Logic bomb",
"bcrypt,Blowfish|Whirlpool",
"Retina scan,Passkey|Gait analysis",
"Wireshark,Nmap|BloodHound",
"CMOS battery,Thermal paste|Standoff",
"Thunderbolt,FireWire|Kensington lock",
"Stylus,Trackball|Dance pad",
"Floppy disk,Magnetic tape|DNA",
"TSMC,Arm|Zilog",
"Unix,FreeBSD|TempleOS",
"Arch,Gentoo|Knoppix",
"Netscape,Tor|WorldWideWeb",
"grep,awk|yes",
".iso,.dll|.pcap",
"Vim,Emacs|ed",
"COBOL,Rust|Simula",
"Heap,Trie|Rope",
"Bogosort,Heapsort|Pancake sort",
"BigInt,Enum|Nibble",
"Svelte,jQuery|htmx",
"418,403|451",
"PostgreSQL,Redis|FoxPro",
"HAVING,TRUNCATE|COALESCE",
"DigitalOcean,Linode|Hetzner",
"Ada Lovelace,Grace Hopper|Radia Perlman",
"ENIAC,Commodore 64|Colossus"
];

const norm = s => s.toLowerCase().replace(/n!/g, "nfactorial").replace(/²/g, "2").replace(/[^a-z0-9+#]/g, "");
// Six written groups become the six scoring tiers:
// 0 default, 1 too clever, 2 power user, 3 sysadmin, 4 kernel level, 5 one in a krillobyte
const parse = (list, tier) => list.split(",").map(a => {
  const keys = a.split("=");
  return { name: keys[0], tier, keys: keys.map(norm).filter(Boolean) };
});
const PROMPTS = BANK.map(([cat, q, groups], id) => {
  const [clever, gem] = PICKS[id].split("|"), cl = clever.split(",");
  const answers = groups.flatMap((g, i) => parse(g, [0, 0, 2, 2, 3, 4][i]));
  answers.forEach(a => { if (a.name === gem) a.tier = 5; else if (cl.includes(a.name)) a.tier = 1; });
  return { id, cat, q, answers };
});
const EXTRA = typeof module !== "undefined" ? require("./bank2.js") : BANK2;
// Ids are saved in players' browsers: only ever add prompts at the end of BANK2.
EXTRA.forEach(([cat, q, groups]) => PROMPTS.push({ id: PROMPTS.length, cat, q, answers: groups.flatMap((g, t) => parse(g, t)) }));
const LINES = typeof module !== "undefined" ? require("./bank3.js") : BANK3;
LINES.split("\n").filter(Boolean).forEach(l => {
  const [cat, q, ...groups] = l.split("|");
  PROMPTS.push({ id: PROMPTS.length, cat, q, answers: groups.flatMap((g, t) => parse(g, t)) });
});
if (typeof module !== "undefined") module.exports = { BANK, PICKS, PROMPTS, norm, parse };
