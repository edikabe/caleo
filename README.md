# Caléo · La piscine de mon père

L’écran de sa pompe à chaleur ne répond plus. Comment choisir la température sans remplacer toute la pompe ? On a imaginé deux commandes pour comparer les gestes du quotidien.

**[Découvrir l’histoire et comparer les deux solutions](https://edikabe.github.io/caleo/projet/)**

| Que voulez-vous essayer ? | Comment ça se passerait ? |
| --- | --- |
| [1. Le nouvel écran tactile](https://edikabe.github.io/caleo/ecran/) | Vous réglez la température directement sur la pompe, sans téléphone. |
| [2. Le téléphone](https://edikabe.github.io/caleo/) | Vous ouvrez une page depuis la maison. Un boîtier près de la pompe ferait le lien avec le Wi-Fi. |

**Essayez le même geste dans les deux maquettes.** Au départ, l’eau est à 26 °C. La température demandée, appelée « consigne », est de 27,5 °C. Appuyez sur **+**, puis validez. La consigne passe à 28 °C, pas la température de l’eau. Rechargez la page pour recommencer.

Ces pages sont des simulations. Pas de compte, d’installation ou de connexion à une machine. Elles ne constituent ni un produit Hayward ni une notice de réparation.

## Où en est le projet ?

Les deux interfaces sont essayables. Il reste à [vérifier le dialogue avec la pompe et la portée du Wi-Fi](https://edikabe.github.io/caleo/projet/#suite). La compatibilité avec notre Hayward ENPI6M n’est pas établie.

## Pour contribuer

Le site est en français et sans dépendance à installer. À la racine du dépôt, lancez `python3 -m http.server 8000 --bind 127.0.0.1`, puis ouvrez [la présentation locale](http://127.0.0.1:8000/projet/). Le dossier `projet/` contient le récit, `ecran/` la commande tactile et `index.html` la maquette sur téléphone. Celle-ci reste à l’adresse d’origine pour que les QR codes déjà imprimés fonctionnent.

Projet indépendant d’Edikabe.
