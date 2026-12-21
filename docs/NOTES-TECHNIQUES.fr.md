# Import Anytype vers Anytwo

**[Français](NOTES-TECHNIQUES.fr.md) · [English](NOTES-TECHNIQUES.en.md)**

Any2Any lit l’API locale Anytype v2 et écrit dans Anytwo via le moteur de destination partagé. L’application commune propose Anytype ou Notion au démarrage. Le [guide Notion](NOTION-IMPORT.fr.md) décrit l’autre source.

## Connexion et lancement

L’archive Windows autonome se lance avec `Any2Any.exe`. La version source demande Python 3.10 ou ultérieur et se lance avec `demarrer.bat` ou `python app/server.py`. L’interface écoute sur `127.0.0.1`, à partir du port `8766`.

Anytype et Anytwo doivent être ouverts. Anytype utilise normalement le port `31009`, avec une clé obtenue par appairage. Le bouton d’état des API permet de vérifier ou modifier les accès. Le port Anytwo est détecté automatiquement lorsque possible, avec `31310` comme port habituel.

Les réglages et bilans du profil commun sont conservés dans `%APPDATA%/any2any` sous Windows. Les secrets mémorisés sont protégés par Windows DPAPI. Les profils de développement utilisent leurs propres répertoires. Le mode `--demo` permet d’explorer les deux sources avec des données fictives et désactive les imports réels.

## Sélection et destination

L’utilisateur peut choisir un espace, une collection, des types ou des objets. L’option des éléments liés ajoute les références accessibles dans le même espace, y compris les documents de vues intégrées dont les filtres sont évaluables. Pour un espace entier, cette option est désactivée dans l’interface. Le bilan précise la raison de chaque inclusion.

La destination est un espace existant ou un nouvel espace. Les collections source deviennent des collections Anytwo, avec leurs supertags et leurs propriétés. Une collection de type sert de repli aux objets qui ont des propriétés et ne sont membres d’aucune collection importée, ou lorsqu’une destination par type est explicitement choisie.

Les pages sont créées avant la reconstruction de leurs liens. Les liens vers une collection ciblent directement la collection. Les collections référencées par une vue peuvent aussi être reprises lorsqu’elles sont archivées côté Anytype. Leurs vues restent limitées au périmètre des objets effectivement importés.

## Contenu et propriétés

Les textes mis en forme, titres, paragraphes vides, listes, cases à cocher, toggles, citations, callouts, code, équations, tableaux et colonnes sont convertis selon les possibilités du client Anytwo. Les images, fichiers, lecteurs audio et vidéos YouTube emploient les formats natifs compatibles. Les mentions deviennent des liens inline et les liens internes sont remappés vers les nouveaux identifiants.

Les propriétés texte, numériques, booléennes, dates, selects et relations compatibles sont transférées dans les collections cibles. Les options et leurs couleurs sont lues dans le vocabulaire source. Une date contenant une heure reste en datetime, même si les métadonnées source annoncent une date simple. Les colonnes sans valeur déclarées par le type sont également créées, sauf les propriétés fichiers/images non portables.

Les propriétés fichiers/images deviennent du contenu en début de page, sous leur libellé, lorsque la récupération des fichiers est activée. Elles ne créent pas de colonnes texte de remplacement. Les noms des fichiers sont recherchés dans leurs métadonnées. Un même fichier est réutilisé entre pages, et un fichier existant n’est réutilisé qu’après vérification du nom normalisé, de la taille et du contenu.

Les templates des types importés et ceux référencés par les vues de collection deviennent des templates natifs Anytwo. Leur contenu, leur icône et leurs propriétés sont repris. Le défaut de la vue active prend priorité sur celui du type. Les défauts concurrents et les différences avec un défaut cible existant sont signalés.

Les sommaires de premier niveau utilisent le bloc dynamique natif lorsque la version Anytwo le permet. Les sommaires imbriqués sont déplacés après leur bloc englobant pour conserver le composant natif dynamique ; le bilan signale le déplacement.

## Vues et widgets

Les dispositions table, liste, galerie et kanban compatibles sont reprises. Les filtres ET/OU imbriqués, comparaisons simples, sélections, conditions de valeurs vides et comparaisons texte compatibles sont remappés avec les propriétés, options et références. Les tris, regroupements, propriétés visibles et ordre des colonnes sont appliqués lorsque leur configuration est transposable. La vue active incompatible est signalée.

Une vue inline doit reposer sur une seule collection Anytwo. Plusieurs vues peuvent réutiliser cette collection avec leurs propres configurations. Les versions Anytwo compatibles acceptent les tables et kanbans inline ; les anciens clients peuvent nécessiter une adaptation en liste. Une mise en page avancée, notamment une vue dans un callout ou une colonne, peut perdre son emplacement ou sa présentation.

Les widgets Anytype fondés sur une page ou une collection importée sont ajoutés à l’Overview partagé, dans l’ordre source. Le mode Link reste Link et les autres modes utilisent Views. Les sections et widgets système sont ignorés. Les doublons de cible entre widgets partagés et personnels sont évités.

## Chats, limites et bilan

Les chats et discussions sont exclus de l’import ordinaire. L’option d’archive des chats crée une page par chat exposé par l’API de l’espace, avec auteurs, dates, réponses, réactions et pièces jointes selon l’option fichiers. Les discussions d’objets absentes de cette liste ne sont pas découvertes séparément.

