const MISSIONS = {
  1: {
    id: 1,
    title: "MISIJA 1: Kabliranje ureda i skladišta (Layer 1)",
    steps: [
      { target: "PC_BLAGAJNA", hint: "KORAK 1/4: Pogledaj u PC BLAGAJNU lijevo (15m od ormara) da uzmeš njen kabel." },
      { target: "SW_P1", hint: "KORAK 2/4: U ruci imaš UTP Cat6. Pogledaj u PORT 1 na Switchu da ga spojiš!" },
      { target: "PC_SKLADISTE", hint: "KORAK 3/4: Pogledaj u SKLADIŠTE desno (140m udaljenosti - treba Optika!)." },
      { target: "SW_SFP25", hint: "KORAK 4/4: U ruci imaš OPTIKU LC. Pogledaj u SFP 25 port na Switchu!" }
    ]
  },
  2: {
    id: 2,
    title: "MISIJA 2: Popravak kvara u poslovnici (Troubleshooting)",
    steps: [
      { target: "BROKEN_CABLE", hint: "KVAR 1/3: Pronađi CRVENI OŠTEĆENI KABEL ispod ormara i pogledaj ga za zamjenu!" },
      { target: "RTR_GIG0", hint: "KVAR 2/3: Router port Gig0/0 svijetli CRVENO (ugasen). Pogledaj ga za 'no shutdown'!" },
      { target: "PC_BLAGAJNA", hint: "KVAR 3/3: Pogledaj u PC BLAGAJNU lijevo da ispraviš krivi Default Gateway!" }
    ]
  },
  3: {
    id: 3,
    title: "MISIJA 3: Odvajanje mreža (VLAN 10 i VLAN 20)",
    steps: [
      { target: "SW_P1", hint: "KORAK 1/3: Pogledaj u PORT 1 (Blagajna) da ga prebaciš u VLAN 10 (Uprava)." },
      { target: "SW_P2", hint: "KORAK 2/3: Pogledaj u PORT 2 (Skladište) da ga prebaciš u VLAN 20 (Radnici)." },
      { target: "SW_P24", hint: "KORAK 3/3: Pogledaj u PORT 24 (Uplink) da uključiš 802.1Q TRUNK prema Routeru!" }
    ]
  }
};
