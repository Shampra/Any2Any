'use strict';
/* UI-only translations. Source data (names, property values, content) is never translated.
   French strings are source keys to preserve compatibility with the existing UI. */
(function(global){
  const STORAGE_KEY='any2any.language';
  const LEGACY_STORAGE_KEY='type2two.language';
  const messages={"Import en cours · arrêt et reprise disponibles.": ["Import running · stop and resume available.", "Import läuft · Stoppen und Fortsetzen möglich."], "Arrêter et reprendre plus tard": ["Stop and resume later", "Stoppen und später fortsetzen"], "Préparation de l’import en cours…": ["Preparing the import…", "Import wird vorbereitet…"], "Arrêt demandé · enregistrement de la reprise…": ["Stop requested · saving resume state…", "Stopp angefordert · Fortschritt wird gespeichert…"], "Utilisez « Arrêter et reprendre plus tard » pour interrompre cet import.": ["Use “Stop and resume later” to interrupt this import.", "Zum Unterbrechen „Stoppen und später fortsetzen“ verwenden."], "Import arrêté. Relancez la même sélection vers le même espace pour reprendre sans doublons.": ["Import stopped. Run the same selection into the same space to resume without duplicates.", "Import gestoppt. Dieselbe Auswahl in denselben Bereich importieren, um ohne Duplikate fortzusetzen."], "Objet cible modifié depuis l’import : modifications manuelles conservées, reprise non appliquée": ["Destination object changed since import: manual changes preserved; resume not applied", "Zielobjekt seit dem Import geändert: manuelle Änderungen erhalten; Fortsetzung nicht angewendet"], "Vues de collection modifiées depuis l’import : configuration manuelle conservée": ["Collection views changed since import: manual configuration preserved", "Sammlungsansichten seit dem Import geändert: manuelle Konfiguration erhalten"], "Journal de reprise illisible : aucune nouvelle copie créée.": ["Resume journal unreadable: no new copy created.", "Fortsetzungsjournal nicht lesbar: keine neue Kopie erstellt."], "Journal de reprise non enregistrable : import arrêté avant toute autre écriture.": ["Cannot save the resume journal: import stopped before any further write.", "Fortsetzungsjournal kann nicht gespeichert werden: Import vor weiteren Schreibvorgängen gestoppt."], "Un autre processus utilise le journal d’import. Attendez la fin de cet import.": ["Another process is using the import journal. Wait for that import to finish.", "Ein anderer Prozess verwendet das Importjournal. Ende dieses Imports abwarten."], "Compléter les liens d’un import précédent": ["Complete links from a previous import", "Links eines vorherigen Imports vervollständigen"], "Vérification des correspondances incomplète : reprise arrêtée.": ["Incomplete identity verification: resume stopped.", "Unvollständige Prüfung der Zuordnungen: Fortsetzung gestoppt."], "Objet cible non vérifiable : contenu conservé, reprise arrêtée.": ["Cannot verify the destination object: content preserved; resume stopped.", "Zielobjekt kann nicht geprüft werden: Inhalt erhalten; Fortsetzung gestoppt."], "Propriété cible supprimée depuis l’import : aucune propriété de remplacement créée automatiquement": ["Destination property deleted since import: no replacement property created automatically", "Zieleigenschaft seit dem Import gelöscht: keine automatische Ersatzeigenschaft erstellt"], "Format de propriété cible modifié depuis l’import : valeur conservée sans écrasement": ["Destination property format changed since import: value preserved", "Format der Zieleigenschaft seit dem Import geändert: Wert erhalten"],"Pièce jointe de chat sans identifiant":["Chat attachment without an identifier", "Chat-Anhang ohne Kennung"],"Pièces jointes de chat non importées (option fichiers désactivée)":["Chat attachments not imported (files option disabled)", "Chat-Anhänge nicht importiert (Dateioption deaktiviert)"],"Blocs repliables (repliage perdu)":["Toggle blocks (collapsing lost)", "Umschaltblöcke (Einklappen verloren)"],"Tableau converti en Markdown (structure enrichie non garantie)":["Table converted to Markdown (rich structure not guaranteed)", "Tabelle in Markdown umgewandelt (umfangreiche Struktur nicht garantiert)"],"Tableau complexe non reproduit":["Complex table not reproduced", "Komplexe Tabelle nicht übernommen"],"Référence de relation non importée : valeur ignorée":["Relation reference not imported: value skipped", "Relationsverweis nicht importiert: Wert ignoriert"],"Couverture Anytype non reproduite":["Anytype cover not reproduced", "Anytype-Titelbild nicht übernommen"],"Couverture image non importée (option fichiers désactivée)":["Cover image not imported (files option disabled)", "Titelbild nicht importiert (Dateioption deaktiviert)"],"Fichier imbriqué non importé (indisponible ou option désactivée)":["Nested file not imported (unavailable or option disabled)", "Eingebettete Datei nicht importiert (nicht verfügbar oder Option deaktiviert)"],"Fichier source non importé (option désactivée)":["Source file not imported (option disabled)", "Quelldatei nicht importiert (Option deaktiviert)"],"Référence cyclique de bloc ignorée":["Cyclic block reference skipped", "Zyklischer Blockverweis ignoriert"],"Fil d’Ariane source non recréé":["Source breadcrumb not recreated", "Quell-Brotkrümelnavigation nicht neu erstellt"],"Reprise des lectures récentes…":["Resuming recent reads…", "Aktuelle Lesevorgänge werden fortgesetzt…"],"Reprise des lectures déjà terminées…":["Resuming completed reads…", "Abgeschlossene Lesevorgänge werden fortgesetzt…"],"Lecture des blocs et propriétés…":["Reading blocks and properties…", "Blöcke und Eigenschaften werden gelesen…"],"Analyse terminée.":["Analysis complete.", "Analyse abgeschlossen."],"Lecture des propriétés de la collection liée…":["Reading the linked collection properties…", "Eigenschaften der verknüpften Sammlung werden gelesen…"],"Schéma cible de relation inaccessible ; définition source conservée.":["Target relation schema unreachable; source definition kept.", "Ziel-Relationsschema nicht erreichbar; Quelldefinition beibehalten."],"Image de l’espace non disponible via la connexion Notion par jeton ; l’espace Anytwo conserve son icône par défaut.":["Workspace image unavailable through the Notion token connection; the Anytwo space keeps its default icon.", "Bereichsbild über die Notion-Token-Verbindung nicht verfügbar; der Anytwo-Bereich behält sein Standardsymbol."],"Récupération de l’image de l’espace…":["Fetching the workspace image…", "Bereichsbild wird abgerufen…"],"Sommaire trop long pour être reproduit en un bloc":["Contents too long to reproduce in one block", "Inhalt zu lang für einen Block"],"Emplacement de sommaire introuvable après écriture":["Table of contents location not found after writing", "Position des Inhaltsverzeichnisses nach dem Schreiben nicht gefunden"],"Création de la collection : ID absent de la réponse.":["Collection creation: ID missing from the response.", "Sammlungserstellung: ID fehlt in der Antwort."],
    'Date de création système : champ natif Anytwo utilisé ; date source non conservée':['System creation date: native Anytwo field used; original source date not preserved','System-Erstellungsdatum: natives Anytwo-Feld verwendet; ursprüngliches Quelldatum nicht übernommen'],
    'Any2Any · Importer':['Any2Any · Import','Any2Any · Importieren'],
    'Any2Any · Autorisation Anytype':['Any2Any · Anytype authorization','Any2Any · Anytype-Autorisierung'],
    'Anytype → Anytwo · Outil de migration · Bêta 0.11.0':['Anytype → Anytwo · Migration tool · Beta 0.11.0','Anytype → Anytwo · Migrationstool · Beta 0.11.0'],
    'Autorisation Anytype · Importateur':['Anytype authorization · Importer','Anytype-Autorisierung · Importer'],
    'Outil de migration · Bêta 0.11.0':['Migration tool · Experimental beta 0.11.0','Migrationstool · Experimentelle Beta 0.11.0'],
    'D’où souhaitez-vous importer ?':['Where would you like to import from?','Aus welcher App möchten Sie importieren?'],
    'Choisissez votre application source. Nous vérifierons ensuite les accès nécessaires.':['Choose your source app. We will then check the required connections.','Wählen Sie Ihre Quell-App. Anschließend prüfen wir die benötigten Zugänge.'],
    'Depuis l’application sur cet ordinateur':['From the app on this computer','Aus der App auf diesem Computer'],
    'Depuis votre espace en ligne':['From your online workspace','Aus Ihrem Online-Arbeitsbereich'],
    'Choisir une source':['Choose a source','Quelle wählen'],
    'Ouverture de la connexion…':['Opening connection settings…','Verbindungseinstellungen werden geöffnet…'],
    'Anytype / Notion → Anytwo · Outil expérimental':['Anytype / Notion → Anytwo · Experimental tool','Anytype / Notion → Anytwo · Experimentelles Tool'],
    'Mode démo':['Demo mode','Demomodus'],
    'Vérification des API':['Checking APIs','APIs werden geprüft'],
    'MIGRATION LOCALE':['LOCAL MIGRATION','LOKALE MIGRATION'],
    'Importer vos données':['Import your data','Daten importieren'],
    'Choisissez précisément ce que vous souhaitez transférer depuis Anytype vers Anytwo.':['Choose exactly what to transfer from Anytype to Anytwo.','Wählen Sie genau aus, was von Anytype nach Anytwo übertragen werden soll.'],
    'Import local · source inchangée':['Local import · source unchanged','Lokaler Import · Quelle bleibt unverändert'],
    'Attention : certains éléments Anytype ne pourront pas être importés dans Anytwo.':['Warning: some Anytype items cannot be imported into Anytwo.','Achtung: Einige Anytype-Elemente können nicht nach Anytwo importiert werden.'],
    'Des différences de fonctionnement peuvent aussi empêcher une restitution identique.':['Differences between the applications may also affect fidelity.','Unterschiede zwischen den Anwendungen können die originalgetreue Übertragung beeinträchtigen.'],
    'Voir plus':['Learn more','Mehr erfahren'],
    'Type d’import':['Import mode','Importmodus'],
    'Définit comment les objets seront identifiés à l’avenir.':['Defines how objects will be identified in the future.','Legt fest, wie Objekte künftig identifiziert werden.'],
    'Import simple':['Simple import','Einfacher Import'],
    'Avec synchronisation':['With synchronization','Mit Synchronisierung'],
    ': crée une copie sans conserver les identifiants sources.':[': creates a copy without preserving source IDs.',': erstellt eine Kopie, ohne die Quell-IDs zu speichern.'],
    ': prévoit les propriétés techniques « ID Anytype » et « Espace Anytype » pour identifier les objets lors des mises à jour ultérieures. La synchronisation effective sera développée plus tard.':[': plans to use the “Anytype ID” and “Anytype space” technical properties for future updates. Actual synchronization is not yet available.',': sieht die technischen Eigenschaften „Anytype-ID“ und „Anytype-Bereich“ für spätere Aktualisierungen vor. Die Synchronisierung ist noch nicht verfügbar.'],
    'Choix des éléments à importer':['Choose items to import','Zu importierende Elemente auswählen'],
    'SÉLECTIONNER UN ESPACE ANYTYPE':['SELECT AN ANYTYPE SPACE','ANYTYPE-BEREICH AUSWÄHLEN'],
    '↻ Mettre à jour':['↻ Refresh','↻ Aktualisieren'],
    'Importer tout l’espace':['Import entire space','Gesamten Bereich importieren'],
    'Tous les objets et toutes les collections de cet espace':['All objects and collections in this space','Alle Objekte und Sammlungen dieses Bereichs'],
    'Chargement de l’espace, des collections et des appartenances…':['Loading space, collections and memberships…','Bereich, Sammlungen und Zuordnungen werden geladen …'],
    'Collections disponibles':['Available collections','Verfügbare Sammlungen'],
    'Types disponibles':['Available types','Verfügbare Typen'],
    'Cochez plusieurs types pour tout importer, ou utilisez l’œil pour choisir des objets individuels.':['Select multiple types to import them all, or use the eye icon to choose individual objects.','Wählen Sie mehrere Typen für den vollständigen Import oder öffnen Sie die Einzelobjekte mit dem Augensymbol.'],
    'Sélectionnez un espace pour afficher son contenu.':['Select a space to see its contents.','Wählen Sie einen Bereich aus, um dessen Inhalt anzuzeigen.'],
    'Configuration de l’import':['Import configuration','Import konfigurieren'],
    'Aucun élément sélectionné':['No items selected','Keine Elemente ausgewählt'],
    'Sélectionnez un espace, une collection, un type ou des objets à gauche pour configurer sa destination.':['Select a space, collection, type or individual objects on the left to configure their destination.','Wählen Sie links einen Bereich, eine Sammlung, einen Typ oder einzelne Objekte aus, um das Ziel festzulegen.'],
    'SÉLECTION ACTUELLE':['CURRENT SELECTION','AKTUELLE AUSWAHL'],
    'CHOIX DE L’ESPACE DE DESTINATION':['DESTINATION SPACE','ZIELBEREICH'],
    'NOM DU NOUVEL ESPACE':['NEW SPACE NAME','NAME DES NEUEN BEREICHS'],
    'DESTINATION PAR TYPE':['DESTINATION BY TYPE','ZIEL NACH TYP'],
    'Les propriétés d’un type sont conservées dans une collection Anytwo. Pour éviter les pertes, une collection est requise si des propriétés existent ou si leur absence ne peut pas être confirmée.':['Type properties are preserved in an Anytwo collection. To prevent data loss, a collection is required if properties exist or cannot be ruled out.','Typ-Eigenschaften werden in einer Anytwo-Sammlung aufbewahrt. Um Datenverluste zu vermeiden, ist eine Sammlung erforderlich, wenn Eigenschaften vorhanden sind oder nicht ausgeschlossen werden können.'],
    'CHOIX DE LA COLLECTION':['DESTINATION COLLECTION','ZIELSAMMLUNG'],
    'Importer dans une collection':['Import into a collection','In eine Sammlung importieren'],
    'NOM DE LA NOUVELLE COLLECTION':['NEW COLLECTION NAME','NAME DER NEUEN SAMMLUNG'],
    'OPTIONS COMPLÉMENTAIRES':['ADDITIONAL OPTIONS','WEITERE OPTIONEN'],
    'Importer les chats en tant qu’archives':['Import chats as archives','Chats als Archive importieren'],
    'Une page par chat, pour tous les chats de l’espace source. Pièces jointes selon l’option fichiers.':['One page per chat, for all chats in the source space. Attachments follow the files option.','Eine Seite pro Chat für alle Chats des Quellbereichs. Anhänge gemäß Dateioption.'],
    'Récupérer les fichiers':['Include files','Dateien übernehmen'],
    'Images, documents et pièces jointes':['Images, documents and attachments','Bilder, Dokumente und Anhänge'],
    'Importer également les éléments liés':['Also import linked items','Verknüpfte Elemente ebenfalls importieren'],
    'Peut étendre le nombre d’objets importés':['May increase the number of imported objects','Kann die Anzahl der importierten Objekte erhöhen'],
    '⌁  Tester':['⌁  Test','⌁  Testen'],
    'Tester':['Test','Testen'],
    'Importer':['Import','Importieren'],
    'Import réel : crée des objets et collections dans Anytwo ; aucun changement dans Anytype. Tester reste sans écriture.':['Real import creates objects and collections in Anytwo; Anytype is not modified. Test mode does not write data.','Beim echten Import werden Objekte und Sammlungen in Anytwo erstellt; Anytype bleibt unverändert. Der Testmodus schreibt keine Daten.'],
    'Traitement local · Anytype reste en lecture seule · L’import modifie Anytwo après confirmation':['Local processing · Anytype is read-only · Anytwo is modified only after confirmation','Lokale Verarbeitung · Anytype bleibt schreibgeschützt · Anytwo wird erst nach Bestätigung geändert'],
    'AVANT D’IMPORTER':['BEFORE IMPORTING','VOR DEM IMPORT'],
    'Limites connues de la migration':['Known migration limitations','Bekannte Einschränkungen beim Import'],
    'Certaines fonctionnalités d’Anytype ne peuvent pas être reprises à l’identique dans Anytwo. Cette liste':['Some Anytype features cannot be recreated identically in Anytwo. This list','Einige Anytype-Funktionen können in Anytwo nicht identisch wiederhergestellt werden. Diese Liste'],
    'n’est pas exhaustive':['is not exhaustive','ist nicht vollständig'],
    '. Les différences de fonctionnement entre les deux applications peuvent également empêcher l’import de fonctionnalités pourtant présentes dans les deux.':['. Differences between the applications may prevent importing features even when both support them.','. Unterschiede zwischen den Anwendungen können auch die Übernahme von Funktionen verhindern, die in beiden vorhanden sind.'],
    'Éléments signalés à ce stade':['Currently identified limitations','Derzeit bekannte Einschränkungen'],
    'Les vues intégrées ne peuvent pas rester dans des colonnes de blocs':['Inline views cannot stay inside block columns','Inline-Ansichten können nicht in Blockspalten bleiben'],
    'Une vue importée depuis Anytype ne peut être basée que sur une collection Anytwo':['A view imported from Anytype can only use an Anytwo collection as its source','Eine aus Anytype importierte Ansicht kann nur eine Anytwo-Sammlung als Quelle verwenden'],
    'Vues : certains regroupements et filtres avancés ne sont pas transposables':['Views: some groupings and advanced filters cannot be transferred','Ansichten: Einige Gruppierungen und erweiterte Filter lassen sich nicht übertragen'],
    'Propriétés : certains fuseaux horaires de plages de dates ne sont pas transposables':['Properties: some date range time zones cannot be transferred','Eigenschaften: Einige Zeitzonen von Datumsbereichen lassen sich nicht übertragen'],
    'Les propriétés système intégrées affichent la valeur Anytwo, par exemple le créateur de la page importée':['Inline system properties show the Anytwo value, such as the creator of the imported page','Eingebettete Systemeigenschaften zeigen den Anytwo-Wert, etwa wer die importierte Seite erstellt hat'],
    'Le soulignement dépend de la version Anytwo':['Underlining depends on the Anytwo version','Unterstreichungen hängen von der Anytwo-Version ab'],
    'Pages : aperçus web externes conservés comme liens ; boutons, fil d’Ariane et onglets non reproduits':['Pages: external web previews become links; buttons, breadcrumbs and tabs are omitted','Seiten: Externe Webvorschauen werden als Links übernommen; Schaltflächen, Brotkrümelnavigation und Tabs entfallen'],
    'Pages : sommaire statique avec liens vers les titres':['Pages: static table of contents with links to headings','Seiten: Statisches Inhaltsverzeichnis mit Links zu Überschriften'],
    'Pages : couleurs de texte et de fond non conservées ; soulignement selon la version Anytwo':['Pages: text and background colours are omitted; underlining depends on the Anytwo version','Seiten: Text- und Hintergrundfarben entfallen; Unterstreichungen hängen von der Anytwo-Version ab'],
    'Espace créé. Il est sélectionné pour le prochain import.':['Space created and selected for the next import.','Der erstellte Space ist für den nächsten Import ausgewählt.'],
    'L’espace sélectionné est introuvable. Choisissez une destination.':['The selected space could not be found. Choose a destination.','Der ausgewählte Space wurde nicht gefunden. Wähle ein Ziel.'],
    "Certaines fonctionnalités d’Anytype ne sont pas encore disponibles dans Anytwo ou reposent sur un fonctionnement différent qui empêche leur reprise à l’identique. Cette liste":["Some Anytype features are not yet available in Anytwo or work differently, preventing an identical migration. This list", "Einige Anytype-Funktionen sind in Anytwo noch nicht verfügbar oder funktionieren anders, sodass sie nicht identisch übernommen werden können. Diese Liste"],
    "Couleurs pour les textes, fonds, blocs, cellules et callouts":["Colors for text, backgrounds, blocks, cells and callouts", "Farben für Text, Hintergründe, Blöcke, Zellen und Callouts"],
    "Types (sans équivalent direct dans Anytwo)":["Types (no direct equivalent in Anytwo)", "Typen (keine direkte Entsprechung in Anytwo)"],
    "Propriétés de type fichier ou image":["File or image properties", "Datei- oder Bildeigenschaften"],
    "Affichages de collection : Graph et Calendar":["Collection layouts: Graph and Calendar", "Sammlungsansichten: Graph und Calendar"],
    "Vues en ligne globales (limitées à une seule collection Anytwo)":["Global inline views (limited to a single Anytwo collection)", "Globale Inline-Ansichten (auf eine einzige Anytwo-Sammlung beschränkt)"],
    "Filtres avancés : certaines conditions ne sont pas transposables":["Advanced filters: some conditions cannot be translated", "Erweiterte Filter: Einige Bedingungen lassen sich nicht übertragen"],
    "Sommaires : recréés sous forme de liens statiques":["Tables of contents: recreated as static links", "Inhaltsverzeichnisse: als statische Links wiederhergestellt"],
    'Couleur de background':['Block background colors','Blockhintergrundfarben'],
    'Types':['Types','Typen'],
    'Incompatibilités regroupées':['Grouped incompatibilities','Zusammengefasste Inkompatibilitäten'],
    'Configurer les API':['Configure the APIs','APIs konfigurieren'],
    'Configurer les API Notion et Anytwo':['Configure the Notion and Anytwo APIs','Notion- und Anytwo-APIs konfigurieren'],
    'Créer les données sélectionnées dans Anytwo':['Create the selected data in Anytwo','Ausgewählte Daten in Anytwo erstellen'],
    'Aucune écriture en mode démo':['No writes in demo mode','Keine Schreibvorgänge im Demomodus'],
    'Tout l’espace':['Entire space','Gesamter Bereich'],
    'Chaque source de données devient une collection avec son supertag et ses propriétés. Les pages membres reçoivent ce supertag ; les pages ordinaires restent des pages.':['Each data source becomes a collection with its supertag and properties. Member pages receive this supertag; ordinary pages stay pages.','Jede Datenquelle wird zu einer Sammlung mit ihrem Supertag und ihren Eigenschaften. Mitgliedsseiten erhalten dieses Supertag; normale Seiten bleiben Seiten.'],
    'Vérifiez Anytwo pour choisir ou créer un espace.':['Check Anytwo to choose or create a space.','Prüfen Sie Anytwo, um einen Bereich zu wählen oder zu erstellen.'],
    'Configurez votre jeton Notion pour continuer.':['Configure your Notion token to continue.','Konfigurieren Sie Ihr Notion-Token, um fortzufahren.'],
    'Saisissez le jeton et autorisez le contenu dans Notion.':['Enter the token and authorize content in Notion.','Geben Sie das Token ein und geben Sie Inhalte in Notion frei.'],
    'Notion connecté · Anytwo à vérifier':['Notion connected · Anytwo to check','Notion verbunden · Anytwo zu prüfen'],
    'nom à renseigner':['name to fill in','Name erforderlich'],
    'Notion · Source':['Notion · Source','Notion · Quelle'],
    'Anytwo · Destination':['Anytwo · Destination','Anytwo · Ziel'],
    'Templates':['Templates','Vorlagen'],
    'Propriétés globales':['Global properties','Globale Eigenschaften'],
    'Propriétés locales':['Local properties','Lokale Eigenschaften'],
    'Table des matières':['Table of contents','Inhaltsverzeichnis'],
    'Bookmarks':['Bookmarks','Lesezeichen'],
    'Vues / Queries':['Views / Queries','Ansichten / Abfragen'],
    'Certaines vues de collection':['Some collection views','Bestimmte Sammlungsansichten'],
    'Filtres avancés':['Advanced filters','Erweiterte Filter'],
    'Collection et vues intégrées dans les pages':['Collections and views embedded in pages','In Seiten eingebettete Sammlungen und Ansichten'],
    'Propriétés intégrées à la page':['Properties embedded in pages','In Seiten eingebettete Eigenschaften'],
    'Alignement des textes dans les blocs et les cellules de tableaux':['Text alignment within blocks and table cells','Textausrichtung in Blöcken und Tabellenzellen'],
    'Mise en page avancée (vues dans des callouts ou des colonnes, par exemple)':['Advanced layouts (e.g. views inside callouts or columns)','Erweiterte Layouts (z. B. Ansichten in Callouts oder Spalten)'],
    'Mini-apps':['Mini-apps','Mini-Apps'],
    'Discussions':['Discussions','Diskussionen'],
    'Le contenu de ces éléments pourra parfois être adapté ou conservé partiellement, mais pas nécessairement leur comportement ou leur présentation. La conversion réelle peut entraîner des adaptations ; consultez le bilan de chaque import.':['Some content may be adapted or partially preserved, but not its original behavior or presentation. Review each migration report.','Einige Inhalte können angepasst oder teilweise übernommen werden, jedoch nicht unbedingt ihre Funktionsweise oder Darstellung. Prüfen Sie jeden Importbericht.'],
    'Compris':['Understood','Verstanden'],
    'Connexion aux applications':['Connect to applications','Verbindung zu den Anwendungen'],
    'Vérification des accès locaux avant de charger vos espaces.':['Checking local access before loading your spaces.','Lokaler Zugriff wird geprüft, bevor die Bereiche geladen werden.'],
    'En attente de vérification':['Waiting for check','Prüfung ausstehend'],
    'Action nécessaire':['Action required','Aktion erforderlich'],
    'Lancez les applications concernées, puis vérifiez les paramètres ci-dessous.':['Open both applications and check the settings below.','Starten Sie beide Anwendungen und prüfen Sie die Einstellungen unten.'],
    'Client any.exe ouvert requis':['any.exe must be running','any.exe muss gestartet sein'],
    'Port HTTP':['HTTP port','HTTP-Port'],
    'Port habituel : 31310. La détection automatique essaye aussi les autres ports connus et celui du processus any.exe si possible.':['Usual port: 31310. Automatic detection also checks other known ports and, where possible, the any.exe process.','Üblicher Port: 31310. Die automatische Erkennung prüft auch andere bekannte Ports und nach Möglichkeit den Prozess any.exe.'],
    'Client ouvert + autorisation API requise':['Application running + API authorization required','Anwendung geöffnet + API-Autorisierung erforderlich'],
    'Autoriser dans Anytype':['Authorize in Anytype','In Anytype autorisieren'],
    'ou':['or','oder'],
    'Saisir une clé API':['Enter an API key','API-Schlüssel eingeben'],
    'Le code s’affiche dans Anytype, pas dans ce navigateur. Revenez ici (Alt+Tab sous Windows) et saisissez les quatre chiffres :':['The code appears in Anytype, not this browser. Return here (Alt+Tab on Windows) and enter the four digits:','Der Code erscheint in Anytype, nicht in diesem Browser. Kehren Sie hierher zurück (Alt+Tab unter Windows) und geben Sie die vier Ziffern ein:'],
    'Valider le code':['Confirm code','Code bestätigen'],
    'Une petite fenêtre de navigateur distincte vous aidera à saisir le code. L’autorisation sera mémorisée sur cet ordinateur.':['A separate browser window helps you enter the code. Authorization is saved on this computer.','Ein separates Browserfenster hilft bei der Codeeingabe. Die Autorisierung wird auf diesem Computer gespeichert.'],
    '↻  Enregistrer et vérifier':['↻  Save and check','↻  Speichern und prüfen'],
    'Continuer →':['Continue →','Weiter →'],
    'SIMULATION':['SIMULATION','SIMULATION'],
    'Vérification de l’import':['Import preview','Importvorschau'],
    'Analyse des éléments sélectionnés…':['Analyzing selected items…','Ausgewählte Elemente werden analysiert …'],
    'Exporter le bilan JSON':['Export JSON report','JSON-Bericht exportieren'],
    'Fermer':['Close','Schließen'],
    'CONNEXION SÉCURISÉE':['SECURE CONNECTION','SICHERE VERBINDUNG'],
    'Autoriser l’accès à Anytype':['Authorize access to Anytype','Zugriff auf Anytype autorisieren'],
    'L’application Anytype vous demande de choisir les espaces autorisés, puis affiche un code à quatre chiffres.':['Anytype asks you to select the permitted spaces and then displays a four-digit code.','Anytype fordert Sie auf, die freigegebenen Bereiche auszuwählen, und zeigt danach einen vierstelligen Code an.'],
    'Où saisir ce code ?':['Where do I enter the code?','Wo gebe ich den Code ein?'],
    'Ici, dans cette petite fenêtre. Si Anytype passe au premier plan, revenez à cette fenêtre avec':['Here, in this small window. If Anytype comes to the foreground, return to this window with','Hier in diesem kleinen Fenster. Wenn Anytype im Vordergrund erscheint, wechseln Sie zurück mit'],
    '(Windows). Vous pouvez laisser Anytype ouvert derrière.':['(Windows). You can leave Anytype open in the background.','(Windows). Anytype kann im Hintergrund geöffnet bleiben.'],
    'Code affiché dans Anytype':['Code displayed in Anytype','In Anytype angezeigter Code'],
    'Initialisation de la demande…':['Initializing request…','Anfrage wird initialisiert …'],
    'Autoriser l’accès':['Authorize access','Zugriff erlauben'],
    'Relancer la demande':['Retry request','Anfrage erneut senden'],
    'Le code ne peut pas être lu automatiquement par l’API : cette validation protège l’accès à vos données. Anytype peut afficher le nom du processus « Python » lorsque l’outil est lancé comme script.':['The API cannot read the code automatically. This confirmation protects your data. Anytype may display “Python” as the process name when the tool runs as a script.','Die API kann den Code nicht automatisch auslesen. Diese Bestätigung schützt Ihre Daten. Anytype zeigt möglicherweise „Python“ als Prozessnamen an, wenn das Tool als Skript ausgeführt wird.'],
    'Nom de l’espace':['Space name','Bereichsname'],
    'Nom de la collection':['Collection name','Name der Sammlung'],
    'Nom de la nouvelle collection':['New collection name','Name der neuen Sammlung'],
    'Rechercher un type ou un objet…':['Search for a type or object…','Typ oder Objekt suchen …'],
    'Coller la clé API Anytype':['Paste your Anytype API key','Anytype-API-Schlüssel einfügen'],
    'État des API':['API status','API-Status'],
    'Langue':['Language','Sprache'],
    'Langue de l’interface':['Interface language','Sprache der Benutzeroberfläche'],
    'Différence entre les modes':['Difference between import modes','Unterschied zwischen den Importmodi'],
    'Relire les espaces, collections et objets depuis les API':['Reload spaces, collections and objects from the APIs','Bereiche, Sammlungen und Objekte über die APIs neu laden'],
    'Espace source':['Source space','Quellbereich'],
    'Avertissement sur la compatibilité':['Compatibility warning','Kompatibilitätswarnung'],
    'Fermer les paramètres':['Close settings','Einstellungen schließen'],
    'Choisissez un espace':['Choose a space','Bereich auswählen'],
    'Aucun objet':['No objects','Keine Objekte'],
    'Aucun type correspondant':['No matching types','Keine passenden Typen'],
    'Aucune collection':['No collections','Keine Sammlungen'],
    'Aucun espace autorisé ou disponible.':['No authorized or available spaces.','Keine freigegebenen oder verfügbaren Bereiche.'],
    'Lecture des objets, des types et des collections de cet espace…':['Reading objects, types and collections in this space…','Objekte, Typen und Sammlungen dieses Bereichs werden gelesen …'],
    'Espace complet':['Entire space','Gesamter Bereich'],
    'Sélection d’objets individuels':['Individual object selection','Einzelne Objekte ausgewählt'],
    'Créer un nouvel espace…':['Create a new space…','Neuen Bereich erstellen …'],
    'Créer une nouvelle collection':['Create a new collection','Neue Sammlung erstellen'],
    'Sans collection (aucune propriété identifiée)':['No collection (no properties identified)','Ohne Sammlung (keine Eigenschaften erkannt)'],
    'Un espace Anytwo existant sera réutilisé.':['An existing Anytwo space will be reused.','Ein vorhandener Anytwo-Bereich wird wiederverwendet.'],
    'Le nouvel espace ne sera pas créé pendant le test.':['The new space will not be created during the test.','Der neue Bereich wird beim Test nicht erstellt.'],
    'Les objets sélectionnés ayant des propriétés (ou un statut indéterminé) doivent rejoindre une collection de leur type. Les autres objets restent hors collection.':['Selected objects with properties (or an unknown status) must be placed in a collection for their type. Other objects remain outside collections.','Ausgewählte Objekte mit Eigenschaften (oder unbekanntem Status) müssen einer Sammlung ihres Typs zugeordnet werden. Andere bleiben außerhalb von Sammlungen.'],
    'Une collection est obligatoire dès que des propriétés existent ou que leur absence ne peut être confirmée. Les types sans propriétés identifiées peuvent rester hors collection.':['A collection is required when properties exist or cannot be ruled out. Types without identified properties may stay outside collections.','Eine Sammlung ist erforderlich, wenn Eigenschaften vorhanden sind oder nicht ausgeschlossen werden können. Typen ohne erkannte Eigenschaften können außerhalb von Sammlungen bleiben.'],
    'Propriétés détectées : collection obligatoire.':['Properties detected: collection required.','Eigenschaften erkannt: Sammlung erforderlich.'],
    'Propriétés non vérifiables à ce stade : collection conseillée pour éviter toute perte.':['Properties cannot be checked yet: collection recommended to prevent data loss.','Eigenschaften noch nicht überprüfbar: Sammlung empfohlen, um Datenverlust zu vermeiden.'],
    'Import désactivé en mode démonstration.':['Import disabled in demo mode.','Import im Demomodus deaktiviert.'],
    'Synchronisation en cours de développement : utilisez Import simple.':['Synchronization is under development: use Simple import.','Synchronisierung in Entwicklung: Verwenden Sie den einfachen Import.'],
    'L’import crée des données dans Anytwo après confirmation. Tester ne modifie rien.':['Import creates data in Anytwo after confirmation. Testing does not modify anything.','Nach Bestätigung erstellt der Import Daten in Anytwo. Der Test ändert nichts.'],
    'API indisponibles : consultation uniquement.':['APIs unavailable: preview only.','APIs nicht verfügbar: nur Vorschau.'],
    'Vous pouvez parcourir l’interface et changer de langue, mais les données ne peuvent pas être chargées et les imports sont désactivés. Cliquez sur le statut API en haut à droite pour réessayer.':['You can explore the interface and change languages, but data cannot be loaded and imports are disabled. Click the API status at the top right to retry.','Sie können die Oberfläche ansehen und die Sprache wechseln, aber Daten können nicht geladen und Importe nicht ausgeführt werden. Klicken Sie oben rechts auf den API-Status, um es erneut zu versuchen.'],
    '⚠ API indisponibles':['⚠ APIs unavailable','⚠ APIs nicht verfügbar'],
    'API indisponibles : l’interface reste consultable, mais aucun test ou import n’est possible.':['APIs unavailable: you can preview the interface, but tests and imports are disabled.','APIs nicht verfügbar: Sie können die Oberfläche ansehen, aber Tests und Importe sind deaktiviert.'],
    'Attention : accès aux API indisponible. Ouvrir les paramètres':['Warning: API access unavailable. Open settings','Achtung: API-Zugriff nicht verfügbar. Einstellungen öffnen'],
    'Attention : API indisponibles — ouvrir les paramètres':['Warning: APIs unavailable — open settings','Achtung: APIs nicht verfügbar — Einstellungen öffnen'],
    'APIs connectées':['APIs connected','APIs verbunden'],
    'Connexion à configurer':['Connection needs configuration','Verbindung muss eingerichtet werden'],
    'Vérification en cours…':['Checking…','Prüfung läuft …'],
    'Vérification accès Anytwo…':['Checking Anytwo access…','Anytwo-Zugriff wird geprüft …'],
    'Vérification accès Anytype…':['Checking Anytype access…','Anytype-Zugriff wird geprüft …'],
    'action requise — ':['action required — ','Aktion erforderlich — '],
    'Espaces, collections et éléments actualisés.':['Spaces, collections and items refreshed.','Bereiche, Sammlungen und Elemente aktualisiert.'],
    'Paramètres de connexion':['Connection settings','Verbindungseinstellungen'],
    'Modifiez les ports ou l’autorisation, puis cliquez sur « Enregistrer et vérifier ».':['Change the ports or authorization, then click “Save and check”.','Ändern Sie Ports oder Autorisierung und klicken Sie auf „Speichern und prüfen“.'],
    'Configurez les deux accès pour continuer.':['Configure both connections to continue.','Konfigurieren Sie beide Verbindungen, um fortzufahren.'],
    'Demande envoyée. Choisissez les autorisations dans Anytype, puis saisissez le code ici.':['Request sent. Choose the permissions in Anytype, then enter the code here.','Anfrage gesendet. Wählen Sie die Berechtigungen in Anytype und geben Sie dann hier den Code ein.'],
    'Envoi de la demande à Anytype…':['Sending request to Anytype…','Anfrage wird an Anytype gesendet …'],
    'Anytype n’a pas retourné de challenge_id.':['Anytype did not return a challenge_id.','Anytype hat keine challenge_id zurückgegeben.'],
    'Le code doit contenir exactement quatre chiffres.':['The code must contain exactly four digits.','Der Code muss genau vier Ziffern enthalten.'],
    'Vérification du code…':['Checking code…','Code wird geprüft …'],
    'Accès autorisé et enregistré. Vous pouvez fermer cette fenêtre.':['Access authorized and saved. You can close this window.','Zugriff autorisiert und gespeichert. Sie können dieses Fenster schließen.'],
    'Importé':['Imported','Importiert'],
    'Import partiel':['Partially imported','Teilweise importiert'],
    'Échec':['Failed','Fehlgeschlagen'],
    'Incompatibilités regroupées':['Grouped incompatibilities','Zusammengefasste Inkompatibilitäten'],
    'IMPORT RÉEL':['REAL IMPORT','ECHTER IMPORT'],
    'Import Anytype → Anytwo':['Anytype → Anytwo import','Anytype → Anytwo Import'],
    'Import en cours : ne fermez pas cette fenêtre.':['Import in progress: do not close this window.','Import läuft: Schließen Sie dieses Fenster nicht.'],
    'Simulation terminée · aucun changement appliqué.':['Simulation complete · no changes made.','Simulation abgeschlossen · keine Änderungen vorgenommen.'],
    'Import terminé · bilan ci-dessous.':['Import complete · report below.','Import abgeschlossen · Bericht unten.'],
    'Simulation interrompue par une erreur.':['Simulation stopped due to an error.','Simulation wegen eines Fehlers abgebrochen.'],
    'Impossible de terminer la simulation.':['Could not complete the simulation.','Simulation konnte nicht abgeschlossen werden.'],
    'Import interrompu · modifications partielles possibles.':['Import interrupted · partial changes may exist.','Import unterbrochen · Teiländerungen möglich.'],
    'Erreur : ':['Error: ','Fehler: '],
    'Contenu non reproduit : ':['Content not reproduced: ','Inhalt nicht reproduziert: '],
    'ID Anytwo : ':['Anytwo ID: ','Anytwo-ID: '],
    'Attention : certains éléments Notion ne pourront pas être importés dans Anytwo.':['Warning: some Notion items cannot be imported into Anytwo.','Achtung: Einige Notion-Elemente können nicht nach Anytwo importiert werden.'],
    'Choisissez précisément ce que vous souhaitez transférer depuis Notion vers Anytwo.':['Choose exactly what to transfer from Notion to Anytwo.','Wählen Sie genau aus, was von Notion nach Anytwo übertragen werden soll.'],
    'Types':['Types','Typen'],
    'Templates':['Templates','Vorlagen'],
    'Bookmarks':['Bookmarks','Lesezeichen'],
    'Discussions':['Discussions','Diskussionen'],
    'Importer dans Anytwo ?\n\nDes espaces, collections, propriétés et objets vont être créés ou complétés. Aucun retour arrière automatique.\n\nIl est conseillé de commencer par un espace de test.':['Import into Anytwo?\n\nSpaces, collections, properties and objects will be created or updated. There is no automatic rollback.\n\nIt is best to start with a test space.','Nach Anytwo importieren?\n\nBereiche, Sammlungen, Eigenschaften und Objekte werden erstellt oder ergänzt. Kein automatisches Zurücksetzen.\n\nBeginnen Sie am besten mit einem Testbereich.'],
    'Source des données':['Data source','Datenquelle'],
    'ESPACE NOTION':['NOTION SPACE','NOTION-BEREICH'],
    'Choisir un espace…':['Choose a space…','Bereich wählen …'],
    'Ce jeton donne accès à un seul espace. Seul le contenu autorisé est proposé.':['This token grants access to a single space. Only authorized content is offered.','Dieses Token gewährt Zugriff auf einen Bereich. Es wird nur freigegebener Inhalt angeboten.'],
    'Tout sélectionner dans cet espace':['Select everything in this space','Alles in diesem Bereich auswählen'],
    'Toutes les racines accessibles et leurs descendants':['All accessible roots and their descendants','Alle verfügbaren Wurzeln und ihre Unterelemente'],
    'Validez la connexion pour charger les éléments accessibles.':['Validate the connection to load accessible items.','Bestätigen Sie die Verbindung, um verfügbare Elemente zu laden.'],
    'Sélection sur trois niveaux : racine → niveau 1 → niveau 2. Cocher un élément inclut tous ses descendants, même ceux qui ne sont pas affichés. Les niveaux plus profonds ne sont pas sélectionnables individuellement.':['Three-level selection: root → level 1 → level 2. Checking an item includes all its descendants, even those not displayed. Deeper levels cannot be selected individually.','Auswahl auf drei Ebenen: Wurzel → Ebene 1 → Ebene 2. Das Ankreuzen eines Elements schließt alle Unterelemente ein, auch nicht angezeigte. Tiefere Ebenen sind nicht einzeln auswählbar.'],
    'Ajouter un élément par son lien ou identifiant':['Add an item by link or ID','Element per Link oder ID hinzufügen'],
    'Ajouter':['Add','Hinzufügen'],
    'Sélectionnez un espace, une page ou une base à gauche pour configurer sa destination.':['Select a space, page or database on the left to configure its destination.','Wählen Sie links einen Bereich, eine Seite oder eine Datenbank aus, um das Ziel festzulegen.'],
    'Destination Anytwo à vérifier':['Anytwo destination to check','Zu prüfendes Anytwo-Ziel'],
    'COLLECTIONS ET PROPRIÉTÉS':['COLLECTIONS AND PROPERTIES','SAMMLUNGEN UND EIGENSCHAFTEN'],
    'Les bases intégrées seront affichées par une vue inline dans leur page, avec leurs filtres, tris et propriétés compatibles.':['Embedded databases are shown as an inline view in their page, with compatible filters, sorts and properties.','Eingebettete Datenbanken werden als Inline-Ansicht in ihrer Seite angezeigt, mit kompatiblen Filtern, Sortierungen und Eigenschaften.'],
    'Importer les éléments liés hors de l’arborescence':['Import linked items outside the tree','Verknüpfte Elemente außerhalb des Baums importieren'],
    'Les descendants des éléments choisis sont toujours inclus. Cette option étend le périmètre aux pages liées.':['Descendants of selected items are always included. This option extends the scope to linked pages.','Unterelemente ausgewählter Elemente sind immer enthalten. Diese Option erweitert den Umfang auf verknüpfte Seiten.'],
    'Vérifier la sélection et sa compatibilité sans écriture':['Check the selection and its compatibility without writing','Auswahl und Kompatibilität ohne Schreiben prüfen'],
    'Choisissez une sélection et une destination':['Choose a selection and a destination','Wählen Sie eine Auswahl und ein Ziel'],
    'Tester vérifie la sélection sans écriture. Importer crée une copie dans Anytwo ; Notion reste inchangé. Une interruption conserve les éléments déjà créés. Un nouvel import crée une copie supplémentaire.':['Test checks the selection without writing. Import creates a copy in Anytwo; Notion stays unchanged. An interruption keeps already created items. A new import creates another copy.','Testen prüft die Auswahl ohne Schreiben. Importieren erstellt eine Kopie in Anytwo; Notion bleibt unverändert. Eine Unterbrechung behält bereits erstellte Elemente. Ein neuer Import erstellt eine weitere Kopie.'],
    'Bilan de vérification Notion':['Notion check report','Notion-Prüfbericht'],
    'Préparation de l’analyse…':['Preparing analysis…','Analyse wird vorbereitet …'],
    'Lecture seule : aucune écriture dans Notion ou Anytwo.':['Read-only: no writes to Notion or Anytwo.','Nur Lesen: keine Schreibvorgänge in Notion oder Anytwo.'],
    'Annuler':['Cancel','Abbrechen'],
    'Traitement local · Notion reste en lecture seule · L’import modifie Anytwo':['Local processing · Notion stays read-only · Import changes Anytwo','Lokale Verarbeitung · Notion bleibt schreibgeschützt · Der Import ändert Anytwo'],
    'Fermer le chargement et continuer en arrière-plan':['Close loading and continue in the background','Laden schließen und im Hintergrund fortfahren'],
    'Chargement des données Notion':['Loading Notion data','Notion-Daten werden geladen'],
    'Récupération des éléments de premier niveau…':['Retrieving top-level items…','Elemente der obersten Ebene werden abgerufen …'],
    'Vous pouvez fermer cette fenêtre pour faire autre chose. La recherche continue en arrière-plan.':['You can close this window to do something else. The search continues in the background.','Sie können dieses Fenster schließen und etwas anderes tun. Die Suche läuft im Hintergrund weiter.'],
    'Continuer sans attendre':['Continue without waiting','Ohne Warten fortfahren'],
    'Connexion à Notion et Anytwo':['Notion and Anytwo connection','Verbindung zu Notion und Anytwo'],
    'Notion via Internet · Anytwo sur cet ordinateur':['Notion over the Internet · Anytwo on this computer','Notion über das Internet · Anytwo auf diesem Computer'],
    'Configurez les accès aux applications.':['Configure access to the applications.','Konfigurieren Sie den Zugang zu den Anwendungen.'],
    'Jeton de connexion interne Notion':['Notion internal connection token','Internes Verbindungs-Token von Notion'],
    'Saisir le jeton ici, jamais dans le chat':['Enter the token here, never in the chat','Token hier eingeben, niemals im Chat'],
    'Un jeton mémorisé est disponible sur cet ordinateur. Vous pouvez valider la connexion sans le saisir à nouveau.':['A remembered token is available on this computer. You can validate the connection without entering it again.','Auf diesem Computer ist ein gemerktes Token verfügbar. Sie können die Verbindung ohne erneute Eingabe bestätigen.'],
    'Mémoriser sur cet ordinateur (protection Windows)':['Remember on this computer (Windows protection)','Auf diesem Computer merken (Windows-Schutz)'],
    'Valider la connexion':['Validate connection','Verbindung bestätigen'],
    'Oublier le jeton':['Forget token','Token vergessen'],
    'Non connecté.':['Not connected.','Nicht verbunden.'],
    'Connexion à l’API Notion via Internet : l’application Notion peut rester fermée.':['Notion API connection over the Internet: the Notion app can stay closed.','Notion-API-Verbindung über das Internet: die Notion-App kann geschlossen bleiben.'],
    'Comment autoriser le contenu ?':['How to authorize content?','Wie wird Inhalt freigegeben?'],
    'Créez une connexion interne Any2Any dans le portail développeur Notion, avec la capacité de lecture du contenu. Dans « Content access », autorisez les pages et bases voulues. Aucun droit d’insertion ou de modification n’est nécessaire.':['Create an Any2Any internal connection in the Notion developer portal with the read content capability. In “Content access”, authorize the pages and databases you need. No insert or update permission is required.','Erstellen Sie im Notion-Entwicklerportal eine interne Any2Any-Verbindung mit der Berechtigung zum Lesen von Inhalten. Erlauben Sie unter „Content access“ die gewünschten Seiten und Datenbanken. Eine Schreibberechtigung ist nicht erforderlich.'],
    'Guide officiel Notion':['Official Notion guide','Offizieller Notion-Leitfaden'],
    'Sans mémorisation, le jeton reste uniquement dans la session du serveur local. Une connexion interne est propre à un espace Notion.':['Without remembering, the token stays only in the local server session. An internal connection belongs to a single Notion space.','Ohne Merken bleibt das Token nur in der Sitzung des lokalen Servers. Eine interne Verbindung gehört zu einem Notion-Bereich.'],
    'Ouvrez Anytwo et autorisez son API locale pour choisir la destination.':['Open Anytwo and authorize its local API to choose the destination.','Öffnen Sie Anytwo und erlauben Sie die lokale API, um das Ziel zu wählen.'],
    'Port de l’API Anytwo':['Anytwo API port','Anytwo-API-Port'],
    'Détection automatique':['Automatic detection','Automatische Erkennung'],
    'Enregistrer et vérifier Anytwo':['Save and check Anytwo','Anytwo speichern und prüfen'],
    'Accès Anytwo à vérifier.':['Anytwo access to check.','Anytwo-Zugriff zu prüfen.'],
    'Afficher le chargement':['Show loading','Laden anzeigen'],
    'Continuer':['Continue','Weiter'],
    'Arborescence Notion':['Notion tree','Notion-Baum'],
    'Import depuis Notion':['Notion import','Import aus Notion'],
    'Import interrompu : le bilan ci-dessous est partiel. Les créations déjà effectuées ne sont pas annulées.':['Import interrupted: the report below is partial. Items already created are not rolled back.','Import unterbrochen: Der Bericht unten ist unvollständig. Bereits erstellte Elemente werden nicht zurückgesetzt.'],
    'Import interrompu · bilan partiel ci-dessous.':['Import interrupted · partial report below.','Import unterbrochen · unvollständiger Bericht unten.'],
    'Import interrompu : modifications partielles possibles.':['Import interrupted: partial changes may exist.','Import unterbrochen: Teiländerungen möglich.'],
    'Import interrompu · modifications partielles possibles.':['Import interrupted · partial changes may exist.','Import unterbrochen · Teiländerungen möglich.'],
    'Lecture des données, simulation en cours…':['Reading data, simulation in progress…','Daten werden gelesen, Simulation läuft …'],
  };
  const params=[
    [/^Créer l’espace « (.*) »$/,(v,l)=>l==='en'?`Create space “${v}”`:`Bereich „${v}“ erstellen`],
    [/^Espace existant · (.*)$/,(v,l)=>l==='en'?`Existing space · ${v}`:`Vorhandener Bereich · ${v}`],
    [/^Collection existante · (.*)$/,(v,l)=>l==='en'?`Existing collection · ${v}`:`Vorhandene Sammlung · ${v}`],
    [/^Importer tous les objets de (.*)$/,(v,l)=>l==='en'?`Import all objects of ${v}`:`Alle Objekte von ${v} importieren`],
    [/^Voir les objets de (.*)$/,(v,l)=>l==='en'?`View objects of ${v}`:`Objekte von ${v} anzeigen`],
    [/^(\d+) objet\(s\)$/,(v,l)=>l==='en'?`${v} object(s)`:`${v} Objekt(e)`],
    [/^(\d+) type\(s\) sélectionné\(s\)$/,(v,l)=>l==='en'?`${v} type(s) selected`:`${v} Typ(en) ausgewählt`],
    [/^(\d+) objets · (\d+) collections · (\d+) types\. Les types incluent aussi les objets présents dans des collections\.$/,(a,b,c,l)=>l==='en'?`${a} objects · ${b} collections · ${c} types. Types also include objects belonging to collections.`:`${a} Objekte · ${b} Sammlungen · ${c} Typen. Typen umfassen auch Objekte in Sammlungen.`],
    [/^(\d+) événement\(s\)$/,(v,l)=>l==='en'?`${v} events`:`${v} Ereignisse`],
    [/^(\d+) événement$/,(v,l)=>l==='en'?`${v} event`:`${v} Ereignis`],
    [/^Bilan : (\d+) objet\(s\), (\d+) complet\(s\), (\d+) partiel\(s\), (\d+) erreur\(s\)$/,(a,b,c,d,l)=>l==='en'?`Report: ${a} objects, ${b} complete, ${c} partial, ${d} errors`:`Bericht: ${a} Objekte, ${b} vollständig, ${c} teilweise, ${d} Fehler`],
    [/^(.+) — (importé|partiel|échec) · (\d+) adaptation\(s\), (\d+) erreur\(s\)$/,(n,s,a,e,l)=>{const st=l==='en'?({['importé']:'imported',['partiel']:'partial',['échec']:'failed'})[s]:({['importé']:'importiert',['partiel']:'teilweise',['échec']:'fehlgeschlagen'})[s];return l==='en'?`${n} — ${st} · ${a} adaptation(s), ${e} error(s)`:`${n} — ${st} · ${a} Anpassung(en), ${e} Fehler`;}],
    [/^Espace Anytwo : (.+) \((créé|existant)\)\.$/,(n,s,l)=>{const st=l==='en'?(s==='créé'?'created':'existing'):(s==='créé'?'erstellt':'vorhanden');return l==='en'?`Anytwo space: ${n} (${st}).`:`Anytwo-Bereich: ${n} (${st}).`;}],
    [/^Lecture de (\d+) objets source · (\d+) avertissement\(s\)\.$/,(a,b,l)=>l==='en'?`Reading ${a} source objects · ${b} warning(s).`:`${a} Quellobjekte werden gelesen · ${b} Warnung(en).`],
    [/^Créé : (.+)$/,(n,l)=>l==='en'?`Created: ${n}`:`Erstellt: ${n}`],
    [/^! Création impossible « (.+) » : ([\s\S]+)$/,(n,e,l)=>l==='en'?`! Could not create “${n}”: ${e}`:`! Erstellen von „${n}“ nicht möglich: ${e}`],
    [/^Collection « (.+) » → (.+)$/,(n,id,l)=>l==='en'?`Collection “${n}” → ${id}`:`Sammlung „${n}“ → ${id}`],
    [/^(\d+) chat\(s\) à importer en archives\.$/,(n,l)=>l==='en'?`${n} chat(s) to import as archives.`:`${n} Chat(s) als Archive zu importieren.`],
    [/^Overview Anytwo : (\d+) widget\(s\) ajouté\(s\), (\d+) déjà présent\(s\)\.$/,(a,b,l)=>l==='en'?`Anytwo Overview: ${a} widget(s) added, ${b} already present.`:`Anytwo-Overview: ${a} Widget(s) hinzugefügt, ${b} bereits vorhanden.`],
    [/^Propriétés techniques Anytype retirées : (.+)\.$/,(n,l)=>l==='en'?`Anytype bookkeeping properties removed: ${n}.`:`Anytype-Hilfseigenschaften entfernt: ${n}.`],
    [/^! ([\s\S]+)$/,(m,l)=>`! ${translate(m,l)}`],
    [/^Erreur générale : ([\s\S]+)$/,(m,l)=>l==='en'?`General error: ${m}`:`Allgemeiner Fehler: ${m}`],
    [/^Contenu non reproduit : ([\s\S]+)$/,(m,l)=>l==='en'?`Content not reproduced: ${m}`:`Inhalt nicht reproduziert: ${m}`],
    [/^Erreur : ([\s\S]+)$/,(m,l)=>l==='en'?`Error: ${m}`:`Fehler: ${m}`],
    [/^ID Anytype : (.+)$/,(m,l)=>l==='en'?`Anytype ID: ${m}`:`Anytype-ID: ${m}`],
    [/^Sélectionné via l’espace « (.+) »$/,(n,l)=>l==='en'?`Selected through the space “${n}”`:`Über den Bereich „${n}“ ausgewählt`],
    [/^Sélectionné via la collection « (.+) »$/,(n,l)=>l==='en'?`Selected through the collection “${n}”`:`Über die Sammlung „${n}“ ausgewählt`],
    [/^Sélectionné via le type « (.+) »$/,(n,l)=>l==='en'?`Selected through the type “${n}”`:`Über den Typ „${n}“ ausgewählt`],
    [/^Sélectionné individuellement$/,(l)=>l==='en'?'Selected individually':'Einzeln ausgewählt'],
    [/^Lié à « (.+) »$/,(n,l)=>l==='en'?`Linked to “${n}”`:`Verknüpft mit „${n}“`],
    [/^Document de la vue intégrée de « (.+) »$/,(n,l)=>l==='en'?`Document of the inline view of “${n}”`:`Dokument der Inline-Ansicht von „${n}“`],
    [/^Lié indirectement à la sélection$/,(l)=>l==='en'?'Indirectly linked to the selection':'Indirekt mit der Auswahl verknüpft'],
    [/^Option archive des chats de l’espace source$/,(l)=>l==='en'?'Source space chat archive option':'Archivoption für Chats des Quellbereichs'],
    [/^Propriété « (.+) » conservée en texte \(format non transposable\)$/,(n,l)=>l==='en'?`Property “${n}” kept as text (format cannot be mapped)`:`Eigenschaft „${n}“ als Text beibehalten (Format nicht übertragbar)`],
    [/^Référence externe dans la propriété « (.+) » conservée en texte$/,(n,l)=>l==='en'?`External reference in property “${n}” kept as text`:`Externe Referenz in Eigenschaft „${n}“ als Text beibehalten`],
    [/^Restriction de types de « (.+) » archivée : certains types cibles ne sont pas importés$/,(n,l)=>l==='en'?`Type restriction of “${n}” archived: some target types are not imported`:`Typeinschränkung von „${n}“ archiviert: Einige Zieltypen werden nicht importiert`],
    [/^Propriété « (.+) » : même nom mais format différent dans la collection cible$/,(n,l)=>l==='en'?`Property “${n}”: same name but a different format in the target collection`:`Eigenschaft „${n}“: gleicher Name, aber anderes Format in der Zielsammlung`],
    [/^Couleur des cellules du tableau non reproduite$/,(l)=>l==='en'?'Table cell color not reproduced':'Zellfarbe der Tabelle nicht reproduziert'],
    [/^Couleur d’arrière-plan de bloc$/,(l)=>l==='en'?'Block background color':'Hintergrundfarbe des Blocks'],
    [/^Couverture ajoutée dans la page \(présentation d’origine non reproduite\)$/,(l)=>l==='en'?'Cover added inside the page (original presentation not reproduced)':'Titelbild in die Seite eingefügt (ursprüngliche Darstellung nicht reproduziert)'],
    [/^Propriété intégrée à la page non reproduite$/,(l)=>l==='en'?'Property embedded in the page not reproduced':'In die Seite eingebettete Eigenschaft nicht reproduziert'],
    [/^Collection \/ vue intégrée non reproduite$/,(l)=>l==='en'?'Embedded collection / view not reproduced':'Eingebettete Sammlung / Ansicht nicht reproduziert'],
    [/^Disposition en colonnes simplifiée$/,(l)=>l==='en'?'Column layout simplified':'Spaltenlayout vereinfacht'],
    [/^Disposition en colonnes non reconstruite : contenu conservé en séquence$/,(l)=>l==='en'?'Column layout not rebuilt: content kept in sequence':'Spaltenlayout nicht rekonstruiert: Inhalt in Reihenfolge beibehalten'],
    [/^Colonnes préservées en HTML \(rendu à vérifier dans Anytwo\)$/,(l)=>l==='en'?'Columns preserved as HTML (rendering to check in Anytwo)':'Spalten als HTML beibehalten (Darstellung in Anytwo prüfen)'],
    [/^Vue limitée au périmètre importé : (\d+) membre\(s\) source non importé\(s\)$/,(n,l)=>l==='en'?`View limited to the imported scope: ${n} source member(s) not imported`:`Ansicht auf den importierten Umfang begrenzt: ${n} Quellmitglied(er) nicht importiert`],
    [/^Vue non convertie : ([\s\S]+)$/,(m,l)=>l==='en'?`View not converted: ${m}`:`Ansicht nicht konvertiert: ${m}`],
    [/^Largeur relative d’image approximée sur une largeur de bloc de référence de (\d+) px$/,(n,l)=>l==='en'?`Relative image width approximated on a ${n} px reference block`:`Relative Bildbreite auf einen Referenzblock von ${n} px angenähert`],
    [/^Soulignement\/exposant\/indice non pris en charge par l’import Markdown Anytwo : texte conservé sans balises$/,(l)=>l==='en'?'Underline/superscript/subscript not supported by the Anytwo Markdown import: text kept without tags':'Unterstreichung/Hoch-/Tiefstellung vom Anytwo-Markdown-Import nicht unterstützt: Text ohne Tags beibehalten'],
    [/^Fichiers non importés \(option désactivée\)$/,(l)=>l==='en'?'Files not imported (option disabled)':'Dateien nicht importiert (Option deaktiviert)'],
    [/^Valeur vide ignorée pour la propriété « (.+) »$/,(n,l)=>l==='en'?`Empty value ignored for property “${n}”`:`Leerer Wert für Eigenschaft „${n}“ ignoriert`],
    [/^Valeur non absolue pour « (.+) » conservée en texte$/,(n,l)=>l==='en'?`Non-absolute value for “${n}” kept as text`:`Nicht absoluter Wert für „${n}“ als Text beibehalten`],
    [/^Mention vers un objet non importé$/,(l)=>l==='en'?'Mention of an object that was not imported':'Erwähnung eines nicht importierten Objekts'],
    [/^Lien vers un objet non importé$/,(l)=>l==='en'?'Link to an object that was not imported':'Link zu einem nicht importierten Objekt'],
    [/^API connectée, accès autorisé\.$/,(l)=>l==='en'?'API connected, access authorized.':'API verbunden, Zugriff autorisiert.'],
    [/^API connectée sur le port (\d+) · (\d+) espace\(s\) visible\(s\)\.$/,(port,n,l)=>l==='en'?`API connected on port ${port} · ${n} visible space(s).`:`API verbunden auf Port ${port} · ${n} sichtbare(r) Bereich(e).`],
    // Prefixes are separate nodes; the renderer trims their trailing space.
    [/^Erreur :$/, (l)=>l==='en'?'Error: ':'Fehler: '],
    [/^Erreur générale :$/, (l)=>l==='en'?'General error: ':'Allgemeiner Fehler: '],
    [/^Contenu non reproduit :$/, (l)=>l==='en'?'Content not reproduced: ':'Inhalt nicht reproduziert: '],
    [/^ID Anytwo :$/, (l)=>l==='en'?'Anytwo ID: ':'Anytwo-ID: '],
    [/^ID Anytype :$/, (l)=>l==='en'?'Anytype ID: ':'Anytype-ID: '],
    [/^Propriété « (.+) » : ([\s\S]+)$/,(n,m,l)=>l==='en'?`Property “${n}”: ${m}`:`Eigenschaft „${n}“: ${m}`],
    [/^Fichier de propriété « (.+) » : ([\s\S]+)$/,(n,m,l)=>l==='en'?`Property file “${n}”: ${m}`:`Eigenschaftsdatei „${n}“: ${m}`],
    [/^(\d+) branches sélectionnées$/,(n,l)=>l==='en'?`${n} branches selected`:`${n} Zweige ausgewählt`],
    [/^(\d+) branche\(s\) sélectionnée\(s\), (\d+) exclusion\(s\)\. Les pages seront comptées lors de l’analyse\.$/,(a,b,l)=>l==='en'?`${a} branch(es) selected, ${b} exclusion(s). Pages are counted during analysis.`:`${a} Zweig(e) ausgewählt, ${b} Ausnahme(n). Seiten werden bei der Analyse gezählt.`],
    [/^(\d+) page\(s\) dans la sélection analysée\.$/,(n,l)=>l==='en'?`${n} page(s) in the analyzed selection.`:`${n} Seite(n) in der analysierten Auswahl.`],
    [/^Espace à créer : (.+)$/,(n,l)=>l==='en'?`Space to create: ${n}`:`Zu erstellender Bereich: ${n}`],
    [/^Espace existant : (.+)$/,(n,l)=>l==='en'?`Existing space: ${n}`:`Vorhandener Bereich: ${n}`],
    [/^· (\d+) occurrence\(s\)$/,(n,l)=>l==='en'?` · ${n} occurrence(s)`:` · ${n} Vorkommen`],
    [/^OPTIONS : fichiers (inclus|ignorés), liens (suivis|non suivis)\.$/,(f,li,l)=>l==='en'?`Options: files ${f==='inclus'?'included':'ignored'}, links ${li==='suivis'?'followed':'not followed'}.`:`Optionen: Dateien ${f==='inclus'?'eingeschlossen':'ignoriert'}, Links ${li==='suivis'?'verfolgt':'nicht verfolgt'}.`],
    [/^Bilan de vérification$/,(l)=>l==='en'?'Check report':'Prüfbericht'],
    [/^(.*) · (\d+) occurrence\(s\)$/,(a,b,l)=>l==='en'?`${a} · ${b} occurrence(s)`:`${a} · ${b} Vorkommen`],
  ];
  function detect(){let explicit='';try{explicit=localStorage.getItem(STORAGE_KEY)||'';}catch(e){}
    if(!explicit){try{explicit=localStorage.getItem(LEGACY_STORAGE_KEY)||'';}catch(e){}}
    if(['fr','en','de'].includes(explicit))return explicit;
    const raw=(navigator.language||'fr').slice(0,2).toLowerCase();return ['fr','en','de'].includes(raw)?raw:'fr';
  }
  let lang=detect();const originals=new WeakMap();const attrs=new WeakMap();
  // Messages produced by the migration engine. '{}' marks a runtime value so
  // object names and identifiers are reinserted verbatim.
  const templates={"Lecture Anytype : {} objet(s), {} en attente…": ["Reading Anytype: {} object(s), {} queued…", "Anytype wird gelesen: {} Objekt(e), {} ausstehend…"], "Réutilisé : {}": ["Reused: {}", "Wiederverwendet: {}"], "Résultat de création incertain ({} / {}) : aucune nouvelle copie créée. Vérifiez la destination avant de reprendre.": ["Uncertain creation result ({} / {}): no new copy created. Check the destination before resuming.", "Unklares Erstellungsergebnis ({} / {}): keine neue Kopie erstellt. Ziel vor dem Fortsetzen prüfen."],"Pause demandée par Notion : {} seconde(s)…":["Notion asked to pause: {} second(s)…", "Notion bittet um Pause: {} Sekunde(n)…"],"Sélection : {} page(s) repérée(s)…":["Selection: {} page(s) found…", "Auswahl: {} Seite(n) gefunden…"],"Analyse des pages : {} / {}…":["Analysing pages: {} / {}…", "Seitenanalyse: {} / {}…"],"Bloc inconnu « {} »":["Unknown block “{}”", "Unbekannter Block „{}“"],"Bloc non reproduit : {}":["Block not reproduced: {}", "Block nicht übernommen: {}"],"Colonne de vue en ligne non disponible : {}":["Inline view column unavailable: {}", "Spalte der Inline-Ansicht nicht verfügbar: {}"],"Contenu et propriétés : {}":["Content and properties: {}", "Inhalt und Eigenschaften: {}"],"Contrôle de filtre vide sans propriété compatible : {}":["Empty filter control without a compatible property: {}", "Leeres Filtersteuerelement ohne passende Eigenschaft: {}"],"Couverture image non importée : {}":["Cover image not imported: {}", "Titelbild nicht importiert: {}"],"Création de la collection : {}":["Collection creation: {}", "Sammlungserstellung: {}"],"Création de la page : {}":["Page creation: {}", "Seitenerstellung: {}"],"Disposition de vue en ligne adaptée en liste : {}":["Inline view layout converted to a list: {}", "Layout der Inline-Ansicht in eine Liste umgewandelt: {}"],"Fichier imbriqué non importé : {}":["Nested file not imported: {}", "Eingebettete Datei nicht importiert: {}"],"Fichier indisponible : {} ({})":["File unavailable: {} ({})", "Datei nicht verfügbar: {} ({})"],"Fichier source non importé : {}":["Source file not imported: {}", "Quelldatei nicht importiert: {}"],"Icône de collection non appliquée : {}":["Collection icon not applied: {}", "Sammlungssymbol nicht angewendet: {}"],"Image de collection non récupérée : {}":["Collection image not fetched: {}", "Sammlungsbild nicht abgerufen: {}"],"Image de l’espace non reprise : {}":["Workspace image not reused: {}", "Bereichsbild nicht übernommen: {}"],"Lecture Anytype : {}":["Anytype read: {}", "Anytype-Lesevorgang: {}"],"Lecture complète : {}":["Full read: {}", "Vollständiges Lesen: {}"],"Pièce jointe de chat indisponible : {}":["Chat attachment unavailable: {}", "Chat-Anhang nicht verfügbar: {}"],"Propriété système intégrée « {} » : valeur calculée par Anytwo sur la page importée":["Inline system property “{}”: value computed by Anytwo on the imported page", "Eingebettete Systemeigenschaft „{}“: Wert von Anytwo auf der importierten Seite berechnet"],"Propriétés de collection non reproduites : {}":["Collection properties not reproduced: {}", "Sammlungseigenschaften nicht übernommen: {}"],"Relation bidirectionnelle non appariée : {}":["Two-way relation not paired: {}", "Bidirektionale Relation nicht gepaart: {}"],"Relation inverse incohérente ; appariement non appliqué : {}":["Inconsistent inverse relation; pairing not applied: {}", "Inkonsistente Gegenrelation; Paarung nicht angewendet: {}"],"Restriction de types de « {} » archivée : certains types cibles ne sont pas importés":["Type restriction of “{}” archived: some target types are not imported", "Typeinschränkung von „{}“ archiviert: einige Zieltypen werden nicht importiert"],"Schéma cible de relation importé sans élargir la sélection de pages : {}":["Target relation schema imported without widening the page selection: {}", "Ziel-Relationsschema importiert, ohne die Seitenauswahl zu erweitern: {}"],"Sommaire non finalisé : {}":["Table of contents not finalized: {}", "Inhaltsverzeichnis nicht abgeschlossen: {}"],"Vue inline non convertie : {}":["Inline view not converted: {}", "Inline-Ansicht nicht konvertiert: {}"],"Vue non convertie : {}":["View not converted: {}", "Ansicht nicht konvertiert: {}"],"Vues de la base non lisibles : {}":["Database views unreadable: {}", "Datenbankansichten nicht lesbar: {}"],"Élément lié inaccessible : {}":["Linked item unreachable: {}", "Verknüpftes Element nicht erreichbar: {}"],"Aperçu web externe conservé comme lien": ["External web preview kept as a link", "Externe Webvorschau als Link beibehalten"], "Bloc système ou widget non reproduit": ["System block or widget not reproduced", "Systemblock oder Widget nicht reproduziert"], "Bookmark converti en lien titré": ["Bookmark converted to a titled link", "Lesezeichen in einen betitelten Link umgewandelt"], "Chat / discussion ignoré (non importable)": ["Chat / discussion skipped (not importable)", "Chat / Diskussion ignoriert (nicht importierbar)"], "Cible de relation inaccessible ou ambiguë : références conservées en texte, sans relation non restreinte": ["Relation target inaccessible or ambiguous: references kept as text, without an unrestricted relation", "Relationsziel nicht erreichbar oder mehrdeutig: Referenzen als Text beibehalten, ohne uneingeschränkte Relation"], "Collection / vue intégrée non reproduite": ["Embedded collection / view not reproduced", "Eingebettete Sammlung / Ansicht nicht reproduziert"], "Collection intégrée adaptée en vue en ligne : {}": ["Embedded collection adapted to an inline view: {}", "Eingebettete Sammlung als Inline-Ansicht angepasst: {}"], "Colonne affichée non transposable : {}": ["Displayed column cannot be mapped: {}", "Angezeigte Spalte nicht übertragbar: {}"], "Colonne de vue supprimée ou inaccessible ignorée : {}": ["Removed or inaccessible view column ignored: {}", "Entfernte oder nicht erreichbare Ansichtsspalte ignoriert: {}"], "Colonnes préservées en HTML (rendu à vérifier dans Anytwo)": ["Columns preserved as HTML (rendering to check in Anytwo)", "Spalten als HTML beibehalten (Darstellung in Anytwo prüfen)"], "Configuration avancée de la collection source non vérifiable": ["Advanced source collection configuration cannot be verified", "Erweiterte Konfiguration der Quellsammlung nicht prüfbar"], "Contrôle de filtre vide sans propriété compatible : {}": ["Empty filter control without a compatible property: {}", "Leeres Filtersteuerelement ohne passende Eigenschaft: {}"], "Couleur différente pour « {} » dans la propriété existante « {} » : conservée": ["Different color for “{}” in the existing property “{}”: kept", "Abweichende Farbe für „{}“ in der vorhandenen Eigenschaft „{}“: beibehalten"], "Couleur d’arrière-plan de bloc": ["Block background color", "Hintergrundfarbe des Blocks"], "Couverture ajoutée dans la page (présentation d’origine non reproduite)": ["Cover added inside the page (original presentation not reproduced)", "Titelbild in die Seite eingefügt (ursprüngliche Darstellung nicht reproduziert)"], "Couverture conservée comme image en tête de page": ["Cover kept as an image at the top of the page", "Titelbild als Bild am Seitenanfang beibehalten"], "Couverture image non importée (option fichiers désactivée)": ["Cover image not imported (files option disabled)", "Titelbild nicht importiert (Dateioption deaktiviert)"], "Couverture image non importée : {}": ["Cover image not imported: {}", "Titelbild nicht importiert: {}"], "Date de plage non reconnue : valeur conservée dans le rapport": ["Unrecognized range date: value kept in the report", "Zeitraumdatum nicht erkannt: Wert im Bericht beibehalten"], "Disposition de vue en ligne adaptée en liste : {}": ["Inline view layout adapted to a list: {}", "Inline-Ansichtslayout als Liste angepasst: {}"], "Disposition en colonnes non reconstructible : contenu conservé en séquence": ["Column layout not rebuilt: content kept in sequence", "Spaltenlayout nicht rekonstruiert: Inhalt in Reihenfolge beibehalten"], "Disposition en colonnes simplifiée": ["Column layout simplified", "Spaltenlayout vereinfacht"], "Documents de vue intégrée non résolus : {}": ["Inline view documents not resolved: {}", "Inline-Ansichtsdokumente nicht aufgelöst: {}"], "Embed fournisseur non pris en charge : conservé comme lien": ["Unsupported provider embed: kept as a link", "Nicht unterstützte Anbieter-Einbettung: als Link beibehalten"], "Fichier imbriqué non importé (indisponible ou option désactivée)": ["Nested file not imported (unavailable or option disabled)", "Verschachtelte Datei nicht importiert (nicht verfügbar oder Option deaktiviert)"], "Fichier imbriqué non importé : {}": ["Nested file not imported: {}", "Verschachtelte Datei nicht importiert: {}"], "Fichier source non importé (option désactivée)": ["Source file not imported (option disabled)", "Quelldatei nicht importiert (Option deaktiviert)"], "Fichier source non importé : {}": ["Source file not imported: {}", "Quelldatei nicht importiert: {}"], "Fichiers non importés": ["Files not imported", "Dateien nicht importiert"], "Fichiers non importés (option désactivée)": ["Files not imported (option disabled)", "Dateien nicht importiert (Option deaktiviert)"], "Filtre sur formule conservé sur les résultats figés importés": ["Formula filter kept on the imported frozen results", "Formelfilter auf den importierten eingefrorenen Ergebnissen beibehalten"], "Filtres / tris hors définition de vue conservés dans le rapport": ["Filters / sorts outside the view definition kept in the report", "Filter / Sortierungen außerhalb der Ansichtsdefinition im Bericht beibehalten"], "Format numérique source inconnu archivé ; valeur conservée sans format d’affichage": ["Unknown source number format archived; value kept without display format", "Unbekanntes Quellzahlenformat archiviert; Wert ohne Anzeigeformat beibehalten"], "Formule : résultat figé ; expression archivée dans le descripteur": ["Formula: frozen result; expression archived in the descriptor", "Formel: eingefrorenes Ergebnis; Ausdruck im Deskriptor archiviert"], "Fuseau de plage indisponible : valeur conservée dans le rapport": ["Range time zone unavailable: value kept in the report", "Zeitzone des Zeitraums nicht verfügbar: Wert im Bericht beibehalten"], "Groupes du workflow Notion archivés ; choix simple importé": ["Notion workflow groups archived; simple choice imported", "Notion-Workflow-Gruppen archiviert; einfache Auswahl importiert"], "Icône image non appliquée": ["Image icon not applied", "Bildsymbol nicht angewendet"], "Intervalle/fuseau de date archivé dans le rapport ; seule la date de début est native": ["Date range/time zone archived in the report; only the start date is native", "Datumsbereich/Zeitzone im Bericht archiviert; nur das Startdatum ist nativ"], "Intégration externe « {} » remplacée par un lien": ["External “{}” embed replaced by a link", "Externe „{}“-Einbettung durch einen Link ersetzt"], "Intégration non reconnue : lien externe de remplacement": ["Unrecognized embed: external replacement link", "Einbettung nicht erkannt: externer Ersatzlink"], "Intégration « {} » non reproduite": ["“{}” embed not reproduced", "„{}“-Einbettung nicht reproduziert"], "Largeurs de colonnes archivées : réglage local du client Anytwo": ["Column widths archived: local setting of the Anytwo client", "Spaltenbreiten archiviert: lokale Einstellung des Anytwo-Clients"], "Lien Notion hors périmètre conservé comme lien vers la source": ["Out-of-scope Notion link kept as a link to the source", "Notion-Link außerhalb des Umfangs als Link zur Quelle beibehalten"], "Lien vers un chat / une discussion non importé": ["Link to a chat / discussion not imported", "Link zu einem Chat / einer Diskussion nicht importiert"], "Lien vers un objet non importé": ["Link to an object that was not imported", "Link zu einem nicht importierten Objekt"], "Mention vers un objet non importé": ["Mention of an object that was not imported", "Erwähnung eines nicht importierten Objekts"], "Mise en forme de chat non prise en charge : texte conservé sans balises": ["Chat formatting not supported: text kept without tags", "Chat-Formatierung nicht unterstützt: Text ohne Tags beibehalten"], "Mise en forme de propriété texte adaptée en texte brut": ["Rich property text adapted to plain text", "Formatierter Eigenschaftstext als Klartext angepasst"], "Objet lié à un chat non importé": ["Object linked to a chat not imported", "Mit einem Chat verknüpftes Objekt nicht importiert"], "Page enfant non importée": ["Child page not imported", "Unterseite nicht importiert"], "Paramètre {} de « {} » conservé en métadonnées, non appliqué": ["Setting {} of “{}” kept in metadata, not applied", "Einstellung {} von „{}“ in Metadaten beibehalten, nicht angewendet"], "Paramètres de la propriété existante « {} » différents : conservés sans modification": ["Settings of the existing property “{}” differ: kept unchanged", "Einstellungen der vorhandenen Eigenschaft „{}“ weichen ab: unverändert beibehalten"], "Personnes/auteurs conservés comme texte, sans comptes ni droits": ["People/authors kept as text, without accounts or permissions", "Personen/Autoren als Text beibehalten, ohne Konten oder Rechte"], "Pièce jointe de chat indisponible : {}": ["Chat attachment unavailable: {}", "Chat-Anhang nicht verfügbar: {}"], "Pièce jointe indisponible : {}": ["Attachment unavailable: {}", "Anhang nicht verfügbar: {}"], "Portée des propriétés Anytype non reproduite (valeurs reprises en colonnes)": ["Anytype property scope not reproduced (values moved to columns)", "Anytype-Eigenschaftsbereich nicht reproduziert (Werte in Spalten übernommen)"], "Propriété adaptée en texte : {}": ["Property adapted to text: {}", "Eigenschaft als Text angepasst: {}"], "Propriété fichiers adaptée en liens vers les pièces jointes importées": ["File property adapted to links to the imported attachments", "Dateieigenschaft als Links zu den importierten Anhängen angepasst"], "Propriété intégrée à la page non reproduite": ["Property embedded in the page not reproduced", "In die Seite eingebettete Eigenschaft nicht reproduziert"], "Propriété sans schéma de collection : {}": ["Property without a collection schema: {}", "Eigenschaft ohne Sammlungsschema: {}"], "Propriété système intégrée « {} » : valeur calculée par Anytwo sur la page importée": ["Embedded system property “{}”: value computed by Anytwo on the imported page", "Eingebettete Systemeigenschaft „{}“: Wert von Anytwo auf der importierten Seite berechnet"], "Propriété « {} » conservée en texte (format non transposable)": ["Property “{}” kept as text (format cannot be mapped)", "Eigenschaft „{}“ als Text beibehalten (Format nicht übertragbar)"], "Propriété « {} » : même nom mais format différent dans la collection cible": ["Property “{}”: same name but a different format in the target collection", "Eigenschaft „{}“: gleicher Name, aber anderes Format in der Zielsammlung"], "Propriété « {} » sans collection de destination": ["Property “{}” without a destination collection", "Eigenschaft „{}“ ohne Zielsammlung"], "Propriétés de collection non reproduites : {}": ["Collection properties not reproduced: {}", "Sammlungseigenschaften nicht reproduziert: {}"], "Relation : {} cible(s) hors périmètre non importée(s)": ["Relation: {} out-of-scope target(s) not imported", "Relation: {} Ziel(e) außerhalb des Umfangs nicht importiert"], "Rendu intégré « {} » remplacé par son code source": ["Embedded “{}” rendering replaced by its source code", "Eingebettete „{}“-Darstellung durch ihren Quellcode ersetzt"], "Rollup natif configuré ; définition et résultat source conservés dans le bilan": ["Native rollup configured; source definition and result kept in the report", "Nativer Rollup konfiguriert; Quelldefinition und -ergebnis im Bericht beibehalten"], "Rollup non transposable : résultat figé ; définition archivée": ["Rollup cannot be mapped: frozen result; definition archived", "Rollup nicht übertragbar: eingefrorenes Ergebnis; Definition archiviert"], "Référence externe dans la propriété « {} » conservée en texte": ["External reference in property “{}” kept as text", "Externe Referenz in Eigenschaft „{}“ als Text beibehalten"], "Référence de filtre non importée : {}": ["Filter reference not imported: {}", "Filterreferenz nicht importiert: {}"], "Référence vers une collection / un objet non migrable : {}": ["Reference to a collection / non-migratable object: {}", "Referenz auf eine Sammlung / ein nicht migrierbares Objekt: {}"], "Réglages de vues indisponibles : vue de collection sans filtre source": ["View settings unavailable: collection view without a source filter", "Ansichtseinstellungen nicht verfügbar: Sammlungsansicht ohne Quellfilter"], "Réglages visuels et ordre manuel des vues archivés, non appliqués au client Anytwo": ["Visual settings and manual view order archived, not applied to the Anytwo client", "Visuelle Einstellungen und manuelle Ansichtsreihenfolge archiviert, nicht auf den Anytwo-Client angewendet"], "Sommaire non finalisé : {}": ["Table of contents not finalized: {}", "Inhaltsverzeichnis nicht abgeschlossen: {}"], "Sommaire importé en liens de blocs ; mise à jour automatique non conservée": ["Table of contents imported as block links; automatic update not kept", "Inhaltsverzeichnis als Blocklinks importiert; automatische Aktualisierung nicht beibehalten"], "Soulignement non pris en charge par le pont Markdown Anytwo ; texte conservé sans balises": ["Underline not supported by the Anytwo Markdown bridge; text kept without tags", "Unterstreichung vom Anytwo-Markdown-Bridge nicht unterstützt; Text ohne Tags beibehalten"], "Soulignement/exposant/indice non pris en charge par l’import Markdown Anytwo : texte conservé sans balises": ["Underline/superscript/subscript not supported by the Anytwo Markdown import: text kept without tags", "Unterstreichung/Hoch-/Tiefstellung vom Anytwo-Markdown-Import nicht unterstützt: Text ohne Tags beibehalten"], "Table des matières non reproduite": ["Table of contents not reproduced", "Inhaltsverzeichnis nicht reproduziert"], "Template importé comme une page ordinaire": ["Template imported as an ordinary page", "Vorlage als normale Seite importiert"], "Vue en ligne : première vue affichée ; autres vues conservées comme vues enregistrées": ["Inline view: first view displayed; other views kept as saved views", "Inline-Ansicht: erste Ansicht angezeigt; weitere als gespeicherte Ansichten beibehalten"], "Vue groupée adaptée en liste sans regroupement ; filtres et tris conservés": ["Grouped view adapted to a list without grouping; filters and sorts kept", "Gruppierte Ansicht als Liste ohne Gruppierung angepasst; Filter und Sortierungen beibehalten"], "Vue limitée au périmètre importé : {} membre(s) source non importé(s)": ["View limited to the imported scope: {} source member(s) not imported", "Ansicht auf den importierten Umfang begrenzt: {} Quellmitglied(er) nicht importiert"], "Vues / requêtes dynamiques non reproduites": ["Dynamic views / queries not reproduced", "Dynamische Ansichten / Abfragen nicht reproduziert"], "Vues enregistrées rattachées à la page ; emplacement et rendu intégrés à vérifier dans Anytwo": ["Saved views attached to the page; embedded placement and rendering to check in Anytwo", "Gespeicherte Ansichten an die Seite angehängt; eingebettete Platzierung und Darstellung in Anytwo prüfen"], "Widgets Overview non confirmés : {}": ["Overview widgets not confirmed: {}", "Overview-Widgets nicht bestätigt: {}"], "Format d’icône source non transposable automatiquement": ["Source icon format cannot be mapped automatically", "Quellsymbolformat nicht automatisch übertragbar"], "Filtre dynamique dépendant du contexte Anytype": ["Dynamic filter depending on the Anytype context", "Dynamischer Filter abhängig vom Anytype-Kontext"], "Fichier de propriété « {} » : {}": ["Property file “{}”: {}", "Eigenschaftsdatei „{}“: {}"], "! Métadonnées des propriétés indisponibles : {} (conversion prudente)": ["! Property metadata unavailable: {} (cautious conversion)", "! Eigenschaftsmetadaten nicht verfügbar: {} (vorsichtige Konvertierung)"], "! Schéma du type « {} » incomplet : les colonnes sans valeur peuvent manquer.": ["! Incomplete schema for type “{}”: columns without a value may be missing.", "! Unvollständiges Schema für Typ „{}“: Spalten ohne Wert können fehlen."], "! Schéma du type « {} » inaccessible : {}": ["! Schema of type “{}” inaccessible: {}", "! Schema des Typs „{}“ nicht erreichbar: {}"], "! Widgets Anytype non lus : {}": ["! Anytype widgets not read: {}", "! Anytype-Widgets nicht gelesen: {}"], "! Certains contenus de l’espace source n’ont pas pu être lus.": ["! Some source space content could not be read.", "! Einige Inhalte des Quellbereichs konnten nicht gelesen werden."], "Lecture des objets, des types et des collections de cet espace…": ["Reading objects, types and collections in this space…", "Objekte, Typen und Sammlungen dieses Bereichs werden gelesen …"], "Collection « {} » :": ["Collection “{}”:", "Collection „{}“:"], "COLLECTION : {} — {} éléments.": ["Collection: {} — {} item(s).", "Sammlung: {} — {} Element(e)."], "SÉLECTION : {} objets distincts (déduplication entre types).": ["Selection: {} distinct objects (deduplicated across types).", "Auswahl: {} eindeutige Objekte (über Typen dedupliziert)."], "OBJETS : {} élément(s) sélectionné(s) individuellement.": ["Objects: {} item(s) selected individually.", "Objekte: {} Element(e) einzeln ausgewählt."], "→ Création simulée de la collection « {} » pour le type « {} ».": ["→ Simulated creation of collection “{}” for type “{}”.", "→ Simulierte Erstellung der Sammlung „{}“ für Typ „{}“."], "→ Utilisation de la collection « {} » pour le type « {} ».": ["→ Using collection “{}” for type “{}”.", "→ Verwendung der Sammlung „{}“ für Typ „{}“."], "→ Utilisation de l’espace Anytwo « {} ».": ["→ Using Anytwo space “{}”.", "→ Verwendung des Anytwo-Bereichs „{}“."], "→ Création simulée de l’espace Anytwo « {} ».": ["→ Simulated creation of Anytwo space “{}”.", "→ Simulierte Erstellung des Anytwo-Bereichs „{}“."], "→ Création simulée de la collection « {} » (collection ou type structuré).": ["→ Simulated creation of collection “{}” (collection or structured type).", "→ Simulierte Erstellung der Sammlung „{}“ (Sammlung oder strukturierter Typ)."], "→ Création simulée de la collection « {} ».": ["→ Simulated creation of collection “{}”.", "→ Simulierte Erstellung der Sammlung „{}“."], "→ Utilisation de la collection « {} ».": ["→ Using collection “{}”.", "→ Verwendung der Sammlung „{}“."], "→ Les types sans propriétés confirmées peuvent rester hors collection ; en cas de doute, une collection est prévue pour préserver les propriétés.": ["→ Types without confirmed properties may stay outside collections; when in doubt, a collection is planned to preserve properties.", "→ Typen ohne bestätigte Eigenschaften können außerhalb von Sammlungen bleiben; im Zweifel ist eine Sammlung zum Erhalt der Eigenschaften vorgesehen."], "FICHIERS : transfert prévu, pièces jointes non inspectées dans ce prototype.": ["FILES: transfer planned, attachments not inspected in this prototype.", "DATEIEN: Übertragung geplant, Anhänge in diesem Prototyp nicht geprüft."], "OBJET : {} — serait importé.": ["OBJECT: {} — would be imported.", "OBJEKT: {} — würde importiert."], "! Documents de vue intégrée non résolus : {}": ["! Inline view documents not resolved: {}", "! Inline-Ansichtsdokumente nicht aufgelöst: {}"], "↳ Document de vue intégrée « {} » : objet ajouté au périmètre.": ["↳ Inline view document “{}”: object added to the scope.", "↳ Inline-Ansichtsdokument „{}“: Objekt zum Umfang hinzugefügt."], "↳ Lien vers « {} » : objet ajouté au périmètre.": ["↳ Link to “{}”: object added to the scope.", "↳ Link zu „{}“: Objekt zum Umfang hinzugefügt."], "↳ Lien vers « {} » : non suivi (option désactivée).": ["↳ Link to “{}”: not followed (option disabled).", "↳ Link zu „{}“: nicht verfolgt (Option deaktiviert)."], "! Impossible d’inspecter les liens : {}": ["! Cannot inspect links: {}", "! Links können nicht geprüft werden: {}"], "! Limite de sécurité de 5 000 objets atteinte : analyse arrêtée.": ["! Safety limit of 5,000 objects reached: analysis stopped.", "! Sicherheitsgrenze von 5.000 Objekten erreicht: Analyse gestoppt."], "BILAN : {} objet(s) prévu(s), {} ajouté(s) par les liens, {} erreur(s) de lecture.": ["REPORT: {} object(s) planned, {} added through links, {} read error(s).", "BERICHT: {} Objekt(e) geplant, {} über Links hinzugefügt, {} Lesefehler."], "ARCHIVE CHAT : {} — {} message(s), une page prévue.": ["CHAT ARCHIVE: {} — {} message(s), one page planned.", "CHAT-ARCHIV: {} — {} Nachricht(en), eine Seite geplant."], "CHATS : {} archive(s) supplémentaire(s), tous les chats de l’espace source.": ["CHATS: {} additional archive(s), every chat in the source space.", "CHATS: {} zusätzliche(s) Archiv(e), alle Chats des Quellbereichs."], "CHATS : exclus (option archives désactivée).": ["CHATS: excluded (archives option disabled).", "CHATS: ausgeschlossen (Archivoption deaktiviert)."], "TERMINÉ : simulation uniquement. Aucun objet n’a été créé, modifié ou téléchargé.": ["DONE: simulation only. No object was created, modified or downloaded.", "FERTIG: nur Simulation. Kein Objekt wurde erstellt, geändert oder heruntergeladen."], "ESPACE : {} — {} objets, {} collections et {} types.": ["SPACE: {} — {} objects, {} collections and {} types.", "BEREICH: {} — {} Objekte, {} Sammlungen und {} Typen."], "TYPE : {} — {} objets ; destination : sans collection.": ["TYPE: {} — {} objects; destination: no collection.", "TYP: {} — {} Objekte; Ziel: ohne Sammlung."], "TYPE : {} — {} objets ; destination : collection existante « {} ».": ["TYPE: {} — {} objects; destination: existing collection “{}”.", "TYP: {} — {} Objekte; Ziel: vorhandene Sammlung „{}“."], "TYPE : {} — {} objets ; destination : nouvelle collection « {} ».": ["TYPE: {} — {} objects; destination: new collection “{}”.", "TYP: {} — {} Objekte; Ziel: neue Sammlung „{}“."], "Sélectionnez un espace, une collection, un ou plusieurs types ou objets.": ["Select a space, a collection, one or more types or objects.", "Wählen Sie einen Bereich, eine Sammlung, einen oder mehrere Typen oder Objekte."], "Définissez un espace de destination.": ["Define a destination space.", "Legen Sie einen Zielbereich fest."], "Types sélectionnés introuvables : rechargez l’espace.": ["Selected types not found: reload the space.", "Ausgewählte Typen nicht gefunden: Bereich neu laden."], "Correspondance manquante pour le type « {} ».": ["Missing mapping for type “{}”.", "Fehlende Zuordnung für Typ „{}“."], "Destination incorrecte pour le type « {} ».": ["Incorrect destination for type “{}”.", "Ungültiges Ziel für Typ „{}“."], "Le type « {} » doit être importé dans une collection pour conserver ses propriétés.": ["Type “{}” must be imported into a collection to keep its properties.", "Typ „{}“ muss zum Erhalt seiner Eigenschaften in eine Sammlung importiert werden."], "Donnez un nom à la collection du type « {} ».": ["Name the collection for type “{}”.", "Benennen Sie die Sammlung für Typ „{}“."], "Nom de collection manquant pour le type « {} ».": ["Missing collection name for type “{}”.", "Fehlender Sammlungsname für Typ „{}“."], "Collection de destination obligatoire pour le type « {} » (propriétés à préserver).": ["A destination collection is required for type “{}” (properties to preserve).", "Für Typ „{}“ ist eine Zielsammlung erforderlich (beizubehaltende Eigenschaften)."], "La sélection a changé : rechargez la liste des objets.": ["The selection changed: reload the object list.", "Die Auswahl hat sich geändert: Objektliste neu laden."], "Collection source inconnue (rechargez l’espace).": ["Unknown source collection (reload the space).", "Unbekannte Quellsammlung (Bereich neu laden)."], "Sélection source manquante.": ["Missing source selection.", "Fehlende Quellauswahl."], "ID de l’espace cible manquant.": ["Missing target space ID.", "Fehlende Zielbereichs-ID."], "Limite de sécurité : plus de {} objets dans le périmètre. Aucune écriture effectuée.": ["Safety limit: more than {} objects in scope. No write performed.", "Sicherheitsgrenze: mehr als {} Objekte im Umfang. Keine Schreibvorgänge."], "Réponse objet non JSON.": ["Object response is not JSON.", "Objektantwort ist kein JSON."], "Objet de vues créé sans identifiant": ["View object created without an identifier", "Ansichtsobjekt ohne Kennung erstellt"], "Aucun document source lisible. Aucune écriture effectuée.": ["No readable source document. No write performed.", "Kein lesbares Quelldokument. Keine Schreibvorgänge."], "Un autre import est déjà en cours.": ["Another import is already running.", "Ein weiterer Import läuft bereits."], "Recharger l’inventaire Anytype avant l’import.": ["Reload the Anytype inventory before importing.", "Laden Sie das Anytype-Inventar vor dem Import neu."], "Import Notion non encore activé ; utilisez son analyse sans écriture.": ["Notion import is not enabled yet; use its read-only analysis.", "Notion-Import noch nicht aktiviert; nutzen Sie die Analyse ohne Schreiben."]};
  // Connection, analysis and resume messages shared by both source adapters.
  Object.assign(messages, {
  "Création du template : identifiant cible absent.": [
    "Template creation: destination identifier missing.",
    "Template-Erstellung: Zielkennung fehlt."
  ],
  "La collection cible conserve son template par défaut existant.": [
    "The destination collection keeps its existing default template.",
    "Die Zielsammlung behält ihre vorhandene Standardvorlage."
  ],
  "Le template par défaut n’a pas pu être confirmé.": [
    "The default template could not be confirmed.",
    "Die Standardvorlage konnte nicht bestätigt werden."
  ],
  "Objet index de l’espace indisponible pour son icône.": [
    "The space index object is unavailable for its icon.",
    "Das Indexobjekt des Bereichs ist für sein Symbol nicht verfügbar."
  ],
  "Overview indisponible : jeu de données des widgets introuvable": [
    "Overview unavailable: widget dataset not found",
    "Overview nicht verfügbar: Widget-Datensatz nicht gefunden"
  ],
  "Anytwo a refusé un ou plusieurs widgets Overview": [
    "Anytwo rejected one or more Overview widgets",
    "Anytwo hat mindestens ein Overview-Widget abgelehnt"
  ],
  "Un widget ajouté à Overview n’a pas pu être confirmé": [
    "A widget added to Overview could not be confirmed",
    "Ein zu Overview hinzugefügtes Widget konnte nicht bestätigt werden"
  ],
  "Pagination des widgets Overview incomplète": [
    "Overview widget pagination incomplete",
    "Seitennavigation der Overview-Widgets unvollständig"
  ],
  "Vues cibles trop nombreuses pour être vérifiées intégralement : reprise arrêtée.": [
    "Too many destination views to verify fully: resume stopped.",
    "Zu viele Zielansichten für eine vollständige Prüfung: Fortsetzung gestoppt."
  ],
  "Templates par défaut concurrents dans une collection cible : aucun défaut arbitraire appliqué": [
    "Conflicting default templates in a destination collection: no arbitrary default applied",
    "Widersprüchliche Standardvorlagen in einer Zielsammlung: keine willkürliche Auswahl angewendet"
  ],
  "Template par défaut non appliqué : template non importé complètement": [
    "Default template not applied: template not fully imported",
    "Standardvorlage nicht angewendet: Vorlage nicht vollständig importiert"
  ],
  "Templates différents selon les vues : seul le défaut de la vue active est appliqué à la collection Anytwo": [
    "Templates differ between views: only the active view's default is applied to the Anytwo collection",
    "Vorlagen unterscheiden sich je Ansicht: nur die Standardvorlage der aktiven Ansicht wird auf die Anytwo-Sammlung angewendet"
  ],
  "Structure de liste inattendue dans la réponse de l’API.": [
    "Unexpected list structure in the API response.",
    "Unerwartete Listenstruktur in der API-Antwort."
  ],
  "Trop de pages : chargement incomplet, opération interrompue.": [
    "Too many pages: incomplete loading, operation stopped.",
    "Zu viele Seiten: Laden unvollständig, Vorgang gestoppt."
  ],
  "Création de l’espace : ID absent de la réponse.": [
    "Space creation: ID missing from the response.",
    "Bereichserstellung: ID fehlt in der Antwort."
  ],
  "Création de l’objet : ID absent de la réponse.": [
    "Object creation: ID missing from the response.",
    "Objekterstellung: ID fehlt in der Antwort."
  ],
  "Création de la propriété : ID absent de la réponse.": [
    "Property creation: ID missing from the response.",
    "Eigenschaftserstellung: ID fehlt in der Antwort."
  ],
  "Fichier transféré mais identifiant Anytwo absent.": [
    "File uploaded but Anytwo identifier missing.",
    "Datei hochgeladen, aber Anytwo-Kennung fehlt."
  ],
  "Création du bloc : aucun identifiant retourné.": [
    "Block creation: no identifier returned.",
    "Blockerstellung: keine Kennung zurückgegeben."
  ],
  "Réponse non JSON : adresse ou port incorrect.": [
    "Non-JSON response: incorrect address or port.",
    "Antwort ist kein JSON: falsche Adresse oder falscher Port."
  ],
  "Pagination bloquée : page répétée par l’API.": [
    "Pagination stalled: API returned the same page again.",
    "Seitennavigation blockiert: API hat dieselbe Seite erneut geliefert."
  ],
  "Associez d’abord Anytype pour obtenir une clé API.": [
    "Pair Anytype first to obtain an API key.",
    "Zuerst Anytype koppeln, um einen API-Schlüssel zu erhalten."
  ],
  "Réponse /v1/health inattendue (ce port ne semble pas être Anytwo).": [
    "Unexpected /v1/health response (this port does not appear to be Anytwo).",
    "Unerwartete Antwort von /v1/health (dieser Port scheint nicht zu Anytwo zu gehören)."
  ],
  "Réponse d’attachement de fichier non JSON.": [
    "File attachment response is not JSON.",
    "Dateianhang-Antwort ist kein JSON."
  ],
  "Clé API requise.": [
    "API key required.",
    "API-Schlüssel erforderlich."
  ],
  "Accès refusé : vérifiez les autorisations Anytype.": [
    "Access denied: check Anytype permissions.",
    "Zugriff verweigert: Anytype-Berechtigungen prüfen."
  ],
  "Icône emoji non reconnue par l’API Anytwo ; non ajoutée au contenu": [
    "Emoji icon not recognized by the Anytwo API; not added to the content",
    "Emoji-Symbol von der Anytwo-API nicht erkannt; nicht zum Inhalt hinzugefügt"
  ],
  "Identité source ou compte Anytwo absent : reprise non sûre.": [
    "Source identity or Anytwo account missing: cannot resume safely.",
    "Quellkennung oder Anytwo-Konto fehlt: sichere Fortsetzung nicht möglich."
  ],
  "Groupe vide non représentable par le client Inline view": [
    "Empty group cannot be represented by the Inline view client",
    "Leere Gruppe kann vom Inline-Ansicht-Client nicht dargestellt werden"
  ],
  "Filtre texte vide ignoré par le client Inline view": [
    "Empty text filter ignored by the Inline view client",
    "Leerer Textfilter vom Inline-Ansicht-Client ignoriert"
  ],
  "Condition numérique non transposable dans une vue en ligne": [
    "Numeric condition cannot be mapped to an inline view",
    "Numerische Bedingung kann nicht in eine Inline-Ansicht übertragen werden"
  ],
  "Valeur numérique de filtre invalide": [
    "Invalid numeric filter value",
    "Ungültiger numerischer Filterwert"
  ],
  "Filtre booléen non transposable": [
    "Boolean filter cannot be mapped",
    "Boolescher Filter kann nicht übertragen werden"
  ],
  "Vue Anytype": [
    "Anytype view",
    "Anytype-Ansicht"
  ],
  "Filtre de liste vide ignoré par le client Inline view": [
    "Empty list filter ignored by the Inline view client",
    "Leerer Listenfilter vom Inline-Ansicht-Client ignoriert"
  ],
  "Lecture des objets et des types de l’espace…": [
    "Reading space objects and types…",
    "Objekte und Typen des Bereichs werden gelesen…"
  ],
  "Création simulée": [
    "Simulated creation",
    "Simulierte Erstellung"
  ],
  "Collection / vue intégrée": [
    "Embedded collection / view",
    "Eingebettete Sammlung / Ansicht"
  ],
  "Propriété intégrée à la page": [
    "Inline page property",
    "Eingebettete Seiteneigenschaft"
  ],
  "Le mode synchronisation nécessite une gestion des mises à jour : il n’est pas activé dans cette version. Choisissez « Import simple ».": [
    "Synchronization mode requires update management and is not enabled in this version. Choose “Simple import”.",
    "Der Synchronisierungsmodus erfordert eine Aktualisierungsverwaltung und ist in dieser Version nicht aktiviert. „Einfacher Import“ wählen."
  ],
  "Correspondance de collection différente de la reprise enregistrée : choisissez la destination précédente ou un autre espace.": [
    "Collection mapping differs from the saved resume state: choose the previous destination or another space.",
    "Sammlungszuordnung weicht vom gespeicherten Stand ab: vorheriges Ziel oder anderen Bereich wählen."
  ],
  "Source composée de vue en ligne non représentable sans collection artificielle": [
    "Composite inline view source cannot be represented without an artificial collection",
    "Zusammengesetzte Quelle einer Inline-Ansicht kann ohne künstliche Sammlung nicht dargestellt werden"
  ],
  "Collection cible existante contenant des documents hors périmètre source : vue non élargie": [
    "Existing destination collection contains documents outside the source scope: view not broadened",
    "Vorhandene Zielsammlung enthält Dokumente außerhalb des Quellumfangs: Ansicht nicht erweitert"
  ],
  "Définition sans bloc de vue exploitable": [
    "Definition has no usable view block",
    "Definition enthält keinen verwendbaren Ansichtsblock"
  ],
  "Filtres hors vue structurée": [
    "Filters outside a structured view",
    "Filter außerhalb einer strukturierten Ansicht"
  ],
  "Icône image sans identifiant de fichier": [
    "Image icon has no file identifier",
    "Bildsymbol ohne Dateikennung"
  ],
  "créé": [
    "created",
    "erstellt"
  ],
  "Créé :": [
    "Created:",
    "Erstellt:"
  ],
  "Fichiers de propriété non repris (option désactivée)": [
    "Property files not included (option disabled)",
    "Eigenschaftsdateien nicht übernommen (Option deaktiviert)"
  ],
  "Rendu riche rejeté par Anytwo : version simplifiée importée": [
    "Rich rendering rejected by Anytwo: simplified version imported",
    "Erweiterte Darstellung von Anytwo abgelehnt: vereinfachte Version importiert"
  ],
  "Impossible d’insérer le message de remplacement dans la page.": [
    "Cannot insert the replacement message into the page.",
    "Ersatzmeldung kann nicht in die Seite eingefügt werden."
  ],
  "(option désactivée)": [
    "(option disabled)",
    "(Option deaktiviert)"
  ],
  "Colonnes natives ; convertir la hiérarchie et les proportions exposées.": [
    "Native columns; convert the exposed hierarchy and proportions.",
    "Native Spalten; bereitgestellte Hierarchie und Proportionen konvertieren."
  ],
  "Cellules en texte enrichi à convertir dans leur tableau.": [
    "Rich-text cells to convert within their table.",
    "Textzellen mit Formatierung innerhalb ihrer Tabelle konvertieren."
  ],
  "Callout natif avec cadre, icône et enfants ; couleurs de texte/fond non reproduites.": [
    "Native callout with border, icon and children; text/background colors not reproduced.",
    "Nativer Callout mit Rahmen, Symbol und Unterblöcken; Text- und Hintergrundfarben nicht übernommen."
  ],
  "Conserver le lien ; aperçu enrichi à vérifier.": [
    "Keep the link; check the rich preview.",
    "Link beibehalten; erweiterte Vorschau prüfen."
  ],
  "Conserver le lien ; aperçu externe non garanti.": [
    "Keep the link; external preview not guaranteed.",
    "Link beibehalten; externe Vorschau nicht garantiert."
  ],
  "Lien vers la page enfant importée ; préserver la navigation.": [
    "Link to the imported child page; preserve navigation.",
    "Link zur importierten Unterseite; Navigation erhalten."
  ],
  "Créer la collection, son supertag et ses propriétés, puis insérer une vue inline à cet emplacement de la page ; plusieurs sources distinctes donnent plusieurs collections.": [
    "Create the collection, its supertag and properties, then insert an inline view at this position in the page; distinct sources produce separate collections.",
    "Sammlung mit Supertag und Eigenschaften erstellen, dann hier eine Inline-Ansicht einfügen; unterschiedliche Quellen ergeben separate Sammlungen."
  ],
  "Lien remappé si la cible est importée, sinon référence explicitement signalée.": [
    "Remap the link if its target is imported; otherwise explicitly report the reference.",
    "Link bei importiertem Ziel neu zuordnen; andernfalls die Referenz ausdrücklich melden."
  ],
  "Originaux et références deviennent des blocs synchronisés Anytwo. La synchronisation est interne à Anytwo, sans lien vivant avec Notion ; original hors sélection matérialisé dans la première occurrence importée.": [
    "Originals and references become Anytwo synced blocks. Synchronization stays within Anytwo, with no live Notion link; an original outside the selection is materialized at its first imported occurrence.",
    "Originale und Referenzen werden zu synchronisierten Anytwo-Blöcken. Synchronisierung bleibt innerhalb von Anytwo, ohne Live-Verbindung zu Notion; ein Original außerhalb der Auswahl wird beim ersten importierten Vorkommen erstellt."
  ],
  "Expression mathématique conservée ; rendu cible à vérifier.": [
    "Math expression preserved; check destination rendering.",
    "Mathematischen Ausdruck erhalten; Zieldarstellung prüfen."
  ],
  "Sommaire statique avec liens vers les identifiants réels des blocs de titre ; pas de mise à jour automatique.": [
    "Static table of contents with links to real heading block IDs; no automatic updates.",
    "Statisches Inhaltsverzeichnis mit Links zu den tatsächlichen Überschriftenblöcken; keine automatische Aktualisierung."
  ],
  "L’API ne fournit pas le contenu de ce bloc : perte à signaler, pas à inventer.": [
    "The API does not provide this block's content: report the loss without inventing content.",
    "Die API liefert den Inhalt dieses Blocks nicht: Verlust melden, keinen Inhalt erfinden."
  ],
  "Texte/Markdown ; annotations compatibles et liens à convertir.": [
    "Text/Markdown; convert compatible annotations and links.",
    "Text/Markdown; kompatible Formatierungen und Links konvertieren."
  ],
  "Valeur numérique conservée ; format monétaire, devise, pourcentage et séparateurs repris.": [
    "Numeric value preserved; currency, percentage and separator formats carried over.",
    "Zahlenwert erhalten; Währungs-, Prozent- und Trennzeichenformate übernehmen."
  ],
  "Case à cocher, état préservé.": [
    "Checkbox with its state preserved.",
    "Kontrollkästchen mit erhaltenem Zustand."
  ],
  "Date ou date/heure ; intervalle, fuseau et rappels à examiner séparément.": [
    "Date or date/time; examine ranges, time zones and reminders separately.",
    "Datum oder Datum/Uhrzeit; Zeiträume, Zeitzonen und Erinnerungen separat prüfen."
  ],
  "Choix simple ; groupes du workflow Notion conservés dans les métadonnées.": [
    "Single choice; Notion workflow groups kept in metadata.",
    "Einzelauswahl; Notion-Workflow-Gruppen in Metadaten erhalten."
  ],
  "Relation native Anytwo (liens any://), limitée au handle du supertag cible. Schéma cible lu sans importer ses pages si elles sont hors sélection ; cible inaccessible/ambiguë conservée en texte avec avertissement.": [
    "Native Anytwo relation (any:// links), restricted to the destination supertag handle. Read the destination schema without importing out-of-scope pages; keep inaccessible or ambiguous targets as text with a warning.",
    "Native Anytwo-Relation (any://-Links), auf den Ziel-Supertag beschränkt. Zielschema lesen, ohne Seiten außerhalb der Auswahl zu importieren; unerreichbare oder mehrdeutige Ziele als Text mit Warnung erhalten."
  ],
  "Fichiers locaux cibles ; téléchargement sans transmettre le jeton Notion à leur hébergeur.": [
    "Destination files; download without sending the Notion token to their host.",
    "Zieldateien; herunterladen, ohne den Notion-Token an den Dateihoster zu senden."
  ],
  "Résultat figé et expression archivée ; formule non recréée comme calcul actif.": [
    "Snapshot of the result and archived expression; formula not recreated as a live calculation.",
    "Ergebnis als Momentaufnahme und Ausdruck archiviert; Formel nicht als aktive Berechnung erstellt."
  ],
  "Rollup natif configurable via xFormat.anyui.rollup : remapper la relation et la propriété cible, puis vérifier l’agrégation. Somme et valeurs originales observées dans le client ; autres calculs à vérifier, avec archivage du résultat si incompatibles.": [
    "Native rollup configurable through xFormat.anyui.rollup: remap the relation and target property, then verify aggregation. Sum and original values observed in the client; check other calculations and archive the result if incompatible.",
    "Nativer Rollup über xFormat.anyui.rollup konfigurierbar: Relation und Zieleigenschaft zuordnen, dann Aggregation prüfen. Summe und Originalwerte im Client beobachtet; andere Berechnungen prüfen und bei Inkompatibilität das Ergebnis archivieren."
  ],
  "Noms/identifiants lisibles ; ne pas recréer de comptes ou droits Anytwo.": [
    "Readable names/identifiers; do not recreate Anytwo accounts or permissions.",
    "Lesbare Namen/Kennungen; keine Anytwo-Konten oder Berechtigungen nachbilden."
  ],
  "Auteur source décrit dans une propriété ; auteur natif cible distinct.": [
    "Source author described in a property; destination native author remains separate.",
    "Quellautor in einer Eigenschaft beschrieben; nativer Zielautor bleibt separat."
  ],
  "Dernier éditeur source conservé sans usurper son identité.": [
    "Preserve the source's last editor without impersonating them.",
    "Letzten Bearbeiter der Quelle erhalten, ohne dessen Identität zu übernehmen."
  ],
  "Date source dans une propriété distincte de la date d’import.": [
    "Source date in a property separate from the import date.",
    "Quelldatum in einer vom Importdatum getrennten Eigenschaft."
  ],
  "Date de modification source conservée séparément.": [
    "Source modification date kept separately.",
    "Änderungsdatum der Quelle separat erhalten."
  ],
  "Identifiant préfixé conservé ; pas de séquence automatique supposée.": [
    "Preserve the prefixed identifier; do not assume an automatic sequence.",
    "Kennung mit Präfix erhalten; keine automatische Nummerierung annehmen."
  ],
  "Action Notion non rejouée dans Anytwo.": [
    "Notion action not replayed in Anytwo.",
    "Notion-Aktion wird in Anytwo nicht ausgeführt."
  ],
  "Rendu calendrier à vérifier dans Anytwo ; conserver les dates et les paramètres source.": [
    "Check calendar rendering in Anytwo; keep source dates and settings.",
    "Kalenderdarstellung in Anytwo prüfen; Quelldaten und Einstellungen erhalten."
  ],
  "Télécharger le fichier et le joindre dans Anytwo ; ne pas conserver une URL temporaire comme pièce jointe définitive.": [
    "Download and attach the file in Anytwo; do not keep a temporary URL as a permanent attachment.",
    "Datei herunterladen und in Anytwo anhängen; temporäre URL nicht als dauerhaften Anhang verwenden."
  ],
  "Texte typé correspondant.": [
    "Corresponding typed text.",
    "Entsprechender typisierter Text."
  ],
  "Vue inline de la collection ; remapper filtres, tris, ordre et visibilité des propriétés. Toute condition non traduisible doit être signalée sans élargir silencieusement les résultats.": [
    "Inline collection view; remap filters, sorts, property order and visibility. Report every untranslatable condition without silently broadening results.",
    "Inline-Sammlungsansicht; Filter, Sortierung, Reihenfolge und Sichtbarkeit der Eigenschaften zuordnen. Jede nicht übertragbare Bedingung melden, ohne Ergebnisse stillschweigend zu erweitern."
  ],
  "Rendu de vue non reproduit ; conserver les données dans la collection et archiver les réglages source.": [
    "View layout not reproduced; keep data in the collection and archive source settings.",
    "Ansichtslayout nicht übernommen; Daten in der Sammlung erhalten und Quelleinstellungen archivieren."
  ],
  "propriété": [
    "property",
    "Eigenschaft"
  ],
  "Cette classification décrit la conversion prévue, pas un import déjà validé.": [
    "This classification describes the planned conversion, not an already validated import.",
    "Diese Einstufung beschreibt die geplante Konvertierung, keinen bereits bestätigten Import."
  ],
  "Les vues compatibles seront remappées avec filtres/tris/visibilité ; une condition non traduisible fera refuser la vue entière.": [
    "Compatible views will be remapped with filters/sorts/visibility; an untranslatable condition will reject the entire view.",
    "Kompatible Ansichten werden mit Filtern, Sortierung und Sichtbarkeit zugeordnet; eine nicht übertragbare Bedingung führt zur Ablehnung der gesamten Ansicht."
  ],
  "Permissions, commentaires, historique, modèles actifs et automatisations ne sont pas recréés.": [
    "Permissions, comments, history, active templates and automations are not recreated.",
    "Berechtigungen, Kommentare, Verlauf, aktive Vorlagen und Automatisierungen werden nicht nachgebildet."
  ],
  "Disposition inconnue : conserver sa définition pour examen.": [
    "Unknown layout: keep its definition for review.",
    "Unbekanntes Layout: Definition zur Prüfung erhalten."
  ],
  "Type inconnu : conserver sa définition et vérifier avant conversion.": [
    "Unknown type: keep its definition and verify before conversion.",
    "Unbekannter Typ: Definition erhalten und vor der Konvertierung prüfen."
  ],
  "Page liée": [
    "Linked page",
    "Verknüpfte Seite"
  ],
  "fichier": [
    "file",
    "Datei"
  ],
  "Pièce jointe : URL HTTPS publique requise.": [
    "Attachment: a public HTTPS URL is required.",
    "Anhang: öffentliche HTTPS-URL erforderlich."
  ],
  "Pièce jointe : adresse réseau locale ou privée refusée.": [
    "Attachment: local or private network address refused.",
    "Anhang: lokale oder private Netzwerkadresse abgelehnt."
  ],
  "Hôte de pièce jointe indisponible.": [
    "Attachment host unavailable.",
    "Dateihoster nicht verfügbar."
  ],
  "Téléchargement de pièce jointe impossible ; URL expirée ou hébergeur indisponible.": [
    "Attachment download failed; URL expired or host unavailable.",
    "Anhang konnte nicht heruntergeladen werden; URL abgelaufen oder Hoster nicht verfügbar."
  ],
  "Pièce jointe supérieure à 100 Mo.": [
    "Attachment exceeds 100 MB.",
    "Anhang überschreitet 100 MB."
  ],
  "Lecture de la sélection avant import…": [
    "Reading the selection before import…",
    "Auswahl wird vor dem Import gelesen…"
  ],
  "Sélection invalide.": [
    "Invalid selection.",
    "Ungültige Auswahl."
  ],
  "Sélectionnez un élément à importer.": [
    "Select an item to import.",
    "Ein Element zum Importieren auswählen."
  ],
  "Une opération Notion est déjà en cours.": [
    "A Notion operation is already running.",
    "Ein Notion-Vorgang läuft bereits."
  ],
  "Un import est déjà en cours.": [
    "An import is already running.",
    "Ein Import läuft bereits."
  ],
  "Sélection inconnue : actualisez les données.": [
    "Unknown selection: refresh the data.",
    "Unbekannte Auswahl: Daten aktualisieren."
  ],
  "Import arrêté. Les éléments déjà créés sont conservés ; consultez le bilan avant de relancer.": [
    "Import stopped. Items already created are kept; review the report before running again.",
    "Import gestoppt. Bereits erstellte Elemente bleiben erhalten; vor erneutem Start den Bericht prüfen."
  ],
  "Import interrompu par une erreur inattendue. Consultez le bilan des éléments déjà créés.": [
    "Import interrupted by an unexpected error. Review the report of items already created.",
    "Import durch unerwarteten Fehler unterbrochen. Bericht der bereits erstellten Elemente prüfen."
  ],
  "Délai de lecture Notion atteint.": [
    "Notion read time limit reached.",
    "Zeitlimit für das Lesen von Notion erreicht."
  ],
  "L’écriture dans Anytwo a commencé : consultez le bilan et la destination avant de relancer.": [
    "Writing to Anytwo has started: check the report and destination before running again.",
    "Schreiben in Anytwo hat begonnen: vor erneutem Start Bericht und Ziel prüfen."
  ],
  "Aucun élément n’a été créé dans Anytwo. Relancez la même sélection dans les 30 minutes, sans fermer l’application, pour réutiliser les lectures terminées.": [
    "No items were created in Anytwo. Run the same selection within 30 minutes without closing the app to reuse completed reads.",
    "In Anytwo wurden keine Elemente erstellt. Dieselbe Auswahl innerhalb von 30 Minuten erneut starten, ohne die Anwendung zu schließen, um abgeschlossene Lesevorgänge wiederzuverwenden."
  ],
  "Parcours des branches sélectionnées…": [
    "Traversing selected branches…",
    "Ausgewählte Zweige werden durchlaufen…"
  ],
  "Import terminé. Consultez les adaptations dans le bilan.": [
    "Import complete. Review adaptations in the report.",
    "Import abgeschlossen. Anpassungen im Bericht prüfen."
  ],
  "Préparation de la sélection…": [
    "Preparing the selection…",
    "Auswahl wird vorbereitet…"
  ],
  "Analyse introuvable ou connexion changée. Relancez l’analyse.": [
    "Analysis not found or connection changed. Run the analysis again.",
    "Analyse nicht gefunden oder Verbindung geändert. Analyse erneut starten."
  ],
  "Annulation demandée ; fin de la requête en cours…": [
    "Cancellation requested; finishing the current request…",
    "Abbruch angefordert; aktuelle Anfrage wird abgeschlossen…"
  ],
  "Une analyse est déjà en cours.": [
    "An analysis is already running.",
    "Eine Analyse läuft bereits."
  ],
  "Opération d’analyse inconnue.": [
    "Unknown analysis operation.",
    "Unbekannter Analysevorgang."
  ],
  "Analyse annulée.": [
    "Analysis cancelled.",
    "Analyse abgebrochen."
  ],
  "Analyse trop longue. Relancez la même sélection dans les cinq minutes pour reprendre les lectures terminées, ou utilisez Mettre à jour pour repartir de zéro.": [
    "Analysis took too long. Run the same selection within five minutes to reuse completed reads, or use Refresh to start over.",
    "Analyse dauerte zu lange. Dieselbe Auswahl innerhalb von fünf Minuten erneut starten, um abgeschlossene Lesevorgänge zu nutzen, oder mit Aktualisieren neu beginnen."
  ],
  "L’analyse a échoué pendant la lecture des données Notion. Réessayez avec une branche plus petite.": [
    "Analysis failed while reading Notion data. Try a smaller branch.",
    "Analyse beim Lesen von Notion-Daten fehlgeschlagen. Kleineren Zweig versuchen."
  ],
  "Option fichiers désactivée : les pièces jointes ne seront pas récupérées.": [
    "Files option disabled: attachments will not be downloaded.",
    "Dateioption deaktiviert: Anhänge werden nicht heruntergeladen."
  ],
  "Analyse reprise avec les lectures récentes conservées en mémoire. Utilisez Mettre à jour pour repartir de données entièrement relues.": [
    "Analysis resumed using recent reads kept in memory. Use Refresh to reread all data.",
    "Analyse mit kürzlich gelesenen Daten im Speicher fortgesetzt. Mit Aktualisieren alle Daten neu lesen."
  ],
  "Choisissez un espace Anytwo.": [
    "Choose an Anytwo space.",
    "Einen Anytwo-Bereich auswählen."
  ],
  "Nom du nouvel espace invalide.": [
    "Invalid new space name.",
    "Ungültiger Name für den neuen Bereich."
  ],
  "Fichier non récupéré : option désactivée": [
    "File not downloaded: option disabled",
    "Datei nicht heruntergeladen: Option deaktiviert"
  ],
  "URL de fichier indisponible": [
    "File URL unavailable",
    "Datei-URL nicht verfügbar"
  ],
  "La sélection ne contient plus toutes les pages de cet import.": [
    "The selection no longer contains all pages of this import.",
    "Die Auswahl enthält nicht mehr alle Seiten dieses Imports."
  ],
  "Aucune vue de cette source convertible": [
    "No convertible view for this source",
    "Keine konvertierbare Ansicht für diese Quelle"
  ],
  "Données importées": [
    "Imported data",
    "Importierte Daten"
  ],
  "L’icône de l’espace n’est pas une image.": [
    "The space icon is not an image.",
    "Das Bereichssymbol ist kein Bild."
  ],
  "L’espace de reprise est supprimé ou inaccessible.": [
    "The resume space is deleted or inaccessible.",
    "Der Bereich für die Fortsetzung wurde gelöscht oder ist nicht zugänglich."
  ],
  "Import supérieur à la limite de blocs ; réduisez la sélection.": [
    "Import exceeds the block limit; reduce the selection.",
    "Import überschreitet die Blockgrenze; Auswahl verkleinern."
  ],
  "Espace Anytwo supprimé ou inaccessible ; actualisez la destination.": [
    "Anytwo space deleted or inaccessible; refresh the destination.",
    "Anytwo-Bereich gelöscht oder nicht zugänglich; Ziel aktualisieren."
  ],
  "Trop de pages liées ; réduisez le périmètre.": [
    "Too many linked pages; reduce the scope.",
    "Zu viele verknüpfte Seiten; Umfang verkleinern."
  ],
  "Trop de schémas de relation ; réduisez le périmètre.": [
    "Too many relation schemas; reduce the scope.",
    "Zu viele Relationsschemata; Umfang verkleinern."
  ],
  "Propriété": [
    "Property",
    "Eigenschaft"
  ],
  "Original du bloc synchronisé hors sélection : original Anytwo créé dans sa première occurrence importée": [
    "Synced-block original outside selection: Anytwo original created at its first imported occurrence",
    "Original des synchronisierten Blocks außerhalb der Auswahl: Anytwo-Original beim ersten importierten Vorkommen erstellt"
  ],
  "Lecture des blocs cible incomplète ; liens natifs non finalisés.": [
    "Destination block read incomplete; native links not finalized.",
    "Lesen der Zielblöcke unvollständig; native Links nicht fertiggestellt."
  ],
  "Lecture des blocs cible incomplète": [
    "Destination block read incomplete",
    "Lesen der Zielblöcke unvollständig"
  ],
  "Identifiant du bloc synchronisé original non résolu": [
    "Original synced-block identifier not resolved",
    "Kennung des synchronisierten Originalblocks nicht aufgelöst"
  ],
  "Emplacement du sommaire non résolu": [
    "Table of contents position not resolved",
    "Position des Inhaltsverzeichnisses nicht aufgelöst"
  ],
  "Occurrence de bloc synchronisé non résolue": [
    "Synced-block occurrence not resolved",
    "Vorkommen des synchronisierten Blocks nicht aufgelöst"
  ],
  "Original synchronisé indisponible : copie autonome conservée": [
    "Synced original unavailable: standalone copy kept",
    "Synchronisiertes Original nicht verfügbar: unabhängige Kopie erhalten"
  ],
  "Une lecture Notion est déjà en cours. Réessayez dans quelques secondes.": [
    "A Notion read is already running. Try again in a few seconds.",
    "Ein Notion-Lesevorgang läuft bereits. In einigen Sekunden erneut versuchen."
  ],
  "Choix de mémorisation invalide.": [
    "Invalid remember setting.",
    "Ungültige Speichereinstellung."
  ],
  "Mémorisation sécurisée indisponible. Décochez la mémorisation pour utiliser la session seulement.": [
    "Secure storage unavailable. Disable remembering to use this session only.",
    "Sicheres Speichern nicht verfügbar. Speicherung deaktivieren, um nur diese Sitzung zu verwenden."
  ],
  "Connexion validée. Inventaire à charger ; vous pouvez aussi ajouter directement une page ou une base par son lien.": [
    "Connection validated. Load the inventory, or add a page or database directly by its link.",
    "Verbindung bestätigt. Inventar laden oder eine Seite oder Datenbank direkt über ihren Link hinzufügen."
  ],
  "Le mode démo ne crée aucune donnée. Connectez Notion pour importer.": [
    "Demo mode creates no data. Connect Notion to import.",
    "Demomodus erstellt keine Daten. Zum Importieren Notion verbinden."
  ],
  "Cet objet Notion n’est pas sélectionnable.": [
    "This Notion object cannot be selected.",
    "Dieses Notion-Objekt kann nicht ausgewählt werden."
  ],
  "Élément inconnu : rechargez l’arborescence.": [
    "Unknown item: reload the tree.",
    "Unbekanntes Element: Baum neu laden."
  ],
  "La sélection est limitée à la racine et deux niveaux. Les descendants seront inclus avec leur parent.": [
    "Selection is limited to the root and two levels. Deeper descendants are included with their parent.",
    "Auswahl ist auf die Wurzel und zwei Ebenen begrenzt. Tiefere Unterelemente werden mit ihrem übergeordneten Element übernommen."
  ],
  "Sélection expirée ou connexion changée : rechargez les éléments.": [
    "Selection expired or connection changed: reload items.",
    "Auswahl abgelaufen oder Verbindung geändert: Elemente neu laden."
  ],
  "Choisissez un élément de l’inventaire ou ajoutez-le par son lien.": [
    "Choose an inventory item or add it by its link.",
    "Ein Inventarelement wählen oder über seinen Link hinzufügen."
  ],
  "La recherche Notion peut avoir un délai d’indexation. Le périmètre est le contenu accessible à cette connexion, pas une garantie d’export complet de l’espace. Ajoutez une page ou base par son lien si nécessaire.": [
    "Notion search may have an indexing delay. The scope is content accessible to this connection, not a guarantee of a complete space export. Add a page or database by its link if needed.",
    "Die Notion-Suche kann verzögert indexieren. Der Umfang umfasst für diese Verbindung zugängliche Inhalte, garantiert aber keinen vollständigen Bereichsexport. Bei Bedarf eine Seite oder Datenbank über ihren Link hinzufügen."
  ],
  "Limite de pagination atteinte ; liste Notion incomplète refusée.": [
    "Pagination limit reached; incomplete Notion list rejected.",
    "Seitennavigationsgrenze erreicht; unvollständige Notion-Liste abgelehnt."
  ],
  "Résultat calculé complet indisponible.": [
    "Complete calculated result unavailable.",
    "Vollständiges berechnetes Ergebnis nicht verfügbar."
  ],
  "Page/base/source inaccessible. Vérifiez son partage avec la connexion.": [
    "Page/database/data source inaccessible. Check sharing with the connection.",
    "Seite/Datenbank/Datenquelle nicht zugänglich. Freigabe für die Verbindung prüfen."
  ],
  "Vérification terminée : choisissez la destination Anytwo puis lancez Importer. Les adaptations seront détaillées dans le bilan.": [
    "Verification complete: choose the Anytwo destination, then select Import. Adaptations will be detailed in the report.",
    "Prüfung abgeschlossen: Anytwo-Ziel wählen, dann Importieren auswählen. Anpassungen werden im Bericht aufgeführt."
  ],
  "Délai de lecture Notion dépassé. Réessayez ou choisissez un périmètre plus petit.": [
    "Notion read timed out. Try again or choose a smaller scope.",
    "Zeitüberschreitung beim Lesen von Notion. Erneut versuchen oder kleineren Umfang wählen."
  ],
  "Opération Notion interdite : ce connecteur est en lecture seule.": [
    "Notion operation forbidden: this connector is read-only.",
    "Notion-Vorgang nicht erlaubt: dieser Konnektor hat nur Lesezugriff."
  ],
  "Réponse Notion trop volumineuse ; réduisez la sélection.": [
    "Notion response too large; reduce the selection.",
    "Notion-Antwort zu groß; Auswahl verkleinern."
  ],
  "Identité Notion non reconnue.": [
    "Notion identity not recognized.",
    "Notion-Identität nicht erkannt."
  ],
  "Connexion Notion": [
    "Notion connection",
    "Notion-Verbindung"
  ],
  "Contenu Notion autorisé": [
    "Authorized Notion content",
    "Freigegebener Notion-Inhalt"
  ],
  "Propriété trop volumineuse ; lecture incomplète refusée.": [
    "Property too large; incomplete read rejected.",
    "Eigenschaft zu groß; unvollständiger Lesevorgang abgelehnt."
  ],
  "Sélection invalide : rechargez les éléments.": [
    "Invalid selection: reload items.",
    "Ungültige Auswahl: Elemente neu laden."
  ],
  "Réponse Notion non reconnue.": [
    "Notion response not recognized.",
    "Notion-Antwort nicht erkannt."
  ],
  "Notion indique une liste incomplète : réduisez le périmètre.": [
    "Notion reports an incomplete list: reduce the scope.",
    "Notion meldet eine unvollständige Liste: Umfang verkleinern."
  ],
  "Pagination Notion non vérifiable.": [
    "Cannot verify Notion pagination.",
    "Notion-Seitennavigation kann nicht geprüft werden."
  ],
  "Pagination Notion bloquée ; liste incomplète refusée.": [
    "Notion pagination stalled; incomplete list rejected.",
    "Notion-Seitennavigation blockiert; unvollständige Liste abgelehnt."
  ],
  "Pagination de propriété bloquée.": [
    "Property pagination stalled.",
    "Seitennavigation der Eigenschaft blockiert."
  ],
  "Les propriétés paginées et calculées devront être relues intégralement lors de l’import ; cette analyse ne valide pas leur exhaustivité.": [
    "Paginated and calculated properties must be read in full during import; this analysis does not verify their completeness.",
    "Paginierte und berechnete Eigenschaften müssen beim Import vollständig gelesen werden; diese Analyse bestätigt ihre Vollständigkeit nicht."
  ],
  "Jeton Notion invalide ou révoqué.": [
    "Notion token invalid or revoked.",
    "Notion-Token ungültig oder widerrufen."
  ],
  "Accès Notion refusé : vérifiez la lecture du contenu et les pages autorisées.": [
    "Notion access denied: check read access and authorized pages.",
    "Notion-Zugriff verweigert: Lesezugriff und freigegebene Seiten prüfen."
  ],
  "Objet Notion introuvable ou non partagé avec la connexion.": [
    "Notion object not found or not shared with the connection.",
    "Notion-Objekt nicht gefunden oder nicht für die Verbindung freigegeben."
  ],
  "Connexion à Notion interrompue. Les lectures terminées sont conservées ; vérifiez le réseau puis réessayez.": [
    "Notion connection interrupted. Completed reads are kept; check the network and try again.",
    "Notion-Verbindung unterbrochen. Abgeschlossene Lesevorgänge bleiben erhalten; Netzwerk prüfen und erneut versuchen."
  ],
  "Choisissez contenu accessible, base, source de données ou page.": [
    "Choose accessible content, a database, data source or page.",
    "Zugängliche Inhalte, Datenbank, Datenquelle oder Seite wählen."
  ],
  "Analyse trop volumineuse : réduisez la sélection.": [
    "Analysis too large: reduce the selection.",
    "Analyse zu umfangreich: Auswahl verkleinern."
  ],
  "Notion limite les requêtes. Réessayez après le délai indiqué par son service.": [
    "Notion is rate-limiting requests. Try again after the delay specified by the service.",
    "Notion begrenzt die Anfragerate. Nach der vom Dienst angegebenen Wartezeit erneut versuchen."
  ],
  "Notion ne répond pas dans le délai de la requête. Les lectures terminées sont conservées ; réessayez.": [
    "Notion did not respond within the request timeout. Completed reads are kept; try again.",
    "Notion antwortete nicht innerhalb des Anfragezeitlimits. Abgeschlossene Lesevorgänge bleiben erhalten; erneut versuchen."
  ],
  "Arborescence trop volumineuse ; choisissez un périmètre plus petit.": [
    "Tree too large; choose a smaller scope.",
    "Baum zu umfangreich; kleineren Umfang wählen."
  ],
  "Sélection arborescente invalide.": [
    "Invalid tree selection.",
    "Ungültige Baumauswahl."
  ],
  "Sélectionnez au moins une page ou une base.": [
    "Select at least one page or database.",
    "Mindestens eine Seite oder Datenbank auswählen."
  ],
  "Certains parents restent à vérifier : limite de reconstruction atteinte.": [
    "Some parents still need verification: reconstruction limit reached.",
    "Einige übergeordnete Elemente sind noch zu prüfen: Rekonstruktionsgrenze erreicht."
  ],
  "Élément de sélection inconnu ou répété. Rechargez l’arborescence.": [
    "Unknown or repeated selection item. Reload the tree.",
    "Unbekanntes oder wiederholtes Auswahlelement. Baum neu laden."
  ],
  "Sélection trop volumineuse : choisissez moins de branches.": [
    "Selection too large: choose fewer branches.",
    "Auswahl zu umfangreich: weniger Zweige wählen."
  ],
  "Page trop volumineuse : réduisez le périmètre.": [
    "Page too large: reduce the scope.",
    "Seite zu umfangreich: Umfang verkleinern."
  ],
  "Vue Notion": [
    "Notion view",
    "Notion-Ansicht"
  ],
  "Filtre système ou dynamique non pris en charge": [
    "System or dynamic filter not supported",
    "Systemfilter oder dynamischer Filter nicht unterstützt"
  ],
  "Type du résultat de formule différent du filtre source": [
    "Formula result type differs from the source filter",
    "Typ des Formelergebnisses weicht vom Quellfilter ab"
  ],
  "Filtre sur résultat de formule non transposable": [
    "Filter on formula result cannot be mapped",
    "Filter auf Formelergebnis kann nicht übertragen werden"
  ],
  "Filtre texte sur propriété non textuelle": [
    "Text filter on a non-text property",
    "Textfilter auf nicht-textueller Eigenschaft"
  ],
  "Vidéo YouTube": [
    "YouTube video",
    "YouTube-Video"
  ],
  "Aucun port web local disponible.": [
    "No local web port available.",
    "Kein lokaler Web-Port verfügbar."
  ],
  "Interface avec données fictives sans APIs": [
    "Interface with sample data, without APIs",
    "Oberfläche mit Beispieldaten, ohne APIs"
  ],
  "Profil de configuration (application commune ou développement isolé)": [
    "Settings profile (unified app or isolated development)",
    "Einstellungsprofil (gemeinsame Anwendung oder getrennte Entwicklung)"
  ],
  "Port web (par défaut : celui du profil)": [
    "Web port (default: profile port)",
    "Web-Port (Standard: Port des Profils)"
  ],
  "Mode démo : aucun import réel.": [
    "Demo mode: no real import.",
    "Demomodus: kein echter Import."
  ],
  "Import simple disponible : écriture dans Anytwo après confirmation.": [
    "Simple import available: writes to Anytwo after confirmation.",
    "Einfacher Import verfügbar: Schreiben in Anytwo nach Bestätigung."
  ],
  "Requête JSON attendue.": [
    "JSON request expected.",
    "JSON-Anfrage erwartet."
  ],
  "Requête trop volumineuse.": [
    "Request too large.",
    "Anfrage zu groß."
  ],
  "Origine refusée.": [
    "Origin refused.",
    "Ursprung abgelehnt."
  ],
  "Connexion impossible": [
    "Connection failed",
    "Verbindung fehlgeschlagen"
  ],
  "Import réel désactivé dans le mode démonstration.": [
    "Real import disabled in demo mode.",
    "Echter Import im Demomodus deaktiviert."
  ],
  "Le mode synchronisation ne permet pas encore l’import réel.": [
    "Synchronization mode does not support real import yet.",
    "Synchronisierungsmodus unterstützt noch keinen echten Import."
  ],
  "Inventaire manquant : rechargez l’espace.": [
    "Inventory missing: reload the space.",
    "Inventar fehlt: Bereich neu laden."
  ],
  "Anytype n’a pas renvoyé de clé API.": [
    "Anytype did not return an API key.",
    "Anytype hat keinen API-Schlüssel zurückgegeben."
  ],
  "Utilisez l’analyse Notion dédiée.": [
    "Use the dedicated Notion analysis.",
    "Die spezielle Notion-Analyse verwenden."
  ],
  "Mode démonstration": [
    "Demo mode",
    "Demomodus"
  ],
  "Traitement interrompu avant la fin de cet objet.": [
    "Processing interrupted before this object was completed.",
    "Verarbeitung vor Abschluss dieses Objekts unterbrochen."
  ],
  "Filtre source mal formé": [
    "Malformed source filter",
    "Fehlerhafter Quellfilter"
  ],
  "Filtre dynamique non évalué pour la découverte": [
    "Dynamic filter not evaluated during discovery",
    "Dynamischer Filter bei der Ermittlung nicht ausgewertet"
  ],
  "Définition de vue source invalide": [
    "Invalid source view definition",
    "Ungültige Definition der Quellansicht"
  ],
  "Source de vue non déterminée": [
    "View source not determined",
    "Ansichtsquelle nicht bestimmt"
  ],
  "Date relative, heure ou sous-propriété de filtre non transposable exactement": [
    "Relative date, time or filter sub-property cannot be mapped exactly",
    "Relatives Datum, Uhrzeit oder Filter-Untereigenschaft kann nicht exakt übertragen werden"
  ],
  "Source de requête historique non résolue": [
    "Legacy query source not resolved",
    "Historische Abfragequelle nicht aufgelöst"
  ],
  "Tri personnalisé ou placement des valeurs vides non transposable": [
    "Custom sorting or placement of empty values cannot be mapped",
    "Benutzerdefinierte Sortierung oder Platzierung leerer Werte kann nicht übertragen werden"
  ],
  "Tri sur une propriété répartie entre plusieurs collections": [
    "Sort on a property spread across several collections",
    "Sortierung nach einer über mehrere Sammlungen verteilten Eigenschaft"
  ],
  "Tri avec heure sans propriété datetime cible": [
    "Sort with time but no destination datetime property",
    "Sortierung mit Uhrzeit, aber ohne Datum/Uhrzeit-Eigenschaft im Ziel"
  ],
  "Égalité de listes Anytype non garantie": [
    "Anytype list equality not guaranteed",
    "Gleichheit von Anytype-Listen nicht garantiert"
  ],
  "Erreur HTTP": [
    "HTTP error",
    "HTTP-Fehler"
  ],
  "Impossible de charger les espaces. Vérifiez les connexions et les autorisations.": [
    "Cannot load spaces. Check connections and permissions.",
    "Bereiche können nicht geladen werden. Verbindungen und Berechtigungen prüfen."
  ],
  "Challenge absent dans la réponse Anytype.": [
    "Challenge missing from the Anytype response.",
    "Challenge fehlt in der Anytype-Antwort."
  ],
  "La fenêtre séparée a été bloquée : le code peut être saisi ici après avoir quitté Anytype (Alt+Tab).": [
    "The separate window was blocked: enter the code here after leaving Anytype (Alt+Tab).",
    "Das separate Fenster wurde blockiert: Code nach dem Verlassen von Anytype hier eingeben (Alt+Tab)."
  ],
  "Saisissez le code à quatre chiffres.": [
    "Enter the four-digit code.",
    "Vierstelligen Code eingeben."
  ],
  "Autorisation Anytype enregistrée.": [
    "Anytype authorization saved.",
    "Anytype-Autorisierung gespeichert."
  ],
  "API indisponibles : import désactivé.": [
    "APIs unavailable: import disabled.",
    "APIs nicht verfügbar: Import deaktiviert."
  ],
  "Importer dans Anytwo ?": [
    "Import into Anytwo?",
    "In Anytwo importieren?"
  ],
  "! Connexion au journal interrompue : des écritures ont pu être réalisées.": [
    "! Log connection interrupted: writes may have been performed.",
    "! Protokollverbindung unterbrochen: Schreibvorgänge können erfolgt sein."
  ],
  "Import interrompu : vérifiez Anytwo avant de recommencer.": [
    "Import interrupted: check Anytwo before starting again.",
    "Import unterbrochen: Anytwo vor erneutem Start prüfen."
  ],
  "API indisponibles : simulation désactivée.": [
    "APIs unavailable: simulation disabled.",
    "APIs nicht verfügbar: Simulation deaktiviert."
  ],
  "Indiquez le nom de l’espace de destination.": [
    "Enter the destination space name.",
    "Namen des Zielbereichs eingeben."
  ],
  "Erreur": [
    "Error",
    "Fehler"
  ],
  "Certaines fonctionnalités de Notion ne peuvent pas être reprises à l’identique dans Anytwo. Cette liste n’est pas exhaustive. Le bilan de vérification précise les adaptations des éléments détectés.": [
    "Some Notion features cannot be recreated identically in Anytwo. This list is not exhaustive. The verification report details adaptations for detected items.",
    "Einige Notion-Funktionen können in Anytwo nicht identisch nachgebildet werden. Diese Liste ist nicht vollständig. Der Prüfbericht beschreibt Anpassungen für erkannte Elemente."
  ],
  "Vues : formats graphique, fil d’actualité, carte et chronologie non reproduits ; calendrier à étudier": [
    "Views: chart, feed, map and timeline layouts not reproduced; calendar support to investigate",
    "Ansichten: Diagramm, Feed, Karte und Zeitleiste nicht übernommen; Kalenderunterstützung zu prüfen"
  ],
  "Vues : couleurs conditionnelles, sous-éléments et automatisations non reproduits": [
    "Views: conditional colors, sub-items and automations not reproduced",
    "Ansichten: bedingte Farben, Unterelemente und Automatisierungen nicht übernommen"
  ],
  "Propriétés : formules importées sous forme de résultats figés, sans recalcul": [
    "Properties: formulas imported as snapshots, without recalculation",
    "Eigenschaften: Formeln als Momentaufnahmen importiert, ohne Neuberechnung"
  ],
  "Propriétés : boutons non reproduits ; texte riche adapté en texte brut ; fichiers et médias conservés sous forme de liens vers les pièces jointes récupérées": [
    "Properties: buttons not reproduced; rich text converted to plain text; files and media kept as links to downloaded attachments",
    "Eigenschaften: Schaltflächen nicht übernommen; formatierter Text in Klartext umgewandelt; Dateien und Medien als Links zu heruntergeladenen Anhängen erhalten"
  ],
  "Pages : colonnes de blocs au-delà de quatre à adapter": [
    "Pages: block columns beyond four require adaptation",
    "Seiten: mehr als vier Blockspalten erfordern Anpassungen"
  ],
  "Pages : dates de rappel non conservées": [
    "Pages: reminder dates not preserved",
    "Seiten: Erinnerungsdaten nicht erhalten"
  ],
  "Pages : image de couverture adaptée en image dans le contenu": [
    "Pages: cover image placed within the content",
    "Seiten: Titelbild im Inhalt eingefügt"
  ],
  "Historique : non importé": [
    "History: not imported",
    "Verlauf: nicht importiert"
  ],
  "Imports à étudier : wikis et calendriers": [
    "Imports to investigate: wikis and calendars",
    "Zu prüfende Importe: Wikis und Kalender"
  ],
  "Impossible de vérifier les API. Consultez les paramètres ou fermez cette fenêtre pour parcourir l’interface.": [
    "Cannot check APIs. Review settings or close this window to browse the interface.",
    "APIs können nicht geprüft werden. Einstellungen prüfen oder Fenster schließen, um die Oberfläche zu verwenden."
  ],
  "Réponse locale indisponible.": [
    "Local response unavailable.",
    "Lokale Antwort nicht verfügbar."
  ],
  "Notion ne répond pas assez vite. Vérifiez Internet puis réessayez. Le client Notion peut rester fermé.": [
    "Notion is taking too long to respond. Check Internet access and try again. The Notion client can stay closed.",
    "Notion antwortet zu langsam. Internetzugang prüfen und erneut versuchen. Der Notion-Client kann geschlossen bleiben."
  ],
  "Délai de réponse dépassé. Réessayez ou ajoutez une page/base par son lien.": [
    "Response timed out. Try again or add a page/database by its link.",
    "Zeitüberschreitung der Antwort. Erneut versuchen oder eine Seite/Datenbank über ihren Link hinzufügen."
  ],
  "Lecture des contenus": [
    "Reading content",
    "Inhalte werden gelesen"
  ],
  "Écriture dans Anytwo": [
    "Writing to Anytwo",
    "Schreiben in Anytwo"
  ],
  "Terminé": [
    "Complete",
    "Abgeschlossen"
  ],
  "propriétés": [
    "properties",
    "Eigenschaften"
  ],
  "schémas": [
    "schemas",
    "Schemata"
  ],
  "Vérification…": [
    "Checking…",
    "Prüfung läuft…"
  ],
  "✓ Connexion validée": [
    "✓ Connection validated",
    "✓ Verbindung bestätigt"
  ],
  "Tout le contenu accessible est sélectionné, sous réserve des branches décochées.": [
    "All accessible content is selected, except unchecked branches.",
    "Alle zugänglichen Inhalte sind ausgewählt, ausgenommen abgewählte Zweige."
  ],
  "Recherche des éléments en cours…": [
    "Searching for items…",
    "Elemente werden gesucht…"
  ],
  "Déplier": [
    "Expand",
    "Aufklappen"
  ],
  "Branche chargée.": [
    "Branch loaded.",
    "Zweig geladen."
  ],
  "Source de données": [
    "Data source",
    "Datenquelle"
  ],
  "Descendants inclus avec cet élément, sans sélection individuelle.": [
    "Descendants included with this item, without individual selection.",
    "Unterelemente mit diesem Element enthalten, ohne Einzelauswahl."
  ],
  "Aucun sous-élément accessible.": [
    "No accessible child items.",
    "Keine zugänglichen Unterelemente."
  ],
  "Autres éléments accessibles qui ne sont pas des pages de premier niveau": [
    "Other accessible items that are not top-level pages",
    "Weitere zugängliche Elemente, die keine Seiten der obersten Ebene sind"
  ],
  "Choisissez un espace pour afficher ses éléments.": [
    "Choose a space to show its items.",
    "Bereich wählen, um seine Elemente anzuzeigen."
  ],
  "Aucun élément repéré. Mettez à jour ou ajoutez une page/base par son lien.": [
    "No items found. Refresh or add a page/database by its link.",
    "Keine Elemente gefunden. Aktualisieren oder Seite/Datenbank über ihren Link hinzufügen."
  ],
  "Vérification de l’API Anytwo locale…": [
    "Checking the local Anytwo API…",
    "Lokale Anytwo-API wird geprüft…"
  ],
  "Configuration non enregistrée.": [
    "Settings not saved.",
    "Einstellungen nicht gespeichert."
  ],
  "Anytwo indisponible. Ouvrez le client Anytwo puis réessayez.": [
    "Anytwo unavailable. Open the Anytwo client and try again.",
    "Anytwo nicht verfügbar. Anytwo-Client öffnen und erneut versuchen."
  ],
  "Anytwo ne répond pas. Ouvrez le client et vérifiez son API locale.": [
    "Anytwo is not responding. Open the client and check its local API.",
    "Anytwo antwortet nicht. Client öffnen und lokale API prüfen."
  ],
  "Connexion Notion validée.": [
    "Notion connection validated.",
    "Notion-Verbindung bestätigt."
  ],
  "Notion connecté": [
    "Notion connected",
    "Notion verbunden"
  ],
  "Notion à connecter": [
    "Notion not connected",
    "Notion nicht verbunden"
  ],
  "✓ Connexion Notion validée. Chargement en arrière-plan.": [
    "✓ Notion connection validated. Loading in the background.",
    "✓ Notion-Verbindung bestätigt. Laden im Hintergrund."
  ],
  "Connexion validée. Chargement des racines en arrière-plan…": [
    "Connection validated. Loading root items in the background…",
    "Verbindung bestätigt. Wurzelelemente werden im Hintergrund geladen…"
  ],
  "Espace chargé. Cochez tout l’espace ou choisissez des branches.": [
    "Space loaded. Select the whole space or choose branches.",
    "Bereich geladen. Gesamten Bereich oder einzelne Zweige auswählen."
  ],
  "Premier niveau chargé.": [
    "Top level loaded.",
    "Oberste Ebene geladen."
  ],
  "Données Notion prêtes.": [
    "Notion data ready.",
    "Notion-Daten bereit."
  ],
  "Données Notion prêtes. Choisissez ensuite l’espace à parcourir.": [
    "Notion data ready. Now choose a space to browse.",
    "Notion-Daten bereit. Jetzt einen Bereich zum Durchsuchen wählen."
  ],
  "Vérification de la connexion Notion…": [
    "Checking the Notion connection…",
    "Notion-Verbindung wird geprüft…"
  ],
  "Connexion Notion validée. Choisissez un espace pour afficher ses éléments.": [
    "Notion connection validated. Choose a space to show its items.",
    "Notion-Verbindung bestätigt. Bereich wählen, um seine Elemente anzuzeigen."
  ],
  "0 s · lecture seule, aucune écriture.": [
    "0 s · read-only, no writes.",
    "0 s · nur Lesezugriff, keine Schreibvorgänge."
  ],
  "Analyse en cours : progression dans la zone de sélection.": [
    "Analysis running: progress shown in the selection area.",
    "Analyse läuft: Fortschritt im Auswahlbereich sichtbar."
  ],
  "Propriétés :": [
    "Properties:",
    "Eigenschaften:"
  ],
  "Catégorie": [
    "Category",
    "Kategorie"
  ],
  "Élément": [
    "Item",
    "Element"
  ],
  "Conversion prévue": [
    "Planned conversion",
    "Geplante Konvertierung"
  ],
  "Détail": [
    "Detail",
    "Detail"
  ],
  "Équivalent identifié": [
    "Equivalent identified",
    "Entsprechung ermittelt"
  ],
  "À adapter": [
    "Adaptation needed",
    "Anpassung erforderlich"
  ],
  "Valeur figée": [
    "Snapshot value",
    "Wert als Momentaufnahme"
  ],
  "Non disponible": [
    "Unavailable",
    "Nicht verfügbar"
  ],
  "À vérifier": [
    "To verify",
    "Zu prüfen"
  ],
  "Télécharger cette analyse": [
    "Download this analysis",
    "Diese Analyse herunterladen"
  ],
  "Vérification terminée. Vous pouvez lancer l’import.": [
    "Verification complete. You can start the import.",
    "Prüfung abgeschlossen. Import kann gestartet werden."
  ],
  "Télécharger le bilan JSON": [
    "Download JSON report",
    "JSON-Bericht herunterladen"
  ],
  "Import terminé avec adaptations": [
    "Import complete with adaptations",
    "Import mit Anpassungen abgeschlossen"
  ],
  "Import terminé": [
    "Import complete",
    "Import abgeschlossen"
  ],
  "Import terminé. Consultez le bilan.": [
    "Import complete. Review the report.",
    "Import abgeschlossen. Bericht prüfen."
  ],
  "Import terminé. Consultez le bilan des adaptations.": [
    "Import complete. Review the adaptations report.",
    "Import abgeschlossen. Anpassungsbericht prüfen."
  ],
  "Espace à créer :": [
    "Space to create:",
    "Zu erstellender Bereich:"
  ],
  "Créer un nouvel espace lors de l’import": [
    "Create a new space during import",
    "Beim Import einen neuen Bereich erstellen"
  ],
  "Vérification du client Anytwo local…": [
    "Checking the local Anytwo client…",
    "Lokaler Anytwo-Client wird geprüft…"
  ],
  "Jeton oublié. Saisissez un nouveau jeton pour vous connecter.": [
    "Token forgotten. Enter a new token to connect.",
    "Token vergessen. Zum Verbinden einen neuen Token eingeben."
  ],
  "Recherche de l’élément…": [
    "Searching for the item…",
    "Element wird gesucht…"
  ],
  "Élément ajouté à l’arborescence.": [
    "Item added to the tree.",
    "Element zum Baum hinzugefügt."
  ],
  "Vérification des accès…": [
    "Checking access…",
    "Zugriff wird geprüft…"
  ],
  "Templates référencés par une vue mais indisponibles :": [
    "Templates referenced by a view but unavailable:",
    "Von einer Ansicht referenzierte, aber nicht verfügbare Vorlagen:"
  ],
  "Template par défaut non appliqué :": [
    "Default template not applied:",
    "Standardvorlage nicht angewendet:"
  ],
  "Référence au template non appliquée :": [
    "Template reference not applied:",
    "Vorlagenreferenz nicht angewendet:"
  ],
  "Propriété de template non reproduite :": [
    "Template property not reproduced:",
    "Vorlageneigenschaft nicht übernommen:"
  ],
  "Pagination du chat incomplète :": [
    "Chat pagination incomplete:",
    "Chat-Seitennavigation unvollständig:"
  ],
  "Nombre de messages incohérent :": [
    "Inconsistent message count:",
    "Widersprüchliche Nachrichtenanzahl:"
  ],
  "Historique modifié pendant la lecture :": [
    "History changed while reading:",
    "Verlauf während des Lesens geändert:"
  ],
  "Propriété de vue en ligne ambiguë :": [
    "Ambiguous inline view property:",
    "Mehrdeutige Eigenschaft der Inline-Ansicht:"
  ],
  "Vue active non convertible :": [
    "Active view cannot be converted:",
    "Aktive Ansicht kann nicht konvertiert werden:"
  ],
  "Contrôle de filtre vide sans propriété compatible :": [
    "Empty filter control without a compatible property:",
    "Leeres Filtersteuerelement ohne passende Eigenschaft:"
  ],
  "Disposition de vue en ligne adaptée en liste :": [
    "Inline view layout converted to a list:",
    "Layout der Inline-Ansicht in eine Liste umgewandelt:"
  ],
  "! Documents de vue intégrée non résolus :": [
    "! Inline view documents could not be resolved:",
    "! Dokumente der Inline-Ansicht konnten nicht aufgelöst werden:"
  ],
  "Widgets Overview non confirmés :": [
    "Overview widgets not confirmed:",
    "Overview-Widgets nicht bestätigt:"
  ],
  "Extension du fichier source introuvable :": [
    "Source file extension not found:",
    "Erweiterung der Quelldatei nicht gefunden:"
  ],
  "Référence vers une collection / un objet non migrable :": [
    "Reference to a collection / object that cannot be migrated:",
    "Referenz auf eine nicht migrierbare Sammlung / ein Objekt:"
  ],
  "Périmètre de la collection cible existante non vérifiable :": [
    "Cannot verify the scope of the existing destination collection:",
    "Umfang der vorhandenen Zielsammlung kann nicht geprüft werden:"
  ],
  "Propriétés homonymes distinctes dans la source :": [
    "Distinct source properties with the same name:",
    "Unterschiedliche Quelleigenschaften mit gleichem Namen:"
  ],
  "Documents de vue intégrée non résolus :": [
    "Inline view documents could not be resolved:",
    "Dokumente der Inline-Ansicht konnten nicht aufgelöst werden:"
  ],
  "! Métadonnées des propriétés indisponibles :": [
    "! Property metadata unavailable:",
    "! Eigenschaftsmetadaten nicht verfügbar:"
  ],
  "Propriétés de collection non reproduites :": [
    "Collection properties not reproduced:",
    "Sammlungseigenschaften nicht übernommen:"
  ],
  "Propriétés techniques Anytype retirées :": [
    "Anytype bookkeeping properties removed:",
    "Technische Anytype-Eigenschaften entfernt:"
  ],
  "Valeurs contradictoires pour la propriété source :": [
    "Conflicting values for the source property:",
    "Widersprüchliche Werte für die Quelleigenschaft:"
  ],
  "Couverture image non importée :": [
    "Cover image not imported:",
    "Titelbild nicht importiert:"
  ],
  "Fichier source non importé :": [
    "Source file not imported:",
    "Quelldatei nicht importiert:"
  ],
  "Sommaire non finalisé :": [
    "Table of contents not finalized:",
    "Inhaltsverzeichnis nicht fertiggestellt:"
  ],
  "Icône image non transférée :": [
    "Image icon not uploaded:",
    "Bildsymbol nicht hochgeladen:"
  ],
  "Fichier imbriqué non importé :": [
    "Nested file not imported:",
    "Eingebettete Datei nicht importiert:"
  ],
  "Propriété adaptée en texte :": [
    "Property converted to text:",
    "Eigenschaft in Text umgewandelt:"
  ],
  "Lecture complète :": [
    "Full read:",
    "Vollständiges Lesen:"
  ],
  "Création de la collection :": [
    "Collection creation:",
    "Sammlungserstellung:"
  ],
  "Base intégrée hors sélection :": [
    "Embedded database outside selection:",
    "Eingebettete Datenbank außerhalb der Auswahl:"
  ],
  "Création de la page :": [
    "Page creation:",
    "Seitenerstellung:"
  ],
  "Contenu et propriétés :": [
    "Content and properties:",
    "Inhalt und Eigenschaften:"
  ],
  "Base liée hors sélection :": [
    "Linked database outside selection:",
    "Verknüpfte Datenbank außerhalb der Auswahl:"
  ],
  "Relation bidirectionnelle non appariée :": [
    "Two-way relation not paired:",
    "Bidirektionale Relation nicht gepaart:"
  ],
  "Relation inverse incohérente ; appariement non appliqué :": [
    "Inconsistent inverse relation; pairing not applied:",
    "Widersprüchliche Gegenrelation; Paarung nicht angewendet:"
  ],
  "Vue inline non convertie :": [
    "Inline view not converted:",
    "Inline-Ansicht nicht konvertiert:"
  ],
  "Propriété sans schéma de collection :": [
    "Property without a collection schema:",
    "Eigenschaft ohne Sammlungsschema:"
  ],
  "Vue de collection non convertie :": [
    "Collection view not converted:",
    "Sammlungsansicht nicht konvertiert:"
  ],
  "Schéma cible de relation importé sans élargir la sélection de pages :": [
    "Target relation schema imported without widening the page selection:",
    "Ziel-Relationsschema importiert, ohne die Seitenauswahl zu erweitern:"
  ],
  "Image de collection non récupérée :": [
    "Collection image not fetched:",
    "Sammlungsbild nicht abgerufen:"
  ],
  "Icône de collection non appliquée :": [
    "Collection icon not applied:",
    "Sammlungssymbol nicht angewendet:"
  ],
  "Élément lié inaccessible :": [
    "Linked item inaccessible:",
    "Verknüpftes Element nicht zugänglich:"
  ],
  "Collection intégrée adaptée en vue en ligne :": [
    "Embedded collection adapted to an inline view:",
    "Eingebettete Sammlung als Inline-Ansicht angepasst:"
  ],
  "Réglages de vues non lus :": [
    "View settings not read:",
    "Ansichtseinstellungen nicht gelesen:"
  ],
  "Contenu inaccessible à l’API Notion :": [
    "Content inaccessible to the Notion API:",
    "Inhalt für die Notion-API nicht zugänglich:"
  ],
  "Propriété de vue introuvable :": [
    "View property not found:",
    "Ansichtseigenschaft nicht gefunden:"
  ],
  "Condition de découverte non prise en charge :": [
    "Unsupported discovery condition:",
    "Nicht unterstützte Ermittlungsbedingung:"
  ],
  "Écriture de vue partiellement refusée :": [
    "View write partially rejected:",
    "Schreiben der Ansicht teilweise abgelehnt:"
  ],
  "Options homonymes : identité ambiguë pour": [
    "Same-name options: ambiguous identity for",
    "Gleichnamige Optionen: mehrdeutige Identität für"
  ],
  "Propriété non transposée :": [
    "Property not mapped:",
    "Eigenschaft nicht übertragen:"
  ],
  "Disposition non vérifiée :": [
    "Layout not verified:",
    "Layout nicht geprüft:"
  ],
  "Type source non importé :": [
    "Source type not imported:",
    "Quelltyp nicht importiert:"
  ],
  "Référence de filtre non importée :": [
    "Filter reference not imported:",
    "Filterreferenz nicht importiert:"
  ],
  "Colonne affichée non transposable :": [
    "Displayed column cannot be mapped:",
    "Angezeigte Spalte nicht übertragbar:"
  ],
  "Impossible de démarrer :": [
    "Cannot start:",
    "Start nicht möglich:"
  ],
  "Impossible de valider :": [
    "Cannot validate:",
    "Bestätigung nicht möglich:"
  ]
});
  Object.assign(templates, {
  "API connectée sur le port {} · {} espace(s) visible(s).": [
    "API connected on port {} · {} visible space(s).",
    "API auf Port {} verbunden · {} sichtbare Bereiche."
  ],
  "Connexion impossible : {}": [
    "Connection failed: {}",
    "Verbindung fehlgeschlagen: {}"
  ],
  "HTTP {} pour le fichier : {}": [
    "HTTP {} for file: {}",
    "HTTP {} für Datei: {}"
  ],
  "Transfert de fichier impossible : {}": [
    "File upload failed: {}",
    "Dateiübertragung fehlgeschlagen: {}"
  ],
  "Fichier supérieur à {} Mo (limite de sécurité).": [
    "File exceeds {} MB (safety limit).",
    "Datei überschreitet {} MB (Sicherheitsgrenze)."
  ],
  "Lecture de {} objets source · {} avertissement(s).": [
    "Reading {} source objects · {} warning(s).",
    "{} Quellobjekte werden gelesen · {} Warnung(en)."
  ],
  "Lecture de la source impossible : {}": [
    "Cannot read the source: {}",
    "Quelle kann nicht gelesen werden: {}"
  ],
  "Colonne technique « {} » non supprimée : {}": [
    "Bookkeeping column “{}” not removed: {}",
    "Technische Spalte „{}“ nicht entfernt: {}"
  ],
  "CSV « {} » : Anytwo a enregistré le type {} au lieu de text/csv": [
    "CSV “{}”: Anytwo stored type {} instead of text/csv",
    "CSV „{}“: Anytwo hat den Typ {} statt text/csv gespeichert"
  ],
  "{} chat(s) à importer en archives.": [
    "{} chat(s) to import as archives.",
    "{} Chat(s) als Archive zu importieren."
  ],
  "Créé : {}": [
    "Created: {}",
    "Erstellt: {}"
  ],
  "Référence externe dans la propriété « {} » ignorée": [
    "External reference in property “{}” ignored",
    "Externe Referenz in Eigenschaft „{}“ ignoriert"
  ],
  "Sélection supérieure à {} pages : choisissez une base ou page plus précise.": [
    "Selection exceeds {} pages: choose a more specific database or page.",
    "Auswahl überschreitet {} Seiten: spezifischere Datenbank oder Seite wählen."
  ],
  "Notion répond HTTP {} ; aucune écriture source effectuée.": [
    "Notion returned HTTP {}; no source writes performed.",
    "Notion antwortete mit HTTP {}; keine Schreibvorgänge in der Quelle ausgeführt."
  ],
  "Configuration et rapports isolés : {}": [
    "Isolated settings and reports: {}",
    "Getrennte Einstellungen und Berichte: {}"
  ],
  "Anytwo non détecté (port {}). Vérifiez que le client est ouvert et que son moteur local est démarré. Vous pouvez saisir le port utilisé par any.exe.": [
    "Anytwo not detected (port {}). Check that the client is open and its local engine is running. You can enter the port used by any.exe.",
    "Anytwo nicht erkannt (Port {}). Prüfen, ob der Client geöffnet ist und seine lokale Engine läuft. Der von any.exe verwendete Port kann eingegeben werden."
  ],
  "{} branches sélectionnées": [
    "{} branches selected",
    "{} Zweige ausgewählt"
  ],
  "{} page(s) dans la sélection analysée.": [
    "{} page(s) in the analysed selection.",
    "{} Seite(n) in der analysierten Auswahl."
  ],
  "{} branche(s) sélectionnée(s), {} exclusion(s). Les pages seront comptées lors de l’analyse.": [
    "{} branch(es) selected, {} exclusion(s). Pages will be counted during analysis.",
    "{} Zweig(e) ausgewählt, {} Ausschluss/Ausschlüsse. Seiten werden bei der Analyse gezählt."
  ],
  "{} branche(s) disponibles. Les autres seront chargées à la demande.": [
    "{} branch(es) available. Others will load on demand.",
    "{} Zweig(e) verfügbar. Weitere werden bei Bedarf geladen."
  ],
  "Préchargement terminé : {} branche(s) disponibles. Les autres seront chargées à la demande.": [
    "Preloading complete: {} branch(es) available. Others will load on demand.",
    "Vorladen abgeschlossen: {} Zweig(e) verfügbar. Weitere werden bei Bedarf geladen."
  ],
  "Préchargement en arrière-plan · {} branche(s) disponibles…": [
    "Preloading in the background · {} branch(es) available…",
    "Vorladen im Hintergrund · {} Zweig(e) verfügbar…"
  ],
  "Recherche des éléments en cours… {} s": [
    "Searching for items… {} s",
    "Elemente werden gesucht… {} s"
  ],
  "{} page(s) analysée(s) — aucune écriture.": [
    "{} page(s) analysed — no writes.",
    "{} Seite(n) analysiert — keine Schreibvorgänge."
  ],
  "Propriétés : {}": [
    "Properties: {}",
    "Eigenschaften: {}"
  ],
  "{} source(s) avec schéma ; {} vue(s) repérée(s).": [
    "{} source(s) with a schema; {} view(s) found.",
    "{} Quelle(n) mit Schema; {} Ansicht(en) gefunden."
  ],
  "{} page(s) · {} collection(s) · {} fichier(s).": [
    "{} page(s) · {} collection(s) · {} file(s).",
    "{} Seite(n) · {} Sammlung(en) · {} Datei(en)."
  ],
  "« {} » : création d’une collection et de son supertag avec les propriétés source. Aucune fusion avec une collection existante.": [
    "“{}”: create a collection and its supertag with source properties. No merging with an existing collection.",
    "„{}“: Sammlung mit Supertag und Quelleigenschaften erstellen. Keine Zusammenführung mit vorhandener Sammlung."
  ],
  "Espace à créer : {}": [
    "Space to create: {}",
    "Zu erstellender Bereich: {}"
  ],
  "Templates référencés par une vue mais indisponibles : {}": [
    "Templates referenced by a view but unavailable: {}",
    "Von einer Ansicht referenzierte, aber nicht verfügbare Vorlagen: {}"
  ],
  "Template par défaut non appliqué : {}": [
    "Default template not applied: {}",
    "Standardvorlage nicht angewendet: {}"
  ],
  "Référence au template non appliquée : {}": [
    "Template reference not applied: {}",
    "Vorlagenreferenz nicht angewendet: {}"
  ],
  "Propriété de template non reproduite : {}": [
    "Template property not reproduced: {}",
    "Vorlageneigenschaft nicht übernommen: {}"
  ],
  "Pagination du chat incomplète : {}": [
    "Chat pagination incomplete: {}",
    "Chat-Seitennavigation unvollständig: {}"
  ],
  "Nombre de messages incohérent : {}": [
    "Inconsistent message count: {}",
    "Widersprüchliche Nachrichtenanzahl: {}"
  ],
  "Historique modifié pendant la lecture : {}": [
    "History changed while reading: {}",
    "Verlauf während des Lesens geändert: {}"
  ],
  "Propriété de vue en ligne ambiguë : {}": [
    "Ambiguous inline view property: {}",
    "Mehrdeutige Eigenschaft der Inline-Ansicht: {}"
  ],
  "Vue active non convertible : {}": [
    "Active view cannot be converted: {}",
    "Aktive Ansicht kann nicht konvertiert werden: {}"
  ],
  "Contrôle de filtre vide sans propriété compatible : {}": [
    "Empty filter control without a compatible property: {}",
    "Leeres Filtersteuerelement ohne passende Eigenschaft: {}"
  ],
  "Disposition de vue en ligne adaptée en liste : {}": [
    "Inline view layout converted to a list: {}",
    "Layout der Inline-Ansicht in eine Liste umgewandelt: {}"
  ],
  "! Documents de vue intégrée non résolus : {}": [
    "! Inline view documents could not be resolved: {}",
    "! Dokumente der Inline-Ansicht konnten nicht aufgelöst werden: {}"
  ],
  "Widgets Overview non confirmés : {}": [
    "Overview widgets not confirmed: {}",
    "Overview-Widgets nicht bestätigt: {}"
  ],
  "Extension du fichier source introuvable : {}": [
    "Source file extension not found: {}",
    "Erweiterung der Quelldatei nicht gefunden: {}"
  ],
  "Référence vers une collection / un objet non migrable : {}": [
    "Reference to a collection / object that cannot be migrated: {}",
    "Referenz auf eine nicht migrierbare Sammlung / ein Objekt: {}"
  ],
  "Périmètre de la collection cible existante non vérifiable : {}": [
    "Cannot verify the scope of the existing destination collection: {}",
    "Umfang der vorhandenen Zielsammlung kann nicht geprüft werden: {}"
  ],
  "Propriétés homonymes distinctes dans la source : {}": [
    "Distinct source properties with the same name: {}",
    "Unterschiedliche Quelleigenschaften mit gleichem Namen: {}"
  ],
  "Documents de vue intégrée non résolus : {}": [
    "Inline view documents could not be resolved: {}",
    "Dokumente der Inline-Ansicht konnten nicht aufgelöst werden: {}"
  ],
  "! Métadonnées des propriétés indisponibles : {}": [
    "! Property metadata unavailable: {}",
    "! Eigenschaftsmetadaten nicht verfügbar: {}"
  ],
  "Propriétés de collection non reproduites : {}": [
    "Collection properties not reproduced: {}",
    "Sammlungseigenschaften nicht übernommen: {}"
  ],
  "Propriétés techniques Anytype retirées : {}": [
    "Anytype bookkeeping properties removed: {}",
    "Technische Anytype-Eigenschaften entfernt: {}"
  ],
  "Valeurs contradictoires pour la propriété source : {}": [
    "Conflicting values for the source property: {}",
    "Widersprüchliche Werte für die Quelleigenschaft: {}"
  ],
  "Couverture image non importée : {}": [
    "Cover image not imported: {}",
    "Titelbild nicht importiert: {}"
  ],
  "Fichier source non importé : {}": [
    "Source file not imported: {}",
    "Quelldatei nicht importiert: {}"
  ],
  "Sommaire non finalisé : {}": [
    "Table of contents not finalized: {}",
    "Inhaltsverzeichnis nicht fertiggestellt: {}"
  ],
  "Icône image non transférée : {}": [
    "Image icon not uploaded: {}",
    "Bildsymbol nicht hochgeladen: {}"
  ],
  "Fichier imbriqué non importé : {}": [
    "Nested file not imported: {}",
    "Eingebettete Datei nicht importiert: {}"
  ],
  "Propriété adaptée en texte : {}": [
    "Property converted to text: {}",
    "Eigenschaft in Text umgewandelt: {}"
  ],
  "Lecture complète : {}": [
    "Full read: {}",
    "Vollständiges Lesen: {}"
  ],
  "Création de la collection : {}": [
    "Collection creation: {}",
    "Sammlungserstellung: {}"
  ],
  "Base intégrée hors sélection : {}": [
    "Embedded database outside selection: {}",
    "Eingebettete Datenbank außerhalb der Auswahl: {}"
  ],
  "Création de la page : {}": [
    "Page creation: {}",
    "Seitenerstellung: {}"
  ],
  "Contenu et propriétés : {}": [
    "Content and properties: {}",
    "Inhalt und Eigenschaften: {}"
  ],
  "Base liée hors sélection : {}": [
    "Linked database outside selection: {}",
    "Verknüpfte Datenbank außerhalb der Auswahl: {}"
  ],
  "Relation bidirectionnelle non appariée : {}": [
    "Two-way relation not paired: {}",
    "Bidirektionale Relation nicht gepaart: {}"
  ],
  "Relation inverse incohérente ; appariement non appliqué : {}": [
    "Inconsistent inverse relation; pairing not applied: {}",
    "Widersprüchliche Gegenrelation; Paarung nicht angewendet: {}"
  ],
  "Vue inline non convertie : {}": [
    "Inline view not converted: {}",
    "Inline-Ansicht nicht konvertiert: {}"
  ],
  "Propriété sans schéma de collection : {}": [
    "Property without a collection schema: {}",
    "Eigenschaft ohne Sammlungsschema: {}"
  ],
  "Vue de collection non convertie : {}": [
    "Collection view not converted: {}",
    "Sammlungsansicht nicht konvertiert: {}"
  ],
  "Schéma cible de relation importé sans élargir la sélection de pages : {}": [
    "Target relation schema imported without widening the page selection: {}",
    "Ziel-Relationsschema importiert, ohne die Seitenauswahl zu erweitern: {}"
  ],
  "Image de collection non récupérée : {}": [
    "Collection image not fetched: {}",
    "Sammlungsbild nicht abgerufen: {}"
  ],
  "Icône de collection non appliquée : {}": [
    "Collection icon not applied: {}",
    "Sammlungssymbol nicht angewendet: {}"
  ],
  "Élément lié inaccessible : {}": [
    "Linked item inaccessible: {}",
    "Verknüpftes Element nicht zugänglich: {}"
  ],
  "Collection intégrée adaptée en vue en ligne : {}": [
    "Embedded collection adapted to an inline view: {}",
    "Eingebettete Sammlung als Inline-Ansicht angepasst: {}"
  ],
  "Réglages de vues non lus : {}": [
    "View settings not read: {}",
    "Ansichtseinstellungen nicht gelesen: {}"
  ],
  "Contenu inaccessible à l’API Notion : {}": [
    "Content inaccessible to the Notion API: {}",
    "Inhalt für die Notion-API nicht zugänglich: {}"
  ],
  "Propriété de vue introuvable : {}": [
    "View property not found: {}",
    "Ansichtseigenschaft nicht gefunden: {}"
  ],
  "Condition de découverte non prise en charge : {}": [
    "Unsupported discovery condition: {}",
    "Nicht unterstützte Ermittlungsbedingung: {}"
  ],
  "Écriture de vue partiellement refusée : {}": [
    "View write partially rejected: {}",
    "Schreiben der Ansicht teilweise abgelehnt: {}"
  ],
  "Options homonymes : identité ambiguë pour {}": [
    "Same-name options: ambiguous identity for {}",
    "Gleichnamige Optionen: mehrdeutige Identität für {}"
  ],
  "Propriété non transposée : {}": [
    "Property not mapped: {}",
    "Eigenschaft nicht übertragen: {}"
  ],
  "Disposition non vérifiée : {}": [
    "Layout not verified: {}",
    "Layout nicht geprüft: {}"
  ],
  "Type source non importé : {}": [
    "Source type not imported: {}",
    "Quelltyp nicht importiert: {}"
  ],
  "Référence de filtre non importée : {}": [
    "Filter reference not imported: {}",
    "Filterreferenz nicht importiert: {}"
  ],
  "Colonne affichée non transposable : {}": [
    "Displayed column cannot be mapped: {}",
    "Angezeigte Spalte nicht übertragbar: {}"
  ],
  "Impossible de démarrer : {}": [
    "Cannot start: {}",
    "Start nicht möglich: {}"
  ],
  "Impossible de valider : {}": [
    "Cannot validate: {}",
    "Bestätigung nicht möglich: {}"
  ]
});
  Object.assign(messages, {
  "Fichiers non importés (identifiant absent)": [
    "Files not imported (identifier missing)",
    "Dateien nicht importiert (Kennung fehlt)"
  ],
  "Recherche des descendants": [
    "Finding descendants",
    "Unterelemente werden ermittelt"
  ],
  "Import vers Anytwo": [
    "Import into Anytwo",
    "Import in Anytwo"
  ],
  "lecture seule.": [
    "read-only.",
    "nur Lesezugriff."
  ],
  "blocs": [
    "blocks",
    "Blöcke"
  ],
  "bases": [
    "databases",
    "Datenbanken"
  ],
  "vues": [
    "views",
    "Ansichten"
  ]
});
  Object.assign(templates, {
  "Propriété fichier « {} » : contenu placé en début de page": [
    "File property “{}”: content placed at the start of the page",
    "Dateieigenschaft „{}“: Inhalt am Seitenanfang eingefügt"
  ],
  "Définition de propriété « {} » : {}": [
    "Property definition “{}”: {}",
    "Eigenschaftsdefinition „{}“: {}"
  ],
  "Propriété {} : {}": [
    "Property {}: {}",
    "Eigenschaft {}: {}"
  ],
  "Lecture des enfants de « {} »…": [
    "Reading children of “{}”…",
    "Unterelemente von „{}“ werden gelesen…"
  ],
  "{} requête(s) Notion": [
    "{} Notion request(s)",
    "{} Notion-Anfrage(n)"
  ],
  "{} lecture(s) réutilisée(s)": [
    "{} reused read(s)",
    "{} wiederverwendete Lesevorgänge"
  ],
  "{} page(s), {} bloc(s)": [
    "{} page(s), {} block(s)",
    "{} Seite(n), {} Block/Blöcke"
  ],
  "Blocs : {}": [
    "Blocks: {}",
    "Blöcke: {}"
  ],
  "Propriétés : {}": [
    "Properties: {}",
    "Eigenschaften: {}"
  ],
  "Erreur HTTP {}": [
    "HTTP error {}",
    "HTTP-Fehler {}"
  ]
});
  Object.assign(messages, {
  "Blocs de texte/listes Anytwo, via conversion des annotations et liens.": [
    "Anytwo text/list blocks, converting annotations and links.",
    "Anytwo-Text-/Listenblöcke mit Konvertierung von Formatierungen und Links."
  ],
  "Toggle natif avec enfants ; adapter aussi les titres repliables.": [
    "Native toggle with children; also adapt collapsible headings.",
    "Nativer aufklappbarer Block mit Unterblöcken; auch aufklappbare Überschriften anpassen."
  ],
  "Colonne du groupe parent, sans duplication de contenu.": [
    "Column of the parent group, without duplicating content.",
    "Spalte der übergeordneten Gruppe, ohne Inhaltsduplizierung."
  ],
  "Tableau de blocs, distinct d’une base ; conversion de ses cellules.": [
    "Block table, separate from a database; convert its cells.",
    "Blocktabelle, getrennt von einer Datenbank; Zellen konvertieren."
  ],
  "Embed natif si fournisseur reconnu, sinon lien avec signalement.": [
    "Native embed for recognized providers; otherwise a link with a warning.",
    "Native Einbettung bei bekanntem Anbieter; sonst Link mit Hinweis."
  ],
  "Titre natif de page.": [
    "Native page title.",
    "Nativer Seitentitel."
  ],
  "Choix simple, options et couleurs traduites vers la palette cible.": [
    "Single choice, with options and colors mapped to the destination palette.",
    "Einzelauswahl mit Optionen und auf die Zielpalette übertragenen Farben."
  ],
  "Choix multiples avec vocabulaire et couleurs.": [
    "Multiple choices with their options and colors.",
    "Mehrfachauswahl mit Optionen und Farben."
  ],
  "Espace de la connexion Notion": [
    "Notion connection space",
    "Bereich der Notion-Verbindung"
  ],
  "Configuration :": [
    "Settings:",
    "Einstellungen:"
  ],
  "Indiquez un nom pour chaque nouvelle collection.": [
    "Enter a name for each new collection.",
    "Für jede neue Sammlung einen Namen eingeben."
  ],
  "Anytwo disponible. Choisissez la destination puis testez ou lancez l’import.": [
    "Anytwo available. Choose the destination, then test or start the import.",
    "Anytwo verfügbar. Ziel wählen, dann testen oder Import starten."
  ],
  "Import Notion": [
    "Notion import",
    "Notion-Import"
  ],
  "Indiquez le nom de la collection.": [
    "Enter the collection name.",
    "Namen der Sammlung eingeben."
  ],
  "Espace existant :": [
    "Existing space:",
    "Vorhandener Bereich:"
  ],
  "Import interrompu": [
    "Import interrupted",
    "Import unterbrochen"
  ],
  "Port Anytwo invalide.": [
    "Invalid Anytwo port.",
    "Ungültiger Anytwo-Port."
  ],
  "Anytwo indisponible.": [
    "Anytwo unavailable.",
    "Anytwo nicht verfügbar."
  ],
  "· lecture seule.": [
    "· read-only.",
    "· nur Lesezugriff."
  ],
  "Validation du jeton et de la lecture du contenu…": [
    "Validating token and content read access…",
    "Token und Lesezugriff auf Inhalte werden geprüft…"
  ],
  "Code Anytype :": [
    "Anytype code:",
    "Anytype-Code:"
  ],
  "Chargement des espaces :": [
    "Loading spaces:",
    "Bereiche werden geladen:"
  ],
  "action requise —": [
    "action required —",
    "Aktion erforderlich —"
  ],
  "Indiquez le nom de chaque collection.": [
    "Enter each collection name.",
    "Namen jeder Sammlung eingeben."
  ],
  "Appairage :": [
    "Pairing:",
    "Kopplung:"
  ],
  "Notion reste en lecture seule.": [
    "Notion remains read-only.",
    "Notion bleibt schreibgeschützt."
  ],
  "Initialisation :": [
    "Initialization:",
    "Initialisierung:"
  ],
  "Indiquez le nom de la nouvelle collection.": [
    "Enter the new collection name.",
    "Namen der neuen Sammlung eingeben."
  ],
  "API Anytwo disponible.": [
    "Anytwo API available.",
    "Anytwo-API verfügbar."
  ],
  "Un jeton est disponible pour cette session.": [
    "A token is available for this session.",
    "Für diese Sitzung ist ein Token verfügbar."
  ],
  "Ouvrir dans Anytwo": [
    "Open in Anytwo",
    "In Anytwo öffnen"
  ],
  "Importer dans Anytwo ?\n\nDes espaces, collections, propriétés et objets vont être créés ou complétés. Aucun retour arrière automatique.\n\nIl est conseillé de commencer par un espace de test.": [
    "Import into Anytwo?\n\nSpaces, collections, properties and objects will be created or completed. There is no automatic rollback.\n\nStart with a test space.",
    "In Anytwo importieren?\n\nBereiche, Sammlungen, Eigenschaften und Objekte werden erstellt oder ergänzt. Es gibt keine automatische Rücknahme.\n\nZunächst einen Testbereich verwenden."
  ]
});
  Object.assign(messages, {
  "bloc": [
    "block",
    "Block"
  ],
  "vue": [
    "view",
    "Ansicht"
  ],
  "Le soulignement est conservé sur les versions compatibles d’Anytwo ; les couleurs de texte/fond ne sont pas reproduites.": [
    "Underline is preserved on compatible Anytwo versions; text/background colors are not reproduced.",
    "Unterstreichung bleibt auf kompatiblen Anytwo-Versionen erhalten; Text- und Hintergrundfarben werden nicht übernommen."
  ]
});
  Object.assign(messages, {
  ": crée des copies et conserve localement les correspondances Anytype pour reprendre un import ou compléter les liens.": [
    ": creates copies and saves Anytype mappings locally to resume an import or complete links.",
    ": erstellt Kopien und speichert Anytype-Zuordnungen lokal, um einen Import fortzusetzen oder Links zu vervollständigen."
  ],
  ": mode prévu pour de futures mises à jour automatiques, indisponible actuellement.": [
    ": planned for future automatic updates; currently unavailable.",
    ": für künftige automatische Aktualisierungen vorgesehen, derzeit nicht verfügbar."
  ]
});
  Object.assign(messages, {
  "Sommaire natif dynamique à la racine de la page, avec tous les niveaux de titres ; sommaire placé dans un bloc imbriqué adapté en liens statiques.": [
    "Native dynamic table of contents at the page root, including all heading levels; a table of contents inside a nested block is adapted to static links.",
    "Natives dynamisches Inhaltsverzeichnis auf Seitenebene mit allen Überschriftenebenen; ein Inhaltsverzeichnis innerhalb eines verschachtelten Blocks wird als statische Links übernommen."
  ],
  "Sommaire imbriqué : le bloc natif Anytwo exige un emplacement à la racine de la page ; liens statiques conservés": [
    "Nested table of contents: the native Anytwo block requires placement at the page root; static links preserved",
    "Verschachteltes Inhaltsverzeichnis: der native Anytwo-Block muss auf Seitenebene stehen; statische Links erhalten"
  ],
  "Anytwo ne répond plus sur son port local : import interrompu. Rouvrez Anytwo, puis relancez la même sélection vers le même espace pour reprendre sans doublons.": [
    "Anytwo is no longer responding on its local port: import stopped. Reopen Anytwo, then run the same selection into the same space to resume without duplicates.",
    "Anytwo antwortet nicht mehr auf seinem lokalen Port: Import gestoppt. Anytwo erneut öffnen und dieselbe Auswahl in denselben Bereich importieren, um ohne Duplikate fortzusetzen."
  ],
  "Hôte refusé.": [
    "Host refused.",
    "Host abgelehnt."
  ],
  "Créations au résultat incertain": [
    "Creations with an uncertain result",
    "Erstellungen mit unklarem Ergebnis"
  ],
  "Vérifiez ces éléments dans Anytwo avant de reprendre. Aucune nouvelle copie ne sera créée automatiquement.": [
    "Check these items in Anytwo before resuming. No new copy will be created automatically.",
    "Diese Elemente vor dem Fortsetzen in Anytwo prüfen. Es wird keine neue Kopie automatisch erstellt."
  ]
});
  Object.assign(messages, {
  "Sommaire déplacé après son bloc englobant pour conserver le composant natif dynamique Anytwo": [
    "Table of contents moved after its enclosing block to preserve the native dynamic Anytwo component",
    "Inhaltsverzeichnis hinter den umgebenden Block verschoben, um die native dynamische Anytwo-Komponente zu erhalten"
  ],
  "Sommaire natif dynamique avec tous les niveaux de titres ; déplacé après le bloc englobant si nécessaire.": [
    "Native dynamic table of contents with all heading levels; moved after the enclosing block when needed.",
    "Natives dynamisches Inhaltsverzeichnis mit allen Überschriftenebenen; bei Bedarf hinter den umgebenden Block verschoben."
  ]
});
  Object.assign(messages, {
  "Recherche de création incomplète : aucune nouvelle copie créée.": [
    "Creation lookup incomplete: no new copy created.",
    "Erstellungssuche unvollständig: keine neue Kopie erstellt."
  ],
  "Vérifiez ces éléments dans Anytwo avant de reprendre. Les cas ambigus ou non vérifiables ne sont pas recréés automatiquement.": [
    "Check these items in Anytwo before resuming. Ambiguous or unverifiable cases are not recreated automatically.",
    "Diese Elemente vor dem Fortsetzen in Anytwo prüfen. Mehrdeutige oder nicht prüfbare Fälle werden nicht automatisch neu erstellt."
  ]
});
  Object.assign(templates, {
  "Résultat de création incertain ({} / {}) : vérifiez la destination avant une nouvelle tentative.": [
    "Uncertain creation result ({} / {}): check the destination before another attempt.",
    "Unklares Erstellungsergebnis ({} / {}): Ziel vor einem weiteren Versuch prüfen."
  ],
  "Création retrouvée dans Anytwo : {}": [
    "Creation found in Anytwo: {}",
    "Erstellung in Anytwo gefunden: {}"
  ],
  "Recherche de création complète : aucun élément correspondant : {}": [
    "Complete creation lookup: no matching item: {}",
    "Vollständige Erstellungssuche: kein passendes Element: {}"
  ],
  "Nouvelle tentative de création : {}": [
    "Retrying creation: {}",
    "Erneuter Erstellungsversuch: {}"
  ]
});
  Object.assign(messages, {
  "Mémoriser l’autorisation Anytype sur cet ordinateur": [
    "Remember Anytype authorization on this computer",
    "Anytype-Zugriff auf diesem Computer speichern"
  ],
  "L’autorisation peut être limitée à cette session.": [
    "Authorization can be limited to this session.",
    "Die Berechtigung kann auf diese Sitzung beschränkt werden."
  ],
  "Une petite fenêtre de navigateur distincte vous aidera à saisir le code. L’autorisation peut être limitée à cette session.": [
    "A separate small browser window will help you enter the code. Authorization can be limited to this session.",
    "Ein separates kleines Browserfenster hilft bei der Codeeingabe. Die Berechtigung kann auf diese Sitzung beschränkt werden."
  ],
  "La clé mémorisée est protégée par Windows pour votre compte utilisateur.": [
    "The saved key is protected by Windows for your user account.",
    "Der gespeicherte Schlüssel wird von Windows für Ihr Benutzerkonto geschützt."
  ],
  "Sur ce système, cocher cette option enregistre la clé en clair dans votre profil. Sinon, elle reste en mémoire pour cette session seulement.": [
    "On this system, selecting this option saves the key as plain text in your profile. Otherwise, it stays in memory for this session only.",
    "Auf diesem System speichert diese Option den Schlüssel im Klartext in Ihrem Profil. Andernfalls bleibt er nur für diese Sitzung im Arbeitsspeicher."
  ],
  "Autorisation Anytype valable pour cette session seulement.": [
    "Anytype authorization is valid for this session only.",
    "Anytype-Berechtigung gilt nur für diese Sitzung."
  ],
  "Accès autorisé pour cette session seulement. Vous pouvez fermer cette fenêtre.": [
    "Access authorized for this session only. You can close this window.",
    "Zugriff nur für diese Sitzung erlaubt. Sie können dieses Fenster schließen."
  ],
  "Données de reprise Anytype": [
    "Anytype resume data",
    "Anytype-Fortsetzungsdaten"
  ],
  "Ce journal concerne tous les imports Anytype de ce profil, pas uniquement ce bilan.": [
    "This journal covers all Anytype imports in this profile, not just this report.",
    "Dieses Journal betrifft alle Anytype-Importe dieses Profils, nicht nur diesen Bericht."
  ],
  "Import incomplet ou incertain : gardez les données de reprise pour poursuivre sans recréer les éléments déjà importés.": [
    "Incomplete or uncertain import: keep resume data to continue without recreating previously imported items.",
    "Unvollständiger oder unklarer Import: Behalten Sie die Fortsetzungsdaten, um bereits importierte Elemente nicht erneut zu erstellen."
  ],
  "La suppression efface le journal et ses fichiers SQLite annexes. Les documents Anytwo, les bilans et les autorisations sont conservés. Un prochain import pourra créer des doublons.": [
    "Deletion removes the journal and its SQLite companion files. Anytwo documents, reports and authorizations are kept. A later import may create duplicates.",
    "Gelöscht werden das Journal und seine SQLite-Begleitdateien. Anytwo-Dokumente, Berichte und Berechtigungen bleiben erhalten. Ein späterer Import kann Duplikate erstellen."
  ],
  "Conservez ces données pour reprendre un import ou éviter les doublons lors des prochains imports.": [
    "Keep this data to resume an import or avoid duplicates in later imports.",
    "Behalten Sie diese Daten, um einen Import fortzusetzen oder Duplikate bei späteren Importen zu vermeiden."
  ],
  "Aucune donnée de reprise à supprimer.": [
    "No resume data to delete.",
    "Keine Fortsetzungsdaten zum Löschen vorhanden."
  ],
  "Nettoyage indisponible pendant un import.": [
    "Cleanup is unavailable during an import.",
    "Bereinigung während eines Imports nicht verfügbar."
  ],
  "Supprimer les données de reprise": [
    "Delete resume data",
    "Fortsetzungsdaten löschen"
  ],
  "Supprimer les données de reprise de tous les imports Anytype de ce profil ? Vous perdrez les correspondances utilisées pour reprendre et éviter les doublons. Les documents Anytwo, bilans et autorisations seront conservés.": [
    "Delete resume data for all Anytype imports in this profile? The mappings used to resume and prevent duplicates will be lost. Anytwo documents, reports and authorizations will be kept.",
    "Fortsetzungsdaten aller Anytype-Importe dieses Profils löschen? Die Zuordnungen zum Fortsetzen und Vermeiden von Duplikaten gehen verloren. Anytwo-Dokumente, Berichte und Berechtigungen bleiben erhalten."
  ],
  "Données de reprise supprimées. Les documents Anytwo, bilans et autorisations sont conservés.": [
    "Resume data deleted. Anytwo documents, reports and authorizations are kept.",
    "Fortsetzungsdaten gelöscht. Anytwo-Dokumente, Berichte und Berechtigungen bleiben erhalten."
  ],
  "Suppression refusée : fichier de reprise hors du profil actif.": [
    "Deletion refused: resume file is outside the active profile.",
    "Löschen verweigert: Fortsetzungsdatei liegt außerhalb des aktiven Profils."
  ],
  "Journal de reprise illisible ou non protégeable : aucune nouvelle copie créée.": [
    "Resume journal cannot be read or protected: no new copy created.",
    "Fortsetzungsjournal kann nicht gelesen oder geschützt werden: Keine neue Kopie erstellt."
  ],
  "Mémorisation sécurisée indisponible. Décochez la mémorisation pour utiliser la session seulement.": [
    "Secure storage unavailable. Disable remembering to use this session only.",
    "Sichere Speicherung nicht verfügbar. Deaktivieren Sie das Speichern, um nur diese Sitzung zu verwenden."
  ],
  "Choix de mémorisation invalide.": [
    "Invalid storage preference.",
    "Ungültige Speicheroption."
  ],
  "Suppression des données de reprise incomplète. Réessayez après avoir fermé les autres instances.": [
    "Resume data deletion incomplete. Close other instances and try again.",
    "Fortsetzungsdaten nicht vollständig gelöscht. Schließen Sie andere Instanzen und versuchen Sie es erneut."
  ]
});
  Object.assign(messages, {
  "Correspondances des propriétés": [
    "Property matching",
    "Eigenschaftszuordnung"
  ],
  "Les propriétés cochées seront réutilisées. Décochez une propriété pour en créer une nouvelle avec le suffixe (Anytype).": [
    "Checked properties will be reused. Uncheck a property to create a new one with the suffix (Anytype).",
    "Markierte Eigenschaften werden wiederverwendet. Entfernen Sie das Häkchen, um eine neue Eigenschaft mit dem Zusatz (Anytype) zu erstellen."
  ],
  "Les propriétés sans correspondance seront créées. Les correspondances déjà enregistrées pour une reprise sont conservées.": [
    "Properties without a match will be created. Mappings already saved for resuming are retained.",
    "Eigenschaften ohne Zuordnung werden erstellt. Bereits gespeicherte Zuordnungen für die Fortsetzung bleiben erhalten."
  ],
  "Tout réutiliser": [
    "Reuse all",
    "Alle wiederverwenden"
  ],
  "Tout créer séparément": [
    "Create all separately",
    "Alle separat erstellen"
  ],
  "Propriété Anytype": [
    "Anytype property",
    "Anytype-Eigenschaft"
  ],
  "Propriété Anytwo": [
    "Anytwo property",
    "Anytwo-Eigenschaft"
  ],
  "Réutiliser": [
    "Reuse",
    "Wiederverwenden"
  ],
  "Déjà associée": [
    "Already mapped",
    "Bereits zugeordnet"
  ],
  "Aucune": [
    "None",
    "Keine"
  ],
  "Création": [
    "Create new",
    "Neu erstellen"
  ],
  "Choisir une propriété": [
    "Choose a property",
    "Eigenschaft auswählen"
  ],
  "Plusieurs correspondances sont possibles : choisissez explicitement les propriétés à réutiliser. Chaque propriété Anytwo peut être associée à une seule propriété Anytype.": [
    "Several matches are possible: explicitly choose which properties to reuse. Each Anytwo property can be mapped to only one Anytype property.",
    "Mehrere Zuordnungen sind möglich: Wählen Sie ausdrücklich die wiederzuverwendenden Eigenschaften aus. Jede Anytwo-Eigenschaft kann nur einer Anytype-Eigenschaft zugeordnet werden."
  ],
  "Arrêter l’import": [
    "Stop import",
    "Import stoppen"
  ],
  "Valider les correspondances": [
    "Confirm mappings",
    "Zuordnungen bestätigen"
  ],
  "Choisissez une propriété Anytwo pour chaque case cochée.": [
    "Choose an Anytwo property for each checked row.",
    "Wählen Sie für jede markierte Zeile eine Anytwo-Eigenschaft."
  ],
  "Une propriété Anytwo ne peut pas recevoir deux propriétés Anytype distinctes.": [
    "An Anytwo property cannot receive two distinct Anytype properties.",
    "Eine Anytwo-Eigenschaft kann nicht zwei verschiedene Anytype-Eigenschaften aufnehmen."
  ],
  "Correspondances de propriétés invalides.": [
    "Invalid property mappings.",
    "Ungültige Eigenschaftszuordnungen."
  ],
  "Validez un choix pour chaque propriété de la collection.": [
    "Confirm a choice for each property in the collection.",
    "Bestätigen Sie eine Auswahl für jede Eigenschaft der Sammlung."
  ],
  "La propriété cible choisie ne correspond pas au nom et au type source.": [
    "The chosen target property does not match the source name and type.",
    "Die gewählte Zieleigenschaft entspricht nicht dem Namen und Typ der Quelle."
  ],
  "La propriété cible choisie a changé : vérifiez les correspondances avant de reprendre.": [
    "The chosen target property has changed: check mappings before resuming.",
    "Die gewählte Zieleigenschaft hat sich geändert: Prüfen Sie die Zuordnungen vor dem Fortsetzen."
  ],
  "Ce choix de propriétés n’est plus attendu.": [
    "This property choice is no longer pending.",
    "Diese Eigenschaftsauswahl wird nicht mehr erwartet."
  ],
  "Import en pause : validez les correspondances des propriétés.": [
    "Import paused: confirm property mappings.",
    "Import pausiert: Bestätigen Sie die Eigenschaftszuordnungen."
  ],
  "Texte": [
    "Text",
    "Text"
  ],
  "Texte long": [
    "Long text",
    "Langer Text"
  ],
  "Nombre": [
    "Number",
    "Zahl"
  ],
  "Date et heure": [
    "Date and time",
    "Datum und Uhrzeit"
  ],
  "Case à cocher": [
    "Checkbox",
    "Kontrollkästchen"
  ],
  "Select multiple": [
    "Multi-select",
    "Mehrfachauswahl"
  ],
  "Téléphone": [
    "Phone",
    "Telefon"
  ]
});
  Object.assign(messages,{"Recréer les chats (sans messages)": ["Recreate chats (without messages)", "Chats neu erstellen (ohne Nachrichten)"], "Créer les chats de l’espace source dans Anytwo, sans titre, icône ni historique des messages.": ["Create source-space chats in Anytwo without their source title, icon or message history.", "Chats des Quellbereichs in Anytwo ohne ursprünglichen Titel, Symbol oder Nachrichtenverlauf erstellen."], "Journal technique": ["Technical log", "Technisches Protokoll"], "Chaque import effectué enregistre un journal pour permettre la reprise.": ["Each import saves a journal so it can be resumed.", "Jeder Import speichert ein Protokoll, um ihn fortsetzen zu können."], "Supprimez-les pour repartir de zéro ou ne pas conserver le journal sur cet ordinateur.": ["Delete it to start over or avoid keeping the journal on this computer.", "Löschen Sie es, um neu zu beginnen oder das Protokoll nicht auf diesem Computer zu behalten."], "Supprimer toutes les données de reprise": ["Delete all resume data", "Alle Fortsetzungsdaten löschen"], "Supprimer les données du dernier import": ["Delete the last import’s resume data", "Fortsetzungsdaten des letzten Imports löschen"], "Supprimer les données de reprise du dernier import ? Les correspondances utilisées par d’autres imports seront conservées.": ["Delete the last import’s resume data? Mappings used by other imports will be kept.", "Fortsetzungsdaten des letzten Imports löschen? Von anderen Importen verwendete Zuordnungen bleiben erhalten."], "Données du dernier import supprimées. Les correspondances partagées ont été conservées.": ["Last import data deleted. Shared mappings were kept.", "Daten des letzten Imports gelöscht. Gemeinsame Zuordnungen bleiben erhalten."], "Le dernier import a changé : rechargez le bilan.": ["The last import has changed: reload the report.", "Der letzte Import hat sich geändert: Laden Sie den Bericht neu."], "Chat créé sans identifiant": ["Chat created without an identifier", "Chat ohne Kennung erstellt"], "Chat de l’espace source": ["Chat from the source space", "Chat des Quellbereichs"], "Chat recréé sans messages : titre et icône source non repris": ["Chat recreated without messages: source title and icon not retained", "Chat ohne Nachrichten neu erstellt: ursprünglicher Titel und Symbol nicht übernommen"], "Import interrompu : le bilan est partiel.": ["Import interrupted: this report is incomplete.", "Import unterbrochen: Dieser Bericht ist unvollständig."], "Déjà importés": ["Previously imported", "Bereits importiert"], "Déjà importé": ["Previously imported", "Bereits importiert"], "Erreurs": ["Errors", "Fehler"], "Par objet": ["By object", "Nach Objekt"], "Par incompatibilité": ["By incompatibility", "Nach Inkompatibilität"], "Type d’objet": ["Object type", "Objekttyp"], "Tous les types": ["All types", "Alle Typen"], "Rechercher un objet": ["Search objects", "Objekte suchen"], "Sans titre": ["Untitled", "Ohne Titel"], "Déjà présent : aucune nouvelle copie créée.": ["Already present: no new copy created.", "Bereits vorhanden: Keine neue Kopie erstellt."], "Aucune incompatibilité pour cette sélection.": ["No incompatibilities for this selection.", "Keine Inkompatibilitäten für diese Auswahl."], "Espace": ["Space", "Bereich"], "Vue dans la page": ["View in page", "Ansicht in Seite"], "Page liée depuis": ["Page linked from", "Seite verlinkt von"], "Template du type": ["Type template", "Vorlage des Typs"], "Sélection directe": ["Direct selection", "Direkte Auswahl"], "Reprise des liens": ["Resume links", "Verknüpfungen fortsetzen"], "Archive de chat": ["Chat archive", "Chatarchiv"], "Lien indirect": ["Indirect link", "Indirekter Link"], "Fichier joint": ["Attachment", "Anhang"]});
  Object.assign(templates,{"Restriction de relation non reproduite pour « {} » : types sans collection cible : {}": ["Relation restriction not reproduced for “{}”: types without a destination collection: {}", "Beziehungsbeschränkung für „{}“ nicht übernommen: Typen ohne Zielsammlung: {}"], "Icône de collection non reproduite : {}": ["Collection icon not reproduced: {}", "Sammlungssymbol nicht übernommen: {}"], "Bilan : {} objet(s)": ["Report: {} object(s)", "Bericht: {} Objekt(e)"]});
  Object.assign(messages,{"Chat cible non vérifiable après création":["Target chat cannot be verified after creation","Zielchat nach der Erstellung nicht überprüfbar"]});
  Object.assign(messages,{"Chats : création de chats natifs sans messages, titre ni icône source.":["Chats: create native chats without source messages, titles or icons.","Chats: native Chats ohne ursprüngliche Nachrichten, Titel oder Symbole erstellen."]});
  Object.assign(messages,{"Chats : messages, titre et icône source non repris":["Chats: source messages, titles and icons not retained","Chats: ursprüngliche Nachrichten, Titel und Symbole nicht übernommen"]});
  Object.assign(messages,{"Voir le détail :":["View details:","Details anzeigen:"]});
  Object.assign(messages,{"Créer les chats de l’espace source dans Anytwo. Les titres, icônes et historique ne peuvent être importés et un seul chat est possible par espace.": ["Create source-space chats in Anytwo. Titles, icons and history cannot be imported, and only one chat is possible per space.", "Chats des Quellbereichs in Anytwo erstellen. Titel, Symbole und Verlauf können nicht importiert werden; pro Bereich ist nur ein Chat möglich."], "Imports précédents": ["Previous imports", "Frühere Importe"], "Données temporaires de lecture Notion pour cette session. Leur suppression ne supprime pas les documents importés.": ["Temporary Notion read data for this session. Deleting it does not delete imported documents.", "Temporäre Notion-Lesedaten dieser Sitzung. Das Löschen entfernt keine importierten Dokumente."], "Les données enregistrées permettent de reprendre les imports et d’éviter les doublons. Leur suppression ne supprime pas les documents importés.": ["Saved data lets you resume imports and avoid duplicates. Deleting it does not delete imported documents.", "Gespeicherte Daten ermöglichen die Fortsetzung und vermeiden Duplikate. Das Löschen entfernt keine importierten Dokumente."], "Supprimer toutes les données d’import": ["Delete all import data", "Alle Importdaten löschen"], "Supprimer les données d’import concernées": ["Delete matching import data", "Betroffene Importdaten löschen"], "Supprimer ces données locales d’import ? Les documents dans Anytwo seront conservés.": ["Delete this local import data? Anytwo documents will be kept.", "Diese lokalen Importdaten löschen? Anytwo-Dokumente bleiben erhalten."]});
  Object.assign(messages,{"L’icône de l’espace cible n’a pas pu être confirmée.":["The destination space icon could not be verified.","Das Symbol des Zielbereichs konnte nicht bestätigt werden."]});
  const templateRules=Object.entries(templates).map(([fr,pair])=>({
    rx:new RegExp('^'+fr.split('{}').map(part=>part.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('([\\s\\S]*?)')+'$'),
    en:pair[0],de:pair[1]}));
  function template(source,into){
    for(const rule of templateRules){
      const found=source.match(rule.rx);
      if(!found)continue;
      let index=0;
      return (into==='en'?rule.en:rule.de).replace(/\{\}/g,()=>found[++index]??'');
    }
    return null;
  }
  function translate(source, into=lang){
    if(into==='fr'||typeof source!=='string')return source;
    if(Object.prototype.hasOwnProperty.call(messages,source))return messages[source][into==='en'?0:1];
    // Markup often carries a non-breaking space; dictionaries use a plain one.
    if(source.includes('\u00a0')){
      const flat=source.replace(/\u00a0/g,' ');
      if(Object.prototype.hasOwnProperty.call(messages,flat))return messages[flat][into==='en'?0:1];
    }
    // Only application-owned diagnostic wrappers recurse. Names and IDs in
    // ordinary templates remain verbatim, even when they resemble a UI label.
    const wrapper=source.match(/^(Contenu non reproduit : |Erreur générale : |Erreur : |Vue non convertie : |Vue active non convertible : |Vue inline non convertie : |Vue de collection non convertie : |Impossible de démarrer : |Impossible de valider : |Lecture de la source impossible : )([\s\S]+)$/);
    if(wrapper){
      const marker='\u0001';let shell=template(wrapper[1]+marker,into);
      if(shell===null)for(const [rx,formatter] of params){const found=(wrapper[1]+marker).match(rx);if(found){shell=formatter(...found.slice(1),into);break;}}
      if(shell!==null)return shell.replace(marker,translate(wrapper[2],into));
      if(wrapper[1]==='! ')return '! '+translate(wrapper[2],into);
    }
    if(/^\d+ s · /.test(source))return source.split(' · ').map(part=>translate(part,into)).join(' · ');
    if(source.startsWith('Requêtes : ')){
      const labels={pages:['pages','Seiten'],blocs:['blocks','Blöcke'],propriétés:['properties','Eigenschaften'],bases:['databases','Datenbanken'],schémas:['schemas','Schemata'],vues:['views','Ansichten']};
      const detail=source.slice(11).replace(/(^|, )(pages|blocs|propriétés|bases|schémas|vues)( : \d+)/g,(_,sep,label,count)=>sep+labels[label][into==='en'?0:1]+count);
      return (into==='en'?'Requests: ':'Anfragen: ')+detail;
    }
    const fromTemplate=template(source,into);
    if(fromTemplate!==null)return fromTemplate;
    for(const [rx,formatter] of params){const found=source.match(rx);if(found)return formatter(...found.slice(1),into);}
    return source;
  }
  function ignored(el){
    // Source data (object names, server diagnostics) must never be rewritten.
    return !!el.closest('#source-space, #selected-name, #custom-space, #custom-collection, .item-name, .source-text, .type-map-head strong, .item-count, .log-arrow');
  }
  function transformText(node){
    const parent=node.parentElement;if(!parent || ignored(parent)||['SCRIPT','STYLE','TEXTAREA'].includes(parent.tagName))return;
    const current=node.nodeValue; if(!current||!current.trim())return;
    const old=originals.get(node);
    const source=old&&(current===old.last || current===old.source)?old.source:current;
    const m=source.match(/^(\s*)([\s\S]*?)(\s*)$/),translated=translate(m[2]);
    const result=m[1]+translated+m[3];originals.set(node,{source,last:result});
    if(result!==current)node.nodeValue=result;
  }
  function ignoredAttr(el){
    // Labels stay translatable on containers whose text is source data.
    return !!el.closest('.source-text');
  }
  function transformAttr(el,attribute){
    if(ignoredAttr(el))return;
    const current=el.getAttribute(attribute);if(!current)return;
    let map=attrs.get(el);if(!map){map={};attrs.set(el,map);}
    const old=map[attribute],source=old && (current===old.last||current===old.source)?old.source:current;
    const target=translate(source);map[attribute]={source,last:target};
    if(target!==current)el.setAttribute(attribute,target);
  }
  function process(root){
    if(!root)return;
    if(root.nodeType===3){transformText(root);return;}
    if(root.nodeType!==1 && root.nodeType!==9)return;
    if(root.nodeType===1){for(const attr of ['title','placeholder','aria-label'])if(root.hasAttribute(attr))transformAttr(root,attr);}
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const child=walker.currentNode;
      if(child.nodeType===3)transformText(child);
      else if(child.nodeType===1)for(const attr of ['title','placeholder','aria-label'])if(child.hasAttribute(attr))transformAttr(child,attr);
    }
  }
  function setLanguage(next){
    if(!['fr','en','de'].includes(next))return;
    lang=next;try{localStorage.setItem(STORAGE_KEY,next);}catch(e){}
    document.documentElement.lang=next;
    for(const box of document.querySelectorAll('[data-language-choice]'))box.value=next;
    process(document);
    document.dispatchEvent(new CustomEvent('any2any:language',{detail:{language:next}}));
  }
  function init(){
    for(const box of document.querySelectorAll('[data-language-choice]')){
      box.value=lang;box.addEventListener('change',()=>setLanguage(box.value));
    }
    setLanguage(lang);
    const observer=new MutationObserver(records=>{
      for(const r of records){
        if(r.type==='characterData')transformText(r.target);
        else if(r.type==='attributes')transformAttr(r.target,r.attributeName);
        else for(const n of r.addedNodes)process(n);
      }
    });
    observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label']});
  }
  global.Any2AnyI18n={t:translate,setLanguage,getLanguage:()=>lang,init,messages};
  if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();}
})(typeof window!=='undefined'?window:globalThis);
