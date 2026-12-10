// Remix questions (fr), from the standalone question bank.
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "deployment"
    ]
  }
];
