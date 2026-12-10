# Politique de confidentialité

*Date d'entrée en vigueur : 1er juin 2026 · Dernière mise à jour : 10 décembre 2026*

*Ce texte est une traduction de l'original anglais ; en cas de divergence, la version anglaise prévaut.*

Cette politique couvre **Pheron Agent** pour macOS et son application compagnon pour iPhone, **Pheron Agent Remote**.

**Vos conversations ne nous sont pas envoyées.** Aucun message, aucun fichier, aucun historique de tâches — rien de ce que vous saisissez dans Pheron Agent n'est jamais transmis à nos serveurs. Le contenu ne quitte votre Mac que lorsque vous utilisez une fonction qui en a besoin, et uniquement vers l'endroit dont cette fonction a besoin : un iPhone que vous avez jumelé avec votre Mac, une recherche web ou une page web que l'agent ouvre pour vous, un service tiers que vous connectez, ou l'inférence dans le cloud une fois que vous l'activez. Chacun est décrit ci-dessous.

---

## Ce que Pheron Agent ne fait pas

- Ne nous transmet jamais vos requêtes, réponses ou historique de tâches — et ne les transmet à personne d'autre, sauf comme décrit ci-dessous sous **Ce qui est transmis**.
- Ne collecte pas de statistiques d'utilisation par défaut. Un interrupteur facultatif de rapports anonymes se trouve dans **Settings → Privacy** et est désactivé par défaut.
- N'inclut aucun SDK publicitaire ni aucune bibliothèque de suivi tierce.
- Ne vend vos données à aucun tiers.

## Ce dont Pheron Agent a besoin

Pheron Agent utilise **Supabase Auth** pour la gestion des comptes, avec **Se connecter avec Apple** comme méthode d'authentification. Lorsque vous vous connectez, vous vous authentifiez directement auprès d'Apple (Face ID, Touch ID ou mot de passe) — vos identifiants Apple ne sont jamais partagés avec nous. Apple confirme votre identité à Supabase, qui crée votre compte et délivre un jeton de session à l'application. Notre backend Supabase ne stocke que :

- votre identifiant utilisateur et l'adresse e-mail qu'Apple nous transmet (une adresse de relais privée Apple si vous avez choisi **Masquer mon adresse e-mail**), et votre nom uniquement si Apple le partage ;
- une fois une licence activée, votre clé de licence, l'identifiant d'activation Lemon Squeezy et le nom du Mac qui l'a activée, liés à votre identifiant utilisateur, afin que nous puissions vous aider pour les questions et transferts de licence et empêcher qu'une licence soit utilisée sur plus de Mac qu'elle ne le permet. Si une licence est trouvée active sur trop de Mac, ou si une activation est refusée pour cette raison, nous enregistrons aussi cet événement (identifiant utilisateur, clé de licence, nom du Mac et nombre d'activations).

Vos conversations et fichiers ne sont jamais envoyés à Supabase. Notre projet Supabase est hébergé dans l'UE (Francfort, Allemagne).

Si vous activez les rapports d'utilisation anonymes dans les réglages, les événements d'utilisation (noms d'outils, durée, codes d'erreur — aucun contenu) sont également stockés dans Supabase sous un identifiant aléatoire créé sur votre Mac, qui n'est lié ni à votre compte ni à votre adresse e-mail. Vous pouvez désactiver cette option à tout moment, et les données sont supprimées sur demande.

---

## Ce que Pheron Agent stocke localement

Tout ce que Pheron Agent enregistre reste sur votre Mac :

