# Any2Any — Anytype / Notion → Anytwo

**[Français](README.md) · [English](README.en.md)**

**Any2Any** est un outil de migration permettant de transférer des données d’**Anytype** ou de **Notion** vers **Anytwo**. Il utilise les API locales d’Anytype et d’Anytwo, et l’API Internet de Notion.

Une **interface web locale** permet de choisir la source au démarrage, de vérifier les accès, de sélectionner les éléments et de configurer leur destination Anytwo. Anytype et Notion réutilisent le même moteur de destination.

> [!WARNING]
> **Outil expérimental — versions alpha d’Anytwo**
>
> Any2Any a été développé et utilisé pour **tester les versions alpha d’Anytwo**, et non comme solution de migration stable ou officiellement prise en charge. Il est fonctionnel sur certains scénarios, mais **aucune garantie n’est donnée quant à sa compatibilité avec les versions futures d’Anytwo, au bon déroulement d’un import ou à la qualité et à la fidélité des éléments transférés**. Les API et les formats peuvent évoluer sans préavis.
>
> **Ne migrez pas vos seules copies de données importantes.** Sauvegardez vos données, commencez avec quelques objets dans un **espace Anytwo de test**, puis vérifiez manuellement les résultats. Il n’y a ni annulation automatique ni garantie d’absence de doublons.

## Fonctionnalités

- **Sélection Anytype** : espaces, collections, types et objets ; ajout facultatif des éléments liés.
- **Arrêt et reprise Anytype** : correspondances persistantes entre imports, complétion des liens entre sélections et conservation des modifications manuelles détectées, sans plafond fixe de nombre d’objets.
- **Sélection Notion** : pages et bases dans une arborescence sélectionnable sur trois niveaux ; les descendants d’un élément coché sont aussi importés. L’option des éléments liés concerne ceux hors de cette arborescence.
- **Vues Notion** : vues inline et vues de collections, filtres, tris, regroupements compatibles et réglages de galerie. Relations bidirectionnelles et rollups compatibles sont configurés dans Anytwo.
- **Widgets Anytype** : les raccourcis vers les pages et collections importées sont repris dans l’Overview, avec leur ordre et les modes Link ou Views.
- **Destination Anytwo** : espace existant ou nouvel espace. Pour Anytype, une collection existante peut aussi être choisie lorsque ce mode est proposé. Pour Notion, chaque source de données importée crée sa collection/supertag et ses propriétés ; les schémas ne sont pas fusionnés avec une collection existante.
- **Import de contenu** : pages, propriétés et relations, textes mis en forme, liens, images et autres fichiers, dans la limite des capacités de conversion actuelles.
- **Chats Anytype natifs** : recréer les chats de l’espace sans messages, titre ni icône source. Cette option ne crée plus de page d’archive.
- **Sources en lecture seule** : aucune modification d’Anytype ou de Notion. Les fichiers Notion sont récupérés sur Internet ; leurs téléchargements ne reçoivent pas le jeton API.
- **Simulation avant import** : bouton **Tester** pour examiner le périmètre prévu sans écrire dans Anytwo.
- **Rapport après import** : objets importés, raisons de leur sélection, adaptations, limitations et erreurs, exportable en JSON.
- **Imports précédents** : cadre sous la configuration pour supprimer les données locales de la source active, globalement ou par espace source. Anytype conserve un journal persistant ; Notion ne conserve ici que des lectures/checkpoints temporaires en mémoire. Les documents Anytwo, autorisations et bilans restent conservés.
- **Interface multilingue** : français, anglais et allemand ; la langue choisie est mémorisée dans le navigateur.

## Installation et utilisation

**Prérequis :** le client **Anytwo** ouvert. L’archive **Windows autonome** inclut Python ; l’archive **source** demande Python **3.10+**. Pour Anytype, ouvrez aussi son client et autorisez son API. Pour Notion, utilisez un jeton de connexion autorisé à lire les pages voulues ; le client Notion n’a pas besoin d’être ouvert. Aucune bibliothèque Python supplémentaire n’est nécessaire.

