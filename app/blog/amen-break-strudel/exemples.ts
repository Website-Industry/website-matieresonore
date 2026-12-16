// Contenu de l'article sur l'Amen break : texte validé et code des 36 exemples.
// Les noms de fonction entre accents graves renvoient à la doc Strudel (voir fonctions).

export const preambule = "samples('github:yaxu/clean-breaks/main')\nsetcpm(50)"

// Documentation Strudel de chaque fonction, reprise de la page de l'atelier
export const fonctions: Record<string, string> = {
  samples: "https://strudel.cc/learn/samples/#github-shortcut",
  setcpm: "https://strudel.cc/understand/cycles/#setting-cpm",
  s: "https://strudel.cc/workshop/first-sounds/",
  fit: "https://strudel.cc/learn/samples/#fit",
  loopAt: "https://strudel.cc/learn/samples/#loopat",
  gain: "https://strudel.cc/learn/effects/#gain",
  lpf: "https://strudel.cc/learn/effects/#lpf",
  lpq: "https://strudel.cc/learn/effects/#lpf",
  hpf: "https://strudel.cc/learn/effects/#hpf",
  speed: "https://strudel.cc/learn/samples/#speed",
  cut: "https://strudel.cc/learn/samples/#cut",
  slice: "https://strudel.cc/learn/samples/#slice",
  splice: "https://strudel.cc/learn/samples/#splice",
  chop: "https://strudel.cc/learn/samples/#chop",
  begin: "https://strudel.cc/learn/samples/#begin",
  end: "https://strudel.cc/learn/samples/#end",
  rev: "https://strudel.cc/learn/time-modifiers/#rev",
  ply: "https://strudel.cc/learn/time-modifiers/#ply",
  iter: "https://strudel.cc/learn/time-modifiers/#iter",
  segment: "https://strudel.cc/learn/time-modifiers/#segment",
  degradeBy: "https://strudel.cc/learn/random-modifiers/#degradeby",
  sometimesBy: "https://strudel.cc/learn/random-modifiers/#sometimesby",
  rarely: "https://strudel.cc/learn/random-modifiers/#rarely",
  irand: "https://strudel.cc/learn/signals/#irand",
  sine: "https://strudel.cc/learn/signals/#sine",
  saw: "https://strudel.cc/learn/signals/#saw",
  stack: "https://strudel.cc/learn/factories/#stack",
  crush: "https://strudel.cc/learn/effects/#crush",
  coarse: "https://strudel.cc/learn/effects/#coarse",
  shape: "https://strudel.cc/learn/effects/#shape",
  vowel: "https://strudel.cc/learn/effects/#vowel",
  room: "https://strudel.cc/learn/effects/#room",
  delay: "https://strudel.cc/learn/effects/#delay",
  jux: "https://strudel.cc/learn/effects/#jux",
  chunk: "https://strudel.cc/learn/conditional-modifiers/#chunk",
  off: "https://strudel.cc/learn/accumulation/#off",
  mask: "https://strudel.cc/learn/conditional-modifiers/#mask",
}

export type Exemple = { numero: number; titre: string; description: string; code: string }
export type Partie = { titre: string; intro: string; exemples: Exemple[] }

