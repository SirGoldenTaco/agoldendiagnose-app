<!-- source-sha256: 1a710c462b05b30683a942d5459c49ca907e333beb1240f0e82d1d74d221e9f2 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenDiagnose

Une application pour Windows et Linux qui surveille vos jeux, votre PC et votre connexion internet, et regroupe toutes les informations concernant un plantage ou une chute dans un rapport que vous pouvez consulter.

Elle est gratuite et open source : le code de ce dépôt est exactement celui à partir duquel les téléchargements sont construits, permettant à chacun de vérifier son fonctionnement avant de l'exécuter.

> [!WARNING]
> **Si utilisée incorrectement, cette application peut modifier le comportement de Windows ou de votre connexion internet.** La plupart du temps, elle se contente de lire,
> mais les boutons **⚡ … pour moi** modifient les paramètres Windows (les paramètres de la carte réseau), et les vidages mémoires peuvent être activés pour un jeu. Chaque correction réseau possède une option **Annuler**. Utilisez une correction à la fois, et appuyez sur **Annuler** si la situation s'aggrave.

## Remerciements

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerveau humain, tests & idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerveau humain, tests & idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerveau humain, tests & idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerveau humain, tests & idées

## Aperçu

| Vos jeux | Un rapport de plantage |
|---|---|
| [![L'onglet Jeux](screenshots/games.png)](screenshots/games.png) | [![Un rapport de plantage : ce qui s'est passé, ce qu'il faut essayer, les corrections que vous pouvez annuler, la preuve](screenshots/report.png)](screenshots/report.png) |
| **Tous les rapports : historique des plantages, tendances, la liste** | **PC et internet (avec "Surveiller mon PC" et "Surveiller mon internet" activés)** |
| [![Tous les rapports](screenshots/reports-all.png)](screenshots/reports-all.png) | [![L'onglet PC](screenshots/pc.png)](screenshots/pc.png) |
| **Paramètres (tout commence ici)** | **Vérifier les mises à jour** |
| [![L'onglet Paramètres](screenshots/settings.png)](screenshots/settings.png) | [![L'écran de mise à jour](screenshots/update.png)](screenshots/update.png) |

| Choisir le jeu : Rechercher sur Steam | Choisir le jeu : Rechercher sur PCGamingWiki |
|---|---|
| [![Quel jeu est-ce ? après la recherche sur Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Quel jeu est-ce ? après la recherche sur PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Les jeux et les PC sur ces images sont fictifs pour l'exemple.

## Ce que ça fait

- **Plantages du jeu.** Vous choisissez les jeux à surveiller. Lorsqu'un d'entre eux se ferme seul, se bloque ou quitte avec une erreur, l'application collecte les fichiers journaux et les fichiers de plantage de ce jeu, ainsi que ce que le système a enregistré à ce moment-là, dans un rapport, avec la cause probable en haut. Les rapports peuvent être exportés sous forme de .zip pour être envoyés à quelqu'un qui peut vous aider.
- **Surveillance du PC et d'internet.** Processeur, mémoire, carte graphique, disques et connexion, affichés en direct. Lorsqu'un problème survient (mémoire presque pleine, carte graphique trop chaude, connexion qui se déconnecte), il est enregistré avec l'heure.
- **Vérification de l'état.** Un aperçu des causes habituelles de problèmes : erreurs dans le journal du système, espace libre, pilotes, mémoire.
- **Tendances.** L'onglet Rapports examine également les rapports ensemble : le même jeu qui plante encore et encore, le même fichier de pilote dans les plantages de différents jeux, ou plusieurs jeux qui plantent à quelques minutes d'intervalle (ce qui indique un problème avec le PC, et non avec les jeux).
- **Solutions trouvées sur le web.** Un rapport comporte des boutons qui recherchent sur le web ce jeu et cette erreur.
- **Partager un rapport.** Exportez-le sous forme de .zip ; vous pouvez choisir de remplacer votre nom d'utilisateur et le nom de votre PC par des étoiles dans chaque fichier du .zip au préalable (le rapport conservé sur votre PC n'est pas modifié).
- **Demander de l'aide sur Discord.** **Copier pour Discord** place une version courte du rapport dans le presse-papiers (avec votre nom d'utilisateur et le nom de votre PC masqués), prêt à être collé.
- **Historique des plantages.** L'onglet Rapports affiche quels jeux ont eu le plus de problèmes récemment, et pour un jeu : combien, les 7 et 30 derniers jours, combien de temps il fonctionne généralement avant de planter, les types de problèmes, et une barre par semaine pour les 12 dernières semaines.
- **Solutions que vous pouvez annuler** (Windows). Sur un rapport, des modifications que vous pouvez essayer une par une, avec une recherche. Pour ce jeu uniquement : désactivation des optimisations d'écran plein, utilisation de la carte graphique haute performance, exécution en tant qu'administrateur (cela donne au jeu un accès complet à votre PC, Windows vous le demande à chaque démarrage, et certains jeux ou anti-triche refusent de fonctionner de cette manière), le jeu effectue son propre mise à l'échelle DPI élevé, désactivation de l'Auto HDR, désactivation des optimisations pour les jeux en fenêtrés, mode de compatibilité Windows 8 ou Windows 7. Pour chaque jeu : désactivation de l'enregistrement en arrière-plan de la Xbox Game Bar, désactivation de ses captures, le bouton Xbox de la manette ne l'ouvre plus, désactivation du Game Mode, désactivation du taux de rafraîchissement variable pour les jeux en fenêtrés, et activation du plan d'alimentation haute performance de Windows. Rien ne change tant que vous n'appuyez pas sur **Activer** ; **Annuler** rétablit exactement ce qui était là auparavant, et Réinitialiser et Désinstaller dans la Zone de danger les annulent tous en premier. Chaque solution activée par l'application affiche les rapports de problèmes des 7 jours précédents et depuis, comptés à partir de vos propres rapports sur votre PC, et ceux qui ont aidé sont répertoriés en premier.
- **Démarrer un jeu en fenêtre.** Pour les jeux basés sur Unity, Unreal Engine ou Source, un rapport affiche l'option de lancement qui démarre ce jeu en fenêtre ou sans bordure, à coller dans son lanceur. L'application identifie le moteur à partir des fichiers à côté du jeu ; elle ne modifie rien elle-même.
- **Problèmes connus et correctifs pour un jeu.** Sur un rapport, un bouton pour chaque site, demandé uniquement lorsque vous appuyez dessus : [PCGamingWiki](https://www.pcgamingwiki.com) (les titres des sections de correctifs du jeu, chacun ouvrant le wiki), Steam (les dernières actualités et notes de correctif du jeu ; un des 3 jours précédant le problème signalé), et sur Linux [ProtonDB](https://www.protondb.com) et [Are We Anti-Cheat Yet](https://areweanticheatyet.com). En dessous, **Autres choses à essayer** : la propre liste de correctifs de l'application, qui **Vérifier les nouveaux correctifs** met à jour à partir de cette page sans nouvelle version de l'application.
- **Mauvais jeu ? Choisissez-le vous-même.** L'application nomme un jeu à partir des détails de son programme, qui peuvent être le nom d'une autre édition. **Choisir le jeu…** sur un jeu, ou **Mauvais jeu ?** sur un rapport, définit son nom et, si vous le souhaitez, de quel jeu il s'agit : **Rechercher sur Steam** et **Rechercher sur PCGamingWiki** (chacun uniquement lorsque vous appuyez dessus) listent les correspondances pour le nom que vous avez tapé, ou vous collez le lien Steam ou le numéro du jeu. Le nom est utilisé pour les rapports et les recherches de ce jeu, le numéro Steam pour les notes de correctif, et la page PCGamingWiki pour ce bouton sur un rapport.
- **Correctifs rapides sur un rapport.** **Vérifier les fichiers du jeu** demande au lanceur du jeu de vérifier ses fichiers : Steam les vérifie lui-même, le lanceur Epic Games ouvre sa propre vérification, GOG Galaxy ouvre la page du jeu, et pour Battle.net, l'application EA, Ubisoft Connect et l'application Xbox, il indique où se trouve leur réparation ; **Effacer les caches de shaders…** efface les caches de shaders des pilotes graphiques et celui de Steam après vous avoir montré leur taille (ils sont reconstruits par eux-mêmes).
- **Modifications des pilotes.** L'onglet Rapports indique quand les problèmes ont commencé après la mise à jour du pilote graphique ou du système.
- **Déconnexions internet examinées.** Après une déconnexion, l'application lit le nom, le pilote et les paramètres de la carte réseau et indique ce qu'il faut essayer. Un bouton **… pour moi** modifie un paramètre de la carte pour vous (Windows vous le demande d'abord), et **Annuler** le rétablit. Le **rapport de panne** liste chaque déconnexion avec son heure et sa durée, prêt à être envoyé à votre fournisseur.
- **Ce que vous avez modifié.** Notez ce que vous avez modifié vous-même (par exemple, "nouveau câble Cat 6"), à côté des modifications que l'application a apportées pour vous, avec le nombre de déconnexions par jour avant et après chacune, afin que vous puissiez voir si cela a aidé.
- **Expliquer avec l'IA (facultatif).** Un rapport ou un problème peut être expliqué par l'IA que vous choisissez dans Paramètres → IA, toujours avec votre propre clé : Claude, OpenRouter (modèles gratuits marqués), tout service compatible OpenAI, ou un modèle d'IA local sur votre PC. **Poser une question à ce sujet** pose une question sur un problème sur l'onglet PC. **Expliquer chaque rapport individuellement** explique un nouveau rapport de plantage la première fois que vous l'ouvrez. Tous ceux-ci sont désactivés jusqu'à ce que vous les configuriez.
- **L'IA reste hors de vue jusqu'à ce que vous le souhaitiez.** Paramètres → IA → **Afficher les fonctionnalités de l'IA** commence désactivé : tant que vous ne l'activez pas, rien concernant l'IA n'apparaît nulle part dans l'application (aucun bouton Expliquer ou Poser une question, aucun paramètre d'IA), chaque paramètre d'IA est désactivé, et rien n'est jamais envoyé à une IA. La désactiver à nouveau désactive également ses paramètres d'IA.
- **Les longues listes restent bien rangées.** Chaque liste qui peut devenir longue possède une zone de recherche, et tout ce qui s'accumule peut être ignoré, masqué ou archivé.
- **Lien "Créé avec" (désactivé par défaut).** Une case à cocher **Ajouter un lien "Créé avec"** se trouve à côté de **Copier le résumé** et **Copier pour Discord** sur un rapport. Lorsqu'elle est cochée, le texte copié se termine par une ligne vide et `Créé avec aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Rien d'autre n'est ajouté et rien n'est envoyé ; l'application se souvient de votre choix sur ce PC.
- **Mises à jour que vous choisissez.** **Vérifier les mises à jour** se trouve en haut. L'application ne vérifie jamais par elle-même à moins que vous n'activiez **Paramètres → Vérifier les mises à jour lorsque l'application s'ouvre** (désactivé par défaut). Lorsqu'une nouvelle version est disponible, le bouton se transforme en **Mettre à jour vers la v…**. **Paramètres → Mises à jour** propose également **Forcer la mise à jour**, qui réinstalle la dernière version même si c'est celle que vous avez (pratique si une mise à jour s'est bloquée). **Paramètres → Mises à jour → Installer immédiatement lorsque je clique sur Vérifier les mises à jour** (désactivé par défaut) : activé, une vérification que vous démarrez va directement à l'écran **Accepter et mettre à jour** pour la version trouvée ; désactivé, elle affiche uniquement ce qu'elle a trouvé et attend **Mettre à jour vers la v…**.
- **Votre apparence.** Thème sombre, clair ou AMOLED, taille du texte, et réduction au plateau ou fermeture.
- **Démarrer la configuration.** La première fois que vous l'ouvrez (et une fois après une mise à jour), une courte configuration parcourt chaque paramètre, un écran à la fois, tous désactivés jusqu'à ce que vous les activiez. **Ignorer la configuration de démarrage** laisse tout désactivé ; **Paramètres → Configuration de démarrage → Exécuter à nouveau la configuration de démarrage** l'exécute à nouveau.
- **Demander avant de quitter** (désactivé par défaut) : le X et **Quitter** demandent d'abord. La question comporte une case **Ne plus demander** : la cocher et appuyer sur **Quitter** désactive à nouveau ce paramètre.
- **Paramètres → Zone de danger** (repliée jusqu'à ce que vous l'ouvriez) : **Réinitialiser l'application**, **Désinstaller**, et **Désinstaller et supprimer ses paramètres**. Chaque bouton doit être appuyé 3 fois, puis l'application demande une fois de plus et affiche exactement ce qui sera supprimé. Les fichiers que vous avez enregistrés avec elle restent intacts.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français (traduit à la main), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Les 13 autres ont été traduits avec un modèle d'IA local puis vérifiés : quelques lignes peuvent rester en anglais ou paraître un peu rigides. Les corrections sont les bienvenues (ouvrez un problème).

L'installation initiale vous demande d'abord (Comme Windows, ou une langue). **Settings → Language** permet de le modifier à tout moment : un menu que vous pouvez replier, avec une barre de recherche (par le nom de la langue, son nom anglais ou son code). Chaque texte est dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé. Les rapports d'erreur, les copies et les réponses de l'IA suivent la langue ; les journaux de jeu et les messages propres à Windows restent tels quels.

## Téléchargement et exécution

Tout est **désactivé** par défaut sur les deux systèmes : chaque interrupteur dans **Paramètres** est désactivé la première fois que vous l'ouvrez, y compris la surveillance de votre PC, de votre connexion internet et de vos jeux, les notifications, le démarrage avec Windows, la fonction de maintien en vie, les options de la barre d'état système, les options d'IA et **Vérifier les mises à jour à l'ouverture de l'application**. (Les quelques paramètres qui sont des valeurs, comme le seuil de mémoire considérée comme presque pleine, démarrent avec une valeur raisonnable mais ne font rien tant que vous n'avez pas activé la surveillance.) Ouvrez **Paramètres** et activez ce que vous souhaitez.

**Windows 10 et 11 (64-bit)**

1. Téléchargez **aGoldenDiagnose.exe** depuis la [dernière version](../../releases/latest).
2. Exécutez-le depuis n'importe quel dossier (Téléchargements, Bureau, clé USB…). Il n'y a rien à installer, et vous pouvez déplacer le
   .exe plus tard : il continue de fonctionner.

Quel que soit l'emplacement du .exe, tout ce que l'application conserve est stocké dans un seul dossier, `C:\Users\<you>\aGolden\aGoldenDiagnose` :
ses paramètres dans `Settings` et ses rapports dans `Files` (sauf si vous choisissez un autre dossier dans les Paramètres). Il n'y a pas de programme auxiliaire : depuis la version 2.0, l'application demande directement à Windows (un ancien `bin\agd-helper.exe` de la version précédente est supprimé lors du premier démarrage de la version 2.0
ou ultérieure). (L'application elle-même, comme toute application mono-fichier construite avec Electron, décompresse ses propres fichiers de programme dans
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` à chaque ouverture ; rien de votre part n'y est conservé.)

La mise à jour depuis une version antérieure déplace ses paramètres une seule fois depuis `%APPDATA%\aGoldenDiagnose` vers ce dossier (l'ancien
dossier n'est supprimé qu'après vérification de la copie). Vos paramètres et rapports sont conservés. (Une copie de l'ancienne édition,
1.78 à 1.118, se met à jour vers le .exe unique via `aGoldenDiagnose-windows.zip` sur la page de publication ; cette archive
contient le .exe et un fichier de substitution inoffensif nommé `agd-helper.exe` (quelques mots de texte, pas un programme), et le .exe unique nettoie l'ancien
dossier lors du premier démarrage. Une copie qui a été mise à jour avec les versions 1.119 à 1.146 peut encore avoir un dossier `resources` à côté
du .exe, contenant `app.asar` et `elevate.exe` : rien ne les utilise, supprimez ce dossier manuellement. Les nouveaux téléchargements n'ont jamais
besoin de l'archive.)

Ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), qui installe et met à jour les applications aGolden sur Windows (il place aGoldenDiagnose.exe dans `C:\Users\<you>\aGolden\aGoldenDiagnose` ; vos paramètres et rapports sont conservés). Il n'affiche ce qu'il a trouvé que lorsque vous appuyez sur **Vérifier les mises à jour**, et n'installe rien tant que vous n'appuyez pas sur **Mettre à jour**.

Windows peut afficher « Windows a protégé votre PC » la première fois, car le fichier n’a pas de signature payée. Choisissez **Plus d’informations → Exécuter quand même**.

**Comment il communique avec Windows (pas de programme auxiliaire).** Tout ce dont aGoldenDiagnose a besoin de Windows est demandé par l’application
elle-même, à partir de son propre code, via les fonctions propres à Windows (les mêmes que celles utilisées par le Gestionnaire des tâches et l’Observateur d’événements), avec la
petite bibliothèque open-source [koffi](https://koffi.dev) (licence MIT) qui permet à l’application de les appeler. Aucun autre programme n’est écrit sur le disque
ou exécuté pour elle. Ce code est [`desktop/win-reader.js`](desktop/win-reader.js), un seul fichier que vous pouvez lire ; il s’exécute en tant que deuxième
copie de l’exe de l’application, démarré par l’application.

- **Ce que ça fait :** ça surveille les jeux de l'extérieur, comme le Gestionnaire des tâches (est-ce qu'il tourne, quelle quantité de processeur,
  de mémoire et de carte graphique il utilise, est-ce que sa fenêtre répond, comment il s'est arrêté), lit le journal des événements Windows en cas de plantage,
  trouve et copie les fichiers journaux et de plantage du jeu dans le rapport, lit les températures et l'état de la carte réseau pour
  l'onglet PC, lit ce que **Vérifier mon PC** examine (disques, mémoire, Windows Update, Windows Security, le plan d'alimentation,
  les paramètres de la carte réseau et ses entrées dans le journal des événements, et pour les jeux : si les runtimes Microsoft Visual C++ et les anciens fichiers DirectX sont installés, les paramètres de délai d'attente du pilote graphique, la planification GPU, l'intégrité de la mémoire, le mode jeu et l'enregistrement en arrière-plan de la barre de jeu, lus dans le registre, le code d'arrêt en haut de chaque vidage d'écran bleu dans C:\Windows\Minidump lorsque Windows le permet de le lire, et les dates d'installation des programmes, des pilotes et des mises à jour Windows des 60 derniers jours, pour montrer ce qui a changé juste avant que les plantages ne commencent ; Demander à ce sujet (Claude) n'obtient que le nombre, jamais les noms. Le rapport liste les programmes et les mises à jour installés au cours des 60 derniers jours : vérifiez-le avant de le partager.), et ouvre les propres outils de Windows (Gestionnaire de périphériques et autres) lorsque vous appuyez sur leurs boutons.
- **Ce qui peut le faire faire quoi que ce soit :** uniquement aGoldenDiagnose. L'application le démarre et communique avec lui via son propre pipe privé (sa propre entrée standard) ; aucun autre programme ne peut y écrire, et il n'ouvre aucun port réseau, aucun pipe nommé et aucun
  fichier pour recevoir des ordres.
- **Ce qu'il ne fait jamais :** il n'injecte rien dans les jeux ou ne lit pas leur mémoire, ne télécharge rien et n'envoie
  rien nulle part. Les seuls programmes qu'il démarre sont `nvidia-smi` de NVIDIA (pour la température de la carte graphique, si
  vous en avez une), les outils Windows lorsque vous appuyez sur leurs boutons, Windows PowerShell pour les cas répertoriés ci-dessous, et
  aGoldenDiagnose lui-même à nouveau si **Garder actif** est activé (et uniquement un fichier dont ses propres détails indiquent qu'il s'agit d'aGoldenDiagnose).
- **Forcer la fermeture** (proposé lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Seulement après **Oui** l'application démarre-t-elle Windows PowerShell une fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et ferme cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel que c'est.
- **Où Windows PowerShell est utilisé** (propre à Windows, caché, jamais en arrière-plan sur un minuteur) : lorsque vous appuyez sur
  **Vérifier mon PC**, ouvrez la page de la carte réseau, ou qu'un rapport vérifie ce dont les jeux ont besoin (pour lire les données de gestion de Windows :
  l'état des disques, la mémoire, les mises à jour Windows, Windows Security, les paramètres de la carte réseau) ; dans les deux étapes qui demandent les
  droits d'administrateur, uniquement après que vous les ayez appuyés (Windows demande d'abord à chaque fois) : **Vérification approfondie (en tant qu'administrateur)** et
  les boutons **⚡ … pour moi** de la carte réseau (et leurs **Annuler**) ; et lorsque vous activez ou désactivez les vidages sur incident Windows pour un
  jeu, ce qui écrit les propres paramètres de Windows via `reg.exe` de Windows, en tant qu'administrateur (Windows demande d'abord), avec uniquement un
  nom de jeu simple et un dossier.

**Linux (64-bit)**

1. Obtenez **aGoldenDiagnose.AppImage** depuis la [dernière version](../../releases/latest).
2. Rendez-le exécutable et démarrez-le : faites un clic droit dessus → Propriétés → "Autoriser l'exécution du fichier comme programme", ou dans un terminal `chmod +x aGoldenDiagnose.AppImage` puis `./aGoldenDiagnose.AppImage`. Il n'y a rien à installer.

S'il ne démarre pas, votre système peut manquer de FUSE 2, qui est utilisé par les AppImages (sur Ubuntu 22.04 et versions ultérieures : `sudo apt install libfuse2`, ou `libfuse2t64` sur 24.04). Il ne demande jamais de droits d'administrateur lui-même.

## Ce qui nécessite uniquement les droits administrateur

Tout fonctionne sans droits administrateur. En tant qu'administrateur (clic droit → Exécuter en tant qu'administrateur, ou l'option **Exécuter en tant qu'administrateur** de aGoldenHub sur sa carte), aGoldenDiagnose effectue ceci sans que Windows ne demande à chaque fois (sans cela, l'invite propre à Windows demande à chaque fois) :

- L'activation ou la désactivation des **vidages mémoires** pour un jeu.
- La vérification de la **santé du disque** (usure, température, erreurs).
- Les corrections de la carte réseau **⚡ … pour moi** (et leur **Annuler**).

## Ce que cela touche sur votre PC

**Windows**

| | |
|---|---|
| **Reads** | La liste des programmes en cours d'exécution (pour détecter le démarrage et la fermeture d'un jeu surveillé), les fichiers journaux et de vidage de mémoire (crash-dump) dans les dossiers des jeux que vous surveillez, le journal des événements Windows, et les lectures matérielles (processeur, mémoire, carte graphique, disques et leurs capteurs de température, adaptateurs réseau, et les paramètres d'alimentation et de pilote de l'adaptateur réseau après une interruption internet, toutes en lecture seule). |
| **Writes** | Tout dans un seul dossier, `C:\Users\<you>\aGolden\aGoldenDiagnose` : ses rapports et journaux dans `Files` (ou `Documents\aGolden\aGoldenDiagnose\Files` ou `Documents\aGoldenDiagnose`, si une version antérieure les y conservait déjà : rien n'est déplacé automatiquement), ses paramètres dans `Settings` (déplacés une fois depuis `%APPDATA%\aGoldenDiagnose`), votre clé Claude (si vous en ajoutez une) chiffrée pour votre compte Windows (DPAPI) dans `Settings\vault.json`, jamais en texte clair, et un rapport que vous exportez sous forme de .zip, ou un rapport d'incident que vous enregistrez sous forme de .txt, dans `Exports` à côté des rapports (ou `Downloads\aGoldenDiagnose` si celui-ci contient encore des fichiers). Lorsque vous appuyez sur **Update** ou **Force update**, il télécharge la nouvelle version et remplace son propre .exe avec celle-ci. Lorsque **Watch my PC** est activé, il conserve également ses deux dernières minutes de lectures (utilisation et températures du processeur, de la carte graphique et de la mémoire, ainsi que les 5 noms de programmes les plus actifs) dans `last-readings.json` dans son dossier de paramètres, afin qu'un arrêt soudain puisse être expliqué après le redémarrage ; la désactivation de **Watch my PC** supprime ce fichier. Rien d'autre. |
| **A note from aGoldenHub** | Uniquement si vous utilisez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) et cliquez sur cette application lorsqu'elle est déjà ouverte, et que Windows n'autorise pas le Hub à afficher la fenêtre lui-même (l'application se trouve dans la barre d'état système) : le Hub écrit `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, contenant un horodatage et rien d'autre. L'application recherche ce fichier environ deux fois par seconde, le supprime et amène sa fenêtre au premier plan. Si l'application ne l'a pas récupéré après environ une seconde, le Hub le supprime lui-même ; l'application supprime également un fichier restant au démarrage. Rien n'est lu dans la note et rien n'est envoyé en ligne. `quit.txt` fonctionne de la même manière : aGoldenHub le laisse avant de mettre à jour ou de fermer l'application, et une seconde copie de cette application le laisse lorsque vous choisissez **Force close it and open this one** ; la copie ouverte le supprime et quitte de manière normale. |
| **Modifications de Windows** | Aucune, sauf si vous appuyez sur **Turn on** sur l'une des **Fixes you can undo** (ci-dessous), ou activez **Start with Windows** ou **Keep alive**, qui ajoutent l'application aux programmes qui démarrent lorsque vous vous connectez (la méthode Windows normale, pas de tâche planifiée ni de service). Leur désactivation les supprime à nouveau. Avec **Keep alive** activé, l'application et son petit assistant se relancent mutuellement si l'un d'eux est arrêté. Le bouton **Crash dumps…** sur un jeu, si vous l'utilisez, demande à Windows (une fois, avec une invite administrateur) de conserver un petit vidage de mémoire pour ce jeu ; le réappuyer le désactive. Les boutons **… for me** sous une interruption internet, si vous en appuyez sur un (deux fois) et acceptez l'invite administrateur de Windows, modifient ce paramètre de votre carte réseau en l'une des options répertoriées par la carte elle-même ; **Undo** sous **What you changed** le rétablit. Les **Windows shortcuts** sur l'onglet PC ouvrent simplement les outils Windows (comme le Gestionnaire de périphériques) ; ils ne modifient rien par eux-mêmes. |
| **Administrator rights** | Inutiles. Seuls les boutons optionnels **Deep check (as administrator)** et **Crash dumps…** les demandent, une fois chacun, et uniquement lorsque vous les appuyez. |
| **Game files** | Jamais modifiés. Il lit uniquement les journaux et les vidages de mémoire. Il ne touche pas à la mémoire d'un jeu ni à son anti-triche. **Verify the game's files** demande simplement au lanceur du jeu de les vérifier (le lanceur effectue la vérification). L'origine d'un jeu est lue dans les fichiers que les lanceurs conservent eux-mêmes (les manifestes d'installation d'Epic dans `C:\ProgramData\Epic`, le fichier `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state`, les dossiers XboxGames / WindowsApps). |
| **Fixes you can undo** | Uniquement lorsque vous appuyez sur **Turn on** sur un rapport, et uniquement dans vos propres paramètres Windows (HKCU, pas administrateur) : `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (un mot sur la ligne .exe de ce jeu : désactivation des optimisations d'écran plein, exécution en tant qu'administrateur, mise à l'échelle DPI élevée par le jeu, mode de compatibilité Windows 8 ou 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (un paramètre sur la ligne .exe de ce jeu : la carte graphique haute performance, Auto HDR désactivé, optimisations pour les jeux en fenêtrés désactivées ; et sur sa ligne `DirectXUserGlobalSettings`, taux de rafraîchissement variable désactivé pour chaque jeu), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (enregistrement en arrière-plan de la barre de jeu), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (captures de la barre de jeu), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 et `AutoGameModeEnabled` = 0 (le bouton Xbox, mode jeu), et le plan d'alimentation en cours d'utilisation (l'application exécute la commande Windows `powercfg.exe` pour le lire, pour définir les performances élevées, et sur Annuler pour rétablir celui qui était en cours d'utilisation ; pas d'administrateur). Une ligne de jeu peut contenir plusieurs de ces éléments ; l'activation ou l'annulation de l'un d'eux ne modifie que son propre mot ou paramètre. **Run as administrator** donne à ce jeu un accès complet à votre PC ; Windows le demande à chaque démarrage, et certains jeux ou anti-triches refusent de s'exécuter de cette manière. Ce qui existait auparavant est conservé dans `fixes.json` dans son dossier de paramètres, avec le chemin d'accès de l'exécutable de chaque jeu qu'il a modifié (un chemin peut contenir votre nom d'utilisateur Windows) ; il reste sur votre PC et n'est jamais inclus dans un rapport ou une exportation. **Undo** le rétablit exactement. Réinitialiser ou Désinstaller (Zone de danger) les rétablit tous en premier. |
| **Shader caches** | Uniquement lorsque vous appuyez sur **Clear shader caches…** sur un rapport et confirmez : il vide les caches de shaders des pilotes graphiques dans `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) et `C:\ProgramData\NVIDIA Corporation\NV_Cache`, ainsi que le cache de shaders Steam du jeu. |

**Linux**

| | |
|---|---|
| **Reads** | Ce que Linux publie sur l'exécution des programmes dans `/proc` (le même endroit que `top` lit), les fichiers de log et de crash des jeux que vous surveillez (pour les jeux exécutés via Proton ou Wine, dans le propre préfixe de ce jeu), le log système via `journalctl` (crashs, le pilote graphique, manque de mémoire, erreurs matérielles et de disque), et les lectures matérielles depuis `/sys`, `df` et, sur les cartes NVIDIA, `nvidia-smi`. |
| **Writes** | Tout dans un seul dossier, `~/aGolden/aGoldenDiagnose` : ses rapports et logs dans `Files` (ou `~/Documents/aGoldenDiagnose`, si une version antérieure les y conservait déjà), ses paramètres dans `Settings` (déplacés là depuis `~/.config/aGoldenDiagnose`), et un rapport que vous exportez en .zip, ou un rapport d'incident que vous enregistrez en .txt, dans `Exports` à côté des rapports (ou `~/Downloads/aGoldenDiagnose` si celui-ci contient encore des fichiers). Lorsque vous appuyez sur **Update** ou **Force update**, il télécharge la nouvelle AppImage et la place à la place de l'ancienne. Si vous utilisez l'option de lancement Steam (ci-dessous) : le script `~/aGolden/aGoldenDiagnose/agd-run.sh`, et quelques petits fichiers par jeu exécuté dans `~/aGolden/aGoldenDiagnose/runs`, supprimés une fois le rapport créé (ou après 7 jours). Lorsque **Watch my PC** est activé, il conserve également ses deux dernières minutes de lectures (utilisation et températures du processeur, de la carte graphique et de la mémoire, et jusqu'à 5 noms de programmes les plus actifs) dans `last-readings.json` dans son dossier de paramètres ; désactiver **Watch my PC** supprime ce fichier. Rien d'autre. |
| **Modifications du système** | Aucun, à moins que vous n'activiez **Start when I sign in** ou **Keep alive**, qui placent un petit fichier, `~/.config/autostart/aGoldenDiagnose.desktop`, dans votre propre dossier de démarrage automatique, ou **Show in the applications menu**, qui en place un dans `~/.local/share/applications`. Les désactiver les supprime. Avec **Keep alive** activé, son assistant redémarre l'application si elle est arrêtée. |
| **Administrator rights** | Jamais requis. Seul le bouton optionnel **Deep check (asks for your password)**, lorsque vous l'appuyez, exécute `smartctl` via l'invite de mot de passe de votre système (`pkexec`) pour lire l'état de santé de chaque disque. Il ne fait que lire. |
| **Game files** | Jamais modifiés. Il ne s'attache pas aux jeux (pas de ptrace), ne lit pas leur mémoire et ne touche pas à leur anti-triche. **Verify the game's files** demande uniquement à Steam de les vérifier. |
| **Shader caches** | Uniquement lorsque vous appuyez sur **Clear shader caches…** sur un rapport et confirmez : il vide `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` et le cache de shaders Steam du jeu. |

Linux ne permet pas à un programme externe de savoir comment un jeu s'est terminé, ou si sa fenêtre a cessé de répondre. L'application reconnaît elle-même un plantage à partir de ce qu'il laisse derrière lui : un vidage mémoire enregistré par systemd, un rapport de plantage dans `/var/crash` (Ubuntu, Mint), une ligne dans le journal système, les fichiers de plantage et les journaux du jeu. Le bouton **Crash dumps…** (seulement pour Windows) n'est pas affiché.

### L'option de lancement Steam (Linux, facultatif)

Pour avoir le tableau complet, lancez un jeu via un petit script : **Settings → Linux → Copiez l'option de lancement**, puis collez-la dans Steam dans les **Properties → General → Launch options** du jeu. Elle ressemble à `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Utilisiez-vous l'option de lancement avant cette version ? Elle se trouvait dans `~/.local/share/aGoldenDiagnose`; l'application l'a déplacée et a laissé un fichier de deux lignes à l'ancien emplacement qui redirige vers le nouveau script, afin que vos jeux continuent de démarrer. Collez la nouvelle option de lancement une fois (Settings l'affiche), puis vous pouvez supprimer l'ancien fichier.

- Le rapport affiche alors le **code de sortie réel** du jeu (ou le signal qui l'a arrêté, comme une erreur de segmentation) et **tout ce que le jeu a affiché** pendant son exécution, ce qui indique souvent ce qui s'est mal passé.
- Les jeux lancés de cette manière sont surveillés même lorsque **Watch games from my launchers by themselves** est désactivé.
- Si aGoldenDiagnose était fermé pendant l'exécution du jeu, le rapport sera créé la prochaine fois qu'il sera ouvert.
- Facultatif : **Le journal propre à Proton** (désactivé jusqu'à ce que vous l'activiez) demande à Proton d'écrire son journal détaillé pour ces exécutions et l'ajoute au rapport. Cela peut ralentir un jeu et augmenter sa taille.
- Le script est un simple fichier texte que vous pouvez lire : il démarre le jeu exactement comme Steam l'a demandé, note quand il a démarré et terminé et son code de sortie, et enregistre ce que le jeu a affiché. Il ne démarre rien d'autre et n'envoie rien nulle part. Pour cesser de l'utiliser, supprimez l'option de lancement dans Steam.

## Ce qu'il envoie sur Internet

Par lui-même : rien. Il n'y a pas de compte, pas de suivi et pas de "rappel à la maison". Rien n'est chargé depuis Internet à l'ouverture : la vérification orthographique de Windows est désactivée, donc aucun dictionnaire orthographique n'est téléchargé.

**Les versions antérieures se connectaient en ligne d'elles-mêmes.** Les versions 1.73 et antérieures vérifiaient cette page pour une nouvelle version d'elles-mêmes, environ une seconde après l'ouverture (et à nouveau après être revenu à l'application après 30 minutes), et sous Windows, elles téléchargeaient un dictionnaire orthographique depuis Google à l'ouverture. Rien n'était installé, et rien concernant vous ou votre PC n'était envoyé au-delà de ce qu'une requête web révèle (votre adresse IP, et à GitHub le nom de l'application), mais cela se produisait sans que vous le demandiez. La version 1.75 corrige ces deux problèmes, et ces anciens téléchargements ont été supprimés de la page des Releases (leur code reste dans l'historique de ce dépôt).

Il se connecte en ligne uniquement pour les éléments suivants, et uniquement lorsque la fonctionnalité correspondante est utilisée :

- **Vérifier les mises à jour** (uniquement lorsque vous appuyez dessus, ou à chaque ouverture de l'application si vous activez **Vérifier les mises à jour à l'ouverture de l'application**, désactivé par défaut) interroge la page des versions de ce dépôt pour obtenir la dernière version. **Mettre à jour** affiche d'abord les notes de version, la date, la taille et le SHA-256, et la télécharge uniquement si vous appuyez sur **Accepter et mettre à jour** (GitHub enregistre votre adresse IP, comme pour tout téléchargement). **Forcer la mise à jour** (Paramètres → Mises à jour, après avoir appuyé dessus une seconde fois) fait de même avec la dernière version, même si vous l'avez déjà. Elle ne se met jamais à jour d'elle-même, et **Paramètres → Me prévenir quand une mise à jour est disponible** désactive la notification lorsqu'une nouvelle version est disponible.
- **Surveiller ma connexion internet** (désactivé par défaut) envoie des requêtes ping à votre routeur, `1.1.1.1` et `8.8.8.8`, et recherche `example.com`, pour vérifier si votre connexion fonctionne.
- **Les boutons de recherche** dans un rapport ouvrent une recherche web dans votre navigateur (Brave Search), y compris la ligne **Patches et mods de la communauté**, qui recherche sur Nexus Mods, GitHub, ModDB et l'Atelier Steam pour ce jeu. L'application elle-même ne demande rien à ces sites et ne télécharge aucun mod.
- **Problèmes connus et correctifs** (sur un rapport, un par un lorsque vous appuyez sur son bouton) interroge un site concernant ce jeu, par son numéro Steam, ou par son nom s'il n'est pas sur Steam. Rien concernant vous ou votre PC n'est envoyé. **PCGamingWiki**: `www.pcgamingwiki.com` (sa page pour le jeu et la liste des sections de cette page). **Steam : notes de patch**: `api.steampowered.com` (la liste des actualités du jeu). **Linux : ProtonDB et anti-triche** (Linux uniquement) : `www.protondb.com` (la note du jeu) et `raw.githubusercontent.com` (la liste Are We Anti-Cheat Yet, le fichier entier). Seuls les titres et les liens sont affichés ; les pages s'ouvrent dans votre navigateur.
- **Rechercher sur Steam** (dans **Choisir le jeu…** / **Ce n'est pas le bon jeu ?**, uniquement lorsque vous appuyez dessus) envoie le nom du jeu que vous avez tapé à `store.steampowered.com` et liste les correspondances, afin que vous puissiez identifier le jeu réel d'un programme. **Rechercher sur PCGamingWiki**, à côté, envoie ce nom à `www.pcgamingwiki.com` et liste ses pages (une version originale et son remaster sont des pages distinctes). Rien d'autre n'est envoyé.
- **Couvertures de jeux provenant des boutiques** (Paramètres, désactivé par défaut) affiche l'image propre à chaque jeu sur sa couverture dans l'onglet Jeux. Les jeux Steam utilisent d'abord l'image que Steam conserve déjà sur votre PC : l'application la lit dans votre dossier Steam (`appcache\librarycache`), uniquement lorsque le paramètre est activé, et rien n'est chargé pour elle ; sinon, l'application interroge `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (jeux Epic), `api.gog.com` (jeux GOG) ou `store.steampowered.com` (tout autre jeu, uniquement lorsqu'un jeu Steam a exactement le même nom). Seul le numéro ou le nom du jeu est envoyé, rien concernant vous ou votre PC. Une image que vous choisissez vous-même (clic droit sur une couverture → **Image de couverture…**) reste sur votre PC et n'est jamais envoyée.
- **Vérifier les nouveaux correctifs** (sur un rapport, uniquement lorsque vous appuyez dessus) télécharge un fichier, `fixes.json`, depuis ce dépôt via `raw.githubusercontent.com`. Rien n'est envoyé. Le fichier contient des textes, des liens et les noms des correctifs que l'application possède déjà ; il ne peut pas ajouter une modification à votre PC que l'application n'offre pas déjà.
- **Expliquer avec l'IA** (facultatif ; rien ne s'affiche tant que **Afficher les fonctionnalités de l'IA** n'est pas activé, et rien n'est envoyé tant que vous n'avez pas choisi une IA et appuyé sur **✨ Expliquer**) envoie le texte de ce rapport uniquement à l'IA choisie dans **Paramètres → IA**, avec votre propre clé :
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Sa liste de modèles est lue depuis `openrouter.ai/api/v1/models` lorsque vous ouvrez ce choix (rien concernant vous n'est envoyé avec). **Les modèles gratuits sont exploités par des fournisseurs qui peuvent conserver ce que vous envoyez ou s'entraîner avec**, l'application l'indique à côté du choix, et les **Paramètres → Confidentialité** de votre compte OpenRouter peuvent désactiver ces fournisseurs.
  - **Autre service:** uniquement l'adresse que vous tapez (elle doit commencer par `https://`, ou `http://` pour un service sur votre propre PC) ; l'application ajoute `/chat/completions` à celle-ci. Rien n'est envoyé nulle part tant que vous n'en avez pas tapé une.
  - **Sur ce PC (Ollama):** uniquement `127.0.0.1` : rien ne quitte le PC.
  - Votre clé est conservée chiffrée sur votre PC (pour votre compte Windows) et ne va qu'à l'adresse de l'IA à laquelle elle appartient. **Tester** envoie un seul mot ("Répondre avec le mot OK").
- **Expliquer chaque rapport individuellement** (facultatif, désactivé par défaut) fait la même chose qu'en appuyant sur **Expliquer**, par lui-même, la première fois qu'un rapport de plantage est ouvert : le texte de ce rapport est envoyé à l'IA que vous avez configurée (l'IA choisie dans Paramètres → IA). Les rapports de jeux qui se sont fermés normalement sont laissés de côté.
- **Poser une question à ce sujet** (sur l'onglet PC, uniquement lorsque vous appuyez sur **✨ Poser une question**) envoie votre question, avec ce que l'application a trouvé et suggéré pour ce problème (pour une déconnexion internet : le nom de la carte réseau, le pilote et les paramètres), à la même IA (celle choisie dans Paramètres → IA, à son adresse ci-dessus). Une longue réponse peut nécessiter jusqu'à 3 requêtes pour une seule question (lorsqu'une réponse atteint la limite de longueur, l'application lui demande de continuer, au maximum deux fois) ; chaque requête compte sur votre propre clé. **Signaler le problème** ouvre simplement le formulaire de signalement de cette page dans votre navigateur ; rien n'est publié tant que vous ne le publiez pas.
- **Trouver des correctifs sur le web** (sur un rapport, uniquement lorsque vous appuyez dessus ; nécessite **Afficher les fonctionnalités de l'IA**, désactivé par défaut, et Claude, ou OpenRouter avec **Autoriser "Trouver des correctifs" à rechercher sur le web via OpenRouter** activé, également désactivé par défaut) envoie ce rapport à votre propre IA, qui recherche des correctifs sur le web : le jeu, l'erreur, ce que la page du rapport affiche (les nombres, les choses à essayer, les correctifs que vous avez activés et leur effet, ce qui tournait d'autre) et, pour chaque journal que l'application a collecté, chaque ligne d'erreur et les 50 dernières lignes (au maximum environ 14 000 caractères de journaux). Votre nom d'utilisateur Windows et le nom de votre PC sont remplacés par `*` avant que quoi que ce soit ne soit envoyé. Cela va à `api.anthropic.com` (Claude) ou `openrouter.ai` (OpenRouter) uniquement.
- **Températures provenant de LibreHardwareMonitor** (uniquement si vous l'exécutez) : l'application lit les températures du processeur, de la mémoire et de la carte mère à partir du serveur web propre à LibreHardwareMonitor sur votre PC (`127.0.0.1:8085`), car Windows ne peut pas les fournir sans pilote. Rien ne quitte le PC, et rien n'est demandé tant qu'il n'est pas en cours d'exécution (il revérifie tous les 2 minutes).
- **Relevés de MSI Afterburner** (uniquement avec l'option **Utiliser les relevés d'un outil de surveillance déjà en cours d'exécution** activée ; elle est désactivée par défaut, et uniquement si vous exécutez MSI Afterburner) : l'application lit le bloc de relevés que MSI Afterburner partage sur votre PC (sa mémoire partagée, en lecture seule) et l'utilise uniquement pour un relevé qu'elle ne peut pas obtenir elle-même : la charge de la carte graphique, la température, la mémoire vidéo et la puissance (c'est ainsi que les cartes AMD et Intel les obtiennent), ainsi que la charge et la température du processeur. Ses autres relevés (vitesses des ventilateurs, tensions, fréquences d'horloge, taux de rafraîchissement…) sont répertoriés sous la tuile à laquelle ils appartiennent, avec les noms propres à l'outil. Rien ne quitte le PC, rien n'est démarré ou installé, et les paramètres de MSI Afterburner ne sont pas modifiés. Idée : B.K.
- **Températures en Celsius, Fahrenheit ou Kelvin** : Paramètres → PC et internet → **Afficher les températures en** (Celsius par défaut ; le graphique de température d'un rapport reste en °C).
- **D'où provient un relevé** est écrit à côté de celui-ci : cliquez sur la tuile Processeur, Mémoire ou Carte graphique dans l'onglet PC, et chaque valeur se termine par sa source (Windows, l'outil propre au pilote graphique, LibreHardwareMonitor ou MSI Afterburner). Une liste **Sources** en dessous affiche toutes les sources qui ont une valeur en ce moment ; avec deux ou plus, vous cliquez sur celle que la tuile doit afficher (conservée dans les paramètres de l'application ; **Par défaut** annule cela).

## Vérifier par vous-même

Rien n'est caché ou obscurci : les fichiers des téléchargements sont ceux-ci, tels quels. Vous pouvez ouvrir le .exe avec 7-Zip, ou exécuter l'AppImage avec `--appimage-extract`, et comparer.

- **Le code** se trouve dans `desktop/` (l'application elle-même), `web/` (les écrans), `desktop/win-reader.js` (la partie qui demande à Windows la liste des processus, le journal des événements et le matériel ; voir "Comment il communique avec Windows" ci-dessus) et `desktop/linux-helper.js` (la même chose pour Linux).
- **Vérifiez le SHA-256 d'un téléchargement.** Les notes de publication listent le SHA-256 de chaque fichier (GitHub l'affiche également, à côté de chaque fichier sur la page de publication). Sous Windows, dans PowerShell :

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

Sur Linux : `sha256sum aGoldenDiagnose.AppImage`. Les deux doivent correspondre.
- **Les téléchargements sont construits ici, en toute transparence.** Chaque version est créée par les propres machines de GitHub à partir du code de ce dépôt : consultez l'onglet **Actions**. Les notes de version indiquent le SHA-256 de chaque fichier et un lien vers l'exécution qui l'a créé. Chaque version est d'abord créée en tant que **brouillon** : ses fichiers sont scannés et testés, et seulement ensuite est-elle publiée manuellement. La fonction de vérification des mises à jour de l'application ne voit jamais que les versions publiées.
- **Chaque téléchargement comporte une attestation signée.** GitHub signe un enregistrement indiquant exactement quelle exécution de construction, à partir de quel commit de ce dépôt, a créé chaque fichier. Avec l'[outil en ligne de commande GitHub](https://cli.github.com), vous pouvez vérifier un téléchargement vous-même :

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

- **Fichiers binaires vérifiés :** le fichier `aGoldenDiagnose.exe`, l'AppImage et `aGoldenDiagnose-windows.zip` sont vérifiés par rapport au build original. Si le fichier a été modifié après sa création ici, la vérification échoue.
- **Analyses antivirus :** lorsque les notes de publication incluent des liens VirusTotal, `aGoldenDiagnose.exe`, l'AppImage et `aGoldenDiagnose-windows.zip` y ont été envoyés immédiatement après leur création, et les liens montrent ce que pensent d'eux environ 70 moteurs antivirus.
- **Pas de serveur de logs, pas de téléchargement caché.** Les logs de l'application restent sur votre PC. Les seuls endroits auxquels elle se connecte sont listés ci-dessus, dans la section "Ce qu'elle envoie sur Internet".
- **Compilez-le vous-même sur Windows,** avec Node.js 22 :

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

Le résultat est `desktop\dist\aGoldenDiagnose.exe`.
- **Compilez-le vous-même sur Linux,** avec Node.js 22 :

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

Le résultat est `desktop/dist/aGoldenDiagnose.AppImage`.

## Removing it

**Windows:** le moyen le plus simple est **Paramètres → Zone de danger → Désinstaller** : cela rétablit les **Corrections que vous pouvez annuler**, supprime l'application du démarrage avec Windows et du menu Démarrer, supprime ses paramètres dans `C:\Users\<you>\aGolden\aGoldenDiagnose`, puis vous indique où se trouve `aGoldenDiagnose.exe` afin que vous puissiez le supprimer. Vos rapports (son dossier `Files`) restent intacts, sauf si vous cochez **Supprimer également mes fichiers enregistrés** dans la fenêtre contextuelle ; un dossier que vous avez choisi pour les rapports reste toujours en place. Manuellement : désactivez d'abord les corrections (**Annuler** sur un rapport, ou supprimez les valeurs listées sous **Corrections que vous pouvez annuler** ci-dessus), désactivez **Démarrer avec Windows** et **Maintenir actif** s'ils sont activés, quittez l'application (clic droit sur son icône à côté de l'horloge → Quitter), puis supprimez `aGoldenDiagnose.exe` et `C:\Users\<you>\aGolden\aGoldenDiagnose` (ou désinstallez-la depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Paramètres → Zone de danger → Désinstaller** supprime ses paramètres dans `~/aGolden/aGoldenDiagnose` ainsi que ses entrées d'autodémarrage et de menu, et vous indique où se trouve l'AppImage ; vos rapports restent intacts, sauf si vous cochez la case. Manuellement : désactivez **Démarrer lorsque je me connecte**, **Maintenir actif** et **Afficher dans le menu des applications** si vous les aviez activés, supprimez l'option de lancement de vos jeux dans Steam si vous l'avez utilisée, quittez l'application depuis son icône de la zone de notification, supprimez l'AppImage et `~/aGolden/aGoldenDiagnose` (et `~/.local/share/aGoldenDiagnose/agd-run.sh`, s'il est encore présent d'une ancienne version).

## Notes

- **Pas de synchronisation dans cette copie.** Cette copie ne propose pas de synchronisation et aucun moyen de se connecter à un serveur de synchronisation. Les versions jusqu'à 1.118 affichaient par erreur un commutateur **Utiliser Claude via mon serveur de synchronisation** dans les Paramètres ; il n'a jamais rien fait ici (rien n'a été envoyé), et cette page décrivait incorrectement la synchronisation jusqu'au 1er décembre 2026.
- Windows 10 et 11, 64 bits. Linux, 64 bits, avec systemd (la plupart des distributions) pour la lecture des journaux système.
- La lecture de la température et de la consommation d'énergie de la carte graphique nécessite une carte NVIDIA sous Windows, ou MSI Afterburner en cours d'exécution avec l'option activée (toute carte) ; sous Linux, cela fonctionne également avec les cartes AMD. Le reste fonctionne avec n'importe quelle carte.
- Le masquage de vos noms lors de l'exportation remplace votre nom d'utilisateur, le nom de votre dossier personnel et le nom de votre PC partout où ils apparaissent (les noms de moins de 3 lettres sont laissés tels quels, car ils pourraient correspondre à des mots courants). D'autres éléments qu'un jeu écrit dans ses propres journaux, comme un nom de joueur dans le jeu, restent tels quels : vérifiez le fichier .zip avant de l'envoyer si cela est important pour vous.
- L'icône de la barre d'état système sous Linux nécessite un bureau qui affiche les icônes de la barre d'état système (KDE, Cinnamon, Xfce le font ; GNOME nécessite l'extension AppIndicator).
- **Steam Deck :** utilisez-le en mode Bureau. En mode Jeu, il n'y a pas de barre d'état système et pas de fenêtre à laquelle basculer ; l'option de lancement Steam enregistre toujours chaque exécution, et le rapport est généré la prochaine fois que vous ouvrez l'application en mode Bureau.
- **Steam installé en tant que Flatpak :** Steam ne peut pas voir le script de l'option de lancement tant que vous ne l'autorisez pas une fois : `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Utilisation des graphiques par jeu : cartes NVIDIA via `nvidia-smi` ; cartes AMD et Intel via les propres compteurs par programme du noyau (aucun outil supplémentaire n'est nécessaire).
- Il s'agit d'un projet personnel, fourni tel quel, sans garantie. Il n'est affilié à aucun jeu, lanceur ou fabricant de matériel.
- Vous avez trouvé un problème ? Ouvrez un problème sur ce dépôt (le formulaire vous rappelle de ne pas inclure de données personnelles). Vous avez trouvé un problème de sécurité ? Veuillez le signaler en privé, comme l'explique [SECURITY.md](.github/SECURITY.md).

## Ce qui a changé

Chaque version et toutes les modifications qu'elle contient sont disponibles dans le [changelog](CHANGELOG.md). Chaque publication liste également les fichiers modifiés et renvoie vers les différences exactes.

## Licence

MIT : voir [LICENSE](LICENSE).