| Données | Emplacement | Finalité |
|---|---|---|
| Conversations | `~/Library/Application Support/PheronAgent/sessions/` | Continuité des sessions |
| Mémoire et résumés | `~/Library/Application Support/PheronAgent/memory/` | Contexte entre les sessions |
| Compétences apprises | `~/Library/Application Support/PheronAgent/skills/` | Procédures qui s'améliorent d'elles-mêmes |
| Mesures de performance | `~/Library/Application Support/PheronAgent/telemetry/` | Tableau de bord Analytics sur l'appareil |
| Réglages | macOS UserDefaults | Configuration de l'application |
| Justificatif de licence | Trousseau macOS | Validation de la licence |
| iPhone jumelés (nom de l'appareil, identifiant, clé publique) | Trousseau macOS (`remote.pairedDevices.v1`) | Pheron Agent Remote : quels iPhone peuvent se connecter |
| Certificat et clé d'accès à distance | Trousseau macOS (`remote.serverIdentity.v1`) | Pheron Agent Remote : chiffrement de la connexion avec l'iPhone |
| Clés d'API et jetons des services que vous connectez | Trousseau macOS | Utiliser ces services en votre nom |

Vous pouvez supprimer votre historique de discussion à tout moment depuis **Settings → Privacy → Delete All Chat History**.

---

## Pheron Agent Remote — application compagnon pour iPhone (facultative, désactivée par défaut)

Pheron Agent Remote vous permet d'utiliser Pheron Agent sur votre Mac depuis votre iPhone. Elle fonctionne uniquement entre votre iPhone et votre propre Mac sur votre réseau local. **Il n'y a aucun serveur Pheron entre les deux, aucun compte, et l'application iPhone ne fonctionne pas en dehors de votre réseau local.**

**Sur votre Mac**

- **Désactivée par défaut.** L'accès à distance ne démarre que lorsque vous activez **Allow iPhone remote access** dans **Settings → AI → PheronAgent Remote (iPhone)**, et un iPhone ne peut se connecter qu'après avoir été jumelé en scannant un code affiché sur l'écran de votre Mac.
- **Réseau local uniquement.** Tant que l'accès à distance est activé, votre Mac s'annonce sur votre réseau local (Bonjour) sous son nom d'ordinateur pour que votre iPhone puisse le trouver. Les appareils du même réseau peuvent voir ce nom.
- **Ce qui est envoyé à un iPhone jumelé :** ce qu'affiche la fenêtre de conversation — titres des conversations, messages, progression des tâches et demandes d'approbation — et, pour les notifications, de courtes alertes (si une tâche est terminée ou attend votre approbation, le titre de la conversation et jusqu'à 400 caractères de la réponse).
- **Ce qu'un iPhone jumelé peut faire :** la même chose que la fenêtre de conversation — envoyer des messages, répondre aux demandes d'approbation, arrêter une tâche, démarrer, sélectionner, renommer ou supprimer une conversation.
- **Chiffrement et authentification.** Chaque connexion est chiffrée en TLS 1.3 à l'aide d'un certificat créé sur votre Mac ; l'iPhone le vérifie à l'aide de l'empreinte contenue dans le code de jumelage. Chaque iPhone prouve son identité avec une clé privée qui ne quitte jamais l'iPhone (conservée dans sa Secure Enclave lorsque c'est possible).
- **Stocké :** les noms, identifiants et clés publiques des iPhone jumelés, ainsi que le certificat d'accès à distance de votre Mac, dans le trousseau macOS (voir le tableau ci-dessus). Vous pouvez retirer un iPhone à tout moment dans la même section ; désactiver l'accès à distance interrompt toutes les connexions.

**Sur votre iPhone**

- **Aucune collecte de données.** Pheron Agent Remote n'a ni compte, ni statistiques, ni publicité, ni suivi, et n'envoie rien ni à nous ni à aucun tiers. Elle communique uniquement avec votre Mac jumelé.
- **Stocké sur l'iPhone :** le nom et l'empreinte du certificat du Mac jumelé et la clé propre à l'iPhone (trousseau iOS, cet appareil uniquement, non inclus dans les sauvegardes), votre choix d'apparence et — si vous configurez les notifications — les noms de vos réseaux Wi-Fi domestiques (réglages de l'extension réseau d'iOS). Les conversations sont affichées tant que l'application est connectée et ne sont pas enregistrées sur l'iPhone.
- **Notifications (facultatives).** Si vous ajoutez des réseaux Wi-Fi domestiques et autorisez les notifications, iOS maintient une connexion avec votre Mac tant que votre iPhone est sur ces réseaux, même lorsque l'application est fermée, et affiche les alertes du Mac sous forme de notifications. Selon vos réglages de notifications iOS, leur texte peut apparaître sur l'écran verrouillé. Vous pouvez retirer les réseaux dans les réglages de l'application ou désactiver les notifications dans les Réglages d'iOS à tout moment.
- **Autorisations.** Appareil photo : uniquement pour scanner le code de jumelage. Réseau local : pour trouver votre Mac et s'y connecter. Notifications : uniquement si vous choisissez de les configurer.
- **Suppression.** **Unpair This iPhone** dans les réglages de l'application supprime le jumelage et la configuration des notifications ; supprimer l'application efface tout ce qu'elle a stocké. Retirez aussi l'iPhone dans les réglages de votre Mac.

---

## Archive des conversations (facultative, désactivée par défaut)

Pheron Agent peut, de manière facultative, importer votre historique iMessage/SMS, WhatsApp et/ou Mail afin que l'agent puisse répondre à des questions sur des conversations passées (« qu'ai-je dit à X »). C'est entièrement facultatif et se fait canal par canal :

- **Ne se lance plus depuis les réglages.** Les commandes d'importation dans l'application (auparavant **Settings → Data & Privacy → Conversation Archive**) ont été supprimées le 12/10/2026 ; plus rien de nouveau n'est importé dans l'Archive des conversations depuis l'application. Les résumés et profils importés auparavant restent dans votre base de données locale jusqu'à ce que vous les supprimiez (voir Suppression des données ci-dessous). L'ancienne importation était facultative par canal (iMessage/SMS, WhatsApp, Mail), ne démarrait que par un appui séparé sur **Import** et couvrait 3, 6 ou 9 mois.
- **Local uniquement.** Rien de ce qui est lu dans ces sources n'est jamais transmis nulle part. Tous les résumés sont produits sur l'appareil, avec le modèle local — jamais envoyés à l'inférence dans le cloud, même si vous avez configuré le mode Cloud pour la discussion.
- **Les messages bruts ne sont jamais stockés.** Lors d'une importation, le texte brut de vos messages n'est gardé en mémoire que le temps nécessaire au modèle local pour le condenser, puis il est effacé — il n'est écrit sur le disque sous aucune forme. Pheron Agent stocke à la place des **données dérivées** :
  - un court résumé par sujet de ce qui a été discuté (p. ex. « konser rezervasyonu — Cuma akşamı için masa ayrıldı »), et
  - un profil recalculé par contact (relation supposée, ton, sujets récurrents et engagements/promesses trouvés — extraits uniquement de ce que les résumés indiquent réellement, jamais déduits).

  Les deux sont chiffrés au repos (AES-256-GCM, clé conservée dans le trousseau macOS) dans la même base de données locale que le reste de la mémoire à long terme (`~/Library/Application Support/PheronAgent/experience_vault.sqlite`), et supprimés de la même façon (voir Suppression des données ci-dessous). Le nom affiché de l'autre personne, lorsqu'il est disponible, est stocké à côté de son identifiant brut (numéro de téléphone, adresse e-mail ou identifiant WhatsApp) — nous ne rapprochons pas autrement les identifiants de vos Contacts.
- **Pas de rappel automatique.** Ces résumés et profils ne sont consultés que lorsque vous posez une question qui en a besoin — ils ne sont jamais ajoutés en silence à chaque échange.
- **Remarque importante concernant WhatsApp :** le stockage local des messages de WhatsApp sur votre Mac n'a aucune protection d'accès au niveau de macOS (contrairement à iMessage et Mail, qui exigent l'accès complet au disque) — toute application s'exécutant sous votre compte pourrait techniquement le lire. Activer l'interrupteur WhatsApp ici est la seule chose qui sépare cette situation d'une lecture effective par Pheron Agent ; nous vous le disons pour que votre décision soit éclairée, et non parce que Pheron Agent ajouterait un risque qui n'existait pas déjà.
- **iMessage/SMS et Mail** exigent en plus que vous accordiez l'accès complet au disque dans les Réglages Système (voir Settings → Permissions) — macOS bloque lui-même leur lecture sans cet accès.

## Mémoire externe (facultative, désactivée par défaut)

Indépendamment de l'Archive des conversations, Pheron Agent peut construire un index privé et consultable de vos propres e-mails, notes et discussions WhatsApp, afin que l'agent puisse répondre à des questions comme « qu'ai-je écrit à X au sujet de Y » ou « que contenait la note prise le mois dernier ». C'est une fonction différente de l'Archive des conversations : celle-ci est une importation manuelle de résumés rédigés par le modèle ; celle-là conserve de courts extraits nettoyés de vos propres messages et les recherche à la demande.

- **Désactivée par défaut, source par source.** Un interrupteur principal et un interrupteur pour chacune des sources Mail, Notes et WhatsApp se trouvent dans **Settings → Memory**. Tous les interrupteurs sont désactivés au départ. Rien n'est lu, indexé ni même ouvert tant que vous n'avez pas activé l'interrupteur principal et au moins une source.
- **Ce qui est lu.** Mail : les boîtes Réception et Envoyés (sur la période d'importation choisie dans **Settings → Memory** : 3, 6 ou 9 mois, ou 2 ans — la valeur par défaut ; Indésirables, Corbeille, Brouillons et Archives sont ignorés). Notes : les notes non protégées par mot de passe et absentes de Suppressions récentes. WhatsApp : les exportations de discussions que vous placez dans `~/Documents/PheronAgent Chat Exports`, et la base de données locale de WhatsApp Desktop si elle existe.
- **Autorisations.** Mail nécessite l'accès complet au disque (Settings → Permissions). Notes déclenche une demande macOS ponctuelle pour autoriser Pheron Agent à contrôler Notes. Le stockage local de WhatsApp n'a aucune protection au niveau de macOS, son interrupteur est donc la seule barrière ; voir la remarque sous Archive des conversations.
- **Local uniquement.** Tout reste sur votre Mac et n'est jamais envoyé à l'inférence dans le cloud ni à aucun serveur, y compris lorsque le mode Cloud est configuré pour la discussion.
- **Mode de stockage.** Dans `~/Library/Application Support/PheronAgent/ExternalMemory/ExternalMemory.sqlite`, avec les titres, les personnes et le texte chiffrés au repos (AES-256-GCM). La clé est un élément distinct de votre trousseau macOS (`external_memory_key`), et non la clé utilisée pour le reste de la mémoire. Les dates, le type de source et une empreinte du contenu sont stockés en clair pour permettre la maintenance de l'index. Un petit fichier à côté enregistre jusqu'où chaque source a été lue, afin que les synchronisations ne portent que sur les nouveaux éléments.
- **Quand la synchronisation a lieu.** Une fois peu après le lancement, puis toutes les quelques heures, en arrière-plan et uniquement lorsque l'agent est inactif (pas pendant l'inférence, pas en cas de contrainte thermique ou de mémoire, pas en mode Économie d'énergie), ainsi qu'à chaque appui sur **Sync Now**. La clé de chiffrement n'est créée que lorsque vous activez la fonction ou appuyez sur Sync Now, jamais par une exécution en arrière-plan.
- **Quand elle est utilisée.** Uniquement lorsque vous posez une question portant sur vos anciens e-mails, notes ou discussions. Au plus 3 courts extraits sont transmis au modèle local par question, chacun étiqueté avec sa source et sa date et marqué comme données et non comme instructions ; le texte qui ressemble à une instruction adressée à l'agent est retiré avant le stockage, puis à nouveau avant l'utilisation. Chaque recherche ajoute une ligne au journal d'audit local (source, dates, nombres) ; la question et le texte des extraits n'y sont pas écrits.
- **Suppression.**
  - Désactiver un **interrupteur de source** demande une confirmation, arrête la synchronisation de cette source et supprime définitivement tout ce qui en a été indexé.
  - **Delete External Memory Index** (Settings → Memory) supprime tous les éléments indexés, l'historique de synchronisation et la clé du trousseau, et désactive la fonction.
  - **Factory Reset** (Settings → Advanced) fait de même avant d'effacer le reste des données de l'application.
  - **Delete All Chat History** (Settings → Privacy) ne touche PAS à la Mémoire externe, et les boutons ci-dessus ne touchent pas à votre Archive des conversations.
  - Vos données d'origine dans Mail, Notes et WhatsApp ne sont jamais modifiées ni supprimées par Pheron Agent.

## API système utilisées par Pheron Agent

L'application lit des informations système standard de macOS pour fonctionner. Aucune n'est transmise à l'extérieur.

| API | Pourquoi |
|---|---|
| Horodatages des fichiers | Indiquer les dates de modification des fichiers dans les résultats des outils |
| Espace disque | Avertir avant les téléchargements de modèles volumineux |
| Durée de fonctionnement du système | Mesurer la durée des tâches dans le tableau de bord Analytics |
| UserDefaults | Enregistrer les réglages de l'application |

---

## Ce qui est transmis — la liste complète

### 1. Authentification (Supabase Auth + Se connecter avec Apple) — toujours active

Pheron Agent utilise Supabase Auth avec « Se connecter avec Apple » comme fournisseur. Déroulement de la connexion :

1. Vous vous authentifiez auprès d'Apple (Face ID, Touch ID ou mot de passe).
2. Apple renvoie un jeton à l'application — vos identifiants Apple ne quittent jamais Apple.
3. L'application transmet ce jeton à Supabase, qui le vérifie et renvoie un jeton de session à l'application.

Supabase stocke votre **identifiant utilisateur** et votre **adresse e-mail** pour maintenir votre session (ainsi que les données de licence décrites sous **Ce dont Pheron Agent a besoin**). Votre session est conservée localement dans le trousseau macOS et renouvelée automatiquement. Nous ne vendons ni ne partageons ces données.

### 2. Vérification automatique des mises à jour (Sparkle)

Pheron Agent utilise le framework Sparkle pour rechercher les mises à jour. Lors de cette vérification, il envoie :

- Le numéro de version de l'application
- La version de macOS
- L'architecture du processeur (Apple Silicon)
- L'adresse IP (inhérente à toute requête réseau)

Aucun identifiant personnel, aucune donnée d'utilisation, aucun contenu de conversation. Nous n'utilisons l'adresse IP à aucune fin ; notre hébergeur peut la conserver brièvement dans des journaux d'accès standard.

### 3. Statistiques anonymes facultatives (Supabase) — désactivées par défaut

Si vous activez **Share Anonymous Usage Data** dans **Settings → Privacy**, Pheron Agent envoie à Supabase :

- Le nom de l'outil, la durée en millisecondes et le code d'erreur (le cas échéant) — jamais le contenu de votre tâche
- Les événements de début et de fin de session, et l'identifiant du modèle utilisé
- La version de l'application et la version de macOS
- Un identifiant aléatoire créé sur votre Mac pour cette installation — ce n'est pas votre identifiant de compte et il n'est pas dérivé de votre matériel

Aucune requête, aucun contenu de fichier ni aucune information personnelle n'est jamais inclus. Vous pouvez désactiver cette option à tout moment, et tous les événements stockés sont supprimés sur demande à support@pheronagent.com.

### 4. Validation de la licence (Lemon Squeezy)

Lorsque vous activez votre clé de licence, Pheron Agent envoie à Lemon Squeezy :

- Votre clé de licence
- Un nom d'appareil (p. ex. « Pheron on MacBook Pro ») — dérivé du nom d'hôte de votre Mac

Cela se produit une fois à l'activation, puis à chaque lancement de l'application lorsque vous êtes en ligne — seuls la clé de licence et un identifiant d'appareil sont envoyés pour vérifier que la licence est toujours valide. Votre nom, votre adresse e-mail ou toute donnée personnelle ne sont pas envoyés par l'application — Lemon Squeezy dispose déjà de votre adresse e-mail depuis l'achat, et nous ne la renvoyons pas.

Lorsque votre Mac est hors ligne, Pheron Agent continue de fonctionner normalement. L'utilisation hors ligne ne verrouille ni ne désactive l'application — la validation reprend simplement à la prochaine connexion à Internet.

Politique de confidentialité de Lemon Squeezy : [lemonsqueezy.com/privacy](https://www.lemonsqueezy.com/privacy)

> **Remarque :** Lemon Squeezy est le vendeur officiel (merchant of record) de Pheron Agent : il vend la licence, encaisse le paiement et gère les remboursements. Votre nom, votre adresse e-mail et vos informations de paiement sont collectés par Lemon Squeezy au moment de l'achat et sont régis par sa politique de confidentialité ; selon cette politique, ils sont stockés aux États-Unis. Nous ne recevons ni ne stockons jamais les données de votre carte. Si vous nous demandez la suppression de votre compte (support@pheronagent.com), nous supprimerons vos données de nos systèmes ; vous devez toutefois contacter Lemon Squeezy séparément pour supprimer vos enregistrements d'achat et de facturation de sa plateforme.

### 5. Inférence dans le cloud (facultative — pas encore disponible)

Par défaut, Pheron Agent utilise un modèle entièrement local. L'inférence dans le cloud via OpenRouter est intégrée à l'application mais n'est pas encore activée dans cette version. Une fois disponible, l'ajout d'une clé d'API OpenRouter dans **Settings → AI** enverra vos requêtes aux serveurs d'OpenRouter pour traitement. Cela sera :

- Entièrement facultatif
- Soumis à la configuration active d'une clé d'API par vos soins
- Signalé par un badge visuel dans la fenêtre de discussion lorsqu'elle est active

Lorsque l'inférence dans le cloud est active, les mêmes attentes en matière de confidentialité que pour tout service d'IA dans le cloud s'appliquent. Voir [openrouter.ai/privacy](https://openrouter.ai/privacy).

### 6. Téléchargement des modèles (Hugging Face)

Les modèles d'IA locaux qu'exécute Pheron Agent sont téléchargés depuis Hugging Face (huggingface.co) lorsque vous installez ou changez de modèle. La requête contient les noms de fichiers du modèle et votre adresse IP (inhérente à toute requête réseau) ; aucun compte, aucune requête ni aucun contenu n'est envoyé. Politique de confidentialité de Hugging Face : [huggingface.co/privacy](https://huggingface.co/privacy)

### 7. Recherche web et pages web

Lorsqu'une tâche nécessite des informations actuelles, l'agent effectue une recherche sur le web et peut ouvrir des pages web. La requête de recherche (rédigée par l'agent à partir de votre demande) et les adresses des pages sont envoyées au fournisseur de recherche ou au site web, avec votre adresse IP. Fournisseurs de recherche, dans l'ordre : Serper et Brave Search (uniquement si vous ajoutez leurs clés d'API dans les réglages), puis DuckDuckGo et Google ; en dernier recours, Safari. Votre conversation elle-même n'est pas envoyée. La politique de confidentialité de chaque fournisseur s'applique aux données qu'il reçoit.

### 8. Services que vous connectez

Vous pouvez connecter des services tiers (par exemple GitHub, Notion, Slack, Figma, Adobe, Autodesk, Stripe ou des réseaux sociaux) via **Settings → Connections**. Rien n'est envoyé à un service tant que vous ne l'avez pas connecté avec votre propre compte ou votre propre clé, et ensuite uniquement ce dont a besoin une tâche que vous demandez (par exemple le texte d'une publication que vous demandez à l'agent de publier, ou une recherche dans votre espace de travail Notion). Vos clés et jetons sont stockés dans le trousseau macOS. La politique de confidentialité de chaque service s'applique aux données qu'il reçoit ; vous pouvez déconnecter un service à tout moment dans les réglages.

---

## Suppression des données

Pour supprimer toutes les données stockées par Pheron Agent :

1. Quittez Pheron Agent.
2. Supprimez `~/Library/Application Support/PheronAgent/` de votre Mac.
3. Ouvrez **Trousseaux d'accès**, recherchez « supabase_session », « license_credential », « external_memory_key », « remote.pairedDevices.v1 » et « remote.serverIdentity.v1 », et supprimez les entrées trouvées.
4. Supprimez l'application de votre dossier Applications.
5. Sur votre iPhone, supprimez Pheron Agent Remote (cela efface tout ce qu'elle a stocké).

---

## Vos droits

### UE / EEE (RGPD)

Si vous vous trouvez dans l'UE ou l'EEE, vous disposez de droits au titre du Règlement général sur la protection des données, notamment le droit d'accéder à vos données personnelles, de les rectifier, de les effacer, d'en limiter le traitement et de vous opposer à leur traitement. Nous conservons dans Supabase les données de compte et de licence énumérées sous **Ce dont Pheron Agent a besoin**. Nous les utilisons pour fournir votre compte et votre licence (exécution de notre contrat avec vous) ; les données d'utilisation anonymes ne sont envoyées qu'avec votre consentement, que vous pouvez retirer dans les réglages. Nous conservons ces données jusqu'à ce que vous nous demandiez de les supprimer. Pour une demande d'accès ou de suppression, contactez-nous à l'adresse ci-dessous ; nous répondrons dans un délai de 30 jours.

### Turquie (KVKK)

Le responsable du traitement au sens de la loi turque sur la protection des données personnelles (KVKK, n° 6698) est Turgay Savacı, Istanbul, Turquie. Vous pouvez demander si vos données sont traitées, en demander l'accès, la rectification ou la suppression, et exercer vos autres droits prévus à l'article 11 en écrivant à l'adresse ci-dessous ; nous répondrons dans un délai de 30 jours.

### Californie (CCPA / CPRA)

Si vous résidez en Californie, vous avez le droit de savoir quelles informations personnelles sont collectées, de les faire supprimer, de refuser leur vente (nous ne vendons pas de données) et de ne pas subir de discrimination pour avoir exercé ces droits.

### Tiers

Nous ne vendons pas vos données et ne les partageons avec personne d'autre. Les services énumérés sous **Ce qui est transmis** reçoivent des données directement de votre Mac uniquement lorsque vous utilisez la fonction concernée, et les traitent selon leurs propres politiques de confidentialité. Supabase stocke nos données de compte pour notre compte, dans l'UE, dans le cadre de son accord de traitement des données.

### Autres juridictions

Nous respectons les droits à la vie privée des utilisateurs dans toutes les juridictions. Contactez-nous pour toute question.

---

## Contact

Questions relatives à la confidentialité : **support@pheronagent.com**

Développeur : Turgay Savacı — Istanbul, Turquie
