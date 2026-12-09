// ============================================================================
//  Déchiffrage Guitare — les niveaux (contenu pédagogique)
//  © 2026 Mickael Le Van – Tous droits réservés (voir LICENSE).
//
//  Chaque ligne est un niveau, dans l'ordre. On peut en ajouter, en retirer ou les déplacer
//  sans toucher au code : la numérotation se refait toute seule.
//
//  LECTURE DE NOTES
//    t            : la petite phrase affichée sous le niveau, qui dit ce qu'il contient
//    zones        : où jouer. Quand il y en a plusieurs, l'appli en tire une à chaque partition.
//                   p0 = 1re position (cordes à vide, cases 1 à 3), p2 = cases 2 à 5, p5 = cases 5 à 8,
//                   p7 = cases 7 à 10, p9 = cases 9 à 12, s6 à s1 = le long d'une corde (6 = Mi grave), cases 0 à 12.
//                   Une corde sur quelques cases : "s1:0-3" = corde de Mi aigu, cases 0 à 3 ("s1:0-0" = le Mi à vide seul).
//                   La 1re position sur quelques cordes : "p0:1-3" = cordes 1 à 3 (Mi aigu, Si, Sol), cases 0 à 3.
//    armures      : nombre d'altérations à la clé, + pour les dièses, − pour les bémols ([0, 1, -1] = C, G, F).
//                   L'appli en tire une à chaque partition. "change" = l'armure change en cours de route.
//    rythme       : valeur la plus courte. 1 rondes, 2 blanches, 3 noires, 4 croches, 6 triolets de croches,
//                   7 doubles croches, 8 tout mélangé. Les valeurs plus longues et les silences restent présents.
//    intervalle   : le plus grand saut. 1 seconde, 2 tierce, 3 quarte, 4 quinte, 5 sixte, 6 septième, 7 octave
//    modulations  : "none" aucune ; "rel" vers le relatif mineur ; "vois" relatif mineur, ton de la dominante
//                   et ton de la sous-dominante ; "tous" les cinq tons voisins. L'armure ne change pas :
//                   les notes nouvelles s'écrivent avec des altérations accidentelles.
//    articulations: "none", "stacc" (piqué), "acc" (accent), "marc" (chevron), "mix" (mélangées)
//    motifs       : motifs de la boîte à outils, chaque niveau garde les précédents. 0 aucun (mouvement libre) ;
//                   1 gammes en groupes de 3 et de 4 ; 2 + tierces alternées, arpèges brisés par 3 ;
//                   3 + quartes, approches chromatiques (par en dessous, par au-dessus) ;
//                   4 + enclosures (diatonique au-dessus et chromatique en dessous, chromatique des deux côtés,
//                   double chromatique en dessous, bebop). Les approches et enclosures demandent des croches au moins.
//  L'accompagnement (pop, funk, reggae, swing) se choisit à côté du niveau : la partition suit alors une grille d'accords
//  écrite au-dessus de la portée ; aux niveaux en noires ou plus lentes, la même grille de 4 accords sert tout du long.
//
//  LECTURE DE GRILLE
//    accords      : 1 accords ouverts, 2 ouverts et accords 7, 3 power chords, 4 majeurs et mineurs toutes
//                   tonalités, 5 accords à 4 sons, 6 accords enrichis
//    rythme       : 1 rondes, 2 blanches, 3 noires, 4 croches, 7 doubles croches (funk)
//    parMesure    : "0.5" un accord pour 2 mesures, "1" un accord par mesure, "2" deux accords par mesure
//    ghost        : "1" = ghost notes (débit continu, joué ou étouffé), "0" = sans
//    articulations: comme ci-dessus
// ============================================================================
const NIVEAUX={
notes:[
 {t:"Corde de Mi aigu à vide : le Mi seul, blanches", zones:["s1:0-0"], armures:[0], rythme:2, intervalle:1},
 {t:"Corde de Mi aigu : Mi et Fa (cases 0 et 1), blanches", zones:["s1:0-1"], armures:[0], rythme:2, intervalle:1},
 {t:"Corde de Mi aigu : Mi, Fa et Sol (cases 0 à 3), noires", zones:["s1:0-3"], armures:[0], rythme:3, intervalle:2},
 {t:"Corde de Mi aigu, du Mi au La (cases 0 à 5), noires", zones:["s1:0-5"], armures:[0], rythme:3, intervalle:2},
 {t:"Corde de Mi aigu, du Mi au Do (cases 0 à 8), noires", zones:["s1:0-8"], armures:[0], rythme:3, intervalle:2},
 {t:"Toute la corde de Mi aigu, du Mi à vide au Fa aigu (case 13), noires, gammes en groupes de 3 et de 4", zones:["s1:0-13"], armures:[0], rythme:3, intervalle:3, motifs:1},
 {t:"Le long de la corde de Si (cases 0 à 13), sans altération, noires, gammes en groupes de 3 et de 4", zones:["s2:0-13"], armures:[0], rythme:3, intervalle:3, motifs:1},
 {t:"Le long de la corde de Sol (cases 0 à 13), sans altération, noires, gammes en groupes de 3 et de 4", zones:["s3:0-13"], armures:[0], rythme:3, intervalle:3, motifs:1},
 {t:"Le long de la corde de Ré (cases 0 à 13), sans altération, noires, gammes en groupes de 3 et de 4", zones:["s4:0-13"], armures:[0], rythme:3, intervalle:3, motifs:1},
 {t:"Le long de la corde de La (cases 0 à 13), sans altération, noires, gammes en groupes de 3 et de 4", zones:["s5:0-13"], armures:[0], rythme:3, intervalle:3, motifs:1},
 {t:"Le long de la corde de Mi grave (cases 0 à 13), sans altération, noires, gammes en groupes de 3 et de 4", zones:["s6:0-13"], armures:[0], rythme:3, intervalle:3, motifs:1},
 {t:"1re position, cordes de Mi aigu et de Si (cases 0 à 3), sans altération, noires", zones:["p0:1-2"], armures:[0], rythme:3, intervalle:2},
 {t:"1re position, cordes de Mi aigu, de Si et de Sol, sans altération, noires", zones:["p0:1-3"], armures:[0], rythme:3, intervalle:2},
 {t:"1re position, toutes les cordes, sans altération, noires, gammes en groupes de 3 et de 4", zones:["p0"], armures:[0], rythme:3, intervalle:2, motifs:1},
 {t:"1re position, toutes les cordes, sans altération, croches, gammes en groupes de 3 et de 4", zones:["p0"], armures:[0], rythme:4, intervalle:2, motifs:1},
 {t:"1re position, G ou F (1 altération), noires, gammes en groupes de 3 et de 4", zones:["p0"], armures:[1,-1], rythme:3, intervalle:2, motifs:1},
 {t:"1re position, G ou F (1 altération), croches, gammes en groupes de 3 et de 4", zones:["p0"], armures:[1,-1], rythme:4, intervalle:3, motifs:1},
 {t:"1re position, jusqu'à 2 altérations, croches, tierces alternées et arpèges brisés", zones:["p0"], armures:[0,1,-1,2,-2], rythme:4, intervalle:4, motifs:2},
 {t:"1re position, jusqu'à 2 altérations, croches, modulation au relatif mineur", zones:["p0"], armures:[0,1,-1,2,-2], rythme:4, intervalle:4, modulations:"rel", motifs:2},
 {t:"1re position, jusqu'à 3 altérations, croches, tierces alternées et arpèges brisés", zones:["p0"], armures:[0,1,-1,2,-2,3,-3], rythme:4, intervalle:4, motifs:2},
 {t:"Cases 2 à 5, C, G ou D, noires, gammes en groupes de 3 et de 4", zones:["p2"], armures:[0,1,2], rythme:3, intervalle:2, motifs:1},
 {t:"Cases 2 à 5, jusqu'à 2 altérations, croches, modulation au relatif mineur", zones:["p2"], armures:[0,1,-1,2,-2], rythme:4, intervalle:4, modulations:"rel", motifs:2},
 {t:"5e position, C, G ou F, noires, gammes en groupes de 3 et de 4", zones:["p5"], armures:[0,1,-1], rythme:3, intervalle:2, motifs:1},
 {t:"5e position, jusqu'à 3 altérations, croches, modulation au relatif mineur", zones:["p5"], armures:[0,1,-1,2,-2,3,-3], rythme:4, intervalle:4, modulations:"rel", motifs:2},
 {t:"1re position, cases 2 à 5 ou 5e position, jusqu'à 3 altérations, croches avec articulations, quartes et approches chromatiques, modulations à la dominante et à la sous-dominante", zones:["p0","p2","p5"], armures:[0,1,-1,2,-2,3,-3], rythme:4, intervalle:5, modulations:"vois", articulations:"mix", motifs:3},
 {t:"7e position, jusqu'à 2 altérations, croches, tierces alternées et arpèges brisés", zones:["p7"], armures:[0,1,-1,2,-2], rythme:4, intervalle:3, motifs:2},
 {t:"De la 1re à la 7e position, jusqu'à 4 altérations, triolets de croches, quartes et approches chromatiques, modulations à la dominante et à la sous-dominante", zones:["p0","p2","p5","p7"], armures:[0,1,-1,2,-2,3,-3,4,-4], rythme:6, intervalle:5, modulations:"vois", motifs:3},
 {t:"Cases 9 à 12, jusqu'à 3 altérations, croches, tierces alternées et arpèges brisés", zones:["p9"], armures:[0,1,-1,2,-2,3,-3], rythme:4, intervalle:4, motifs:2},
 {t:"Tout le manche, jusqu'à 4 altérations, doubles croches, enclosures, modulations à la dominante et à la sous-dominante", zones:["p0","p2","p5","p7","p9"], armures:[0,1,-1,2,-2,3,-3,4,-4], rythme:7, intervalle:5, modulations:"vois", motifs:4},
 {t:"Tout le manche, jusqu'à 5 altérations, toutes les valeurs rythmiques, enclosures, modulations vers tous les tons voisins", zones:["p0","p2","p5","p7","p9"], armures:[0,1,-1,2,-2,3,-3,4,-4,5,-5], rythme:8, intervalle:7, modulations:"tous", articulations:"mix", motifs:4},
 {t:"Tout le manche, toutes les valeurs rythmiques, enclosures, changements d'armure en cours de route", zones:["p0","p2","p5","p7","p9"], armures:"change", rythme:8, intervalle:7, articulations:"mix", motifs:4}
],
grille:[
 {t:"Accords ouverts, rondes, un accord pour 2 mesures", accords:1, rythme:1, parMesure:"0.5"},
 {t:"Accords ouverts, blanches", accords:1, rythme:2, parMesure:"1"},
 {t:"Accords ouverts, noires", accords:1, rythme:3, parMesure:"1"},
 {t:"Accords ouverts, croches", accords:1, rythme:4, parMesure:"1"},
 {t:"Accords ouverts et accords 7, croches", accords:2, rythme:4, parMesure:"1"},
 {t:"Power chords, croches", accords:3, rythme:4, parMesure:"1"},
 {t:"Majeurs et mineurs, toutes tonalités, noires", accords:4, rythme:3, parMesure:"1"},
 {t:"Majeurs et mineurs, croches, 2 accords par mesure", accords:4, rythme:4, parMesure:"2"},
 {t:"Accords à 4 sons, noires", accords:5, rythme:3, parMesure:"1"},
 {t:"Accords à 4 sons, croches, 2 accords par mesure", accords:5, rythme:4, parMesure:"2", articulations:"mix"},
 {t:"Accords à 4 sons, doubles croches (funk)", accords:5, rythme:7, parMesure:"0.5"},
 {t:"Accords à 4 sons, doubles croches (funk) avec ghost notes", accords:5, rythme:7, parMesure:"0.5", ghost:"1"},
 {t:"Accords enrichis, croches, 2 accords par mesure", accords:6, rythme:4, parMesure:"2", articulations:"mix"},
 {t:"Accords enrichis, doubles croches (funk) avec ghost notes", accords:6, rythme:7, parMesure:"1", ghost:"1"}
]};