Certaines fonctionnalités sont absentes d’Anytwo ou ont un modèle différent. Cela concerne les couleurs de texte, de fond, de blocs, de cellules et de callouts, les types, la portée locale/globale des propriétés, les propriétés fichiers/images, les bookmarks enrichis, les discussions, les mini-apps et les dispositions Graph/Calendar. L’alignement et certaines compositions de blocs ne sont pas conservés. Les dates relatives, tris personnalisés, restrictions de relation hors périmètre et autres conditions non transposables sont signalés dans le bilan.

L’import Anytype n’a plus de plafond fixe à 500 objets. Le bouton « Arrêter et reprendre plus tard » demande un arrêt côté serveur entre deux opérations ; une requête déjà envoyée termine son traitement avant la sauvegarde. Relancer l’import vers le même espace réutilise les correspondances connues, même après redémarrage de l’application. La limite de 100 Mio par fichier demeure. La simulation reste en lecture seule et n’a plus de plafond fixe d’objets. La reprise n’est ni une synchronisation continue ni une annulation globale.

Le bilan JSON contient les correspondances source/cible, les vues, les paramètres archivés, les transferts de fichiers, les adaptations et les erreurs. Il peut contenir le contenu source. Il est enregistré dans le profil actif.

Les [détails de fidélité](IMPORT-FIDELITE.fr.md) précisent les conversions et les limites. L’[historique bilingue](../CHANGELOG.md) décrit les changements publiés et en préparation.

## Journal de reprise Anytype

Le profil actif contient `imports.sqlite3` et son verrou `imports.lock`. Le journal enregistre les espaces créés, objets, collections, propriétés identifiées, supports de vues et fichiers réutilisables. Les correspondances sont séparées par espace source, compte Anytwo et espace cible. Les identifiants cibles sont vérifiés avant réutilisation. Les créations et leurs identifiants sont enregistrés durablement ; deux processus ne peuvent pas utiliser simultanément le même journal.

Les lectures de documents réussies avant un arrêt sont conservées pour reprendre la même sélection. Après une fin sans erreur, un nouvel import relit la source. Pour reprendre un import interrompu, conserver la source stable. Les objets terminés et inchangés sont réutilisés ; les éléments incomplets et les liens auparavant non résolus sont retraités quand leurs cibles deviennent disponibles. Les définitions de vues incompatibles restent signalées comme auparavant : aucune liste figée n’est créée à leur place.

Avant de réécrire une fiche connue, l’outil compare son contenu et ses propriétés à l’état enregistré. Les modifications manuelles détectées bloquent cette réécriture et restent dans le bilan. Les vues de collection modifiées sont également conservées. Cela ne fusionne pas automatiquement des modifications concurrentes.

L’API de création ne fournit pas de clé d’idempotence documentée. Si une réponse de création est perdue, l’outil conserve une intention au résultat incertain et refuse de créer une autre copie à l’aveugle. Ce cas demande une vérification de la destination. Les imports antérieurs à ce journal ne sont pas associés automatiquement, et supprimer le journal fait perdre les correspondances.

Le journal contient des instantanés de contenu source et cible, mais pas les jetons de connexion. Il reste privé, hors des archives distribuées. Sauvegarder le profil application fermé pour conserver aussi les fichiers SQLite annexes éventuels. Le mécanisme de reprise Notion reste distinct et n’est pas étendu par ce correctif.

Les créations au résultat incertain figurent dans `resume.uncertain` et dans le bilan affiché, y compris les espaces non encore créés avec certitude. Pour les pages et supports de vues, une recherche complète permet de retrouver une création récente conforme à la demande initiale et encore vide. Une correspondance unique et intacte est enregistrée, puis l’import continue. Aucun résultat autorise une nouvelle tentative immédiate, au maximum une par appel de création, sans temporisation supplémentaire. Les recherches incomplètes, échouées, les candidats modifiés ou multiples restent à vérifier. Les espaces, collections, propriétés et fichiers ne reçoivent pas cette nouvelle récupération automatique. Un refus de connexion Anytwo arrête le lot et ne laisse pas d’intention incertaine pour une requête qui n’a pas été envoyée ; un délai dépassé reste un résultat incertain.

L’interface charge ses ressources localement, y compris le logo Anytype. Une politique de sécurité du contenu limite ces ressources à la même origine et le serveur refuse les noms d’hôtes autres que ses adresses de bouclage avec le bon port. Le contrôle d’origine existant reste actif.

## Confidentialité locale et nettoyage volontaire

Le choix de mémorisation Anytype s’applique à l’appairage et à la saisie manuelle. Les anciens profils gardent leur préférence. Les réglages, bilans et fichiers du journal sont privés (répertoires 700 et fichiers 600 sur POSIX, permissions héritées du profil sous Windows), dès leur création. Une erreur de protection interrompt l’écriture.

Le bilan et les paramètres proposent la suppression du journal Anytype et des annexes SQLite de tous les imports du profil actif. Aucune suppression automatique ; confirmation obligatoire, avertissement en cas d’import incomplet. Les bilans, autorisations et documents Anytwo sont conservés. Les correspondances de reprise sont perdues : un import ultérieur peut créer des doublons. Le nettoyage est refusé pendant un import, y compris depuis une autre instance. Le fichier de verrouillage reste en place pour conserver un verrou commun fiable.
