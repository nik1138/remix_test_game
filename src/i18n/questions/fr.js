// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Dans le mode framework de React Router (le successeur de Remix), quelle est l'idée centrale ?",
    "options": [
      "Les routes sont uniquement des fichiers HTML statiques générés à la compilation",
      "Chaque écran doit récupérer ses propres données avec useEffect dans le navigateur",
      "Les modules de route définissent loaders, actions et UI, et le framework gère le rendu serveur, le chargement des données et les mutations",
      "Le routage est entièrement géré par un serveur écrit à la main"
    ],
    "correctIndex": 2,
    "explanation": "Les routes en mode framework exécutent les loaders sur le serveur pour les documents et lors des navigations côté client, et les actions gèrent les mutations, tandis que les composants React rendent l'UI.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Où l'arborescence des routes est-elle normalement déclarée en mode framework de React Router ?",
    "options": [
      "Dans package.json sous une clé routes",
      "Dans un fichier de configuration des routes tel que app/routes.ts à l'aide d'assistants comme route() et index()",
      "Dans le composant racine avec un tableau de liens JSX codé en dur",
      "Dans une table de base de données lue à l'exécution"
    ],
    "correctIndex": 1,
    "explanation": "La configuration des routes exporte un RouteConfig construit avec des assistants tels que route, index, layout et prefix, et le framework en déduit l'arborescence des routes.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Que fait l'assistant route() dans la configuration des routes ?",
    "options": [
      "Il crée une migration de base de données pour le chemin donné",
      "Il compile uniquement un type TypeScript",
      "Il remplace la nécessité d'un fichier de module de route",
      "Il enregistre une route avec un chemin d'URL, un fichier de module de route et des enfants optionnels"
    ],
    "correctIndex": 3,
    "explanation": "route(path, file, children) associe un motif d'URL à un module ; les children imbriquent des routes sous celle-ci.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Qu'est-ce qui fait d'une route une route index ?",
    "options": [
      "C'est la première route par ordre alphabétique dans la configuration",
      "Elle n'a pas de chemin propre et se rend lorsque le chemin parent correspond exactement",
      "Elle redirige toujours vers la page d'accueil",
      "Elle a un chemin se terminant par /index"
    ],
    "correctIndex": 1,
    "explanation": "Une route index ajoutée avec index(file) remplit uniquement l'Outlet du layout parent pour l'URL exacte du parent.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Comment les routes enfants imbriquées se rendent-elles à l'intérieur d'un layout parent en mode framework ?",
    "options": [
      "Le parent importe directement les composants enfants et les rend par leur nom",
      "L'enfant remplace entièrement le layout parent",
      "Le framework concatène le JSX de tous les modules correspondants",
      "Le parent rend un Outlet et la route enfant correspondante y apparaît"
    ],
    "correctIndex": 3,
    "explanation": "Les routes correspondantes forment une branche ; chaque parent rend Outlet à l'endroit où est placée l'UI de son enfant correspondant.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une route layout (sans chemin) ?",
    "options": [
      "Une route avec une UI et un loader facultatif mais sans segment d'URL propre, utilisée pour regrouper des enfants",
      "Une route qui n'existe que sur les viewports mobiles",
      "Une route sans composant ni loader",
      "Une route définie uniquement en CSS"
    ],
    "correctIndex": 0,
    "explanation": "Les routes layout enveloppent les enfants avec une UI ou des données partagées sans ajouter de segment de chemin.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Comment les segments URL dynamiques tels que products/:productId sont-ils exposés à un loader ?",
    "options": [
      "Sous forme de nombres convertis automatiquement par le framework",
      "Uniquement via useSearchParams dans le composant",
      "Sous forme de valeurs chaîne dans l'objet params passé aux arguments du loader",
      "Dans le corps de la requête"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres d'URL sont toujours des chaînes ; les loaders les reçoivent dans params et doivent les analyser ou les valider.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Quelle valeur un segment splat capture-t-il pour files/* lorsque l'URL est /files/a/b.txt ?",
    "options": [
      "Uniquement le dernier segment b.txt",
      "Un tableau de segments [a, b.txt]",
      "Rien, les splats sont ignorés",
      "La chaîne a/b.txt"
    ],
    "correctIndex": 3,
    "explanation": "Un * final capture le reste du chemin, barres obliques incluses, sous forme d'un seul paramètre chaîne nommé *.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Comment la correspondance de routes classe-t-elle un segment statique face à un segment dynamique à la même position ?",
    "options": [
      "Le segment statique l'emporte car il est plus spécifique",
      "Le segment dynamique l'emporte car il est plus flexible",
      "La route déclarée en premier l'emporte toujours",
      "Le chemin le plus court l'emporte toujours"
    ],
    "correctIndex": 0,
    "explanation": "Le routeur attribue des scores aux branches de sorte que les segments statiques priment sur les dynamiques, indépendamment de l'ordre de déclaration.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'aucune route ne correspond à l'URL et qu'il n'existe pas de route attrape-tout ?",
    "options": [
      "Une page blanche avec le statut 200 est servie",
      "Le loader le plus proche est appelé avec des params vides",
      "Le framework rend l'ErrorBoundary racine avec une réponse 404",
      "Le navigateur affiche sa propre page hors ligne"
    ],
    "correctIndex": 2,
    "explanation": "Les URL sans correspondance produisent une 404 qui remonte jusqu'à l'ErrorBoundary le plus proche, normalement celui de la racine.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "error-boundaries"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Quand un loader s'exécute-t-il ?",
    "options": [
      "Une seule fois au démarrage du serveur pour chaque route",
      "Sur le serveur pour la requête initiale du document et pour les navigations côté client vers sa route",
      "Uniquement dans le navigateur après l'hydratation",
      "Uniquement lorsqu'un formulaire est soumis"
    ],
    "correctIndex": 1,
    "explanation": "Les loaders s'exécutent sur le serveur pour les documents SSR et sont rappelés via le protocole de données basé sur fetch lors des navigations SPA.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Quels arguments un loader en mode framework reçoit-il ?",
    "options": [
      "Un objet avec params, request et context",
      "Uniquement les objets bruts req et res de Node",
      "Une seule chaîne d'URL",
      "Des props du composant parent"
    ],
    "correctIndex": 0,
    "explanation": "LoaderArgs fournit params pour les valeurs du chemin, la Request standard du web et le contexte de chargement du serveur.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Sous quel nom un composant de route peut-il accéder à ses propres données de loader dans le style Remix classique ?",
    "options": [
      "Avec useActionData()",
      "Uniquement avec un objet global window.loaderData",
      "Avec useLoaderData() limité à cette route",
      "Uniquement via document.cookie"
    ],
    "correctIndex": 2,
    "explanation": "useLoaderData renvoie les données de la route qui rend le composant ; les parents se lisent avec useRouteLoaderData.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Dans les types React Router générés, à quoi Route.ComponentProps donne-t-il accès à un composant ?",
    "options": [
      "À des props non typées devant être converties en any",
      "À loaderData, actionData, params typés et aux props liées pour ce module de route",
      "À des modèles de base de données directs",
      "À l'objet requête du serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les props typées du composant sont générées à partir des exports du module de route, de sorte que loaderData correspond au type de retour du loader.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Que se passe-t-il si un module de route n'exporte aucun loader ?",
    "options": [
      "Le framework signale une erreur à la compilation",
      "Un objet vide est toujours fourni",
      "Les données du loader parent y sont copiées",
      "Son loaderData vaut undefined et aucune requête de loader n'est nécessaire pour cette route"
    ],
    "correctIndex": 3,
    "explanation": "Les routes sans loaders n'ont simplement pas de données de loader ; les enfants ou les parents conservent les leurs.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Comment un loader peut-il provoquer une redirection ?",
    "options": [
      "En renvoyant une chaîne commençant par un slash",
      "En lançant ou en renvoyant une réponse redirect()",
      "En appelant useNavigate dans le loader",
      "En définissant un cookie nommé redirect"
    ],
    "correctIndex": 1,
    "explanation": "Les loaders peuvent lancer redirect(...) ou le renvoyer ; le framework le transforme en réponse de redirection ou en navigation côté client.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Comment un loader peut-il signaler une 404 pour une ressource introuvable ?",
    "options": [
      "En renvoyant null, ce qui signifie toujours 404",
      "En appelant notFound() depuis un hook client",
      "En renvoyant un tableau vide",
      "En lançant une Response avec le statut 404, ce qui rend l'ErrorBoundary le plus proche"
    ],
    "correctIndex": 3,
    "explanation": "Lancer une Response remonte jusqu'à l'ErrorBoundary le plus proche avec ce statut ; renvoyer des données est réservé aux chargements réussis.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Comment se comportent les loaders de toutes les routes imbriquées correspondantes lors d'une navigation ?",
    "options": [
      "Ils s'exécutent en parallèle sur le serveur plutôt qu'en cascade",
      "Le parent d'abord, puis l'enfant uniquement une fois le parent entièrement terminé, toujours",
      "L'enfant d'abord, puis le parent",
      "Seul le loader de l'enfant le plus profond s'exécute"
    ],
    "correctIndex": 0,
    "explanation": "Le framework appelle les loaders correspondants en parallèle (simultanément), ce qui évite les cascades de requêtes imbriquées.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Pourquoi les loaders doivent-ils conserver le code réservé au serveur, comme l'accès à la base de données, à l'intérieur d'eux-mêmes ?",
    "options": [
      "Parce que les loaders s'exécutent toujours aussi dans le navigateur",
      "Parce que les bases de données ne peuvent pas être appelées depuis les actions",
      "Le code des loaders est retiré du bundle client, donc les secrets et les imports serveur restent hors du navigateur",
      "Parce que les composants ne peuvent pas importer de bases de données pour des raisons de style uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les exports serveur des modules de route sont retirés des bundles client, ce qui fait des loaders un endroit sûr pour les imports réservés au serveur et les secrets.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Quel est un avantage de conserver l'accès aux données dans les loaders plutôt que dans useEffect ?",
    "options": [
      "useEffect ne peut pas du tout appeler fetch",
      "Les loaders fonctionnent sans aucun serveur après le déploiement",
      "Les composants n'ont jamais besoin d'états de chargement dans les frameworks",
      "Les données sont rendues sur le serveur dès le premier affichage et évitent une cascade de fetch côté client"
    ],
    "correctIndex": 3,
    "explanation": "Les loaders serveur livrent les données avec le HTML, ce qui améliore le premier rendu et évite les cascades pilotées par les effets.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Comment un composant parent lit-il les données du loader d'une route parente depuis un composant enfant ?",
    "options": [
      "Avec useRouteLoaderData en utilisant l'id de la route parente",
      "Avec useLoaderData, qui fusionne automatiquement tous les ancêtres",
      "En important la fonction loader parente et en l'appelant dans l'enfant",
      "Via props.children"
    ],
    "correctIndex": 0,
    "explanation": "useLoaderData est limité à la route ; useRouteLoaderData(id) lit les données d'une route ancêtre précise.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Que contrôle l'export shouldRevalidate ?",
    "options": [
      "Si un composant peut se rendre ou non",
      "Si TypeScript vérifie le loader",
      "Si un loader s'exécute à nouveau lors d'une revalidation après des actions ou des navigations",
      "Si la route est prérendue"
    ],
    "correctIndex": 2,
    "explanation": "shouldRevalidate reçoit des indicateurs tels que actionResult et les URL, et peut éviter des appels de loader redondants.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Quand la revalidation a-t-elle normalement lieu après une mutation ?",
    "options": [
      "Jamais, les pages doivent être rechargées manuellement",
      "Après la fin d'une action, les loaders des routes actives se réexécutent pour que l'UI montre des données fraîches",
      "Uniquement lors d'un rechargement complet du navigateur",
      "Uniquement si l'action renvoie une redirection vers la même page"
    ],
    "correctIndex": 1,
    "explanation": "Le framework revalide les données après les actions pour que loaders et composants restent synchronisés avec les mutations.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Comment un loader peut-il lire des valeurs de chaîne de requête telles que ?q=shirt ?",
    "options": [
      "Depuis new URL(request.url).searchParams",
      "Depuis params.q automatiquement",
      "Depuis useActionData uniquement",
      "Depuis l'en-tête Cookie"
    ],
    "correctIndex": 0,
    "explanation": "Les chaînes de requête ne sont pas des paramètres de chemin ; les loaders les analysent à partir de l'URL de la requête.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une route ressource ?",
    "options": [
      "Une route qui ne sert que des images statiques depuis le disque",
      "Une route avec un composant mais sans URL",
      "Un module de route avec un loader ou une action qui renvoie des données ou une Response et ne rend aucune UI",
      "Une route définie dans un fichier CSS"
    ],
    "correctIndex": 2,
    "explanation": "Les routes ressources alimentent des endpoints tels que sitemap.xml ou des téléchargements en renvoyant directement des Responses.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "routing"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Quels exports un module de route peut-il fournir en mode framework ?",
    "options": [
      "Uniquement un composant par défaut, rien d'autre",
      "Un composant par défaut plus loader, action, meta, headers, ErrorBoundary, HydrationFallback et leurs variantes côté client",
      "Uniquement des chaînes HTML",
      "Uniquement des fonctions serveur sans UI"
    ],
    "correctIndex": 1,
    "explanation": "Les modules de route sont l'unité de convention : exports serveur, exports UI et exports client peuvent coexister dans un même fichier.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "À quoi sert HydrationFallback ?",
    "options": [
      "Aux polices de secours pour le document",
      "À un repli de base de données lorsque le loader échoue",
      "Au style des pages d'erreur uniquement",
      "À l'UI affichée pendant l'hydratation ou pendant le chargement d'un clientLoader au premier rendu"
    ],
    "correctIndex": 3,
    "explanation": "Lorsque les données viennent d'un clientLoader, HydrationFallback se rend à la place du composant jusqu'à ce que les données soient prêtes.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Quel est le rôle de l'export clientLoader ?",
    "options": [
      "Exécuter des requêtes de base de données dans le navigateur",
      "Charger des données dans le navigateur, par exemple lorsque seules des API client ou le stockage local sont disponibles",
      "Remplacer le loader serveur pour les données sensibles",
      "Générer du HTML statique à la compilation"
    ],
    "correctIndex": 1,
    "explanation": "clientLoader s'exécute sur le client lors des navigations et ne doit pas toucher aux secrets ; il complète les loaders serveur.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Que permet de contrôler le renvoi de data() depuis un loader ?",
    "options": [
      "Uniquement l'inférence TypeScript",
      "Le chemin de la route",
      "Les clés de chiffrement des cookies",
      "Le code de statut et les en-têtes en plus des données renvoyées"
    ],
    "correctIndex": 3,
    "explanation": "L'assistant data() enveloppe une valeur avec des options de réponse telles que le statut et les en-têtes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "meta-and-headers"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Comment les données des loaders imbriqués correspondants sont-elles tenues séparées ?",
    "options": [
      "Chaque route conserve ses propres données de loader indexées par id de route",
      "Elles sont fusionnées en un seul objet où les clés ultérieures écrasent les précédentes",
      "Seul le résultat le plus profond est conservé",
      "Elles sont stockées dans le session storage"
    ],
    "correctIndex": 0,
    "explanation": "Les données sont stockées par id de route, de sorte que les loaders parent et enfant peuvent renvoyer en toute sécurité des formes différentes.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Quel devient l'état de navigation pendant qu'une navigation par Link est en cours ?",
    "options": [
      "idle",
      "submitting",
      "loading",
      "destroyed"
    ],
    "correctIndex": 2,
    "explanation": "useNavigation signale loading pendant les transitions côté client et submitting pendant qu'une mutation de formulaire ou de fetcher est en cours.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Qu'apporte NavLink par rapport à Link ?",
    "options": [
      "La soumission automatique de formulaire",
      "Le préchargement serveur des actions",
      "L'accès à la base de données dans le composant",
      "Le style de l'état actif et la gestion d'aria-current selon l'emplacement actuel"
    ],
    "correctIndex": 3,
    "explanation": "NavLink sait si sa cible correspond à l'URL actuelle et applique des classes ainsi que aria-current=\"page\".",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Que fait prefetch=viewport sur un Link ?",
    "options": [
      "Il précharge les données de la route cible lorsque le lien entre dans le viewport",
      "Il précharge uniquement au focus clavier",
      "Il soumet le formulaire le plus proche",
      "Il télécharge toutes les routes de l'application"
    ],
    "correctIndex": 0,
    "explanation": "Les modes de préchargement tels que intent, viewport et render réchauffent les données de route avant le clic.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Pourquoi utiliser ScrollRestoration à la racine ?",
    "options": [
      "Pour charger les images en différé",
      "Pour persister l'état des formulaires",
      "Pour restaurer les positions de défilement lors des navigations retour et avant, et réinitialiser le défilement sur les nouvelles pages",
      "Pour chiffrer les cookies"
    ],
    "correctIndex": 2,
    "explanation": "ScrollRestoration se coordonne avec la position dans l'historique du routeur pour gérer le défilement.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "route-modules"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Comment un layout peut-il transmettre des valeurs typées aux enfants rendus dans son Outlet ?",
    "options": [
      "Uniquement via une variable globale",
      "Via le contexte d'Outlet lu avec useOutletContext dans les descendants",
      "Via document.title",
      "Via l'héritage des params du loader"
    ],
    "correctIndex": 1,
    "explanation": "Le contexte d'Outlet est le canal typé d'un layout vers les routes imbriquées sans prop drilling.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "typescript"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Quel est le type des paramètres d'URL dans un loader ?",
    "options": [
      "Des chaînes, même pour des segments à apparence numérique tels que 42",
      "Des nombres lorsque le segment ne contient que des chiffres",
      "Des nombres si la route déclare un schéma",
      "Le JSON quelconque envoyé par le client"
    ],
    "correctIndex": 0,
    "explanation": "Les params sont analysés depuis le chemin de l'URL sous forme de chaînes, donc des conversions comme Number(params.id) sont nécessaires.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Quelle valeur serveur est disponible pour les loaders sous forme de context en mode framework ?",
    "options": [
      "Le localStorage du navigateur",
      "Les props du composant parent",
      "Le contexte de chargement fourni par le gestionnaire de l'adaptateur serveur, par exemple l'authentification ou des handles de base de données",
      "Les variables CSS générées"
    ],
    "correctIndex": 2,
    "explanation": "Les serveurs de type createRequestHandler passent un objet context que les loaders et actions peuvent utiliser pour des services partagés.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Comment l'export headers contribue-t-il à une réponse de document ?",
    "options": [
      "Il définit uniquement des balises meta HTML",
      "Il fusionne et peut remplacer les en-têtes apportés par les loaders et actions des routes correspondantes",
      "Il remplace automatiquement le Content-Type",
      "Il s'exécute uniquement dans le navigateur"
    ],
    "correctIndex": 1,
    "explanation": "L'export headers reçoit les en-têtes des loaders et actions et décide des en-têtes finaux du document.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Que renvoie l'export meta ?",
    "options": [
      "Une seule chaîne HTML",
      "Des en-têtes de réponse HTTP",
      "Des définitions de champs de formulaire",
      "Un tableau de descripteurs meta tels que les entrées title, name et property, fusionnés depuis les routes correspondantes"
    ],
    "correctIndex": 3,
    "explanation": "meta() renvoie des descripteurs rendus par le composant Meta ; les routes enfants peuvent remplacer les titres.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Quel composant rend les descripteurs meta collectés depuis les exports meta des routes ?",
    "options": [
      "Scripts",
      "Meta, généralement placé dans le layout racine",
      "Outlet",
      "ScrollRestoration"
    ],
    "correctIndex": 1,
    "explanation": "Le composant Meta émet des balises link et meta à partir des exports meta des routes correspondantes.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Où appartiennent les composants Links et Scripts en mode framework ?",
    "options": [
      "Dans chaque route feuille",
      "Uniquement dans les ErrorBoundary",
      "Dans le fichier de configuration des routes",
      "Dans le composant document du layout de la route racine"
    ],
    "correctIndex": 3,
    "explanation": "Le layout racine rend la coque html avec Meta, Links, Outlet, ScrollRestoration et Scripts.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "navigation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Que devient une page enfant lorsque l'Outlet est omis d'un composant layout parent ?",
    "options": [
      "L'UI de la route enfant n'est pas rendue même si son loader peut s'exécuter",
      "L'enfant est ajouté automatiquement après le parent",
      "Le composant parent est remplacé par l'enfant",
      "Une erreur de compilation survient toujours"
    ],
    "correctIndex": 0,
    "explanation": "Sans Outlet, il n'y a aucun emplacement pour l'UI enfant correspondante, donc elle n'apparaît jamais.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Que fournit une route layout sans chemin avec un loader à ses enfants ?",
    "options": [
      "Un segment d'URL égal à son nom de fichier",
      "Des redirections automatiques pour les enfants",
      "Une exécution de loader partagée et éventuellement des données partagées pour chaque navigation enfant",
      "Du CSS pour les routes enfants"
    ],
    "correctIndex": 2,
    "explanation": "Les layouts sans chemin regroupent des routes pour partager loaders et UI sans changer les URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Pourquoi est-il important de valider les params dans un loader ?",
    "options": [
      "Parce que les params sont toujours des nombres",
      "Parce que TypeScript les efface à l'exécution",
      "Parce que les composants ne peuvent pas lire les params",
      "Les params viennent de l'URL et sont des chaînes contrôlées par un attaquant"
    ],
    "correctIndex": 3,
    "explanation": "Les loaders doivent analyser et valider les params avant de les utiliser dans des requêtes afin d'éviter erreurs et risques d'injection.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Que permet le signal abort de la requête du loader ?",
    "options": [
      "Annuler le travail serveur en cours lorsque la requête est interrompue par le client",
      "Annuler la compilation TypeScript",
      "Arrêter les animations CSS",
      "Interrompre la validation de formulaire dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "request.signal permet aux loaders de propager l'annulation aux fetch et aux requêtes lorsque des navigations sont interrompues.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Comment les erreurs de loader sans frontière proche sont-elles gérées ?",
    "options": [
      "Elles sont ignorées silencieusement",
      "Elles font toujours planter le processus serveur",
      "Elles remontent jusqu'à l'ErrorBoundary racine",
      "Elles rendent le layout parent deux fois"
    ],
    "correctIndex": 2,
    "explanation": "Les throws non gérés des loaders se propagent dans la branche de routes jusqu'à l'ErrorBoundary le plus proche.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Quel est l'avantage principal de data() par rapport au renvoi d'un objet nu depuis un loader lors de la définition d'un 201 ?",
    "options": [
      "Il rend les données disponibles en CSS",
      "Il attache le statut et les en-têtes à la réponse de données",
      "Il saute la sérialisation",
      "Il chiffre le payload"
    ],
    "correctIndex": 1,
    "explanation": "data(value, { status, headers }) est le moyen pris en charge d'ajouter des métadonnées de réponse aux données de loader ou d'action.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Lorsqu'une navigation est interrompue par une navigation plus récente, que devient le premier résultat de loader ?",
    "options": [
      "Il est écarté et les données de la route la plus récente l'emportent",
      "Les deux résultats sont fusionnés dans l'UI",
      "Le premier résultat est mis en cache indéfiniment",
      "Le navigateur recharge le document"
    ],
    "correctIndex": 0,
    "explanation": "Le routeur annule les navigations périmées afin que les composants reflètent toujours le dernier emplacement.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Comment le framework décide-t-il quelles données de loader un Hook de composant voit lorsque plusieurs ancêtres ont aussi des loaders ?",
    "options": [
      "useLoaderData fusionne automatiquement chaque ancêtre",
      "Seules les données du loader racine sont jamais renvoyées",
      "useLoaderData est limité à la route propre du composant ; les ancêtres nécessitent useRouteLoaderData avec leur id de route",
      "Les composants enfants reçoivent les données parent via props.children"
    ],
    "correctIndex": 2,
    "explanation": "Les données de loader sont indexées par id de route, donc chaque composant doit demander les données de route précises dont il a besoin.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Quel usage judicieux y a-t-il à renvoyer une Response complète depuis un loader ?",
    "options": [
      "Renvoyer les données de page pour le typage de useLoaderData",
      "Servir des téléchargements ou des fichiers générés tels que sitemap.xml ou des exports CSV depuis une route ressource",
      "Déclencher une navigation côté client",
      "Définir directement l'état d'un composant"
    ],
    "correctIndex": 1,
    "explanation": "Une Response brute contourne la sérialisation des données, ce qui convient aux téléchargements, flux et documents générés.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Étant donné la route \"concerts/:city\" et une requête vers /concerts/trending où coexistent une route statique \"concerts/trending\" et la route dynamique, laquelle se rend ?",
    "options": [
      "La route dynamique concerts/:city avec city=trending",
      "Aucune, la correspondance est ambiguë et provoque une erreur",
      "La route déclarée en premier dans le fichier",
      "La route statique concerts/trending"
    ],
    "correctIndex": 3,
    "explanation": "Les segments statiques sont mieux classés que les segments dynamiques, donc /concerts/trending correspond à la route statique.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Étant donné un loader : export async function loader({ params }) { return { id: params.productId }; } pour /products/42, qu'est-ce que params.productId ?",
    "options": [
      "Le nombre 42",
      "La chaîne \"42\"",
      "undefined jusqu'à analyse dans le composant",
      "Le chemin entier /products/42"
    ],
    "correctIndex": 1,
    "explanation": "Les paramètres de chemin sont des chaînes extraites de l'URL, donc productId vaut la chaîne 42.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Étant donné : function Layout() { return <div>Header only</div>; } avec une route enfant, mais sans Outlet, que rend l'enfant ?",
    "options": [
      "L'enfant sous l'en-tête automatiquement",
      "L'enfant remplace l'en-tête",
      "Une erreur de compilation du framework",
      "Rien ; l'UI enfant n'a aucun emplacement et n'est pas affichée"
    ],
    "correctIndex": 3,
    "explanation": "Les routes enfants se rendent dans Outlet ; sans lui, le composant enfant correspondant n'apparaît jamais.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Quelle URL active un enfant index de la route \"dashboard\" déclarée avec index(\"routes/dashboard/index.tsx\") ?",
    "options": [
      "/dashboard exactement",
      "/dashboard/index",
      "/dashboard/settings",
      "Toute URL sous /dashboard"
    ],
    "correctIndex": 0,
    "explanation": "Les routes index correspondent lorsque le chemin parent est exact et qu'aucun segment enfant ne suit.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Étant donné : export function loader() { throw new Response(\"Gone\", { status: 404 }); } Que se rend-il ?",
    "options": [
      "Une page vide avec le statut 200",
      "Le composant avec loaderData null",
      "L'ErrorBoundary le plus proche avec une réponse 404",
      "Une redirection vers l'accueil"
    ],
    "correctIndex": 2,
    "explanation": "Lancer une Response remonte jusqu'à l'ErrorBoundary le plus proche en portant ce statut et ce corps.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Étant donné : export function loader() { return redirect(\"/login\"); } pour un visiteur non authentifié, que se passe-t-il lors d'une requête de document ?",
    "options": [
      "Le composant se rend avec des données undefined",
      "Un ErrorBoundary rend une page 302",
      "Le résultat du loader est stocké dans un cookie",
      "Le navigateur reçoit une réponse de redirection vers /login"
    ],
    "correctIndex": 3,
    "explanation": "Renvoyer ou lancer redirect() produit une réponse de redirection plutôt que des données de composant.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Étant donné : export async function loader({ params }) { const n = Number(params.id); return { n }; } pour /items/007, qu'est-ce que n ?",
    "options": [
      "Le nombre 7",
      "La chaîne \"007\"",
      "NaN car les zéros initiaux échouent",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Number() analyse le paramètre chaîne 007 en le nombre 7 après que le loader l'a converti explicitement.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Étant donné : const url = new URL(request.url); const q = url.searchParams.get(\"q\"); pour /search?q=hats, qu'est-ce que q ?",
    "options": [
      "undefined car les chaînes de requête nécessitent useActionData",
      "Un objet { q: hats }",
      "La chaîne \"hats\"",
      "La chaîne ?q=hats"
    ],
    "correctIndex": 2,
    "explanation": "Les loaders lisent les valeurs de requête depuis searchParams de request.url pendant le SSR et les requêtes de données de navigation.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Étant donné <NavLink to=\"/invoices\" className={({ isActive }) => isActive ? \"active\" : \"\"}>, lorsque l'emplacement est /invoices, quelle classe s'applique ?",
    "options": [
      "Rendez-vous",
      "active",
      "La chaîne vide ne s'applique jamais",
      "invoices"
    ],
    "correctIndex": 1,
    "explanation": "NavLink passe isActive à la fonction className afin que les liens correspondants puissent être stylés.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Étant donné <Link to=\"/pricing\" prefetch=\"viewport\">, quand le préchargement a-t-il lieu ?",
    "options": [
      "Lorsque le lien défile jusqu'au viewport",
      "Uniquement au clic",
      "À chaque survol de n'importe quel lien",
      "Au démarrage du serveur pour toutes les routes"
    ],
    "correctIndex": 0,
    "explanation": "Le préchargement viewport réchauffe les données de la route cible dès que le lien devient visible.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Étant donné un composant enfant appelant useRouteLoaderData(\"routes/dashboard\") où ce parent a renvoyé { user }, que reçoit-il ?",
    "options": [
      "Ses propres données de loader fusionnées avec celles du parent",
      "undefined car seul useLoaderData fonctionne dans les enfants",
      "Les données du loader de la route parente { user }",
      "Les données d'action du parent"
    ],
    "correctIndex": 2,
    "explanation": "useRouteLoaderData lit les données de loader pour l'id de route précis depuis n'importe quel endroit situé en dessous.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Étant donné un layout : <Outlet context={{ user }} /> et un enfant : const { user } = useOutletContext(); qu'obtient l'enfant ?",
    "options": [
      "Le résultat du loader parent automatiquement",
      "La valeur user passée via le contexte d'Outlet",
      "Une copie de document.cookie",
      "Les props du Link cliqué"
    ],
    "correctIndex": 1,
    "explanation": "Le contexte d'Outlet propage les valeurs du layout aux descendants sans prop drilling.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "typescript"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Étant donné un fichier de route ressource exportant uniquement un loader renvoyant new Response(csv, { headers }), une requête GET donne quoi ?",
    "options": [
      "Un composant rendu avec loaderData",
      "Une redirection vers le chemin de la route",
      "Un ErrorBoundary",
      "Le corps de réponse CSV sans UI HTML"
    ],
    "correctIndex": 3,
    "explanation": "Les routes ressources renvoient des Responses brutes et ne rendent aucune UI, idéales pour les flux et les téléchargements.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Étant donné la configuration de routes prefix(\"admin\", [route(\"users\", \"...\"), route(\"settings\", \"...\")]) avec un layout, quels chemins en résultent ?",
    "options": [
      "/users et /settings sans préfixe",
      "/admin/users et /admin/settings sous le layout",
      "Des fichiers admin/users.html",
      "Seul /admin correspond"
    ],
    "correctIndex": 1,
    "explanation": "prefix() regroupe les routes sous un préfixe de chemin partagé tout en conservant leur imbrication de layout.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Deux loaders correspondants journalisent leurs heures de démarrage ; le framework les exécute en parallèle. Quel est l'effet pratique ?",
    "options": [
      "Les durées s'additionnent toujours",
      "Le loader enfant ne s'exécute jamais si le parent est lent",
      "Les loaders ne s'exécutent qu'en parallèle dans le navigateur",
      "Le temps total se rapproche du loader le plus lent plutôt que de la somme des deux"
    ],
    "correctIndex": 3,
    "explanation": "Les loaders concurrents évitent les cascades, donc la latence de navigation suit le loader correspondant le plus lent.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Étant donné une route exportant uniquement clientLoader et HydrationFallback, qu'est-ce qui s'affiche au tout premier rendu client avant la résolution du clientLoader ?",
    "options": [
      "HydrationFallback",
      "Le composant par défaut avec des données vides",
      "Toujours une page blanche",
      "L'ErrorBoundary racine"
    ],
    "correctIndex": 0,
    "explanation": "HydrationFallback sert d'écran d'attente pendant le chargement des données réservées au client lors de l'hydratation, puis le composant se rend.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Étant donné un loader qui attend une promesse lente avant de la renvoyer au lieu de la renvoyer non attendue pour le streaming, que se passe-t-il ?",
    "options": [
      "La promesse se diffuse automatiquement sans Suspense",
      "La promesse est ignorée",
      "Le document et la navigation attendent cette promesse avant de rendre les données",
      "Le résultat du loader devient une promesse en attente dans le composant"
    ],
    "correctIndex": 2,
    "explanation": "Attendre dans le loader bloque la réponse ; renvoyer la promesse sans l'attendre permet les modèles de streaming.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "streaming"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Étant donné un loader renvoyant new Response(\"plain\", { status: 200 }) depuis une route UI, que reçoit useLoaderData ?",
    "options": [
      "La chaîne plain comme loaderData",
      "Un objet { status: 200 }",
      "undefined et le composant se rend normalement",
      "Aucun objet de données de loader utilisable ; la Response brute devient la réponse du document"
    ],
    "correctIndex": 3,
    "explanation": "Renvoyer une Response complète court-circuite la gestion des données, ce qui est destiné aux routes de type ressource.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Étant donné useNavigation() pendant une transition au clic d'un Link avant la fin des loaders, navigation.state vaut quoi ?",
    "options": [
      "loading",
      "submitting",
      "idle",
      "pending"
    ],
    "correctIndex": 0,
    "explanation": "Les navigations côté client mettent l'état à loading jusqu'à la validation des nouvelles données de route.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Étant donné un loader : return data({ created: true }, { status: 201 }); qu'emporte la réponse de données interne ?",
    "options": [
      "Une redirection vers la ressource créée",
      "Le rendu d'un ErrorBoundary",
      "Le statut 201 avec le payload de données sérialisé",
      "Uniquement des en-têtes, aucun payload"
    ],
    "correctIndex": 2,
    "explanation": "data() associe le payload à des options de réponse telles qu'un statut 201.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Étant donné la configuration de route route(\"files/*\", ...) et l'URL /files/a/b/c, le paramètre splat vaut quoi ?",
    "options": [
      "Un tableau [\"a\", \"b\", \"c\"]",
      "La chaîne \"a/b/c\"",
      "Uniquement le dernier segment c",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le paramètre * capture le chemin restant, barres obliques incluses, sous forme d'une seule chaîne.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Étant donné export function meta() { return [{ title: \"Invoices\" }]; } et la racine rend <Meta />, qu'apparaît-il dans l'en-tête du document ?",
    "options": [
      "Un élément title avec le texte Invoices (sauf si un enfant le remplace)",
      "Un en-tête HTTP title: Invoices",
      "Rien avant l'hydratation client",
      "Un cookie nommé title"
    ],
    "correctIndex": 0,
    "explanation": "Les descripteurs meta des routes correspondantes sont rendus sous forme de balises head par le composant Meta.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Étant donné root.tsx rendant <ScrollRestoration /> et une navigation retour, quel est le comportement attendu ?",
    "options": [
      "Le défilement saute toujours au milieu",
      "La page se recharge depuis le serveur",
      "La position de défilement précédente est restaurée",
      "Les champs de formulaire sont effacés"
    ],
    "correctIndex": 2,
    "explanation": "ScrollRestoration s'intègre à l'historique du routeur pour restaurer les positions lors des navigations pop.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Étant donné useRouteLoaderData appelé avec un id de route sans loader, qu'est-ce qui est renvoyé ?",
    "options": [
      "Toujours un objet vide",
      "undefined",
      "Les données du parent le plus proche",
      "Une erreur lancée"
    ],
    "correctIndex": 1,
    "explanation": "Les routes sans loaders n'ont aucune donnée de loader stockée, donc le hook renvoie undefined.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Étant donné un composant écrit export default function Page({ loaderData }: Route.ComponentProps) renvoyant loaderData.message, d'où vient le type de message ?",
    "options": [
      "D'une interface globale écrite manuellement",
      "De useActionData à l'exécution",
      "Du fichier de configuration des routes",
      "De l'inférence à partir du type de retour du loader du même module de route"
    ],
    "correctIndex": 3,
    "explanation": "Les types Route générés lient les props du composant à la forme de retour du loader pour cette route.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Étant donné un <Form> en GET soumis à /search avec un champ nommé q et la valeur boots, vers quelle URL navigue-t-il ?",
    "options": [
      "/search avec q dans le corps de la requête",
      "/search?q=boots et le loader voit boots dans searchParams",
      "Une action POST avec FormData",
      "/search/boots comme paramètre de chemin"
    ],
    "correctIndex": 1,
    "explanation": "Les formulaires GET sérialisent les champs dans la chaîne de requête et naviguent comme un lien.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Étant donné <Link to=\"..\" relative=\"route\"> dans une route imbriquée, vers où se résout-il ?",
    "options": [
      "Toujours un segment de chemin plus haut dans l'URL",
      "La racine de l'application",
      "Le dossier parent du système de fichiers",
      "Un niveau de route plus haut dans la hiérarchie des routes"
    ],
    "correctIndex": 3,
    "explanation": "Les liens relatifs à la route se résolvent par rapport aux routes correspondantes plutôt qu'aux segments bruts de l'URL.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Étant donné <Link to=\"/x\" reloadDocument>, le clic provoque quoi ?",
    "options": [
      "Un chargement complet du document au lieu d'une transition côté client",
      "Une soumission de fetcher",
      "Uniquement une réinitialisation du défilement",
      "Un préchargement de tous les enfants"
    ],
    "correctIndex": 0,
    "explanation": "reloadDocument désactive la navigation SPA et effectue une navigation navigateur normale.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Étant donné un loader utilisant await fetch(url, { signal: request.signal }) et l'utilisateur quitte la page au milieu de la requête, que devient le fetch ?",
    "options": [
      "Il continue et écrase la nouvelle page",
      "Il devient un POST",
      "Il est interrompu lorsque le signal de la requête se déclenche",
      "Il est automatiquement réessayé indéfiniment"
    ],
    "correctIndex": 2,
    "explanation": "Passer request.signal propage l'annulation aux fetch sous-jacents.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Étant donné des routes parent et enfant exportant toutes deux ErrorBoundary, et le loader enfant lance une erreur, quelle frontière se rend ?",
    "options": [
      "Toujours l'ErrorBoundary du parent",
      "Toujours la frontière racine",
      "Aucune frontière ; le serveur plante",
      "L'ErrorBoundary de l'enfant"
    ],
    "correctIndex": 3,
    "explanation": "Les erreurs remontent jusqu'à la frontière la plus proche dans la branche correspondante, ici l'enfant.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Étant donné export function shouldRevalidate() { return false; } et une action se termine sur la page, que deviennent les données du loader ?",
    "options": [
      "Les loaders sont sautés pour la revalidation sauf si d'autres règles les forcent, donc les données peuvent être stale",
      "Les loaders se réexécutent toujours",
      "La page redirige vers l'accueil",
      "Les données d'action remplacent les données du loader"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer false exclut le loader de la revalidation, échangeant la fraîcheur contre moins de requêtes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Étant donné une route layout sans chemin enveloppant /settings et /billing, une navigation vers /billing exécute quels loaders ?",
    "options": [
      "Uniquement le loader billing",
      "Uniquement le loader du layout",
      "Le loader du layout plus le loader billing, en parallèle",
      "Tous les loaders de l'application"
    ],
    "correctIndex": 2,
    "explanation": "Les loaders de la branche correspondante incluent les layouts sans chemin, donc leurs loaders s'exécutent pour chaque navigation enfant.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Étant donné un module de route UI sans export par défaut mais avec un loader, qu'est-ce qui se rend pour ce chemin ?",
    "options": [
      "La valeur de retour du loader sous forme de texte",
      "Aucune UI de page ; la route se comporte comme un module de type ressource plutôt qu'un écran",
      "Le composant parent repoussé vers le bas",
      "Toujours une page d'erreur du framework"
    ],
    "correctIndex": 1,
    "explanation": "Sans composant par défaut, il n'y a rien à rendre comme UI pour les navigations correspondantes.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Étant donné des params passés au loader d'une route enfant dont le parent a aussi :teamId, les params du loader enfant incluent quoi ?",
    "options": [
      "À la fois ses propres params et le paramètre teamId hérité de la branche",
      "Uniquement le segment le plus profond",
      "Uniquement les params déclarés dans son propre chemin",
      "Rien tant que useParams n'est pas appelé"
    ],
    "correctIndex": 0,
    "explanation": "Les params du loader contiennent tous les params correspondants le long de la branche de routes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Étant donné une route index sous \"reports\" avec son propre loader, visiter /reports déclenche quoi ?",
    "options": [
      "Uniquement le layout avec un Outlet vide",
      "Une redirection vers /reports/index",
      "Le loader du layout reports (le cas échéant) et le loader index, rendant l'index dans l'Outlet",
      "Le loader reports est sauté"
    ],
    "correctIndex": 2,
    "explanation": "Les routes index correspondent au chemin parent exact et leurs loaders s'exécutent pour cette URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Étant donné : const { pathname } = useLocation(); à /invoices/9, pathname vaut quoi ?",
    "options": [
      "\"9\"",
      "\"/invoices/9\"",
      "Un objet avec des segments",
      "undefined dans les composants"
    ],
    "correctIndex": 1,
    "explanation": "useLocation expose les parties de l'URL actuelle, dont pathname sous forme de chaîne.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Étant donné un loader renvoyant { items: [] } et le composant lisant loaderData.items.length, après une navigation client avec des données fraîches, le composant reçoit quoi ?",
    "options": [
      "Les items SSR périmés indéfiniment",
      "Les données d'action à la place",
      "undefined à chaque navigation",
      "Les items nouvellement chargés pour cette route"
    ],
    "correctIndex": 3,
    "explanation": "Les navigations côté client échangent les données du loader pour que les composants rendent les données correspondantes les plus récentes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Étant donné <Link prefetch=\"intent\" to=\"/heavy\">, quand le préchargement commence-t-il ?",
    "options": [
      "Uniquement lorsque le lien entre dans le viewport",
      "Lorsque l'utilisateur survole ou focalise le lien (intent)",
      "Immédiatement pour chaque lien au montage",
      "Après la fin du clic"
    ],
    "correctIndex": 1,
    "explanation": "Le préchargement intent attend des signaux de survol ou de focus indiquant que l'utilisateur a probablement l'intention de naviguer.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Étant donné un fichier de route dans la convention de fichiers Remix v2 nommé routes/concerts.$city.tsx, quel segment de chemin $city crée-t-il ?",
    "options": [
      "Un dossier statique nommé $city",
      "Un paramètre de requête",
      "Un nom de cookie",
      "Un segment dynamique équivalent à :city"
    ],
    "correctIndex": 3,
    "explanation": "Dans le routage par fichiers, un préfixe $ désigne un paramètre de chemin dynamique comme :city dans le routage par configuration.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Étant donné routes/concerts._index.tsx dans la convention par fichiers, de quel type de route s'agit-il ?",
    "options": [
      "Une route index pour le chemin parent concerts",
      "Une route à /concerts/_index",
      "Une route splat",
      "Une route ressource uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le suffixe _index marque une route index correspondant exactement au chemin parent.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Étant donné un loader : const id = params.id; const user = await db.get(id); if (!user) throw new Response(null, { status: 404 }); Que se passe-t-il pour un utilisateur introuvable ?",
    "options": [
      "Le composant se rend avec user undefined et aucune erreur",
      "Une redirection vers login se produit",
      "L'ErrorBoundary le plus proche se rend avec 404",
      "Le loader renvoie automatiquement null"
    ],
    "correctIndex": 2,
    "explanation": "Lancer explicitement une Response 404 est le modèle du framework pour les ressources introuvables.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Étant donné un composant étalant loaderData qui vaut undefined parce que la route n'a pas de loader, le premier contrôle sûr est quoi ?",
    "options": [
      "Le convertir en any et accéder aveuglément aux champs",
      "Présumer qu'un objet vide est injecté",
      "Appeler le loader parent à la place",
      "Vérifier si la route exporte un loader ; protéger ou typer loaderData comme possiblement undefined"
    ],
    "correctIndex": 3,
    "explanation": "loaderData peut valoir undefined pour les routes sans loader, donc le code doit gérer ce cas.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Étant donné : export async function loader({ request }) { return { method: request.method }; } invoqué via une navigation client, method vaut quoi ?",
    "options": [
      "GET",
      "POST",
      "PUT",
      "Ce que le dernier formulaire a utilisé"
    ],
    "correctIndex": 0,
    "explanation": "Les requêtes de données de loader sont des requêtes GET, conformément à la sémantique HTTP des lectures sûres.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Étant donné deux loaders imbriqués où l'enfant lance une erreur et seul le parent a un ErrorBoundary, qu'est-ce qui se rend ?",
    "options": [
      "Le composant enfant avec des données partielles",
      "Une page blanche",
      "L'ErrorBoundary parent remplace la branche à partir du parent vers le bas",
      "La frontière enfant est générée automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "Sans frontière enfant, l'erreur remonte jusqu'à la frontière parente.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Étant donné : <Outlet /> est présent mais le module de la route enfant échoue à la compilation, le SSR initial donne quoi ?",
    "options": [
      "Toujours un Outlet vide silencieux et le statut 200",
      "Le rendu d'un ErrorBoundary à la place de l'UI enfant, géré par la frontière du layout parent",
      "Un repli automatique vers le clientLoader",
      "Le source de l'enfant est montré aux utilisateurs"
    ],
    "correctIndex": 1,
    "explanation": "Les erreurs de module et de rendu sont capturées par les frontières plutôt que de faire planter silencieusement toute la réponse.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "error-boundaries"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Étant donné useParams() dans un composant profondément imbriqué à /teams/7/members/3, il renvoie quoi par défaut ?",
    "options": [
      "Les params fusionnés des routes correspondantes, dont les ids team et member",
      "Uniquement les params de la route la plus profonde",
      "Uniquement le dernier segment",
      "Des nombres pour les segments chiffrés"
    ],
    "correctIndex": 0,
    "explanation": "useParams fusionne les params de la branche correspondante afin que les descendants puissent lire les valeurs des ancêtres.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Étant donné un lien vers une route dont le loader redirige vers /login, un clic normal sur Link aboutit où ?",
    "options": [
      "Sur la page d'origine avec une erreur",
      "Dans un ErrorBoundary affichant 302",
      "/login après suivi de la redirection du loader",
      "Sur une page externe native du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "Les navigations côté client suivent les redirections des loaders et atterrissent sur la route cible de la redirection.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "loaders"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Étant donné du code de loader important une variable d'environnement secrète réservée au serveur, pourquoi est-ce sûr là mais pas importé dans un composant ?",
    "options": [
      "Les composants ne sont jamais packagés",
      "Les exports serveur sont retirés du bundle client, tandis que le code des composants part vers le navigateur",
      "Les variables d'environnement sont chiffrées dans les composants",
      "Les loaders s'exécutent dans le navigateur avec des secrets masqués"
    ],
    "correctIndex": 1,
    "explanation": "Seul le code des loaders et actions peut utiliser des imports réservés au serveur ; le code de composant partagé atteint le client.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Étant donné un export headers renvoyant { \"Cache-Control\": \"public, max-age=60\" } depuis une route adossée à un loader, la réponse du document obtient quoi ?",
    "options": [
      "Une balise meta à la place d'un en-tête",
      "Uniquement un cookie avec cette valeur",
      "Rien sauf si un CDN lit le fichier",
      "Cet en-tête Cache-Control fusionné dans les en-têtes finaux de la réponse"
    ],
    "correctIndex": 3,
    "explanation": "L'export headers contrôle les véritables en-têtes HTTP des réponses de loader et de document.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Étant donné une navigation vers la même URL via un Link avec preventScrollReset, quel comportement de défilement est attendu ?",
    "options": [
      "Le défilement se réinitialise toujours",
      "La position de défilement est conservée au lieu de revenir en haut",
      "La page se recharge entièrement",
      "Le focus se déplace vers le body"
    ],
    "correctIndex": 1,
    "explanation": "preventScrollReset exclut la navigation du comportement par défaut de retour en haut.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quand une action s'exécute-t-elle en mode framework ?",
    "options": [
      "Avant chaque loader lors du chargement initial de la page",
      "Dans le navigateur après le montage du composant",
      "À la compilation pour les pages prérendues",
      "Sur le serveur en réponse à une requête non-GET telle qu'une soumission POST de formulaire"
    ],
    "correctIndex": 3,
    "explanation": "Les actions sont le pendant mutation des loaders et répondent aux requêtes POST, PUT, PATCH et DELETE.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Quels arguments une action reçoit-elle ?",
    "options": [
      "Un objet du même style que les loaders : params, request et context",
      "Uniquement FormData",
      "Un objet de props de composant",
      "Juste le pathname de l'URL"
    ],
    "correctIndex": 0,
    "explanation": "ActionArgs reflète LoaderArgs afin que les mutations puissent lire les params, inspecter la requête et les données de formulaire, et utiliser le contexte serveur.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "typescript"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Où les données renvoyées par une action deviennent-elles disponibles ?",
    "options": [
      "Via useLoaderData automatiquement",
      "Dans document.cookie",
      "Via useActionData dans la route qui possède l'action (ou sa prop actionData)",
      "Uniquement si l'action redirige"
    ],
    "correctIndex": 2,
    "explanation": "Les données d'action renvoyées sont exposées comme actionData au composant de cette route.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Quel modèle suit la redirection après une action POST réussie ?",
    "options": [
      "Renvoyer la même page avec le statut 200 toujours",
      "Lancer une Response 500",
      "Stocker le formulaire dans le session storage",
      "Le modèle Post/Redirect/Get, qui empêche une resoumission accidentelle lors d'une actualisation"
    ],
    "correctIndex": 3,
    "explanation": "Rediriger après une mutation rend les actualisations sûres et garde l'URL favorisable.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Comment les erreurs de validation utilisateur d'une action doivent-elles typiquement être renvoyées ?",
    "options": [
      "Comme données renvoyées, éventuellement avec un statut 400 via data(), afin que le formulaire puisse rendre les erreurs de champs",
      "En lançant une Response, ce qui affiche un ErrorBoundary au lieu du formulaire",
      "En redirigeant vers une page d'erreur",
      "En appelant useNavigate dans l'action"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer les erreurs comme données d'action garde l'utilisateur sur le formulaire avec des messages ; les lancer affiche une frontière.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'une action lance une Response ou une erreur inattendue ?",
    "options": [
      "La valeur renvoyée est utilisée comme données d'action",
      "Le formulaire est effacé silencieusement",
      "L'ErrorBoundary le plus proche se rend, pas useActionData",
      "Le loader se réexécute et ignore l'erreur"
    ],
    "correctIndex": 2,
    "explanation": "Les erreurs lancées remontent aux frontières ; seules les valeurs renvoyées deviennent des données d'action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Comment un fetcher situé sur une autre page peut-il cibler un endpoint d'action ?",
    "options": [
      "Par chaîne d'id de route uniquement dans les chemins d'URL",
      "Avec fetcher.submit ou Form action pointant vers l'URL de la route cible",
      "En important la fonction d'action dans le composant",
      "Les fetchers ne peuvent pas traverser les routes"
    ],
    "correctIndex": 1,
    "explanation": "Fetchers et formulaires soumettent vers un chemin d'URL, permettant à une page de muter les données d'une autre route.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Qu'apporte le fetcher de useFetcher par rapport à un Form ?",
    "options": [
      "La soumission et le chargement d'autres routes sans quitter la page actuelle",
      "La navigation automatique après soumission",
      "Uniquement la validation native de formulaire du navigateur",
      "L'accès serveur à la base de données depuis le client"
    ],
    "correctIndex": 0,
    "explanation": "Les fetchers exécutent des actions ou des loaders en arrière-plan pendant que l'UI actuelle reste en place.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Quels sont les principaux états d'un fetcher ?",
    "options": [
      "mounted, active, done",
      "posting, fetching, cached",
      "idle, submitting pendant que l'action s'exécute, et loading pendant la revalidation ou le chargement des données",
      "waiting, ready, error uniquement"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.state passe par idle, submitting et loading au fur et à mesure des soumissions et des chargements.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Comment un fetcher peut-il charger des données depuis une route GET sans soumettre ?",
    "options": [
      "Avec fetcher.submit utilisant method get uniquement pour les actions",
      "Avec fetcher.load(url), qui appelle le loader de cette route et stocke le résultat dans fetcher.data",
      "En appelant directement la fonction loader",
      "En définissant manuellement fetcher.state"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.load émet une requête de données vers le loader cible et expose le résultat séparément.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Que contient fetcher.formData pendant une soumission de fetcher ?",
    "options": [
      "Les données du loader de la page",
      "Uniquement la progression d'envoi de fichier",
      "Les en-têtes de réponse du serveur",
      "Les champs du formulaire soumis pendant submitting, permettant une UI optimiste"
    ],
    "correctIndex": 3,
    "explanation": "Pendant la soumission, le FormData en attente est accessible, ce sur quoi repose le rendu optimiste.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "optimistic-ui"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Que fournit useNavigation().formData pendant une soumission régulière de Form ?",
    "options": [
      "Des données d'action permanentes après achèvement",
      "Les champs du formulaire en cours pour la soumission de navigation actuelle",
      "Les params du loader pour la route suivante",
      "Les valeurs des cookies"
    ],
    "correctIndex": 1,
    "explanation": "Le formData de navigation existe pendant la soumission puis est effacé, utile pour une UI optimiste sur les navigations.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "optimistic-ui",
      "navigation"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Après une action réussie, quels loaders se revalident normalement ?",
    "options": [
      "Chaque loader de toute l'application",
      "Uniquement le loader racine",
      "Aucun loader sauf redirection manuelle",
      "Les loaders des routes actuellement actives, plus les routes chargées via des fetchers selon les besoins"
    ],
    "correctIndex": 3,
    "explanation": "La revalidation du framework actualise les données des routes actives après la fin des mutations.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Quelles informations shouldRevalidate reçoit-il pour décider d'une réexécution de loader ?",
    "options": [
      "Des indicateurs tels que actionResult, les URL actuelle et suivante, et des détails de formulaire comme formMethod et formAction",
      "Uniquement la valeur de retour du loader",
      "Le schéma de la base de données",
      "Les props des composants"
    ],
    "correctIndex": 0,
    "explanation": "shouldRevalidate peut inspecter comment une navigation ou une mutation a déclenché la revalidation et sauter des rechargements sans rapport.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Comment les composants peuvent-ils déclencher manuellement une revalidation après des changements côté client ?",
    "options": [
      "En appelant uniquement window.location.reload",
      "En mutant directement loaderData",
      "Avec useRevalidator().revalidate()",
      "En émettant un événement storage"
    ],
    "correctIndex": 2,
    "explanation": "Le hook revalidator réexécute les loaders actifs à la demande.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quel encType est requis pour un Form qui envoie des fichiers ?",
    "options": [
      "application/json",
      "text/plain",
      "application/x-www-form-urlencoded uniquement",
      "multipart/form-data"
    ],
    "correctIndex": 3,
    "explanation": "Les champs de fichier sont envoyés en données de formulaire multipart afin que le contenu binaire survive.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Comment une action lit-elle les champs et fichiers envoyés depuis une soumission ?",
    "options": [
      "En attendant request.formData() et en utilisant get ou getAll pour les noms de champs",
      "Depuis useLoaderData dans l'action",
      "Depuis request.json uniquement",
      "Depuis les searchParams de l'URL pour les fichiers"
    ],
    "correctIndex": 0,
    "explanation": "Les actions analysent les soumissions avec formData(), qui inclut les entrées de fichier des champs d'entrée.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Comment une valeur de case à cocher est-elle habituellement détectée côté serveur ?",
    "options": [
      "Elle envoie toujours false booléen lorsque décochée",
      "Uniquement via un champ caché nommé checked",
      "Par présence dans FormData (souvent la chaîne on) versus absence lorsque décochée",
      "En lisant un cookie"
    ],
    "correctIndex": 2,
    "explanation": "Les cases décochées n'envoient rien, donc les contrôles de présence sont le modèle courant.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Pourquoi les champs cachés de formulaire ne doivent-ils jamais être crus pour l'autorisation ou le prix ?",
    "options": [
      "Les champs cachés sont chiffrés par défaut",
      "Les utilisateurs peuvent falsifier toute valeur soumise avant son arrivée au serveur",
      "Le framework les valide automatiquement",
      "Ils ne peuvent pas être modifiés dans les outils du navigateur"
    ],
    "correctIndex": 1,
    "explanation": "Toute valeur soumise par le client est non fiable et doit être revérifiée sur le serveur.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quelle protection intégrée les formulaires du framework obtiennent-ils contre les POST inter-sites ?",
    "options": [
      "Des contrôles d'origine identique tels que la vérification d'Origin par rapport à Host pour les soumissions de formulaire",
      "Des défis CAPTCHA automatiques",
      "Le chiffrement de chaque champ",
      "La désactivation totale des cookies"
    ],
    "correctIndex": 0,
    "explanation": "Le framework rejette les soumissions inter-sites dont l'Origin ne correspond pas, ajoutant une résistance CSRF aux formulaires de l'application.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Comment réduire une double soumission dans l'UI pendant qu'une mutation est en cours ?",
    "options": [
      "En comptant sur le serveur pour toujours ignorer les doublons",
      "En empêchant la redirection après POST",
      "En désactivant les contrôles de soumission selon l'état submitting de navigation ou de fetcher",
      "En utilisant des formulaires GET pour les mutations"
    ],
    "correctIndex": 2,
    "explanation": "L'état en attente issu de la navigation ou d'un fetcher permet à l'UI de désactiver les boutons pendant la soumission.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "fetchers"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "En quoi un fetcher diffère-t-il de useNavigation concernant les loaders d'autres pages ?",
    "options": [
      "Les fetchers ne déclenchent jamais de loaders",
      "Un fetcher peut charger ou soumettre vers des routes non actives sans changer l'emplacement actuel",
      "Les fetchers naviguent toujours",
      "Les fetchers ne fonctionnent que dans la route racine"
    ],
    "correctIndex": 1,
    "explanation": "Les fetchers découplent les appels de données en arrière-plan de l'emplacement actuel.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "navigation"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Lorsque fetcher.submit cible l'action d'une autre route, où apparaissent ses données renvoyées ?",
    "options": [
      "Uniquement dans le composant de la route cible",
      "Automatiquement fusionnées dans les données du loader",
      "Dans document.title",
      "Dans cette instance fetcher.data, pas dans le useActionData de la page actuelle"
    ],
    "correctIndex": 3,
    "explanation": "Chaque fetcher possède ses données, séparées des données d'action de route.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Comment plusieurs fetchers indépendants peuvent-ils être utilisés sur une même page ?",
    "options": [
      "Un seul fetcher peut exister par route",
      "Appeler useFetcher plusieurs fois, éventuellement avec des clés distinctes",
      "Les fetchers doivent partager le fetcher de la page",
      "Utiliser un fetcher et recharger manuellement"
    ],
    "correctIndex": 1,
    "explanation": "Chaque appel à useFetcher est indépendant ; les clés aident à les identifier et à les adresser.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Qu'est-ce qui met à jour l'UI optimiste lorsque l'action serveur finit par échouer ?",
    "options": [
      "La valeur optimiste est conservée indéfiniment",
      "La page plante toujours vers une frontière",
      "Les données d'action écrasent avec un objet d'erreur",
      "La revalidation restaure les données autoritaires du loader, remplaçant l'estimation optimiste"
    ],
    "correctIndex": 3,
    "explanation": "La revalidation après achèvement réconcilie l'UI optimiste avec la vérité serveur, y compris dans les cas d'erreur.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Quel est un modèle courant d'UI optimiste avec un fetcher ?",
    "options": [
      "Rendre l'élément en attente issu de fetcher.formData pendant que fetcher.state vaut submitting",
      "Rendre depuis actionData avant la soumission",
      "Utiliser document.cookie pour les éléments en attente",
      "Masquer la liste jusqu'à la fin du POST"
    ],
    "correctIndex": 0,
    "explanation": "Les données de formulaire en attente donnent un retour instantané pendant l'exécution de l'action.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Quel problème d'identifiant client temporaire survient dans les listes optimistes ?",
    "options": [
      "Les ids serveur sont aléatoires à chaque rendu",
      "Les clés ne peuvent pas changer après insertion",
      "Les ids temporaires doivent ensuite être réconciliés avec les ids serveur après revalidation",
      "Les éléments optimistes n'ont besoin d'aucune clé avant l'enregistrement"
    ],
    "correctIndex": 2,
    "explanation": "Les lignes optimistes utilisent habituellement des clés temporaires remplacées par de vrais enregistrements après revalidation.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Comment une action peut-elle déclarer un statut 400 tout en renvoyant encore des erreurs de champs comme données ?",
    "options": [
      "Lancer data(errors, { status: 400 })",
      "Rediriger avec les erreurs uniquement dans l'URL",
      "Définir le statut dans le composant",
      "Renvoyer data(errors, { status: 400 })"
    ],
    "correctIndex": 3,
    "explanation": "data() attache le statut aux données renvoyées, donc les erreurs restent disponibles pour le formulaire.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Qu'est-ce qui efface actionData pour une route ?",
    "options": [
      "Un cycle ultérieur de navigation ou de soumission de cette route le remplace ou l'efface",
      "Jamais avant la fermeture du navigateur",
      "Uniquement un rechargement complet",
      "Uniquement si l'action lance une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les données d'action sont transitoires par soumission et état de navigation.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Pourquoi GET est-il inapproprié pour les mutations dans les formulaires et fetchers ?",
    "options": [
      "GET ne peut transporter aucune donnée",
      "Les navigateurs bloquent les formulaires GET",
      "Les requêtes GET sont censées être sûres et peuvent être préchargées, mises en cache ou réessayées",
      "Les actions n'acceptent POST que par protocole"
    ],
    "correctIndex": 2,
    "explanation": "Les mutations appartiennent aux méthodes de type POST afin que caches et préchargements ne déclenchent jamais d'effets de bord.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Que renvoie FormData.getAll pour des noms de champs répétés ?",
    "options": [
      "Uniquement la dernière valeur",
      "Un tableau de toutes les valeurs soumises sous ce nom dans l'ordre",
      "Toujours une chaîne jointe par virgules",
      "Une erreur pour les doublons"
    ],
    "correctIndex": 1,
    "explanation": "getAll préserve les champs multivalués tels que les sélections multiples et les entrées répétées.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Comment l'amélioration progressive fonctionne-t-elle pour un Form du framework sans JavaScript ?",
    "options": [
      "Le navigateur poste nativement vers l'URL d'action et le framework répond par une redirection ou du HTML",
      "Le formulaire ne fait rien sans JS",
      "Un service worker est requis",
      "L'utilisateur est envoyé vers une page statique"
    ],
    "correctIndex": 0,
    "explanation": "Les formulaires du framework sont de vrais formulaires HTML, donc ils fonctionnent avant hydratation et sans JS.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "deployment"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Que se passe-t-il si JS appelle e.preventDefault() dans un onSubmit de Form et ne fait rien d'autre ?",
    "options": [
      "Le framework soumet quand même",
      "L'action s'exécute toujours",
      "La soumission du navigateur est arrêtée et l'action ne s'exécute pas sauf si le code soumet manuellement",
      "Une redirection se produit automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault annule le chemin de soumission natif contrôlé par le framework.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Comment les erreurs de fetcher.load sont-elles signalées ?",
    "options": [
      "Elles apparaissent dans fetcher.data comme erreurs",
      "Elles remontent jusqu'à l'ErrorBoundary le plus proche de la branche de route soumettante",
      "Elles sont ignorées silencieusement",
      "Elles deviennent toujours actionData"
    ],
    "correctIndex": 1,
    "explanation": "Les erreurs de loader lancées pendant les chargements de fetcher suivent la propagation aux frontières.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "error-boundaries"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Quelle est la différence, pour l'UX, entre renvoyer des erreurs et les lancer dans une action ?",
    "options": [
      "Lancer affiche mieux les erreurs inline de champs",
      "Renvoyer affiche toujours la frontière",
      "Il n'y a aucune différence",
      "Renvoyer affiche les erreurs en ligne dans le formulaire toujours rendu ; lancer remplace la page par une frontière"
    ],
    "correctIndex": 3,
    "explanation": "Le choix entre retour inline et page d'erreur complète est la distinction UX clé.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Pourquoi valider sur le serveur même si une validation client existe ?",
    "options": [
      "La validation serveur est toujours plus rapide",
      "Les contrôles client sont uniquement UX et peuvent être contournés ; la validation serveur est la frontière de sécurité",
      "Les clients ne peuvent pas soumettre de données invalides",
      "TypeScript garantit la sécurité à l'exécution"
    ],
    "correctIndex": 1,
    "explanation": "La validation et l'autorisation faisant autorité doivent se faire dans les loaders et les actions.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Que devient revalidate après la fin d'un POST de fetcher ?",
    "options": [
      "Il reste idle car les fetchers sautent la revalidation",
      "Il devient submitting indéfiniment",
      "Il navigue vers la route du fetcher",
      "L'état de UseRevalidator passe à loading pendant l'actualisation des loaders actifs, puis idle"
    ],
    "correctIndex": 3,
    "explanation": "Les mutations via fetchers déclenchent aussi la revalidation des données actives.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Comment un formulaire peut-il indiquer la route cible prévue pour un fetcher sur la même page ?",
    "options": [
      "En définissant la prop action du Form ou du fetcher sur le chemin de cette route",
      "En définissant un cookie avec l'id de la route",
      "En appelant useNavigate après la soumission",
      "En important l'action cible"
    ],
    "correctIndex": 0,
    "explanation": "L'URL d'action détermine quelle action de route gère la soumission.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Que renvoie un chargement fetcher réussi dans fetcher.data ?",
    "options": [
      "Les données du loader de la page actuelle",
      "Les données d'action du dernier POST",
      "La valeur de retour du loader de la route cible, typée séparément des données du loader de la page",
      "undefined tant qu'il n'y a pas de soumission"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.load reflète une requête de données de loader limitée au fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Pourquoi les actions devraient-elles renvoyer des redirections après la création de ressources plutôt que les nouvelles données directement ?",
    "options": [
      "Les données renvoyées ne peuvent pas être typées",
      "Les redirections sont requises par HTTP pour un POST",
      "Les actions ne peuvent pas renvoyer d'objets",
      "Les redirections donnent une URL propre, soutiennent un PRG sûr à l'actualisation, et laissent les loaders fournir des données canoniques"
    ],
    "correctIndex": 3,
    "explanation": "Le PRG garde des URL partageables et évite les soumissions en double à l'actualisation.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quel est le rôle des attributs name dans les formulaires du framework ?",
    "options": [
      "Ils deviennent les clés FormData lues par l'action côté serveur",
      "Ils définissent automatiquement des classes CSS",
      "Ils deviennent des paramètres de route",
      "Ils doivent correspondre aux clés d'état du composant"
    ],
    "correctIndex": 0,
    "explanation": "Les actions serveur analysent les champs par leurs noms d'entrée.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Comment useSubmit est-il lié aux fetchers ?",
    "options": [
      "Il remplace les loaders",
      "Il crée toujours un fetcher",
      "useSubmit est une forme hook de soumission sans rendre d'élément Form, utilisant la sémantique de navigation",
      "Il valide automatiquement les fichiers"
    ],
    "correctIndex": 2,
    "explanation": "useSubmit soumet par programmation via le routeur, similaire à un fetcher mais basé sur la navigation.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "fetchers"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Que devient une UI optimiste en attente si l'action redirige vers une autre page ?",
    "options": [
      "L'état optimiste persiste entre les pages",
      "La page optimiste est remplacée par la cible de redirection et ses données de loader",
      "La redirection est ignorée pendant l'optimiste",
      "Les fetchers annulent la redirection"
    ],
    "correctIndex": 1,
    "explanation": "Les redirections valident une nouvelle navigation, écartant la vue optimiste précédente.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "navigation"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Quand un loader doit-il utiliser shouldRevalidate pour renvoyer false pour des changements de recherche ?",
    "options": [
      "Lorsque changer des paramètres de requête sans rapport ne doit pas recharger inutilement des données coûteuses",
      "Toujours pour toute navigation",
      "Jamais, il est ignoré",
      "Uniquement pour les requêtes POST"
    ],
    "correctIndex": 0,
    "explanation": "Un shouldRevalidate personnalisé peut comparer les URL pour éviter des appels de loader redondants.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "À quoi aide fetcher.key ?",
    "options": [
      "À chiffrer les données du fetcher",
      "À définir les noms de cookies",
      "À donner au fetcher une identité stable afin que les composants puissent le retrouver par clé",
      "À nommer les params du loader"
    ],
    "correctIndex": 2,
    "explanation": "Les fetchers avec clé peuvent être récupérés avec useFetcher(key) ailleurs dans l'arbre.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "À quoi sert une action de type ressource ?",
    "options": [
      "À rendre des formulaires",
      "À gérer des envois POST ou des endpoints de type webhook qui renvoient des Responses sans UI",
      "À stocker des données de session",
      "À remplacer les loaders"
    ],
    "correctIndex": 1,
    "explanation": "Les actions sur des routes ressources peuvent traiter des posts binaires ou machine et renvoyer des réponses simples.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "file-uploads"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Comment les entrées de fichier se mappent-elles vers les entrées FormData dans une action ?",
    "options": [
      "Comme chaînes base64 automatiques",
      "Comme paramètres de requête d'URL",
      "Comme données de loader",
      "Comme valeurs File sous le nom de l'entrée, récupérables avec get ou getAll"
    ],
    "correctIndex": 3,
    "explanation": "Les soumissions multipart livrent des objets File à l'action serveur.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Quel est le risque de faire confiance à des ids générés côté client dans les actions ?",
    "options": [
      "Les ids sont toujours chiffrés",
      "Des attaquants peuvent forger des ids pour muter les enregistrements d'autres utilisateurs sans contrôles d'autorisation serveur",
      "Le framework vérifie automatiquement la propriété",
      "Les ids client ne peuvent pas être modifiés"
    ],
    "correctIndex": 1,
    "explanation": "Les actions doivent autoriser chaque id par rapport à l'utilisateur authentifié sur le serveur.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Que indique habituellement l'état loading d'un fetcher après soumission ?",
    "options": [
      "Uniquement le téléchargement d'un envoi de fichier",
      "L'attente de l'hydratation",
      "Une erreur s'est produite",
      "La revalidation des loaders ou le chargement de données de suivi avant le retour à idle"
    ],
    "correctIndex": 3,
    "explanation": "Après la soumission, le fetcher passe à loading pendant l'achèvement de la revalidation.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Pourquoi renvoyer des objets d'erreur structurés depuis les actions plutôt que des chaînes simples pour les formulaires multi-champs ?",
    "options": [
      "Les composants peuvent associer les messages à des champs individuels de façon fiable",
      "Les chaînes ne peuvent pas être rendues",
      "Les objets focalisent automatiquement les entrées",
      "Les données structurées permettent uniquement l'i18n côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Les erreurs indexées par champ rendent le retour de validation inline maintenable.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Étant donné : export async function action({ request }) { const title = (await request.formData()).get(\"title\"); await db.create({ title }); return redirect(\"/posts\"); } Que se passe-t-il après un POST valide ?",
    "options": [
      "Le formulaire reste affiché avec actionData uniquement",
      "Le composant renvoie le formulaire automatiquement",
      "Un enregistrement est créé et le client navigue vers /posts avec des données loader fraîches",
      "Un ErrorBoundary s'affiche"
    ],
    "correctIndex": 2,
    "explanation": "L'action mute puis redirige (PRG), et les loaders cibles s'exécutent à nouveau pour fournir des données fraîches.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Étant donné : return data({ email: \"Invalid\" }, { status: 400 }); depuis une action, que reçoit useActionData dans cette route ?",
    "options": [
      "Rien, car le statut 400 lève une erreur",
      "Une redirection vers une page d'erreur",
      "Uniquement le code de statut",
      "L'objet { email: \"Invalid\" } avec le formulaire toujours affiché"
    ],
    "correctIndex": 3,
    "explanation": "Retourner data avec un statut conserve la charge utile comme données d'action pour des erreurs en ligne.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Étant donné : throw new Response(\"Nope\", { status: 403 }); dans une action, que s'affiche-t-il ?",
    "options": [
      "Le ErrorBoundary le plus proche avec 403",
      "Le formulaire avec actionData contenant Nope",
      "Une redirection silencieuse vers l'accueil",
      "Des données loader inchangées sans UI d'erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les Response levées remontent jusqu'aux boundaries au lieu de devenir des données d'action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Étant donné const f = useFetcher(); f.submit({ title: \"Hi\" }, { method: \"post\", action: \"/posts\" }); pendant l'envoi, que vaut f.state ?",
    "options": [
      "loading",
      "idle",
      "submitting",
      "success"
    ],
    "correctIndex": 2,
    "explanation": "L'envoi d'un fetcher passe l'état à submitting jusqu'à ce que l'action réponde.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Étant donné const f = useFetcher(); f.load(\"/api/stats\"); une fois résolu, où se trouvent les statistiques ?",
    "options": [
      "Dans useLoaderData de la route actuelle",
      "Dans f.data",
      "Dans useActionData",
      "Uniquement dans l'état de navigation"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.load stocke le résultat du loader cible sur cette instance de fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Étant donné un fetcher de suppression pour un élément de liste où le composant vérifie f.formData?.get(\"id\") === item.id && f.state !== \"idle\", que s'affiche-t-il pendant la suppression ?",
    "options": [
      "Le style de suppression optimiste pour cet élément uniquement",
      "Le style de suppression pour chaque élément",
      "Rien, car formData est indisponible",
      "Une navigation complète de la page"
    ],
    "correctIndex": 0,
    "explanation": "La correspondance entre formData en attente et l'id de la ligne active l'UI optimiste par élément.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Étant donné le code d'action : const fd = await request.formData(); const agree = fd.get(\"agree\"); avec une case à cocher non cochée, que vaut agree ?",
    "options": [
      "La chaîne \"false\"",
      "La chaîne \"on\"",
      "null",
      "Le booléen false"
    ],
    "correctIndex": 2,
    "explanation": "Les cases à cocher non cochées sont absentes de FormData, donc get retourne null.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Étant donné des inputs name=\"tag\" répétés trois fois, que retourne fd.getAll(\"tag\") ?",
    "options": [
      "Uniquement la troisième valeur",
      "Un tableau des trois valeurs soumises, dans l'ordre",
      "Une seule chaîne séparée par des virgules",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "getAll collecte chaque valeur pour les noms de champs répétés.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Étant donné <Form method=\"get\"><input name=\"q\" defaultValue=\"shoes\"/></Form> soumis, la navigation va où ?",
    "options": [
      "Un POST vers l'action",
      "/shoes comme chemin",
      "Nulle part sans formulaires JS",
      "L'URL d'action actuelle avec ?q=shoes"
    ],
    "correctIndex": 3,
    "explanation": "Les formulaires GET encodent les champs dans la chaîne de requête.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Étant donné const nav = useNavigation(); pendant un POST de formulaire, que valent nav.state et nav.formData ?",
    "options": [
      "loading sans données de formulaire",
      "submitting, avec les champs en attente disponibles",
      "idle avec des données d'action",
      "submitting avec des données loader"
    ],
    "correctIndex": 1,
    "explanation": "Les envois de formulaire apparaissent comme une navigation submitting avec formData accessible.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation",
      "optimistic-ui"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Étant donné shouldRevalidate({ actionResult, currentUrl, nextUrl }) { return actionResult !== undefined; } après une navigation par lien simple, que font les loaders ?",
    "options": [
      "Ils s'exécutent toujours à nouveau",
      "Ils redirigent",
      "Ils lèvent une erreur",
      "Ils sont ignorés pour cette navigation car il n'y a pas de résultat d'action"
    ],
    "correctIndex": 3,
    "explanation": "Le prédicat lie la revalidation aux mutations et ignore les navigations simples.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Étant donné const revalidator = useRevalidator(); revalidator.state vaut \"loading\", que se passe-t-il ?",
    "options": [
      "Les loaders actifs s'exécutent à nouveau suite à un appel revalidate ou à une mutation",
      "Un formulaire est en cours d'envoi",
      "Le navigateur est hors ligne",
      "L'hydratation a échoué"
    ],
    "correctIndex": 0,
    "explanation": "L'état loading du revalidator signale une revalidation des loaders en cours.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Étant donné un POST de fetcher vers /other qui retourne des données, que reçoit useActionData de la page actuelle ?",
    "options": [
      "Les données retournées fusionnées dans la page",
      "Les données loader de /other",
      "Rien ; le résultat se trouve dans fetcher.data",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Les résultats de fetcher inter-routes restent limités à l'instance du fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Étant donné <Form encType=\"multipart/form-data\"><input type=\"file\" name=\"avatar\"/></Form>, comment l'action lit-elle le fichier ?",
    "options": [
      "request.json().avatar",
      "searchParams.get(\"avatar\")",
      "useLoaderData",
      "formData.get(\"avatar\") comme un File"
    ],
    "correctIndex": 3,
    "explanation": "Les formulaires multipart fournissent des entrées File indexées par le nom de l'input.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Étant donné un Form onSubmit={(e) => e.preventDefault()} sans autre code, que fait sa soumission ?",
    "options": [
      "Rien n'atteint l'action",
      "L'action s'exécute quand même",
      "Un fetcher soumet automatiquement",
      "La page navigue vers l'URL de l'action"
    ],
    "correctIndex": 0,
    "explanation": "preventDefault annule la soumission du framework sauf si le code soumet manuellement.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Étant donné du code d'action validant et retournant { errors: { title: \"Required\" } } sans data(), le composant lit les erreurs depuis quoi ?",
    "options": [
      "useLoaderData",
      "fetcher.data uniquement",
      "useActionData (ou la prop actionData) de cette route",
      "Les paramètres de recherche de l'URL"
    ],
    "correctIndex": 2,
    "explanation": "Les erreurs retournées sont des données d'action, distinctes des données loader.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Étant donné deux fetchers a = useFetcher(\"a\") et b = useFetcher(\"b\"), la soumission de a met à jour quoi ?",
    "options": [
      "Les données des deux fetchers",
      "Uniquement a.data et a.state ; b est indépendant",
      "Directement les données loader de la page",
      "L'état global des fetchers"
    ],
    "correctIndex": 1,
    "explanation": "Des fetchers indépendants conservent un état et des données séparés.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Étant donné du code optimiste affichant fetcher.formData.get(\"title\") pendant submitting, après la revalidation par le serveur, la liste affiche quoi ?",
    "options": [
      "Les enregistrements autoritatifs du serveur, y compris le nouvel élément",
      "Uniquement le titre optimiste, pour toujours",
      "Une liste vide jusqu'au rechargement",
      "L'objet FormData soumis"
    ],
    "correctIndex": 0,
    "explanation": "La revalidation remplace les placeholders optimistes par la vérité du serveur.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Étant donné : export async function action({ request }) { if (request.method !== \"POST\") throw new Response(null, { status: 405 }); ... } un chargement GET par fetcher vers cette route est géré par quoi ?",
    "options": [
      "L'action avec un 405 via fetcher uniquement",
      "Rien car GET est bloqué",
      "Le loader, et non l'action",
      "Un rendu de composant"
    ],
    "correctIndex": 2,
    "explanation": "Les requêtes GET ciblent les loaders ; les gardes de méthode des actions ne s'appliquent qu'aux verbes de mutation.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "loaders"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Étant donné un input hidden name=\"price\" value=\"1\" pour un produit coûtant normalement 100, que doit faire une action sécurisée ?",
    "options": [
      "Faire confiance à 1 car le formulaire a été rendu par le serveur",
      "Ignorer ou revérifier le prix soumis par rapport aux données serveur et aux autorisations",
      "Le hacher avec le cookie de session",
      "Le passer au loader pour validation uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Les champs hidden sont modifiables ; les prix et les autorisations se décident côté serveur.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Étant donné un formulaire POST inter-sites depuis evil.example vers l'action de l'application, les contrôles same-origin aboutissent typiquement à quoi ?",
    "options": [
      "L'action s'exécute et définit un cookie",
      "Seul un avertissement est journalisé",
      "Une redirection vers le site malveillant",
      "La soumission est rejetée avant l'exécution de l'action avec une réponse d'erreur client"
    ],
    "correctIndex": 3,
    "explanation": "La validation Origin versus Host bloque les envois de formulaires inter-sites.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Étant donné disabled={nav.state === \"submitting\"} sur le bouton d'envoi, pendant la soumission le bouton est quoi ?",
    "options": [
      "Toujours activé",
      "Désactivé, ce qui réduit les doubles soumissions accidentelles",
      "Retiré du DOM",
      "Converti en lien"
    ],
    "correctIndex": 1,
    "explanation": "L'état de navigation en attente peut piloter des contrôles désactivés.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Étant donné fetcher.submit(new FormData(form), { method: \"post\" }) où le formulaire n'a pas de prop action, la soumission cible quoi ?",
    "options": [
      "Toujours l'action racine",
      "Le loader parent le plus proche",
      "Une route correspondante aléatoire",
      "L'action de la route actuelle"
    ],
    "correctIndex": 3,
    "explanation": "Sans action explicite, les soumissions ciblent par défaut la route actuelle.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Étant donné useSubmit()( { q: \"x\" }, { method: \"get\" } ) sur /search, le résultat est quoi ?",
    "options": [
      "Une navigation vers /search?q=x avec réexécution du loader pour les données de recherche",
      "Uniquement un résultat de fetcher en arrière-plan",
      "Un appel d'action",
      "Une mutation POST"
    ],
    "correctIndex": 0,
    "explanation": "useSubmit avec GET navigue comme la soumission d'un formulaire de recherche.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Étant donné une action retournant redirect(\"/posts/1\") après création, un rafraîchissement de la page résultante fait quoi ?",
    "options": [
      "Renvoie le formulaire et duplique l'enregistrement",
      "Exécute à nouveau l'action",
      "Recharge la page en GET sans renvoyer le POST de création",
      "Affiche le formulaire vide"
    ],
    "correctIndex": 2,
    "explanation": "Le schéma PRG rend les rafraîchissements des GET sûrs de la nouvelle ressource.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Étant donné un fetcher en état loading juste après le retour de son action POST, que font les loaders ?",
    "options": [
      "Téléchargement du HTML de la page",
      "Nouvelle tentative du POST",
      "Attente de l'hydratation",
      "Revalidation des données des routes actives avant le retour du fetcher à idle"
    ],
    "correctIndex": 3,
    "explanation": "L'état loading du fetcher suit la soumission pendant la revalidation.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Étant donné : const fd = await request.formData(); const file = fd.get(\"doc\"); if (!(file instanceof File)) return data({ error: \"File required\" }, { status: 400 }); Sans fichier choisi, l'utilisateur voit quoi ?",
    "options": [
      "Le formulaire à nouveau avec le message d'erreur retourné",
      "Une erreur de fichier dans un ErrorBoundary",
      "Une soumission vide",
      "Le document créé vide"
    ],
    "correctIndex": 0,
    "explanation": "Retourner un 400 avec data maintient l'utilisateur sur le formulaire avec un retour.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "file-uploads"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Étant donné un motif de case à cocher : fd.get(\"newsletter\") !== null, l'état coché ayant été soumis comme on, quel booléen donne la vérification ?",
    "options": [
      "false",
      "La chaîne on comme booléen",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "La présence dans FormData est le signal fiable de l'état coché.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Étant donné une UI optimiste utilisant useNavigation().formData dans une liste Form normale, après achèvement mais avant revalidation, sur quoi repose la liste affichée ?",
    "options": [
      "Les formData de navigation persistés",
      "Les données loader rafraîchies par la revalidation",
      "Des copies en local storage",
      "Le retour de l'action répété indéfiniment"
    ],
    "correctIndex": 1,
    "explanation": "Les formData de navigation s'effacent après la soumission ; les données loader revalidées prennent le relais.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "navigation"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Étant donné une action qui retourne implicitement undefined, comment décrire au mieux le comportement du framework ?",
    "options": [
      "Les données d'action valent undefined et un avertissement en développement peut apparaître ; retourner des données explicites ou une redirection",
      "Il redirige automatiquement vers l'accueil",
      "Il lève toujours une TypeError",
      "Il réutilise les données d'action précédentes"
    ],
    "correctIndex": 0,
    "explanation": "Les actions doivent retourner explicitement des données ou une Response pour éviter toute ambiguïté.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Étant donné fetcher.load(\"/missing\") où aucune route ne correspond, le résultat apparaît comment ?",
    "options": [
      "fetcher.data contenant un objet vide",
      "Un état idle silencieux",
      "Une erreur gérée par le ErrorBoundary le plus proche avec 404",
      "Une redirection vers l'accueil"
    ],
    "correctIndex": 2,
    "explanation": "Les chargements de fetcher échoués suivent la propagation d'erreur normale.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "error-boundaries"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Étant donné des champs de formulaire nommés user[email] comme simples noms d'input, comment l'action doit-elle interpréter les clés ?",
    "options": [
      "Comme des objets imbriqués automatiquement par le framework",
      "Comme des chaînes de clés FormData littérales, sauf si l'application implémente elle-même l'analyse des crochets",
      "Comme des paramètres d'URL",
      "Comme des cookies"
    ],
    "correctIndex": 1,
    "explanation": "Les clés FormData sont des chaînes plates ; la dénomination imbriquée est une convention applicative à analyser manuellement.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Étant donné une action utilisant request.formData() deux fois, pourquoi le deuxième await request.formData() fonctionne-t-il généralement encore dans les actions du framework mais pas partout pour les corps bruts ?",
    "options": [
      "Les corps peuvent être lus indéfiniment dans les navigateurs",
      "formData met en cache sur la Response et non sur la Request",
      "Les actions renvoient la requête",
      "Le framework analyse le corps pour les actions, donc formData est l'API prise en charge ; les règles de clonage de la requête brute diffèrent hors des actions"
    ],
    "correctIndex": 3,
    "explanation": "Utilisez l'API formData prise en charge dans les actions plutôt que des lectures manuelles du corps.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Étant donné un formulaire de bouton de suppression postant id=3 et une suppression optimiste indexée par navigation.formData, pendant submitting la ligne affiche quoi ?",
    "options": [
      "Aucun changement visuel possible",
      "La ligne stylée comme suppression en attente car l'id 3 correspond aux formData en attente",
      "Uniquement un spinner de chargement pleine page",
      "La ligne définitivement supprimée avant confirmation du serveur dans tous les cas"
    ],
    "correctIndex": 1,
    "explanation": "Les formData en attente correspondant à l'id pilotent le style optimiste de suppression.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Étant donné : return data(null, { status: 204 }); depuis une action, que reçoit useActionData ?",
    "options": [
      "Un ErrorBoundary",
      "Une redirection",
      "Les données d'action précédentes",
      "null comme données d'action avec une intention de réponse 204 pour les fetchers"
    ],
    "correctIndex": 3,
    "explanation": "data() peut transporter des charges null avec des statuts explicites pour les points de terminaison de mutation.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "typescript"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Étant donné une page de recherche dont le loader lit q et un formulaire GET, naviguer de ?q=a à ?q=b déclenche quoi ?",
    "options": [
      "Le loader s'exécute à nouveau car l'URL a changé et searchParams donne désormais b",
      "Rien car les formulaires GET ignorent les loaders",
      "Seul le composant se réaffiche avec a obsolète",
      "Une action au lieu d'un loader"
    ],
    "correctIndex": 0,
    "explanation": "Les navigations de recherche sont pilotées par les loaders ; les nouvelles valeurs de requête produisent de nouvelles données loader.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "loaders"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Étant donné un fetcher passant de submitting à loading puis idle pour un POST, que signifie la phase intermédiaire loading ?",
    "options": [
      "L'action s'exécute deux fois",
      "Une nouvelle tentative d'envoi",
      "Une revalidation ou un chargement de suivi est en cours",
      "Une file hors ligne du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "La phase loading post-action couvre la revalidation avant le retour à idle.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Étant donné une action vérifiant la propriété : const post = await db.get(id); if (post.ownerId !== user.id) throw new Response(null, { status: 403 }); pour l'édition par un autre utilisateur, le résultat est quoi ?",
    "options": [
      "L'édition est enregistrée car les ids sont publics",
      "Un champ de message d'erreur FormData",
      "Un succès silencieux",
      "403 dans un ErrorBoundary et aucune mutation"
    ],
    "correctIndex": 3,
    "explanation": "L'autorisation côté serveur dans les actions empêche les mutations avec des ids falsifiés.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Étant donné deux soumissions séquentielles de fetcher sur la même instance de fetcher, la deuxième soumission pendant la première fait typiquement quoi ?",
    "options": [
      "Elle remplace ou écrase le travail en attente du fetcher selon le moment ; des fetchers séparés évitent les collisions",
      "Elle se met toujours parfaitement en file",
      "Elle lève toujours une erreur synchrone",
      "Elle navigue deux fois"
    ],
    "correctIndex": 0,
    "explanation": "Réutiliser un seul fetcher pour un travail concurrent peut entrer en collision ; des fetchers indépendants sont plus sûrs.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Étant donné un Form avec method=\"post\" mais sans prop action dans un composant de route enfant, quelle action le gère ?",
    "options": [
      "Toujours l'action racine",
      "Automatiquement l'action du layout parent",
      "L'action de la route qui rend le formulaire de façon contextuelle (route la plus proche)",
      "Aucune action sans prop explicite"
    ],
    "correctIndex": 2,
    "explanation": "La soumission par défaut d'un formulaire cible l'URL d'action de la route de rendu.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Étant donné une validation retournée comme data avec le statut 400, la réponse HTTP d'une soumission de fetcher porte quoi ?",
    "options": [
      "Toujours le statut 200",
      "Le statut 400 et la charge d'erreur dans fetcher.data",
      "Une redirection vers la page du formulaire",
      "Un corps d'ErrorBoundary"
    ],
    "correctIndex": 1,
    "explanation": "Le statut de data() est honoré aussi pour les réponses de fetcher.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Étant donné un élément optimiste avec id temporaire tmp-1 et id serveur 42 après revalidation, la clé de liste doit devenir quoi ?",
    "options": [
      "42, issu des données loader autoritatives",
      "tmp-1 pour toujours",
      "La clé FormData",
      "Une clé aléatoire à chaque rendu"
    ],
    "correctIndex": 0,
    "explanation": "Réconciliez les clés optimistes temporaires avec les enregistrements serveur après revalidation.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Étant donné une itération forEach(([key, value]) => ...) sur les entrées de request.formData(), quelles paires obtient-on ?",
    "options": [
      "Uniquement les champs texte",
      "Les en-têtes de la requête",
      "Chaque nom et valeur de champ soumis, y compris des objets File pour les fichiers",
      "Les paramètres du loader"
    ],
    "correctIndex": 2,
    "explanation": "Les entrées FormData énumèrent tous les champs soumis.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Étant donné une action attendant une API externe lente alors que le client navigue ailleurs, transmettre request.signal à fetch fait quoi ?",
    "options": [
      "Garantit l'achèvement",
      "Interrompt le fetch externe lorsque le signal se déclenche",
      "Le convertit en loader",
      "Réessaie automatiquement avec backoff"
    ],
    "correctIndex": 1,
    "explanation": "Propager le signal annule le travail en aval sur les requêtes interrompues.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Étant donné : if (fetcher.state === \"submitting\") return optimisticList; une fois idle, le composant doit afficher quoi ?",
    "options": [
      "fetcher.formData pour toujours",
      "Uniquement les dernières données d'action",
      "Rien jusqu'au rechargement",
      "Les données loader du serveur (éventuellement via les props) plutôt que les formData en attente"
    ],
    "correctIndex": 3,
    "explanation": "Le rendu optimiste est une superposition d'état en attente sur des données loader autoritatives.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Étant donné une action POST retournant redirect() levé via throw redirect(\"/done\"), une soumission de fetcher se termine par quoi ?",
    "options": [
      "fetcher.data contenant l'objet URL de redirection",
      "Une navigation vers /done plutôt qu'une charge utile dans fetcher.data",
      "Un ErrorBoundary",
      "Un no-op silencieux"
    ],
    "correctIndex": 1,
    "explanation": "Les redirections levées sont suivies comme des navigations même depuis des mutations.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Étant donné les champs email et password soumis à une action de connexion, comment les attributs name deviennent-ils des clés serveur ?",
    "options": [
      "Automatiquement user.email",
      "Des cookies nommés email",
      "Des segments de chemin d'URL",
      "formData.get(\"email\") et formData.get(\"password\")"
    ],
    "correctIndex": 3,
    "explanation": "Les noms d'inputs correspondent directement aux clés FormData dans l'action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Étant donné shouldRevalidate retournant false inconditionnellement, après une action la page peut afficher quoi ?",
    "options": [
      "Des données loader obsolètes jusqu'à une revalidation forcée ou une navigation",
      "Des données fraîches quand même",
      "Une erreur",
      "Des données d'action fusionnées dans les loaders"
    ],
    "correctIndex": 0,
    "explanation": "Renoncer à la revalidation échange la fraîcheur contre des économies de requêtes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Étant donné un fetcher.load vers une route dont le loader lève une redirection, le fetcher se termine où ?",
    "options": [
      "fetcher.data égal à une Response",
      "Le texte 302 d'un ErrorBoundary",
      "En suivant la redirection vers la page/les données cibles plutôt qu'en stockant la charge de redirection",
      "En idle sans changement"
    ],
    "correctIndex": 2,
    "explanation": "Les redirections des loaders sont aussi des instructions de navigation dans le protocole de données.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Étant donné une action analysant un corps de style API JSON au lieu de formData pour un post de Form, quelle est la bonne analyse ?",
    "options": [
      "request.json() pour les formulaires multipart",
      "searchParams pour les champs de fichiers",
      "Des cookies pour les champs",
      "await request.formData() pour les posts de formulaires ; l'analyse JSON appartient aux points de terminaison de type API avec des corps JSON"
    ],
    "correctIndex": 3,
    "explanation": "Faites correspondre l'analyseur de corps à l'encType soumis.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Quel composant s'affiche lorsqu'un loader ou une action lève une erreur inattendue ?",
    "options": [
      "L'export ErrorBoundary le plus proche dans la branche de route correspondante",
      "Toujours une page d'erreur native du navigateur",
      "Le composant par défaut avec des données partielles",
      "Une redirection automatique vers l'accueil"
    ],
    "correctIndex": 0,
    "explanation": "Les exports ErrorBoundary interceptent les erreurs levées et affichent une UI de repli avec gestion du statut.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Comment un ErrorBoundary peut-il inspecter le statut d'une Response levée ?",
    "options": [
      "En lisant directement error.status dans tous les cas",
      "En analysant document.title",
      "Avec isRouteErrorResponse(error) depuis les API du framework/de données",
      "Uniquement dans les journaux du serveur"
    ],
    "correctIndex": 2,
    "explanation": "isRouteErrorResponse réduit les Response levées afin que les boundaries puissent brancher sur le statut et les données.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Que doit typiquement afficher un ErrorBoundary racine ?",
    "options": [
      "Uniquement un fragment sans html",
      "Un document HTML complet avec Meta, Links et Scripts afin que les pages d'erreur soient des documents valides",
      "Les données loader de la route en échec",
      "Une réponse de redirection"
    ],
    "correctIndex": 1,
    "explanation": "Les boundaries racine remplacent le layout racine, donc elles doivent émettre le document complet lorsqu'elles sont à la racine.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Pourquoi distinguer 404 et 500 dans l'UI d'ErrorBoundary ?",
    "options": [
      "Les pages introuvables doivent proposer une navigation de récupération, tandis que les erreurs serveur ne doivent pas divulguer les détails internes",
      "Les statuts ne peuvent pas être lus dans les boundaries",
      "Les pages 500 doivent montrer les stack traces aux utilisateurs",
      "404 doit toujours rediriger vers l'accueil"
    ],
    "correctIndex": 0,
    "explanation": "isRouteErrorResponse permet aux boundaries de présenter des messages appropriés et de masquer les détails d'implémentation.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Que reçoit l'export headers en mode framework ?",
    "options": [
      "Uniquement les en-têtes de la requête",
      "Les props des composants",
      "Les objets d'en-têtes des loaders et actions des routes correspondantes à fusionner dans la réponse finale",
      "Les secrets des cookies"
    ],
    "correctIndex": 2,
    "explanation": "headers() reçoit loaderHeaders et actionHeaders et retourne les en-têtes du document à envoyer.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Comment les exports meta des routes enfants interagissent-ils avec le meta parent ?",
    "options": [
      "Seul le meta racine est jamais affiché",
      "Les résultats meta correspondants se fusionnent, les routes plus tardives/profondes pouvant remplacer des entrées comme title",
      "Le meta enfant remplace toutes les balises parentes, y compris charset",
      "Le meta est réservé au serveur et n'atteint jamais le HTML"
    ],
    "correctIndex": 1,
    "explanation": "Le framework combine les descripteurs meta sur la branche, le plus profond gagne pour les doublons comme title.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Quel est le rôle du composant Links à la racine ?",
    "options": [
      "Créer des liens de navigation entre les pages",
      "Chiffrer les assets",
      "Définir les en-têtes de réponse",
      "Afficher les descripteurs de liens de feuilles de style et de preload fournis par les routes"
    ],
    "correctIndex": 3,
    "explanation": "Links émet des balises link telles que les feuilles de style collectées depuis les modules de route.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Comment définir les en-têtes de cache pour des données loader publiques ?",
    "options": [
      "En définissant uniquement une balise meta",
      "En les retournant via les en-têtes de data() ou l'export headers afin que les caches HTTP les honorent",
      "Dans un useEffect côté client",
      "Uniquement dans la configuration de déploiement"
    ],
    "correctIndex": 1,
    "explanation": "Le vrai cache utilise des en-têtes HTTP des loaders/actions fusionnés par l'export headers.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Quelle différence entre la revalidation des loaders et le cache HTTP ?",
    "options": [
      "Ce sont des mécanismes identiques",
      "Le cache HTTP réexécute les actions",
      "La revalidation n'affecte que les assets statiques",
      "La revalidation réexécute les loaders pour des données fraîches ; le cache HTTP permet aux navigateurs ou CDN de réutiliser des réponses sans contacter le serveur"
    ],
    "correctIndex": 3,
    "explanation": "La revalidation du framework est une fraîcheur au niveau du routeur ; le cache HTTP est une réutilisation au niveau du transport.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quand Cache-Control: private est-il approprié ?",
    "options": [
      "Pour des réponses personnalisées que les caches partagés ne doivent pas stocker, comme les tableaux de bord utilisateur sauf si soigneusement indexés",
      "Pour les pages marketing publiques",
      "Pour sitemap.xml",
      "Pour les polices statiques"
    ],
    "correctIndex": 0,
    "explanation": "Les directives private excluent le HTML propre à l'utilisateur des caches partagés.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Que permet le streaming d'une promesse de loader ?",
    "options": [
      "Tous les loaders doivent se terminer avant tout HTML",
      "Le streaming ne fonctionne que pour les assets statiques",
      "Le shell et l'UI antérieurs peuvent s'afficher pendant que les données plus lentes se résolvent dans des boundaries Suspense/Await",
      "Les promesses ignorent l'exécution serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les promesses différées permettent aux documents de produire du streaming, en montrant d'abord le contenu rapide.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Quel motif de composant fournit la valeur d'une promesse différée dans le chargement de données de style Remix ?",
    "options": [
      "useLoaderData la dépaquete automatiquement avec une UI de repli",
      "La promesse devient un cookie",
      "Seul ErrorBoundary peut lire les promesses",
      "Await (ou React Suspense avec un motif conscient des promesses) affichant la valeur résolue versus le repli"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs différées ont besoin d'une boundary Await/Suspense pour ne pas bloquer tout le rendu.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Quel risque y a-t-il à attendre chaque promesse dans un loader ?",
    "options": [
      "Des données secondaires lentes bloquent toute la page alors que le contenu principal pourrait arriver plus tôt en streaming",
      "Aucun risque ; le blocage est requis",
      "Les types deviennent optionnels",
      "Le cache est désactivé"
    ],
    "correctIndex": 0,
    "explanation": "Attendre stratégiquement versus différer contrôle le délai avant le premier contenu.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Sous quelle forme les sessions sont-elles typiquement stockées en mode framework ?",
    "options": [
      "Uniquement en localStorage plat",
      "Dans les chaînes de requête d'URL",
      "Dans un stockage de session adossé à un cookie signé ou chiffré, ou dans des magasins externes via des adaptateurs de type createSessionStorage",
      "Dans l'état d'un composant"
    ],
    "correctIndex": 2,
    "explanation": "createCookieSessionStorage et les adaptateurs associés persistent des données de session approuvées par le serveur.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Que fait commitSession ?",
    "options": [
      "Lit le cookie sur le serveur",
      "Sérialise les données de session dans un en-tête Set-Cookie qui met à jour le cookie client",
      "Détruit la session",
      "Chiffre la base de données"
    ],
    "correctIndex": 1,
    "explanation": "Muter puis committer une session émet l'en-tête de réponse du cookie mis à jour.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Que fait destroySession ?",
    "options": [
      "Efface les données de session et expire le cookie chez le client",
      "Supprime les comptes utilisateurs",
      "Invalide globalement toutes les sessions des autres utilisateurs",
      "Fait tourner les secrets de signature"
    ],
    "correctIndex": 0,
    "explanation": "Détruire une session termine l'état de session du navigateur actuel.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Pourquoi garder les secrets hors des données de session en cookie ?",
    "options": [
      "Les cookies ne peuvent pas contenir de chaînes",
      "Les secrets expirent automatiquement",
      "Les données de cookie sont visibles côté client même lorsqu'elles sont signées pour l'intégrité ; signé ne signifie pas confidentiel",
      "Les clients peuvent lire les cookies signés"
    ],
    "correctIndex": 2,
    "explanation": "Utilisez les sessions cookie pour les ids et drapeaux ; gardez les secrets dans des magasins serveur.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Quels attributs de cookie durcissent les cookies de session ?",
    "options": [
      "Lisibles par JavaScript par conception",
      "HttpOnly, Secure sur HTTPS, SameSite, et Path et expiration appropriés",
      "Aucun attribut nécessaire",
      "Domain défini sur tous les sites"
    ],
    "correctIndex": 1,
    "explanation": "HttpOnly bloque le vol par JS, Secure exige HTTPS, SameSite limite l'envoi inter-sites.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Dans un loader, comment accède-t-on couramment à la session actuelle ?",
    "options": [
      "Automatiquement depuis useLoaderData",
      "Depuis les paramètres d'URL",
      "Depuis une lecture synchrone du localStorage",
      "En analysant l'en-tête Cookie avec l'assistant getSession du stockage de session"
    ],
    "correctIndex": 3,
    "explanation": "Le code serveur lit la session depuis l'en-tête cookie de la requête dans les loaders et actions.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "loaders"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Quel est un motif d'authentification sain avec les actions du framework ?",
    "options": [
      "Stocker les mots de passe dans des cookies",
      "Vérifier les identifiants dans l'action de connexion, créer un drapeau de session adossé au serveur, le committer, et rediriger",
      "Vérifier l'auth uniquement dans les composants",
      "Faire confiance à un id utilisateur envoyé par le client"
    ],
    "correctIndex": 1,
    "explanation": "L'état d'authentification doit être établi et vérifié sur le serveur.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Où doivent se faire les vérifications d'autorisation pour un enregistrement ?",
    "options": [
      "Uniquement dans des boutons masqués dans les composants",
      "Dans des règles de visibilité CSS",
      "Uniquement dans le routeur client",
      "Dans les loaders et actions sur le serveur avant lecture ou mutation"
    ],
    "correctIndex": 3,
    "explanation": "Masquer dans l'UI n'est pas une autorisation ; les loaders/actions serveur imposent la propriété.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Comment les loaders peuvent-ils partager l'utilisateur actuel avec de nombreuses routes ?",
    "options": [
      "Via un contexte de chargement serveur ou un assistant lié à la session lu dans chaque loader/action",
      "Via une variable globale côté client",
      "Via l'injection dans les paramètres du loader",
      "Via document.cookie dans les composants uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le contexte serveur et les assistants de session distribuent l'auth de façon fiable aux fonctions de données.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Quel est le danger de faire confiance à un id utilisateur provenant de FormData dans une action ?",
    "options": [
      "Les ids FormData sont signés par le framework",
      "Les ids sont chiffrés dans les champs hidden",
      "Les attaquants peuvent soumettre d'autres ids, donc la propriété doit être vérifiée par rapport à l'utilisateur de session",
      "Le routeur vérifie la propriété"
    ],
    "correctIndex": 2,
    "explanation": "Les actions serveur doivent autoriser les ids à neuf, jamais hériter de confiance du client.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Comment les mots de passe doivent-ils être stockés ?",
    "options": [
      "En texte clair pour une connexion rapide",
      "En MD5 pour la vitesse",
      "Dans le cookie de session",
      "Hachés avec un hachage adaptatif lent comme bcrypt ou argon2, jamais en clair ni en chiffrement réversible"
    ],
    "correctIndex": 3,
    "explanation": "Le stockage des identifiants utilise un hachage de mot de passe dédié avec des sels par utilisateur intégrés aux algorithmes.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Quel risque de fixation de session affecte la connexion ?",
    "options": [
      "Les identifiants de session doivent tourner lors d'un changement de privilège comme la connexion pour prévenir les attaques de fixation",
      "Les sessions ne changent jamais d'id",
      "La fixation n'est qu'un problème CSS",
      "Les cookies empêchent toutes les attaques"
    ],
    "correctIndex": 0,
    "explanation": "Régénérer l'état de session après la connexion réduit le risque de fixation.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Comment les envois de fichiers sont-ils typiquement traités dans une action ?",
    "options": [
      "Envoyés via les searchParams du loader",
      "Stockés automatiquement par le routeur",
      "Analysés comme FormData multipart, validés, puis diffusés ou écrits au stockage, avec des erreurs retournées comme données en cas d'échec",
      "Lus depuis les cookies"
    ],
    "correctIndex": 2,
    "explanation": "Les actions reçoivent des entrées File et décident de la persistance et de la validation.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Pourquoi valider le type et la taille des fichiers sur le serveur ?",
    "options": [
      "Les inputs de fichiers imposent des limites dans tous les navigateurs",
      "Les vérifications client sont contournables et les fichiers malveillants ne doivent jamais être approuvés",
      "Le framework analyse automatiquement les malwares",
      "Les types ne peuvent pas être falsifiés"
    ],
    "correctIndex": 1,
    "explanation": "Les limites et listes autorisées côté serveur sont la frontière de sécurité pour les envois.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Quel est un bon motif après le stockage d'un envoi dans une action ?",
    "options": [
      "Persister les métadonnées en base, retourner ou rediriger avec PRG, et servir les fichiers via une route contrôlée ou une URL CDN",
      "Incorporer du base64 dans les données loader toujours",
      "Exposer les chemins serveur bruts dans le HTML",
      "Retourner l'objet File comme données d'action"
    ],
    "correctIndex": 0,
    "explanation": "Métadonnées plus diffusion contrôlée gardent les envois sûrs et cachables.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Que signale public, max-age=31536000, immutable pour les assets statiques empreintés ?",
    "options": [
      "Ne jamais mettre en cache",
      "Un cache privé par utilisateur",
      "Un cache partagé longue durée est sûr car l'URL change lorsque le contenu change",
      "Revalider à chaque requête"
    ],
    "correctIndex": 2,
    "explanation": "Les URL d'assets hachées peuvent être cachées agressivement par les navigateurs et les CDN.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "À quoi sert stale-while-revalidate sur les pages publiques ?",
    "options": [
      "Forcer chaque visiteur à attendre",
      "Servir instantanément le contenu en cache tout en le rafraîchissant en arrière-plan pour le visiteur suivant",
      "Désactiver les caches après les mutations",
      "Authentifier les utilisateurs"
    ],
    "correctIndex": 1,
    "explanation": "Les en-têtes SWR équilibrent fraîcheur et vitesse pour les réponses publiques.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "De quoi les adaptateurs de déploiement sont-ils responsables ?",
    "options": [
      "D'écrire les composants de route",
      "De stocker les sessions par défaut",
      "D'optimiser automatiquement les images",
      "De relier le gestionnaire de requêtes aux standards du web à un runtime ou serveur de plateforme spécifique et à la sortie de build"
    ],
    "correctIndex": 3,
    "explanation": "Les adaptateurs tels que les préréglages Node, Cloudflare ou Deno exécutent le gestionnaire du framework sur chaque plateforme.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Comment un adaptateur serveur crée-t-il typiquement le gestionnaire de requêtes ?",
    "options": [
      "En exportant uniquement des composants",
      "Avec un câblage de type createRequestHandler(build, mode) vers les cycles requête/réponse de la plateforme",
      "Via un pilote de base de données",
      "Via des chargeurs CSS"
    ],
    "correctIndex": 1,
    "explanation": "L'objet build de l'adaptateur alimente le gestionnaire qui affiche les documents et les requêtes de données.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Pourquoi configurer correctement un chemin de base pour les déploiements de sites projet ?",
    "options": [
      "La base n'affecte que TypeScript",
      "Les sous-chemins n'affectent jamais les assets",
      "Les CDN ignorent les chemins",
      "Si les assets sont servis sous un sous-chemin, les URL absolues d'assets donneraient des 404 sauf si la base correspond"
    ],
    "correctIndex": 3,
    "explanation": "Des bases Vite relatives ou adaptées au dépôt gardent le chargement des assets construits sous le sous-chemin servi.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "À quoi sert la personnalisation de clientEntryPoint / entry en mode framework ?",
    "options": [
      "Contrôler le point d'entrée d'hydratation client et les points d'intégration du shell documentaire",
      "Aux migrations de base de données",
      "Aux encodages de formulaires",
      "Aux secrets de session"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers d'entrée câblent l'hydratation et le document racine pour le bundle client.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Comment les types Route générés améliorent-ils la sécurité des données loader ?",
    "options": [
      "Ils valident les données à l'exécution",
      "Ils remplacent la validation serveur",
      "Les props des composants sont déduites des retours des loaders, détectant les incompatibilités à la compilation",
      "Ils génèrent des clients API"
    ],
    "correctIndex": 2,
    "explanation": "La génération de types relie statiquement les formes du producteur et du consommateur, sans garanties à l'exécution.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "À quoi aide le typage de style satisfies Route.ActionArgs ?",
    "options": [
      "À chiffrer les données de formulaire",
      "À définir des en-têtes HTTP",
      "À générer des routes",
      "À garantir que les loaders/actions exportés respectent les formes attendues d'arguments et de retour"
    ],
    "correctIndex": 3,
    "explanation": "Contraindre les exports avec des types générés détecte tôt les dérives de signature.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Pourquoi continuer à valider les sorties des loaders à l'exécution malgré les types générés ?",
    "options": [
      "Les API externes et les bases de données peuvent retourner des formes violant les types supposés à l'exécution",
      "Les types s'exécutent en production",
      "La validation ne sert qu'aux composants",
      "Les types générés assainissent les données"
    ],
    "correctIndex": 0,
    "explanation": "Les types statiques ne garantissent pas les charges utiles à l'exécution non fiables.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Comment typer loaderData sans types générés dans les modèles classiques ?",
    "options": [
      "Caster partout en any",
      "Déclarer manuellement une interface globale",
      "Utiliser useLoaderData<typeof loader>() afin que le hook déduise depuis le type de la fonction loader",
      "Utiliser useActionData pour les types loader"
    ],
    "correctIndex": 2,
    "explanation": "La forme générique lie le type de résultat du hook au type de retour du loader.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Que fournit le générique sur useActionData<typeof action>() ?",
    "options": [
      "Une validation à l'exécution",
      "Un accès typé aux données retournées par l'action sans cast",
      "Des redirections automatiques",
      "Des données de session"
    ],
    "correctIndex": 1,
    "explanation": "Les génériques du hook déduisent le type de retour de l'action pour le code du composant.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quel est le piège d'autorisation d'une UI optimiste ?",
    "options": [
      "Le rendu optimiste ne doit pas laisser croire que le serveur a accepté une mutation qui peut encore être rejetée",
      "L'UI optimiste contourne les serveurs",
      "Le serveur est toujours d'accord avec l'UI",
      "L'autorisation se fait en CSS"
    ],
    "correctIndex": 0,
    "explanation": "L'UI en attente est provisoire jusqu'à ce que la revalidation confirme l'état serveur.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "authentication"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Comment les envois de fichiers en attente doivent-ils donner un retour ?",
    "options": [
      "Supposer le succès dès la sélection du fichier",
      "Masquer les erreurs uniquement dans les boundaries",
      "Afficher la progression ou l'état en attente depuis fetcher/navigation submitting, puis confirmer via les métadonnées revalidées",
      "Stocker les objets File dans les données loader"
    ],
    "correctIndex": 2,
    "explanation": "L'achèvement d'un envoi n'est connu qu'après stabilisation de l'action et de la revalidation.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "optimistic-ui"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quel motif prend en charge proprement la déconnexion ?",
    "options": [
      "Un lien GET qui efface uniquement le localStorage",
      "Une action POST qui détruit la session, commit un cookie expirant, et redirige vers une page publique",
      "Supprimer un cookie via CSS",
      "Rediriger sans action serveur"
    ],
    "correctIndex": 1,
    "explanation": "La déconnexion est une mutation et doit détruire l'état de session serveur via une action.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions",
      "actions"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "En quoi le comportement du cookie de session SameSite=Lax diffère-t-il de Strict ?",
    "options": [
      "Lax désactive les cookies",
      "Strict autorise l'accès JS",
      "Aucune différence",
      "Lax envoie toujours les cookies lors des navigations GET de premier niveau ; Strict les retient sur les requêtes inter-sites"
    ],
    "correctIndex": 3,
    "explanation": "Le niveau SameSite ajuste l'utilisabilité versus l'exposition aux requêtes inter-sites.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "De quoi bénéficie un loader coûteux derrière des pages publiques coûteuses ?",
    "options": [
      "De la désactivation de tous les caches",
      "D'en-têtes de cache HTTP plus un cache CDN, tout en gardant privées les variantes personnalisées",
      "De requêtes de base de données plus longues",
      "De loaders réservés au client avec des secrets"
    ],
    "correctIndex": 1,
    "explanation": "Les en-têtes de cache déplacent le travail répété vers les navigateurs/CDN pour les données publiques.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Pourquoi éviter les rechargements complets via `<a href>` pour les routes internes du framework ?",
    "options": [
      "Les ancres ne peuvent pas naviguer en interne",
      "Les liens ne servent qu'aux sites externes",
      "Les rechargements complets sont plus rapides pour les routes SPA",
      "Link active les transitions client, le préchargement et la conservation de l'état de l'application sans requête documentaire"
    ],
    "correctIndex": 3,
    "explanation": "Les Link du framework gardent la navigation dans le protocole de données de la SPA.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Comment un loader peut-il utiliser un fetch vers une route API interne ?",
    "options": [
      "En demandant son URL avec les en-têtes entrants ou le signal transmis selon le besoin",
      "En important son composant",
      "Seul le fetch du navigateur peut appeler des routes",
      "Les appels internes ignorent toujours les loaders"
    ],
    "correctIndex": 0,
    "explanation": "Les loaders serveur peuvent récupérer leurs propres points de terminaison tout en transmettant cookies ou signaux pour l'auth et l'annulation.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Que produit un descripteur meta avec property og:title ?",
    "options": [
      "Un en-tête de réponse HTTP",
      "Un champ de formulaire pour le titre",
      "Une balise meta Open Graph title pour les cartes de partage social",
      "Un cookie de session"
    ],
    "correctIndex": 2,
    "explanation": "Les descripteurs meta avec property affichent des balises meta sociales distinctes des en-têtes HTTP.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Lorsque plusieurs routes correspondantes exportent headers, comment l'ensemble final d'en-têtes du document est-il décidé ?",
    "options": [
      "Seul l'export headers racine est consulté",
      "Les exports headers ne peuvent pas définir Cache-Control",
      "Tous les exports s'exécutent dans le navigateur",
      "Chaque export headers de route peut fusionner ou remplacer les en-têtes loader et action, la route la plus profonde contrôlant typiquement sa réponse"
    ],
    "correctIndex": 3,
    "explanation": "L'export headers par route compose les en-têtes de réponse finaux pour son segment.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "À quoi sert clientAction ?",
    "options": [
      "À gérer une soumission dans le navigateur au lieu d'une action serveur (ou avant), pour des mutations réservées au client",
      "À remplacer les loaders pour les données sécurisées",
      "À construire des pages statiques",
      "À définir des cookies de session"
    ],
    "correctIndex": 0,
    "explanation": "clientAction s'exécute sur le client pendant les navigations et ne doit pas contenir de secrets.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "route-modules"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Pourquoi le HTML authentifié doit-il généralement éviter le cache CDN public même avec un shell connecté ?",
    "options": [
      "Les CDN ne peuvent pas mettre en cache le HTML du tout",
      "L'authentification interdit universellement le cache",
      "Des données personnalisées dans des caches partagés peuvent fuir entre utilisateurs si les en-têtes ou les clés sont erronés",
      "Les sessions expirent dans les caches"
    ],
    "correctIndex": 2,
    "explanation": "Les en-têtes private ou no-store protègent les réponses par utilisateur des caches partagés.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Étant donné le code ErrorBoundary : if (isRouteErrorResponse(error)) return <p>{error.status} {error.statusText}</p>; return <p>Unexpected</p>; et une Response 404 levée, la sortie est quoi ?",
    "options": [
      "Unexpected pour chaque erreur",
      "404 Not Found (lignes de statut issues de la Response levée)",
      "L'objet d'erreur affiché brut",
      "Une redirection vers l'accueil"
    ],
    "correctIndex": 1,
    "explanation": "isRouteErrorResponse réduit la Response levée afin que l'UI de statut s'affiche.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Étant donné export function headers({ loaderHeaders }) { return { \"Cache-Control\": loaderHeaders.get(\"Cache-Control\") ?? \"public, max-age=60\" }; } sans en-tête de cache du loader, le document reçoit quoi ?",
    "options": [
      "Cache-Control public, max-age=60",
      "Aucun en-tête car le loader n'en a défini aucun",
      "Private par défaut",
      "max-age=0 forcé"
    ],
    "correctIndex": 0,
    "explanation": "Le repli dans l'export headers fournit la directive de cache public.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Étant donné un titre meta parent \"Shop\" et un titre meta enfant \"Shoes\", le titre affiché est quoi ?",
    "options": [
      "Shop car la racine gagne",
      "Les deux titres concaténés",
      "Shoes",
      "Aucun titre en imbriqué"
    ],
    "correctIndex": 2,
    "explanation": "Le meta de la route plus profonde remplace les doublons comme title.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Étant donné un loader retournant data(rows, { headers: { \"Cache-Control\": \"public, max-age=30\" } }) et un export headers qui le transmet, un CDN peut faire quoi ?",
    "options": [
      "Réexécuter le loader par visiteur de toute façon",
      "Mettre en cache la réponse de données/document pendant 30 secondes selon l'en-tête",
      "La stocker dans un cookie de session",
      "La convertir en action"
    ],
    "correctIndex": 1,
    "explanation": "Les en-têtes de cache transmis permettent aux caches partagés de réutiliser la réponse dans max-age.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Étant donné un stockage de session : const [session, commit] = await storage.getSession(req.headers.get(\"Cookie\")); session.set(\"userId\", id); return redirect(\"/\", { headers: { \"Set-Cookie\": await commit(session) } }); Que persiste-t-il ?",
    "options": [
      "Le userId uniquement en mémoire serveur",
      "Un cookie de mot de passe",
      "Rien jusqu'à des écritures dans le localStorage",
      "Le userId dans le cookie de session mis à jour envoyé au navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Committer la session mutée émet Set-Cookie afin que les requêtes suivantes le transportent.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Étant donné du code loader déstructurant une promesse différée : const data = { item: slowPromise }; return data; et un composant utilisant <Await resolve={data.item}>. Avant résolution, le repli s'affiche ; après, quoi s'affiche ?",
    "options": [
      "L'objet promesse lui-même comme texte",
      "La valeur résolue de l'élément dans les enfants d'Await",
      "Une réexécution du loader",
      "Un ErrorBoundary"
    ],
    "correctIndex": 1,
    "explanation": "Await dépaquete la valeur de la promesse différée pour l'affichage une fois résolue.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Étant donné une action gérant les envois : const file = formData.get(\"doc\"); if (!file || typeof file === \"string\") return data({ error: \"Choose a file\" }, { status: 400 }); sans fichier, l'utilisateur voit quoi ?",
    "options": [
      "Un ErrorBoundary",
      "Un document vide créé",
      "Une redirection avec succès",
      "Le formulaire avec l'erreur retournée, statut 400"
    ],
    "correctIndex": 3,
    "explanation": "La validation du fichier manquant retourne des données d'erreur en ligne plutôt que de lever une erreur.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Étant donné un loader avec auth : const user = await getUser(request); if (!user) throw redirect(\"/login?from=/admin\"); une requête /admin non authentifiée se termine où ?",
    "options": [
      "/login avec from=/admin conservé pour une redirection après connexion",
      "La page admin avec un utilisateur vide",
      "Toujours une boundary 403",
      "L'accueil sans chemin de retour"
    ],
    "correctIndex": 0,
    "explanation": "Les loaders gardes redirigent les utilisateurs non authentifiés tout en préservant l'intention.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Étant donné une action mettant à jour un post appartenant à un autre utilisateur, le code vérifie post.ownerId !== sessionUserId et lève 403. Le résultat est quoi ?",
    "options": [
      "La mise à jour réussit car l'id était valide",
      "Une erreur de champ retournée en ligne",
      "Aucune mise à jour ne se produit et la boundary 403 s'affiche",
      "Le propriétaire change silencieusement"
    ],
    "correctIndex": 2,
    "explanation": "L'autorisation de propriété dans l'action bloque les mutations inter-utilisateurs.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Étant donné headers: { \"Set-Cookie\": await cookie.serialize(value, { httpOnly: true, secure: true, sameSite: \"lax\", path: \"/\" }) }, le cookie résultant est quoi ?",
    "options": [
      "Lisible par le JS de la page en HTTP",
      "Stocké dans le localStorage",
      "Envoyé à chaque domaine",
      "Un cookie HttpOnly, réservé à HTTPS, Lax limité au chemin racine du site"
    ],
    "correctIndex": 3,
    "explanation": "Les options sérialisent les attributs durcis du cookie.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Étant donné un loader de ressource sitemap public retournant une Response XML, la meilleure posture de cache est quoi ?",
    "options": [
      "Des en-têtes de cache public relativement longs reflétant la fréquence de mise à jour",
      "Toujours private no-store",
      "Cookie de session requis",
      "Un motif de données d'action"
    ],
    "correctIndex": 0,
    "explanation": "Les documents publics générés profitent du cache partagé.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Étant donné un typage Route.ComponentProps : function Page({ loaderData }: Route.ComponentProps) { return <p>{loaderData.count}</p>; } et un loader retournant { count: \"3\" } comme chaîne, l'affichage montre quoi ?",
    "options": [
      "Une erreur de type à l'exécution en production",
      "Le nombre 3 après conversion automatique",
      "La chaîne 3, et count est typé comme chaîne et non nombre",
      "undefined car les types convertissent"
    ],
    "correctIndex": 2,
    "explanation": "Les types générés reflètent le retour du loader ; la chaîne s'affiche comme texte.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Étant donné const data = useLoaderData<typeof loader>(); et un loader retournant { user: { id: 1 } }, data.user.id est typé comme quoi ?",
    "options": [
      "any automatiquement",
      "number (déduit du retour du loader)",
      "string car les ids d'URL sont des chaînes",
      "unknown nécessitant un cast"
    ],
    "correctIndex": 1,
    "explanation": "Le générique déduit la forme exacte du retour du loader.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Étant donné une liste de commentaires optimiste utilisant fetcher.formData pendant submitting, et l'action rejetant le commentaire, après revalidation la liste affiche quoi ?",
    "options": [
      "Les commentaires du serveur sans le commentaire optimiste rejeté",
      "Le commentaire rejeté pour toujours",
      "Une page vide",
      "Toujours l'erreur de la boundary"
    ],
    "correctIndex": 0,
    "explanation": "La revalidation réconcilie l'UI optimiste avec les données autoritatives en cas d'échec.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Étant donné un Form de déconnexion postant vers /logout dont l'action détruit la session et redirige vers /, après soumission l'utilisateur est quoi ?",
    "options": [
      "Toujours connecté jusqu'au redémarrage du navigateur",
      "Redirigé vers une erreur de connexion",
      "Non authentifié sur la page d'accueil publique avec un cookie de session expiré",
      "Capable d'accéder à /admin depuis le cache"
    ],
    "correctIndex": 2,
    "explanation": "Détruire et committer la session termine l'auth pour les requêtes suivantes.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Étant donné un ErrorBoundary racine affichant uniquement <p>Oops</p> sans html/head, les erreurs racine sœurs produisent encore quoi ?",
    "options": [
      "Un HTML parfaitement valide automatiquement",
      "Une structure documentaire invalide car la boundary racine remplace le shell",
      "Un repli sur les données loader",
      "Une insertion automatique de Meta"
    ],
    "correctIndex": 1,
    "explanation": "Les boundaries racine doivent afficher elles-mêmes le shell documentaire complet.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Étant donné un build d'adaptateur de déploiement importé par un point d'entrée de serveur de plateforme, son travail au moment de la requête est quoi ?",
    "options": [
      "Afficher les composants uniquement au moment du déploiement",
      "Stocker automatiquement les envois",
      "Compiler les routes TypeScript",
      "Servir le build handler du framework pour les requêtes documentaires et de données sur cette plateforme"
    ],
    "correctIndex": 3,
    "explanation": "Les adaptateurs branchent le build du framework aux serveurs de plateforme.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Étant donné une URL d'asset /assets/app-abc123.js avec Cache-Control public, max-age=31536000, immutable, des visites répétées font quoi ?",
    "options": [
      "Retéléchargent à chaque navigation",
      "Réutilisent l'asset en cache sans revalidation jusqu'à expiration ou nouvelle URL hachée",
      "Exécutent une action",
      "Expirent la session"
    ],
    "correctIndex": 1,
    "explanation": "Les assets empreintés peuvent être cachés de façon immutable en toute sécurité.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Étant donné un loader vérifiant request.signal aborted avant une longue requête et levant une erreur si interrompu, naviguer ailleurs aboutit à quoi ?",
    "options": [
      "Les deux pages s'affichent fusionnées",
      "L'ancienne page reste à cause de la requête",
      "Toujours une boundary 500",
      "Le travail obsolète du loader s'arrête et les données de la route plus récente gagnent"
    ],
    "correctIndex": 3,
    "explanation": "L'annulation écarte proprement le travail de navigation supersédé.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Étant donné meta() retournant [{ title: \"Post\" }, { name: \"description\", content: desc }] et un <Meta /> racine, le head contient quoi ?",
    "options": [
      "Le titre Post et une meta description avec le contenu desc",
      "Uniquement des en-têtes HTTP",
      "Un champ de formulaire nommé description",
      "Rien jusqu'à l'hydratation"
    ],
    "correctIndex": 0,
    "explanation": "Les descripteurs meta deviennent des balises head via le composant Meta.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Étant donné des données de session cookie contenant un mot de passe parce que l'application l'y a stocké, quel est le problème de sécurité ?",
    "options": [
      "Les mots de passe dans les cookies sont automatiquement chiffrés",
      "Les cookies signés masquent les valeurs par défaut",
      "Quiconque possède la valeur du cookie peut lire côté client les données de mot de passe incorporées",
      "Les navigateurs ne peuvent pas lire leurs propres cookies"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs de session cookie sont visibles par le client ; n'y stockez jamais de secrets.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Étant donné une action d'envoi diffusant un File vers un stockage objet avec une limite de taille et retournant data({ url }) en cas de succès, le composant du formulaire utilise quoi pour le retour ?",
    "options": [
      "L'objet File en attente comme URL",
      "Document.cookie",
      "Les paramètres de chemin",
      "Les données d'action ou les métadonnées loader revalidées avec l'url stockée"
    ],
    "correctIndex": 3,
    "explanation": "Le retour d'un envoi réussi vient de données retournées ou revalidées.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Étant donné un loader levant redirect(\"/login\") mais le visiteur étant un appelant de fetcher.load, le fetcher se termine typiquement par quoi ?",
    "options": [
      "Une navigation suivie vers /login plutôt qu'une charge utile dans fetcher.data",
      "fetcher.data défini sur une Response",
      "Idle inchangé",
      "Uniquement le texte 302 d'un ErrorBoundary"
    ],
    "correctIndex": 0,
    "explanation": "Les redirections des loaders sont suivies dans le protocole de données aussi pour les fetchers.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "fetchers"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Étant donné une fusion dans l'export headers : return new Headers(loaderHeaders); merged.set(\"X-Frame-Options\", \"DENY\"); les réponses documentaires gagnent quoi ?",
    "options": [
      "Uniquement DENY et rien d'autre",
      "Une balise meta",
      "Les en-têtes loader plus X-Frame-Options DENY",
      "Un cookie"
    ],
    "correctIndex": 2,
    "explanation": "L'export headers compose les en-têtes de réponse finaux.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Étant donné un loader /settings personnalisé sans en-têtes de cache sur un déploiement CDN, un résultat risqué est quoi ?",
    "options": [
      "Les CDN détectent toujours la personnalisation",
      "Les caches partagés pourraient stocker du HTML personnalisé sauf si des en-têtes private/no-store sont définis",
      "Les données privées sont chiffrées par les seuls en-têtes",
      "Les routeurs ajoutent automatiquement des valeurs privées par défaut"
    ],
    "correctIndex": 1,
    "explanation": "Les réponses personnalisées ont besoin de directives de cache private explicites.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Étant donné du code de streaming attendant fastData mais retournant slowData en différé, le HTML initial contient quoi ?",
    "options": [
      "Le shell de contenu rapide pendant que slowData arrive plus tard en streaming",
      "Rien jusqu'à la résolution de slowData",
      "Uniquement une boundary d'erreur",
      "La promesse lente sérialisée comme texte"
    ],
    "correctIndex": 0,
    "explanation": "Différer les données lentes permet un rendu progressif.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Étant donné du code de composant accédant à loaderData.items sans chaînage optionnel alors que le loader peut retourner une forme d'erreur data() sur 400 via un fetcher, le motif sûr est quoi ?",
    "options": [
      "Supposer que les deux formes sont identiques",
      "Lire depuis useLoaderData pour les données de fetcher",
      "Brancher explicitement sur l'état et les formes du fetcher/de l'action ; ne pas supposer la forme loader pour les résultats de mutation",
      "Caster tout en any"
    ],
    "correctIndex": 2,
    "explanation": "Les charges utiles de fetcher et d'action ont des types et un cycle de vie séparés des données loader.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "fetchers"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Étant donné une action de connexion définissant le userId de session puis commitSession dans une redirection vers /dashboard, la requête loader suivante vers /dashboard lit l'utilisateur depuis quoi ?",
    "options": [
      "Une variable globale du serveur",
      "Le cookie committé par la réponse de redirection de connexion",
      "Le localStorage écrit par l'action",
      "Le corps POST original pour toujours"
    ],
    "correctIndex": 1,
    "explanation": "Le cookie committé accompagne les requêtes suivantes pour les lectures de session.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "authentication",
      "actions"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Étant donné un service d'assets sous un sous-chemin de projet avec base ./ dans la config Vite, les balises d'assets construites référencent quel type d'URL ?",
    "options": [
      "Des URL racine absolues qui cassent sous les sous-chemins",
      "Uniquement des URL CDN",
      "Des URL de loaders de route",
      "Des URL d'assets relatives qui se résolvent sous le sous-chemin servi"
    ],
    "correctIndex": 3,
    "explanation": "Des bases relatives gardent le chargement des assets de site projet depuis des chemins imbriqués.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Étant donné une action utilisant argon2.verify(storedHash, password) retournant false pour une connexion, l'action doit retourner quoi ?",
    "options": [
      "Les détails du hash stocké au client",
      "Une erreur générique d'identifiants invalides comme données d'action, sans retour pour l'attaquant",
      "Toujours une boundary 500",
      "Une session avec userId non défini"
    ],
    "correctIndex": 1,
    "explanation": "Les vérifications d'identifiants échouées retournent des erreurs en ligne uniformes sans divulguer les détails de compte.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Étant donné un input de fichier accept=\"image/png\" uniquement dans le navigateur, un client malveillant peut encore soumettre quoi ?",
    "options": [
      "Uniquement des fichiers PNG par application",
      "Rien hors de la liste accept",
      "Automatiquement des fichiers chiffrés",
      "N'importe quel type de fichier, car accept n'est qu'une indication du sélecteur que le serveur doit revalider"
    ],
    "correctIndex": 3,
    "explanation": "La validation de l'action serveur est la vraie frontière de type de fichier.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Étant donné un export headers sur une seule route enfant définissant Cache-Control, les réponses documentaires de l'enfant correspondant reçoivent quoi ?",
    "options": [
      "L'en-tête fourni par l'enfant fusionné selon la logique headers",
      "Des en-têtes ignorés pour les enfants",
      "Seuls les en-têtes racine s'appliquent jamais",
      "Un cookie à la place"
    ],
    "correctIndex": 0,
    "explanation": "Les exports headers des routes correspondantes participent à la réponse finale.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Étant donné useFetcher().data typé via des équivalents du motif useFetcher<typeof action>(), la valeur est quoi ?",
    "options": [
      "Les données loader de la page actuelle",
      "N'importe quel objet nécessitant des casts",
      "Les données de retour d'action déduites pour ce fetcher",
      "L'état de navigation"
    ],
    "correctIndex": 2,
    "explanation": "Les fetchers typés déduisent les charges utiles des génériques de l'action ou du loader cible.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "fetchers"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Étant donné une promesse de loader différée rejetée plus tard dans Await avec une ErrorBoundary sœur, l'échec affiche quoi ?",
    "options": [
      "Toujours un 500 sur tout le document",
      "Un contenu vide silencieux garanti",
      "Une nouvelle tentative automatique indéfinie",
      "Le repli de l'ErrorBoundary la plus proche pour la promesse rejetée"
    ],
    "correctIndex": 3,
    "explanation": "Les échecs de streaming remontent aux boundaries comme les autres erreurs levées.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Étant donné un motif d'action d'édition charger-puis-vérifier-propriétaire où l'enregistrement est manquant, lever 404 donne quelle UX ?",
    "options": [
      "L'ErrorBoundary la plus proche avec le statut 404",
      "Une erreur de formulaire en ligne Required",
      "Une redirection automatique vers la liste",
      "Un succès de formulaire vide"
    ],
    "correctIndex": 0,
    "explanation": "Les ressources manquantes dans les loaders/actions correspondent à des boundaries 404.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Étant donné un cookie de session avec SameSite=Strict, un formulaire POST inter-sites de premier niveau portant ce cookie aboutit à quoi ?",
    "options": [
      "Le cookie est toujours envoyé",
      "Le JS peut le lire",
      "Le cookie est retenu, donc la session apparaît absente pour l'action",
      "La connexion réussit depuis le referrer"
    ],
    "correctIndex": 2,
    "explanation": "SameSite Strict retient les cookies sur les requêtes inter-sites.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Étant donné des données loader publiques avec des en-têtes stale-while-revalidate, après expiration de max-age un visiteur reçoit quoi en premier ?",
    "options": [
      "Une attente forcée de l'origine",
      "Le contenu en cache immédiatement pendant qu'un rafraîchissement en arrière-plan met à jour le cache",
      "Une page d'erreur",
      "Aucun contenu jusqu'à une action"
    ],
    "correctIndex": 1,
    "explanation": "SWR sert rapidement le contenu obsolète puis revalide en arrière-plan.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Étant donné un point d'entrée d'adaptateur appelant createRequestHandler(build, \"production\") pour un serveur Node, son rôle est quoi ?",
    "options": [
      "Lier les requêtes HTTP de la plateforme au gestionnaire de build du framework",
      "Définir les routes",
      "Afficher directement les arbres React",
      "Stocker les sessions en mémoire par nécessité"
    ],
    "correctIndex": 0,
    "explanation": "Les gestionnaires relient les runtimes au rendu du framework et à la gestion des données.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Étant donné le code loader : const user = await db.user.findUnique({ where: { id: Number(params.id) } }); l'id d'URL 12x devient quoi dans Number() ?",
    "options": [
      "12",
      "12x analysé comme hexadécimal",
      "NaN, que le loader doit valider avant la requête",
      "undefined automatiquement converti en 0"
    ],
    "correctIndex": 2,
    "explanation": "Number d'une chaîne non numérique vaut NaN et doit être protégé.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Étant donné un formulaire de commentaire optimiste via navigation.formData, après redirection vers la même page post-action, la liste affiche quoi ?",
    "options": [
      "Les FormData en attente de façon permanente",
      "Les commentaires frais du serveur issus de données loader revalidées",
      "Une liste vide jusqu'à un rafraîchissement manuel",
      "Uniquement la chaîne retournée par l'action"
    ],
    "correctIndex": 1,
    "explanation": "La redirection plus la revalidation remplacent les placeholders optimistes par les données serveur.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Étant donné une fusion meta où une feuille ne retourne aucun titre mais le parent définit \"Docs\", le titre du document est quoi ?",
    "options": [
      "Vide car la feuille l'a omis",
      "Un titre 404 forcé",
      "Les deux titres comme balises séparées garantis",
      "Docs issu du meta parent"
    ],
    "correctIndex": 3,
    "explanation": "Les descripteurs non définis héritent des ancêtres dans la branche correspondante.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Étant donné un loader retournant une Response avec Set-Cookie issu de commitSession manuellement, les requêtes suivantes du navigateur incluent quoi ?",
    "options": [
      "Seuls les cookies d'action persistent",
      "Ce cookie de session pour les lectures de session serveur",
      "Les cookies définis par les loaders sont ignorés",
      "Le corps de la réponse comme cookie"
    ],
    "correctIndex": 1,
    "explanation": "Les réponses loader peuvent définir des cookies que le navigateur enverra ensuite.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "loaders"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Étant donné une action stockant un envoi et retournant redirect(\"/files/9\"), le loader de la page files fournit ensuite quoi ?",
    "options": [
      "L'objet File multipart directement",
      "Les entrées FormData soumises",
      "Les identifiants du stockage objet",
      "Les métadonnées du fichier stocké en base, indexées par la nouvelle ressource"
    ],
    "correctIndex": 3,
    "explanation": "Les loaders post-redirection fournissent des données de ressource autoritatives.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Étant donné du code TypeScript loaderData.user.name où le loader retourne { user: null } pour les invités, le type déduit exige quoi ?",
    "options": [
      "Une gestion du null pour user avant d'accéder à name",
      "Une conversion automatique en undefined",
      "Une prévention des crashes à l'exécution par les types",
      "Une assertion non-null inutile"
    ],
    "correctIndex": 0,
    "explanation": "Les types générés font surface les champs nullables afin que les composants doivent les protéger.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Étant donné un en-tête de cache Cache-Control: private, max-age=60 sur un tableau de bord, le comportement du CDN partagé est quoi ?",
    "options": [
      "Tous les utilisateurs partagent un tableau de bord en cache",
      "Le CDN ignore toujours private",
      "Il ne doit pas stocker la réponse partagée pour d'autres utilisateurs, bien que le navigateur puisse la cacher en privé",
      "L'origine doit revalider par visiteur au CDN uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les directives private empêchent le stockage en cache partagé des réponses personnalisées.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Étant donné deux promesses différées dans un loader et une seule boundary Await enveloppant les deux champs, le champ lent retarde quoi ?",
    "options": [
      "Tout le document de façon égale",
      "Rien ; les deux arrivent automatiquement en streaming séparé",
      "Uniquement les en-têtes",
      "Cette région Await entière, pas nécessairement le reste de la page"
    ],
    "correctIndex": 3,
    "explanation": "La granularité de la boundary contrôle la granularité du streaming.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Étant donné un fetcher supprimant via une suppression optimiste et l'action réussissant, après idle la ligne a disparu parce que quoi ?",
    "options": [
      "Les données loader revalidées ne contiennent plus l'enregistrement supprimé",
      "Le client a mémorisé la suppression de façon permanente",
      "fetcher.data l'a supprimé de la base",
      "Le CSS masque les lignes obsolètes côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "La revalidation autoritative retire l'enregistrement des données affichées.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Étant donné une redirection de connexion préservant ?from=/settings et un code post-connexion le lisant depuis les searchParams de l'URL de requête de l'action, où vit from ?",
    "options": [
      "Dans un cookie automatiquement",
      "Dans les paramètres du loader",
      "Dans la requête de l'URL de la page de connexion que l'action peut analyser depuis request.url",
      "Uniquement dans des champs hidden"
    ],
    "correctIndex": 2,
    "explanation": "Les actions serveur analysent les searchParams de l'URL de la requête actuelle pour les cibles de retour.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Étant donné une sortie de préréglage de déploiement servie par une plateforme exigeant un export de gestionnaire fetch, le mode framework fournit quoi ?",
    "options": [
      "Uniquement des serveurs HTTP Node pour toujours",
      "Un gestionnaire de requêtes compatible avec les plateformes de style fetch aux standards du web via son adaptateur",
      "Uniquement du HTML statique",
      "Une connexion à une base de données"
    ],
    "correctIndex": 1,
    "explanation": "Les adaptateurs ciblent chaque runtime tandis que le traitement central reste aux standards du web.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Étant donné un ErrorBoundary recevant une Error inattendue avec une stack en production, la meilleure pratique de sortie est quoi ?",
    "options": [
      "Un message générique sans stack traces ni détails internes",
      "La stack trace complète pour les utilisateurs de débogage",
      "Le JSON brut de l'objet d'erreur",
      "Les détails des requêtes de base de données"
    ],
    "correctIndex": 0,
    "explanation": "Les boundaries de production masquent les internes tout en journalisant côté serveur.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "deployment"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Dans React Router v7, qu’est-ce que le mode framework par rapport à l’ancien framework Remix autonome ?",
    "options": [
      "Le framework successeur intégré à React Router, qui combine routage, SSR, loaders, actions et modules de route dans un seul outil",
      "Une bibliothèque de routage séparée sans rendu côté serveur",
      "Un générateur de sites statiques à la compilation, sans routes d’exécution",
      "Un framework CSS pour les server components uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le mode framework réunit le modèle de données et de rendu de Remix avec React Router, si bien que les modules de route peuvent exécuter des loaders et des actions sur le serveur.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Quelle coquille de document le module de route racine doit-il fournir en mode framework ?",
    "options": [
      "Uniquement un Outlet dans un fragment, le reste étant inventé par le navigateur",
      "La structure complète <html>, <head> et <body> contenant Meta, Links, Outlet et Scripts",
      "Uniquement le composant de la page en échec et une redirection",
      "Un objet JSON décrivant l’arborescence des routes"
    ],
    "correctIndex": 1,
    "explanation": "La racine remplace le document : elle doit rendre la coquille HTML et les composants du framework qui émettent les balises du head, le contenu imbriqué et les scripts.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "nested-routes"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "À quoi sert clientLoader.hydrate dans un module de route ?",
    "options": [
      "Il force le loader serveur à s’exécuter deux fois à chaque requête",
      "Il déshydrate les cookies vers localStorage",
      "Il marque un loader comme action serveur",
      "Il s’exécute sur le client après l’hydratation pour (re)charger éventuellement les données de clientLoader avant le rendu du composant, au lieu d’utiliser les données du loader SSR"
    ],
    "correctIndex": 3,
    "explanation": "clientLoader.hydrate permet à un loader côté client de terminer ou de remplacer ses données pendant l’hydratation, tandis que HydrationFallback couvre le premier rendu côté client.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "À quoi sert clientAction en mode framework ?",
    "options": [
      "À exécuter une transaction de base de données sur le serveur",
      "À gérer un POST entièrement dans le navigateur pour une route, par exemple une mutation côté client uniquement ou en mode SPA",
      "À téléverser des fichiers directement sur le disque du serveur",
      "À créer une réponse de redirection depuis un loader"
    ],
    "correctIndex": 1,
    "explanation": "clientAction est l’équivalent côté client de action pour les routes qui mutent sans appel à une action serveur.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "route-modules"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Quel problème single fetch résout-il pour les requêtes de données en mode framework ?",
    "options": [
      "Il remplace le cache HTTP par un état de composant en mémoire",
      "Il supprime la nécessité pour un loader de valider les params",
      "Il force chaque page à être pré-rendue à la compilation",
      "Il réduit les allers-retours .data supplémentaires en combinant les données de loaders/actions appariés nécessaires à une navigation en moins de requêtes"
    ],
    "correctIndex": 3,
    "explanation": "Single fetch regroupe par lot les requêtes de données d’une navigation, si bien que les routes imbriquées appariées n’ont pas chacune besoin d’un aller-retour séparé.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Que permet useBlocker à un composant dans le mode framework de React Router ?",
    "options": [
      "Bloquer tous les loaders jusqu’à la résolution d’une promesse",
      "Bloquer une navigation tant que la condition du bloqueur est vraie, par exemple lorsqu’un formulaire contient des modifications non enregistrées",
      "Filtrer les routes bloquées hors de l’arborescence des routes",
      "Empêcher le rendu d’un Form sans JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "useBlocker intercepte les tentatives de navigation et expose un choix proceed/reset lorsque sa condition est vraie.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Pourquoi un Form du framework se soumet-il encore avec succès lorsque JavaScript est désactivé ?",
    "options": [
      "Parce que les loaders s’exécutent entièrement dans le parseur HTML",
      "Parce que c’est un vrai formulaire HTML dont la soumission atteint l’action, après quoi le framework améliore progressivement l’interaction lorsque JS se charge",
      "Parce que le navigateur synthétise les données d’action sans requête",
      "Parce que les Forms se replient sur localStorage"
    ],
    "correctIndex": 1,
    "explanation": "L’amélioration progressive signifie que le POST natif du formulaire fonctionne sans JS ; avec JS, le routeur l’intercepte pour les transitions côté client.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Que signifient les états du fetcher submitting, loading et idle pour un fetcher POST ?",
    "options": [
      "Submitting envoie la mutation, loading revalide/charge les données en vol après son retour, et idle signifie que le fetcher a terminé",
      "Idle signifie qu’une ErrorBoundary doit se rendre",
      "Les trois signifient que le fetcher rend encore le composant de la route",
      "Submitting ne charge que des données GET et loading n’envoie que des POST"
    ],
    "correctIndex": 0,
    "explanation": "La phase intermédiaire loading après un POST de fetcher signale la revalidation des loaders concernés avant le retour à idle.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Comment le framework traite-t-il une erreur levée pendant le rendu d’un composant, comparée à un loader ?",
    "options": [
      "Aucun des deux types ne peut être intercepté par les exports ErrorBoundary de route",
      "Les erreurs de loader sont journalisées, mais les erreurs de rendu deviennent des redirections",
      "Les deux remontent jusqu’à l’ErrorBoundary la plus proche dans la branche appariée, les erreurs de rendu étant aussi interceptées par cette boundary",
      "Les erreurs de rendu font toujours planter le document et contournent les boundaries"
    ],
    "correctIndex": 2,
    "explanation": "Les exports ErrorBoundary forment la gestion d’erreurs pour les loaders, les actions et le rendu au sein de leur sous-arbre de route.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Lorsque plusieurs routes appariées exportent headers(), comment se forme l’ensemble des en-têtes de la réponse document ?",
    "options": [
      "Les en-têtes sont combinés uniquement à partir des routes sans loaders",
      "Leurs résultats sont fusionnés le long de la branche, les routes plus profondes pouvant définir ou remplacer les en-têtes de la réponse document",
      "Chaque résultat de headers() est envoyé comme une réponse HTTP séparée",
      "Seul le résultat de headers() de la racine est jamais envoyé"
    ],
    "correctIndex": 1,
    "explanation": "L’export headers reçoit les en-têtes des loaders/actions des ancêtres et contribue à un seul ensemble d’en-têtes de document fusionné.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Quelle est la principale différence entre le stockage de session par cookie et un magasin de sessions côté serveur ?",
    "options": [
      "Le stockage par cookie chiffre les données pour pouvoir contenir des charges illimitées d’un mégaoctet",
      "Le stockage par cookie conserve les données de session signées dans le cookie lui-même, tandis qu’un magasin serveur ne conserve qu’un id dans le cookie et les données sur le serveur",
      "Le stockage serveur n’utilise jamais de cookie",
      "Le stockage par cookie envoie le mot de passe de session à chaque API"
    ],
    "correctIndex": 1,
    "explanation": "createCookieSessionStorage signe les données sérialisées dans le cookie : elles sont lisibles par le client et limitées en taille, contrairement à un magasin adossé au serveur.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Pourquoi ne pas réutiliser négligemment le même secret pour plusieurs usages de signature de cookies sans lien ?",
    "options": [
      "Les navigateurs rejettent les cookies dont le secret est unique",
      "Les secrets sont ignorés dès qu’un cookie est marqué httpOnly",
      "Une valeur divulguée ou forgée pour un usage pourrait être rejouée pour un autre ; les secrets doivent donc être cloisonnés et renouvelables par usage",
      "Partager un secret rend les cookies plus petits"
    ],
    "correctIndex": 2,
    "explanation": "Les secrets de signature assurent l’intégrité de ce cookie ; les cloisonner et les renouveler limite l’impact si l’un est compromis.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Quelle est la distinction entre authentification et autorisation dans une application framework ?",
    "options": [
      "Ce sont des noms interchangeables pour vérifier un mot de passe",
      "L’autorisation ne fait que masquer des boutons côté client",
      "L’authentification prouve qui est l’utilisateur, tandis que l’autorisation décide s’il peut effectuer l’action demandée sur la ressource",
      "L’authentification décide des en-têtes de cache"
    ],
    "correctIndex": 2,
    "explanation": "Les loaders et les actions établissent d’abord l’identité, puis appliquent des contrôles de propriété ou de rôle sur la ressource précise.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Que fait parseMultipartFormData pour un téléversement de fichier dans une action ?",
    "options": [
      "Il rend des aperçus de fichiers dans le navigateur",
      "Il analyse le corps de requête multipart et invoque un gestionnaire de téléversement pour chaque partie fichier, en collectant les entrées pour l’action",
      "Il compresse les fichiers avant qu’ils n’atteignent le Form",
      "Il convertit un corps JSON en cookie de session"
    ],
    "correctIndex": 1,
    "explanation": "L’assistant de téléversement du framework consomme les données de formulaire multipart et remet les parties File à un gestionnaire tel qu’un gestionnaire mémoire ou disque.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Pourquoi les réponses de loader authentifiées doivent-elles normalement éviter les directives de cache partagé comme public, même si la coquille HTML semble générique ?",
    "options": [
      "Les CDN rejettent toute réponse contenant un en-tête cookie",
      "Un cache partagé pourrait stocker et rejouer des données personnalisées pour un autre utilisateur si les en-têtes ou les clés sont erronés",
      "Les pages authentifiées ne peuvent pas du tout utiliser HTTP",
      "Le cache public désactive entièrement les loaders"
    ],
    "correctIndex": 1,
    "explanation": "Le HTML et les données personnalisés doivent utiliser un style private ou no-store pour que les caches partagés ne divulguent pas la réponse d’un utilisateur à un autre.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Quel bénéfice visible pour l’utilisateur le SSR en streaming offre-t-il par rapport à attendre chaque promesse de loader ?",
    "options": [
      "Le contenu rapide peut être envoyé d’abord pendant que les sections plus lentes affichent des fallbacks, ce qui améliore le délai avant le premier rendu significatif",
      "Il force les navigateurs à mettre en cache tout le document",
      "Il garantit que toutes les données arrivent regroupées en un seul bloc",
      "Il supprime le besoin de fallbacks ErrorBoundary"
    ],
    "correctIndex": 0,
    "explanation": "Les promesses différées permettent au serveur d’envoyer tôt la coquille et les données rapides, puis de streamer les sections lentes dans des boundaries Suspense.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Qu’apportent les commandes react-router build et typegen en mode framework ?",
    "options": [
      "typegen remplace la validation d’exécution des params",
      "build écrit les mots de passe des utilisateurs finaux dans le bundle",
      "build ne compile que le CSS et jamais le code serveur",
      "build produit les bundles client et serveur pour le déploiement, tandis que typegen génère les types de routes utilisés par TypeScript"
    ],
    "correctIndex": 3,
    "explanation": "Le build CLI émet les assets déployables et l’étape typegen maintient les +types générés synchronisés avec la configuration des routes.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "typescript"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Comment href() aide-t-il en mode framework au lieu d’écrire un chemin à la main ?",
    "options": [
      "Il contourne l’appariement de routes pour les chemins inconnus",
      "Il construit un chemin à partir d’une entrée enregistrée de la configuration des routes et de ses params, avec vérification de types par rapport aux routes configurées",
      "Il chiffre l’URL avant la navigation",
      "Il récupère le HTML de la route et le renvoie comme chaîne"
    ],
    "correctIndex": 1,
    "explanation": "L’assistant href typé construit les liens à partir des définitions de routes, si bien que chemins et params restent alignés sur la configuration.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Que deviennent les imports réservés au serveur utilisés dans un loader ou une action lorsque le composant de la route se rend sur le client ?",
    "options": [
      "Ils sont copiés dans une balise script client visible",
      "Ils s’exécutent à nouveau dans le navigateur avec accès à window",
      "Ils sont envoyés comme balises meta pour le débogage",
      "Le framework retire le code loader/action réservé au serveur du bundle client, de sorte que les secrets qui y figurent ne sont pas livrés au navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Les loaders et les actions s’exécutent sur le serveur ; le bundle client contient leur contrat de données, pas leur implémentation serveur.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "En mode SPA (SSR désactivé), où les loaders s’exécutent-ils normalement ?",
    "options": [
      "Uniquement dans le cache du service worker",
      "Sur le client via clientLoader ou des données récupérées, car il n’y a pas de requête de rendu serveur pour exécuter des loaders serveur pour la coquille",
      "Uniquement dans un générateur statique à la compilation",
      "Dans chaque composant Link au survol"
    ],
    "correctIndex": 1,
    "explanation": "Sans SSR, il n’y a pas de requête de document serveur : le chargement des données se déplace donc du côté client du framework.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "data-loading"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "De quoi le point d’entrée serveur est-il responsable dans un déploiement framework ?",
    "options": [
      "Déclarer chaque cible de Link en JSX",
      "Rendre les composants HydrationFallback",
      "Stocker les données de session dans des cookies",
      "Créer le gestionnaire de requêtes à partir de l’application framework construite et fournir le contexte de plateforme tel que les valeurs d’environnement aux loaders et actions"
    ],
    "correctIndex": 3,
    "explanation": "entry.server relie l’application construite au serveur de la plateforme et transmet le contexte à la gestion des requêtes du framework.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Comment un loader doit-il utiliser le signal AbortSignal de la requête avec un fetch externe ?",
    "options": [
      "L’ignorer, car les fetchs ne peuvent jamais être annulés",
      "Passer request.signal à fetch pour que quitter la page ou annuler puisse interrompre la requête en aval au lieu de gaspiller du travail serveur",
      "L’utiliser comme code de statut de la réponse",
      "Passer document.cookie comme signal"
    ],
    "correctIndex": 1,
    "explanation": "Transmettre le signal propage l’annulation depuis la navigation du navigateur vers les fetchs amont démarrés par le loader.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Quelle est une raison de rediriger après une action POST réussie au lieu de renvoyer les données créées en ligne ?",
    "options": [
      "Les boutons Retour du navigateur ne peuvent pas gérer les données d’action en ligne",
      "Les redirections sont le seul moyen de renvoyer data() depuis une action",
      "Le motif POST-redirect-GET rend un rafraîchissement sûr et affiche la nouvelle URL canonique au lieu de resoumettre la mutation",
      "Renvoyer les données divulguerait le nouvel id de la ressource"
    ],
    "correctIndex": 2,
    "explanation": "Rediriger après création évite les POST en double lors d’un rafraîchissement et amène l’utilisateur sur la page de la ressource.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Comment shouldRevalidate peut-il distinguer un POST d’une simple navigation ?",
    "options": [
      "Il reçoit des informations incluant formMethod et formAction pour les revalidations déclenchées par une action, en plus de currentUrl et nextUrl",
      "Il ne reçoit que le nouvel id de la route",
      "Il doit inspecter directement window.location",
      "Il reçoit les props du composant de la page"
    ],
    "correctIndex": 0,
    "explanation": "Les arguments de shouldRevalidate décrivent ce qui a déclenché la réexécution possible, si bien qu’un loader peut se revalider uniquement après des mutations pertinentes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Comment une action distingue-t-elle de façon fiable un champ texte d’un fichier téléversé dans FormData ?",
    "options": [
      "En décodant la boundary multipart dans l’URL",
      "En lisant les valeurs de document.querySelector",
      "En vérifiant uniquement le suffixe du nom de champ",
      "En vérifiant le type de la valeur : les champs texte donnent des chaînes, tandis que les champs fichier donnent des entrées File (ou Blob)"
    ],
    "correctIndex": 3,
    "explanation": "FormData.get renvoie une chaîne pour les champs ordinaires et un File pour les champs fichier, ce que les actions valident explicitement.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "file-uploads"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Quand deux instances useFetcher partagent-elles leur état et quand chacune est-elle indépendante ?",
    "options": [
      "Les fetchers ne partagent leur état qu’après la soumission d’un Form",
      "Une clé de fetcher fusionne deux actions différentes en une seule",
      "Les appels séparés sont indépendants par défaut, tandis que les instances de fetcher créées avec la même clé partagent un seul état de fetcher",
      "Tous les fetchers d’une page partagent toujours un seul état"
    ],
    "correctIndex": 2,
    "explanation": "useFetcher({ key }) coordonne plusieurs composants autour du même fetcher, tandis que des clés distinctes maintiennent les soumissions indépendantes.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "optimistic-ui"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Que doit faire l’UI optimiste lorsque l’action serveur rejette finalement le changement en attente ?",
    "options": [
      "Rediriger automatiquement vers une page de connexion",
      "Revenir aux données confirmées par le serveur après revalidation ou gestion d’erreur, en remplaçant la valeur optimiste temporaire",
      "Continuer d’afficher la valeur rejetée parce que l’utilisateur l’a vue en premier",
      "Stocker la valeur optimiste dans un cookie"
    ],
    "correctIndex": 1,
    "explanation": "Le rendu optimiste est provisoire ; le résultat de l’action et les données de loader revalidées sont la source de vérité lorsqu’ils se stabilisent.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Quelle est la différence entre HydrationFallback et ErrorBoundary dans un module de route ?",
    "options": [
      "ErrorBoundary ne s’affiche qu’avant la fin de l’hydratation",
      "HydrationFallback intercepte les erreurs de loader venant du serveur",
      "HydrationFallback se rend pendant l’hydratation d’un chargement réservé au client, tandis qu’ErrorBoundary se rend lorsque la route lève une erreur",
      "Ce sont deux noms pour le même composant"
    ],
    "correctIndex": 2,
    "explanation": "L’un couvre l’initialisation cliente en attente et l’autre couvre les échecs : ils apparaissent donc dans des conditions différentes.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Quels types de descripteurs un export meta de route peut-il contribuer en plus du title ?",
    "options": [
      "Uniquement des valeurs de cookies",
      "Uniquement des noms de fichiers du bundle JavaScript",
      "Des balises meta, des propriétés Open Graph, des liens et des scripts collectés pour le head du document",
      "Uniquement des codes de statut de réponse HTTP"
    ],
    "correctIndex": 2,
    "explanation": "meta() renvoie des descripteurs que le composant Meta racine rend comme éléments du head tels que title et les balises og.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Pourquoi les cookies de session portent-ils couramment une expiration (maxAge ou expires) ?",
    "options": [
      "L’expiration chiffre les données de session",
      "L’expiration est requise pour signer le cookie",
      "L’expiration rend le cookie visible à JavaScript",
      "Pour que le navigateur cesse d’envoyer la session après la durée prévue et que les sessions périmées ne vivent pas indéfiniment"
    ],
    "correctIndex": 3,
    "explanation": "Les attributs de durée de vie de session bornent le temps pendant lequel un cookie d’identification est présenté, en complément de l’invalidation côté serveur à la déconnexion.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Pourquoi renouveler ou régénérer une session après une connexion ou un changement de privilège ?",
    "options": [
      "Pour empêcher qu’un id de session d’avant connexion (éventuellement fixé) reste valide pour l’utilisateur désormais authentifié",
      "Pour agrandir le magasin de cookies",
      "Pour changer le hash de mot de passe de l’utilisateur",
      "Pour forcer chaque loader à se revalider"
    ],
    "correctIndex": 0,
    "explanation": "Émettre un nouvel id de session lors de l’authentification supprime le risque de fixation lié à la session anonyme.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Pourquoi valider uniquement l’extension d’un téléversement est-il insuffisant sur le serveur ?",
    "options": [
      "Les navigateurs réécrivent toujours les extensions non fiables",
      "Le framework réécrit automatiquement chaque téléversement en PNG",
      "Les noms de fichiers et les types de contenu déclarés sont fournis par le client ; le serveur doit aussi appliquer une limite de taille et inspecter/accepter le contenu en sécurité avant stockage ou diffusion",
      "Les extensions déterminent les en-têtes de cache HTTP"
    ],
    "correctIndex": 2,
    "explanation": "Les attributs accept et les extensions ne sont que des indications : la validation serveur ne doit pas s’y fier pour ses décisions de sécurité.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Que signale un en-tête Vary: Cookie sur une réponse pouvant être mise en cache ?",
    "options": [
      "Que la réponse ne doit jamais être mise en cache",
      "Que la réponse définit une nouvelle valeur de cookie",
      "Que les loaders doivent ignorer les cookies",
      "Que la réponse stockée peut différer selon l’en-tête de requête Cookie, si bien que les caches doivent indexer les variantes au lieu de rejouer une variante aveuglément"
    ],
    "correctIndex": 3,
    "explanation": "Vary indique aux caches partagés que Cookie fait partie de la dimension de clé de cache pour de telles réponses.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "cookies"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Quel est le compromis du streaming d’une réponse document en mode framework ?",
    "options": [
      "Les utilisateurs voient plus tôt la coquille et les sections rapides, mais les sections lentes peuvent afficher plus longtemps des fallbacks et les erreurs tardives remontent dans les boundaries",
      "Le streaming rend la réponse impossible à mettre en cache publiquement",
      "Le streaming désactive le SSR pour toute la page",
      "Le streaming force tous les loaders à s’exécuter sur le client"
    ],
    "correctIndex": 0,
    "explanation": "L’envoi progressif améliore la vitesse perçue tout en différant les données lentes, au prix d’une UI d’espace réservé.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Comment les adaptateurs de plateforme diffèrent-ils entre un serveur Node et un adaptateur de plateforme edge/fetch ?",
    "options": [
      "Les adaptateurs fetch ne reçoivent jamais le contexte d’environnement",
      "Les adaptateurs Node adaptent les requêtes Node au gestionnaire du framework, tandis que les adaptateurs basés sur fetch exposent un gestionnaire fetch aux normes web pour le runtime de la plateforme",
      "Les adaptateurs Node rendent des composants React à la place du framework",
      "Les deux stockent les sessions dans le même cookie"
    ],
    "correctIndex": 1,
    "explanation": "Le gestionnaire framework construit est hébergé via un adaptateur approprié au modèle de requête du runtime cible.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Pourquoi la sortie de typegen doit-elle être régénérée lorsque les routes changent ?",
    "options": [
      "La régénération chiffre les données de loader",
      "Les types générés décrivent l’arborescence actuelle des routes, les params et les contrats loader/action ; des types périmés ne correspondent plus à la configuration",
      "Typegen crée le magasin de sessions",
      "Les types générés sont envoyés aux navigateurs comme validateurs d’exécution"
    ],
    "correctIndex": 1,
    "explanation": "Lancer l’étape typegen de dev/build maintient les +types alignés avec routes.ts après un changement de routes.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "route-modules"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Comment getKey de ScrollRestoration personnalise-t-il les positions de défilement ?",
    "options": [
      "Il choisit la clé de stockage d’un emplacement, couramment par pathname pour que différentes pages se restaurent indépendamment des entrées d’historique",
      "Il désactive entièrement le défilement",
      "Il génère un décalage de défilement aléatoire",
      "Il définit l’en-tête Cache-Control"
    ],
    "correctIndex": 0,
    "explanation": "Une fonction getKey personnalisée associe les emplacements à des clés de restauration lorsque les clés basées sur le pathname sont insuffisantes.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Qu’est-ce qui fait qu’une route splat se classe sous les segments statiques et dynamiques à l’appariement ?",
    "options": [
      "Un splat apparie le reste le plus large d’un chemin : les segments plus spécifiques sont donc préférés lorsque plusieurs routes pourraient correspondre",
      "Les splats n’apparient jamais les segments restants",
      "Les routes statiques sont exclues lorsqu’un splat existe",
      "Les splats ne sont appariés qu’après un délai fixe"
    ],
    "correctIndex": 0,
    "explanation": "Le classement préfère l’appariement le plus spécifique ; le splat attrape-tout est le repli le moins spécifique.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Quand le contexte Outlet est-il préférable à useRouteLoaderData pour passer des données parentes à un enfant profondément imbriqué ?",
    "options": [
      "Le contexte Outlet remplace le loader propre de l’enfant",
      "Le contexte Outlet sert aux valeurs qu’un layout rend déjà, tandis que useRouteLoaderData lit un loader d’ancêtre précis par id de route depuis n’importe où",
      "Le contexte Outlet transfère des secrets serveur au client",
      "useRouteLoaderData ne fonctionne que dans le composant racine"
    ],
    "correctIndex": 1,
    "explanation": "Les deux passent des données vers le bas, mais l’un est un contexte de rendu issu d’un layout et l’autre des données de loader typées adressées par id de route.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Qu’émet le composant Scripts dans la route racine ?",
    "options": [
      "Des en-têtes Set-Cookie pour les sessions",
      "Des balises de titre meta pour la page courante",
      "Des éléments de lien de navigation pour chaque route",
      "Les balises script nécessaires pour hydrater l’application framework et charger ses bundles clients"
    ],
    "correctIndex": 3,
    "explanation": "Scripts rend les scripts d’entrée clients du framework pour que le document rendu côté serveur s’hydrate.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "meta-and-headers"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Quelle valeur serveur le contexte framework transmet-il couramment aux loaders dans une application hébergée par un adaptateur ?",
    "options": [
      "Le contenu du localStorage du navigateur",
      "Les props du composant de la route racine",
      "Un objet de type TypeScript généré",
      "Des valeurs propres à la plateforme issues de entry.server, telles que les liaisons d’environnement ou le contexte de requête fourni par l’hôte"
    ],
    "correctIndex": 3,
    "explanation": "Le contexte est le canal défini par le serveur pour les valeurs d’hôte comme l’env Cloudflare ou les options du serveur Node.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "En quoi renvoyer data(payload, { status: 400 }) depuis une action communique-t-il différemment de lever une Response 400 ?",
    "options": [
      "Les deux remplissent toujours useActionData de façon identique",
      "Lever envoie la charge utile au composant de l’action",
      "Renvoyer data() déclenche toujours une ErrorBoundary",
      "La charge utile renvoyée atteint useActionData/les fetchers comme données d’action, tandis qu’une réponse levée part vers la gestion d’erreurs"
    ],
    "correctIndex": 3,
    "explanation": "Les échecs de validation sont typiquement renvoyés comme données pour que le formulaire rende les erreurs de champs sans entrer dans la boundary.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Comment les loaders imbriqués appariés évitent-ils une cascade séquentielle lors d’une navigation ?",
    "options": [
      "Le framework démarre les loaders appariés en parallèle et combine leurs résultats pour la transition",
      "Les loaders ne s’exécutent qu’après le démontage de la route précédente",
      "Le loader parent est ignoré lorsqu’un enfant existe",
      "Chaque loader enfant attend le montage de son composant parent"
    ],
    "correctIndex": 0,
    "explanation": "L’exécution parallèle des loaders empêche la profondeur d’imbrication de sérialiser chaque requête de données.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "nested-routes"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Pourquoi une mutation ne doit-elle jamais utiliser un Form framework en GET ?",
    "options": [
      "Les navigateurs bloquent toute soumission GET",
      "Les actions GET ne peuvent pas lire les search params",
      "Les requêtes GET sont censées être des lectures sûres et mises en cache ; les mutations appartiennent aux actions POST pour ne pas être déclenchées par des liens, des préchargements ou des robots",
      "Les formulaires GET ne peuvent pas contenir de champs de saisie"
    ],
    "correctIndex": 2,
    "explanation": "Utiliser POST pour les mutations maintient des sémantiques sûres et empêche des changements d’état accidentels dus à des requêtes de lecture.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Comment fetcher.submit sérialise-t-il la soumission d’un objet simple ?",
    "options": [
      "Il encode l’objet uniquement dans la chaîne de requête de l’URL",
      "Il construit des entrées de style FormData à partir de l’objet (en gérant des valeurs telles que des chaînes et des fichiers) et les envoie à l’action cible comme un POST de formulaire",
      "Il stocke l’objet dans le cookie de session",
      "Il envoie l’objet comme corps JSON que l’action doit analyser comme JSON"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.submit avec un objet imite les champs de formulaire, si bien que les actions lisent uniformément les entrées via formData.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Comment useOptimistic de React peut-il compléter les motifs d’UI optimiste du framework ?",
    "options": [
      "Il rend fetcher.formData inutile dans tous les cas",
      "Il peut conserver la valeur provisoire pendant qu’une transition/action est en attente et revenir automatiquement lorsque la valeur confirmée se stabilise",
      "Il remplace définitivement les loaders par un état local",
      "Il chiffre les valeurs optimistes avant leur envoi"
    ],
    "correctIndex": 1,
    "explanation": "Les sources en attente du framework telles que fetcher.formData ou navigation.formData peuvent être réconciliées avec une valeur cliente provisoire.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "loaders"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Quelles défaillances une ErrorBoundary de route peut-elle intercepter depuis clientLoader ou clientAction ?",
    "options": [
      "Les erreurs levées pendant le chargement client ou les actions clientes remontent jusqu’à la boundary la plus proche comme les autres erreurs de route",
      "Uniquement les erreurs de loader serveur, jamais les erreurs clientes",
      "Les échecs clients deviennent automatiquement des redirections",
      "Les erreurs clientes contournent toutes les boundaries vers la console du navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Que les données viennent d’exports serveur ou client, les erreurs levées se propagent jusqu’à la boundary la plus proche de la branche.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Que représentent les arguments actionHeaders et loaderHeaders de headers() ?",
    "options": [
      "Les en-têtes de requête envoyés uniquement par le navigateur",
      "Des déclarations TypeScript générées",
      "Les en-têtes renvoyés par les actions et loaders appariés que la route peut transférer ou remplacer dans la réponse document",
      "Les props de composant passées à la racine"
    ],
    "correctIndex": 2,
    "explanation": "L’export headers fusionne ce que loaders et actions définissent, pour que les réponses document puissent conserver des en-têtes de cache ou de cookie.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "actions"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Pourquoi une session par cookie est-elle inadaptée aux charges volumineuses ou sensibles ?",
    "options": [
      "Les cookies sont limités en taille et, simplement signés, lisibles par le client : les données volumineuses ou secrètes appartiennent donc au stockage serveur indexé par un id",
      "Les cookies ne peuvent stocker aucune valeur chaîne",
      "Les cookies signés sont chiffrés avec la clé serveur",
      "Les navigateurs n’envoient les cookies qu’aux fetchs de même origine"
    ],
    "correctIndex": 0,
    "explanation": "Le stockage par cookie échange l’état serveur contre un cookie signé portant des données, avec des limites de capacité et de confidentialité.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Qu’apporte le typage généré Route.ActionArgs à une action au-delà de request ?",
    "options": [
      "Un magasin de sessions côté client",
      "Un échappement HTML automatique des champs de formulaire",
      "Une validation d’exécution des mots de passe soumis",
      "Des params typés pour la route de l’action, si bien que l’accès aux params de l’action est vérifié par rapport à la définition de la route"
    ],
    "correctIndex": 3,
    "explanation": "ActionArgs relie le typage des params et de la requête à la route configurée, en complément du type de retour inféré.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Étant donné route(« teams/:teamId », « team.tsx », [index(« team-home.tsx »)]) et une visite de /teams/9, qu’est-ce qui se rend et que vaut params.teamId dans le loader index ?",
    "options": [
      "params.teamId est le nombre 9 sans conversion",
      "L’URL donne une 404 car une route index n’a pas de segment",
      "Seul le parent se rend, car les routes index n’ont pas de loader",
      "L’enfant index se rend dans le layout team, et params.teamId vaut « 9 »"
    ],
    "correctIndex": 3,
    "explanation": "Un enfant index apparie exactement le chemin parent, et les params dynamiques sont exposés comme chaînes issues de l’URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Étant donné un loader : export function loader({ params }) { return { slug: params.slug }; } pour /blog/hello-world, que reçoit le composant ?",
    "options": [
      "loaderData.slug est undefined car les loaders ne peuvent pas lire les slugs",
      "loaderData.slug vaut « hello-world »",
      "loaderData.slug vaut /blog/hello-world",
      "loaderData.slug est un nombre analysé depuis le slug"
    ],
    "correctIndex": 1,
    "explanation": "La valeur du segment dynamique est transmise inchangée via params, comme une chaîne.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Étant donné const { isActive, isPending } = ... sur un NavLink implémenté comme className={({isActive,isPending})=>isPending?« pending »:isActive?« active »:«»} vers /settings pendant une navigation vers /settings, quelle classe s’affiche pendant la transition ?",
    "options": [
      "Aucune classe, car NavLink désactive le style pending",
      "La classe active uniquement, car pending n’est jamais signalé",
      "Une classe générée côté serveur par le loader",
      "La classe pending pendant que la navigation est en vol"
    ],
    "correctIndex": 3,
    "explanation": "L’état render-prop de NavLink distingue une cible en vol (pending) de l’emplacement courant (active).",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Étant donné <Form method=« get » action=« /search »><input name=« q » value=« rain boots »/></Form> soumis, quelle URL est produite ?",
    "options": [
      "/search?q=rain+boots (chaîne de requête encodée en URL)",
      "/search#rain+boots comme fragment uniquement",
      "/search/rain boots comme segment de chemin",
      "Un POST vers /search avec un corps JSON"
    ],
    "correctIndex": 0,
    "explanation": "La soumission d’un formulaire GET sérialise les champs nommés dans la chaîne de requête de l’URL d’action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Étant donné : export function shouldRevalidate({ formAction }) { return formAction === « /posts »; } après qu’une action a posté vers /comments, qu’arrive-t-il à ce loader ?",
    "options": [
      "Il ne se réexécute que sur le serveur",
      "Il est remplacé par le résultat de l’action dans le composant",
      "Il ne se revalide pas pour cette action /comments",
      "Il se revalide toujours car une action a tourné"
    ],
    "correctIndex": 2,
    "explanation": "formAction permet à shouldRevalidate de limiter la revalidation aux mutations issues d’une route particulière.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Étant donné le code ErrorBoundary : if (isRouteErrorResponse(error)) return <p>{error.status}: {error.data?.title}</p>; et un data({title:« No entry »},{status:404}) levé, qu’est-ce qui se rend ?",
    "options": [
      "Une page générique de stack trace",
      "Le composant loader avec des données partielles",
      "404: undefined car error.data n’est jamais disponible",
      "404: No entry"
    ],
    "correctIndex": 3,
    "explanation": "Les réponses levées de data() portent leur charge utile sur error.data pour affichage par la boundary.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Étant donné un cookie de session signé avec createCookieSessionStorage et session.get(« theme ») alors qu’aucun cookie n’a été envoyé, que renvoie get ?",
    "options": [
      "Une erreur d’en-tête de cookie null levée par getSession",
      "undefined, car la nouvelle session vide n’a pas de valeur theme",
      "La chaîne de cookie sérialisée elle-même",
      "« dark » comme défaut du framework"
    ],
    "correctIndex": 1,
    "explanation": "Un cookie absent donne une session neuve ; les clés absentes se lisent comme undefined.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Étant donné un loader renvoyant data(post, { status: 200, headers: { « Cache-Control »: « private, no-store » } }) pour le brouillon d’un propriétaire, que doit faire un CDN partagé ?",
    "options": [
      "Ne pas stocker ni rejouer la réponse pour d’autres utilisateurs, car private/no-store interdit le cache partagé",
      "La transférer à chaque visiteur porteur d’un cookie de navigateur",
      "La réduire au statut 304",
      "La mettre en cache publiquement indexée uniquement par l’URL"
    ],
    "correctIndex": 0,
    "explanation": "Les en-têtes de cache private/no-store protègent les réponses de loader personnalisées des caches partagés.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Étant donné : <Suspense fallback={<p>Loading…</p>}><Await resolve={loaderData.post}>{(post)=><h1>{post.title}</h1>}</Await></Suspense> avant la résolution de la promesse, qu’est-ce qui s’affiche ?",
    "options": [
      "Le paragraphe fallback, puis le titre lorsque la valeur streamée arrive",
      "Le h1 avec un titre undefined",
      "Une page blanche jusqu’à la fin de tout le document",
      "Une ErrorBoundary car les promesses sont des erreurs"
    ],
    "correctIndex": 0,
    "explanation": "Await ne révèle ses enfants qu’après la résolution de sa promesse ; Suspense affiche le fallback entre-temps.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Étant donné un fetcher : const f = useFetcher(); f.submit({title:« Hi »},{method:« post »,action:« /posts »}); pendant que f.state===« submitting » et après son passage à idle avec les données renvoyées {id:7}, que voit le composant ?",
    "options": [
      "f.formData reste {id:7} après idle",
      "f.data est {id:7} pendant submitting et formData ne s’efface qu’au démontage",
      "Le useActionData de la route reçoit {id:7} automatiquement",
      "Pendant submitting, f.formData a title Hi ; après idle, f.data est {id:7}"
    ],
    "correctIndex": 3,
    "explanation": "fetcher.formData est la soumission en vol, tandis que fetcher.data conserve le résultat d’action stabilisé.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Étant donné <input type=« hidden » name=« role » value=« admin »/> sur un formulaire d’inscription où un utilisateur ordinaire soumet, qu’une action sûre doit-elle faire ?",
    "options": [
      "Rejeter tout formulaire contenant des champs hidden",
      "Stocker role dans le cookie de session comme preuve",
      "Ignorer le role hidden pour l’autorisation et attribuer le rôle utilisateur par défaut côté serveur",
      "Faire confiance à role=admin car les champs hidden sont définis par le serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les champs hidden restent contrôlés par le client à la soumission : les décisions de privilège doivent donc être prises côté serveur.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Étant donné des éléments : items.map(item => { const pending = fetcher.formData?.get(« id ») === item.id && fetcher.state!==« idle »; return <li className={pending?« deleting »:«»}>}), pendant un POST de suppression pour l’élément 3, quelle ligne est marquée ?",
    "options": [
      "Chaque ligne, car l’état du fetcher est un style global de page",
      "Uniquement la ligne dont l’id correspond à l’id soumis dans formData",
      "Aucune ligne, car formData est indisponible pendant submitting",
      "La première ligne toujours, quel que soit l’id"
    ],
    "correctIndex": 1,
    "explanation": "L’appariement de fetcher.formData avec l’id de l’élément limite le style optimiste à la ligne concernée.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Étant donné un layout : <Outlet context={{ section: « Billing » }} /> et un enfant lisant useOutletContext(), que reçoit l’enfant ?",
    "options": [
      "undefined car le contexte ne peut pas traverser les routes",
      "Les données du loader parent automatiquement",
      "{ section: « Billing » } issu du contexte Outlet de l’ancêtre le plus proche",
      "Les données du loader propre de l’enfant à la place"
    ],
    "correctIndex": 2,
    "explanation": "Le contexte Outlet passe des valeurs de rendu d’un layout aux enfants imbriqués.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "route-modules"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Étant donné une route sans server loader mais avec clientLoader et un HydrationFallback, au premier rendu client avant que les données clientes différées soient prêtes, qu’est-ce qui s’affiche ?",
    "options": [
      "Le composant par défaut avec loaderData undefined",
      "Une ErrorBoundary car aucun loader n’existe",
      "L’UI HydrationFallback",
      "Un composant rendu côté serveur issu du fichier clientLoader"
    ],
    "correctIndex": 2,
    "explanation": "HydrationFallback couvre l’intervalle avant que les données de clientLoader soient disponibles pendant l’hydratation.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Étant donné : if (isRouteErrorResponse(error) && error.status===400) return <p>{error.data.field} is invalid</p>; pour un data({field:« email »},{status:400}) levé, la sortie est quoi ?",
    "options": [
      "« email is invalid »",
      "Le composant de la route avec la charge utile d’erreur comme loaderData",
      "Une stack trace 500, car 400 n’est pas une réponse d’erreur",
      "Une redirection vers l’action du formulaire"
    ],
    "correctIndex": 0,
    "explanation": "Les boundaries peuvent brancher à la fois sur le statut affiné et sur la charge utile de données levée.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Étant donné headers({ loaderHeaders }) { const h = new Headers(loaderHeaders); h.set(« X-Request-Id », « abc »); return h; } sur une route appariée, que gagnent les réponses document ?",
    "options": [
      "Les en-têtes du loader plus X-Request-Id: abc",
      "Uniquement X-Request-Id, car la construction de Headers écarte les en-têtes du loader",
      "Un en-tête Set-Cookie automatiquement",
      "La méthode de requête comme en-tête"
    ],
    "correctIndex": 0,
    "explanation": "Copier loaderHeaders dans un nouvel objet Headers les conserve tout en ajoutant de nouvelles entrées.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Étant donné return redirect(« /dashboard », { headers: { « Set-Cookie »: await commitSession(session, { maxAge: 60*60*24 }) } }) après connexion, que le navigateur envoie-t-il ensuite ?",
    "options": [
      "Le mot de passe utilisé à la connexion",
      "L’objet de session complet comme paramètre de requête",
      "Le cookie de session jusqu’à son expiration après un jour (s’il est encore valide)",
      "Aucun cookie, car les réponses de redirection ne peuvent pas définir de cookies"
    ],
    "correctIndex": 2,
    "explanation": "commitSession sérialise la session dans Set-Cookie avec la durée choisie sur la réponse de redirection.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Étant donné createCookie(« prefs ») et await prefs.parse(request.headers.get(« Cookie »)) où l’en-tête cookie contient prefs=dark, que renvoie-t-on ?",
    "options": [
      "« dark », la valeur de cookie analysée",
      "Un nouveau cookie à définir",
      "La chaîne complète de l’en-tête Cookie",
      "undefined, car parse ne fonctionne que sur les réponses"
    ],
    "correctIndex": 0,
    "explanation": "createCookie associe serialize (réponse) à parse (requête) pour le même cookie nommé.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Étant donné un loader protégé : const user = await getUser(request); if (!user) throw redirect(« /login?next=/admin »); pour une requête anonyme vers /admin, le résultat est quoi ?",
    "options": [
      "Une redirection vers /login?next=/admin",
      "Le composant admin avec user undefined",
      "Une page ErrorBoundary de statut 401 toujours",
      "Le HTML admin mis en cache pour le prochain visiteur"
    ],
    "correctIndex": 0,
    "explanation": "Garder dans le loader avant de renvoyer des données envoie les utilisateurs anonymes vers la connexion.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Étant donné une action de téléversement : const file = fd.get(« avatar »); if (!(file instanceof File)) return data({error:« Avatar required »},{status:400}); sans fichier choisi, que reçoit useActionData ?",
    "options": [
      "undefined, car la validation exige un throw",
      "Une entrée File nommée avatar",
      "Une page ErrorBoundary 400, car renvoyer data() lève une erreur",
      "{ error: « Avatar required » } comme données d’action avec une réponse 400"
    ],
    "correctIndex": 3,
    "explanation": "Renvoyer data() (sans lever) délivre les erreurs de validation aux données d’action du formulaire.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Étant donné un loader : const fast = await getFast(); return { fast, slow: getSlow() }; avec <Await resolve={slow}> dans Suspense, que contient le HTML streamé initial ?",
    "options": [
      "Uniquement le contenu lent, car les données rapides sont différées",
      "Une redirection cliente pour recharger la page",
      "Rien tant que getSlow n’est pas résolu, car renvoyer un champ promesse bloque",
      "La coquille/le contenu rapide avec le fallback de la section lente affichée"
    ],
    "correctIndex": 3,
    "explanation": "N’attendre que les données rapides laisse la réponse s’envoyer tôt pendant que la promesse lente renvoyée se streame ensuite.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "data-loading"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Étant donné : const data = useLoaderData<typeof loader>(); avec un loader renvoyant { user: { id: 1, name: « Ada » } }, data.user.name est typé comme quoi ?",
    "options": [
      "string, inféré du type de retour du loader",
      "number, car les noms sont convertis",
      "any sans vérification en toutes circonstances",
      "unknown, car useLoaderData efface les types"
    ],
    "correctIndex": 0,
    "explanation": "Le générique typeof loader transporte la forme de retour du loader dans le composant.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Étant donné une action : return data({ errors: { title: « Required » } }, { status: 422 }); postée par un fetcher, que contient fetcher.data ?",
    "options": [
      "{ errors: { title: « Required » } }, avec le statut de réponse 422",
      "Un rendu ErrorBoundary, car les données renvoyées 4xx lèvent une erreur",
      "Les données du loader de la page courante inchangées comme fetcher.data",
      "undefined, car seules les données 200 atteignent les fetchers"
    ],
    "correctIndex": 0,
    "explanation": "Les charges utiles d’action renvoyées (non levées) arrivent dans fetcher.data quel que soit le statut choisi.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Étant donné const revalidator = useRevalidator(); revalidator.revalidate(); à idle, quelles transitions se produisent ?",
    "options": [
      "state passe à loading pendant que les loaders appariés se réexécutent, puis à idle avec des données fraîches",
      "La route courante se démonte et un nouveau document se charge",
      "Seul le loader racine se réexécute, jamais la route courante",
      "state passe à submitting car un POST est envoyé"
    ],
    "correctIndex": 0,
    "explanation": "La revalidation manuelle réexécute les loaders applicables sans navigation ni mutation.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Étant donné deux composants appelant chacun useFetcher({ key: « cart » }) et l’un qui soumet, quel état les deux voient-ils ?",
    "options": [
      "Seul le composant soumettant se met à jour ; l’autre lève une erreur",
      "La clé est ignorée sauf si un Form l’utilise",
      "Le même état de fetcher partagé, incluant fetcher.data après stabilisation",
      "Deux états indépendants car chaque appel de hook est isolé"
    ],
    "correctIndex": 2,
    "explanation": "Des clés de fetcher égales partagent intentionnellement un seul fetcher entre composants.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "route-modules"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Étant donné route(« docs/* », « docs.tsx ») et l’URL /docs, le paramètre splat « * » dans le loader vaut quoi ?",
    "options": [
      "undefined levé comme erreur de routage",
      "Une chaîne vide pour le reste non apparié",
      "« docs » car le préfixe est capturé",
      "null, et la route donne une 404"
    ],
    "correctIndex": 1,
    "explanation": "Un splat peut apparier zéro segment, donnant une capture de reste vide.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Étant donné export function loader() { return redirect(« /login »); } (renvoyé, non levé) invoqué par une navigation cliente via Link, qu’arrive-t-il ?",
    "options": [
      "Le routeur la suit comme redirection de navigation vers /login",
      "La redirection est ignorée car les retours ne fonctionnent que sur les documents",
      "Le composant rend l’objet Response comme loaderData",
      "Une ErrorBoundary rend la redirection"
    ],
    "correctIndex": 0,
    "explanation": "Les redirections renvoyées par les loaders sont honorées par le routeur pour les navigations document et cliente.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Étant donné un NavLink to=« / » sans prop end à l’emplacement /invoices, le lien est-il actif ?",
    "options": [
      "Oui, car « / » apparie par préfixe tout chemin sauf si end le restreint",
      "Uniquement après une redirection de loader",
      "Non, car les liens racine ne sont jamais actifs ailleurs",
      "Uniquement si prefetch est activé"
    ],
    "correctIndex": 0,
    "explanation": "Sans end, l’appariement actif de NavLink est basé sur le préfixe : le lien racine apparie donc les chemins imbriqués.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Étant donné des routes imbriquées parent :teamId et enfant :memberId avec un nom de paramètre en conflit :id des deux côtés, que renvoie useParams() dans l’enfant pour id ?",
    "options": [
      "L’id parent, car les parents gagnent toujours",
      "Les deux ids joints par une barre oblique",
      "undefined, car les conflits suppriment le paramètre",
      "La valeur d’id de l’enfant (plus profond) l’emporte pour les params fusionnés"
    ],
    "correctIndex": 3,
    "explanation": "Les params fusionnent le long de la branche et les appariements plus profonds remplacent les plus superficiels en cas de conflit.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Étant donné const navigate = useNavigate(); navigate(-1); dans un navigateur avec un historique, qu’arrive-t-il ?",
    "options": [
      "Il recharge le document depuis le serveur",
      "Il soumet le formulaire le plus proche",
      "Il navigue en arrière d’une entrée d’historique",
      "Il navigue vers l’index de route -1, qui donne une 404"
    ],
    "correctIndex": 2,
    "explanation": "Les deltas négatifs traversent l’historique comme le bouton Retour du navigateur.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Étant donné useRouteLoaderData(« root ») dans un enfant profond où le loader racine a renvoyé { shop: « Books » }, que renvoie-t-on ?",
    "options": [
      "undefined, car seuls les ancêtres peuvent être adressés",
      "{ shop: « Books » }, adressé par l’id de la route racine",
      "Les données d’action de la racine",
      "Les données du loader propre de l’enfant"
    ],
    "correctIndex": 1,
    "explanation": "Les données de loader de route peuvent être lues par id de route depuis tout descendant (ou la route elle-même).",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Étant donné une action : const fd = await request.formData(); return { kind: typeof fd.get(« note ») }; avec un champ texte note=hi, kind vaut quoi ?",
    "options": [
      "« object » pour toutes les entrées FormData",
      "« string »",
      "« File », car chaque champ devient un File",
      "undefined, car typeof sur les chaînes est masqué"
    ],
    "correctIndex": 1,
    "explanation": "Les champs texte sont des chaînes dans FormData ; seuls les champs fichier produisent des entrées File.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Étant donné Route.ComponentProps dans un composant déstructurant actionData où l’action renvoie data({error:« Bad »},{status:400}), actionData.error est typé depuis quoi ?",
    "options": [
      "Le seul type de retour du loader",
      "Les search params de window.location",
      "La forme de retour inférée de l’action de la route",
      "Une interface globale déclarée manuellement"
    ],
    "correctIndex": 2,
    "explanation": "ComponentProps relie actionData au type de retour inféré de l’action.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Étant donné <Form method=« post » encType=« multipart/form-data »> avec <input type=« file » name=« photo »> et JS désactivé, l’action reçoit la photo sous quelle forme ?",
    "options": [
      "Un champ JSON dans la chaîne de requête",
      "Une chaîne base64 insérée automatiquement par le navigateur",
      "Une entrée File lisible après analyse du corps multipart dans l’action",
      "Rien, car les téléversements exigent JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "La soumission multipart native porte des parties fichier que l’action serveur analyse sans JS.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "file-uploads"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Étant donné : const f = useFetcher(); f.load(« /api/stats »); deux fois de suite sur le même fetcher, qu’arrive-t-il au premier chargement ?",
    "options": [
      "Les routes fusionnent les deux réponses en un seul objet",
      "Le second appel lève une erreur de façon synchrone",
      "Les deux chargements sont en concurrence et le plus lent écrase toujours",
      "Le chargement ultérieur remplace/annule l’état de chargement en attente précédent pour ce fetcher"
    ],
    "correctIndex": 3,
    "explanation": "Un seul fetcher suit un chargement/soumission en vol : un nouveau chargement remplace donc celui en attente.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Étant donné un bloqueur : const blocker = useBlocker(dirty); if (blocker.state===« blocked ») render a confirm that calls blocker.proceed(), que fait proceed ?",
    "options": [
      "Permet à la navigation bloquée de continuer",
      "Soumet le formulaire automatiquement",
      "Réinitialise la route à ses données de loader",
      "Lève une Response de redirection"
    ],
    "correctIndex": 0,
    "explanation": "proceed() libère la navigation interceptée ; reset() l’annulerait.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Étant donné des champs soumis dans l’ordre DOM name, email, puis name à nouveau, request.formData().entries() donne quel ordre ?",
    "options": [
      "L’ordre alphabétique par nom de champ",
      "L’ordre inverse des champs de saisie",
      "Uniquement les noms uniques, dédupliqués",
      "Les entrées dans l’ordre de soumission/DOM : name, email, puis name à nouveau"
    ],
    "correctIndex": 3,
    "explanation": "FormData préserve l’ordre d’ajout/soumission des champs.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Étant donné une route racine qui rend <Outlet/> mais omet <Scripts/>, qu’est-ce qui casse après le SSR ?",
    "options": [
      "Les sessions ne peuvent pas être lues par les loaders",
      "Les balises meta sont dupliquées",
      "La page rend le HTML serveur mais n’hydrate pas/ne lance pas les bundles clients du framework",
      "Les loaders cessent de s’exécuter sur le serveur"
    ],
    "correctIndex": 2,
    "explanation": "Scripts charge l’entrée cliente ; sans lui, l’interactivité et le routage client ne démarrent jamais.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "deployment"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Étant donné meta() du parent renvoyant [{title:« Docs »}] et l’enfant renvoyant [{title:« Intro »}], le titre du document est quoi ?",
    "options": [
      "« Intro » issu de la route appariée plus profonde",
      "Aucun titre, car les titres en double s’annulent",
      "Les deux titres concaténés par une barre verticale par défaut",
      "« Docs », car les parents gagnent toujours la fusion meta"
    ],
    "correctIndex": 0,
    "explanation": "Les entrées meta plus profondes remplacent les entrées des ancêtres pour le même descripteur tel que title.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Étant donné un export headers renvoyant { « Cache-Control »: « no-store » } sur une route de tableau de bord authentifiée, comment une réponse navigateur/proxy est-elle traitée ?",
    "options": [
      "Dépouillée de ses en-têtes Set-Cookie",
      "Convertie automatiquement en 304",
      "Mise en cache publiquement pour tout le monde à l’URL",
      "Non stockée par les caches qui honorent no-store, si bien que les données personnalisées sont récupérées/revalidées selon les règles"
    ],
    "correctIndex": 3,
    "explanation": "no-store interdit de stocker la réponse, protégeant le contenu personnalisé.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Étant donné deux champs différés attendus par des boundaries <Await> séparées dans des fallbacks <Suspense> séparés, un second champ lent retarde quoi ?",
    "options": [
      "Tout le document jusqu’au chargement de JS par le client",
      "Uniquement le fallback de sa propre boundary ; la première section peut se révéler plus tôt",
      "Les deux sections, car une promesse de loader bloque tout",
      "Le résultat de l’export headers"
    ],
    "correctIndex": 1,
    "explanation": "Des boundaries Suspense/Await séparées streamen de façon indépendante.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Étant donné un cookie créé avec serialize(« dark », { httpOnly: true }) pour une préférence réservée à l’UI que le JS client doit lire, quel est le problème ?",
    "options": [
      "Les cookies httpOnly ne peuvent pas être envoyés par le navigateur",
      "Le cookie expire immédiatement",
      "Les cookies httpOnly sont invisibles à document.cookie, si bien que le JS client ne peut pas lire la valeur de préférence",
      "La valeur est chiffrée et illisible par parse()"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly est un attribut de sécurité pour les secrets ; les préférences lisibles ne devraient pas le définir.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Étant donné une action de connexion qui vérifie un mot de passe, définit userId puis renvoie redirect(« /dashboard »), d’où le loader du tableau de bord identifie-t-il l’utilisateur ?",
    "options": [
      "Du cookie de session envoyé avec la requête du tableau de bord, lu via getSession",
      "Du champ mot de passe mis en cache par le navigateur",
      "D’un paramètre de requête ajouté par l’assistant de redirection",
      "Du localStorage écrit par l’action"
    ],
    "correctIndex": 0,
    "explanation": "Le cookie de session validé porte l’identité vers les requêtes de loader suivantes.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Étant donné <input type=« file » accept=« image/png »> et un téléversement curl d’un script shell renommé photo.png vers l’action, une action sûre s’appuie sur quoi ?",
    "options": [
      "Le navigateur bloquant les téléversements curl",
      "L’attribut accept appliqué par le serveur",
      "L’extension du nom de fichier comme preuve de contenu",
      "Une validation serveur de taille/type/contenu, car accept n’est qu’une indication pour le sélecteur"
    ],
    "correctIndex": 3,
    "explanation": "Les indications clientes peuvent être contournées ; les téléversements doivent être validés et manipulés en sécurité côté serveur.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Étant donné un loader pour un sitemap public renvoyant new Response(xml, { headers: { « Content-Type »: « application/xml », « Cache-Control »: « public, max-age=3600 » } }), comment un CDN peut-il traiter les requêtes répétées ?",
    "options": [
      "Il convertit le XML en JSON pour les visiteurs",
      "Il peut servir le sitemap en cache jusqu’à une heure sans toucher à l’origine",
      "Il doit toucher l’origine à chaque requête car le XML ne peut pas être mis en cache",
      "Il définit un cookie de session sur la réponse"
    ],
    "correctIndex": 1,
    "explanation": "Les en-têtes de cache public sur une réponse de ressource autorisent le cache partagé pour la durée indiquée.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Étant donné une gestion de style <Await resolve={data.item} errorElement={<p>Failed</p>}> où la promesse rejette et qu’une ErrorBoundary environnante existe, qu’est-ce qui se rend ?",
    "options": [
      "Une redirection vers l’URL du loader",
      "L’élément avec des champs undefined",
      "Le fallback pour toujours, car le rejet est traité comme en attente",
      "L’UI de boundary/d’erreur pour cette section plutôt que le contenu de l’élément"
    ],
    "correctIndex": 3,
    "explanation": "Une promesse différée rejetée remonte comme erreur dans sa boundary au lieu d’un contenu résolu.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Étant donné le code d’entrée pour une plateforme fetch : export default { fetch(request, env) { return handler(request, { env }); } } adapté du build framework, comment les loaders accèdent-ils à env ?",
    "options": [
      "Via window.env dans le navigateur",
      "Via le contexte fourni au gestionnaire de requêtes par l’entrée serveur",
      "Via la valeur du cookie de session",
      "Via une balise meta rendue par la racine"
    ],
    "correctIndex": 1,
    "explanation": "Les liaisons de plateforme sont transmises comme contexte serveur, pas livrées dans le HTML client.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "loaders"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Étant donné loaderData typé { user: { name: string } | null } et le code loaderData.user.name sans garde pour un invité (user null), le résultat d’exécution est quoi ?",
    "options": [
      "TypeScript insère automatiquement un contrôle null à l’exécution",
      "Le loader est réexécuté jusqu’à ce que user soit non-null",
      "Le nom se rend comme texte vide en sécurité",
      "Une TypeError au rendu, interceptée par l’ErrorBoundary la plus proche"
    ],
    "correctIndex": 3,
    "explanation": "Les types inférés nullables exigent un affinement/des gardes ; les types seuls ne changent pas les valeurs d’exécution.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "error-boundaries"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Étant donné le code d’action : const fd = await request.formData(); const tags = fd.getAll(« tag »); avec tag=a&tag=b soumis, tags vaut quoi ?",
    "options": [
      "« a,b » comme chaîne unique",
      "[« a », « b »] dans l’ordre de soumission",
      "« b » uniquement, car les valeurs ultérieures écrasent dans getAll",
      "Une liste de File pour les champs texte"
    ],
    "correctIndex": 1,
    "explanation": "getAll collecte chaque entrée pour un nom de champ répété.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Étant donné shouldRevalidate({ actionResult }) { return actionResult !== undefined; } après qu’un POST de fetcher a renvoyé des données à une autre route, que font les loaders de la page courante ?",
    "options": [
      "Ils ne se revalident jamais après des POST de fetcher",
      "Ils redirigent vers l’URL d’action du fetcher",
      "Ils se revalident car un résultat d’action est présent pour la décision de revalidation",
      "Seul le composant de la route cible du fetcher se rend à nouveau"
    ],
    "correctIndex": 2,
    "explanation": "Les résultats d’action déclenchent la vérification shouldRevalidate pour les loaders concernés.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Dans React Router v7, qu’est-ce qui distingue les modes déclaratif, données et framework ?",
    "options": [
      "Le mode framework ne sert qu’au CSS, le mode données qu’aux bases de données",
      "Le mode déclaratif exige une entrée serveur par route",
      "Le mode déclaratif est un routeur seul, le mode données ajoute loaders/actions avec une instance de routeur, et le mode framework ajoute la configuration des routes, le SSR et les conventions de fichiers/entrée",
      "Ce sont trois noms pour la même installation SPA"
    ],
    "correctIndex": 2,
    "explanation": "Les modes superposent des capacités : primitives de routage, puis API de données, puis les conventions complètes du framework et le pipeline SSR.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Qu’arrive-t-il aux pages sœurs lorsqu’une route enfant lève une erreur et qu’aucune ErrorBoundary enfant n’existe ?",
    "options": [
      "Toute l’application redirige vers la route racine",
      "Les sœurs sont pré-rendues sans l’enfant",
      "Seul le texte de l’enfant devient vide et les sœurs continuent de rendre des erreurs",
      "L’erreur remonte jusqu’à l’ErrorBoundary ancêtre la plus proche, en remplaçant le rendu de ce sous-arbre"
    ],
    "correctIndex": 3,
    "explanation": "La propagation de boundary remplace le sous-arbre de la boundary la plus proche, qui peut se trouver dans un layout parent.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "De quoi le point d’entrée client est-il responsable en mode framework ?",
    "options": [
      "Stocker les mots de passe dans les cookies",
      "Définir le loader de chaque route",
      "Servir des assets statiques depuis le disque",
      "Amorcer l’hydratation de l’application rendue côté serveur ou démarrer la SPA, en utilisant le runtime client du framework"
    ],
    "correctIndex": 3,
    "explanation": "entry.client crée le routeur client/l’hydratation sur le document rendu.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Comment preventScrollReset sur un Link et ScrollRestoration interagissent-ils ?",
    "options": [
      "Les deux forcent toujours le défilement en haut",
      "ScrollRestoration ne s’applique qu’aux URL externes",
      "preventScrollReset demande que cette navigation précise ne réinitialise pas le défilement, tandis que ScrollRestoration gère sinon la restauration/réinitialisation des positions",
      "preventScrollReset désactive la navigation Link"
    ],
    "correctIndex": 2,
    "explanation": "Les options par navigation peuvent se soustraire au comportement de défilement par défaut géré à la racine.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Pourquoi la navigation cliente peut-elle réutiliser les données de loader d’une route au lieu de tout récupérer à chaque fois ?",
    "options": [
      "Le cache du navigateur stocke automatiquement le JSON des loaders",
      "Les navigations clientes ignorent les loaders pour toutes les routes",
      "Le cache de loaders du routeur et shouldRevalidate décident de la fraîcheur, si bien que les loaders appariés inchangés n’ont pas besoin de se réexécuter à chaque transition",
      "Les loaders sont mémoïsés pour toujours après le premier chargement"
    ],
    "correctIndex": 2,
    "explanation": "Les règles de revalidation équilibrent fraîcheur et coût de récupération pendant les transitions clientes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Sur quelle protection de même origine le framework s’appuie-t-il pour les POST de Form améliorés ?",
    "options": [
      "Il vérifie les caractéristiques d’origine/host de la soumission pour les mutations gérées par le routeur, en complément des cookies SameSite contre les POST inter-sites",
      "Il exige un CAPTCHA sur chaque formulaire",
      "Il fait confiance uniquement à des champs cachés ressemblant à des CSRF",
      "Il désactive les POST des fetchers"
    ],
    "correctIndex": 0,
    "explanation": "Les contrôles de même origine sur les requêtes de mutation réduisent le risque de forge inter-site en plus des attributs de cookie.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Quel motif de requête single fetch utilise-t-il pour les données de loader côté client ?",
    "options": [
      "Les requêtes de données des routes appariées sont combinées (typiquement via des points de terminaison .data) au lieu d’une requête par route",
      "Des messages WebSocket pour chaque loader",
      "Une requête de document par segment de route",
      "Des fichiers JSON statiques générés par URL"
    ],
    "correctIndex": 0,
    "explanation": "Le regroupement des données de loaders appariés réduit les allers-retours pendant les navigations clientes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Qu’arrive-t-il à une soumission de Form framework améliorée si JavaScript est activé mais que l’action du routeur est absente ?",
    "options": [
      "Le loader crée la ressource à la place",
      "Le formulaire est converti en recherche GET",
      "La soumission atteint le routage sans action correspondante et remonte comme échec de type erreur/405 plutôt que de créer silencieusement des données",
      "Le navigateur invente une action par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Les actions doivent exister pour les cibles POST ; les loaders gèrent les lectures, pas les mutations.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "En quoi fetcher.load diffère-t-il d’un clic sur un Link préchargé vers la même route GET ?",
    "options": [
      "Ils sont identiques, navigation incluse",
      "Le préchargement de Link n’appelle jamais les loaders",
      "fetcher.load exécute toujours l’action cible",
      "fetcher.load récupère les données du loader de cette route dans fetcher.data sans naviguer, tandis qu’une transition Link remplace la page et exécute les loaders appariés"
    ],
    "correctIndex": 3,
    "explanation": "Les fetchers découplent le chargement de données de l’état de navigation et du remplacement de page.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Qu’arrive-t-il à l’UI optimiste lorsqu’une action renvoie des erreurs de validation comme données au lieu de lever ?",
    "options": [
      "La soumission se stabilise avec les données d’action, les valeurs optimistes en attente s’effacent, et les données de loader confirmées pilotent à nouveau l’UI",
      "La page entre dans l’ErrorBoundary pour les retours de données 400",
      "Les valeurs optimistes persistent jusqu’à ce que l’utilisateur les efface manuellement",
      "Les loaders sont ignorés car la validation a échoué"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer des erreurs est un résultat d’action normal : l’état optimiste en attente se résout donc par rapport aux données serveur.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Pourquoi une ErrorBoundary racine doit-elle rendre Meta/Links/Scripts lorsqu’elle remplace le layout racine ?",
    "options": [
      "Pour masquer le statut d’erreur aux utilisateurs",
      "Pour réexécuter le loader en échec",
      "Pour définir des cookies de session sur les pages d’erreur",
      "Pour que les documents d’erreur restent des pages HTML valides avec styles, balises du head et scripts d’hydratation lorsque c’est approprié"
    ],
    "correctIndex": 3,
    "explanation": "Une boundary racine est la coquille de document pour les erreurs de son sous-arbre et doit émettre une page complète.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Quelles entrées de descripteurs meta() peut-il renvoyer pour des données structurées au-delà des balises simples ?",
    "options": [
      "Des codes de statut HTTP",
      "Des entrées décrivant des éléments link et script ainsi que des balises meta pour le head du document",
      "Des définitions de colonnes de base de données",
      "Uniquement des chaînes og:title"
    ],
    "correctIndex": 1,
    "explanation": "Les descripteurs meta correspondent aux éléments du head que le framework rend via le composant Meta.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Pourquoi des données de session par cookie signées mais non chiffrées sont-elles un sujet de confidentialité ?",
    "options": [
      "Quiconque détient le cookie peut lire son contenu, même s’il ne peut pas forger des données signées valides sans le secret",
      "Quiconque peut les forger sans le secret",
      "La signature les chiffre avec une clé publique",
      "Les cookies sont envoyés par défaut à tous les sites web"
    ],
    "correctIndex": 0,
    "explanation": "La signature d’intégrité n’est pas la confidentialité ; les secrets et données personnelles appartiennent côté serveur.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Quels attributs de cookie durcissent le plus directement un cookie de session ?",
    "options": [
      "Omettre le nom du cookie",
      "Définir Domain sur un suffixe public",
      "Une grande valeur de cookie",
      "HttpOnly, Secure (sur HTTPS), SameSite et un Path correctement limité, plus l’expiration"
    ],
    "correctIndex": 3,
    "explanation": "Ces attributs limitent l’accès par script, l’exposition au transport, l’envoi inter-site et la portée.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Pourquoi la vérification de mot de passe utilise-t-elle un hash salé lent plutôt que de stocker/comparer du texte clair ?",
    "options": [
      "Les hash adaptatifs salés résistent aux attaques hors ligne si la base fuit et évitent d’exposer des mots de passe réutilisables",
      "La comparaison en texte clair est plus rapide donc préférée",
      "Le hashage supprime entièrement le besoin de limiter les connexions",
      "Les sels sont stockés comme le cookie de session"
    ],
    "correctIndex": 0,
    "explanation": "L’authentification stocke des vérificateurs, pas des mots de passe, et les compare avec la bibliothèque de hashage.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Quel est l’avantage de streamer un gestionnaire de téléversement multipart vers un stockage objet plutôt que de le mettre en mémoire tampon mémoire ?",
    "options": [
      "Les navigateurs rejettent toujours les téléversements mémoire",
      "Le stockage objet supprime le besoin de contrôles d’autorisation",
      "Le streaming chiffre automatiquement le fichier",
      "Les gros fichiers n’ont pas besoin d’être entièrement tenus en mémoire serveur et peuvent être stockés au fur et à mesure avec des limites de taille appliquées pendant le streaming"
    ],
    "correctIndex": 3,
    "explanation": "Les gestionnaires de téléversement peuvent canaliser les parties vers le stockage tout en appliquant des limites, ce qui convient aux fichiers plus gros.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "deployment"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "En quoi le cache HTTP des données de loader diffère-t-il de la fraîcheur en mémoire du routeur ?",
    "options": [
      "Ce sont le même cache sous deux noms",
      "Cache-Control HTTP régit le stockage des réponses par les navigateurs/caches partagés, tandis que la fraîcheur du routeur régit si les navigations clientes réexécutent les loaders",
      "La fraîcheur du routeur définit automatiquement les en-têtes CDN",
      "Le cache HTTP réexécute les loaders à chaque hit"
    ],
    "correctIndex": 1,
    "explanation": "Les deux couches affectent l’ancienneté mais opèrent sur des magasins et des déclencheurs différents.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Quel ordre d’envoi le SSR en streaming produit-il pour une section différée ?",
    "options": [
      "Le streaming envoie des documents séparés par section",
      "La coquille et les sections résolues partent d’abord, puis des blocs ultérieurs remplacent les fallbacks Suspense au fil des résolutions de promesses",
      "Toutes les sections partent ensemble uniquement à la fin",
      "Les sections différées partent avant le head du document"
    ],
    "correctIndex": 1,
    "explanation": "Le SSR en streaming de React émet d’abord les fallbacks et les corrige à l’arrivée des données différées.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Comment un adaptateur de plateforme fetch reçoit-il typiquement les liaisons d’environnement en mode framework ?",
    "options": [
      "entry.server passe l’environnement/contexte de plateforme à createRequestHandler, qui l’expose aux loaders/actions comme context",
      "Les liaisons sont lues depuis localStorage par les loaders",
      "Les valeurs d’environnement sont rendues dans des balises Meta",
      "Les fichiers .env sont bundlés dans le JS client"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs fournies par l’hôte transitent par le contexte serveur, gardant les secrets hors du client.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "loaders"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Qu’apporte l’inférence de surcharge de data() à TypeScript dans un loader ?",
    "options": [
      "Une validation d’exécution que le statut correspond à la charge utile",
      "Le type de la charge utile renvoyée est inféré pour loaderData tandis que les options status/headers restent séparées de la charge utile",
      "L’effacement du type de la charge utile en unknown",
      "Une conversion automatique de la charge utile en type de corps Response"
    ],
    "correctIndex": 1,
    "explanation": "data() préserve l’inférence de la charge utile pour les consommateurs tout en portant les options de réponse.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Que distingue useNavigation().state pendant les transitions ?",
    "options": [
      "idle lorsqu’il est stabilisé, loading pendant l’exécution des loaders d’une navigation, et submitting pendant qu’une soumission de formulaire/action est en vol",
      "Uniquement si le document a fini de se télécharger",
      "Si la restauration du défilement est activée",
      "Si un fetcher existe sur la page"
    ],
    "correctIndex": 0,
    "explanation": "Les phases de navigation et de soumission pilotent différemment l’UI en attente.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Pourquoi une route layout a-t-elle besoin d’un id stable pour useRouteLoaderData depuis ses enfants ?",
    "options": [
      "Les ids remplacent entièrement les params d’URL",
      "Les ids de route adressent les données de loader dans le magasin du routeur : les enfants doivent donc référencer l’id réel du layout",
      "Les ids sont générés à l’exécution depuis les noms d’affichage des composants",
      "Des ids stables permettent aux loaders d’ignorer la revalidation"
    ],
    "correctIndex": 1,
    "explanation": "L’adressage par id évite l’ambiguïté lorsque plusieurs ancêtres ont des loaders.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Quelles données de loader l’emportent sur le client lorsque les deux existent pour une route, un loader serveur et un clientLoader ?",
    "options": [
      "Le navigateur choisit celui qui termine en dernier",
      "clientLoader remplace toujours les données serveur avant le SSR",
      "Les règles du framework utilisent les données du loader serveur pour le SSR/l’hydratation sauf si clientLoader.hydrate choisit de les charger/remplacer sur le client",
      "Les deux sont fusionnées champ par champ automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "clientLoader.hydrate est le choix explicite d’un chargement côté client pendant l’hydratation.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Un clientLoader peut-il lever une redirection que le routeur suit ?",
    "options": [
      "Oui, les erreurs et redirections des loaders clients participent à la même gestion de routage/d’erreurs que les autres navigations",
      "Elles doivent être interceptées dans window.onerror",
      "Non, les redirections ne fonctionnent que depuis les loaders serveur",
      "Les redirections depuis clientLoader sont rendues comme des composants"
    ],
    "correctIndex": 0,
    "explanation": "Les loaders clients s’exécutent dans le routeur : les redirections levées sont donc des signaux de navigation.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Que délivre à un fetcher une action renvoyant une Response complète (ni data() ni redirect()) ?",
    "options": [
      "Le fetcher reçoit les données analysées/de corps de la réponse selon la gestion du framework, tandis que les POST de document suivent la sémantique de la réponse",
      "Seule une ErrorBoundary peut recevoir des Responses complètes",
      "Les fetchers ignorent tous les retours autres que data()",
      "Les Responses complètes deviennent des cookies de session"
    ],
    "correctIndex": 0,
    "explanation": "Les actions peuvent renvoyer directement des Responses ; les fetchers exposent leurs données dans fetcher.data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Quels arguments aident shouldRevalidate à éviter de récupérer à nouveau un loader pour un changement de recherche sans rapport ?",
    "options": [
      "L’objet props du composant",
      "Le contenu du cookie de session",
      "currentUrl/nextUrl et les informations de formulaire lui permettent de renvoyer false lorsque le changement n’affecte pas les entrées de ce loader",
      "Les entrées de performance du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "Le contexte sur les URL et les soumissions soutient une revalidation sélective.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Comment préférer les champs non contrôlés dans les formulaires framework sans bibliothèque d’état ?",
    "options": [
      "Synchroniser chaque frappe dans un cookie",
      "Ne jamais donner d’attribut name aux champs",
      "Exiger des champs contrôlés pour tous les champs",
      "Laisser le DOM conserver les valeurs et les lire depuis FormData dans l’action, en rendant à nouveau des valeurs par défaut depuis les données loader/action au besoin"
    ],
    "correctIndex": 3,
    "explanation": "L’état natif du formulaire plus l’analyse par l’action serveur est la base de l’amélioration progressive.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Que vaut fetcher.data avant qu’un chargement ou une soumission ne se soit terminé ?",
    "options": [
      "Un objet vide {} garanti par le framework",
      "Les données du loader de la page courante par défaut",
      "undefined, jusqu’à ce que le fetcher reçoive avec succès des données",
      "L’objet FormData soumis"
    ],
    "correctIndex": 2,
    "explanation": "Les fetchs remplissent fetcher.data uniquement après la stabilisation d’une réponse.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Comment une liste optimiste peut-elle montrer le vrai id serveur d’un élément en attente après succès ?",
    "options": [
      "Les données de loader revalidées remplacent l’élément temporaire : les clés/ids de rendu doivent donc venir des données confirmées une fois stabilisées",
      "Les éléments optimistes conservent leurs ids temporaires pour toujours",
      "L’id temporaire est réécrit dans le cookie",
      "Le serveur adopte l’id temporaire comme clé primaire"
    ],
    "correctIndex": 0,
    "explanation": "La confirmation remplace les identifiants provisoires par ceux persistés issus des données de loader.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Qu’est-ce qui se rend pour une section différée pendant que sa promesse est en attente pendant le streaming SSR ?",
    "options": [
      "Une ErrorBoundary car en attente est une erreur",
      "Un document blanc jusqu’à l’hydratation",
      "À nouveau toute la page du loader parent",
      "Son fallback Suspense dans le HTML streamé, remplacé à l’arrivée du bloc de la promesse"
    ],
    "correctIndex": 3,
    "explanation": "Les fallbacks sont des espaces réservés pour le contenu streamé en attente.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "streaming"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Lorsqu’une route feuille ne renvoie aucun titre meta et que son parent en renvoie un, quel titre l’emporte ?",
    "options": [
      "Le titre racine remplace toujours tous les autres",
      "Les titres sont concaténés automatiquement",
      "Le titre parent reste effectif car meta fusionne le long de la branche et la feuille n’ajoute aucun remplacement",
      "Aucun élément title n’est émis"
    ],
    "correctIndex": 2,
    "explanation": "La fusion complète les descripteurs de feuille absents depuis les ancêtres.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Pourquoi le résultat de destroySession doit-il être envoyé au navigateur, pas seulement appelé sur le serveur ?",
    "options": [
      "L’en-tête Set-Cookie expiré/nettoyé doit atteindre le navigateur pour supprimer/remplacer le cookie de session stocké",
      "Le serveur peut révoquer un cookie qu’il n’envoie plus jamais",
      "L’appeler supprime le cookie du stockage du navigateur à distance",
      "destroySession redirige automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "La suppression du cookie se produit lorsque le navigateur reçoit l’en-tête de réponse Set-Cookie expiré.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Comment parse et serialize de cookie s’associent-ils dans createCookie ?",
    "options": [
      "serialize produit la valeur Set-Cookie pour les réponses et parse relit la valeur depuis les en-têtes Cookie des requêtes",
      "Les deux ne fonctionnent que dans les composants clients",
      "parse définit expires automatiquement",
      "serialize lit les requêtes et parse écrit les réponses"
    ],
    "correctIndex": 0,
    "explanation": "La paire soutient l’aller-retour d’un cookie nommé entre requêtes et réponses du serveur.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Après connexion, pourquoi émettre un nouvel id de session plutôt que de réutiliser l’anonyme ?",
    "options": [
      "Les nouveaux ids raccourcissent les mots de passe",
      "Les anciens ids ne peuvent pas porter de valeurs userId",
      "Les navigateurs exigent un nouveau cookie après redirection",
      "Un id authentifié frais empêche la fixation et limite la valeur de tout cookie d’avant connexion planté par un attaquant"
    ],
    "correctIndex": 3,
    "explanation": "La rotation de l’identifiant de session lors d’un changement de privilège est une hygiène de session standard.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Pourquoi vérifier les octets magiques ou le contenu détecté en plus d’un type de contenu de téléversement déclaré ?",
    "options": [
      "Les types déclarés et les extensions sont contrôlés par l’attaquant : l’inspection du contenu aide à rejeter les fichiers discordants ou dangereux",
      "Les extensions changent le contenu des fichiers",
      "Les navigateurs mentent toujours sur les types de contenu",
      "Les octets magiques définissent automatiquement Cache-Control"
    ],
    "correctIndex": 0,
    "explanation": "La validation serveur ne doit pas se fier uniquement aux métadonnées fournies par le client.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Qu’ajoutent ETag/requêtes conditionnelles à une réponse de loader pouvant être mise en cache ?",
    "options": [
      "Ils remplacent entièrement Cache-Control",
      "Ils chiffrent la charge utile du loader",
      "Ils forcent les loaders à se réexécuter à chaque requête",
      "Les clients ou caches peuvent revalider avec If-None-Match et recevoir un 304 lorsque la représentation est inchangée"
    ],
    "correctIndex": 3,
    "explanation": "Les validateurs permettent aux caches de rafraîchir les entrées à moindre coût sans charges utiles complètes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Comment une promesse différée rejetée dans <Await> remonte-t-elle par rapport à un throw de loader ?",
    "options": [
      "Les rejets différés sont avalés en silence",
      "Seuls les throws de loader peuvent atteindre les boundaries",
      "Les deux sont rendus par l’ErrorBoundary la plus proche pour ce sous-arbre après stabilisation du rejet",
      "Les rejets deviennent des redirections vers la même route"
    ],
    "correctIndex": 2,
    "explanation": "Les erreurs de streaming participent toujours à la gestion par boundaries.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Qu’apporte le pré-rendu à un déploiement framework pour les routes appropriées ?",
    "options": [
      "Chaque loader s’exécute alors uniquement à la compilation",
      "Les pages pré-rendues ne peuvent pas s’hydrater",
      "Le pré-rendu supprime le besoin d’adaptateurs",
      "Du HTML construit pour des chemins connus peut être servi statiquement/rapidement, les routes de données restant gérées dynamiquement selon la configuration"
    ],
    "correctIndex": 3,
    "explanation": "Les coquilles/pages pré-rendues échangent le rendu d’exécution contre une sortie pré construite lorsque c’est approprié.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Pourquoi préférer href() aux URL par chaînes de gabarit pour les liens internes ?",
    "options": [
      "Les chaînes de gabarit cassent toujours les ancres",
      "href() définit des cookies de session",
      "Les assistants de routes typés vérifient les noms de routes/params par rapport à la configuration et encodent les params de façon cohérente",
      "href() récupère des données avant la navigation"
    ],
    "correctIndex": 2,
    "explanation": "Les assistants sensibles aux routes réduisent les fautes de frappe et les params discordants dans les liens.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "navigation"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Quel code doit rester hors d’un composant de route importé par les bundles clients ?",
    "options": [
      "Des fonctions utilitaires simples sans dépendances serveur",
      "Des imports de type uniquement",
      "Des modules réservés au serveur tels que les clients de base de données et les secrets, qui appartiennent aux loaders/actions/au code serveur d’entrée",
      "Des éléments JSX"
    ],
    "correctIndex": 2,
    "explanation": "Tout ce qui est atteignable depuis le graphe du composant client peut être bundlé pour le navigateur.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Comment les variables d’environnement réservées au serveur restent-elles secrètes en mode framework ?",
    "options": [
      "Des balises meta les portent jusqu’à l’hydratation",
      "Les loaders s’exécutent dans le navigateur avec env retiré",
      "Elles sont lues dans l’entrée serveur/les loaders/les actions, tandis que les bundles clients ne reçoivent que les valeurs publiques explicitement sérialisées",
      "Elles sont masquées en les renommant dans l’exposition cliente de la config Vite"
    ],
    "correctIndex": 2,
    "explanation": "Le contexte d’exécution serveur est la frontière ; le code client ne doit pas importer de modules porteurs de secrets.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Comment réduire les nouvelles tentatives de mutation en double au-delà de la désactivation d’un bouton de soumission ?",
    "options": [
      "Les actions serveur doivent être idempotentes ou gardées par unicité, car les boutons désactivés n’arrêtent ni les nouvelles tentatives, ni les doubles clics entre onglets, ni les renvois malveillants",
      "Les loaders dédupliquent automatiquement les fetchs POST",
      "Désactiver le bouton garantit un seul POST jamais répété",
      "Les cookies empêchent les soumissions en double"
    ],
    "correctIndex": 0,
    "explanation": "La désactivation cliente est un poli d’UX ; la correction exige une idempotence/des contrôles d’unicité côté serveur.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Un chargement GET de fetcher déclenche-t-il normalement la revalidation des loaders de la page courante ?",
    "options": [
      "Seul fetcher.load vers la route courante navigue",
      "Chaque fetcher.load revalide tous les loaders appariés",
      "Non, charger des données dans fetcher.data ne revalide pas par lui-même les loaders de la page courante ; les mutations (résultats d’action) pilotent la revalidation",
      "Les chargements effacent toujours actionData"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.load est une lecture dans un état de fetcher isolé, contrairement à l’achèvement d’une action POST.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Quelle stratégie de clé convient aux éléments optimistes avant que le serveur attribue les ids ?",
    "options": [
      "Utiliser l’index du tableau pour toujours comme id",
      "Utiliser le texte du titre soumis comme seule clé",
      "Demander à l’action serveur d’adopter le hash d’URL",
      "Utiliser un id client temporaire stable (par ex. un UUID aléatoire) pour la ligne en attente, puis le remplacer par l’id serveur après revalidation"
    ],
    "correctIndex": 3,
    "explanation": "Les ids temporaires identifient les lignes provisoires jusqu’à ce que les données confirmées les remplacent.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "En quoi isRouteErrorResponse diffère-t-il de la vérification error instanceof Error dans une boundary ?",
    "options": [
      "Les deux vérifications sont identiques dans tous les cas",
      "Les erreurs de route sont des Responses levées avec status/data, tandis que les Errors inattendues sont des objets Error ordinaires ; l’assistant affine les premières",
      "Les erreurs de route n’atteignent jamais les boundaries",
      "instanceof Error apparie aussi les Responses levées"
    ],
    "correctIndex": 1,
    "explanation": "Les boundaries branchent différemment pour les réponses HTTP et les exceptions inattendues.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Les routes de ressource utilisent-elles l’export document headers() pour définir leurs en-têtes de réponse ?",
    "options": [
      "Les routes de ressource renvoient leur propre Response : leurs en-têtes viennent donc de cette réponse plutôt que de la fusion document",
      "headers() peut remplacer le Content-Type d’un loader de ressource",
      "Les routes de ressource rendent le layout racine",
      "Les routes de ressource héritent de toutes les balises meta du document"
    ],
    "correctIndex": 0,
    "explanation": "Les routes non-UI contournent le rendu document et contrôlent directement leurs réponses.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Quelle limite de taille s’applique aux données de session basées sur cookie ?",
    "options": [
      "Les sessions par cookie peuvent contenir des mégaoctets de façon fiable",
      "Les navigateurs limitent les cookies à environ 4 Ko chacun : les spécialistes gardent donc les sessions par cookie petites et déchargent l’état plus volumineux vers le stockage serveur",
      "Les serveurs peuvent définir des cookies plus grands que ceux acceptés par les navigateurs",
      "Les cookies signés se compressent sans limite de taille"
    ],
    "correctIndex": 1,
    "explanation": "La capacité des cookies rend les magasins de sessions côté serveur préférables pour un état volumineux.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Quelle validation reste-t-elle requise après vérification de la taille et du type déclaré d’un téléversement ?",
    "options": [
      "Aucune, le framework assainit tous les fichiers",
      "L’autorisation de téléverser, un stockage/une diffusion sûrs (content disposition/type), et la gestion des corps multipart malformés",
      "Uniquement définir un drapeau de cookie",
      "Uniquement renommer le fichier sur disque"
    ],
    "correctIndex": 1,
    "explanation": "La sûreté des téléversements est une préoccupation au niveau de l’action au-delà de l’acceptation du corps.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "En quoi stale-while-revalidate diffère-t-il d’une simple expiration max-age ?",
    "options": [
      "SWR ne s’applique qu’aux cookies",
      "SWR désactive la revalidation en arrière-plan",
      "SWR prolonge max-age en servant des données fraîches pour toujours",
      "Après max-age, les caches peuvent servir du contenu périmé dans la fenêtre SWR tout en se revalidant de façon asynchrone au lieu de bloquer sur l’origine"
    ],
    "correctIndex": 3,
    "explanation": "SWR échange une fenêtre bornée d’ancienneté contre de la latence.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Qu’apporte la génération des +types au moment du build au-delà des indications d’éditeur ?",
    "options": [
      "La vérification de types pendant le build peut échouer sur des contrats de routes périmés/discordants, détectant tôt les erreurs d’intégration",
      "Les types téléversent les fichiers plus vite",
      "Les types définissent les en-têtes HTTP",
      "Les types générés s’exécutent comme validateurs d’exécution en production"
    ],
    "correctIndex": 0,
    "explanation": "Typegen maintient les contrats à la compilation alignés via les contrôles CI/build.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "deployment"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Étant donné route(« * », « not-found.tsx ») et une visite de /nowhere/deep, que vaut params[« * »] du loader attrape-tout ?",
    "options": [
      "undefined, car les attrape-tout n’ont pas de params",
      "« nowhere/deep »",
      "« * » littéralement, car le splat capture le motif",
      "« /nowhere/deep » avec la barre oblique initiale"
    ],
    "correctIndex": 1,
    "explanation": "Un splat racine capture tout le reste non apparié après la barre oblique initiale.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Étant donné <NavLink to=« / » end className={({isActive})=>isActive?« home-on »:« »}> à /invoices, quelle classe s’applique ?",
    "options": [
      "Une classe pending issue du loader",
      "La chaîne vide, car end restreint le lien racine aux appariements exacts",
      "home-on, car / apparie par préfixe tout",
      "home-on uniquement après la fin du préchargement"
    ],
    "correctIndex": 1,
    "explanation": "end rend l’appariement actif exact : le lien racine est donc inactif loin de /.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Étant donné une action : const fd = await request.formData(); const first = fd.get(« owner »); return { first }; avec owner=Ada soumis, que montrent les données d’action du fetcher/de la page ?",
    "options": [
      "Un File nommé Ada",
      "{ first: undefined } car les actions ne peuvent pas renvoyer d’objets nus aux fetchers",
      "{ first: [« Ada »] } comme tableau issu de get",
      "{ first: « Ada » }"
    ],
    "correctIndex": 3,
    "explanation": "get renvoie la première valeur chaîne pour un champ texte.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Étant donné shouldRevalidate({ currentUrl, nextUrl }) { return currentUrl.pathname !== nextUrl.pathname; } et un clic sur un Link vers le même pathname avec un nouveau hash, que font les loaders ?",
    "options": [
      "Ils ne s’exécutent que dans l’entrée serveur",
      "Ils ne se revalident pas, car le pathname n’a pas changé",
      "Ils se revalident toujours à tout changement d’URL",
      "Ils naviguent ailleurs puis reviennent pour forcer une réexécution"
    ],
    "correctIndex": 1,
    "explanation": "Comparer les pathnames laisse les loaders ignorer les changements de hash/recherche de même page dont ils ne dépendent pas.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "navigation"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Étant donné <Form method=« get » action=« /find »><input name=« tag » value=« a b »/><input name=« tag » value=« c#d »/></Form>, que contient la requête soumise ?",
    "options": [
      "Une seule valeur tag, car les noms se dédupliquent",
      "tag=a+b&tag=c%23d, clés répétées encodées en URL",
      "Du JSON dans le fragment d’URL",
      "Un chemin /find/a b/c#d"
    ],
    "correctIndex": 1,
    "explanation": "Les formulaires GET encodent les champs répétés comme clés de requête répétées avec un encodage correct.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Étant donné le code fetcher : {fetcher.state===« submitting » ? <p>Sending {String(fetcher.formData?.get(« email »))}</p> : <p>Send</p>} pendant une soumission avec email=a@b.c, qu’est-ce qui s’affiche ?",
    "options": [
      "« Sending a@b.c », issu du fetcher.formData en vol",
      "« Sending undefined », car formData n’existe qu’après idle",
      "L’email précédent de fetcher.data",
      "L’email du loader de la page"
    ],
    "correctIndex": 0,
    "explanation": "fetcher.formData expose les valeurs de la soumission en attente pendant submitting.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Étant donné une mutation de suppression : if (fetcher.state===« submitting » && fetcher.formData?.get(« id »)===« 3 ») hide row 3, et l’action renvoie plutôt des données de validation 400, après idle la ligne fait quoi ?",
    "options": [
      "Elle est supprimée par le contenu de fetcher.formData",
      "Elle redirige vers une page d’erreur",
      "Elle réapparaît, car l’échec de validation se stabilise vers les données de loader confirmées",
      "Elle reste cachée car les suppressions optimistes sont permanentes localement"
    ],
    "correctIndex": 2,
    "explanation": "Lorsque fetcher.formData s’efface à la stabilisation, seules les suppressions confirmées par le serveur restent cachées.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Étant donné ErrorBoundary : if (isRouteErrorResponse(error)) return <p>{error.status} {error.data?.message ?? error.statusText}</p>; et un data({message:« Quota »},{status:429}) levé, la sortie est quoi ?",
    "options": [
      "« 400 Quota » issu du statut par défaut",
      "« 429 Too Many Requests » uniquement, car les données sont masquées",
      "Une page blanche, car les charges utiles de données lèvent dans les boundaries",
      "« 429 Quota »"
    ],
    "correctIndex": 3,
    "explanation": "La boundary lit à la fois le statut et la charge utile de données levée.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Étant donné le ErrorBoundary de root.tsx rendant <html><head><Meta/><Links/></head><body><Outlet/><Scripts/></body></html> (en remplaçant une racine en échec), un throw du loader racine produit que ?",
    "options": [
      "Uniquement le paragraphe de la boundary sans structure de document",
      "Toujours une page d’erreur native du navigateur",
      "Le layout racine normal avec les données du loader en échec",
      "Une coquille de document d’erreur complète avec les assets du head et les scripts plus le contenu de la boundary"
    ],
    "correctIndex": 3,
    "explanation": "Une coquille de boundary racine complète maintient les documents d’erreur valides.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Étant donné un code de loader renvoyant new Response(JSON.stringify({ok:true}), { headers: { « Content-Type »: « application/json » } }) depuis le loader d’une route UI, que reçoit useLoaderData ?",
    "options": [
      "Un objet Response sur lequel le composant doit appeler .json()",
      "undefined, car les loaders UI ne peuvent pas renvoyer de Responses",
      "La valeur JSON analysée { ok: true } comme données de loader, pas l’objet Response brut",
      "Uniquement la chaîne d’en-tête"
    ],
    "correctIndex": 2,
    "explanation": "Le framework analyse les réponses de données pour les loaders de routes UI en loaderData.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Étant donné une action renvoyant redirect(« https://example.com/done ») pour une destination externe via un POST de Form normal, qu’arrive-t-il ?",
    "options": [
      "Les fetchers le reçoivent toujours inchangé comme données d’action",
      "Le navigateur est envoyé vers l’URL externe comme résultat de redirection/navigation de document",
      "Il est traité comme route interne et donne une 404 dans l’arborescence des routes",
      "L’URL est stockée dans le cookie de session"
    ],
    "correctIndex": 1,
    "explanation": "Les redirections externes quittent le contexte de routage de l’application, à l’image des flux de type redirectDocument.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Étant donné des entrées de paiement toppings=a, toppings=b via des cases à cocher, fd.getAll(« toppings ») dans l’action vaut quoi ?",
    "options": [
      "« ab » concaténé",
      "« a » uniquement, car les cases à cocher écrasent",
      "[« a », « b »]",
      "Une entrée File par case à cocher"
    ],
    "correctIndex": 2,
    "explanation": "Les cases à cocher cochées portant le même nom se collectent via getAll.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Étant donné le code params : const id = params[« * »]; pour le lien /files/report.pdf sous files/*, id vaut quoi ?",
    "options": [
      "1, analysé depuis le nom de fichier",
      "« report.pdf »",
      "« files/report.pdf »",
      "undefined sur les routes splat"
    ],
    "correctIndex": 1,
    "explanation": "Le reste du splat exclut le préfixe statique.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Étant donné <Link to=«. » relative=« path »> à /teams/7/members, où se résout-il ?",
    "options": [
      "La route racine « / » toujours",
      "Une URL externe issue du paramètre splat",
      "Le parent de la hiérarchie de route courante quel que soit le segment d’URL",
      "/teams/7, le répertoire parent du chemin d’URL courant"
    ],
    "correctIndex": 3,
    "explanation": "Les segments point relatifs au chemin se résolvent par rapport aux segments du chemin d’URL, donc « . » supprime le dernier segment.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Étant donné useSearchParams à /search?q=hats&page=2 avec setSearchParams({ q: « boots » }), qu’arrive-t-il à page ?",
    "options": [
      "page reste à 2 car les params fusionnent automatiquement",
      "La navigation est bloquée par useBlocker",
      "page est supprimée car le nouvel objet de params remplace la chaîne de requête",
      "Le loader se réexécute automatiquement deux fois"
    ],
    "correctIndex": 2,
    "explanation": "setSearchParams remplace toute la chaîne de recherche par les valeurs fournies.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Étant donné un loader récupérant une route API interne avec fetch(`${origin}/api/me`, { headers: { cookie: request.headers.get(« cookie ») ?? « » } }), pourquoi transférer le cookie ?",
    "options": [
      "Pour définir le Cache-Control de la réponse",
      "Pour que la requête interne soit authentifiée comme le même utilisateur au lieu d’un appel anonyme",
      "Pour faire de la route API une route de ressource",
      "Pour contourner la revalidation des loaders"
    ],
    "correctIndex": 1,
    "explanation": "Les appels internes nécessitant une identité doivent propager explicitement les identifiants.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "authentication"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Étant donné le code d’action validant : const email = String(fd.get(« email »)); if (!email.includes(« @ »)) return data({email:« Invalid »},{status:400}); avec email=x, que vaut actionData.email du composant ?",
    "options": [
      "« Invalid »",
      "undefined, car les réponses 400 vont à ErrorBoundary",
      "« x » répété depuis le champ de saisie",
      "Le statusText de la Response levée"
    ],
    "correctIndex": 0,
    "explanation": "Les charges utiles de validation renvoyées sont visibles comme données d’action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Étant donné const revalidator = useRevalidator(); revalidator.revalidate() après qu’un webhook externe a changé des données, quelle est la bonne source de vérité ensuite ?",
    "options": [
      "Les données de loader périmées conservées depuis le premier chargement",
      "Le FormData de la dernière soumission",
      "Des données de loader appariées fraîches récupérées pendant la revalidation",
      "La charge utile du webhook poussée dans fetcher.data"
    ],
    "correctIndex": 2,
    "explanation": "La revalidation manuelle récupère à nouveau les loaders pour que l’UI reflète les changements externes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Étant donné un fetcher soumettant pendant que son état est loading (revalidation d’un POST précédent), démarrer une autre soumission sur le même fetcher fait quoi ?",
    "options": [
      "Il navigue toute la page vers la route d’action",
      "Il commence une nouvelle soumission sur ce fetcher, en transitionnant son état en conséquence et en remplaçant le travail en attente précédent",
      "Il lève une erreur car les fetchers se verrouillent pendant loading",
      "Il fusionne les deux soumissions en un seul FormData"
    ],
    "correctIndex": 1,
    "explanation": "Un seul fetcher gère une opération active à la fois et une nouvelle soumission prend le relais sur ce fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Étant donné <Form method=« post » onSubmit={(e)=>{e.preventDefault();}}><button>Save</button></Form> sans autre code de gestion, cliquer sur Save fait quoi ?",
    "options": [
      "Une navigation GET vers la même URL se produit",
      "Rien n’est envoyé : la soumission par défaut est empêchée et aucune action ne tourne",
      "Le navigateur n’affiche qu’une fenêtre de validation native",
      "L’action de la route tourne encore car les Forms ignorent preventDefault"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault arrête la soumission framework/native sauf si le code effectue sa propre soumission.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Étant donné un loader de route enfant dont le parent a déjà apparié :teamId=7, les params de l’enfant incluent quoi pour teamId ?",
    "options": [
      "undefined jusqu’au montage du composant parent",
      "Uniquement les params propres de l’enfant ; les ancêtres sont masqués",
      "teamId comme nombre 7",
      "teamId « 7 » fusionné depuis le segment parent, plus les params propres de l’enfant"
    ],
    "correctIndex": 3,
    "explanation": "Les params du loader fusionnent tout le chemin apparié pour la route feuille.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Étant donné une fusion meta où l’enfant renvoie [{ name: « description », content: « Shoes » }] et le parent renvoie aussi une description, la description rendue est quoi ?",
    "options": [
      "Aucune description car les doublons sont invalides",
      "Les deux balises description se rendent toujours",
      "La description « Shoes » de l’enfant l’emporte",
      "La description du parent l’emporte toujours"
    ],
    "correctIndex": 2,
    "explanation": "Les descripteurs meta plus profonds remplacent les ancêtres pour le même nom/propriété.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Étant donné un export headers : return { « Cache-Control »: « public, max-age=60 », « X-Frame-Options »: « DENY » } sur une route de ressource renvoyant ses propres en-têtes de Response, quels en-têtes régissent la réponse de la ressource ?",
    "options": [
      "Les deux ensembles fusionnent en une union garantie",
      "Les propres en-têtes de Response du loader de ressource, pas la fusion document de headers()",
      "Le résultat de headers() remplace le Content-Type de la Response",
      "DENY est ajouté au corps de la ressource"
    ],
    "correctIndex": 1,
    "explanation": "Les réponses de ressource contournent le rendu document et possèdent leurs en-têtes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Étant donné du code de streaming avec <Await resolve={data.a}> et <Await resolve={data.b}> dans des boundaries Suspense séparées où b est lent, la section a fait quoi ?",
    "options": [
      "Elle se révèle dès que a se résout, pendant que b affiche encore son fallback",
      "Elle affiche le fallback de b dans les deux boundaries",
      "Elle lève vers l’ErrorBoundary la plus proche",
      "Elle attend b car un loader bloque tous les Await"
    ],
    "correctIndex": 0,
    "explanation": "Chaque boundary streame indépendamment.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Étant donné : const res = await fetch(url, {headers:{Accept:« application/json »}}); return res.json(); dans un loader, le composant reçoit quel type de valeur ?",
    "options": [
      "Un objet Response de fetch à lire plus tard",
      "Toujours une chaîne de texte JSON brut",
      "undefined car les loaders ne peuvent pas attendre fetch",
      "La valeur JSON analysée comme données de loader"
    ],
    "correctIndex": 3,
    "explanation": "Les loaders renvoient normalement des données analysées sérialisables pour les composants.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Étant donné l’entrée serveur : const handler = createRequestHandler(build, process.env.NODE_ENV); export default handler; pour un adaptateur Node, env/mode influencent quoi ?",
    "options": [
      "La valeur du secret de session",
      "Les routes qui existent dans l’arborescence des routes",
      "Le comportement d’exécution du framework tel que le détail d’erreur en développement versus le traitement en production",
      "Le schéma de couleurs du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "Le mode sélectionne le comportement développement/production dans le gestionnaire framework hébergé.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Étant donné TypeScript : function Page({ loaderData }: Route.ComponentProps) { return <p>{loaderData?.user?.name ?? « Guest »}</p>; } avec un loader renvoyant { user: null }, la sortie est quoi ?",
    "options": [
      "Un objet user vide rendu comme [object Object]",
      "Un plantage d’exécution pour accès à .name sur null",
      "« Guest », car le chaînage optionnel gère le user nullable",
      "Une erreur de type uniquement, avec la sortie d’exécution correcte « Guest »"
    ],
    "correctIndex": 2,
    "explanation": "Le chaînage optionnel plus un fallback rend en sécurité pour des formes inférées nullables.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Étant donné une action : const fd = await request.formData(); for (const [k,v] of fd.entries()) log(k, typeof v); avec le texte a=1 et le fichier f, les logs sont quoi ?",
    "options": [
      "a/string puis f/File (object), dans l’ordre des entrées",
      "f/File puis a/string triés par clé",
      "Uniquement f, car les champs texte sont ignorés",
      "Les deux comme chaînes car FormData stringifie les fichiers à la lecture"
    ],
    "correctIndex": 0,
    "explanation": "Les entrées préservent l’ordre de soumission et les types de valeurs.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Étant donné un POST de fetcher vers /other renvoyant data({saved:true}), que reçoit le useActionData de la page courante (même composant de route) de ce fetcher ?",
    "options": [
      "Un rendu ErrorBoundary",
      "Les données du loader de l’autre route automatiquement",
      "Des données d’action undefined issues de l’action de l’autre route ; saved est dans fetcher.data, pas dans le useActionData de la page",
      "{saved:true}, car toutes les données d’action sont globales à la page"
    ],
    "correctIndex": 2,
    "explanation": "useActionData est limité à la route ; les résultats de fetcher restent sur le fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Étant donné navigation.formData?.get(« title ») utilisé pour rendre un aperçu pendant qu’un POST de Form pour créer un article se soumet, après confirmation serveur et revalidation, la liste montre quoi ?",
    "options": [
      "Rien, car l’effacement de formData supprime les éléments du loader",
      "Le titre stocké dans un cookie de session",
      "L’aperçu pour toujours, keyé par le titre soumis",
      "L’article persisté issu des données du loader, remplaçant l’aperçu provisoire"
    ],
    "correctIndex": 3,
    "explanation": "Les données de loader confirmées remplacent le formData de navigation provisoire.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Étant donné une Response 503 levée dans un loader avec ErrorBoundary rendant error.statusText lorsqu’aucune charge utile de données n’existe, la sortie est quoi ?",
    "options": [
      "Une stack trace issue du framework",
      "Le composant de la route avec loaderData vide",
      "503 avec son texte de statut (par ex. Service Unavailable) et aucun message de charge utile",
      "Une redirection automatique vers /503"
    ],
    "correctIndex": 2,
    "explanation": "Les boundaries se replient sur statusText lorsque les données levées n’ont pas de charge utile.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Étant donné meta() renvoyant [{ title: « Blog » }, { property: « og:title », content: « Blog » }] et <Meta/> dans la racine, le head inclut quoi ?",
    "options": [
      "Un élément title et une propriété meta og:title pour le document",
      "Uniquement un script JSON-LD",
      "Uniquement un titre, car les entrées og sont ignorées",
      "Des en-têtes HTTP au lieu de balises du head"
    ],
    "correctIndex": 0,
    "explanation": "Les descripteurs meta rendent les éléments du head correspondants, y compris les propriétés Open Graph.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Étant donné un loader renvoyant data(rows, { headers: { « Cache-Control »: « public, max-age=0, must-revalidate » } }) transféré par headers(), que doit faire un cache à la réutilisation ?",
    "options": [
      "Ne jamais le stocker car max-age=0 interdit entièrement le stockage dans tous les caches",
      "Ajouter un cookie de session à l’entrée en cache",
      "Le servir périmé indéfiniment dans l’heure",
      "Se revalider auprès de l’origine avant de servir une réponse stockée"
    ],
    "correctIndex": 3,
    "explanation": "must-revalidate avec max-age 0 force une revalidation avant réutilisation une fois stocké/expiré.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Étant donné deux composants <Await> tous deux dans une seule boundary Suspense (un champ rapide, un champ lent dans la même boundary), le champ lent retarde quoi ?",
    "options": [
      "Rien, car Suspense est par champ automatiquement",
      "Les balises meta du head du document",
      "Uniquement le champ lent, en préservant le frère rapide en place",
      "Tout le contenu de la boundary jusqu’à la résolution des deux"
    ],
    "correctIndex": 3,
    "explanation": "Une boundary Suspense partagée se révèle ensemble, contrairement à des boundaries séparées.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Étant donné : return redirect(« /files/9 », { headers: { « Set-Cookie »: await commitSession(s) } }); après téléversement, le loader de /files/9 lit l’identité depuis quoi ?",
    "options": [
      "L’entrée fichier du formData",
      "Les octets du fichier téléversé",
      "Un drapeau localStorage défini par l’action",
      "Le cookie de session venant d’être défini, envoyé sur la requête suivant la redirection"
    ],
    "correctIndex": 3,
    "explanation": "Les cookies de session validés voyagent avec la navigation de redirection.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "file-uploads"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Étant donné createCookie(« theme », { path: « / » }) analysé depuis une requête sans ce cookie, parse renvoie quoi ?",
    "options": [
      "undefined (le défaut en cas d’absence) pour le cookie nommé",
      "« » chaîne vide garantie",
      "Le thème par défaut du navigateur",
      "Une erreur levée vers ErrorBoundary"
    ],
    "correctIndex": 0,
    "explanation": "Les cookies absents s’analysent en undefined sauf défaut configuré.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Étant donné un loader de tableau de bord : const user = await getUser(request); if (!user) throw redirect(« /login »); avec un cookie de session valide, qu’est-ce qui se rend ?",
    "options": [
      "Un tableau de bord en cache d’un autre utilisateur",
      "Toujours la page de connexion, car les gardes ignorent les sessions",
      "Une page ErrorBoundary 401",
      "Le composant tableau de bord avec ses données de loader pour cet utilisateur"
    ],
    "correctIndex": 3,
    "explanation": "Une session valide franchit la garde et les données du loader se rendent normalement.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Étant donné la gestion de téléversement : const files = fd.getAll(« docs »).filter(v=>v instanceof File); avec un fichier et un champ fichier vide, files contient quoi ?",
    "options": [
      "Une entrée chaîne pour le champ vide incluse par filter",
      "Aucune entrée, car getAll exclut les fichiers",
      "Uniquement la vraie entrée File (longueur 1)",
      "Les deux entrées, car les champs vides sont des Files de taille 0 nommés empty"
    ],
    "correctIndex": 2,
    "explanation": "Les champs fichier vides donnent des entrées chaîne/vides que le filtrage instanceof File retire.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Étant donné un export fetch de style Cloudflare renvoyant handler(request, { env, ctx }) depuis le build framework, par quoi les loaders accèdent-ils aux liaisons env ?",
    "options": [
      "Des secrets client-side import.meta.env",
      "Le contexte serveur passé par le code entry.server/adaptateur",
      "Les balises meta du document",
      "La charge utile du cookie de session"
    ],
    "correctIndex": 1,
    "explanation": "L’env de plateforme est un contexte serveur, pas des données exposées au client.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "typescript"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Étant donné un retour de loader inféré { count: number } et le code du composant loaderData.count.toFixed(1) où le loader renvoie count 3, le rendu montre quoi ?",
    "options": [
      "« 3.0 » issu de Number.prototype.toFixed",
      "Une erreur de type à l’exécution et aucune sortie",
      "« 3 » car les nombres se stringifient sans décimales",
      "NaN car les nombres de loader deviennent des chaînes"
    ],
    "correctIndex": 0,
    "explanation": "Les données de loader numériques typées conservent le comportement number à l’exécution.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Étant donné useParams() dans un composant sous la route teams/:teamId/members/:memberId à /teams/7/members/3, que renvoie-t-il ?",
    "options": [
      "Uniquement { memberId: « 3 » } pour la route feuille",
      "{ teamId: « 7 », memberId: « 3 » }",
      "Des params numériques {teamId:7,memberId:3} automatiquement",
      "Le splat « * » pour les routes imbriquées"
    ],
    "correctIndex": 1,
    "explanation": "useParams fusionne tous les segments dynamiques appariés de la branche.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Étant donné une action utilisant throw redirect(« /done ») après un POST de fetcher, la soumission du fetcher se termine avec quoi ?",
    "options": [
      "Le composant courant rend une ErrorBoundary",
      "Le routeur suit la redirection pour le flux fetcher/navigation plutôt que de remplir fetcher.data avec une charge utile de page",
      "Le POST est réessayé comme GET vers /done automatiquement dans tous les cas sans gestion par le routeur",
      "fetcher.data devient la chaîne « /done »"
    ],
    "correctIndex": 1,
    "explanation": "Les redirections levées sont un flot de contrôle géré par le routeur, y compris pour les soumissions.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Étant donné shouldRevalidate({ formMethod }) { return formMethod === « post »; } après une simple navigation Link (sans formulaire), que font les loaders ?",
    "options": [
      "Ils sont bloqués par useBlocker",
      "Ils se revalident car toute navigation est un post",
      "Ils ne se revalident pas uniquement selon cette règle pour la navigation par lien",
      "Ils ne s’exécutent que sur le serveur"
    ],
    "correctIndex": 2,
    "explanation": "formMethod distingue les vérifications de revalidation pilotées par mutation de celles pilotées par navigation.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "forms"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Étant donné <Form encType=« application/x-www-form-urlencoded »><input type=« file » name=« doc »></Form>, que vaut fd.get(« doc ») de l’action pour un fichier choisi ?",
    "options": [
      "Une chaîne de nom de fichier (pas les octets du fichier), car les formulaires urlencoded ne portent pas le contenu des fichiers",
      "Un File avec les octets complets, car les navigateurs mettent à niveau l’encodage",
      "undefined, car les champs fichier sont retirés",
      "Une chaîne d’URL Blob utilisable côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Le contenu des fichiers exige un encodage multipart ; urlencoded n’envoie que le nom de fichier.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "file-uploads"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Étant donné une suppression optimiste via fetcher où l’action réussit mais que la revalidation est encore en chargement (fetcher.state===« loading »), l’état de la ligne est quoi ?",
    "options": [
      "Affichée avec l’id de fetcher.formData comme clé",
      "Supprimée définitivement des données du loader par le fetcher",
      "Restaurée immédiatement car loading signifie échec",
      "Toujours cachée de façon optimiste/en attente jusqu’à idle avec les données de loader confirmées"
    ],
    "correctIndex": 3,
    "explanation": "La suppression optimiste persiste pendant la phase de revalidation jusqu’à la stabilisation des données confirmées.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Étant donné headers({ loaderHeaders, actionHeaders }) renvoyant actionHeaders lorsqu’ils sont présents, après qu’une action POST a défini X-Action: save, l’en-tête du document inclut quoi ?",
    "options": [
      "Uniquement les en-têtes du loader, car les actions ne peuvent pas définir d’en-têtes de document",
      "L’en-tête X-Action de l’action transféré via l’export headers",
      "Le champ de formulaire title comme en-tête",
      "Un Set-Cookie automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Les en-têtes d’action sont disponibles pour l’export headers pour fusion.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "actions"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Étant donné un cookie de session avec SameSite=Strict envoyé sur un lien de navigation GET de haut niveau inter-site depuis un autre site, le cookie est quoi ?",
    "options": [
      "Envoyé car Strict autorise les GET de haut niveau comme Lax",
      "Dupliqué par le navigateur pour chaque site",
      "Non envoyé sur cette navigation inter-site, si bien que l’application voit une session anonyme",
      "Envoyé uniquement si la navigation est un POST"
    ],
    "correctIndex": 2,
    "explanation": "Strict retient entièrement les cookies sur les requêtes inter-sites, contrairement à l’exception GET de haut niveau de Lax.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Étant donné le code de connexion : const from = new URL(request.url).searchParams.get(« from ») ?? « /dashboard »; return redirect(from); après un envoi depuis /login?from=/settings, où l’utilisateur atterrit-il ?",
    "options": [
      "Le chemin stocké dans le cookie de session",
      "La valeur de l’en-tête referer automatiquement",
      "/settings, pris dans la chaîne de requête de l’URL de la requête d’action de connexion",
      "Toujours /dashboard, car from est ignoré par redirect()"
    ],
    "correctIndex": 2,
    "explanation": "Conserver la destination prévue dans l’URL de connexion permet à l’action de rediriger en arrière après authentification.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Étant donné un asset public référencé via un assistant href relatif à la route pour un déploiement en sous-chemin, où l’URL générée est-elle enracinée ?",
    "options": [
      "À la racine du CDN sans jamais de préfixe de chemin",
      "Selon les règles configurées de route/base du déploiement, en gardant le lien sous le chemin de l’application",
      "Dans une URL data:",
      "Toujours à la racine du domaine quel que soit la base"
    ],
    "correctIndex": 1,
    "explanation": "Les liens construits respectent le préfixe de base/routage configuré de l’application.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Étant donné le typage Route.ActionArgs : export async function action({ request, params }: Route.ActionArgs) { const id = params.id; ... } pour posts/:id, params.id est typé comme quoi ?",
    "options": [
      "number, analysé par le framework",
      "unknown exigeant un cast dans tous les cas",
      "string, issu du type généré des params de la route",
      "undefined car ActionArgs omet params"
    ],
    "correctIndex": 2,
    "explanation": "Les types ActionArgs générés typent les params depuis le motif de route comme des chaînes.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  }
];