1. Ouvrez les [releases GitHub](https://github.com/Shampra/Any2Any/releases) et téléchargez l’archive **de l’application** jointe à la publication souhaitée. Décompressez-la dans un dossier dédié, puis ouvrez ce dossier. L’empreinte SHA-256 jointe permet de vérifier le téléchargement.
2. Ouvrez Anytwo et, si vous importez depuis Anytype, son client.
3. Lancez l’application selon votre système :
   - **Windows autonome** : double-cliquez sur **`Any2Any.exe`**, directement à la racine de l’archive.
   - **Windows source** : double-cliquez sur **`demarrer.bat`**.
   - **macOS** : double-cliquez sur **`Any2Any.command`**. Si macOS bloque l’ouverture, cliquez avec le bouton droit sur le fichier, choisissez **Ouvrir**, puis confirmez. Le terminal affiche l’adresse locale.
   - **Linux ou terminal** : `./Any2Any.command` ou `python3 app/server.py --profile unified`.
4. Le navigateur s’ouvre sur `http://127.0.0.1:8766`. Si ce n’est pas le cas, ouvrez cette adresse à la main ; elle est aussi affichée dans le terminal.
5. Choisissez **Anytype** ou **Notion** dans la fenêtre d’accueil, puis vérifiez les accès. Un jeton Notion mémorisé est contrôlé automatiquement. La source peut ensuite être changée dans le sélecteur en haut de l’écran.
6. Sélectionnez les données à importer et la destination Anytwo.
7. Utilisez **Tester**, puis **Importer** après avoir vérifié la destination.
8. Fermez la fenêtre du terminal (ou `Ctrl+C`) pour arrêter l’application ; les réglages sont conservés pour la prochaine ouverture.

### Organisation du dossier

L’archive Windows contient `Any2Any.exe` à la racine, les dépendances dans `_internal/` et la documentation dans `documentation/`. Gardez ces dossiers avec l’exécutable.

Le dépôt et l’archive source conservent les lanceurs à la racine (`demarrer.bat`, `demo.bat`, `Any2Any.command`) ; les fichiers nécessaires sont regroupés dans `app/`. Le dossier `dev/`, présent dans le dépôt mais exclu de l’archive de l’application, rassemble les tests et les outils de développement.

Si le port `8766` est déjà utilisé, l’application choisit le suivant : l’adresse réellement utilisée est affichée dans le terminal. Aucun droit administrateur n’est demandé, et rien n’est exposé en dehors de `127.0.0.1`.

### Premier lancement de l’exécutable

L’exécutable **`Any2Any.exe`** est produit par GitHub Actions pour chaque publication et joint au release. Il n’installe rien et ne demande pas Python, mais Windows peut afficher un avertissement SmartScreen (éditeur non signé) : cliquez sur **Informations complémentaires**, puis **Exécuter quand même**. Les fichiers `_internal/`, `documentation/` et l’exécutable doivent rester ensemble. Un raccourci vers `Any2Any.exe` peut être placé sur le bureau.

### Connexion à la source

- **Anytype** : laissez Anytype et Anytwo ouverts. Utilisez **Autoriser dans Anytype**, puis terminez l’association demandée. Les échanges source passent par l’API locale.
- **Notion** : créez une connexion interne avec accès en lecture et partagez avec elle les pages et bases à importer. Saisissez le jeton uniquement dans le formulaire de l’outil ; le partage d’une page qui contient une vue liée ne garantit pas l’accès à sa base d’origine. Le jeton peut être mémorisé sous Windows, puis oublié depuis les réglages. Internet est nécessaire ; le client Notion peut rester fermé. Voir [le guide de connexion Notion](docs/NOTION-API.fr.md).

Le bouton d’état des API, en haut à droite, permet de rouvrir les réglages de connexion. Les options **Récupérer les fichiers** et **Importer les éléments liés** sont adaptées à la source et au périmètre choisis.

Pour explorer des données fictives sans connexion ni import réel, utilisez `demo.bat` (Windows), `Any2Any.command --demo` (macOS) ou `python app/server.py --demo`, selon votre archive. L’import reste désactivé dans ce mode, mais l’interface et la langue se testent librement.


L’interface écoute uniquement sur `127.0.0.1` (port local à partir de `8766`). Les réglages sont conservés dans `%APPDATA%/any2any` sous Windows. Les autorisations mémorisées dans les profils de développement peuvent être reprises à la première ouverture, sans modifier les anciennes configurations. Les secrets mémorisés sont protégés par Windows DPAPI.

La mémorisation Anytype est facultative : protégée par Windows et activée par défaut sous Windows ; désactivée par défaut sur les autres systèmes, où l’option enregistre la clé en clair dans le profil. Le bilan et les paramètres permettent de supprimer le journal de reprise et ses fichiers SQLite annexes, après confirmation. Cette suppression conserve les documents Anytwo, les bilans et les autorisations, mais perd les correspondances permettant la reprise et la prévention des doublons.
 Le port Anytwo habituel est `31310` et le port Anytype habituel `31009`.

## Limitations connues

**Fonctionnalités sans équivalent pris en charge dans Anytwo**

- Couleurs des textes, fonds, blocs, cellules et callouts — 🔵 Anytype · ⚫ Notion.
- Alignement des textes dans les blocs et les cellules — 🔵 Anytype · ⚫ Notion.
- Vues dans les callouts ou les colonnes de blocs — 🔵 Anytype · ⚫ Notion.
- Sommaire imbriqué : déplacé après le bloc englobant pour rester fonctionnel — 🔵 Anytype · ⚫ Notion.
- Propriétés fichiers et images — 🔵 Anytype.
- Vues Graph et Calendar — 🔵 Anytype.
- Propriétés formules recalculées, boutons, texte riche et fichiers/médias — ⚫ Notion.
- Vues graphique, fil d’actualité, carte, calendrier et chronologie — ⚫ Notion.
- Formulaires — ⚫ Notion.
- Blocs boutons d’action — ⚫ Notion.
- Fil d’Ariane, onglets, rappels, sous-éléments et automatisations — ⚫ Notion.
- Images de couverture et couleurs conditionnelles des vues — ⚫ Notion.

**Fonctionnements différents**

- Types et portée locale/globale des propriétés — 🔵 Anytype.
- Vues globales : une seule collection cible ; sources par propriété ou multiples non converties — 🔵 Anytype.
- Bookmarks enrichis et aperçus de liens : rendu source non conservé — 🔵 Anytype · ⚫ Notion.
- Discussions : pas de reprise comme conversations natives — 🔵 Anytype · ⚫ Notion.
- Chats recréés sans messages, titre ni icône source — 🔵 Anytype.

**Limites de l’importeur ou des API**

- Certains filtres dynamiques, tris personnalisés et restrictions de relation non transposables — 🔵 Anytype · ⚫ Notion.
- Mini-apps et propriétés des bookmarks non importées ; widgets système ignorés — 🔵 Anytype.
- Dates système de création/modification d’origine non restituées — 🔵 Anytype.
- Historique et barre latérale non importés ; wikis à étudier — ⚫ Notion.
- Fichiers limités à 100 Mio — 🔵 Anytype · ⚫ Notion.
- Pas de synchronisation continue ni d’annulation globale — 🔵 Anytype · ⚫ Notion.
- Reprise : anciens imports non associés automatiquement ; cas ambigus ou non vérifiables à contrôler manuellement — 🔵 Anytype.
- Pas de reprise persistante des écritures — ⚫ Notion.

## À propos du projet

Ce projet est indépendant et **n’est ni officiel ni affilié à Anytype, Notion ou Anytwo**. Any2Any est distribué sous [licence GNU GPLv3](LICENSE). Copyright (c) 2026 Shampra.

Fonctionnement détaillé : [import Anytype](docs/NOTES-TECHNIQUES.fr.md), [import Notion](docs/NOTION-IMPORT.fr.md) et [connexion/API Notion](docs/NOTION-API.fr.md). Chaque guide existe aussi en anglais (`.en.md`). L’historique des changements est disponible dans le [changelog](CHANGELOG.md).
