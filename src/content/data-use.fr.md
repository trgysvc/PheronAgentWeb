# Politique d'utilisation des données

*Date d'entrée en vigueur : 1er juin 2026*

*Ce texte est une traduction de l'original anglais ; en cas de divergence, la version anglaise prévaut.*

Pheron Agent repose sur une **architecture souveraine exécutée sur l'appareil**. Cette politique décrit comment les données sont utilisées, stockées et traitées lors de l'utilisation de l'application.

---

## 1. Calcul sur l'appareil et principe de non-transmission

Pheron Agent exécute l'inférence du modèle en local à l'aide de l'Apple Neural Engine et du GPU, via le framework MLX d'Apple.

- **Données d'inférence** : toutes les requêtes, contenus de fichiers, historiques d'exécution du terminal et journaux système sont traités à 100 % sur l'appareil. Rien n'est transmis à des serveurs externes.
- **Conservation du contexte** : un système de mémoire à cinq niveaux (identité de l'utilisateur, notes quotidiennes, base de connaissances, historique entre les sessions et habitudes apprises) est stocké exclusivement sur l'appareil — principalement sous forme de fichiers Markdown, avec un plist pour l'historique des sessions et une base SQLite pour les habitudes — dans `~/Library/Application Support/PheronAgent/`.

---

## 2. Stockage des clés d'API et des données sensibles

Pour une sécurité maximale sous macOS, toutes les clés de configuration sensibles et tous les identifiants sont isolés du stockage de l'application :

- **Stockage dans le trousseau** : les clés d'API des services que vous connectez (comme GitHub ou Brave Search) sont stockées dans le trousseau sécurisé de macOS.
- **Plist de configuration** : les réglages non sensibles et les points de terminaison d'API sont enregistrés dans un fichier plist standard (`vault.plist`), qui fait référence aux éléments du trousseau par des identifiants uniques.
- **Sentinelle de sécurité** : l'application ne lit ni n'analyse directement des clés secrètes en clair depuis des fichiers texte de configuration.

---

## 3. Services distants et intégrations facultatives

Les principales connexions réseau sont résumées ci-dessous ; la liste complète figure dans la [Politique de confidentialité](/privacy/fr), qui prévaut en cas de divergence.

1. **Authentification** : la connexion à l'application se fait avec « Se connecter avec Apple ». Notre backend (Supabase, hébergé dans l'UE) stocke votre identifiant utilisateur et votre adresse e-mail pour vérifier l'état de votre compte et, une fois une licence activée, votre clé de licence, l'identifiant d'activation et le nom du Mac.
2. **Validation de la licence** : Lemon Squeezy valide la clé à chaque lancement de l'application lorsque vous êtes en ligne (hors ligne, l'application continue de fonctionner jusqu'à 7 jours après la dernière vérification réussie), en vérifiant uniquement la clé de licence et le nom d'hôte de votre appareil. Vos enregistrements d'achat et de facturation sont conservés par Lemon Squeezy selon sa propre politique de confidentialité ; pour les supprimer, contactez directement Lemon Squeezy en plus de toute demande de suppression qui nous est adressée.
3. **Vérification des mises à jour** : le framework Sparkle recherche les nouvelles versions. Vous pouvez désactiver les mises à jour automatiques dans les réglages.
4. **Inférence dans le cloud (facultative)** : si vous ajoutez et configurez explicitement des fournisseurs d'API externes, le contenu des requêtes sera envoyé aux modèles tiers concernés. Cette option est désactivée par défaut et clairement signalée.

---

## 4. Contrôle par l'utilisateur et portabilité des données

Comme toutes les données se trouvent sur votre disque local, vous en gardez le contrôle total :

- **Suppression manuelle** : vous pouvez effacer instantanément tout l'historique de discussion, les scripts de compétences apprises (`.skill.md`) et les bases de mémoire via **Settings → Privacy**.
- **Suppression des données** : désinstaller l'application et supprimer le dossier `~/Library/Application Support/PheronAgent/` efface complètement toutes les données de votre ordinateur.

Pour toute question sur l'utilisation des données, contactez-nous à **support@pheronagent.com**.
