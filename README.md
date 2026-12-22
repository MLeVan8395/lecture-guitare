# Déchiffrage Guitare

Une appli gratuite de **déchiffrage pour guitaristes** : lecture de notes sur portée et lecture de grilles d'accords en notation rythmique, toujours au métronome.

C'est la partie « Lecture » de la [Boîte à outils guitare](https://mlevan8395.github.io/toolbox-guitare/), devenue une appli à part, conçue pour les élèves de guitare musiques actuelles et jazz en conservatoire.

👉 **Utiliser l'appli :** https://mlevan8395.github.io/lecture-guitare/

## Installer l'appli

- **Android** (Chrome) : ouvre le site, puis touche **Installer l'appli** en haut de la page, ou menu ⋮ → **Installer l'application**.
- **iPhone / iPad** (Safari) : bouton Partager → **Sur l'écran d'accueil**.
- **Ordinateur** (Chrome, Edge) : icône d'installation dans la barre d'adresse.

L'appli fonctionne ensuite **hors ligne**, son compris. Elle se met à jour toute seule à chaque ouverture avec une connexion.

## Ce qu'on y trouve

Chaque exercice se travaille de deux façons : par **niveaux** (une progression toute faite, 31 niveaux pour la lecture de notes, du Mi à vide de la corde aiguë, le long de chaque corde, puis en 1re position, avant d'ajouter les altérations et 14 pour la lecture de grille) ou en **réglages libres**.

| Onglet | Contenu |
|---|---|
| **Lecture de notes** | Partition générée avec, en option, un accompagnement (pop, funk, reggae ou swing) : elle suit alors une grille d'accords écrite au-dessus de la portée. Motifs tirés de la Boîte à outils selon le niveau : gammes en groupes de 3 et 4, tierces alternées, arpèges brisés, quartes, approches chromatiques, enclosures. Aussi : passages du répertoire (Bach, Sonates et Partitas pour violon seul, à 3 ou 4 temps), phrases originales dans le style bebop (ii–V–I, anatole, blues, dans les 12 tonalités, avec les accords et un accompagnement jazz : orgue, contrebasse, batterie) ou partition générée au hasard, en position ou le long d'une corde, dans une tonalité (jusqu'à 5 dièses ou 5 bémols), avec modulations au relatif mineur et aux tons voisins, ou avec changements d'armure ; valeur rythmique la plus courte réglable (des rondes aux doubles croches ; les valeurs plus longues et leurs silences restent présents), nombre d'attaques par mesure, intervalle maximal, articulations, sens du médiator ; réponse affichée sur le manche |
| **Lecture de grille** | Accords et notation rythmique (des accords ouverts aux accords enrichis), mêmes réglages de rythme, doubles croches en cellules funk (syncopette), ghost notes en option (débit continu en croches ou doubles croches, chaque coup joué ou étouffé), position de l'accord sur le manche, accompagnement pop, funk, reggae ou swing |
| **Partager** | QR code et lien vers l'appli, ou vers l'exercice en cours (même niveau ou mêmes réglages libres, même tempo, même mode) : en scannant le code, l'élève arrive directement sur l'exercice. Copier le lien, partager, ou télécharger le QR code en image pour l'imprimer ou le projeter |

**Mode noté** (lecture de notes) : l'appli écoute la guitare au micro pendant 16 mesures et donne une note sur 20 (notes justes 60 %, mise en place rythmique 40 %), avec le détail mesure par mesure et les notes en couleur sur la portée. Le micro ne fonctionne que depuis l'adresse du site ou l'appli installée ; un casque évite que le micro entende le métronome. Rien n'est enregistré ni envoyé : le son est analysé dans l'appareil puis oublié.

Tempo lent, moyen ou rapide, réglable de 5 en 5 ; croches droites ou swing, et clic sur 2 et 4 en option. Un bouton **Droitier / Gaucher** retourne le manche.

## Principes

- **Aucune donnée collectée.** Pas de compte, pas de publicité ; les réglages restent dans le navigateur.
- **Notation française** : notes seules en Do, Ré, Mi… ; accords et tonalités en lettres (C, Am7, « en G »).
- Les positions d'accords de la lecture de grille sont dans `contenu/formes.js`.
- Les niveaux sont dans `contenu/niveaux.js`, une ligne par niveau : on peut les modifier, en ajouter ou les déplacer sans toucher au code.
- Les passages du répertoire sont dans `contenu/repertoire.js` et les phrases bebop dans `contenu/phrases.js` : on peut en ajouter sans toucher au code.

## Crédits

- Passages de J.-S. Bach (`contenu/repertoire.js`) : musique dans le domaine public ; saisies du [Mutopia Project](https://www.mutopiaproject.org), par Erik Sandberg (Partita n° 1, domaine public) et Hajo Dezelski (Sonate n° 3 et Partita n° 3, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.fr)). Ce fichier est partagé sous CC BY-SA 3.0.
- Glyphes musicaux de la partition (clé de sol, altérations, silences) : tracés de la police GNU FreeFont (FreeSerif), utilisés selon son exception de police ; dièse, bémol et bécarre : police DejaVu Sans.
- Basse électrique (`sons/basse`) : échantillons de [Karoryfer Samples](https://www.karoryfer.com/karoryfer-samples), mis en forme par Nicholaus Brosowsky ([tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments)), licence [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.fr). Fichiers raccourcis et convertis en mono.
- Batterie (`sons/batterie`) : Virtuosity Drums, domaine public ([CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.fr)).
- Contrebasse en pizzicato (`sons/contrebasse`) : [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) de Versilian Studios, domaine public (CC0). Fichiers raccourcis, normalisés et convertis en mono.
- Guitare jazz en son clair (`sons/guitare-jazz`) : la même que dans la Boîte à outils guitare, entièrement calculée par `generer.py` (aucun enregistrement).
- Le métronome, le pad et l'orgue sont des sons de synthèse fabriqués par l'appli.

## Licence

© 2026 Mickael Le Van, **tous droits réservés** (voir [`LICENSE`](LICENSE)). Reproduction, diffusion et usage commercial interdits sans autorisation écrite de l'auteur. Les éléments de tiers cités restent sous leur propre licence.
