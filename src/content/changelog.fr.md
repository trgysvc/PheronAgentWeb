# Journal des modifications

Tous les changements notables apportés à ce projet sont documentés dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), et ce projet adhère au [Versionnage sémantique](https://semver.org/spec/v2.0.0.html).

## [1.1.2] - 2026-12-30

### Ajouté
- **Tableaux de Bord HTML Interactifs Hors Ligne (`dashboard_builder`)** — Tableaux de bord autonomes avec grilles KPI, tableaux triables, graphiques SVG et aperçu en direct dans le chat.
- **Dictée Vocale & Coach Multilingue** — Dictée sur appareil depuis la barre de saisie avec sélecteur rapide 5 langues (`TR`, `EN`, `DE`, `FR`, `ES`) et vitesses TTS (`0.8×`, `1.0×`, `1.15×`).
- **Liens de Fichiers Cliquables & Cartes d'Action** — Chaque fichier créé inclut un lien cliquable et une carte **Ouvrir / Afficher dans le Finder**.
- **Montage Vidéo Headless & Transcription Locale** — `video_processor` (FFmpeg / VideoToolbox / Apple Vision, `yt-dlp`) et `media_transcribe` (Whisper / Apple Speech local avec export `.srt`, `.vtt`, `.ass`).
- **32 Packs d'Expertise & System Design** — Étendu à **32 packs** : **Design Graphique**, **Three.js & WebGL 3D**, **Motion 2D & Manim**, **Tuteur de Langues** (CECR A1–C2), **Ingénierie Jeu Vidéo** (Godot 4, Unity 6, Unreal 5.9) et **Coach Fitness** (programmes maison/salle, RPE/RIR, alternatives sans matériel, suivi HTML5).
- **96 Outils Natifs : Unity 6 MCP, ArchiCAD BIM & Apps par Défaut** — Ajout de `unity_engine_tool`, `archicad_bim_tool`, support **Unreal Engine 5.9**, gestion des apps par défaut macOS et blocs Blender 5.2 Cycles.

### Corrigé
- **Barre Latérale, Crash Microphone & Stabilité** — Correction du changement de conversation, clés de confidentialité micro/voix, boucles de répétition et libellés d'étapes en échec.
- **Routage d’outils, intégrité des documents et finitions UI** — Correction du verrouillage de langue cible du Tuteur de langues, des retours à la ligne doublement échappés dans `write_file`, des libellés prématurés d’étape terminée, du comptage réel des outils actifs/totaux dans la barre des menus et Analytics, de la sélection/copie complète des réponses, du calcul mathématique local instantané en langage naturel et de la disposition Réglages → AI.

## [1.1.1] - 2026-12-15

### Ajouté
- **Pheron Agent Remote pour iPhone (iOS 26)** — Application compagnon Wi-Fi local avec appairage QR (TLS 1.3 + Secure Enclave), miroir de chat/approbations, suivi des tâches, Local Push et support EN/TR.
- **26 packs d'expertise intégrés et 7 profils de rôle** — Guides chargés à la demande dans 9 disciplines (0 token supplémentaire dans les chats ordinaires), avec recherche, filtres, aperçu et sélection lors de l'Onboarding.
- **Import/export `agentskills.io` & `.skillsbundle`** — Inspection préalable de sécurité, symlinks et scripts dans **Settings → AI → Skills Options…**, preuves **Origin & Impact**, alerte **Broad scope**, **Undo** et **Disable / Enable / Delete / Export…**.
- **Intégrations Xcode 27.3** — Flux String Catalog (`.xcstrings`) via `xcode_mcp_tool`, débogueur officiel `xcrun lldb-mcp` (`lldb_mcp_tool`), **Import from Xcode…** (`xcrun agent skills export`) et indexation locale CoreSpotlight / App Intents 27.3.
- **Vérification intelligente des enregistrements (Record Verification)** — Le modèle local vérifie les rappels Mail, Notes et WhatsApp avant affichage, avec calibration automatique (20 cas) ou **Verify Now**.
- **Polar.sh MCP (`polar_tool`) et 108 outils** — Serveur MCP distant officiel Polar.sh (OAuth Production et Sandbox) ; 32 services et 108 outils au total.
- **Localisation hybride (`get_current_location`)** — Ville/quartier en lecture seule (jamais de coordonnées brutes) pour les requêtes locales.
- **Guides intégrés et documents légaux en turc** — Guides complets utilisateur et réglages (EN/TR) et documents légaux turcs.

### Amélioré
- **Réglages simplifiés en 11 onglets et Apple HIG** — **Automations** et **Timeline** regroupés dans **Settings → Advanced**, gestion des compétences dans **Settings → AI → Skills Options…** et fenêtre Cost harmonisée.
- **Inférence 100 % locale** — Suppression du routage cloud (OpenRouter).
- **Apprentissage en arrière-plan plus sûr** — Les clés manquantes, services hors ligne et refus d'approbation ne sont jamais appris comme règles.

### Corrigé
- **Crash `SIGSEGV` dans `AccessibilityTool`** — Les requêtes sur la fenêtre de Pheron Agent s'exécutent désormais sur le thread principal avec budget borné.
- **Déduplication de `browser_snapshot`** — Les inspections en direct ne sont plus bloquées après un clic ou un rechargement.
- **Barre de menus au lancement** — Active immédiatement sans changer d'application.
- **Routage, parseur et statuts** — Meilleur routage pour les packs/prompts design, préservation des balises HTML/JSX/Swift, libellés d'échec clairs et horodatages en direct.
- **Notes, images, titres web et packs d’expertise** — Lister les notes n’échoue plus sur une erreur AppleScript ; le texte, les chiffres et les codes des images sont lus exactement grâce à la reconnaissance de texte sur l’appareil ; les questions sur les titres sont traitées depuis la page déjà ouverte ; les tâches des packs d’expertise vont au bon spécialiste, livrent un document complet avec des espaces réservés au lieu d’un titre ou de questions, et se terminent dès que le document est enregistré.

## [1.1.0] - 2026-12-08

### Ajouté
- **Agent de rapports** — Les rapports suivent désormais un processus de recherche fixe : plusieurs moteurs de recherche, des pages réellement lues, un registre de preuves, et chaque phrase est rédigée à partir d'une source citée puis vérifiée avant la livraison. Les sources officielles sont vérifiées via Wikidata, vous pouvez d'abord approuver le plan de recherche (Réglages > General > Reports), et un rapport interrompu livre quand même les sections déjà rédigées.
- **Analyse mensuelle des tâches et des coûts** — Réglages > Coût affiche un résumé mensuel et un rapport à trois onglets (Tâches par catégorie, Efficacité et mesure, Canaux, modèles et jours) avec la consommation d'énergie mesurée à votre propre tarif, ainsi qu'un export Markdown. L'agent répond à « combien a coûté ce mois-ci ? » avec le nouvel outil `monthly_cost_report`.
- **Vision dans le modèle principal** — Les modèles dotés d'une tour de vision (Qwen3.5/3.6/3.8, Gemma 3/4, Ministral 3, Devstral Small) se chargent avec la prise en charge des images et répondent eux-mêmes aux questions sur les images, sans second modèle en mémoire — y compris Qwen3.5 9B sur les Mac de 16 Go.
- **Infrastructure LLM et catalogue** — MLX mis à jour vers mlx-swift 0.33.0 / mlx-swift-lm 3.33.0 ; les modèles se chargent tels que publiés, avec les réglages d'échantillonnage de leur éditeur, et le moteur décide si un modèle peut tourner avant tout téléchargement. Nouveaux : Qwen3.8 27B, NVIDIA Nemotron 3.5 Lightning 30B-A3B, LFM2.5 24B-A2B, Qwen3.5 4B 3D-Coder et MiniCPM5 2B.
- **Mémoire auto-apprenante** — L'apprentissage en arrière-plan attend 45 secondes d'inactivité, les compétences apprises sont validées avant l'enregistrement, chaque mise à jour conserve la version précédente, et les compétences défaillantes sont réparées ou retirées automatiquement.
- **Montage audio sans interface (`audio_processor`)** — Réduction de bruit, normalisation, découpe, fondus, égaliseur, compresseur, tempo, hauteur et suppression des silences via FFmpeg, sans ouvrir d'éditeur audio, plus un moteur complet et non destructif de balises ID3v2.3/2.4.
- **Intégrations Adobe et CAO** — Adobe Creativity (Cloud OAuth), Adobe Desktop Suite, Autodesk APS et un moteur AutoCAD / DXF local avec export SVG.
- **Hub de connexions et MCP Dual-Era** — Test de connexion pour les 31 services, un bouton vers la page des clés ou le portail développeur partout où une clé ou une app est nécessaire, et copie de la Redirect URI en un clic ; les connexions MCP négocient d'abord le protocole 2026-07-28 avec repli automatique. 105 outils au total.
- **Exporter un diagnostic anonyme** (Réglages > Confidentialité) — Un paquet d'assistance nettoyé, sans historique de discussion, chemins, e-mails ni jetons.
- **Vue d'activité en direct et menu Fenêtre** — Une tâche en cours affiche une carte repliable avec chaque étape, un aperçu en direct du raisonnement et de vrais chiffres de cache et de vitesse ; l'app gagne un menu Fenêtre standard (Réduire, Zoom, Chat ⌘0, Tout ramener au premier plan) et Fermer ⌘W.
- **Approuver une fois, Toujours approuver ou Annuler** — Les actions à haut risque affichent des boutons sous la carte d'approbation (dans l'app « Approve Once », « Always Approve », « Cancel »). « Always Approve » conserve l'approbation pour ce type d'action ; Réglages > Security indique combien sont conservées et Manage… les liste pour en supprimer.
- **Réponses de localisation** — « Où suis-je ? » reçoit une réponse issue du service de localisation de ce Mac lorsque l'autorisation de localisation est accordée (Réglages > Permissions), dans la langue de la question.
- **Sauvegardes de fichiers** — Avant d'écraser un fichier, l'agent en garde une copie dans le dossier propre à l'app ; Réglages > General > File Backups fixe l'espace qu'elles peuvent occuper.
- **OrbStack (`orbstack_control`)** — Conteneurs, projets Docker Compose et machines Linux. Exécuter des conteneurs ou des commandes, donner à une machine Linux l'accès aux fichiers et supprimer demandent confirmation.
- **Grands modèles MoE pour Mac de 96 à 512 Go** — Qwen3.5 397B-A17B et 122B-A10B (texte + images), Qwen3-Coder 480B-A35B, Qwen3 235B-A22B 2507 Instruct/Thinking, Qwen3-Next 80B-A3B Instruct/Thinking, Qwen3-Coder-Next, GLM-4.7, GLM-4.5-Air et Nemotron 3 Super, avec des variantes 6 et 8 bits. Ils ne sont installés que si vous les choisissez dans le Model Hub ; la configuration initiale télécharge au plus 20 Go.
- **Clés de recherche web** — Serper et Brave ont leurs propres cartes dans le MCP Hub, avec un bouton Get API Key et un test de clé en direct.
- **Licences** — Une licence fonctionne sur un Mac (déplacez-la avec Réglages > Profile > Deactivate on This Mac…), chaque tâche vérifie la licence et l'app fonctionne hors ligne jusqu'à 7 jours.

