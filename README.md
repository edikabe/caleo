# Caléo · Moderniser la commande d’une pompe à chaleur de piscine

**Gardez votre pompe. Modernisez sa commande.**

Caléo explore deux façons de régler la température de l’eau, de programmer le chauffage et de réduire le bruit en soirée, tout en conservant la pompe à chaleur et ses sécurités d’origine.

**[Comparer les deux interfaces et découvrir la démarche](https://edikabe.github.io/caleo/projet/)**

| Démonstration | Usage visé |
| --- | --- |
| [1. Écran tactile](https://edikabe.github.io/caleo/ecran/) | Régler la température directement sur la pompe, sans téléphone ni Wi-Fi. |
| [2. Pilotage sur téléphone](https://edikabe.github.io/caleo/) | Consulter les mesures et programmer le mode silencieux depuis la maison, sans installer d’application. |

**Pour essayer :** l’eau est à 26 °C. La température souhaitée, appelée « consigne », est de 27,5 °C. Appuyez sur **+**, puis validez. La consigne passe à 28 °C, pas la température mesurée. Rechargez la page pour recommencer.

## État du projet

Ces deux prototypes utilisent des données fictives. Ils ne commandent aucun appareil.

L’[étude de cas](https://edikabe.github.io/caleo/projet/#histoire) porte sur une Hayward ENPI6M dont le boîtier de commande est hors service. La version mobile est la piste prioritaire. Il reste à [valider les échanges avec la pompe et la portée du Wi-Fi](https://edikabe.github.io/caleo/projet/#suite).

Caléo est un projet indépendant d’Edikabe. Il ne s’agit ni d’un produit Hayward ni d’une notice d’installation.

## Lancer le site en local

Depuis la racine du dépôt, lancez `python3 -m http.server 8000 --bind 127.0.0.1`, puis ouvrez [la présentation locale](http://127.0.0.1:8000/projet/). Le dossier `projet/` contient la présentation, `ecran/` la commande tactile et `index.html` la version mobile. Cette dernière conserve son adresse d’origine pour que les QR codes déjà imprimés fonctionnent.
