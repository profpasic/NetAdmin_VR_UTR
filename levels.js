const MISSIONS = {
  1: {
    id: 1,
    title: "MISIJA 1: Kabliranje ureda i skladista",
    steps: [
      { target: "PC_BLAGAJNA", hint: "1/4: Pogledaj u PC BLAGAJNU lijevo (15m) da uzmes UTP kabel." },
      { target: "SW_P1", hint: "2/4: Pogledaj u PORT 1 na Switchu da spojis Blagajnu!" },
      { target: "PC_SKLADISTE", hint: "3/4: Pogledaj u SKLADISTE desno (140m) da uzmes Optiku." },
      { target: "SW_SFP25", hint: "4/4: Pogledaj u SFP 25 port na Switchu da spojis Optiku!" }
    ]
  },
  2: {
    id: 2,
    title: "MISIJA 2: Popravak kvara (Troubleshooting)",
    steps: [
      { target: "BROKEN_CABLE", hint: "1/3: Pogledaj u CRVENI OSTECENI KABEL ispod ormara za zamjenu!" },
      { target: "RTR_GIG0", hint: "2/3: Port Gig0/0 na Routeru je ugasen (crven). Pogledaj ga!" },
      { target: "PC_BLAGAJNA", hint: "3/3: Pogledaj u PC BLAGAJNU lijevo da ispravis Default Gateway!" }
    ]
  },
  3: {
    id: 3,
    title: "MISIJA 3: VLAN segmentacija (Uprava i Gosti)",
    steps: [
      { target: "SW_P1", hint: "1/3: Pogledaj u PORT 1 na Switchu za postavljanje u VLAN 10." },
      { target: "SW_P2", hint: "2/3: Pogledaj u PORT 2 na Switchu za postavljanje u VLAN 20." },
      { target: "SW_P24", hint: "3/3: Pogledaj u PORT 24 na Switchu za 802.1Q TRUNK!" }
    ]
  }
};