### Corrigé
- **Stabilité de la fenêtre de discussion** — Les conversations restent séparées (une tâche en cours n'apparaît plus dans une autre discussion), les réponses s'affichent une seule fois et dans l'ordre, et une tâche terminée ne se conclut plus par l'erreur « planning loop ».
- **Copier-coller** — ⌘C, ⌘V, ⌘X, ⌘A et ⌘Z fonctionnent de nouveau dans toutes les fenêtres ; le menu Édition est de retour.
- **Audacity** — Audacity 4 (sans prise en charge des scripts) n'est plus lancé ; vous êtes orienté vers Audacity 3.7.x ou `audio_processor`, et une commande non exécutée n'est plus signalée comme terminée.
- **Confirmation d'envoi** — Les messages Apple Mail et Lark demandent désormais une confirmation avant l'envoi, comme tous les autres outils de messagerie.
- **Cartes d'approbation** — Détails lisibles, affichées une seule fois, avec le vrai service (WhatsApp ou iMessage) et le destinataire ; aucune carte pour un service non connecté, et une action approuvée qui échoue n'est plus redemandée ni signalée comme « terminée ».
- **Enregistrement en mémoire** — Les demandes en turc « …hatırla » sont réellement enregistrées, et le comportement de l'assistant n'est plus enregistré comme votre préférence.
- **Durée des connexions** — Instagram n'expire plus après 60 jours, les jetons Slack se renouvellent correctement et Stripe se connecte au serveur hébergé par Stripe.
- **Serveurs MCP en cours de tâche** — Le navigateur et les autres serveurs MCP ne sont plus arrêtés 15 à 30 secondes après leur démarrage, au milieu d'une tâche.
- **Démarrage du moteur et vision** — La première requête après le lancement attend le modèle au lieu d'échouer avec « Engine not primed », et les modèles de vision Qwen3.5 n'échouent plus après la première réponse.
- **Vitesse** — Les instructions fixes de l'agent sont mises en cache entre les tâches : les tâches répétées répondent environ deux fois plus vite et les étapes suivantes d'une tâche en plusieurs étapes prennent quelques secondes.
- **Sécurité renforcée** — Le texte que l'agent insère dans des commandes AppleScript, JavaScript, Python ou shell est échappé et ne peut jamais s'exécuter comme du code. Écrire dans GitHub, Notion, Linear, Jira, Zapier, Sentry, Postgres ou Kit, supprimer un dossier et cliquer sur des sites sociaux pendant un plan en plusieurs étapes demandent une approbation ; les identifiants X et LinkedIn sont vérifiés, une publication ne peut plus joindre un fichier local ni une adresse du réseau local, et les serveurs MCP tournent en versions fixes.
- **API locale** — Les requêtes exigent le jeton que l'app écrit au démarrage (la ligne de commande `pheron` le lit), et une approbation envoyée par l'API locale n'est pas acceptée.
- **Confidentialité** — Les journaux de connexion ne contiennent plus de jetons ni d'adresses e-mail, et la télémétrie utilise un identifiant d'installation aléatoire.
- **Fiabilité** — Une demande d'autorisation de dossier en attente ne fige plus l'app, les automatisations ne perdent plus d'exécutions, et Audacity refuse un fichier d'entrée manquant et vérifie qu'un export existe réellement.
- **Rapports et fichiers** — Demander d'écrire un fichier comme « rapor.md » ne lance plus un rapport de recherche web, et un rapport demandé « sur le Bureau » y est enregistré.

## [1.0.7] - 2026-09-19

### Ajouté
- **Intégration Xcode/Simulator** — Se connecte au serveur MCP officiel d'Apple, intégré à Xcode : compilez/testez/lisez/écrivez un projet Xcode ou Swift Package, et pilotez un vrai Simulator (toucher/taper/glisser, boutons matériels) de bout en bout — aucune dépendance tierce.
- **Intégration TikTok** — Connexion « apportez votre propre application » (Réglages > Connexions > TikTok) : publiez une vidéo ou un carrousel de photos directement, ou envoyez-le comme brouillon dans votre propre boîte de réception TikTok. Lit aussi votre profil/infos créateur, votre liste de vidéos et l'état de traitement d'une publication.
- **X (Twitter) — Favoris, abonnements, sourdine, blocage, listes et messages directs** — Au-delà de publier/supprimer/aimer/retweeter : ajout des favoris, suivre/ne plus suivre, mettre en sourdine/bloquer, masquer une réponse, citer une publication, sondages, gestion de vos propres listes, et envoi/lecture de messages directs.
- **LinkedIn — Repartage, articles, multi-images, sondages et documents** — Repartagez la publication de quelqu'un d'autre, partagez un lien avec titre/description, publiez jusqu'à 20 images, créez un sondage, joignez un document (PDF/PPT/DOC), ajoutez un bouton d'appel à l'action, et modifiez le texte d'une publication déjà publiée.
- **Facebook — Gestion de page et albums photo** — Mettez à jour le profil de votre page, créez et alimentez des albums photo, plus des statistiques par publication et une ventilation complète des réactions.
- **Instagram — Modération des commentaires** — Masquez/affichez un commentaire sur votre propre publication sans le supprimer, plus la lecture de votre profil et de vos médias récents.
- **Archive des conversations** (Réglages > Données et confidentialité) — Recherche opt-in, sur l'appareil, dans vos anciennes conversations iMessage/SMS, WhatsApp et Mail. Rien n'est envoyé dans le cloud ; le texte brut des messages n'est jamais stocké, seuls des résumés par sujet chiffrés au repos le sont.
- **Jira, Slack, Notion et Zapier — désormais entièrement testés en conditions réelles et fonctionnels**, chacun avec un flux de connexion plus simple ou plus fiable.
- **Hooks** — Exécutez automatiquement une tâche de suivi dès qu'un appel d'outil spécifique réussit.

### Corrigé
- **Dates d'échéance des rappels** — Un rappel créé avec une date/heure pouvait être enregistré silencieusement sans date d'échéance ; corrigé.
- **Expiration des jetons Instagram et Facebook** — Les deux connexions pouvaient cesser de fonctionner silencieusement environ une heure après la connexion, le jeton de courte durée n'étant jamais échangé contre le vrai jeton de ~60 jours ; corrigé — reconnectez-vous une fois pour appliquer le correctif.
- **Fiabilité de l'OAuth TikTok** — Trois causes distinctes d'une erreur générique « scope »/« malformed request », toutes corrigées.
- **Connexion Notion** — Trois problèmes distincts rendaient la connexion à Notion totalement impossible (mauvais serveur OAuth, enregistrement manuel au lieu d'automatique, mauvais encodage de requête) ; corrigé — se connecter n'est plus qu'un simple clic sur « Se connecter via OAuth ».
- **Mauvais routage des statistiques de réseaux sociaux** — Demander les statistiques de « performance » d'une page Facebook ou Instagram pouvait être répondu avec la télémétrie CPU/RAM du Mac lui-même ; corrigé.
- **Désambiguïsation des outils X** — Les cinq outils X pouvaient être confondus entre eux sur une seule requête ; chaque requête est désormais résolue vers l'outil qui correspond réellement.
- **Rappel de conversations et de compétences** — Des questions comme « qu'ai-je discuté avec X » pouvaient être répondues à partir de l'imagination du modèle plutôt que de vos données réelles ; corrigé.
- **Scintillement de la disponibilité des connexions** — Une intégration connectée pouvait brièvement disparaître sous forte charge système même après avoir été confirmée fonctionnelle ; un résultat confirmé est désormais fait confiance beaucoup plus longtemps.
- **Fiabilité de la recherche web** — La recherche est désormais une chaîne de secours à 5 niveaux (Serper → Brave → DuckDuckGo → Google → Safari) qui bascule réellement au niveau suivant en cas d'échec plutôt que de s'arrêter net ; une requête ambiguë d'un seul mot (ex. « Swift 6 ») est désormais désambiguïsée automatiquement ; et le niveau de secours Safari ne touche ni ne ferme plus aucune de vos propres fenêtres Safari déjà ouvertes.
- **Délai d'expiration lors d'une analyse audio longue** — Une analyse `music_dna` très longue sur un gros fichier pouvait être interrompue en cours de route par une limite de sécurité qui ne vérifiait pas si elle progressait encore ; corrigé.
- **Fiabilité de Jira** — Correction d'une boucle de nouvelles tentatives infinie sur certaines requêtes, et d'un changement de statut réussi qui pouvait quand même être signalé comme « échoué ».
- **Boucle de nouvelles tentatives de Sentry** — Correction du blocage dans une boucle infinie quand Sentry n'était pas encore connecté — cela n'est désormais signalé qu'une seule fois.
- **Cohérence du routage des intégrations** — Les requêtes mentionnant Jira, Sentry, Linear, Slack ou Postgres sont désormais routées de manière cohérente.
- **Mauvaise supposition de nom d'action** — Jira, Linear et Slack pouvaient chacun deviner dès la première tentative un nom d'action plausible mais inexistant ; chacun utilise désormais la véritable action confirmée pour les opérations courantes.
- **Faux positif de citation fabriquée** — Un lien réel correctement cité pouvait quand même être rejeté comme source fabriquée à cause d'un saut de ligne intégré qui corrompait la comparaison ; corrigé.
- **Échec de démarrage de Postgres** — Correction d'une incompatibilité de dépendance d'un paquet amont qui pouvait empêcher totalement une connexion Postgres de démarrer.
- **Valeur par défaut des analyses** — Les analyses d'utilisation anonymes sont désormais réellement désactivées par défaut, conformément à ce que Réglages > Confidentialité a toujours indiqué.
- **Service en arrière-plan d'Xcode** — L'application pouvait silencieusement lancer le service de développement en arrière-plan propre à Xcode à chaque démarrage (visible sous la forme d'une icône de marteau apparaissant d'elle-même dans la barre de menu), même sans jamais toucher à l'automatisation Xcode ; il ne démarre désormais qu'au moment où vous le demandez réellement.
- **Fuite de ressources (suivi énergétique et cache KV)** — Le suivi de la consommation d'énergie et le cache KV du modèle local pouvaient ne pas être libérés/vidés si une tâche se terminait en erreur en cours de route, au lieu de seulement à une fin propre ; corrigé sur les trois emplacements concernés grâce au nouveau support `defer` asynchrone de Swift 6.4.

## [1.0.6] - 2026-08-01

### Ajouté
- **Intégration Lark Suite** — Relie le serveur MCP officiel de Lark/Feishu pour la messagerie, les discussions, le calendrier, Base, les documents et les tâches via une connexion « apportez votre propre application ».
- **Intégration LemonSqueezy** — Pont REST direct pour gérer les commandes, les clients, les abonnements, les réductions et les clés de licence.
- **Intégration Kit (ConvertKit)** — Pont REST direct pour gérer les abonnés, les diffusions, les séquences et les tags.
- **Prise en charge de la déconnexion MCP Hub** — Chaque service connecté dispose désormais d'un moyen en un clic pour effacer ses identifiants et se déconnecter.
- **Intégration Audacity** — Contrôlez une instance Audacity en cours d'exécution directement via son propre protocole de script pour l'édition audio et les effets.
- **Notes, Rappels Apple et export Office** — Prise en charge native de Notes/Rappels, export réel Excel/PowerPoint/Word depuis Numbers/Keynote/Pages, et suppression d'arrière-plan sur l'appareil.

### Corrigé
- **Fiabilité de la recherche web et des citations** — Correction d'une série de problèmes de réponses de recherche, notamment des résultats de recherche perdus, de faux rejets de « réponse incomplète » et des citations mal signalées.
- **Découvrabilité des nouveaux outils** — Notes, Rappels, suppression d'arrière-plan et les outils de documents Office sont désormais correctement accessibles pour des demandes simples.
- **Achèvement des tâches en plusieurs étapes** — Correction des cas où l'agent pouvait décrire une prochaine étape sans l'exécuter, ou marquer un rapport comme terminé sans l'avoir rédigé.
- **Fiabilité de la mémoire et du rappel** — Les demandes « souviens-toi de ça » sont désormais enregistrées de manière fiable au lieu de ne rien faire silencieusement.
- **Logique de nouvelle tentative d'outil plus sûre** — Un outil désactivé après des échecs répétés récupère désormais automatiquement, et les restrictions permanentes sont signalées immédiatement plutôt que retentées.
- **Précision des dates du calendrier** — Correction d'un bug où les événements pouvaient être enregistrés silencieusement avec une date incorrecte.
- **Corrections d'intégration Stripe et Git** — Correction de l'ensemble d'actions de Stripe après un changement en amont, et stabilisation de l'intégration Git MCP.
- **Sécurité des opérations sur fichiers et dossiers** — Correction de cas limites dans les vérifications de permissions de chemin et le comportement de déplacement/copie de dossiers.
- **Fiabilité générale** — Corrections mineures concernant la livraison de télémétrie, l'automatisation du navigateur, les budgets de délai d'expiration et la détection de charge système.

## [1.0.5] - 2026-07-24

### Corrigé
- **Sécurité des citations de sources** — Correction d'un problème où l'agent pouvait citer des URL sources, dates ou numéros de version inexistants, en déplaçant les vérifications de sécurité des citations vers le chemin d'exécution actif.
- **Exécution des demandes composées** — Correction d'un problème où les demandes composées en plusieurs parties (par ex. demander la télémétrie et la version du système en même temps) pouvaient ne renvoyer qu'une réponse partielle, en imposant les appels d'outils manquants.
- **Sécurité de la redirection de sortie shell** — Empêché les redirections shell simples vers un seul fichier (`command > file`) de contourner la protection binaire et les vérifications de sécurité d'écriture.
- **Détection de bots et filtrage CAPTCHA** — La recherche web détecte et filtre désormais les pages CAPTCHA/de vérification anti-bot des moteurs de recherche pour empêcher le raisonnement d'être influencé par ce texte.
- **Stabilisation JS de la recherche Google** — Amélioration de la récupération des résultats de recherche Google en attendant la fin du rendu JavaScript côté client.
- **Robustesse du repli Safari** — Ouvre réellement des onglets Safari visibles pour le repli de recherche, avec des indications de permission claires si nécessaire.
- **Concurrence biométrique et Trousseau** — Correction de la gestion du délai d'expiration de Touch ID et déblocage des lectures du Trousseau en arrière-plan qui bloquaient les vérifications de disponibilité des outils.
- **Limites de nouvelle tentative du daemon** — Empêché les connexions de daemon en arrière-plan échouées de se retenter indéfiniment.

### Ajouté
- **Recherche de sources faisant autorité** — L'agent priorise désormais les données officielles du projet, les spécifications structurées et la documentation directe plutôt que les extraits de recherche tiers.
- **Ensembles d'outils GitHub étendus** — Ajout de l'accès à GitHub Actions, à la sécurité du code, à Dependabot, aux discussions, aux avis, aux gists, aux projets, aux labels et aux notifications.

## [1.0.4] - 2026-07-06

### Ajouté
- **Ponts d'outils MCP** — Pheron Agent s'intègre désormais avec des serveurs Model Context Protocol (MCP) externes, notamment Git, l'automatisation de navigateur Playwright, la recherche web Perplexity, Stripe, GitHub, Notion, Unreal Engine et Zapier.
- **MCP Hub et connexions** — Ajout d'un assistant dédié en grille de cartes dans Réglages > Connexions pour configurer, enregistrer et tester facilement les identifiants des connexions d'outils externes.
- **Recommandations contextuelles** — L'agent suggère désormais de connecter les intégrations manquantes dans Réglages > Connexions lorsqu'une tâche nécessite un outil protégé par des identifiants.
- **Raisonnement unifié écran et accessibilité** — Enchaînement des descriptions de capture d'écran, de l'OCR et de l'analyse de l'arbre d'accessibilité (AX) pour des actions liées au navigateur/écran plus cohérentes et fiables.
- **Profil utilisateur local** — Les préférences découvertes par l'agent et les informations d'identité de l'utilisateur sont désormais enregistrées dans un profil Markdown lisible (`UserProfile.md`).
- **Refonte de l'onglet Performance** — Fusion des onglets Santé et Analytique sous Réglages en un seul onglet avec des graphiques de tendance en temps réel de l'utilisation du CPU, de la mémoire et de la vitesse.
- **Prise en charge de la télémétrie disque** — Les rapports de télémétrie incluent désormais l'espace libre du volume de démarrage en plus des statistiques CPU et mémoire.

### Corrigé
- **Contexte de conversation multi-tours** — Correction de la perte de contexte entre des tours consécutifs dans le même fil de conversation, garantissant que l'agent se souvienne du contexte immédiat.
- **Limites de contexte du modèle** — Correction de problèmes de mise à l'échelle du budget de contexte du modèle local qui restreignaient artificiellement les fenêtres de tokens utilisables sur les systèmes disposant de plus de RAM.
- **Corrections de boucles de mémoire** — Résolution d'un déclencheur de boucle d'appel d'outil lors de la recherche de détails de rappel utilisateur (par ex. « te souviens-tu de mon nom ? »).
- **Stabilité du Trousseau et de l'authentification** — Correction des rappels de flux OAuth pour Notion/Zapier et restauration des entrées de Trousseau supprimées lors des exécutions de tests locaux.
- **Performance lors du changement de tâche** — Arrêt immédiat des processus en arrière-plan et des exécutions de commandes en cas d'expiration du délai ou d'annulation de tâche, afin d'éviter les fuites de CPU.
- **Routage des prépositions de commande en turc** — Correction d'un bug de routage incorrect où les invites en turc contenant « üzerinden » (via) étaient envoyées à tort vers le chemin mathématique/calcul.

## [1.0.3] - 2026-06-19

### Ajouté
- **Mémoire personnelle et rappel** — l'agent se souvient désormais de manière fiable et fait ressortir les informations que vous avez explicitement partagées (parcours, CV, préférences) lorsque vous les demandez ; comblement d'une lacune de récupération profonde où les informations enregistrées pouvaient devenir effectivement introuvables
- **Commandes de fichiers/dossiers multilingues** — les demandes du type « organise ce dossier » sont désormais reconnues dans 13 langues (ES, FR, DE, PT, IT, RU, ZH, JA, KO, AR ajoutées en plus de TR/EN), pas seulement en turc/anglais
- **Actions de rapport MusicDNA** — les résultats d'analyse incluent désormais des boutons « Ouvrir le rapport » et « Afficher dans le Finder » pour accéder directement aux fichiers `.dna.md` / `.report.plist` générés
- **Télémétrie — intégration Supabase :** tous les événements de télémétrie transitent désormais par `telemetry_events` avec des requêtes authentifiées, une logique de nouvelle tentative et un vidage synchrone à la fermeture
- **Suivi énergétique — basé sur IOKit :** mesures réelles en joules CPU+GPU+ANE via `powermetrics`, affichées en direct dans l'indicateur d'effort de la barre de menus
- **Analytique activée par défaut :** l'analytique est désormais activée par défaut lorsqu'aucune préférence explicite n'est définie

### Corrigé
- **Perte de contexte après une question de clarification** — répondre à la question de suivi de l'agent (par ex. « quel format de date ? ») pouvait auparavant faire dévier la conversation vers des résultats sans rapport (une correspondance partielle erronée de « ram » aiguillait mal ces réponses) ; l'agent reste désormais sur la tâche d'origine après votre réponse
- **Réponses de rappel personnel plus rapides** — élimination d'un tour de raisonnement inutile lorsque l'agent recherche quelque chose que vous lui avez déjà dit
- Lecture Apple Music et contrôle du volume : la confirmation reflète désormais l'état réel du lecteur, corrigeant des échecs silencieux lorsque Music n'était pas déjà en cours d'exécution
- Télémétrie : les métriques RAM/inférence et l'authentification ne signalent plus de valeurs obsolètes ou nulles ; les lots analytiques échoués n'échouent plus silencieusement
- Les builds de débogage sont désormais signés avec la bonne équipe de développement, corrigeant des droits (entitlements) manquants

## [1.0.2] - 2026-06-03

### Ajouté
- **Traitement des tâches en arrière-plan** — démarrez une nouvelle conversation pendant qu'une tâche est encore en cours ; l'ancienne conversation reste dans la barre latérale avec un indicateur ⟳ et continue en arrière-plan
- **Interruption de tâche** — Le bouton Arrêter (et la touche Échap) annule une tâche en cours d'exécution
- **Model Hub** — catalogue complet de modèles : plus de 30 modèles MLX locaux (Qwen3, Llama 4, Gemma 3/4, Mistral, Devstral, Phi-4, DeepSeek) dans une grille à 3 colonnes ; affichage adapté au matériel
- Prise en charge **VLM (Vision)** étendue : ajout de Qwen2.5-VL 7B pour les systèmes de 48 Go et plus
- Section de documentation **Aide → Catalogue de modèles** avec listes complètes de fichiers et exigences RAM
- **Lien profond de licence** — schéma d'URL `pheron://activate?key=...` pour une activation en un clic
- Qwen3 Dense : 0,6B · 1,7B · 4B · 8B · 14B · 32B
- Qwen3 MoE : 30B-A3B · Coder-30B-A3B · Next-80B-A3B · 235B-A22B · Coder-480B-A35B
- Llama 4 Maverick (512 Go)
- Mistral Small 3.2 24B · Devstral Small 24B · Mistral Large 123B · Devstral 2 123B
- DeepSeek V4 Flash (192 Go)
- VLM : Qwen2.5-VL 7B (48 Go+)

### Modifié
- Les titres de session utilisent désormais le premier message au lieu du nom du modèle
- La section VLM du Model Hub est affichée séparément
- L'onglet Réglages → IA contient désormais la section Configuration
- Améliorations de fiabilité de WebSearchTool

### Corrigé
- La fenêtre d'activation de licence se recrée désormais correctement lorsqu'elle est ouverte avec une clé préremplie

## [1.0.1] - 2026-06-01

### Modifié
- RAM minimale mise à jour à 16 Go dans toute la documentation et l'Info.plist

### Corrigé
- Affichage de l'Apple ID de relais privé dans le panneau de profil (affiche « Compte Apple » + logo Apple)
- Redimensionnement de la fenêtre Réglages pour les onglets Profil et Analytique
- Élément Politique de remboursement manquant dans le menu Aide
- Chemin du bundle d'aide intégré à l'application (les documents ne se chargeaient pas)
- Chemins de navigation de l'interface de documentation corrigés partout

## [1.0.0] - 2026-06-01
Version publique

### Ajouté
- Connexion avec Apple via l'authentification Supabase
- Activation de licence via Lemon Squeezy

### Corrigé
- La fenêtre Réglages se redimensionne désormais automatiquement selon le contenu de l'onglet
- Correction du dimensionnement de la fenêtre de l'onglet Analytique (chargement de données asynchrone)
- Correction du dimensionnement de la fenêtre du panneau de profil
