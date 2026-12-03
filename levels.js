const LEVELS = {
  1: {
    id: 1,
    chapter: "1. Računalne mreže, protokoli i mrežno adresiranje",
    title: "Level 01: Enkapsulacija podataka (TCP/IP slojevi)",
    briefing: "ZADATAK: Posloži zaglavlja paketa ispravnim redoslijedom od vrha prema dnu (Prijenosni -> Mrežni -> Podatkovni sloj) prije slanja!",
    steps: [
      {
        id: "l4",
        prompt: "Korak 1/3: Podatak dolazi iz aplikacije. Koje zaglavlje dodajemo na Prijenosnom sloju (Layer 4)?",
        options: [
          { label: "TCP Port (Segment)", correct: true, feedback: "Točno! TCP portovi (npr. 80/443) identificiraju aplikaciju na Layer 4." },
          { label: "IPv4 Adresa (Paket)", correct: false, feedback: "Netočno! IP adresa ide tek na Mrežnom sloju (Layer 3)." },
          { label: "MAC Adresa (Okvir)", correct: false, feedback: "Netočno! MAC adresa pripada sloju podatkovne veze (Layer 2)." }
        ]
      },
      {
        id: "l3",
        prompt: "Korak 2/3: Segment prelazi na Mrežni sloj (Layer 3). Što dodajemo za usmjeravanje kroz mreže?",
        options: [
          { label: "MAC Adresa (Okvir)", correct: false, feedback: "Krivo! MAC adresa služi samo za lokalnu mrežu." },
          { label: "IPv4 Adresa (Paket)", correct: true, feedback: "Odlično! Dodane su izvorišna i odredišna IP adresa (nastaje Paket)." },
          { label: "Bitovi (0 i 1)", correct: false, feedback: "Krivo! Pretvorba u bitove dolazi tek na samom kraju (Fizički sloj)." }
        ]
      },
      {
        id: "l2",
        prompt: "Korak 3/3: Paket ide prema lokalnom preklopniku (Switchu). Što dodajemo na Layer 2?",
        options: [
          { label: "MAC Adresa (Okvir / Frame)", correct: true, feedback: "Bravo! Okvir je spreman za prijenos preko mrežne kartice!" },
          { label: "HTTP Zaglavlje", correct: false, feedback: "Krivo! HTTP je na aplikacijskom sloju na samom početku." },
          { label: "Default Gateway", correct: false, feedback: "Krivo! Gateway je logička IP postavka, nije zaglavlje okvira." }
        ]
      }
    ]
  },

  2: {
    id: 2,
    chapter: "1. Računalne mreže, protokoli i mrežno adresiranje",
    title: "Level 02: Mediji za prijenos i fizičko kabliranje",
    briefing: "ZADATAK: Poveži Ured (15m) i Skladište (140m) na Switch u ormaru odabirom ispravnog medija!",
    steps: [
      {
        id: "media_office",
        prompt: "Korak 1/3: Uredsko računalo je udaljeno 15 metara od ormara. Koji medij biraš?",
        options: [
          { label: "UTP Cat6 kabel (RJ45)", correct: true, feedback: "Točno! UTP Cat6 podržava brzine do 1/10 Gbps na udaljenostima do 100 metara." },
          { label: "Optički kabel (Single-Mode)", correct: false, feedback: "Nepotrebno skupo za 15m unutar ureda; switch koristi bakrene RJ45 portove." },
          { label: "Koaksijalni kabel", correct: false, feedback: "Krivo! Koaksijalni kabeli se ne koriste za moderno strukturno kabliranje ureda." }
        ]
      },
      {
        id: "media_warehouse",
        prompt: "Korak 2/3: Skladište je udaljeno 140 metara od glavnog ormara. Što moraš postaviti?",
        options: [
          { label: "UTP Cat5e kabel", correct: false, feedback: "GREŠKA! Maksimalna duljina UTP kabela je 100 metara (signal će oslabiti!)." },
          { label: "Optički kabel (LC konektor)", correct: true, feedback: "Točno! Optika bez problema prenosi signal daleko iznad 100 m i otporna je na smetnje." },
          { label: "Konzolni RS-232 kabel", correct: false, feedback: "Krivo! Konzolni kabel služi samo za lokalno programiranje uređaja." }
        ]
      },
      {
        id: "mac_check",
        prompt: "Korak 3/3: Switch je upaljen. Po kojoj adresi Switch odlučuje na koji port šalje okvir?",
        options: [
          { label: "Po logičkoj IPv4 adresi", correct: false, feedback: "Krivo! Switch (Layer 2) ne čita IP adrese." },
          { label: "Po fizičkoj MAC adresi (48-bit)", correct: true, feedback: "Savršeno! Switch uči MAC adrese i sprema ih u svoju CAM/MAC tablicu." },
          { label: "Po nazivu računala (Hostname)", correct: false, feedback: "Krivo! Hostname se ne koristi za preklapanje okvira." }
        ]
      }
    ]
  },

  3: {
    id: 3,
    chapter: "1. Računalne mreže, protokoli i mrežno adresiranje",
    title: "Level 03: IPv4 adresiranje i dijagnostika (Ping/Gateway)",
    briefing: "ZADATAK: Mreža tvrtke je 192.168.10.0/24, a Router je na 192.168.10.1. Otkloni kvar na Blagajni 1!",
    steps: [
      {
        id: "ip_pc",
        prompt: "Korak 1/3: Blagajna 1 ima IP 192.168.20.15 (Maska 255.255.255.0) i ne vidi mrežu. Što postavljaš?",
        options: [
          { label: "IP: 192.168.10.15", correct: true, feedback: "Točno! Sada je Blagajna 1 u istoj podmreži (192.168.10.0/24) kao i ostatak tvrtke." },
          { label: "IP: 192.168.10.1", correct: false, feedback: "OPREZ! Konflikt IP adresa — tu adresu već koristi Router!" },
          { label: "IP: 192.168.10.255", correct: false, feedback: "GREŠKA! To je Broadcast adresa mreže i ne smije se dodijeliti računalu." }
        ]
      },
      {
        id: "gw_pc",
        prompt: "Korak 2/3: Lokalna mreža radi, ali nema interneta. Koji Default Gateway upisuješ?",
        options: [
          { label: "Gateway: 255.255.255.0", correct: false, feedback: "Krivo! To je maska podmreže, a ne adresa usmjerivača." },
          { label: "Gateway: 192.168.10.1", correct: true, feedback: "Točno! Default Gateway mora biti IP adresa lokalnog sučelja usmjerivača." },
          { label: "Gateway: 127.0.0.1", correct: false, feedback: "Krivo! 127.0.0.1 je Loopback adresa samog računala." }
        ]
      },
      {
        id: "diag_tool",
        prompt: "Korak 3/3: Želiš provjeriti kroz koje sve usmjerivače paket prolazi do vanjskog servera. Koji alat koristiš?",
        options: [
          { label: "ipconfig /all", correct: false, feedback: "Krivo! ipconfig prikazuje samo lokalne postavke mrežne kartice." },
          { label: "traceroute (tracert)", correct: true, feedback: "Odlično! Traceroute prikazuje svaki skok (hop) i usmjerivač na putu paketa!" },
          { label: "arp -a", correct: false, feedback: "Krivo! arp -a prikazuje samo lokalnu tablicu IP-to-MAC preslikavanja." }
        ]
      }
    ]
  }
};