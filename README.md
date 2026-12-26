# Caléo · Moderniser la commande d’une pompe à chaleur de piscine

**Gardez votre pompe. Modernisez sa commande.**

Caléo explore deux façons de régler la température de l’eau, de programmer le chauffage et de réduire le bruit en soirée, tout en conservant la pompe à chaleur et ses sécurités d’origine.

**[L’écran ne répond plus ? Deux façons de reprendre la main](https://edikabe.github.io/caleo/)**

| Démonstration | Usage visé |
| --- | --- |
| [1. Écran tactile](https://edikabe.github.io/caleo/ecran/) | Régler la température directement sur la pompe, sans téléphone ni Wi-Fi. |
| [2. Pilotage sur téléphone](https://edikabe.github.io/caleo/mobile/) | Consulter les mesures et programmer le mode silencieux depuis la maison, sans installer d’application. |

**Pour essayer :** sur l’écran tactile, appuyez d’abord sur **Déverrouiller**, saisissez le code de démo **123456** et validez. Le code est affiché pour l’essai. L’écran se verrouille de nouveau au rechargement ou avec **Recommencer**. La démo téléphone s’ouvre directement.

**Verrouillage de l’écran tactile :** dans **Menu → Verrouillage auto** (ou **Réglages** en style Classique), choisissez de 1 à 10 minutes d’inactivité ou **Désactivé**. Le choix s’applique immédiatement. Le verrouillage conserve les réglages validés, sans arrêter la pompe simulée. Recharger la page ou choisir **Recommencer** rétablit le délai de 1 minute.

Dans les deux démos, l’eau est à 26 °C. La température souhaitée, appelée « consigne », est de 27,5 °C. Appuyez sur **+**, puis validez. La consigne passe à 28 °C, pas la température mesurée.

**Quelle température faisait-il à 7 h ?** Sur téléphone, ouvrez **Historique → 24 h** et déplacez le curseur. Lisez la température de l’eau, la consigne et la température extérieure au même moment. La [notice Hayward de 2019](https://www.hayward.fr/document/108/notices-technique-pompe-a-chaleur-energyline-pro-i-r32.pdf) décrit déjà 60 jours de courbes pour l’eau, une courbe de puissance moyenne en kW et un journal des défauts (pages 28 et 31). Le suivi de la consigne et de l’air extérieur est une piste pour Caléo. La démo simule ces relevés sans les enregistrer.

**[Du téléphone à la pompe · Schéma interactif](https://edikabe.github.io/caleo/#fonctionnement)** — Depuis la solution 2, **Voir le schéma** ouvre une fenêtre dédiée. Le petit boîtier Caléo serait intégré à la pompe, sous le capot. Suivez la consigne par Wi-Fi, puis par câble jusqu’au connecteur de la pompe. Le connecteur est illustratif et le protocole de communication reste à comprendre. Dans la démo mobile, **Schéma** reprend votre dernière consigne validée, sans modifier vos réglages.

## État du projet

Ces deux prototypes utilisent des données fictives. Ils ne commandent aucun appareil.

L’[étude de cas](https://edikabe.github.io/caleo/#histoire) porte sur une Hayward ENPI6M dont le boîtier de commande est hors service. La version mobile est la piste prioritaire. Il reste à [valider les échanges avec la pompe et la portée du Wi-Fi](https://edikabe.github.io/caleo/#suite).

Caléo est un projet indépendant d’Edikabe. Il ne s’agit ni d’un produit Hayward ni d’une notice d’installation.

## Lancer le site en local

Depuis la racine du dépôt, lancez `python3 -m http.server 8000 --bind 127.0.0.1`, puis ouvrez [la présentation locale](http://127.0.0.1:8000/). La page d’accueil présente le projet. Les deux prototypes ont chacun leur adresse : [écran tactile](http://127.0.0.1:8000/ecran/) et [téléphone](http://127.0.0.1:8000/mobile/).