export const parties: Partie[] = [
  {
    titre: "Écouter",
    intro: "Avant de transformer le break, il faut savoir le poser. Un sample a sa propre durée, qui ne tombe pas forcément juste avec le tempo. `fit()` règle ce problème : il ajuste la vitesse de lecture pour que le sample remplisse exactement le nombre de cycles demandé. `amen/8` veut dire « étalé sur 8 cycles ». Comme on touche à la vitesse, la hauteur change aussi : avec moins de cycles, le break joue plus vite et plus aigu. Essaie de remplacer `amen/8` par `amen/4` ou `amen/16`, ou de passer le filtre de 800 à 3000.",
    exemples: [
      { numero: 1, titre: "Le break tel quel, étiré sur 8 cycles", description: "Le break tel quel, calé sur 8 cycles : c'est notre point de départ.", code: "s(\"amen/8\").fit()" },
      { numero: 2, titre: "Même résultat, autre écriture", description: "La même chose écrite avec `loopAt(8)`, une forme que tu retrouveras souvent dans la suite.", code: "s(\"amen\").loopAt(8)" },
      { numero: 3, titre: "Volume + filtre (son étouffé)", description: "On monte un peu le volume et on ajoute un filtre qui étouffe le son, comme s'il venait de derrière une porte.", code: "s(\"amen/8\").fit().gain(1.2).lpf(800)" },
      { numero: 4, titre: "Moins de cycles = plus rapide ET plus aigu", description: "Sur 4 cycles, le break joue deux fois plus vite, une octave plus haut.", code: "s(\"amen/4\").fit()" },
      { numero: 5, titre: "Plus de cycles = plus lent ET plus grave", description: "Sur 16 cycles, c'est l'inverse : plus lent, plus grave, presque pâteux.", code: "s(\"amen/16\").fit()" },
    ],
  },
  {
    titre: "Pitcher",
    intro: "`speed` marche comme une platine vinyle : quand on accélère, le son monte ; quand on ralentit, il descend ; avec une vitesse négative, il se lit à l'envers. La jungle a ajouté une astuce. On découpe le break en tranches avec `slice` et on les rejoue au rythme du morceau. On peut alors changer la hauteur de chaque tranche sans toucher au tempo. C'est de là que vient ce son de batterie « pitchée » si reconnaissable. À tester : `speed(1.3)` en `speed(0.8)`, puis, dans l'exemple 10, `<0 3 5 7>` en `<0 -5 7 12>`.",
    exemples: [
      { numero: 6, titre: "Vitesse = hauteur (comme un vinyle), repart du début à chaque cycle", description: "Une vitesse différente à chaque cycle. `cut(1)` coupe le son précédent, ce qui fait repartir le break proprement du début.", code: "s(\"amen\").speed(\"<1 1.5 0.75 2>\").cut(1)" },
      { numero: 7, titre: "Vitesse négative = à l'envers", description: "Avec une vitesse de -1, le break joue à l'envers, comme une bande inversée.", code: "s(\"amen\").speed(-1).cut(1)" },
      { numero: 8, titre: "Le truc jungle : changer la hauteur SANS changer le tempo", description: "Le break découpé en 32 tranches, rejouées dans l'ordre puis pitchées vers le haut : le tempo ne change pas.", code: "s(\"amen\").slice(32, run(32).slow(8)).speed(1.3).cut(1)" },
      { numero: 9, titre: "Une hauteur différente par tranche", description: "Chaque tranche a sa propre hauteur, ce qui fait apparaître une petite mélodie dans la batterie.", code: "s(\"amen\").slice(32, run(32).slow(8))\n  .speed(\"1 1.12 1.26 1.5\").cut(1)" },
      { numero: 10, titre: "En demi-tons (un peu de JS : 2^(n/12))", description: "Les hauteurs sont écrites en demi-tons, et une ligne de JavaScript les convertit en vitesse (2 puissance n/12).", code: "s(\"amen\").slice(32, run(32).slow(8))\n  .speed(\"<0 3 5 7>\".fmap(n => 2 ** (n / 12))).cut(1)" },
    ],
  },
  {
    titre: "Couper",
    intro: "`chop(32)` découpe le break en 32 morceaux joués à la suite. À l'oreille, rien ne change. Mais chaque morceau devient un événement séparé, que Strudel peut déplacer, sauter ou répéter. C'est là qu'on peut faire entrer le hasard : quelques fonctions suffisent pour créer des trous, des bégaiements et des variations qui ne se répètent jamais tout à fait. À tester : `degradeBy(0.3)` en `0.6`, `ply(2)` en `ply(4)`.",
    exemples: [
      { numero: 11, titre: "Même son, mais en 32 morceaux manipulables", description: "Le break en 32 morceaux : le son est le même, mais on peut maintenant le manipuler.", code: "s(\"amen\").loopAt(8).chop(32)" },
      { numero: 12, titre: "Morceaux dans l'ordre inverse (dans chaque cycle)", description: "`rev()` inverse l'ordre des morceaux dans chaque cycle, sans retourner le son lui-même.", code: "s(\"amen\").loopAt(8).chop(32).rev()" },
      { numero: 13, titre: "Trous au hasard (30 % des morceaux sautent)", description: "30 % des morceaux sautent au hasard, et la boucle se met à respirer.", code: "s(\"amen\").loopAt(8).chop(32).degradeBy(0.3)" },
      { numero: 14, titre: "Bégaiements au hasard", description: "En moyenne, un morceau sur quatre est répété deux fois très vite : c'est le bégaiement typique des edits jungle.", code: "s(\"amen\").loopAt(8).chop(32).sometimesBy(0.25, x => x.ply(2))" },
    ],
  },
  {
    titre: "Slicer",
    intro: "Avec `splice`, tu choisis exactement quelles tranches jouer, et dans quel ordre, en écrivant un motif. Chaque tranche dure aussi longtemps que sa note. Si tu places deux tranches dans le temps d'une seule, elles jouent plus vite et plus aigu ; si tu étires une tranche, elle ralentit et descend. On retrouve ici l'écriture des motifs de Strudel : les crochets pour subdiviser, `@` pour étirer, `?` pour « peut-être », `|` pour « au choix ». À toi de réécrire `0 2 [0 0] 2` à ta façon.",
    exemples: [
      { numero: 15, titre: "Première demi-mesure en boucle", description: "Les quatre premières tranches en boucle, soit une demi-mesure du break.", code: "s(\"amen\").splice(32, \"0 1 2 3\")" },
      { numero: 16, titre: "Réordonner : kick, caisse, double kick, caisse", description: "Kick, caisse claire, double kick, caisse claire : avec seulement les tranches 0 et 2, on réécrit le rythme.", code: "s(\"amen\").splice(32, \"0 2 [0 0] 2\")" },
      { numero: 17, titre: "Une phrase différente par cycle", description: "Une phrase différente à chaque cycle, avec la toute fin du break en quatrième position.", code: "s(\"amen\").splice(32, \"<[0 1 2 3] [4 5 6 7] [0 1 2 3] [28 29 30 31]>\")" },
      { numero: 18, titre: "Roulements (pitchés vers le haut)", description: "Un cycle sur deux se termine par un roulement de caisse claire, que la subdivision fait monter.", code: "s(\"amen\").splice(32, \"<[0 1 2 3] [0 1 2 [2 2 2 2]]>\")" },
      { numero: 19, titre: "Étirer une tranche (@) = plus lente, plus grave", description: "`@2` étire la caisse claire sur deux temps : elle joue plus lentement et plus grave.", code: "s(\"amen\").splice(32, \"0 2@2 3\")" },
      { numero: 20, titre: "Hasard contrôlé : « ? » = peut-être, « | » = au choix", description: "Strudel tire au sort une phrase parmi trois, et dans la première, la tranche 2 peut sauter.", code: "s(\"amen\").splice(32, \"[0 1 2? 3]|[0 0 2 3]|[0 1 [2 2] 6]\")" },
      { numero: 21, titre: "Tranches totalement aléatoires", description: "À chaque cycle, quatre tranches choisies au hasard parmi 32 : le chaos complet, mais toujours en rythme.", code: "s(\"amen\").splice(32, irand(32).segment(4))" },
      { numero: 22, titre: "Rotation de la phrase à chaque cycle", description: "`iter(4)` décale le début de la phrase à chaque cycle, si bien qu'elle tourne sur elle-même.", code: "s(\"amen\").splice(32, \"0 1 2 3\").iter(4)" },
    ],
  },
  {
    titre: "Sampler",
    intro: "Un break contient aussi un kit de batterie. En isolant certaines tranches, on récupère un kick, une caisse claire, et même une cymbale, qu'on sépare du reste avec un filtre passe-haut. Et une fois qu'un son est isolé, on peut en jouer comme d'un instrument mélodique. À tester : `0(3,8)` en `0(5,8)`, ou d'autres demi-tons dans l'exemple 24.",
    exemples: [
      { numero: 23, titre: "Un kit extrait du break : kick, caisse, cymbale filtrée", description: "Trois couches superposées : un kick en rythme euclidien (3 coups répartis sur 8), la caisse claire en alternance et une cymbale filtrée.", code: "stack(\n  s(\"amen\").slice(32, \"0(3,8)\").cut(1),          // kick euclidien\n  s(\"amen\").slice(32, \"~ 2 ~ 2\").cut(2),         // caisse claire\n  s(\"amen\").slice(32, \"3*8\").hpf(6000).gain(0.7) // cymbale (filtre passe-haut)\n)" },
      { numero: 24, titre: "La caisse claire jouée comme une mélodie", description: "La caisse claire répétée huit fois, avec une hauteur différente à chaque coup : un arpège joué à la batterie.", code: "s(\"amen\").slice(32, \"2*8\")\n  .speed(\"0 3 7 10 12 10 7 3\".fmap(n => 2 ** (n / 12))).cut(1)" },
      { numero: 25, titre: "Roulement de caisse qui monte", description: "Seize coups de caisse claire qui montent en hauteur et en volume, le roulement classique avant un drop.", code: "s(\"amen\").slice(32, \"2*16\")\n  .speed(saw.range(0.8, 2)).gain(saw.range(0.3, 1)).cut(1)" },
    ],
  },
  {
    titre: "Effets",
    intro: "Dans Strudel, les effets s'appliquent à chaque événement. Conséquence importante : sur un break joué d'un seul bloc, un filtre qui bouge reste figé. Il faut des petits morceaux pour qu'il suive la courbe. À part ça, on trouve tous les effets habituels : le lo-fi avec `crush` (moins de bits) et `coarse` (moins d'échantillons), la réverb, l'écho, la distorsion, et `jux`, qui traite différemment les deux côtés de la stéréo. À tester : `crush(5)` en `crush(3)`, `<a e i o>` en `<o u>`.",
    exemples: [
      { numero: 26, titre: "Balayage de filtre (il faut des petits morceaux pour qu'il bouge)", description: "Un filtre qui s'ouvre et se referme lentement sur 8 cycles, avec une résonance marquée.", code: "s(\"amen\").loopAt(8).chop(32)\n  .lpf(sine.range(200, 5000).slow(8)).lpq(10)" },
      { numero: 27, titre: "Lo-fi : moins de bits, moins d'échantillons", description: "Le break passé à la moulinette lo-fi, comme dans un vieux sampler 8 bits.", code: "s(\"amen/8\").fit().crush(5).coarse(6)" },
      { numero: 28, titre: "Espace : réverb + écho", description: "Une demi-mesure placée dans une salle, avec un écho qui se répète.", code: "s(\"amen\").splice(32, \"0 1 2 3\")\n  .room(0.6).delay(0.4).delaytime(0.15).delayfeedback(0.5)" },
      { numero: 29, titre: "Stéréo : à l'endroit à gauche, à l'envers à droite", description: "Le break à l'endroit à gauche et à l'envers à droite : au casque, l'effet est saisissant.", code: "s(\"amen\").loopAt(8).chop(32).jux(rev)" },
      { numero: 30, titre: "Distorsion + voyelles", description: "Avec la distorsion et un filtre de voyelles, la batterie se met à « parler ».", code: "s(\"amen\").splice(32, \"0 1 2 3\").shape(0.7).vowel(\"<a e i o>\")" },
    ],
  },
  {
    titre: "Tordu",
    intro: "Pour finir, on va plus loin. Certains exemples reprennent des techniques de studio (le rewind, la couche fantôme), d'autres viennent d'ailleurs. Le time-stretch granulaire lit le break par minuscules grains : il le ralentit sans le rendre plus grave. Le phasing vient de Steve Reich. Dans les années 60, il faisait tourner deux boucles identiques à des vitesses très légèrement différentes (« It's Gonna Rain », « Piano Phase »). Elles se décalent peu à peu et font apparaître des rythmes qui n'existent dans aucune des deux. Le dernier exemple rassemble presque tout ce qu'on a vu dans un edit jungle qui ne joue jamais deux fois la même chose. À tester : dans l'exemple 35, `8.25` en `8.1`, pour un décalage encore plus lent.",
    exemples: [
      { numero: 31, titre: "Rewind : la 4e mesure à l'envers", description: "La quatrième mesure jouée à l'envers, comme quand un DJ ramène le disque en arrière.", code: "s(\"amen\").slice(32, run(32).slow(8)).speed(\"<1 1 1 -1>\").cut(1)" },
      { numero: 32, titre: "Un quart du cycle pitché, qui se déplace", description: "Un quart de chaque cycle passe une octave au-dessus, et ce quart change de place d'un cycle à l'autre.", code: "s(\"amen\").slice(32, run(32).slow(8)).chunk(4, x => x.speed(2)).cut(1)" },
      { numero: 33, titre: "Couche fantôme décalée d'une double-croche", description: "Une copie du break, filtrée et plus discrète, décalée d'une double-croche : elle épaissit le rythme.", code: "s(\"amen\").splice(32, \"0 1 2 3\")\n  .off(1/8, x => x.hpf(3000).gain(0.5))" },
      { numero: 34, titre: "Time-stretch granulaire : 4x plus lent, même hauteur", description: "Le break lu grain par grain : quatre fois plus lent, à la même hauteur.", code: "s(\"amen*16\")\n  .begin(saw.slow(32))\n  .end(saw.slow(32).add(0.015))" },
      { numero: 35, titre: "Phasing à la Steve Reich : deux breaks qui se décalent lentement", description: "Deux breaks identiques, l'un à gauche, l'autre à droite, qui se décalent lentement puis se retrouvent.", code: "stack(\n  s(\"amen\").loopAt(8).pan(0),\n  s(\"amen\").loopAt(8.25).pan(1)\n)" },
      { numero: 36, titre: "Edit jungle génératif", description: "Phrases réécrites, bégaiements, passages lo-fi, trous, coupure en fin de cycle et stéréo qui tourne : l'edit jungle génératif complet.", code: "s(\"amen\")\n  .splice(32, \"<[0 1 2 3] [4 5 [6 6] 7] [0 0 2 3] [28 29 [30 30 30 30] 31]>\")\n  .sometimesBy(0.15, x => x.ply(2))\n  .rarely(x => x.crush(4))\n  .degradeBy(0.05)\n  .mask(\"<1 1 1 [1 0]>\")\n  .jux(x => x.iter(4))\n  .room(0.2)" },
    ],
  },
]
