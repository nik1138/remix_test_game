// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "In React Router framework mode (the successor of Remix), what is the core idea?",
    "options": [
      "Routes are only static HTML files generated at build time",
      "Every screen must fetch its own data with useEffect in the browser",
      "Route modules define loaders, actions and UI, and the framework handles server rendering, data loading and mutations",
      "Routing is handled entirely by a hand-written server"
    ],
    "correctIndex": 2,
    "explanation": "Framework mode routes run loaders on the server for documents and during client navigations, and actions handle mutations, while React components render the UI.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Where is the route tree normally declared in React Router framework mode?",
    "options": [
      "Inside package.json under a routes key",
      "In a routes config file such as app/routes.ts using helpers like route() and index()",
      "In the root component with a hardcoded array of JSX links",
      "In a database table read at runtime"
    ],
    "correctIndex": 1,
    "explanation": "The routes config exports a RouteConfig built with helpers such as route, index, layout and prefix, and the framework builds the route tree from it.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What does the route() helper in the routes config do?",
    "options": [
      "It creates a database migration for the given path",
      "It compiles a TypeScript type only",
      "It replaces the need for a route module file",
      "It registers a route with a URL path, a route module file and optional children"
    ],
    "correctIndex": 3,
    "explanation": "route(path, file, children) maps a URL pattern to a module; children nest routes under it.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "What makes a route an index route?",
    "options": [
      "It is the first route alphabetically in the config",
      "It has no path of its own and renders when the parent path matches exactly",
      "It always redirects to the home page",
      "It has a path ending in /index"
    ],
    "correctIndex": 1,
    "explanation": "An index route added with index(file) fills the parent layout Outlet only for the exact parent URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "How do nested child routes render inside a parent layout in framework mode?",
    "options": [
      "The parent imports child components directly and renders them by name",
      "The child replaces the parent layout entirely",
      "The framework concatenates the JSX of all matched modules",
      "The parent renders an Outlet and the matched child route appears there"
    ],
    "correctIndex": 3,
    "explanation": "Matched routes form a branch; each parent renders Outlet where its matched child UI is placed.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What is a layout (pathless) route?",
    "options": [
      "A route with a UI and optional loader but no URL segment of its own, used to group children",
      "A route that only exists on mobile viewports",
      "A route without any component or loader",
      "A route defined only in CSS"
    ],
    "correctIndex": 0,
    "explanation": "Layout routes wrap children with shared UI or data without adding a path segment.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "How are dynamic URL segments such as products/:productId exposed to a loader?",
    "options": [
      "As numbers converted automatically by the framework",
      "Only through useSearchParams in the component",
      "As string values on the params object passed to the loader arguments",
      "As part of the request body"
    ],
    "correctIndex": 2,
    "explanation": "URL params are always strings; loaders receive them in params and must parse or validate them.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "What value does a splat segment capture for path files/* when the URL is /files/a/b.txt?",
    "options": [
      "Only the last segment b.txt",
      "An array of segments [a, b.txt]",
      "Nothing, splats are ignored",
      "The string a/b.txt"
    ],
    "correctIndex": 3,
    "explanation": "A trailing * captures the remainder of the path including slashes as one string param named *.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "How does route matching rank a static segment against a dynamic segment at the same position?",
    "options": [
      "The static segment wins because it is more specific",
      "The dynamic segment wins because it is more flexible",
      "Whichever route is declared first always wins",
      "The shorter path always wins"
    ],
    "correctIndex": 0,
    "explanation": "The router scores branches so static segments outrank dynamic ones, regardless of declaration order.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "What happens when no route matches the URL and no catch-all exists?",
    "options": [
      "A blank page with status 200 is served",
      "The nearest loader is called with empty params",
      "The framework renders the root ErrorBoundary with a 404 response",
      "The browser shows its own offline page"
    ],
    "correctIndex": 2,
    "explanation": "Unmatched URLs produce a 404 that bubbles to the nearest ErrorBoundary, normally the root one.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "error-boundaries"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "When does a loader run?",
    "options": [
      "Only once at server startup for every route",
      "On the server for the initial document request and for client-side navigations to its route",
      "Only in the browser after hydration",
      "Only when a form is submitted"
    ],
    "correctIndex": 1,
    "explanation": "Loaders run on the server for SSR documents and are called again over the fetch-based data protocol during SPA navigations.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "What arguments does a framework-mode loader receive?",
    "options": [
      "An object with params, request and context",
      "Only the raw Node req and res objects",
      "A single URL string",
      "Props from the parent component"
    ],
    "correctIndex": 0,
    "explanation": "LoaderArgs provides params for path values, the web-standard Request, and server load context.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "By what name can a route component access its own loader data in classic Remix style?",
    "options": [
      "With useActionData()",
      "With a global window.loaderData object only",
      "With useLoaderData() scoped to that route",
      "Only via document.cookie"
    ],
    "correctIndex": 2,
    "explanation": "useLoaderData returns the data of the route rendering the component; parents are read with useRouteLoaderData.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "In the generated React Router types, Route.ComponentProps gives a component access to what?",
    "options": [
      "Untyped props that must be cast to any",
      "Typed loaderData, actionData, params and related props for that route module",
      "Direct database models",
      "The server request object"
    ],
    "correctIndex": 1,
    "explanation": "The typed component props are generated from the route module exports, so loaderData matches the loader return type.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "What happens if a route module exports no loader?",
    "options": [
      "The framework errors at build time",
      "An empty object is always supplied",
      "The parent loader data is copied into it",
      "Its loaderData is undefined and no loader request for that route is needed"
    ],
    "correctIndex": 3,
    "explanation": "Routes without loaders simply have no loader data; children or parents keep their own.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "How can a loader cause a redirect?",
    "options": [
      "By returning a string starting with slash",
      "By throwing or returning a redirect() response",
      "By calling useNavigate inside the loader",
      "By setting a cookie named redirect"
    ],
    "correctIndex": 1,
    "explanation": "Loaders can throw redirect(...) or return it; the framework turns it into a redirect response or client navigation.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "How can a loader signal a 404 for a missing resource?",
    "options": [
      "By returning null, which always means 404",
      "By calling notFound() from a client hook",
      "By returning an empty array",
      "By throwing a Response with status 404, which renders the nearest ErrorBoundary"
    ],
    "correctIndex": 3,
    "explanation": "Throwing a Response unwinds to the nearest ErrorBoundary with that status; returning data is for successful loads.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "How do loaders of all matched nested routes behave on a navigation?",
    "options": [
      "They run in parallel on the server rather than as a waterfall",
      "Parent first, then child only after the parent fully finishes, always",
      "Child first, then parent",
      "Only the deepest child loader runs"
    ],
    "correctIndex": 0,
    "explanation": "The framework calls matched loaders concurrently, which avoids nested request waterfalls.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Why should loaders keep server-only code such as database access inside them?",
    "options": [
      "Because loaders always run in the browser too",
      "Because databases cannot be called from actions",
      "Loader code is stripped from the client bundle, so secrets and server imports stay off the browser",
      "Because components cannot import databases for style reasons only"
    ],
    "correctIndex": 2,
    "explanation": "Route module server exports are removed from client bundles, making loaders a safe place for server-only imports and secrets.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "What is one benefit of keeping data access in loaders instead of useEffect?",
    "options": [
      "useEffect cannot call fetch at all",
      "Loaders work without any server after deployment",
      "Components never need loading states in frameworks",
      "Data is rendered on the server for the first paint and avoids a client-side fetch waterfall"
    ],
    "correctIndex": 3,
    "explanation": "Server loaders deliver data with the HTML, improving first render and avoiding effect-driven waterfalls.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "How does a parent component read a parent route loader data from a child component?",
    "options": [
      "With useRouteLoaderData using the parent route id",
      "With useLoaderData, which merges all ancestors automatically",
      "By importing the parent loader function and calling it in the child",
      "Through props.children"
    ],
    "correctIndex": 0,
    "explanation": "useLoaderData is route-scoped; useRouteLoaderData(id) reads a specific ancestor route data.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "What does the shouldRevalidate export control?",
    "options": [
      "Whether a component may render at all",
      "Whether TypeScript checks the loader",
      "Whether a loader runs again during revalidation after actions or navigations",
      "Whether the route is prerendered"
    ],
    "correctIndex": 2,
    "explanation": "shouldRevalidate receives flags such as actionResult and URLs and can skip redundant loader calls.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "When does revalidation normally happen after a mutation?",
    "options": [
      "Never, pages must be manually reloaded",
      "After an action completes, active route loaders re-run so the UI shows fresh data",
      "Only on a hard browser refresh",
      "Only if the action returns a redirect to the same page"
    ],
    "correctIndex": 1,
    "explanation": "The framework revalidates data after actions so loaders and components stay in sync with mutations.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "How can a loader read query string values such as ?q=shirt?",
    "options": [
      "From new URL(request.url).searchParams",
      "From params.q automatically",
      "From useActionData only",
      "From the Cookie header"
    ],
    "correctIndex": 0,
    "explanation": "Query strings are not path params; loaders parse them from the request URL.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "What is a resource route?",
    "options": [
      "A route that only serves static images from disk",
      "A route with a component but no URL",
      "A route module with a loader or action that returns data or a Response and renders no UI",
      "A route defined inside a CSS file"
    ],
    "correctIndex": 2,
    "explanation": "Resource routes power endpoints such as sitemap.xml or downloads by returning Responses directly.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "routing"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Which exports can a route module provide in framework mode?",
    "options": [
      "Only a default component, nothing else",
      "A default component plus loader, action, meta, headers, ErrorBoundary, HydrationFallback and client-side variants",
      "Only HTML strings",
      "Only server functions with no UI"
    ],
    "correctIndex": 1,
    "explanation": "Route modules are the unit of convention: server exports, UI exports and client exports can coexist in one file.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What is HydrationFallback used for?",
    "options": [
      "Fallback fonts for the document",
      "A database fallback when the loader fails",
      "Styling for error pages only",
      "UI shown during hydration or while a clientLoader loads on the initial render"
    ],
    "correctIndex": 3,
    "explanation": "When data comes from a clientLoader, HydrationFallback renders instead of the component until data is ready.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What is the purpose of the clientLoader export?",
    "options": [
      "To run database queries in the browser",
      "To load data in the browser, for example where only client APIs or local storage are available",
      "To replace the server loader for secure data",
      "To generate static HTML at buildtime"
    ],
    "correctIndex": 1,
    "explanation": "clientLoader runs on the client during navigations and must not touch secrets; it complements server loaders.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What does returning data() from a loader let you control?",
    "options": [
      "Only TypeScript inference",
      "The route path",
      "Cookie encryption keys",
      "The status code and headers alongside the returned data"
    ],
    "correctIndex": 3,
    "explanation": "The data() helper wraps a value with response options such as status and headers.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "meta-and-headers"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "How are multiple nested matched loaders data kept apart?",
    "options": [
      "Each route keeps its own loader data keyed by route id",
      "They are merged into one object with later keys overwriting earlier ones",
      "Only the deepest result is kept",
      "They are stored in session storage"
    ],
    "correctIndex": 0,
    "explanation": "Data is stored per route id, so parent and child loaders can return different shapes safely.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What does the navigation state become while a Link navigation is in flight?",
    "options": [
      "idle",
      "submitting",
      "loading",
      "destroyed"
    ],
    "correctIndex": 2,
    "explanation": "useNavigation reports loading during client transitions and submitting while a form or fetcher mutation is in flight.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "What does NavLink add compared with Link?",
    "options": [
      "Automatic form submission",
      "Server prefetch of actions",
      "Database access in the component",
      "Active-state styling and aria-current handling based on the current location"
    ],
    "correctIndex": 3,
    "explanation": "NavLink knows if its target matches the current URL and applies classes plus aria-current page.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What does prefetch=viewport on a Link do?",
    "options": [
      "Prefetches the target route data when the link enters the viewport",
      "Prefetches only on keyboard focus",
      "Submits the nearest form",
      "Downloads all routes in the app"
    ],
    "correctIndex": 0,
    "explanation": "Prefetch modes such as intent, viewport and render warm route data before the click.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Why use ScrollRestoration in the root?",
    "options": [
      "To lazy-load images",
      "To persist form state",
      "To restore scroll positions on back and forward navigations and reset scroll on new pages",
      "To encrypt cookies"
    ],
    "correctIndex": 2,
    "explanation": "ScrollRestoration coordinates with the router history position to manage scroll.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "route-modules"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "How can a layout pass typed values to children rendered in its Outlet?",
    "options": [
      "Via a global variable only",
      "Via Outlet context read with useOutletContext in descendants",
      "Via document.title",
      "Via loader params inheritance"
    ],
    "correctIndex": 1,
    "explanation": "Outlet context is the typed channel from a layout to nested routes without prop drilling.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "typescript"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "What type are URL params in a loader?",
    "options": [
      "Strings, even for numeric-looking segments such as 42",
      "Numbers when the segment is all digits",
      "Numbers if the route declares a schema",
      "Whatever JSON the client sends"
    ],
    "correctIndex": 0,
    "explanation": "Params are parsed from the URL path as strings, so conversions like Number(params.id) are required.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "What server value is available to loaders as context in framework mode?",
    "options": [
      "The browser localStorage",
      "The parent component props",
      "The load context supplied by the server adapter handler, for example auth or database handles",
      "The generated CSS variables"
    ],
    "correctIndex": 2,
    "explanation": "createRequestHandler-style servers pass a context object that loaders and actions can use for shared services.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "How does the headers export contribute to a document response?",
    "options": [
      "It only sets HTML meta tags",
      "It merges and can override headers contributed by loaders and actions for matched routes",
      "It replaces the Content-Type automatically",
      "It runs only in the browser"
    ],
    "correctIndex": 1,
    "explanation": "The headers export receives loader and action headers and decides the final document headers.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "What does the meta export return?",
    "options": [
      "A single HTML string",
      "HTTP response headers",
      "Form field definitions",
      "An array of meta descriptors such as title, name and property entries, merged from matched routes"
    ],
    "correctIndex": 3,
    "explanation": "meta() returns descriptors rendered by the Meta component; child routes can override titles.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Which component renders the meta descriptors collected from route meta exports?",
    "options": [
      "Scripts",
      "Meta, usually placed in the root layout",
      "Outlet",
      "ScrollRestoration"
    ],
    "correctIndex": 1,
    "explanation": "The Meta component emits link and meta tags based on matched route meta exports.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Where do Links and Scripts components belong in framework mode?",
    "options": [
      "In every leaf route",
      "Only in error boundaries",
      "In the routes config file",
      "In the root route layout document component"
    ],
    "correctIndex": 3,
    "explanation": "The root layout renders the html shell with Meta, Links, Outlet, ScrollRestoration and Scripts.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "navigation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "What happens to a child page when the Outlet is omitted from a parent layout component?",
    "options": [
      "The child route UI is not rendered even though its loader may run",
      "The child is appended after the parent automatically",
      "The parent component is replaced by the child",
      "A build error always occurs"
    ],
    "correctIndex": 0,
    "explanation": "Without Outlet there is no placeholder for matched child UI, so it never appears.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "What does a pathless layout route with a loader provide to its children?",
    "options": [
      "A URL segment equal to its file name",
      "Automatic redirects for children",
      "Shared loader execution and possibly shared data for every child navigation",
      "CSS for child routes"
    ],
    "correctIndex": 2,
    "explanation": "Pathless layouts group routes to share loaders and UI without changing URLs.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Why is validating params in a loader important?",
    "options": [
      "Because params are always numbers",
      "Because TypeScript erases them at runtime",
      "Because components cannot read params",
      "Params come from the URL and are attacker-controlled strings"
    ],
    "correctIndex": 3,
    "explanation": "Loaders should parse and validate params before using them in queries to avoid errors and injection risks.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "What does the abort signal on the loader request enable?",
    "options": [
      "Cancelling in-flight server work when the request is aborted by the client",
      "Cancelling TypeScript compilation",
      "Stopping CSS animations",
      "Aborting form validation in the browser"
    ],
    "correctIndex": 0,
    "explanation": "request.signal lets loaders pass cancellation to fetches and queries when navigations are interrupted.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "How are loader errors without a nearest boundary handled?",
    "options": [
      "They are swallowed silently",
      "They always crash the server process",
      "They bubble to the root ErrorBoundary",
      "They render the parent layout twice"
    ],
    "correctIndex": 2,
    "explanation": "Unhandled loader throws propagate up the route branch to the closest ErrorBoundary.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What is the main advantage of data() over returning a bare object from a loader when setting a 201?",
    "options": [
      "It makes the data available in CSS",
      "It attaches status and headers to the data response",
      "It skips serialization",
      "It encrypts the payload"
    ],
    "correctIndex": 1,
    "explanation": "data(value, { status, headers }) is the supported way to add response metadata to loader or action data.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "When a navigation is interrupted by a newer navigation, what happens to the first loader result?",
    "options": [
      "It is discarded and the newest route data wins",
      "Both results are merged into the UI",
      "The first result is cached forever",
      "The browser reloads the document"
    ],
    "correctIndex": 0,
    "explanation": "The router cancels stale navigations so components always reflect the latest location.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "How does the framework decide which loader data a component Hook sees when several ancestors also have loaders?",
    "options": [
      "useLoaderData merges every ancestor automatically",
      "Only the root loader data is ever returned",
      "useLoaderData is scoped to the component own route; ancestors need useRouteLoaderData with their route id",
      "Child components receive parent data through props.children"
    ],
    "correctIndex": 2,
    "explanation": "Loader data is keyed by route id, so each component must ask for the specific route data it needs.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "What is a sensible use for returning a full Response from a loader?",
    "options": [
      "Returning page data for useLoaderData typing",
      "Serving downloads or generated files such as sitemap.xml or CSV exports from a resource route",
      "Triggering a client-side navigation",
      "Setting component state directly"
    ],
    "correctIndex": 1,
    "explanation": "A raw Response bypasses data serialization, which suits downloads, feeds and generated documents.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Given route \"concerts/:city\" and a request to /concerts/trending where both a static \"concerts/trending\" route and the dynamic route exist, which renders?",
    "options": [
      "The dynamic concerts/:city route with city=trending",
      "Neither, matching is ambiguous and errors",
      "The route declared first in the file",
      "The static concerts/trending route"
    ],
    "correctIndex": 3,
    "explanation": "Static segments rank higher than dynamic segments, so /concerts/trending matches the static route.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Given a loader: export async function loader({ params }) { return { id: params.productId }; } for /products/42, what is params.productId?",
    "options": [
      "The number 42",
      "The string \"42\"",
      "undefined until parsed in the component",
      "The whole path /products/42"
    ],
    "correctIndex": 1,
    "explanation": "Path params are strings extracted from the URL, so productId is the string 42.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Given: function Layout() { return <div>Header only</div>; } with a child route, but no Outlet, what does the child render?",
    "options": [
      "The child below the header automatically",
      "The child replaces the header",
      "A framework build error",
      "Nothing; the child UI has no placeholder and is not shown"
    ],
    "correctIndex": 3,
    "explanation": "Child routes render into Outlet; without it the matched child component never appears.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "What URL activates an index child of route \"dashboard\" declared with index(\"routes/dashboard/index.tsx\")?",
    "options": [
      "/dashboard exactly",
      "/dashboard/index",
      "/dashboard/settings",
      "Any URL under /dashboard"
    ],
    "correctIndex": 0,
    "explanation": "Index routes match when the parent path is exact and no child segment follows.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Given: export function loader() { throw new Response(\"Gone\", { status: 404 }); } What renders?",
    "options": [
      "An empty page with status 200",
      "The component with loaderData null",
      "The nearest ErrorBoundary with a 404 response",
      "A redirect to home"
    ],
    "correctIndex": 2,
    "explanation": "Throwing a Response unwinds to the nearest ErrorBoundary carrying that status and body.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Given: export function loader() { return redirect(\"/login\"); } for an unauthenticated visitor, what happens on a document request?",
    "options": [
      "The component renders with undefined data",
      "An ErrorBoundary renders a 302 page",
      "The loader result is stored in a cookie",
      "The browser receives a redirect response to /login"
    ],
    "correctIndex": 3,
    "explanation": "Returning or throwing redirect() produces a redirect response instead of component data.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Given: export async function loader({ params }) { const n = Number(params.id); return { n }; } for /items/007, what is n?",
    "options": [
      "The number 7",
      "The string \"007\"",
      "NaN because leading zeros fail",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Number() parses the string param 007 to the number 7 after the loader converts it explicitly.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Given: const url = new URL(request.url); const q = url.searchParams.get(\"q\"); for /search?q=hats, what is q?",
    "options": [
      "undefined because query strings need useActionData",
      "An object { q: hats }",
      "The string \"hats\"",
      "The string ?q=hats"
    ],
    "correctIndex": 2,
    "explanation": "Loaders read query values from request.url searchParams during SSR and navigation data requests.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Given <NavLink to=\"/invoices\" className={({ isActive }) => isActive ? \"active\" : \"\"}>, when the location is /invoices, what class applies?",
    "options": [
      "Appointments",
      "active",
      "Empty string never applies",
      "invoices"
    ],
    "correctIndex": 1,
    "explanation": "NavLink passes isActive to the className function so matching links can be styled.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Given <Link to=\"/pricing\" prefetch=\"viewport\">, when does prefetching happen?",
    "options": [
      "When the link scrolls into the viewport",
      "Only when clicked",
      "On every hover of any link",
      "At server startup for all routes"
    ],
    "correctIndex": 0,
    "explanation": "Viewport prefetch warms the target route data as soon as the link becomes visible.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Given a child component calling useRouteLoaderData(\"routes/dashboard\") where that parent returned { user }, what does it receive?",
    "options": [
      "Its own loader data merged with the parent",
      "undefined because only useLoaderData works in children",
      "The parent route loader data { user }",
      "The action data of the parent"
    ],
    "correctIndex": 2,
    "explanation": "useRouteLoaderData reads loader data for the specific route id from anywhere below it.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Given a layout: <Outlet context={{ user }} /> and a child: const { user } = useOutletContext(); what does the child get?",
    "options": [
      "The parent loader result automatically",
      "The user value passed through Outlet context",
      "A copy of document.cookie",
      "Props from the Link clicked"
    ],
    "correctIndex": 1,
    "explanation": "Outlet context propagates layout values to descendants without prop drilling.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "typescript"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Given a resource route file exporting only a loader returning new Response(csv, { headers }), a GET request results in what?",
    "options": [
      "A rendered component with loaderData",
      "A redirect to the route path",
      "An ErrorBoundary",
      "The CSV response body with no HTML UI"
    ],
    "correctIndex": 3,
    "explanation": "Resource routes return raw Responses and render no UI, ideal for feeds and downloads.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Given routes config prefix(\"admin\", [route(\"users\", \"...\"), route(\"settings\", \"...\")]) with a layout, what paths result?",
    "options": [
      "/users and /settings with no prefix",
      "/admin/users and /admin/settings under the layout",
      "admin/users.html files",
      "Only /admin matches"
    ],
    "correctIndex": 1,
    "explanation": "prefix() groups routes under a shared path prefix while keeping their layout nesting.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Two matched loaders log start times; the framework runs them in parallel. What is the practical effect?",
    "options": [
      "Times are always added together",
      "The child loader never runs if the parent is slow",
      "Loaders run only in the browser in parallel",
      "Total time is closer to the slowest loader than the sum of both"
    ],
    "correctIndex": 3,
    "explanation": "Concurrent loaders avoid waterfalls, so navigation latency tracks the slowest matched loader.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Given a route exporting only clientLoader and HydrationFallback, what shows on the very first client render before the clientLoader resolves?",
    "options": [
      "HydrationFallback",
      "The default component with empty data",
      "A blank white page always",
      "The root ErrorBoundary"
    ],
    "correctIndex": 0,
    "explanation": "HydrationFallback stands in while client-only data loads during hydration, then the component renders.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Given a loader that awaits a slow promise before returning instead of returning it unawaited for streaming, what happens?",
    "options": [
      "The promise streams in automatically with no Suspense needed",
      "The promise is ignored",
      "The document and navigation wait for that promise before rendering data",
      "The loader result becomes a pending promise in the component"
    ],
    "correctIndex": 2,
    "explanation": "Awaiting inside the loader blocks the response; returning the promise without awaiting enables streaming patterns.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "streaming"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Given a loader returning new Response(\"plain\", { status: 200 }) from a UI route, what does useLoaderData receive?",
    "options": [
      "The string plain as loaderData",
      "An object { status: 200 }",
      "undefined and the component still renders normally",
      "No usable loader data object; the raw Response becomes the document response"
    ],
    "correctIndex": 3,
    "explanation": "Returning a full Response short-circuits data handling, which is meant for resource-style routes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Given useNavigation() during a Link click transition before loaders finish, navigation.state is what?",
    "options": [
      "loading",
      "submitting",
      "idle",
      "pending"
    ],
    "correctIndex": 0,
    "explanation": "Client navigations set state to loading until the new route data commits.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Given a loader: return data({ created: true }, { status: 201 }); what does the internal data response carry?",
    "options": [
      "A redirect to the created resource",
      "An error boundary render",
      "Status 201 with the serialized data payload",
      "Only headers, no payload"
    ],
    "correctIndex": 2,
    "explanation": "data() pairs the payload with response options such as a 201 status.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Given route config route(\"files/*\", ...) and URL /files/a/b/c, the splat param is what?",
    "options": [
      "An array [\"a\", \"b\", \"c\"]",
      "The string \"a/b/c\"",
      "Only the last segment c",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The * param captures the remaining path including slashes as a single string.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Given export function meta() { return [{ title: \"Invoices\" }]; } and the root renders <Meta />, what appears in the document head?",
    "options": [
      "A title element with text Invoices (unless a child overrides it)",
      "HTTP header title: Invoices",
      "Nothing until client hydration",
      "A cookie named title"
    ],
    "correctIndex": 0,
    "explanation": "Meta descriptors from matched routes are rendered as head tags by the Meta component.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Given root.tsx rendering <ScrollRestoration /> and navigating back, what is the intended behavior?",
    "options": [
      "Scroll always jumps to the middle",
      "The page reloads from the server",
      "The previous scroll position is restored",
      "Form fields are cleared"
    ],
    "correctIndex": 2,
    "explanation": "ScrollRestoration integrates with router history to restore positions on pop navigations.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Given useRouteLoaderData called with a route id that has no loader, what is returned?",
    "options": [
      "An empty object always",
      "undefined",
      "The nearest parent data",
      "A thrown error"
    ],
    "correctIndex": 1,
    "explanation": "Routes without loaders have no stored loader data, so the hook returns undefined.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Given a component written as export default function Page({ loaderData }: Route.ComponentProps) returning loaderData.message, where does the message type come from?",
    "options": [
      "A manually written global interface",
      "useActionData at runtime",
      "The routes config file",
      "Inference from the loader return type of the same route module"
    ],
    "correctIndex": 3,
    "explanation": "Generated Route types tie component props to the loader return shape for this route.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Given a GET <Form> submitted to /search with input name q and value boots, what URL does it navigate to?",
    "options": [
      "/search with q in the request body",
      "/search?q=boots and the loader sees boots in searchParams",
      "A POST action with FormData",
      "/search/boots as a path param"
    ],
    "correctIndex": 1,
    "explanation": "GET forms serialize fields into the query string and navigate like a link.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Given <Link to=\"..\" relative=\"route\"> inside a nested route, where does it resolve?",
    "options": [
      "One path segment up in the URL always",
      "The application root",
      "The parent file system folder",
      "One route level up in the route hierarchy"
    ],
    "correctIndex": 3,
    "explanation": "Route-relative links resolve against matched routes rather than raw URL segments.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Given <Link to=\"/x\" reloadDocument>, clicking it causes what?",
    "options": [
      "A full document load instead of a client-side transition",
      "A fetcher submission",
      "Only a scroll reset",
      "A prefetch of all children"
    ],
    "correctIndex": 0,
    "explanation": "reloadDocument opts out of SPA navigation and performs a normal browser navigation.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Given a loader using await fetch(url, { signal: request.signal }) and the user navigates away mid-request, what happens to the fetch?",
    "options": [
      "It keeps running and overwrites the new page",
      "It becomes a POST",
      "It is aborted when the request signal fires",
      "It is retried automatically forever"
    ],
    "correctIndex": 2,
    "explanation": "Passing request.signal propagates cancellation to underlying fetches.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Given parent and child routes both export ErrorBoundary, and the child loader throws, which boundary renders?",
    "options": [
      "The parent ErrorBoundary always",
      "The root boundary always",
      "No boundary; the server crashes",
      "The child ErrorBoundary"
    ],
    "correctIndex": 3,
    "explanation": "Errors bubble to the nearest boundary in the matched branch, here the child.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Given export function shouldRevalidate() { return false; } and an action completes on the page, what happens to loader data?",
    "options": [
      "Loaders are skipped for revalidation unless other rules force them, so data may be stale",
      "Loaders always re-run regardless",
      "The page redirects home",
      "Action data replaces loader data"
    ],
    "correctIndex": 0,
    "explanation": "Returning false opts the loader out of revalidation, trading freshness for fewer requests.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Given a pathless layout route wrapping /settings and /billing, a navigation to /billing runs which loaders?",
    "options": [
      "Only the billing loader",
      "Only the layout loader",
      "The layout loader plus the billing loader, in parallel",
      "All loaders in the app"
    ],
    "correctIndex": 2,
    "explanation": "Matched branch loaders include pathless layouts, so their loaders run for every child navigation.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Given a UI route module with no default export but with a loader, what renders for that path?",
    "options": [
      "The loader return value as text",
      "No page UI; the route behaves like a resource-style module rather than a screen",
      "The parent component pushed down",
      "A framework error page always"
    ],
    "correctIndex": 1,
    "explanation": "Without a default component there is nothing to render as UI for matched navigations.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Given params passed to a child route loader whose parent also has :teamId, the child loader params include what?",
    "options": [
      "Both its own params and the inherited teamId param from the branch",
      "Only the deepest segment",
      "Only params declared in its own path",
      "Nothing unless useParams is called"
    ],
    "correctIndex": 0,
    "explanation": "Loader params contain all params matched along the route branch.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Given an index route under \"reports\" with its own loader, visiting /reports triggers what?",
    "options": [
      "Only the layout with an empty Outlet",
      "A redirect to /reports/index",
      "The reports layout loader (if any) and the index loader, rendering the index in the Outlet",
      "The reports loader is skipped"
    ],
    "correctIndex": 2,
    "explanation": "Index routes match the exact parent path and their loaders run for that URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Given: const { pathname } = useLocation(); at /invoices/9, pathname is what?",
    "options": [
      "\"9\"",
      "\"/invoices/9\"",
      "An object with segments",
      "undefined in components"
    ],
    "correctIndex": 1,
    "explanation": "useLocation exposes the current URL parts including pathname as a string.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Given a loader returning { items: [] } and the component reading loaderData.items.length, after a client navigation with fresh data, the component receives what?",
    "options": [
      "The stale SSR items forever",
      "Action data instead",
      "undefined on every navigation",
      "The newly loaded items for that route"
    ],
    "correctIndex": 3,
    "explanation": "Client navigations exchange loader data so components render the latest matched data.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Given <Link prefetch=\"intent\" to=\"/heavy\">, when does prefetching start?",
    "options": [
      "When the link enters the viewport only",
      "When the user hovers or focuses the link (intent)",
      "Immediately for every link on mount",
      "After the click completes"
    ],
    "correctIndex": 1,
    "explanation": "Intent prefetch waits for hover or focus signals that the user likely intends to navigate.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Given a route file in Remix v2 file convention named routes/concerts.$city.tsx, what path segment does $city create?",
    "options": [
      "A static folder named $city",
      "A query parameter",
      "A cookie name",
      "A dynamic segment equivalent to :city"
    ],
    "correctIndex": 3,
    "explanation": "In file-based routing a $ prefix denotes a dynamic path param like :city in config routing.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Given routes/concerts._index.tsx in file convention, what kind of route is it?",
    "options": [
      "An index route for the concerts parent path",
      "A route at /concerts/_index",
      "A splat route",
      "A resource route only"
    ],
    "correctIndex": 0,
    "explanation": "The _index suffix marks an index route matching the parent path exactly.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Given a loader: const id = params.id; const user = await db.get(id); if (!user) throw new Response(null, { status: 404 }); What happens for a missing user?",
    "options": [
      "The component renders with user undefined and no error",
      "A redirect to login occurs",
      "The nearest ErrorBoundary renders with 404",
      "The loader returns null automatically"
    ],
    "correctIndex": 2,
    "explanation": "Explicitly throwing a 404 Response is the framework pattern for missing resources.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Given a component spreading loaderData that is undefined because the route has no loader, the safe first check is what?",
    "options": [
      "Casting to any and accessing fields blindly",
      "Assuming an empty object is injected",
      "Calling the parent loader instead",
      "Whether the route exports a loader at all; guard or type loaderData as possibly undefined"
    ],
    "correctIndex": 3,
    "explanation": "loaderData can be undefined for loader-less routes, so code must handle that case.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Given: export async function loader({ request }) { return { method: request.method }; } invoked via a client navigation, method is what?",
    "options": [
      "GET",
      "POST",
      "PUT",
      "Whatever the last form used"
    ],
    "correctIndex": 0,
    "explanation": "Loader data requests are GET requests, matching HTTP semantics for safe reads.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Given two nested loaders where the child throws and only the parent has an ErrorBoundary, what renders?",
    "options": [
      "The child component with partial data",
      "A blank page",
      "The parent ErrorBoundary replaces the branch from the parent down",
      "The child boundary is auto-generated"
    ],
    "correctIndex": 2,
    "explanation": "Without a child boundary the error bubbles to the parent boundary.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Given: <Outlet /> is present but the child route module fails to compile, initial SSR results in what?",
    "options": [
      "Silent empty Outlet and status 200 always",
      "An error boundary render instead of the child UI, with the parent layout boundary handling it",
      "Automatic fallback to the clientLoader",
      "The child source is shown to users"
    ],
    "correctIndex": 1,
    "explanation": "Module and render errors are caught by boundaries rather than crashing the whole response silently.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "error-boundaries"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Given useParams() in a deeply nested component at /teams/7/members/3, it returns what by default?",
    "options": [
      "Params merged from the matched routes, including team and member ids",
      "Only params of the deepest route",
      "Only the last segment",
      "Numbers for digit segments"
    ],
    "correctIndex": 0,
    "explanation": "useParams merges params across the matched branch so descendants can read ancestor values.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Given a link to a route whose loader redirects to /login, a normal Link click ends where?",
    "options": [
      "On the original page with an error",
      "In an ErrorBoundary showing 302",
      "/login after following the loader redirect",
      "At a browser-native external page"
    ],
    "correctIndex": 2,
    "explanation": "Client navigations follow loader redirects and land on the redirect target route.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "loaders"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Given loader code importing a server-only secret env var, why is it safe there but not imported into a component?",
    "options": [
      "Components are never bundled",
      "Server exports are stripped from the client bundle, while component code ships to the browser",
      "Env vars are encrypted in components",
      "Loaders run in the browser with secrets hidden"
    ],
    "correctIndex": 1,
    "explanation": "Only loader and action code is eligible for server-only imports; shared component code reaches the client.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Given a headers export returning { \"Cache-Control\": \"public, max-age=60\" } from a loader-backed route, the document response gets what?",
    "options": [
      "A meta tag instead of a header",
      "Only a cookie with that value",
      "Nothing unless a CDN reads the file",
      "That Cache-Control header merged into the final response headers"
    ],
    "correctIndex": 3,
    "explanation": "The headers export controls real HTTP headers on loader and document responses.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Given a navigation to the same URL via a Link with preventScrollReset, what scroll behavior is expected?",
    "options": [
      "Scroll always resets",
      "Scroll position is preserved instead of resetting to the top",
      "The page fully reloads",
      "Focus moves to the body"
    ],
    "correctIndex": 1,
    "explanation": "preventScrollReset opts the navigation out of the default scroll-to-top behavior.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "When does an action run in framework mode?",
    "options": [
      "Before every loader on the initial page load",
      "In the browser after component mount",
      "At build time for prerendered pages",
      "On the server in response to a non-GET request such as a form POST submission"
    ],
    "correctIndex": 3,
    "explanation": "Actions are the mutation counterpart of loaders and respond to POST, PUT, PATCH and DELETE requests.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "What arguments does an action receive?",
    "options": [
      "The same style of object as loaders: params, request and context",
      "Only FormData",
      "A component props object",
      "Just the URL pathname"
    ],
    "correctIndex": 0,
    "explanation": "ActionArgs mirrors LoaderArgs so mutations can read params, inspect the request and form data, and use server context.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "typescript"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Where does data returned from an action become available?",
    "options": [
      "Through useLoaderData automatically",
      "In document.cookie",
      "Through useActionData in the route that owns the action (or its actionData prop)",
      "Only if the action redirects"
    ],
    "correctIndex": 2,
    "explanation": "Returned action data is exposed as actionData to that route component.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "What pattern does redirecting after a successful POST action follow?",
    "options": [
      "Returning the same page with status 200 always",
      "Throwing a Response 500",
      "Storing the form in session storage",
      "The Post/Redirect/Get pattern, which prevents accidental resubmission on refresh"
    ],
    "correctIndex": 3,
    "explanation": "Redirecting after mutation makes refreshes safe and keeps the URL bookmarkable.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "How should user validation errors from an action typically be returned?",
    "options": [
      "As returned data, optionally with a 400 status via data(), so the form can render field errors",
      "By throwing a Response, which shows an ErrorBoundary instead of the form",
      "By redirecting to an error page",
      "By calling useNavigate in the action"
    ],
    "correctIndex": 0,
    "explanation": "Returning errors as action data keeps the user on the form with messages; throwing shows a boundary.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "What happens when an action throws a Response or an unexpected error?",
    "options": [
      "The return value is used as action data",
      "The form is cleared silently",
      "The nearest ErrorBoundary renders, not useActionData",
      "The loader re-runs and ignores the error"
    ],
    "correctIndex": 2,
    "explanation": "Thrown errors unwind to boundaries; only returned values become action data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "How can an action endpoint be targeted by a fetcher that lives on another page?",
    "options": [
      "By route id string only in URL paths",
      "With fetcher.submit or Form action pointing at the target route URL",
      "By importing the action function in the component",
      "Fetchers cannot cross routes"
    ],
    "correctIndex": 1,
    "explanation": "Fetchers and forms submit to a URL path, letting one page mutate another route data.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "What does the fetcher from useFetcher provide compared with a Form?",
    "options": [
      "Submission and loading of other routes without navigating away from the current page",
      "Automatic navigation after submit",
      "Native browser form validation only",
      "Server-only database access from the client"
    ],
    "correctIndex": 0,
    "explanation": "Fetchers run actions or loaders in the background while the current UI stays put.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "What are the main states of a fetcher?",
    "options": [
      "mounted, active, done",
      "posting, fetching, cached",
      "idle, submitting while the action runs, and loading while data revalidates or loads",
      "waiting, ready, error only"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.state moves through idle, submitting and loading as submissions and loads proceed.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "How can a fetcher load data from a GET route without submitting?",
    "options": [
      "With fetcher.submit using method get only for actions",
      "With fetcher.load(url), which calls that route loader and stores the result in fetcher.data",
      "By calling the loader function directly",
      "By setting fetcher.state manually"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.load issues a data request to the target loader and exposes the result separately.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What does fetcher.formData hold during a fetcher submission?",
    "options": [
      "The loader data of the page",
      "Only file upload progress",
      "The server response headers",
      "The submitted form fields while submitting, enabling optimistic UI"
    ],
    "correctIndex": 3,
    "explanation": "During submission the pending FormData is accessible, which optimistic rendering relies on.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "optimistic-ui"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "What does useNavigation().formData provide during a regular Form submission?",
    "options": [
      "Permanent action data after completion",
      "The in-flight form fields for the current navigation submission",
      "Loader params for the next route",
      "Cookie values"
    ],
    "correctIndex": 1,
    "explanation": "Navigation formData exists while submitting and clearing afterwards, useful for optimistic UI on navigations.",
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
    "question": "After a successful action, which loaders normally revalidate?",
    "options": [
      "Every loader in the whole app",
      "Only the root loader",
      "No loaders unless redirected manually",
      "Loaders of currently active routes, plus routes loaded through fetchers as needed"
    ],
    "correctIndex": 3,
    "explanation": "Framework revalidation refreshes active route data after mutations completes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "What information does shouldRevalidate receive to decide about a loader rerun?",
    "options": [
      "Flags such as actionResult, current and next URLs, and form details like formMethod and formAction",
      "Only the loader return value",
      "The database schema",
      "Component props"
    ],
    "correctIndex": 0,
    "explanation": "shouldRevalidate can inspect how navigation or mutation triggered revalidation and skip stale-irrelevant reloads.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "How can components trigger revalidation manually after client-side changes?",
    "options": [
      "By calling window.location.reload only",
      "By mutating loaderData directly",
      "With useRevalidator().revalidate()",
      "By dispatching a storage event"
    ],
    "correctIndex": 2,
    "explanation": "The revalidator hook reruns active loaders on demand.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "What encType is required for a Form that uploads files?",
    "options": [
      "application/json",
      "text/plain",
      "application/x-www-form-urlencoded only",
      "multipart/form-data"
    ],
    "correctIndex": 3,
    "explanation": "File fields are sent as multipart form data so binary content survives.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "How does an action read uploaded fields and files from a submission?",
    "options": [
      "By awaiting request.formData() and using get or getAll for field names",
      "From useLoaderData in the action",
      "From request.json only",
      "From URL searchParams for files"
    ],
    "correctIndex": 0,
    "explanation": "Actions parse submissions with formData(), which includes file entries for input fields.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "How is a checkbox value usually detected server side?",
    "options": [
      "It always submits boolean false when unchecked",
      "Only via a hidden input named checked",
      "By presence in FormData (often the string on) versus absence when unchecked",
      "By reading a cookie"
    ],
    "correctIndex": 2,
    "explanation": "Unchecked checkboxes submit nothing, so presence checks are the common pattern.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Why must hidden form fields never be trusted for authorization or pricing?",
    "options": [
      "Hidden fields are encrypted by default",
      "Users can tamper with any submitted values before they reach the server",
      "The framework validates them automatically",
      "They cannot be changed in browser tools"
    ],
    "correctIndex": 1,
    "explanation": "All client-submitted values are untrusted and must be revalidated on the server.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "What built-in protection do framework forms get against cross-site POSTs?",
    "options": [
      "Same-origin checks such as verifying Origin against Host for form submissions",
      "Automatic CAPTCHA challenges",
      "Encryption of every field",
      "Disabling cookies entirely"
    ],
    "correctIndex": 0,
    "explanation": "The framework rejects cross-site form posts whose Origin does not match, adding CSRF resistance for app forms.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "How can double submission be reduced in the UI while a mutation is in flight?",
    "options": [
      "By relying on the server to ignore duplicates always",
      "By preventing redirect after POST",
      "Disable submit controls based on submitting navigation or fetcher state",
      "By using GET forms for mutations"
    ],
    "correctIndex": 2,
    "explanation": "Pending state from navigation or a fetcher lets the UI disable buttons during submission.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "fetchers"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "How does a fetcher differ from useNavigation regarding loaders of other pages?",
    "options": [
      "Fetchers never trigger loaders",
      "A fetcher can load or submit to non-active routes without changing the current location",
      "Fetchers always navigate",
      "Fetchers only work in the root route"
    ],
    "correctIndex": 1,
    "explanation": "Fetchers decouple background data calls from the current location.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "navigation"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "When fetcher.submit targets another route action, where does its returned data appear?",
    "options": [
      "In the target route component only",
      "Automatically merged into loader data",
      "In document.title",
      "In that fetcher.data instance, not in the current page useActionData"
    ],
    "correctIndex": 3,
    "explanation": "Each fetcher owns its data, separate from route action data.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "How can multiple independent fetchers be used on one page?",
    "options": [
      "Only one fetcher may exist per route",
      "Call useFetcher multiple times, optionally with distinct keys",
      "Fetchers must share the page fetcher",
      "Use one fetcher and refetch manually"
    ],
    "correctIndex": 1,
    "explanation": "Each useFetcher call is independent; keys help identify and address them.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "What updates optimistic UI when the server action ultimately fails?",
    "options": [
      "The optimistic value is kept forever",
      "The page crashes to a boundary always",
      "The action data overwrites with an error object",
      "Revalidation restores authoritative loader data, replacing the optimistic guess"
    ],
    "correctIndex": 3,
    "explanation": "Revalidation after completion reconciles optimistic UI with server truth, including error cases.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "What is a common optimistic UI pattern with a fetcher?",
    "options": [
      "Render the pending item from fetcher.formData while fetcher.state is submitting",
      "Render from actionData before submission",
      "Use document.cookie for pending items",
      "Hide the list until POST finishes"
    ],
    "correctIndex": 0,
    "explanation": "Pending form data drives instant feedback while the action runs.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What temporary client identifier problem arises in optimistic lists?",
    "options": [
      "Server ids are random per render",
      "Keys cannot change after insertion",
      "Temporary ids must later be reconciled with server ids after revalidation",
      "Optimistic items need no key until saved"
    ],
    "correctIndex": 2,
    "explanation": "Optimistic rows usually use temporary keys that are replaced by real records after revalidation.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "How can an action declare a 400 status while still returning field errors as data?",
    "options": [
      "Throw data(errors, { status: 400 })",
      "Redirect with errors in the URL only",
      "Set status in the component",
      "Return data(errors, { status: 400 })"
    ],
    "correctIndex": 3,
    "explanation": "data() attaches status to returned data, so errors remain available to the form.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "What clears actionData for a route?",
    "options": [
      "A subsequent navigation or submission lifecycle of that route replaces or clears it",
      "Never until the browser closes",
      "Only a hard reload",
      "Only if the action throws"
    ],
    "correctIndex": 0,
    "explanation": "Action data is transient per submission and navigation state.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Why is GET inappropriate for mutations in forms and fetchers?",
    "options": [
      "GET cannot carry any data",
      "Browsers block GET forms",
      "GET requests are expected to be safe and may be prefetched, cached or retried",
      "Actions only accept POST by protocol"
    ],
    "correctIndex": 2,
    "explanation": "Mutations belong on POST-like methods so caches and prefetches never trigger side effects.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "What does FormData.getAll return for repeated field names?",
    "options": [
      "Only the last value",
      "An array of all values submitted under that name in order",
      "A comma joined string always",
      "An error for duplicates"
    ],
    "correctIndex": 1,
    "explanation": "getAll preserves multi-value fields such as multi-selects and repeated inputs.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "How does progressive enhancement work for a framework Form without JavaScript?",
    "options": [
      "The browser posts natively to the action URL and the framework responds with redirect or HTML",
      "The form does nothing without JS",
      "A service worker is required",
      "The user is sent to a static page"
    ],
    "correctIndex": 0,
    "explanation": "Framework forms are real HTML forms, so they work before hydration and without JS.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "deployment"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "What happens if JS calls e.preventDefault() in a Form onSubmit and does nothing else?",
    "options": [
      "The framework submits anyway",
      "The action always runs",
      "The browser submission is stopped and the action does not run unless code submits manually",
      "A redirect occurs automatically"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault cancels the native submission path controlled by the framework.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "How are fetcher.load errors surfaced?",
    "options": [
      "They appear in fetcher.data as errors",
      "They bubble to the nearest ErrorBoundary of the submitting route branch",
      "They are silently ignored",
      "They always become actionData"
    ],
    "correctIndex": 1,
    "explanation": "Thrown loader errors during fetcher loads follow boundary propagation.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "error-boundaries"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "What is the difference between returning errors and throwing in an action for UX?",
    "options": [
      "Throwing shows inline field errors better",
      "Returning always shows the boundary",
      "There is no difference",
      "Returning shows errors inline in the still-rendered form; throwing replaces the page with a boundary"
    ],
    "correctIndex": 3,
    "explanation": "Choice between inline feedback and a full error page is the key UX distinction.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Why validate on the server even if client validation exists?",
    "options": [
      "Server validation is faster always",
      "Client checks are UX only and can be bypassed; server validation is the security boundary",
      "Clients cannot submit invalid data",
      "TypeScript guarantees runtime safety"
    ],
    "correctIndex": 1,
    "explanation": "Authoritative validation and authorization must happen in loaders and actions.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "What does revalidate become be after a fetcher POST completes?",
    "options": [
      "It stays idle because fetchers skip revalidation",
      "It becomes submitting forever",
      "It navigates to the fetcher route",
      "UseRevalidator state moves to loading while active loaders refresh, then idle"
    ],
    "correctIndex": 3,
    "explanation": "Mutations through fetchers also trigger revalidation of active data.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "How can a form carry the intended target route for a fetcher on the same page?",
    "options": [
      "Set the Form or fetcher action prop to that route path",
      "Set a cookie with the route id",
      "Call useNavigate after submit",
      "Import the target action"
    ],
    "correctIndex": 0,
    "explanation": "The action URL determines which route action handles the submission.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "What does a successful fetcher load return in fetcher.data?",
    "options": [
      "The current page loader data",
      "Action data from the last POST",
      "The target route loader return value, typed separately from page loader data",
      "Undefined until submitted"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.load mirrors a loader data request scoped to the fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Why should actions return redirects after creating resources rather than the new data directly?",
    "options": [
      "Returned data cannot be typed",
      "Redirects are required by HTTP for POST",
      "Actions cannot return objects",
      "Redirects give a clean URL, support refresh-safe PRG, and let loaders supply canonical data"
    ],
    "correctIndex": 3,
    "explanation": "PRG keeps URLs shareable and avoids duplicate submissions on refresh.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "What is the role of name attributes in framework forms?",
    "options": [
      "They become the FormData keys the action reads server-side",
      "They set CSS classes automatically",
      "They become route params",
      "They must match component state keys"
    ],
    "correctIndex": 0,
    "explanation": "Server actions parse fields by their input names.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "How does useSubmit relate to fetchers?",
    "options": [
      "It replaces loaders",
      "It always creates a fetcher",
      "useSubmit is a hook form of submission without rendering a Form element, using navigation semantics",
      "It validates files automatically"
    ],
    "correctIndex": 2,
    "explanation": "useSubmit submits programmatically through the router, similar to a fetcher but navigation-based.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "fetchers"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "What happens to pending optimistic UI if the action redirects to another page?",
    "options": [
      "The optimistic state persists across pages",
      "The optimistic page is replaced by the redirect target and its loader data",
      "The redirect is ignored while optimistic",
      "Fetchers cancel the redirect"
    ],
    "correctIndex": 1,
    "explanation": "Redirects commit a new navigation, discarding the previous optimistic view.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "navigation"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "When should a loader use shouldRevalidate to return false for search changes?",
    "options": [
      "When changing unrelated query params must not refetch expensive data unnecessarily",
      "Always for any navigation",
      "Never, it is ignored",
      "Only for POST requests"
    ],
    "correctIndex": 0,
    "explanation": "Custom shouldRevalidate can compare URLs to avoid redundant loader calls.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "What does fetcher.key help with?",
    "options": [
      "Encrypting fetcher data",
      "Setting cookie names",
      "Giving a fetcher a stable identity so components can look it up by key",
      "Naming loader params"
    ],
    "correctIndex": 2,
    "explanation": "Keyed fetchers can be retrieved with useFetcher(key) elsewhere in the tree.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "What is a resource-style action used for?",
    "options": [
      "Rendering forms",
      "Handling POST uploads or webhook-like endpoints that return Responses without UI",
      "Storing session data",
      "Replacing loaders"
    ],
    "correctIndex": 1,
    "explanation": "Actions on resource routes can process binary or machine posts and return plain responses.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "file-uploads"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "How do file inputs map to FormData entries in an action?",
    "options": [
      "As base64 strings automatically",
      "As URL query params",
      "As loader data",
      "As File values under the input name, retrievable with get or getAll"
    ],
    "correctIndex": 3,
    "explanation": "Multipart submissions deliver File objects to the server action.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "What is a risk of trusting client-generated ids in actions?",
    "options": [
      "Ids are always encrypted",
      "Attackers can forge ids to mutate other users records without server authorization checks",
      "The framework verifies ownership automatically",
      "Client ids cannot be changed"
    ],
    "correctIndex": 1,
    "explanation": "Actions must authorize every id against the authenticated user on the server.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "What does the loading state of a fetcher after submission usually indicate?",
    "options": [
      "Downloading a file upload only",
      "Waiting for hydration",
      "An error occurred",
      "Revalidating loaders or loading follow-up data before returning to idle"
    ],
    "correctIndex": 3,
    "explanation": "After submitting, fetcher enters loading while revalidation completes.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Why return structured error objects from actions instead of plain strings for multi-field forms?",
    "options": [
      "Components can map messages to individual fields reliably",
      "Strings cannot be rendered",
      "Objects auto-focus inputs",
      "Structured data enables server i18n only"
    ],
    "correctIndex": 0,
    "explanation": "Field-keyed errors make inline validation feedback maintainable.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Given: export async function action({ request }) { const title = (await request.formData()).get(\"title\"); await db.create({ title }); return redirect(\"/posts\"); } What happens after a valid POST?",
    "options": [
      "The form stays with actionData only",
      "The component posts again automatically",
      "A record is created and the client navigates to /posts with fresh loader data",
      "An ErrorBoundary renders"
    ],
    "correctIndex": 2,
    "explanation": "The action mutates then redirects (PRG), and the target loaders re-run for fresh data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Given: return data({ email: \"Invalid\" }, { status: 400 }); from an action, useActionData in that route receives what?",
    "options": [
      "Nothing because status 400 throws",
      "A redirect to an error page",
      "Only the status code",
      "The object { email: \"Invalid\" } with the form still rendered"
    ],
    "correctIndex": 3,
    "explanation": "Returning data with a status keeps the payload available as action data for inline errors.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Given: throw new Response(\"Nope\", { status: 403 }); in an action, what renders?",
    "options": [
      "The nearest ErrorBoundary with 403",
      "The form with actionData containing Nope",
      "A silent redirect home",
      "Loader data unchanged with no error UI"
    ],
    "correctIndex": 0,
    "explanation": "Thrown Responses unwind to boundaries rather than becoming action data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Given const f = useFetcher(); f.submit({ title: \"Hi\" }, { method: \"post\", action: \"/posts\" }); while submitting, f.state is what?",
    "options": [
      "loading",
      "idle",
      "submitting",
      "success"
    ],
    "correctIndex": 2,
    "explanation": "Fetcher submission sets state to submitting until the action responds.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Given const f = useFetcher(); f.load(\"/api/stats\"); after it resolves, stats are in what?",
    "options": [
      "useLoaderData of the current route",
      "f.data",
      "useActionData",
      "Navigation state only"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.load stores the target loader result on that fetcher instance.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Given a delete fetcher for a list item where the component checks f.formData?.get(\"id\") === item.id && f.state !== \"idle\", what shows while deleting?",
    "options": [
      "The optimistic deleting style for only that item",
      "Deleting style for every item",
      "Nothing because formData is unavailable",
      "A full page navigation"
    ],
    "correctIndex": 0,
    "explanation": "Matching pending formData to the row id enables per-item optimistic UI.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Given action code: const fd = await request.formData(); const agree = fd.get(\"agree\"); with an unchecked checkbox, agree is what?",
    "options": [
      "The string \"false\"",
      "The string \"on\"",
      "null",
      "Boolean false"
    ],
    "correctIndex": 2,
    "explanation": "Unchecked checkboxes are absent from FormData, so get returns null.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Given inputs name=\"tag\" repeated three times, fd.getAll(\"tag\") returns what?",
    "options": [
      "Only the third value",
      "An array of the three submitted values in order",
      "A single comma string",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "getAll collects every value for repeated field names.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Given <Form method=\"get\"><input name=\"q\" defaultValue=\"shoes\"/></Form> submitted, the navigation goes to what?",
    "options": [
      "A POST to the action",
      "/shoes as a path",
      "Nowhere without JS forms",
      "The current action URL with ?q=shoes"
    ],
    "correctIndex": 3,
    "explanation": "GET forms encode fields into the query string.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Given const nav = useNavigation(); during a Form POST, nav.state and nav.formData are what?",
    "options": [
      "loading with no form data",
      "submitting, with the pending fields available",
      "idle with action data",
      "submitting with loader data"
    ],
    "correctIndex": 1,
    "explanation": "Form submissions surface as submitting navigation with accessible formData.",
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
    "question": "Given shouldRevalidate({ actionResult, currentUrl, nextUrl }) { return actionResult !== undefined; } after a plain link navigation, loaders do what?",
    "options": [
      "They always re-run",
      "They redirect",
      "They throw",
      "They are skipped for that navigation because there is no action result"
    ],
    "correctIndex": 3,
    "explanation": "The predicate ties revalidation to mutations, skipping plain navigations.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Given const revalidator = useRevalidator(); revalidator.state is \"loading\", what is happening?",
    "options": [
      "Active loaders are re-running due to a revalidate call or mutation",
      "A form is submitting",
      "The browser is offline",
      "Hydration failed"
    ],
    "correctIndex": 0,
    "explanation": "Loading revalidator state signals loader revalidation in progress.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Given a fetcher POST to /other that returns data, the current page useActionData receives what?",
    "options": [
      "The returned data merged into the page",
      "The loader data of /other",
      "Nothing; the result is in that fetcher.data",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "Cross-route fetcher results stay scoped to the fetcher instance.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Given <Form encType=\"multipart/form-data\"><input type=\"file\" name=\"avatar\"/></Form>, the action reads the file via what?",
    "options": [
      "request.json().avatar",
      "searchParams.get(\"avatar\")",
      "useLoaderData",
      "formData.get(\"avatar\") as a File"
    ],
    "correctIndex": 3,
    "explanation": "Multipart forms deliver File entries keyed by input name.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Given a Form onSubmit={(e) => e.preventDefault()} with no other code, submitting it does what?",
    "options": [
      "Nothing reaches the action",
      "The action still runs",
      "A fetcher automatically submits",
      "The page navigates to the action URL"
    ],
    "correctIndex": 0,
    "explanation": "preventDefault cancels the framework submission unless code submits manually.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Given action code validating and returning { errors: { title: \"Required\" } } without data(), the component reads errors from what?",
    "options": [
      "useLoaderData",
      "fetcher.data only",
      "useActionData (or the actionData prop) of that route",
      "URL search params"
    ],
    "correctIndex": 2,
    "explanation": "Returned errors are action data, distinct from loader data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Given two fetchers a = useFetcher(\"a\") and b = useFetcher(\"b\"), submitting a updates what?",
    "options": [
      "Both fetchers data",
      "Only a.data and a.state; b is independent",
      "The page loader data directly",
      "Global fetcher state"
    ],
    "correctIndex": 1,
    "explanation": "Independent fetchers keep separate state and data.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Given optimistic code rendering fetcher.formData.get(\"title\") while submitting, after server revalidation the list shows what?",
    "options": [
      "The authoritative server records including the new item",
      "Only the optimistic title forever",
      "An empty list until reload",
      "The submitted FormData object"
    ],
    "correctIndex": 0,
    "explanation": "Revalidation replaces optimistic placeholders with server truth.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Given: export async function action({ request }) { if (request.method !== \"POST\") throw new Response(null, { status: 405 }); ... } a fetcher GET load to this route is handled by what?",
    "options": [
      "The action with a 405 via fetcher only",
      "Nothing because GET is blocked",
      "The loader, not the action",
      "A component render"
    ],
    "correctIndex": 2,
    "explanation": "GET requests target loaders; method guards in actions apply to mutation verbs only.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "loaders"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Given hidden input name=\"price\" value=\"1\" for a product normally costing 100, a secure action must do what?",
    "options": [
      "Trust 1 because the form was rendered by the server",
      "Ignore or re-check the submitted price against server data and authorization",
      "Hash it with the session cookie",
      "Pass it to the loader for validation only"
    ],
    "correctIndex": 1,
    "explanation": "Hidden fields are tamperable; pricing and permissions are decided server-side.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Given a cross-site POST form from evil.example to the app action, same-origin checks typically result in what?",
    "options": [
      "The action runs and sets a cookie",
      "Only a warning logs",
      "A redirect to the evil site",
      "The submission is rejected before the action runs with a client error response"
    ],
    "correctIndex": 3,
    "explanation": "Origin versus Host validation blocks cross-site form posts.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Given disabled={nav.state === \"submitting\"} on the submit button, during submission the button is what?",
    "options": [
      "Always enabled",
      "Disabled, reducing accidental double submits",
      "Removed from the DOM",
      "Converted to a link"
    ],
    "correctIndex": 1,
    "explanation": "Pending navigation state can drive disabled controls.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Given fetcher.submit(new FormData(form), { method: \"post\" }) where the form has no action prop, the submission targets what?",
    "options": [
      "The root action always",
      "The nearest parent loader",
      "A random matched route",
      "The current route action"
    ],
    "correctIndex": 3,
    "explanation": "Without an explicit action, submissions default to the current route.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Given useSubmit()( { q: \"x\" }, { method: \"get\" } ) at /search, the result is what?",
    "options": [
      "A navigation to /search?q=x with loader re-run for search data",
      "A background fetcher result only",
      "An action call",
      "A POST mutation"
    ],
    "correctIndex": 0,
    "explanation": "useSubmit with GET navigates like a search form submission.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Given action returning redirect(\"/posts/1\") after create, a refresh of the resulting page does what?",
    "options": [
      "Reposts the form and duplicates the record",
      "Runs the action again",
      "Re-GETs the page without resubmitting the creation POST",
      "Shows the blank form"
    ],
    "correctIndex": 2,
    "explanation": "PRG makes refreshes safe GETs of the new resource.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Given a fetcher in loading state right after its POST action returned, loaders are doing what?",
    "options": [
      "Downloading the page HTML",
      "Retrying the POST",
      "Waiting for hydration",
      "Revalidating active route data before the fetcher returns to idle"
    ],
    "correctIndex": 3,
    "explanation": "Loading fetcher state follows submission during revalidation.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Given: const fd = await request.formData(); const file = fd.get(\"doc\"); if (!(file instanceof File)) return data({ error: \"File required\" }, { status: 400 }); With no file chosen, the user sees what?",
    "options": [
      "The form again with the returned error message",
      "An ErrorBoundary file error",
      "A blank submission",
      "The document created empty"
    ],
    "correctIndex": 0,
    "explanation": "Returning a 400 with data keeps the user on the form with feedback.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "file-uploads"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Given a checkbox pattern: fd.get(\"newsletter\") !== null, checked state was submitted as on, what boolean does the check give?",
    "options": [
      "false",
      "The string on as boolean",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Presence in FormData is the reliable checked signal.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Given Optimistic UI using useNavigation().formData in a normal Form list, after completion but before revalidation the rendered list relies on what?",
    "options": [
      "Persisted navigation formData",
      "Loader data refreshed by revalidation",
      "Local storage copies",
      "The action return echoed forever"
    ],
    "correctIndex": 1,
    "explanation": "Navigation formData clears after submission; revalidated loader data takes over.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "navigation"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Given an action that returns undefined implicitly, framework behavior is best described as what?",
    "options": [
      "Action data is undefined and a development warning may appear; return explicit data or a redirect",
      "It automatically redirects home",
      "It throws a TypeError always",
      "It reuses previous action data"
    ],
    "correctIndex": 0,
    "explanation": "Actions should return data or a Response explicitly to avoid ambiguity.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Given fetcher.load(\"/missing\") where no route matches, the result surfaces as what?",
    "options": [
      "fetcher.data containing an empty object",
      "A silent idle state",
      "An error handled by the nearest ErrorBoundary with 404",
      "A redirect to home"
    ],
    "correctIndex": 2,
    "explanation": "Failed fetcher loads follow normal error propagation.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "error-boundaries"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Given form fields named user[email] just as plain input names, the action must parse keys how?",
    "options": [
      "Automatically nested objects by the framework",
      "As literal FormData key strings unless the app implements bracket parsing itself",
      "URL params",
      "Cookies"
    ],
    "correctIndex": 1,
    "explanation": "FormData keys are flat strings; nested naming is an application convention to parse manually.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Given an action using request.formData() twice, why does the second await request.formData() usually still work in framework actions but not raw bodies everywhere?",
    "options": [
      "Bodies can be read infinitely in browsers",
      "formData caches on the Response not Request",
      "Actions re-send the request",
      "The framework parses the body for actions so formData is the supported API; raw request cloning rules differ outside actions"
    ],
    "correctIndex": 3,
    "explanation": "Use the supported formData API in actions rather than manual body reads.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Given a delete button form posting id=3 and optimistic removal keyed by navigation.formData, during submitting the row shows what?",
    "options": [
      "No visual change possible",
      "The row styled as pending delete because id 3 matches the pending form data",
      "A page-wide loading spinner only",
      "The row permanently removed before server confirms in all cases"
    ],
    "correctIndex": 1,
    "explanation": "Pending form data matching the id drives the optimistic deleted styling.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Given: return data(null, { status: 204 }); from an action, useActionData receives what?",
    "options": [
      "An ErrorBoundary",
      "A redirect",
      "Previous action data",
      "null as action data with a 204 response intent for fetchers"
    ],
    "correctIndex": 3,
    "explanation": "data() can carry null payloads with explicit statuses for mutation endpoints.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "typescript"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Given a search page loader reading q and a GET form, navigating from ?q=a to ?q=b triggers what?",
    "options": [
      "The loader reruns because the URL changed and searchParams now yield b",
      "Nothing because GET forms skip loaders",
      "Only the component re-renders with stale a",
      "An action instead of a loader"
    ],
    "correctIndex": 0,
    "explanation": "Search navigations are loader-driven; new query values produce new loader data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "loaders"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Given fetcher state transitioning submitting to loading to idle for a POST, the middle loading phase means what?",
    "options": [
      "The action is running twice",
      "Upload retry",
      "Revalidation or follow-up loading is in progress",
      "Browser offline queue"
    ],
    "correctIndex": 2,
    "explanation": "Post-action loading covers revalidation before settling idle.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Given an action checking ownership: const post = await db.get(id); if (post.ownerId !== user.id) throw new Response(null, { status: 403 }); for another user edit, result is what?",
    "options": [
      "The edit is saved because ids are public",
      "A FormData error message field",
      "Silent success",
      "403 ErrorBoundary and no mutation"
    ],
    "correctIndex": 3,
    "explanation": "Server authorization in actions prevents tampered id mutations.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Given two sequential fetcher submits on the same fetcher instance, the second submit during the first typically does what?",
    "options": [
      "It replaces/supersedes pending fetcher work depending on timing; separate fetchers avoid collisions",
      "Queues perfectly always",
      "Always throws synchronously",
      "Navigates twice"
    ],
    "correctIndex": 0,
    "explanation": "Reusing one fetcher for concurrent work can collide; independent fetchers are safer.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Given a Form with method=\"post\" but no action prop inside a child route component, which action handles it?",
    "options": [
      "The root action always",
      "The parent layout action automatically",
      "The action of the route that renders the form contextually (nearest route)",
      "No action without explicit prop"
    ],
    "correctIndex": 2,
    "explanation": "Default form submission targets the rendering route action URL.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Given validation returned as data with status 400, the HTTP response for a fetcher submission carries what?",
    "options": [
      "Status 200 always",
      "Status 400 and the error payload in fetcher.data",
      "A redirect to the form page",
      "An ErrorBoundary body"
    ],
    "correctIndex": 1,
    "explanation": "data() status is honored for fetcher responses too.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Given an optimistic item with temp id tmp-1 and server id 42 after revalidation, the list key should become what?",
    "options": [
      "42 from authoritative loader data",
      "tmp-1 forever",
      "The FormData key",
      "A random key each render"
    ],
    "correctIndex": 0,
    "explanation": "Reconcile temporary optimistic keys with server records after revalidation.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Given request.formData() entries iteration forEach(([key, value]) => ...) yields what pairs?",
    "options": [
      "Only text fields",
      "Headers of the request",
      "Each submitted field name and value including File objects for files",
      "Loader params"
    ],
    "correctIndex": 2,
    "explanation": "FormData entries enumerate all submitted fields.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Given an action that awaits a slow external API and the client navigates away, passing request.signal to fetch does what?",
    "options": [
      "Guarantees completion",
      "Aborts the external fetch when the signal fires",
      "Converts it to a loader",
      "Retries with backoff automatically"
    ],
    "correctIndex": 1,
    "explanation": "Propagating the signal cancels downstream work on aborted requests.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Given: if (fetcher.state === \"submitting\") return optimisticList; after idle, the component should render what?",
    "options": [
      "fetcher.formData forever",
      "Last action data only",
      "Nothing until reload",
      "Server loader data (possibly via props) rather than pending form data"
    ],
    "correctIndex": 3,
    "explanation": "Optimistic rendering is a pending-state overlay over authoritative loader data.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Given a POST action returning redirect() thrown via throw redirect(\"/done\"), a fetcher submission ends with what?",
    "options": [
      "fetcher.data containing the redirect URL object",
      "Navigation to /done rather than fetcher.data payload",
      "An ErrorBoundary",
      "Silent no-op"
    ],
    "correctIndex": 1,
    "explanation": "Thrown redirects are followed as navigations even from mutations.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Given fields email and password submitted to a login action, name attributes become server keys how?",
    "options": [
      "user.email automatically",
      "Cookies named email",
      "URL path segments",
      "formData.get(\"email\") and formData.get(\"password\")"
    ],
    "correctIndex": 3,
    "explanation": "Input names map directly to FormData keys in the action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Given shouldRevalidate returning false unconditionally, after an action the page may show what?",
    "options": [
      "Stale loader data until a forced revalidation or navigation",
      "Fresh data anyway",
      "An error",
      "Action data merged into loaders"
    ],
    "correctIndex": 0,
    "explanation": "Opting out of revalidation trades freshness for request savings.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Given a fetcher.load to a route whose loader throws a redirect, the fetcher ends where?",
    "options": [
      "fetcher.data equal to a Response",
      "ErrorBoundary 302 text",
      "Following the redirect to the target page/data rather than storing redirect payload",
      "Idle with no change"
    ],
    "correctIndex": 2,
    "explanation": "Redirects from loaders are navigation instructions in the data protocol too.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Given an action parsing JSON APIs style body instead of formData for a Form post, the correct parse is what?",
    "options": [
      "request.json() for multipart forms",
      "searchParams for file fields",
      "Cookies for fields",
      "await request.formData() for form posts; JSON parsing belongs to API-style endpoints with JSON bodies"
    ],
    "correctIndex": 3,
    "explanation": "Match the body parser to the submitted encType.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What component renders when a loader or action throws an unexpected error?",
    "options": [
      "The nearest ErrorBoundary export in the matched route branch",
      "A browser native error page always",
      "The default component with partial data",
      "A redirect to home automatically"
    ],
    "correctIndex": 0,
    "explanation": "ErrorBoundary exports catch thrown errors and render fallback UI with status handling.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "How can an ErrorBoundary inspect a thrown Response status?",
    "options": [
      "By reading error.status directly in all cases",
      "By parsing document.title",
      "With isRouteErrorResponse(error) from the framework/data APIs",
      "Only in the server logs"
    ],
    "correctIndex": 2,
    "explanation": "isRouteErrorResponse narrows thrown Responses so boundaries can branch on status and data.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "What should a root ErrorBoundary typically render?",
    "options": [
      "Only a fragment without html",
      "A complete HTML document shell with Meta, Links and Scripts so error pages are valid documents",
      "Loader data of the failing route",
      "A redirect response"
    ],
    "correctIndex": 1,
    "explanation": "Root boundaries replace the root layout, so they must emit the full document when they are at the root.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Why distinguish 404 and 500 in ErrorBoundary UI?",
    "options": [
      "Not-found pages should offer recovery navigation, while server errors should avoid leaking internals",
      "Statuses cannot be read in boundaries",
      "500 pages must show stack traces to users",
      "404 must always redirect home"
    ],
    "correctIndex": 0,
    "explanation": "isRouteErrorResponse lets boundaries present appropriate messages and hide implementation details.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "What does the headers export receive in framework mode?",
    "options": [
      "Only request headers",
      "Component props",
      "Loader and action headers objects from matched routes to merge into the final response",
      "Cookie secrets"
    ],
    "correctIndex": 2,
    "explanation": "headers() receives loaderHeaders and actionHeaders and returns the document headers to send.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "How do child route meta exports interact with parent meta?",
    "options": [
      "Only the root meta is ever rendered",
      "Matched meta results merge, with later/deeper routes able to override entries such as title",
      "Child meta replaces all parent tags including charset",
      "Meta is server-only and never reaches HTML"
    ],
    "correctIndex": 1,
    "explanation": "The framework combines meta descriptors down the branch, deepest wins for duplicates like title.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "What is the purpose of the Links component in the root?",
    "options": [
      "Creating navigation links between pages",
      "Encrypting assets",
      "Setting response headers",
      "Rendering stylesheet and preload link descriptors contributed by routes"
    ],
    "correctIndex": 3,
    "explanation": "Links emits link tags such as stylesheets collected from route modules.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "How should cache headers for public loader data be set?",
    "options": [
      "By setting a meta tag only",
      "Returned through data() headers or the headers export so HTTP caches honor them",
      "In a client-side useEffect",
      "Only in deployment config"
    ],
    "correctIndex": 1,
    "explanation": "Real caching uses HTTP headers from loaders/actions merged by the headers export.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What is the difference between loader revalidation and HTTP caching?",
    "options": [
      "They are identical mechanisms",
      "HTTP caching reruns actions",
      "Revalidation only affects static assets",
      "Revalidation reruns loaders for fresh data; HTTP caching lets browsers or CDNs reuse responses without hitting the server"
    ],
    "correctIndex": 3,
    "explanation": "Framework revalidation is router-level freshness; HTTP caching is transport-level reuse.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "When is Cache-Control: private appropriate?",
    "options": [
      "For personalized responses that shared caches must not store, such as user dashboards unless carefully keyed",
      "For public marketing pages",
      "For sitemap.xml",
      "For static fonts"
    ],
    "correctIndex": 0,
    "explanation": "Private directives keep user-specific HTML out of shared caches.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "What does streaming a loader promise enable?",
    "options": [
      "All loaders must finish before any HTML",
      "Streaming only works for static assets",
      "The shell and earlier UI can render while slower data resolves inside Suspense/Await boundaries",
      "Promises skip server execution"
    ],
    "correctIndex": 2,
    "explanation": "Deferred promises let documents stream, showing fast content first.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "What component pattern delivers a deferred promise value in Remix-style data loading?",
    "options": [
      "useLoaderData unwraps automatically with fallback UI",
      "The promise becomes a cookie",
      "Only ErrorBoundary can read promises",
      "Await (or React Suspense with a promise-aware pattern) rendering resolved value versus fallback"
    ],
    "correctIndex": 3,
    "explanation": "Deferred values need an Await/Suspense boundary to avoid blocking the whole render.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What risk comes from awaiting every promise in a loader?",
    "options": [
      "Slow secondary data blocks the entire page even though main content could stream sooner",
      "No risk; blocking is required",
      "Types become optional",
      "Caching is disabled"
    ],
    "correctIndex": 0,
    "explanation": "Strategic awaiting versus deferring controls time-to-first-content.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What are sessions in framework mode typically stored as?",
    "options": [
      "Plain localStorage only",
      "URL query strings",
      "Signed or encrypted cookie-backed session storage, or external stores via createSessionStorage-style adapters",
      "Component state"
    ],
    "correctIndex": 2,
    "explanation": "createCookieSessionStorage and related adapters persist server-trusted session data.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "What does commitSession do?",
    "options": [
      "Reads the cookie on the server",
      "Serializes session data into a Set-Cookie header that updates the client cookie",
      "Destroys the session",
      "Encrypts the database"
    ],
    "correctIndex": 1,
    "explanation": "Mutating then committing a session emits the updated cookie response header.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "What does destroySession do?",
    "options": [
      "Clears session data and expires the cookie on the client",
      "Deletes user accounts",
      "Invalidates all other users sessions globally",
      "Rotates signing secrets"
    ],
    "correctIndex": 0,
    "explanation": "Destroying a session ends the current browser session state.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Why keep secrets out of cookie session data?",
    "options": [
      "Cookies cannot hold strings",
      "Secrets expire automatically",
      "Cookie data is client-visible even when signed for integrity; signed is not confidential",
      "Clients can read signed cookies"
    ],
    "correctIndex": 2,
    "explanation": "Use cookie sessions for ids and flags; keep secrets in server stores.",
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
    "question": "What cookie attributes harden session cookies?",
    "options": [
      "Readable by JavaScript by design",
      "HttpOnly, Secure on HTTPS, SameSite, and appropriate Path and expiry",
      "No attributes needed",
      "Domain set to every site"
    ],
    "correctIndex": 1,
    "explanation": "HttpOnly blocks JS theft, Secure requires HTTPS, SameSite limits cross-site sending.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "In a loader, how is the current session commonly accessed?",
    "options": [
      "From useLoaderData automatically",
      "From URL params",
      "From localStorage sync read",
      "By parsing the Cookie header with the session storage getSession helper"
    ],
    "correctIndex": 3,
    "explanation": "Server code reads the session from the request cookie header in loaders and actions.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "loaders"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What is a sound authentication pattern with framework actions?",
    "options": [
      "Store passwords in cookies",
      "Verify credentials in the login action, create a server-backed session flag, commit it, and redirect",
      "Check auth only in components",
      "Trust a client-sent user id"
    ],
    "correctIndex": 1,
    "explanation": "Authentication state must be established and checked on the server.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Where should authorization checks for a record happen?",
    "options": [
      "Only in hidden buttons in components",
      "In CSS visibility rules",
      "In the client router only",
      "In loaders and actions on the server before reading or mutating"
    ],
    "correctIndex": 3,
    "explanation": "UI hiding is not authorization; server loaders/actions enforce ownership.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "How can loaders share the current user with many routes?",
    "options": [
      "Via server load context or a session posture helper read in each loader/action",
      "Via a global client variable",
      "Via loader params injection",
      "Via document.cookie in components only"
    ],
    "correctIndex": 0,
    "explanation": "Server context and session helpers distribute auth reliably to data functions.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "What is the danger of trusting a user id from FormData in an action?",
    "options": [
      "FormData ids are signed by the framework",
      "Ids are encrypted in hidden fields",
      "Attackers can submit other ids, so ownership must be verified against the session user",
      "The router checks ownership"
    ],
    "correctIndex": 2,
    "explanation": "Server actions must authorize ids freshly, never inherit trust from the client.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "How should passwords be stored?",
    "options": [
      "Plain text for fast login",
      "MD5 for speed",
      "In the session cookie",
      "Hashed with a slow adaptive hash such as bcrypt or argon2, never plaintext or reversible encryption"
    ],
    "correctIndex": 3,
    "explanation": "Credential storage uses dedicated password hashing with per-user salts built into the algorithms.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "What session fixation concern affects login?",
    "options": [
      "Session identifiers should rotate at privilege change such as login to prevent fixation attacks",
      "Sessions never change ids",
      "Fixation is only a CSS issue",
      "Cookies prevent all attacks"
    ],
    "correctIndex": 0,
    "explanation": "Regenerating session state after login reduces fixation risk.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "How are file uploads typically processed in an action?",
    "options": [
      "Sent through loader searchParams",
      "Stored automatically by the router",
      "Parsed as multipart FormData, validated, then streamed or written to storage, returning errors as data on failure",
      "Read from cookies"
    ],
    "correctIndex": 2,
    "explanation": "Actions receive File entries and decide persistence and validation.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Why validate file type and size on the server?",
    "options": [
      "File inputs enforce limits in all browsers",
      "Client checks are bypassable and malicious files must never be trusted",
      "The framework scans malware automatically",
      "Types cannot be spoofed"
    ],
    "correctIndex": 1,
    "explanation": "Server-side limits and allowlists are the security boundary for uploads.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What is a good pattern after storing an upload in an action?",
    "options": [
      "Persist metadata in the database, return or redirect with PRG, and serve files via a controlled route or CDN URL",
      "Embed base64 in loader data always",
      "Expose raw server paths in HTML",
      "Return the File object as action data"
    ],
    "correctIndex": 0,
    "explanation": "Metadata plus controlled serving keeps uploads safe and cacheable.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What does public, max-age=31536000, immutable signal for fingerprinted static assets?",
    "options": [
      "Never cache",
      "Private per-user caching",
      "Long-lived shared caching is safe because the URL changes when content changes",
      "Revalidate every request"
    ],
    "correctIndex": 2,
    "explanation": "Hashed asset URLs can cache aggressively at browsers and CDNs.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "What is stale-while-revalidate useful for on public pages?",
    "options": [
      "Forcing every visitor to wait",
      "Serving cached content instantly while refreshing it in the background for the next visitor",
      "Disabling caches after mutations",
      "Authenticating users"
    ],
    "correctIndex": 1,
    "explanation": "SWR headers balance freshness and speed for public responses.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "What are deployment adapters responsible for?",
    "options": [
      "Writing route components",
      "Storing sessions by default",
      "Optimizing images automatically",
      "Bridging the web-standard request handler to a specific runtime or platform server and build output"
    ],
    "correctIndex": 3,
    "explanation": "Adapters such as Node, Cloudflare or Deno presets run the framework handler on each platform.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "How does a server adapter typically create the request handler?",
    "options": [
      "By exporting components only",
      "With createRequestHandler(build, mode) style wiring to platform request/response cycles",
      "Through a database driver",
      "Via CSS loaders"
    ],
    "correctIndex": 1,
    "explanation": "The adapter build object feeds the handler that renders documents and data requests.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Why configure a base path correctly for project-site deployments?",
    "options": [
      "Base only affects TypeScript",
      "Subpaths never affect assets",
      "CDNs ignore paths",
      "If assets are served under a subpath, absolute asset URLs would 404 unless the base matches"
    ],
    "correctIndex": 3,
    "explanation": "Relative or repo-matched Vite bases keep built assets loading under the served subpath.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "What is clientEntryPoint / entry customization for in framework mode?",
    "options": [
      "Controlling the client hydration entry and document shell integration points",
      "Database migrations",
      "Form encodings",
      "Session secrets"
    ],
    "correctIndex": 0,
    "explanation": "Entry files wire hydration and the root document for the client bundle.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "How do generated Route types improve loader data safety?",
    "options": [
      "They validate runtime data",
      "They replace server validation",
      "Component props are inferred from loader returns, catching mismatches at compile time",
      "They generate API clients"
    ],
    "correctIndex": 2,
    "explanation": "Type generation links producer and consumer shapes statically, not as runtime guarantees.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "What does satisfies Route.ActionArgs style typing help with?",
    "options": [
      "Encrypting form data",
      "Setting HTTP headers",
      "Generating routes",
      "Ensuring exported loaders/actions conform to expected argument and return shapes"
    ],
    "correctIndex": 3,
    "explanation": "Constraining exports with generated types catches signature drift early.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Why still validate loader outputs at runtime despite generated types?",
    "options": [
      "External APIs and databases can return shapes violating assumed types at runtime",
      "Types run in production",
      "Validation is only for components",
      "Generated types sanitize data"
    ],
    "correctIndex": 0,
    "explanation": "Static types do not guarantee untrusted runtime payloads.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "How can loaderData be typed without generated types in classic templates?",
    "options": [
      "Cast to any everywhere",
      "Declare a global interface manually",
      "Use useLoaderData<typeof loader>() so the hook infers from the loader function type",
      "Use useActionData for loader types"
    ],
    "correctIndex": 2,
    "explanation": "The generic form ties hook result type to the loader return type.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "What does the generic on useActionData<typeof action>() provide?",
    "options": [
      "Runtime validation",
      "Typed access to the action return data without casts",
      "Automatic redirects",
      "Session data"
    ],
    "correctIndex": 1,
    "explanation": "Hook generics infer the action return type for component code.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "What is an optimistic UI authorization caveat?",
    "options": [
      "Optimistic rendering must not imply the server accepted a mutation that may still be rejected",
      "Optimistic UI bypasses servers",
      "Server always agrees with UI",
      "Authorization happens in CSS"
    ],
    "correctIndex": 0,
    "explanation": "Pending UI is provisional until revalidation confirms server state.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "authentication"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "How should pending file uploads give feedback?",
    "options": [
      "Assume success at file selection time",
      "Hide errors in boundaries only",
      "Show progress or pending state from fetcher/navigation submitting, then confirm via revalidated metadata",
      "Store File objects in loader data"
    ],
    "correctIndex": 2,
    "explanation": "Upload completion is known only after the action and revalidation settle.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "optimistic-ui"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What pattern supports logout cleanly?",
    "options": [
      "A GET link that clears localStorage only",
      "A POST action that destroys the session, commits an expiring cookie, and redirects to a public page",
      "Deleting a cookie via CSS",
      "Redirecting without server action"
    ],
    "correctIndex": 1,
    "explanation": "Logout is a mutation and should destroy server session state through an action.",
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
    "question": "How does SameSite=Lax session cookie behavior differ from Strict?",
    "options": [
      "Lax disables cookies",
      "Strict allows JS access",
      "No difference",
      "Lax still sends cookies on top-level GET navigations; Strict withholds on cross-site requests"
    ],
    "correctIndex": 3,
    "explanation": "SameSite level tunes usability versus cross-site request exposure.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "What does an expensive loader behind expensive public pages benefit from?",
    "options": [
      "Disabling all caches",
      "HTTP caching headers plus CDN caching, while keeping personalized variants private",
      "Longer database queries",
      "Client-only loaders with secrets"
    ],
    "correctIndex": 1,
    "explanation": "Cache headers move repeat work to browsers/CDNs for public data.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Why avoid `<a href>` full reloads for internal framework routes?",
    "options": [
      "Anchors cannot navigate internally",
      "Links are only for external sites",
      "Full reloads are faster for SPA routes",
      "Link enables client transitions, prefetching and preserved app state without a document request"
    ],
    "correctIndex": 3,
    "explanation": "Framework Links keep navigation inside the SPA data protocol.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "How can a loader use a fetch to an internal API route?",
    "options": [
      "By requesting its URL with the incoming headers or signal forwarded as needed",
      "By importing its component",
      "Only browser fetch can call routes",
      "Internal calls always skip loaders"
    ],
    "correctIndex": 0,
    "explanation": "Server loaders can fetch own endpoints while forwarding cookies or signals for auth and cancellation.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "What does a meta descriptor with property og:title produce?",
    "options": [
      "An HTTP response header",
      "A form field for the title",
      "An Open Graph title meta tag for social sharing cards",
      "A session cookie"
    ],
    "correctIndex": 2,
    "explanation": "Meta descriptors with property render social meta tags distinct from HTTP headers.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "When multiple matched routes export headers, how is the final document header set decided?",
    "options": [
      "Only the root headers export is consulted",
      "Headers exports cannot set Cache-Control",
      "All exports run in the browser",
      "Each route headers export can merge or override loader and action headers, deepest route typically controlling its response"
    ],
    "correctIndex": 3,
    "explanation": "The headers export per route composes the final response headers for its segment.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "What is clientAction for?",
    "options": [
      "Handling a submission in the browser instead of (or before) a server action, for client-only mutations",
      "Replacing loaders for secure data",
      "Building static pages",
      "Setting session cookies"
    ],
    "correctIndex": 0,
    "explanation": "clientAction runs on the client during navigations and must not hold secrets.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "route-modules"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Why should authenticated HTML usually avoid public CDN caching even with a logged-in shell?",
    "options": [
      "CDNs cannot cache HTML at all",
      "Authentication forbids caching universally",
      "Personalized data in shared caches can leak across users if headers or keys are wrong",
      "Sessions expire in caches"
    ],
    "correctIndex": 2,
    "explanation": "Private or no-store headers protect per-user responses from shared caches.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Given ErrorBoundary code: if (isRouteErrorResponse(error)) return <p>{error.status} {error.statusText}</p>; return <p>Unexpected</p>; and a thrown Response 404, output is what?",
    "options": [
      "Unexpected for every error",
      "404 Not Found (status lines from the thrown Response)",
      "The error object printed raw",
      "A redirect to home"
    ],
    "correctIndex": 1,
    "explanation": "isRouteErrorResponse narrows the thrown Response so status UI renders.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Given export function headers({ loaderHeaders }) { return { \"Cache-Control\": loaderHeaders.get(\"Cache-Control\") ?? \"public, max-age=60\" }; } with no loader cache header, document gets what?",
    "options": [
      "Cache-Control public, max-age=60",
      "No header because loader set none",
      "Private by default",
      "max-age=0 forced"
    ],
    "correctIndex": 0,
    "explanation": "The fallback in the headers export supplies the public cache directive.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Given parent meta title \"Shop\" and child meta title \"Shoes\", the rendered title is what?",
    "options": [
      "Shop because root wins",
      "Both titles concatenated",
      "Shoes",
      "No title when nested"
    ],
    "correctIndex": 2,
    "explanation": "Deeper route meta overrides duplicates such as title.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Given a loader returning data(rows, { headers: { \"Cache-Control\": \"public, max-age=30\" } }) and a headers export that forwards it, a CDN may do what?",
    "options": [
      "Re-run the loader per visitor regardless",
      "Cache the data/document response for 30 seconds according to the header",
      "Store it in a session cookie",
      "Convert it to an action"
    ],
    "correctIndex": 1,
    "explanation": "Forwarded cache headers let shared caches reuse the response within max-age.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Given a session storage: const [session, commit] = await storage.getSession(req.headers.get(\"Cookie\")); session.set(\"userId\", id); return redirect(\"/\", { headers: { \"Set-Cookie\": await commit(session) } }); What persists?",
    "options": [
      "The userId only in server memory",
      "A password cookie",
      "Nothing until localStorage writes",
      "The userId in the updated session cookie sent to the browser"
    ],
    "correctIndex": 3,
    "explanation": "Committing the mutated session emits Set-Cookie so later requests carry it.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Given loader code destructuring a deferred promise: const data = { item: slowPromise }; return data; and a component using <Await resolve={data.item}>. Before resolve, fallback shows; after, what renders?",
    "options": [
      "The promise object itself as text",
      "The resolved item value inside Await children",
      "A loader rerun",
      "An ErrorBoundary"
    ],
    "correctIndex": 1,
    "explanation": "Await unwraps the deferred promise value for rendering once resolved.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Given an action handling uploads: const file = formData.get(\"doc\"); if (!file || typeof file === \"string\") return data({ error: \"Choose a file\" }, { status: 400 }); with no file, user sees what?",
    "options": [
      "An ErrorBoundary",
      "A created empty document",
      "A redirect with success",
      "The form with the returned error, status 400"
    ],
    "correctIndex": 3,
    "explanation": "Missing file validation returns inline error data rather than throwing.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Given a loader with auth: const user = await getUser(request); if (!user) throw redirect(\"/login?from=/admin\"); unauthenticated /admin request ends where?",
    "options": [
      "/login with from=/admin preserved for post-login redirect",
      "Admin page with empty user",
      "A 403 boundary always",
      "Home without return path"
    ],
    "correctIndex": 0,
    "explanation": "Guard loaders redirect unauthenticated users while preserving intent.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Given an action updating a post owned by another user, code checks post.ownerId !== sessionUserId and throws 403. Result is what?",
    "options": [
      "The update succeeds because id was valid",
      "A field error returns inline",
      "No update occurs and the 403 boundary renders",
      "The owner silently changes"
    ],
    "correctIndex": 2,
    "explanation": "Ownership authorization in the action blocks cross-user mutation.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Given headers: { \"Set-Cookie\": await cookie.serialize(value, { httpOnly: true, secure: true, sameSite: \"lax\", path: \"/\" }) }, the resulting cookie is what?",
    "options": [
      "Readable by page JS on HTTP",
      "Stored in localStorage",
      "Sent to every domain",
      "HttpOnly, HTTPS-only, Lax cookie scoped to the site root path"
    ],
    "correctIndex": 3,
    "explanation": "The options serialize the hardened cookie attributes.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Given a public sitemap resource loader returning an XML Response, the best cache posture is what?",
    "options": [
      "Public long-ish cache headers reflecting update frequency",
      "Private no-store always",
      "Session cookie required",
      "Action data pattern"
    ],
    "correctIndex": 0,
    "explanation": "Public generated documents benefit from shared caching.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Given Route.ComponentProps typing: function Page({ loaderData }: Route.ComponentProps) { return <p>{loaderData.count}</p>; } and loader returns { count: \"3\" } as string, rendering shows what?",
    "options": [
      "A runtime type error in production",
      "Number 3 after automatic conversion",
      "The string 3, and count is typed as string not number",
      "undefined because types convert"
    ],
    "correctIndex": 2,
    "explanation": "Generated types reflect the loader return; the string renders as text.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Given const data = useLoaderData<typeof loader>(); and loader returns { user: { id: 1 } }, data.user.id is typed as what?",
    "options": [
      "any automatically",
      "number (inferred from the loader return)",
      "string because URL ids are strings",
      "unknown requiring cast"
    ],
    "correctIndex": 1,
    "explanation": "The generic infers the exact loader return shape.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Given an optimistic comment list using fetcher.formData while state is submitting, and the action rejects the comment, after revalidation the list shows what?",
    "options": [
      "Server comments without the rejected optimistic comment",
      "The rejected comment forever",
      "An empty page",
      "The boundary error always"
    ],
    "correctIndex": 0,
    "explanation": "Revalidation reconciles optimistic UI with authoritative data on failure.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Given a logout Form posting to /logout whose action destroys the session and redirects to /, after submit the user is what?",
    "options": [
      "Still logged in until browser restarts",
      "Redirected to login error",
      "Unauthenticated on the public home page with an expired session cookie",
      "Able to access /admin from cache"
    ],
    "correctIndex": 2,
    "explanation": "Destroying and committing the session ends auth for subsequent requests.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Given a root ErrorBoundary rendering only <p>Oops</p> without html/head, sibling root errors still produce what?",
    "options": [
      "Perfect valid HTML automatically",
      "Invalid document structure because the root boundary replaces the shell",
      "A loader data fallback",
      "Automatic Meta insertion"
    ],
    "correctIndex": 1,
    "explanation": "Root boundaries must render the complete document shell themselves.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Given a deployment adapter build imported by a platform server entry, its job at request time is what?",
    "options": [
      "Render components at deploy time only",
      "Store uploads automatically",
      "Compile TypeScript routes",
      "Serve the framework handler build for document and data requests on that platform"
    ],
    "correctIndex": 3,
    "explanation": "Adapters plug the framework build into platform servers.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Given an asset URL /assets/app-abc123.js with Cache-Control public, max-age=31536000, immutable, repeat visits do what?",
    "options": [
      "Refetch every navigation",
      "Reuse the cached asset without revalidation until expiry or a new hashed URL",
      "Run an action",
      "Expire the session"
    ],
    "correctIndex": 1,
    "explanation": "Fingerprinted assets are safe to cache immutably.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Given a loader checking request.signal aborted before a long query and throwing when aborted, navigation away results in what?",
    "options": [
      "Both pages render merged",
      "The old page stays due to the query",
      "A 500 boundary always",
      "The stale loader work stops and the newer route data wins"
    ],
    "correctIndex": 3,
    "explanation": "Cancellation discards superseded navigation work cleanly.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Given meta() returning [{ title: \"Post\" }, { name: \"description\", content: desc }] and root <Meta />, the head contains what?",
    "options": [
      "Title Post and a description meta with desc content",
      "Only HTTP headers",
      "A form field named description",
      "Nothing until hydration"
    ],
    "correctIndex": 0,
    "explanation": "Meta descriptors become head tags via the Meta component.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Given cookie session data containing a password because the app stored it there, the security issue is what?",
    "options": [
      "Passwords in cookies are encrypted automatically",
      "Signed cookies hide values by default",
      "Anyone with the cookie value can read the embedded password data client-side",
      "Browsers cannot read their own cookies"
    ],
    "correctIndex": 2,
    "explanation": "Cookie session values are visible to the client; never store secrets there.",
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
    "question": "Given an upload action streaming a File to object storage with a size cap and returning data({ url }) on success, the form component uses what for feedback?",
    "options": [
      "The pending File object as a URL",
      "Document.cookie",
      "Path params",
      "Action data or revalidated loader metadata with the stored url"
    ],
    "correctIndex": 3,
    "explanation": "Successful upload feedback comes from returned or revalidated data.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Given a loader throwing redirect(\"/login\") but the visitor is a fetcher.load caller, the fetcher typically ends with what?",
    "options": [
      "Following navigation to /login rather than data payload in fetcher.data",
      "fetcher.data set to a Response",
      "Idle unchanged",
      "ErrorBoundary text 302 only"
    ],
    "correctIndex": 0,
    "explanation": "Loader redirects are followed in the data protocol for fetchers too.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "fetchers"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Given headers export merging: return new Headers(loaderHeaders); merged.set(\"X-Frame-Options\", \"DENY\"); document responses gain what?",
    "options": [
      "Only DENY and nothing else",
      "A meta tag",
      "Loader headers plus X-Frame-Options DENY",
      "A cookie"
    ],
    "correctIndex": 2,
    "explanation": "The headers export composes final response headers.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Given a personalized /settings loader with no cache headers on a CDN deployment, a risky outcome is what?",
    "options": [
      "CDNs always detect personalization",
      "Shared caches might store personalized HTML unless private/no-store headers are set",
      "Private data is encrypted by headers alone",
      "Routers add private defaults automatically"
    ],
    "correctIndex": 1,
    "explanation": "Personalized responses need explicit private caching directives.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Given streaming code awaiting fastData but returning slowData deferred, initial HTML contains what?",
    "options": [
      "The fast content shell while slowData streams in later",
      "Nothing until slowData resolves",
      "Only an error boundary",
      "The slow promise serialized as text"
    ],
    "correctIndex": 0,
    "explanation": "Deferring slow data allows progressive rendering.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Given component code accessing loaderData.items without optional chaining where the loader may return data() error shape on 400 via a fetcher, the safe pattern is what?",
    "options": [
      "Assume both shapes are identical",
      "Read from useLoaderData for fetcher data",
      "Branch on fetcher/action state and shapes explicitly; do not assume loader shape for mutation results",
      "Cast everything to any"
    ],
    "correctIndex": 2,
    "explanation": "Fetcher and action payloads have separate types and lifecycle from loader data.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "fetchers"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Given a login action setting session userId then commitSession in a redirect to /dashboard, the next loader request to /dashboard reads user from what?",
    "options": [
      "A global server variable",
      "The cookie committed by the login redirect response",
      "localStorage written by the action",
      "The original POST body forever"
    ],
    "correctIndex": 1,
    "explanation": "The committed cookie travels with subsequent requests for session reads.",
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
    "question": "Given asset serving under a project subpath with base ./ in Vite config, built asset tags reference what kind of URLs?",
    "options": [
      "Absolute root URLs that break under subpaths",
      "Only CDN URLs",
      "Route loader URLs",
      "Relative asset URLs that resolve under the served subpath"
    ],
    "correctIndex": 3,
    "explanation": "Relative bases keep project-site assets loading from nested paths.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Given an action using argon2.verify(storedHash, password) false for login, the action should return what?",
    "options": [
      "Stored hash details to the client",
      "A generic invalid-credentials error as action data, kind to attacker feedback",
      "A 500 boundary always",
      "A session with userId unset"
    ],
    "correctIndex": 1,
    "explanation": "Failed credential checks return uniform inline errors without leaking account details.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Given file input accept=\"image/png\" only in the browser, a malicious client can still submit what?",
    "options": [
      "Only PNG files by enforcement",
      "Nothing outside accept list",
      "Encrypted files automatically",
      "Any file type, because accept is only a picker hint the server must revalidate"
    ],
    "correctIndex": 3,
    "explanation": "Server action validation is the real file-type boundary.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Given a headers export on only a child route setting Cache-Control, matched child document responses get what?",
    "options": [
      "The child-contributed header merged according to headers logic",
      "Headers ignored for children",
      "Only root headers ever apply",
      "A cookie instead"
    ],
    "correctIndex": 0,
    "explanation": "Matched route headers exports participate in the final response.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Given useFetcher().data typed via useFetcher<typeof action>() pattern equivalents, the value is what?",
    "options": [
      "Loader data of the current page",
      "Any object requiring casts",
      "Inferred action return data for that fetcher",
      "Navigation state"
    ],
    "correctIndex": 2,
    "explanation": "Typed fetchers infer payloads from the target action or loader generics.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "fetchers"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Given a deferred loader promise rejecting later inside Await with a sibling ErrorBoundary, the failure renders what?",
    "options": [
      "The whole document 500 always",
      "Silent empty content guaranteed",
      "Automatic retry forever",
      "The nearest ErrorBoundary fallback for the rejected promise"
    ],
    "correctIndex": 3,
    "explanation": "Streaming failures bubble to boundaries like other thrown errors.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Given an edit action load-then-check-owner pattern where the record is missing, throwing 404 yields what UX?",
    "options": [
      "Nearest ErrorBoundary with 404 status",
      "Inline form error Required",
      "Redirect to list automatically",
      "Empty form success"
    ],
    "correctIndex": 0,
    "explanation": "Missing resources in loaders/actions map to 404 boundaries.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Given a session cookie with SameSite=Strict, a cross-site top-level POST form bearing that cookie results in what?",
    "options": [
      "Cookie always sent regardless",
      "JS can read it",
      "The cookie is withheld, so the session appears absent to the action",
      "Login succeeds from referrer"
    ],
    "correctIndex": 2,
    "explanation": "Strict SameSite withholds cookies on cross-site requests.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Given public loader data with stale-while-revalidate headers, after max-age expires a visitor receives what first?",
    "options": [
      "A forced wait for origin",
      "Cached content immediately while a background refresh updates the cache",
      "An error page",
      "No content until action"
    ],
    "correctIndex": 1,
    "explanation": "SWR serves stale fast then revalidates in background.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Given an adapter entry calling createRequestHandler(build, \"production\") for a Node server, its role is what?",
    "options": [
      "Bind platform HTTP requests to the framework build handler",
      "Define routes",
      "Render React trees directly",
      "Store sessions in memory by necessity"
    ],
    "correctIndex": 0,
    "explanation": "Handlers connect runtimes to framework rendering and data handling.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Given loader code: const user = await db.user.findUnique({ where: { id: Number(params.id) } }); URL id 12x becomes what inside Number()?",
    "options": [
      "12",
      "12x parsed as hex",
      "NaN, which the loader should validate before querying",
      "undefined automatically converted to 0"
    ],
    "correctIndex": 2,
    "explanation": "Number of a non-numeric string is NaN and must be guarded.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Given a comment form optimistic via navigation.formData, after redirect to the same page post-action, the list shows what?",
    "options": [
      "Pending FormData permanently",
      "Fresh server comments from revalidated loader data",
      "An empty list until manual refresh",
      "Only the action return string"
    ],
    "correctIndex": 1,
    "explanation": "Redirect plus revalidation replaces optimistic placeholders with server data.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Given meta merging where a leaf returns no title but parent sets \"Docs\", the document title is what?",
    "options": [
      "Empty because leaf omitted it",
      "404 title forced",
      "Both titles as separate tags guaranteed",
      "Docs from the parent meta"
    ],
    "correctIndex": 3,
    "explanation": "Unset descriptors inherit from ancestors in the matched branch.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Given a loader returning a Response with Set-Cookie from commitSession manually, subsequent browser requests include what?",
    "options": [
      "Only action cookies persist",
      "That session cookie for server session reads",
      "Cookies set by loaders are ignored",
      "The response body as cookie"
    ],
    "correctIndex": 1,
    "explanation": "Loader responses can set cookies that the browser sends subsequently.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "loaders"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Given an action storing an upload and returning redirect(\"/files/9\"), the files page loader then provides what?",
    "options": [
      "The multipart File object directly",
      "The submitted FormData entries",
      "Object storage credentials",
      "The stored file metadata from the database keyed by the new resource"
    ],
    "correctIndex": 3,
    "explanation": "Post-redirect loaders supply authoritative resource data.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Given TypeScript code loaderData.user.name where loader returns { user: null } for guests, the inferred type requires what?",
    "options": [
      "Null handling for user before accessing name",
      "Automatic undefined conversion",
      "Runtime crash prevention by types",
      "Non-null assertion is unnecessary"
    ],
    "correctIndex": 0,
    "explanation": "Generated types surface nullable fields so components must guard them.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Given a cache header Cache-Control: private, max-age=60 on a dashboard, shared CDN behavior is what?",
    "options": [
      "All users share one cached dashboard",
      "CDN ignores private always",
      "It must not store the shared response for other users, though the browser may cache privately",
      "Origin must revalidate per visitor at CDN only"
    ],
    "correctIndex": 2,
    "explanation": "Private directives prevent shared-cache storage of personalized responses.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Given two deferred promises in one loader and only one Await boundary wrapping both fields, slow field delays what?",
    "options": [
      "The whole document equally",
      "Nothing; both stream separately automatically",
      "Only headers",
      "That entire Await region, not necessarily the rest of the page"
    ],
    "correctIndex": 3,
    "explanation": "Boundary granularity controls streaming granularity.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Given a fetcher deleting via optimistic removal and action succeeding, after idle the row is gone because what?",
    "options": [
      "Revalidated loader data no longer includes the deleted record",
      "Client memorized the deletion permanently",
      "fetcher.data deleted it from db",
      "CSS hides stale rows server-side"
    ],
    "correctIndex": 0,
    "explanation": "Authoritative revalidation removes the record from rendered data.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Given a login redirect preserving ?from=/settings and post-login code reading it from action request URL searchParams, where does from live?",
    "options": [
      "In a cookie automatically",
      "In loader params",
      "In the login page URL query the action can parse from request.url",
      "In hidden fields only"
    ],
    "correctIndex": 2,
    "explanation": "Server actions parse the current request URL searchParams for return targets.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Given deployment preset output served by a platform that requires a fetch handler export, framework mode provides what?",
    "options": [
      "Only Node http servers forever",
      "A request handler compatible with web-standard fetch-style platforms via its adapter",
      "Static HTML only",
      "A database connection"
    ],
    "correctIndex": 1,
    "explanation": "Adapters target each runtime while core handling stays web-standard.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Given an ErrorBoundary receiving an unexpected Error with a stack in production, best practice output is what?",
    "options": [
      "A generic message without stack traces or internal details",
      "Full stack trace for debugging users",
      "Raw error object JSON",
      "Database query details"
    ],
    "correctIndex": 0,
    "explanation": "Production boundaries hide internals while logging server-side.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "deployment"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "In React Router v7, what is framework mode compared with the older standalone Remix framework?",
    "options": [
      "The successor framework integrated into React Router, combining routing, SSR, loaders, actions and route modules in one tool",
      "A separate router library with no server rendering",
      "A build-time static site generator with no runtime routes",
      "A CSS framework for server components only"
    ],
    "correctIndex": 0,
    "explanation": "Framework mode reunites the Remix-style data and rendering model with React Router, so route modules can run loaders and actions on the server.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "What document shell must the root route module provide in framework mode?",
    "options": [
      "Only an Outlet inside a fragment, with the browser inventing the rest",
      "The full <html>, <head> and <body> structure containing Meta, Links, Outlet and Scripts",
      "Only the failing page component and a redirect",
      "A JSON object describing the route tree"
    ],
    "correctIndex": 1,
    "explanation": "The root replaces the document, so it must render the HTML shell and the framework components that emit head tags, nested content and scripts.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "nested-routes"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What is clientLoader.hydrate used for in a route module?",
    "options": [
      "It forces the server loader to run twice on every request",
      "It dehydrates cookies into localStorage",
      "It marks a loader as a server action",
      "It runs on the client after hydration to optionally (re)load clientLoader data before the component renders, instead of using SSR loader data"
    ],
    "correctIndex": 3,
    "explanation": "clientLoader.hydrate lets a client-only loader finish or replace its data during hydration while HydrationFallback covers the initial client render.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "What is clientAction for in framework mode?",
    "options": [
      "Running a database transaction on the server",
      "Handling a POST entirely in the browser for a route, such as a client-only or SPA-mode mutation",
      "Uploading files directly to server disk",
      "Creating a redirect response from a loader"
    ],
    "correctIndex": 1,
    "explanation": "clientAction is the client counterpart of action for routes that mutate without a server action call.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "route-modules"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "What problem does single fetch address for framework-mode data requests?",
    "options": [
      "It replaces HTTP caching with in-memory component state",
      "It removes the need for any loader to validate params",
      "It forces every page to be prerendered at build time",
      "It reduces extra .data round trips by combining matched loader/action data needed for a navigation into fewer requests"
    ],
    "correctIndex": 3,
    "explanation": "Single fetch batches the data requests for a navigation, so nested matched routes do not each need a separate round trip.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What does useBlocker let a component do in React Router framework mode?",
    "options": [
      "Block all loaders until a promise resolves",
      "Block a navigation while the blocker condition is true, for example when a form has unsaved changes",
      "Filter blocked routes out of the route tree",
      "Prevent a Form from being rendered without JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "useBlocker intercepts navigation attempts and exposes a proceed/reset choice when its condition holds.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Why does a framework Form still submit successfully when JavaScript is disabled?",
    "options": [
      "Because loaders run entirely in the HTML parser",
      "Because it is a real HTML form whose submission reaches the action, after which the framework progressively enhances the interaction when JS loads",
      "Because the browser synthesizes action data without a request",
      "Because Forms fall back to localStorage storage"
    ],
    "correctIndex": 1,
    "explanation": "Progressive enhancement means the native form POST works without JS; with JS the router intercepts it for client-side transitions.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "What do the fetcher states submitting, loading and idle mean for a POST fetcher?",
    "options": [
      "Submitting sends the mutation, loading revalidates/in-flight data loading after it returns, and idle means the fetcher is finished",
      "Idle means an error boundary must render",
      "All three mean the fetcher is still rendering the route component",
      "Submitting only loads GET data and loading only sends POSTs"
    ],
    "correctIndex": 0,
    "explanation": "The middle loading phase after a fetcher POST signals revalidation of affected loaders before returning to idle.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "How does the framework treat an error thrown while a component renders, compared with a loader?",
    "options": [
      "Neither kind can be caught by route ErrorBoundary exports",
      "Loader errors are logged, but rendering errors become redirects",
      "Both bubble to the nearest ErrorBoundary in the matched branch, with rendering errors caught by that boundary too",
      "Rendering errors always crash the document and bypass boundaries"
    ],
    "correctIndex": 2,
    "explanation": "ErrorBoundary exports form the error handling for loaders, actions and rendering within their route subtree.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "When several matched routes export headers(), how is the document response header set formed?",
    "options": [
      "Headers are combined only from routes that have no loaders",
      "Their results are merged down the branch, with deeper routes able to set or override headers for the document response",
      "Every headers() result is sent as a separate HTTP response",
      "Only the root headers() result is ever sent"
    ],
    "correctIndex": 1,
    "explanation": "The headers export receives ancestor loader/action headers and contributes to one merged document header set.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What is the main difference between cookie session storage and a server-side session store?",
    "options": [
      "Cookie storage encrypts data so it can hold unlimited megabyte payloads",
      "Cookie storage keeps signed session data in the cookie itself, while a server store keeps only an id in the cookie and the data on the server",
      "Server storage never uses a cookie at all",
      "Cookie storage sends the session password to every API"
    ],
    "correctIndex": 1,
    "explanation": "createCookieSessionStorage signs the serialized data into the cookie, so it is client-readable and size-limited, unlike a server-backed store.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Why should the same secret not be reused casually across unrelated cookie signing purposes?",
    "options": [
      "Browsers reject cookies whose secret is unique",
      "Secrets are ignored once a cookie is marked httpOnly",
      "A leaked or forged value for one purpose could be replayed for another, so secrets should be scoped and rotatable per purpose",
      "Sharing a secret makes cookies smaller"
    ],
    "correctIndex": 2,
    "explanation": "Signing secrets provide integrity for that cookie; scoping and rotating them limits blast radius if one is compromised.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "What is the distinction between authentication and authorization in a framework app?",
    "options": [
      "They are interchangeable names for checking a password",
      "Authorization is a client-side hiding of buttons only",
      "Authentication proves who the user is, while authorization decides whether that user may perform the requested action on the resource",
      "Authentication decides cache headers"
    ],
    "correctIndex": 2,
    "explanation": "Loaders and actions first establish identity, then enforce ownership or role checks on the specific resource.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What does parseMultipartFormData do for a file upload in an action?",
    "options": [
      "It renders file previews in the browser",
      "It parses the multipart request body and invokes an upload handler for each file part, collecting entries for the action",
      "It compresses files before they reach the Form",
      "It converts a JSON body into a session cookie"
    ],
    "correctIndex": 1,
    "explanation": "The framework upload helper consumes multipart form data and hands File parts to a handler such as a memory or disk handler.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Why must authenticated loader responses normally avoid shared-cache directives such as public even when the HTML shell looks generic?",
    "options": [
      "CDNs reject any response containing a cookie header",
      "A shared cache could store and replay personalized data to a different user if headers or keys are wrong",
      "Authenticated pages cannot use HTTP at all",
      "Public caching disables loaders entirely"
    ],
    "correctIndex": 1,
    "explanation": "Personalized HTML and data should use private or no-store styling so shared caches do not leak one user's response to another.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "What user-visible benefit does streaming SSR have over waiting for every loader promise?",
    "options": [
      "Fast content can be flushed first while slower sections show fallbacks, improving time to first meaningful paint",
      "It forces browsers to cache the whole document",
      "It guarantees all data arrives bundled in one chunk",
      "It removes the need for ErrorBoundary fallbacks"
    ],
    "correctIndex": 0,
    "explanation": "Deferred promises let the server flush the shell and fast data early, then stream slow sections into Suspense boundaries.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What do the react-router build and typegen commands contribute in framework mode?",
    "options": [
      "typegen replaces runtime validation of params",
      "build writes end-user passwords into the bundle",
      "build compiles CSS only and never server code",
      "build produces the client and server bundles for deployment, while typegen generates route types used by TypeScript"
    ],
    "correctIndex": 3,
    "explanation": "The CLI build emits deployable assets and the typegen step keeps generated +types in sync with the route config.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "typescript"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "How does href() help in framework mode instead of hand-writing a path string?",
    "options": [
      "It bypasses route matching for unknown paths",
      "It builds a path from a registered route config entry and its params with type checking against the configured routes",
      "It encrypts the URL before navigation",
      "It fetches the route HTML and returns it as a string"
    ],
    "correctIndex": 1,
    "explanation": "The typed href helper constructs links from route definitions so paths and params stay aligned with the config.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "What happens to server-only imports used inside a loader or action when the route component renders on the client?",
    "options": [
      "They are copied into a visible client script tag",
      "They execute again in the browser with window access",
      "They are sent as meta tags for debugging",
      "The framework strips server-only loader/action code from the client bundle, so secrets there are not shipped to the browser"
    ],
    "correctIndex": 3,
    "explanation": "Loaders and actions run on the server; the client bundle contains their data contract, not their server implementation.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "In SPA mode (ssr disabled), where do loaders normally run?",
    "options": [
      "In the service worker cache only",
      "On the client through clientLoader or fetched data, because there is no server rendering request to run server loaders for the shell",
      "In a build-time static generator only",
      "Inside every Link component on hover"
    ],
    "correctIndex": 1,
    "explanation": "Without SSR there is no server document request, so data loading shifts to the client side of the framework.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "data-loading"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What is the server entry responsible for in a framework deployment?",
    "options": [
      "Declaring every Link target in JSX",
      "Rendering HydrationFallback components",
      "Storing session data in cookies",
      "Creating the request handler from the built framework app and supplying platform context such as environment values to loaders and actions"
    ],
    "correctIndex": 3,
    "explanation": "entry.server wires the built app to the platform server and passes context into the framework request handling.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "How should a loader use the request AbortSignal with an external fetch?",
    "options": [
      "Ignore it, because fetches can never be cancelled",
      "Pass request.signal to fetch so navigating away or cancelling can abort the downstream request instead of wasting server work",
      "Use it as the response status code",
      "Pass document.cookie as the signal"
    ],
    "correctIndex": 1,
    "explanation": "Forwarding the signal propagates cancellation from the browser navigation to upstream fetches started by the loader.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What is a reason to redirect after a successful POST action instead of returning the created data inline?",
    "options": [
      "Browser back buttons cannot handle inline action data",
      "Redirects are the only way to return data() from an action",
      "The POST-redirect-GET pattern makes a refresh safe and shows the new canonical URL rather than resubmitting the mutation",
      "Returning data would leak the new resource id"
    ],
    "correctIndex": 2,
    "explanation": "Redirecting after creation avoids duplicate POSTs on refresh and lands the user on the resource page.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "How can shouldRevalidate distinguish a POST from a plain navigation?",
    "options": [
      "It receives information including formMethod and formAction for action-driven revalidations, alongside currentUrl and nextUrl",
      "It only receives the new route id",
      "It must inspect window.location directly",
      "It receives the component props of the page"
    ],
    "correctIndex": 0,
    "explanation": "shouldRevalidate arguments describe what triggered the possible rerun, so a loader can revalidate only after relevant mutations.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "How does an action reliably tell a text field apart from an uploaded file in FormData?",
    "options": [
      "By URL-decoding the multipart boundary",
      "By reading document.querySelector values",
      "By checking the field name suffix only",
      "By checking the value type: text inputs yield strings, while file inputs yield File (or Blob) entries"
    ],
    "correctIndex": 3,
    "explanation": "FormData.get returns a string for ordinary fields and a File for file inputs, which actions validate explicitly.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "file-uploads"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "When do two useFetcher instances share state and when is each independent?",
    "options": [
      "Fetchers share state only after a Form submits",
      "A fetcher key merges two different actions into one",
      "Separate calls are independent by default, while fetcher instances created with the same key share one fetcher state",
      "All fetchers on a page always share one state"
    ],
    "correctIndex": 2,
    "explanation": "useFetcher({ key }) coordinates multiple components around the same fetcher, whereas distinct keys keep submissions independent.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "optimistic-ui"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "What must optimistic UI do when the server action ultimately rejects the pending change?",
    "options": [
      "Redirect to a login page automatically",
      "Roll back to server-confirmed data after revalidation or error handling, replacing the temporary optimistic value",
      "Keep showing the rejected value because the user saw it first",
      "Store the optimistic value in a cookie"
    ],
    "correctIndex": 1,
    "explanation": "Optimistic rendering is provisional; the action result and revalidated loader data are the source of truth when they settle.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "What is the difference between HydrationFallback and ErrorBoundary in a route module?",
    "options": [
      "ErrorBoundary is only shown before hydration completes",
      "HydrationFallback catches loader errors from the server",
      "HydrationFallback renders while client-only loading hydrates, whereas ErrorBoundary renders when the route throws",
      "They are two names for the same component"
    ],
    "correctIndex": 2,
    "explanation": "One covers pending client initialization and the other covers failures, so they appear under different conditions.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "What kinds of descriptors can a route meta export contribute besides title?",
    "options": [
      "Only cookie values",
      "Only JavaScript bundle filenames",
      "Meta tags, Open Graph properties, links and scripts collected for the document head",
      "Only HTTP response status codes"
    ],
    "correctIndex": 2,
    "explanation": "meta() returns descriptors that the root Meta component renders as head elements such as title and og tags.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Why do session cookies commonly carry an expiry (maxAge or expires)?",
    "options": [
      "Expiry encrypts the session data",
      "Expiry is required for the cookie to be signed",
      "Expiry makes the cookie visible to JavaScript",
      "So the browser stops sending the session after the intended lifetime and stale sessions do not live indefinitely"
    ],
    "correctIndex": 3,
    "explanation": "Session lifetime attributes bound how long a credential cookie is presented, complementing server-side invalidation at logout.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Why rotate or regenerate a session after login or privilege change?",
    "options": [
      "To prevent a pre-login (possibly fixated) session id from remaining valid for the now-authenticated user",
      "To make the cookie store larger",
      "To change the user's password hash",
      "To force every loader to revalidate"
    ],
    "correctIndex": 0,
    "explanation": "Issuing a fresh session id at authentication removes fixation risk tied to the anonymous session.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Why is validating an upload's extension alone insufficient on the server?",
    "options": [
      "Browsers always rewrite untrusted extensions",
      "The framework rewrites every upload to PNG automatically",
      "Filenames and declared content types are client-supplied; the server should also enforce size and inspect/accept content safely before storage or serving",
      "Extensions determine the HTTP cache headers"
    ],
    "correctIndex": 2,
    "explanation": "Accept attributes and extensions are hints only, so server validation must not trust them for safety decisions.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What does a Vary: Cookie header signal on a cacheable response?",
    "options": [
      "That the response must never be cached",
      "That the response sets a new cookie value",
      "That loaders should ignore cookies",
      "That the stored response may differ by Cookie request header, so caches must key variants instead of replaying one variant blindly"
    ],
    "correctIndex": 3,
    "explanation": "Vary tells shared caches that Cookie is part of the cache key dimension for such responses.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "cookies"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What is the tradeoff of streaming a document response in framework mode?",
    "options": [
      "Users see the shell and fast sections sooner, but slow sections may show fallbacks longer and late errors surface in boundaries",
      "Streaming makes the response impossible to cache publicly",
      "Streaming disables SSR for the whole page",
      "Streaming forces all loaders to run on the client"
    ],
    "correctIndex": 0,
    "explanation": "Progressive flushing improves perceived speed while deferring slow data, at the cost of placeholder UI.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "How do platform adapters differ between a Node server and an edge/fetch platform adapter?",
    "options": [
      "Fetch adapters never receive environment context",
      "Node adapters adapt Node requests to the framework handler, while fetch-based adapters expose a web-standard fetch handler for the platform runtime",
      "Node adapters render React components instead of the framework",
      "Both store sessions in the same cookie"
    ],
    "correctIndex": 1,
    "explanation": "The built framework handler is hosted through an adapter appropriate to the target runtime's request model.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Why does typegen output need regeneration when routes change?",
    "options": [
      "Regeneration encrypts loader data",
      "Generated types describe the current route tree, params and loader/action contracts; stale types no longer match the config",
      "Typegen creates the session store",
      "Generated types are sent to browsers as runtime validators"
    ],
    "correctIndex": 1,
    "explanation": "Running the dev/build typegen step keeps +types aligned with routes.ts after route changes.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "route-modules"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "How does ScrollRestoration's getKey customize scroll positions?",
    "options": [
      "It chooses the storage key for a location, commonly by pathname so different pages restore independently of history entries",
      "It disables scrolling entirely",
      "It generates a random scroll offset",
      "It sets the Cache-Control header"
    ],
    "correctIndex": 0,
    "explanation": "A custom getKey function maps locations to restoration keys when pathname-based keys are insufficient.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "What makes a splat route rank below static and dynamic segments in matching?",
    "options": [
      "A splat matches the broadest remainder of a path, so more specific segments are preferred when several routes could match",
      "Splats never match remaining segments",
      "Static routes are excluded when a splat exists",
      "Splats are matched only after a fixed timeout"
    ],
    "correctIndex": 0,
    "explanation": "Ranking prefers the most specific match; the catch-all splat is the least specific fallback.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "When is Outlet context preferable to useRouteLoaderData for passing parent data to a deeply nested child?",
    "options": [
      "Outlet context replaces the child's own loader",
      "Outlet context is for values a layout already renders, while useRouteLoaderData reads a specific ancestor loader by route id from anywhere",
      "Outlet context transfers server secrets to the client",
      "useRouteLoaderData only works in the root component"
    ],
    "correctIndex": 1,
    "explanation": "Both pass data down, but one is render-time context from a layout and the other is typed loader data addressed by route id.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "What does the Scripts component emit in the root route?",
    "options": [
      "Set-Cookie headers for sessions",
      "Meta title tags for the current page",
      "Navigation link elements for every route",
      "The script tags needed to hydrate the framework app and load its client bundles"
    ],
    "correctIndex": 3,
    "explanation": "Scripts renders the framework's client entry scripts so the server-rendered document hydrates.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "meta-and-headers"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "What server value does framework context usually carry into loaders in an adapter-hosted app?",
    "options": [
      "The browser's localStorage contents",
      "The component props of the root route",
      "A generated TypeScript type object",
      "Platform-specific values from entry.server, such as environment bindings or request context supplied by the host"
    ],
    "correctIndex": 3,
    "explanation": "Context is the server-defined channel for host values like Cloudflare env or Node server options.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "What does returning data(payload, { status: 400 }) from an action communicate differently from throwing a 400 Response?",
    "options": [
      "Both always fill useActionData identically",
      "Throwing sends the payload to the action's component",
      "Returning data always triggers an ErrorBoundary",
      "The returned payload reaches useActionData/fetchers as action data, whereas a thrown response goes to error handling instead"
    ],
    "correctIndex": 3,
    "explanation": "Validation failures are typically returned as data so the form can render field errors without crossing into the boundary.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "How do matched nested loaders avoid a sequential waterfall on navigation?",
    "options": [
      "The framework starts matched loaders in parallel and combines their results for the transition",
      "Loaders run only after the previous route unmounts",
      "The parent loader is skipped when a child exists",
      "Each child loader waits for its parent component to mount"
    ],
    "correctIndex": 0,
    "explanation": "Parallel loader execution prevents nesting depth from serializing every data request.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "nested-routes"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Why must a mutation never use a GET framework Form?",
    "options": [
      "Browsers block every GET submission",
      "GET actions cannot read search params",
      "GET requests are meant to be safe and cacheable reads; mutations belong in POST actions so they are not triggered by links, prefetches or crawlers",
      "GET forms cannot contain input fields"
    ],
    "correctIndex": 2,
    "explanation": "Using POST for mutations keeps semantics safe and prevents accidental state changes from retrieval requests.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "How does fetcher.submit serialize a plain object submission?",
    "options": [
      "It encodes the object into the URL query string only",
      "It builds FormData-style entries from the object (handling values such as strings and files) and sends them to the target action like a form post",
      "It stores the object in the session cookie",
      "It sends the object as a JSON body the action must parse as JSON"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.submit with an object mimics form fields, so actions consistently read entries via formData.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "How can React's useOptimistic complement framework optimistic UI patterns?",
    "options": [
      "It makes fetcher.formData unnecessary in every case",
      "It can hold the provisional value while a transition/action is pending and revert automatically when the confirmed value settles",
      "It replaces loaders with local state permanently",
      "It encrypts optimistic values before sending them"
    ],
    "correctIndex": 1,
    "explanation": "Framework pending sources such as fetcher.formData or navigation.formData can be reconciled with a provisional client value.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "loaders"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Which failures can a route ErrorBoundary catch from clientLoader or clientAction?",
    "options": [
      "Errors thrown during client loading or client actions bubble to the nearest boundary like other route errors",
      "Only server loader errors, never client errors",
      "Client failures become redirects automatically",
      "Client errors bypass all boundaries to the browser console"
    ],
    "correctIndex": 0,
    "explanation": "Whether data comes from server or client exports, thrown errors propagate to the closest boundary in the branch.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "What do headers() arguments actionHeaders and loaderHeaders represent?",
    "options": [
      "Request headers sent by the browser only",
      "Generated TypeScript declarations",
      "Headers returned by matched actions and loaders that the route can forward or override in the document response",
      "Component props passed to the root"
    ],
    "correctIndex": 2,
    "explanation": "The headers export merges what loaders and actions set, so document responses can preserve cache or cookie headers.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "actions"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Why is a cookie session unsuitable for large or sensitive payloads?",
    "options": [
      "Cookies are size-limited and, when merely signed, readable by the client, so large or secret data belongs in server storage keyed by an id",
      "Cookies cannot store any string values",
      "Signed cookies are encrypted with the server key",
      "Browsers send cookies only to same-origin fetches"
    ],
    "correctIndex": 0,
    "explanation": "Cookie storage trades server state for a signed cookie carrying data, with capacity and confidentiality limits.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "What does generated Route.ActionArgs typing give an action beyond request?",
    "options": [
      "A client-side session store",
      "Automatic HTML escaping of form fields",
      "Runtime validation of submitted passwords",
      "Typed params for the action's route so accessing action params is checked against the route definition"
    ],
    "correctIndex": 3,
    "explanation": "ActionArgs ties params and request typing to the configured route, complementing the inferred return type.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Given route(\"teams/:teamId\", \"team.tsx\", [index(\"team-home.tsx\")]) and a visit to /teams/9, what renders and what is params.teamId in the index loader?",
    "options": [
      "params.teamId is the number 9 without conversion",
      "The URL 404s because an index route has no segment",
      "Only the parent renders, because index routes have no loader",
      "The index child renders inside the team layout, and params.teamId is \"9\""
    ],
    "correctIndex": 3,
    "explanation": "An index child matches the parent path exactly, and dynamic params are exposed as strings from the URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Given a loader: export function loader({ params }) { return { slug: params.slug }; } for /blog/hello-world, what does the component receive?",
    "options": [
      "loaderData.slug is undefined because loaders cannot read slugs",
      "loaderData.slug is \"hello-world\"",
      "loaderData.slug is /blog/hello-world",
      "loaderData.slug is a number parsed from the slug"
    ],
    "correctIndex": 1,
    "explanation": "The dynamic segment value is passed through params unchanged as a string.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Given: const { isActive, isPending } = ... on a NavLink implemented as className={({isActive,isPending})=>isPending?\"pending\":isActive?\"active\":\"\"} to /settings while navigating to /settings, what class shows during the transition?",
    "options": [
      "No class, because NavLink disables pending styling",
      "The active class only, because pending is never reported",
      "A server-generated class from the loader",
      "The pending class while the navigation is in flight"
    ],
    "correctIndex": 3,
    "explanation": "NavLink's render-prop state distinguishes an in-flight target (pending) from the current location (active).",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Given <Form method=\"get\" action=\"/search\"><input name=\"q\" value=\"rain boots\"/></Form> submitted, what URL is produced?",
    "options": [
      "/search?q=rain+boots (URL-encoded query string)",
      "/search#rain+boots as a fragment only",
      " /search/rain boots as a path segment",
      "A POST to /search with a JSON body"
    ],
    "correctIndex": 0,
    "explanation": "GET form submission serializes named fields into the query string of the action URL.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Given: export function shouldRevalidate({ formAction }) { return formAction === \"/posts\"; } after an action posts to /comments, what happens to this loader?",
    "options": [
      "It re-runs only on the server",
      "It is replaced by the action result in the component",
      "It does not revalidate for that /comments action",
      "It always revalidates because an action ran"
    ],
    "correctIndex": 2,
    "explanation": "formAction lets shouldRevalidate scope revalidation to mutations from a particular route.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Given ErrorBoundary code: if (isRouteErrorResponse(error)) return <p>{error.status}: {error.data?.title}</p>; and a thrown data({title:\"No entry\"},{status:404}), what renders?",
    "options": [
      "A generic stack trace page",
      "The loader component with partial data",
      "404: undefined because error.data is never available",
      "404: No entry"
    ],
    "correctIndex": 3,
    "explanation": "data() thrown responses carry their payload on error.data for the boundary to display.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Given a session cookie signed with createCookieSessionStorage and session.get(\"theme\") where no cookie was sent, what does get return?",
    "options": [
      "null cookie header error thrown by getSession",
      "undefined, because the new empty session has no theme value",
      "The serialized cookie string itself",
      "\"dark\" as a framework default"
    ],
    "correctIndex": 1,
    "explanation": "A missing cookie yields a fresh session; absent keys read as undefined.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Given a loader returning data(post, { status: 200, headers: { \"Cache-Control\": \"private, no-store\" } }) for an owner's draft, a shared CDN should do what?",
    "options": [
      "Not store or replay the response for other users, because private/no-store forbids shared caching",
      "Forward it to every visitor with a browser cookie",
      "Strip the status to 304",
      "Cache it publicly keyed only by URL"
    ],
    "correctIndex": 0,
    "explanation": "Private/no-store cache headers protect personalized loader responses from shared caches.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Given: <Suspense fallback={<p>Loading…</p>}><Await resolve={loaderData.post}>{(post)=><h1>{post.title}</h1>}</Await></Suspense> before the promise resolves, what shows?",
    "options": [
      "The fallback paragraph, then the title when the streamed value arrives",
      "The h1 with an undefined title",
      "A blank page until the whole document finishes",
      "An ErrorBoundary because promises are errors"
    ],
    "correctIndex": 0,
    "explanation": "Await reveals children only after its promise resolves; Suspense shows the fallback meanwhile.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Given a fetcher: const f = useFetcher(); f.submit({title:\"Hi\"},{method:\"post\",action:\"/posts\"}); while f.state===\"submitting\" and after it becomes idle with returned data {id:7}, what does the component see?",
    "options": [
      "f.formData stays {id:7} after idle",
      "f.data is {id:7} during submitting and formData clears only on unmount",
      "The route useActionData receives {id:7} automatically",
      "During submitting f.formData has title Hi; after idle f.data is {id:7}"
    ],
    "correctIndex": 3,
    "explanation": "fetcher.formData is the in-flight submission, while fetcher.data holds the settled action result.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Given <input type=\"hidden\" name=\"role\" value=\"admin\"/> on a signup form where a normal user submits, a secure action must do what?",
    "options": [
      "Reject every form containing hidden inputs",
      "Store role in the session cookie as proof",
      "Ignore the hidden role for authorization and assign the default user role server-side",
      "Trust role=admin because hidden fields are server-set"
    ],
    "correctIndex": 2,
    "explanation": "Hidden fields are still client-controlled on submission, so privilege decisions must be made server-side.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Given elements: items.map(item => { const pending = fetcher.formData?.get(\"id\") === item.id && fetcher.state!==\"idle\"; return <li className={pending?\"deleting\":\"\"}>}), during a delete POST for item 3, which row is marked?",
    "options": [
      "Every row, because fetcher state is page-global styling",
      "Only the row whose id matches the submitted formData id",
      "No row, because formData is unavailable during submitting",
      "The first row always, regardless of id"
    ],
    "correctIndex": 1,
    "explanation": "Matching fetcher.formData against the item id scopes optimistic styling to the affected row.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Given a layout: <Outlet context={{ section: \"Billing\" }} /> and a child reading useOutletContext(), what does the child receive?",
    "options": [
      "undefined because context cannot cross routes",
      "The parent loader data automatically",
      "{ section: \"Billing\" } from the nearest ancestor Outlet context",
      "The child's own loader data instead"
    ],
    "correctIndex": 2,
    "explanation": "Outlet context passes render-time values from a layout to nested children.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "route-modules"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Given a route with only clientLoader (no server loader) and a HydrationFallback, on the first client render before deferred client data is ready, what shows?",
    "options": [
      "The default component with undefined loaderData",
      "An ErrorBoundary because no loader exists",
      "The HydrationFallback UI",
      "A server-rendered component from the clientLoader file"
    ],
    "correctIndex": 2,
    "explanation": "HydrationFallback covers the gap before clientLoader data is available during hydration.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Given: if (isRouteErrorResponse(error) && error.status===400) return <p>{error.data.field} is invalid</p>; for a thrown data({field:\"email\"},{status:400}), output is what?",
    "options": [
      "\"email is invalid\"",
      "The route component with the error payload as loaderData",
      "A 500 stack trace, because 400 is not an error response",
      "A redirect to the form action"
    ],
    "correctIndex": 0,
    "explanation": "Boundaries can branch on both the narrowed status and the thrown data payload.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Given headers({ loaderHeaders }) { const h = new Headers(loaderHeaders); h.set(\"X-Request-Id\", \"abc\"); return h; } on a matched route, document responses gain what?",
    "options": [
      "Loader headers plus X-Request-Id: abc",
      "Only X-Request-Id, because Headers construction discards loader headers",
      "A Set-Cookie header automatically",
      "The request method as a header"
    ],
    "correctIndex": 0,
    "explanation": "Copying loaderHeaders into a new Headers object preserves them while adding new entries.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Given: return redirect(\"/dashboard\", { headers: { \"Set-Cookie\": await commitSession(session, { maxAge: 60*60*24 }) } }) after login, what does the browser send next?",
    "options": [
      "The password used at login",
      "The full session object as a query param",
      "The session cookie until it expires after one day (if still valid)",
      "No cookie, because redirect responses cannot set cookies"
    ],
    "correctIndex": 2,
    "explanation": "commitSession serializes the session into Set-Cookie with the chosen lifetime on the redirect response.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Given createCookie(\"prefs\") and await prefs.parse(request.headers.get(\"Cookie\")) where the cookie header contains prefs=dark, what is returned?",
    "options": [
      "\"dark\", the parsed cookie value",
      "A new cookie to set",
      "The entire Cookie header string",
      "undefined, because parse only works on responses"
    ],
    "correctIndex": 0,
    "explanation": "createCookie pairs serialize (response) with parse (request) for the same named cookie.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Given a protected loader: const user = await getUser(request); if (!user) throw redirect(\"/login?next=/admin\"); for an anonymous /admin request, the result is what?",
    "options": [
      "A redirect to /login?next=/admin",
      "The admin component with user undefined",
      "An ErrorBoundary page with status 401 always",
      "Cached admin HTML for the next visitor"
    ],
    "correctIndex": 0,
    "explanation": "Guarding in the loader before returning data sends anonymous users to login.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Given an upload action: const file = fd.get(\"avatar\"); if (!(file instanceof File)) return data({error:\"Avatar required\"},{status:400}); with no file chosen, useActionData receives what?",
    "options": [
      "undefined, because validation needs a throw",
      "A File entry named avatar",
      "An ErrorBoundary 400 page, because returning data() throws",
      "{ error: \"Avatar required\" } as action data with a 400 response"
    ],
    "correctIndex": 3,
    "explanation": "Returning data() (not throwing) delivers validation errors to the form's action data.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Given a loader: const fast = await getFast(); return { fast, slow: getSlow() }; with <Await resolve={slow}> in Suspense, initial streamed HTML contains what?",
    "options": [
      "Only the slow content, because fast data is deferred",
      "A client redirect to reload the page",
      "Nothing until getSlow resolves, because returning a promise field blocks",
      "The shell/fast content with the slow section fallback showing"
    ],
    "correctIndex": 3,
    "explanation": "Awaiting only fast data lets the response flush early while the returned slow promise streams later.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "data-loading"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Given: const data = useLoaderData<typeof loader>(); with loader returning { user: { id: 1, name: \"Ada\" } }, data.user.name is typed as what?",
    "options": [
      "string, inferred from the loader's return type",
      "number, because names are coerced",
      "any with no checking under any circumstances",
      "unknown, because useLoaderData erases types"
    ],
    "correctIndex": 0,
    "explanation": "The typeof loader generic carries the loader return shape into the component.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Given an action: return data({ errors: { title: \"Required\" } }, { status: 422 }); posted by a fetcher, what does fetcher.data hold?",
    "options": [
      "{ errors: { title: \"Required\" } }, with the response status 422",
      "An ErrorBoundary render, because 4xx returned data throws",
      "The loader data of the current page unchanged as fetcher.data",
      "undefined, because only 200 data reaches fetchers"
    ],
    "correctIndex": 0,
    "explanation": "Returned (not thrown) action payloads land in fetcher.data regardless of the chosen status.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Given const revalidator = useRevalidator(); revalidator.revalidate(); at idle, what transitions occur?",
    "options": [
      "state becomes loading while matched loaders rerun, then idle with fresh data",
      "The current route unmounts and a new document loads",
      "Only the root loader reruns, never the current route",
      "state becomes submitting because a POST is sent"
    ],
    "correctIndex": 0,
    "explanation": "Manual revalidation reruns applicable loaders without a navigation or mutation.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Given two components each calling useFetcher({ key: \"cart\" }) and one submits, what state do both see?",
    "options": [
      "Only the submitting component updates; the other throws",
      "The key is ignored unless a Form uses it",
      "The same shared fetcher state, including fetcher.data after it settles",
      "Two independent states because each hook call is isolated"
    ],
    "correctIndex": 2,
    "explanation": "Equal fetcher keys intentionally share one fetcher across components.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "route-modules"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Given route(\"docs/*\", \"docs.tsx\") and URL /docs, the splat param \"*\" in the loader is what?",
    "options": [
      "undefined is thrown as a routing error",
      "An empty string for the unmatched remainder",
      "\"docs\" because the prefix is captured",
      "null, and the route 404s"
    ],
    "correctIndex": 1,
    "explanation": "A splat can match zero segments, yielding an empty remainder capture.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Given export function loader() { return redirect(\"/login\"); } (returned, not thrown) invoked by a client-side Link navigation, what happens?",
    "options": [
      "The router follows it as a navigation redirect to /login",
      "The redirect is ignored because returns only work on documents",
      "The component renders the Response object as loaderData",
      "An ErrorBoundary renders the redirect"
    ],
    "correctIndex": 0,
    "explanation": "Returned redirects from loaders are honored by the router for both document and client navigations.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Given a NavLink to=\"/\" without the end prop at location /invoices, is the link active?",
    "options": [
      "Yes, because \"/\" prefix-matches every path unless end restricts it",
      "Only after a loader redirect",
      "No, because root links are never active elsewhere",
      "Only if prefetch is enabled"
    ],
    "correctIndex": 0,
    "explanation": "Without end, NavLink active matching is prefix-based, so the root link matches nested paths.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Given nested routes parent :teamId and child :memberId with conflicting param name :id on both, useParams() in the child returns what for id?",
    "options": [
      "The parent id, because parents always win",
      "Both ids joined with a slash",
      "undefined, because conflicts remove the param",
      "The child's (deeper) id value wins for the merged params"
    ],
    "correctIndex": 3,
    "explanation": "Params merge down the branch and deeper matches override shallower ones on conflicts.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Given const navigate = useNavigate(); navigate(-1); in a browser with history, what happens?",
    "options": [
      "It reloads the document from the server",
      "It submits the nearest form",
      "It navigates back one history entry",
      "It navigates to route index -1, which 404s"
    ],
    "correctIndex": 2,
    "explanation": "Negative deltas move through history like the browser back button.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Given useRouteLoaderData(\"root\") in a deep child where the root loader returned { shop: \"Books\" }, what is returned?",
    "options": [
      "undefined, because only ancestors can be addressed",
      "{ shop: \"Books\" }, addressed by the root route id",
      "The action data of the root",
      "The child's own loader data"
    ],
    "correctIndex": 1,
    "explanation": "Route loader data can be read by route id from any descendant (or the route itself).",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Given an action: const fd = await request.formData(); return { kind: typeof fd.get(\"note\") }; with a text input note=hi, kind is what?",
    "options": [
      "\"object\" for all FormData entries",
      "\"string\"",
      "\"File\", because every field becomes a File",
      "undefined, because typeof strings is hidden"
    ],
    "correctIndex": 1,
    "explanation": "Text fields are strings in FormData; only file inputs produce File entries.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Given Route.ComponentProps in a component destructuring actionData where the action returns data({error:\"Bad\"},{status:400}), actionData.error is typed from what?",
    "options": [
      "The loader return type only",
      "window.location search params",
      "The inferred return shape of the route's action",
      "A manually declared global interface"
    ],
    "correctIndex": 2,
    "explanation": "ComponentProps ties actionData to the action's inferred return type.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Given <Form method=\"post\" encType=\"multipart/form-data\"> with <input type=\"file\" name=\"photo\"> and JS disabled, the action receives the photo as what?",
    "options": [
      "A JSON field in the query string",
      "A base64 string automatically inserted by the browser",
      "A File entry readable after parsing the multipart body in the action",
      "Nothing, because uploads require JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Native multipart submission carries file parts that the server action parses without JS.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "file-uploads"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Given: const f = useFetcher(); f.load(\"/api/stats\"); twice in quick succession on the same fetcher, what happens to the first load?",
    "options": [
      "The routes merge both responses into one object",
      "The second call throws synchronously",
      "Both loads race and the slower always overwrites",
      "The later load supersedes/cancels the earlier pending load state for that fetcher"
    ],
    "correctIndex": 3,
    "explanation": "A single fetcher tracks one in-flight load/submission, so a new load replaces the pending one.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Given a blocker: const blocker = useBlocker(dirty); if (blocker.state===\"blocked\") render a confirm that calls blocker.proceed(), what does proceed do?",
    "options": [
      "Allows the blocked navigation to continue",
      "Submits the form automatically",
      "Resets the route to its loader data",
      "Throws a redirect Response"
    ],
    "correctIndex": 0,
    "explanation": "proceed() releases the intercepted navigation; reset() would cancel it.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Given form fields submitted in DOM order name, email, name again, request.formData().entries() yields what order?",
    "options": [
      "Alphabetical order by field name",
      "Reverse order of the inputs",
      "Only unique names, deduplicated",
      "Entries in submission/DOM order: name, email, then name again"
    ],
    "correctIndex": 3,
    "explanation": "FormData preserves the order fields were appended/submitted.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Given a root route that renders <Outlet/> but omits <Scripts/>, what breaks after SSR?",
    "options": [
      "Sessions cannot be read by loaders",
      "Meta tags are duplicated",
      "The page renders server HTML but does not hydrate/run the client framework bundles",
      "Loaders stop running on the server"
    ],
    "correctIndex": 2,
    "explanation": "Scripts loads the client entry; without it, interactivity and client routing never start.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "deployment"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Given meta() on parent returning [{title:\"Docs\"}] and child returning [{title:\"Intro\"}], the document title is what?",
    "options": [
      "\"Intro\" from the deeper matched route",
      "No title, because duplicate titles cancel out",
      "Both titles concatenated with a pipe by default",
      "\"Docs\", because parents always win meta merging"
    ],
    "correctIndex": 0,
    "explanation": "Deeper meta entries override ancestor entries for the same descriptor such as title.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Given a headers export returning { \"Cache-Control\": \"no-store\" } on an authenticated dashboard route, a browser/proxy response is treated how?",
    "options": [
      "Stripped of Set-Cookie headers",
      "Converted to a 304 automatically",
      "Publicly cached for everyone at the URL",
      "Not stored by caches that honor no-store, so personalized data is refetched/revalidated per rules"
    ],
    "correctIndex": 3,
    "explanation": "no-store forbids storing the response, protecting personalized content.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Given two deferred fields awaited by separate <Await> boundaries inside separate <Suspense> fallbacks, a slow second field delays what?",
    "options": [
      "The entire document until the client loads JS",
      "Only its own boundary's fallback; the first section can reveal earlier",
      "Both sections, because one loader promise blocks all",
      "The headers export result"
    ],
    "correctIndex": 1,
    "explanation": "Separate Suspense/Await boundaries stream independently.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Given a cookie created with serialize(\"dark\", { httpOnly: true }) for a UI-only preference that client JS must read, what is the problem?",
    "options": [
      "httpOnly cookies cannot be sent by the browser",
      "The cookie expires immediately",
      "httpOnly cookies are invisible to document.cookie, so client JS cannot read the preference value",
      "The value is encrypted and unreadable by parse()"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly is a security attribute for secrets; readable preferences should not set it.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Given a login action that verifies a password then sets userId and returns redirect(\"/dashboard\"), the dashboard loader identifies the user from what?",
    "options": [
      "The session cookie sent with the dashboard request, read via getSession",
      "The password field cached by the browser",
      "A query param added by the redirect helper",
      "localStorage written by the action"
    ],
    "correctIndex": 0,
    "explanation": "The committed session cookie carries identity to subsequent loader requests.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Given <input type=\"file\" accept=\"image/png\"> and a curl upload of a shell script renamed photo.png to the action, a secure action relies on what?",
    "options": [
      "The browser blocking curl uploads",
      "The accept attribute enforced by the server",
      "The filename extension as proof of content",
      "Server-side size/type/content validation, because accept is only a picker hint"
    ],
    "correctIndex": 3,
    "explanation": "Client hints can be bypassed; uploads must be validated and handled safely server-side.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Given a loader for a public sitemap returning new Response(xml, { headers: { \"Content-Type\": \"application/xml\", \"Cache-Control\": \"public, max-age=3600\" } }), how may a CDN treat repeat requests?",
    "options": [
      "It converts XML to JSON for visitors",
      "It may serve the cached sitemap for up to an hour without hitting the origin",
      "It must hit the origin every request because XML cannot cache",
      "It sets a session cookie on the response"
    ],
    "correctIndex": 1,
    "explanation": "Public cache headers on a resource response allow shared caching for the stated lifetime.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Given <Await resolve={data.item} errorElement={<p>Failed</p>}> style handling where the promise rejects and a surrounding ErrorBoundary exists, what renders?",
    "options": [
      "A redirect to the loader URL",
      "The item with undefined fields",
      "The fallback forever, because rejection is treated as pending",
      "The boundary/error UI for that section rather than the item content"
    ],
    "correctIndex": 3,
    "explanation": "A rejected deferred promise surfaces as an error in its boundary instead of resolved content.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Given entry code for a fetch platform: export default { fetch(request, env) { return handler(request, { env }); } } adapted from the framework build, loaders access env how?",
    "options": [
      "Via window.env in the browser",
      "Via the context supplied to the request handler by the server entry",
      "Via the session cookie value",
      "Via a meta tag rendered by the root"
    ],
    "correctIndex": 1,
    "explanation": "Platform bindings are passed as server context, not shipped in client HTML.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "loaders"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Given loaderData typed as { user: { name: string } | null } and code loaderData.user.name without a guard for a guest (user null), runtime result is what?",
    "options": [
      "TypeScript inserts a runtime null check automatically",
      "The loader is rerun until user is non-null",
      "The name renders as empty text safely",
      "A TypeError at render, caught by the nearest ErrorBoundary"
    ],
    "correctIndex": 3,
    "explanation": "Nullable inferred types require narrowing/guards; types alone do not change runtime values.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "error-boundaries"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Given action code: const fd = await request.formData(); const tags = fd.getAll(\"tag\"); with tag=a&tag=b submitted, tags is what?",
    "options": [
      "\"a,b\" as a single string",
      "[\"a\", \"b\"] in submission order",
      "\"b\" only, because later values overwrite in getAll",
      "A File list for text inputs"
    ],
    "correctIndex": 1,
    "explanation": "getAll collects every entry for a repeated field name.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Given shouldRevalidate({ actionResult }) { return actionResult !== undefined; } after a fetcher POST returns data to another route, current page loaders do what?",
    "options": [
      "They never revalidate after fetcher posts",
      "They redirect to the fetcher action URL",
      "They revalidate because an action result is present for the revalidation decision",
      "Only the fetcher's target route component rerenders"
    ],
    "correctIndex": 2,
    "explanation": "Action results trigger the shouldRevalidate check for affected loaders.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "In React Router v7, what distinguishes declarative, data and framework modes?",
    "options": [
      "Framework mode is only for CSS, data mode only for databases",
      "Declarative mode requires a server entry per route",
      "Declarative mode is a router alone, data mode adds loaders/actions with a router instance, and framework mode adds routes config, SSR and file/entry conventions",
      "They are three names for the same SPA setup"
    ],
    "correctIndex": 2,
    "explanation": "The modes layer capabilities: routing primitives, then data APIs, then the full framework conventions and SSR pipeline.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "What happens to sibling pages when a child route throws and no child ErrorBoundary exists?",
    "options": [
      "The whole app redirects to the root route",
      "Siblings are prerendered without the child",
      "Only the child text becomes blank and siblings keep rendering errors",
      "The error bubbles to the nearest ancestor ErrorBoundary, replacing that subtree's rendering"
    ],
    "correctIndex": 3,
    "explanation": "Boundary propagation replaces the nearest boundary's subtree, which may be in a parent layout.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "What is the client entry responsible for in framework mode?",
    "options": [
      "Storing passwords in cookies",
      "Defining every route's loader",
      "Serving static assets from disk",
      "Bootstrapping hydration of the server-rendered app or starting the SPA, using the framework's client runtime"
    ],
    "correctIndex": 3,
    "explanation": "entry.client creates the client router/hydration over the rendered document.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "How do preventScrollReset on a Link and ScrollRestoration interact?",
    "options": [
      "Both always force scroll to the top",
      "ScrollRestoration only applies to external URLs",
      "preventScrollReset asks that specific navigation not reset scroll, while ScrollRestoration otherwise manages restoring/resetting positions",
      "preventScrollReset disables Link navigation"
    ],
    "correctIndex": 2,
    "explanation": "Per-navigation options can opt out of the default scroll behavior managed at the root.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Why can client navigation reuse loader data for a route instead of refetching every time?",
    "options": [
      "Browser cache stores loader JSON automatically",
      "Client navigations skip loaders for all routes",
      "The router's loader cache and shouldRevalidate decide freshness, so unchanged matched loaders need not rerun on every transition",
      "Loaders are memoized forever after first load"
    ],
    "correctIndex": 2,
    "explanation": "Revalidation rules balance freshness against refetch cost during client transitions.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "What same-origin protection does the framework rely on for enhanced Form POSTs?",
    "options": [
      "It verifies submission origin/host characteristics for router-handled mutations, complementing SameSite cookies against cross-site POSTs",
      "It requires a CAPTCHA on every form",
      "It trusts hidden CSRF-looking fields alone",
      "It disables POSTs from fetchers"
    ],
    "correctIndex": 0,
    "explanation": "Same-origin checks on mutation requests reduce cross-site forgery risk alongside cookie attributes.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "What request pattern does single fetch use for client-side loader data?",
    "options": [
      "Data requests for matched routes are combined (typically via .data endpoints) instead of one request per route",
      "WebSocket messages for every loader",
      "One document request per route segment",
      "Static JSON files generated per URL"
    ],
    "correctIndex": 0,
    "explanation": "Batching matched loader data cuts round trips during client navigations.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What happens to an enhanced framework Form submission if JavaScript is enabled but the router action is missing?",
    "options": [
      "The loader creates the resource instead",
      "The form is converted to a GET search",
      "The submission reaches routing with no matching action and surfaces as an error/405-style failure rather than silently creating data",
      "The browser invents a default action"
    ],
    "correctIndex": 2,
    "explanation": "Actions must exist for POST targets; loaders handle reads, not mutations.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "How is fetcher.load different from clicking a prefetched Link to the same GET route?",
    "options": [
      "They are identical including navigation",
      "Link prefetch never calls loaders",
      "fetcher.load always runs the target action",
      "fetcher.load fetches that route's loader data into fetcher.data without navigating, while a Link transition replaces the page and runs matched loaders"
    ],
    "correctIndex": 3,
    "explanation": "Fetchers decouple data loading from navigation state and page replacement.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "What happens to optimistic UI when an action returns validation errors as data instead of throwing?",
    "options": [
      "The submission settles with action data, optimistic pending values clear, and confirmed loader data drives the UI again",
      "The page enters the ErrorBoundary for 400 data returns",
      "Optimistic values persist until the user manually clears them",
      "Loaders are skipped because validation failed"
    ],
    "correctIndex": 0,
    "explanation": "Returning errors is a normal action result, so pending optimistic state resolves against server data.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Why should a root ErrorBoundary render Meta/Links/Scripts when it replaces the root layout?",
    "options": [
      "To hide the error status from users",
      "To rerun the failing loader",
      "To set session cookies on error pages",
      "So error documents remain valid HTML pages with styles, head tags and hydration scripts where appropriate"
    ],
    "correctIndex": 3,
    "explanation": "A root boundary is the document shell for its subtree errors and must emit a complete page.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "What descriptor entries can meta() return for structured data beyond simple tags?",
    "options": [
      "HTTP status codes",
      "Entries describing link and script elements as well as meta tags for the document head",
      "Database column definitions",
      "Only og:title strings"
    ],
    "correctIndex": 1,
    "explanation": "Meta descriptors map to head elements the framework renders via the Meta component.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Why is signed-but-unencrypted cookie session data a privacy concern?",
    "options": [
      "Anyone holding the cookie can read its contents, even though they cannot forge valid signed data without the secret",
      "Anyone can forge it without the secret",
      "Signing encrypts it with a public key",
      "Cookies are sent to every website by default"
    ],
    "correctIndex": 0,
    "explanation": "Integrity signing is not confidentiality; secrets and personal data belong server-side.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "What cookie attributes most directly harden a session cookie?",
    "options": [
      "Omitting the cookie name",
      "Setting Domain to a public suffix",
      "A large cookie value",
      "HttpOnly, Secure (on HTTPS), SameSite and an appropriately scoped Path, plus expiry"
    ],
    "correctIndex": 3,
    "explanation": "These attributes limit script access, transport exposure, cross-site sending and scope.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Why does password verification use a slow salted hash comparison rather than storing/comparing plaintext?",
    "options": [
      "Salted adaptive hashes resist offline guessing if the database leaks and avoid exposing reusable passwords",
      "Plaintext comparison is faster so it is preferred",
      "Hashing removes the need for login rate limiting entirely",
      "Salts are stored as the session cookie"
    ],
    "correctIndex": 0,
    "explanation": "Authentication stores verifiers, not passwords, and compares them with the hashing library.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "What is the advantage of streaming a multipart upload handler to object storage instead of buffering in memory?",
    "options": [
      "Memory uploads are always rejected by browsers",
      "Object storage removes the need for authorization checks",
      "Streaming encrypts the file automatically",
      "Large files need not be held entirely in server memory and can be stored as they arrive with size limits enforced during streaming"
    ],
    "correctIndex": 3,
    "explanation": "Upload handlers can pipe parts to storage while enforcing limits, suiting larger files.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "deployment"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "How is HTTP caching of loader data different from the router's in-memory loader freshness?",
    "options": [
      "They are the same cache with two names",
      "HTTP Cache-Control governs browsers/shared caches storing responses, while router freshness governs whether client navigations rerun loaders",
      "Router freshness sets CDN headers automatically",
      "HTTP caching reruns loaders on every hit"
    ],
    "correctIndex": 1,
    "explanation": "Both layers affect staleness but operate on different stores and triggers.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "What flush order does streaming SSR produce for a deferred section?",
    "options": [
      "Streaming sends separate documents per section",
      "The shell and resolved sections flush first, then later chunks replace Suspense fallbacks as promises resolve",
      "All sections flush together only at the end",
      "Deferred sections flush before the document head"
    ],
    "correctIndex": 1,
    "explanation": "React streaming SSR emits fallbacks first and patches them as deferred data arrives.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "How does a fetch-platform adapter typically receive environment bindings in framework mode?",
    "options": [
      "entry.server passes platform env/context into createRequestHandler, which exposes it to loaders/actions as context",
      "Bindings are read from localStorage by loaders",
      "Env values are rendered into Meta tags",
      ".env files are bundled into client JS"
    ],
    "correctIndex": 0,
    "explanation": "Host-provided values travel through server context, keeping secrets off the client.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "loaders"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "What does data() overload inference give TypeScript in a loader?",
    "options": [
      "Runtime validation that status matches payload",
      "The returned payload type is inferred for loaderData while status/headers options remain separate from the payload",
      "Erasure of the payload type to unknown",
      "Automatic conversion of payload to a Response body type"
    ],
    "correctIndex": 1,
    "explanation": "data() preserves payload inference for consumers while carrying response options.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "What does useNavigation().state distinguish during transitions?",
    "options": [
      "idle when settled, loading while loaders for a navigation run, and submitting while a form/action submission is in flight",
      "Only whether the document has finished downloading",
      "Whether scroll restoration is enabled",
      "Whether any fetcher exists on the page"
    ],
    "correctIndex": 0,
    "explanation": "Navigation and form submission phases drive pending UI differently.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Why does a layout route need a stable id for useRouteLoaderData from children?",
    "options": [
      "Ids replace URL params entirely",
      "Route ids address loader data in the router store, so children must reference the layout's actual id",
      "Ids are generated from component display names at runtime",
      "Stable ids let loaders skip revalidation"
    ],
    "correctIndex": 1,
    "explanation": "Addressing by id avoids ambiguity when several ancestors have loaders.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Which loader data wins on the client when both a server loader and clientLoader exist for a route?",
    "options": [
      "The browser chooses whichever finishes last",
      "clientLoader always replaces server data before SSR",
      "Framework rules use server loader data for SSR/hydration unless clientLoader.hydrate opts to load/replace it on the client",
      "Both are merged field-by-field automatically"
    ],
    "correctIndex": 2,
    "explanation": "clientLoader.hydrate is the explicit opt-in to client-side loading during hydration.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Can a clientLoader throw a redirect that the router follows?",
    "options": [
      "Yes, client-side loader errors and redirects participate in the same routing/error handling as other navigations",
      "They must be caught in window.onerror",
      "No, redirects only work from server loaders",
      "Redirects from clientLoader are rendered as components"
    ],
    "correctIndex": 0,
    "explanation": "Client loaders run inside the router, so thrown redirects are navigation signals.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "What does an action returning a full Response (not data() or redirect()) deliver to a fetcher?",
    "options": [
      "The fetcher receives the response's parsed/body data according to framework handling, while document posts follow the response semantics",
      "Only an ErrorBoundary can receive full Responses",
      "Fetchers ignore all non-data() returns",
      "Full Responses become session cookies"
    ],
    "correctIndex": 0,
    "explanation": "Actions can return Responses directly; fetchers surface their data to fetcher.data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "What arguments help shouldRevalidate avoid refetching a loader for an unrelated search change?",
    "options": [
      "The component's props object",
      "The session cookie contents",
      "currentUrl/nextUrl and form information let it return false when the change does not affect that loader's inputs",
      "The browser's performance entries"
    ],
    "correctIndex": 2,
    "explanation": "Context about URLs and submissions supports selective revalidation.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "How should uncontrolled inputs be preferred in framework forms without a state library?",
    "options": [
      "Sync every keystroke into a cookie",
      "Never give inputs name attributes",
      "Require controlled inputs for all fields",
      "Let the DOM hold values and read them from FormData in the action, re-rendering defaults from loader/action data when needed"
    ],
    "correctIndex": 3,
    "explanation": "Native form state plus server action parsing is the progressive-enhancement baseline.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "What is fetcher.data before any load or submit has completed?",
    "options": [
      "An empty object {} guaranteed by the framework",
      "The current page loader data by default",
      "undefined, until the fetcher successfully receives data",
      "The submitted FormData object"
    ],
    "correctIndex": 2,
    "explanation": "Fetches populate fetcher.data only after a response settles.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "How can an optimistic list show a pending item's real server id after success?",
    "options": [
      "Revalidated loader data replaces the temporary item, so rendering keys/ids should come from confirmed data once settled",
      "Optimistic items keep temp ids forever",
      "The temp id is rewritten in the cookie",
      "The server adopts the temporary id as its primary key"
    ],
    "correctIndex": 0,
    "explanation": "Confirmation swaps provisional identifiers for persisted ones from loader data.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "What renders for a deferred section while its promise is pending during SSR streaming?",
    "options": [
      "An ErrorBoundary because pending is an error",
      "A blank document until hydration",
      "The parent loader's whole page again",
      "Its Suspense fallback in streamed HTML, replaced when the promise chunk arrives"
    ],
    "correctIndex": 3,
    "explanation": "Fallbacks are placeholders for pending streamed content.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "streaming"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "When a leaf route returns no title meta and its parent returns one, which title wins?",
    "options": [
      "The root title always overrides all others",
      "Titles are concatenated automatically",
      "The parent title remains effective because meta merges down the branch and the leaf adds no override",
      "No title element is emitted"
    ],
    "correctIndex": 2,
    "explanation": "Merging fills missing leaf descriptors from ancestors.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Why must destroySession's result be sent to the browser, not just called on the server?",
    "options": [
      "The expired/cleared Set-Cookie header must reach the browser to remove/replace the stored session cookie",
      "The server can revoke a cookie it never sends again",
      "Calling it deletes the cookie from browser storage remotely",
      "destroySession redirects automatically"
    ],
    "correctIndex": 0,
    "explanation": "Cookie deletion happens when the browser receives the expired Set-Cookie response header.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "How do cookie parse and serialize pair in createCookie?",
    "options": [
      "serialize produces the Set-Cookie value for responses and parse reads the value back from request Cookie headers",
      "Both only work in client components",
      "parse sets expires automatically",
      "serialize reads requests and parse writes responses"
    ],
    "correctIndex": 0,
    "explanation": "The pair supports round-tripping a named cookie between server requests and responses.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "After login, why issue a new session id instead of reusing the anonymous one?",
    "options": [
      "New ids make passwords shorter",
      "Old ids cannot carry userId values",
      "Browsers require a new cookie after redirect",
      "A fresh authenticated id prevents fixation and limits the value of any pre-login cookie an attacker planted"
    ],
    "correctIndex": 3,
    "explanation": "Rotating the session identifier at privilege change is standard session hygiene.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Why check magic bytes or sniffed content in addition to a declared upload content type?",
    "options": [
      "Declared types and extensions are attacker-controlled, so content inspection helps reject mismatched or dangerous files",
      "Extensions change file contents",
      "Browsers always lie about content types",
      "Magic bytes set Cache-Control automatically"
    ],
    "correctIndex": 0,
    "explanation": "Server validation should not trust client-supplied metadata alone.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "What do ETag/conditional requests add to a cacheable loader response?",
    "options": [
      "They replace Cache-Control entirely",
      "They encrypt the loader payload",
      "They force loaders to rerun on every request",
      "Clients or caches can revalidate with If-None-Match and receive 304 when the representation is unchanged"
    ],
    "correctIndex": 3,
    "explanation": "Validators let caches freshen entries cheaply without full payloads.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "How does a rejected deferred promise inside <Await> surface compared with a loader throw?",
    "options": [
      "Deferred rejections are swallowed silently",
      "Only loader throws can reach boundaries",
      "Both are rendered by the nearest ErrorBoundary for that subtree after the rejection settles",
      "Rejections become redirects to the same route"
    ],
    "correctIndex": 2,
    "explanation": "Streaming errors still participate in boundary handling.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "What does prerendering buy a framework deployment for suitable routes?",
    "options": [
      "Every loader then runs at build time only",
      "Prerendered pages cannot hydrate",
      "Prerendering removes the need for adapters",
      "Built HTML for known paths can be served statically/fast, with data routes still handled dynamically as configured"
    ],
    "correctIndex": 3,
    "explanation": "Prerendered shells/pages trade runtime rendering for prebuilt output where appropriate.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Why prefer href() over template-string URLs for internal links?",
    "options": [
      "Template strings always break anchors",
      "href() sets session cookies",
      "Typed route helpers check route names/params against the config and encode params consistently",
      "href() fetches data before navigation"
    ],
    "correctIndex": 2,
    "explanation": "Route-aware helpers reduce typos and mismatched params in links.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "navigation"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "What code must stay out of a route component that is imported by client bundles?",
    "options": [
      "Plain utility functions with no server dependencies",
      "Type-only imports",
      "Server-only modules such as database clients and secrets, which belong in loaders/actions/entry server code",
      "JSX elements"
    ],
    "correctIndex": 2,
    "explanation": "Anything reachable from the client component graph may be bundled for the browser.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "How do server-only environment variables stay secret in framework mode?",
    "options": [
      "Meta tags carry them to hydration",
      "Loaders run in the browser with env stripped",
      "They are read in server entry/loaders/actions, while client bundles only receive explicitly serialized public values",
      "They are hidden by renaming them in Vite config client exposure"
    ],
    "correctIndex": 2,
    "explanation": "Server execution context is the boundary; client code must not import secret-bearing modules.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "How can duplicate mutation retries be reduced beyond disabling a submit button?",
    "options": [
      "Server actions should be idempotent or uniqueness-guarded, because disabled buttons do not stop retries, double clicks across tabs, or malicious reposts",
      "Loaders deduplicate POST fetches automatically",
      "Disabling the button guarantees one POST ever",
      "Cookies prevent duplicate submissions"
    ],
    "correctIndex": 0,
    "explanation": "Client disabling is UX polish; correctness needs server-side idempotency/uniqueness checks.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Does a fetcher GET load normally trigger loader revalidation of the current page?",
    "options": [
      "Only fetcher.load to the current route navigates",
      "Every fetcher.load revalidates all matched loaders",
      "No, loading data into fetcher.data does not by itself revalidate current page loaders; mutations (action results) drive revalidation",
      "Loads always clear actionData"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.load is a read into isolated fetcher state, unlike a POST action completion.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What key strategy suits optimistic items before the server assigns ids?",
    "options": [
      "Use the array index forever as the id",
      "Use the submitted title text as the only key",
      "Ask the server action to adopt the URL hash",
      "Use a stable temporary client id (e.g. a random UUID) for the pending row, then swap to the server id after revalidation"
    ],
    "correctIndex": 3,
    "explanation": "Temporary ids identify provisional rows until confirmed data replaces them.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "How does isRouteErrorResponse differ from checking error instanceof Error in a boundary?",
    "options": [
      "Both checks are identical in every case",
      "Route errors are thrown Responses with status/data, while unexpected Errors are ordinary Error objects; the helper narrows the former",
      "Route errors never reach boundaries",
      "instanceof Error also matches thrown Responses"
    ],
    "correctIndex": 1,
    "explanation": "Boundaries branch differently for HTTP responses versus unexpected exceptions.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Do resource routes use the document headers() export to set their response headers?",
    "options": [
      "Resource routes return their own Response, so their headers come from that response rather than document merging",
      "headers() can override a resource loader's Content-Type",
      "Resource routes render the root layout",
      "Resource routes inherit all document meta tags"
    ],
    "correctIndex": 0,
    "explanation": "Non-UI routes bypass document rendering and control their responses directly.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "What size limit applies to cookie-based session data?",
    "options": [
      "Cookie sessions can hold megabytes reliably",
      "Browsers limit cookies to roughly 4 KB each, so specialists keep cookie sessions small and offload larger state to server storage",
      "Servers can set cookies larger than browsers accept",
      "Signed cookies compress to unlimited size"
    ],
    "correctIndex": 1,
    "explanation": "Cookie capacity makes server-side session stores preferable for bulky state.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "What validation is still required after checking an upload's size and declared type?",
    "options": [
      "None, the framework sanitizes all files",
      "Authorization to upload, safe storage/serving (content disposition/type), and handling of malformed multipart bodies",
      "Only setting a cookie flag",
      "Only renaming the file on disk"
    ],
    "correctIndex": 1,
    "explanation": "Upload safety is an action-level concern beyond accepting the body.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "How does stale-while-revalidate differ from a plain max-age expiry?",
    "options": [
      "SWR only applies to cookies",
      "SWR disables background revalidation",
      "SWR extends max-age by serving fresh data forever",
      "After max-age, caches may serve stale content within the SWR window while asynchronously revalidating instead of blocking on origin"
    ],
    "correctIndex": 3,
    "explanation": "SWR trades a bounded staleness window for latency.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "What does generating +types contribute at build time beyond editor hints?",
    "options": [
      "Type checking during build can fail on stale/mismatched route contracts, catching integration errors early",
      "Types upload files faster",
      "Types set HTTP headers",
      "Generated types run as runtime validators in production"
    ],
    "correctIndex": 0,
    "explanation": "Typegen keeps compile-time contracts aligned through CI/build checks.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "deployment"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Given route(\"*\", \"not-found.tsx\") and a visit to /nowhere/deep, the catch-all loader's params[\"*\"] is what?",
    "options": [
      "undefined, because catch-alls have no params",
      "\"nowhere/deep\"",
      "\"*\" literally, because splat captures the pattern",
      "\"/nowhere/deep\" with the leading slash"
    ],
    "correctIndex": 1,
    "explanation": "A root splat captures the entire unmatched remainder after the leading slash.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Given <NavLink to=\"/\" end className={({isActive})=>isActive?\"home-on\":\"\"}> at /invoices, what class applies?",
    "options": [
      "A pending class from the loader",
      "The empty string, because end restricts the root link to exact matches",
      "home-on, because / prefix-matches everything",
      "home-on only after prefetch completes"
    ],
    "correctIndex": 1,
    "explanation": "end makes active matching exact, so the root link is inactive away from /.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Given an action: const fd = await request.formData(); const first = fd.get(\"owner\"); return { first }; with owner=Ada submitted, the fetcher/page action data shows what?",
    "options": [
      "A File named Ada",
      "{ first: undefined } because actions cannot return bare objects to fetchers",
      "{ first: [\"Ada\"] } as an array from get",
      "{ first: \"Ada\" }"
    ],
    "correctIndex": 3,
    "explanation": "get returns the first string value for a text field.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Given shouldRevalidate({ currentUrl, nextUrl }) { return currentUrl.pathname !== nextUrl.pathname; } and clicking a Link to the same pathname with a new hash, loaders do what?",
    "options": [
      "They run only in the server entry",
      "They do not revalidate, because pathname did not change",
      "They always revalidate on any URL change",
      "They navigate away and back to force a rerun"
    ],
    "correctIndex": 1,
    "explanation": "Comparing pathnames lets loaders skip same-page hash/search-only changes they do not depend on.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "navigation"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Given <Form method=\"get\" action=\"/find\"><input name=\"tag\" value=\"a b\"/><input name=\"tag\" value=\"c#d\"/></Form>, the submitted query contains what?",
    "options": [
      "One tag value only, because names deduplicate",
      "tag=a+b&tag=c%23d, repeated keys URL-encoded",
      "JSON in the URL fragment",
      "A path /find/a b/c#d"
    ],
    "correctIndex": 1,
    "explanation": "GET forms encode repeated fields as repeated query keys with proper encoding.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Given fetcher code: {fetcher.state===\"submitting\" ? <p>Sending {String(fetcher.formData?.get(\"email\"))}</p> : <p>Send</p>} during submit with email=a@b.c, what shows?",
    "options": [
      "\"Sending a@b.c\", from in-flight fetcher.formData",
      "\"Sending undefined\", because formData only exists after idle",
      "The previous fetcher.data email",
      "The loader email of the page"
    ],
    "correctIndex": 0,
    "explanation": "fetcher.formData exposes the pending submission values while submitting.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Given a delete mutation: if (fetcher.state===\"submitting\" && fetcher.formData?.get(\"id\")===\"3\") hide row 3, and the action returns 400 validation data instead, after idle the row does what?",
    "options": [
      "Is removed by fetcher.formData contents",
      "Redirects to an error page",
      "Reappears, because failed validation settles to confirmed loader data",
      "Stays hidden because optimistic deletes are permanent locally"
    ],
    "correctIndex": 2,
    "explanation": "When fetcher.formData clears on settle, only server-confirmed deletions remain hidden.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Given ErrorBoundary: if (isRouteErrorResponse(error)) return <p>{error.status} {error.data?.message ?? error.statusText}</p>; and thrown data({message:\"Quota\"},{status:429}), output is what?",
    "options": [
      "\"400 Quota\" from the default status",
      "\"429 Too Many Requests\" only, because data is hidden",
      "A blank page, because data payloads throw in boundaries",
      "\"429 Quota\""
    ],
    "correctIndex": 3,
    "explanation": "The boundary reads both status and the thrown data payload.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Given root.tsx ErrorBoundary rendering <html><head><Meta/><Links/></head><body><Outlet/><Scripts/></body></html> (replacing a failing root), a root loader throw produces what?",
    "options": [
      "Only the boundary paragraph with no document structure",
      "A browser-native error page always",
      "The normal root layout with failed loader data",
      "A complete error document shell with head assets and scripts plus the boundary content"
    ],
    "correctIndex": 3,
    "explanation": "A complete root boundary shell keeps error documents valid.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Given loader code returning new Response(JSON.stringify({ok:true}), { headers: { \"Content-Type\": \"application/json\" } }) from a UI route loader, useLoaderData receives what?",
    "options": [
      "A Response object the component must call .json() on",
      "undefined, because UI loaders cannot return Responses",
      "The parsed JSON value { ok: true } as loader data, not the raw Response object",
      "The header string only"
    ],
    "correctIndex": 2,
    "explanation": "The framework parses data responses for UI route loaders into loaderData.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Given an action returning redirect(\"https://example.com/done\") for an external destination via a normal Form POST, what happens?",
    "options": [
      "Fetchers receive it as action data unchanged always",
      "The browser is sent to the external URL as a document redirect/navigation result",
      "It is treated as an internal route and 404s in the route tree",
      "The URL is stored in the session cookie"
    ],
    "correctIndex": 1,
    "explanation": "External redirects leave the app routing context similarly to redirectDocument-style flows.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Given checkout inputs toppings=a, toppings=b via checkboxes, fd.getAll(\"toppings\") in the action is what?",
    "options": [
      "\"ab\" concatenated",
      "\"a\" only, because checkboxes overwrite",
      "[\"a\", \"b\"]",
      "A File entry per checkbox"
    ],
    "correctIndex": 2,
    "explanation": "Checked checkboxes with the same name collect via getAll.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Given params code: const id = params[\"*\"]; for link /files/report.pdf under files/*, id is what?",
    "options": [
      "1, parsed from the filename",
      "\"report.pdf\"",
      "\"files/report.pdf\"",
      "undefined on splat routes"
    ],
    "correctIndex": 1,
    "explanation": "The splat remainder excludes the static prefix.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Given <Link to=\".\" relative=\"path\"> at /teams/7/members, where does it resolve?",
    "options": [
      "The root route \"/\" always",
      "An external URL from the splat param",
      "The current route hierarchy parent regardless of URL segments",
      "/teams/7, the parent directory of the current URL path"
    ],
    "correctIndex": 3,
    "explanation": "Path-relative dot segments resolve against URL path segments, so \".\" drops the last segment.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Given useSearchParams at /search?q=hats&page=2 with setSearchParams({ q: \"boots\" }), what happens to page?",
    "options": [
      "page stays 2 because params merge automatically",
      "Navigation is blocked by useBlocker",
      "page is removed because the new params object replaces the query string",
      "The loader automatically reruns twice"
    ],
    "correctIndex": 2,
    "explanation": "setSearchParams replaces the full search string with the provided values.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Given a loader fetching an internal API route with fetch(`${origin}/api/me`, { headers: { cookie: request.headers.get(\"cookie\") ?? \"\" } }), why forward the cookie?",
    "options": [
      "To set the response Cache-Control",
      "So the internal request is authenticated as the same user instead of an anonymous call",
      "To make the API route a resource route",
      "To bypass loader revalidation"
    ],
    "correctIndex": 1,
    "explanation": "Internal calls needing identity must propagate credentials explicitly.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "authentication"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Given action code validating: const email = String(fd.get(\"email\")); if (!email.includes(\"@\")) return data({email:\"Invalid\"},{status:400}); with email=x, the component's actionData.email is what?",
    "options": [
      "\"Invalid\"",
      "undefined, because 400 answers go to ErrorBoundary",
      "\"x\" echoed from the input",
      "The thrown Response statusText"
    ],
    "correctIndex": 0,
    "explanation": "Returned validation payloads are visible as action data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Given const revalidator = useRevalidator(); revalidator.revalidate() after an external webhook changed data, what is the correct source of truth afterwards?",
    "options": [
      "Stale loader data retained from first load",
      "FormData from the last submission",
      "Fresh matched loader data fetched during revalidation",
      "The webhook payload pushed into fetcher.data"
    ],
    "correctIndex": 2,
    "explanation": "Manual revalidation refetches loaders so UI reflects external changes.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Given a fetcher submitting while its state is loading (revalidating a prior POST), starting another submit on the same fetcher does what?",
    "options": [
      "It navigates the whole page to the action route",
      "It begins a new submission on that fetcher, transitioning its state accordingly and superseding prior pending work",
      "It throws because fetchers lock during loading",
      "It merges both submissions into one FormData"
    ],
    "correctIndex": 1,
    "explanation": "A single fetcher handles one active operation at a time and a new submit takes over that fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Given <Form method=\"post\" onSubmit={(e)=>{e.preventDefault();}}><button>Save</button></Form> with no other handler code, clicking Save does what?",
    "options": [
      "A GET navigation to the same URL occurs",
      "Nothing is sent: default submission is prevented and no action runs",
      "The browser shows a native validation popup only",
      "The route action still runs because Forms ignore preventDefault"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault stops the framework/native submit unless code performs its own submission.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Given a child route loader whose parent already matched :teamId=7, child params include what for teamId?",
    "options": [
      "undefined until the parent component mounts",
      "Only child-local params; ancestors are hidden",
      "teamId as a number 7",
      "teamId \"7\" merged from the parent segment, plus the child's own params"
    ],
    "correctIndex": 3,
    "explanation": "Loader params merge the full matched path for the leaf route.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Given meta merging where child returns [{ name: \"description\", content: \"Shoes\" }] and parent returns a description too, the rendered description is what?",
    "options": [
      "No description because duplicates are invalid",
      "Both description tags render always",
      "The child's \"Shoes\" description wins",
      "The parent description always wins"
    ],
    "correctIndex": 2,
    "explanation": "Deeper meta descriptors override ancestors for the same name/property.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Given headers export: return { \"Cache-Control\": \"public, max-age=60\", \"X-Frame-Options\": \"DENY\" } on a resource route returning its own Response headers, which headers govern the resource response?",
    "options": [
      "Both sets merge into one guaranteed union",
      "The resource loader's own Response headers, not the document headers() merging",
      "The headers() result replaces the Response Content-Type",
      "DENY is added to the resource body"
    ],
    "correctIndex": 1,
    "explanation": "Resource responses bypass document rendering and own their headers.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Given streaming code with <Await resolve={data.a}> and <Await resolve={data.b}> in separate Suspense boundaries where b is slow, the a section does what?",
    "options": [
      "Reveals as soon as a resolves, while b still shows its fallback",
      "Shows b's fallback in both boundaries",
      "Throws to the nearest ErrorBoundary",
      "Waits for b because one loader blocks all Awaits"
    ],
    "correctIndex": 0,
    "explanation": "Each boundary streams independently.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Given: const res = await fetch(url, {headers:{Accept:\"application/json\"}}); return res.json(); in a loader, the component receives what type of value?",
    "options": [
      "A fetch Response object to read later",
      "A string of raw JSON text always",
      "undefined because loaders cannot await fetch",
      "The parsed JSON value as loader data"
    ],
    "correctIndex": 3,
    "explanation": "Loaders normally return serializable parsed data for components.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Given server entry: const handler = createRequestHandler(build, process.env.NODE_ENV); export default handler; for a Node adapter, env/mode influence what?",
    "options": [
      "The session secret value",
      "Which routes exist in the route tree",
      "Framework runtime behavior such as development error detail versus production handling",
      "The browser's color scheme"
    ],
    "correctIndex": 2,
    "explanation": "Mode selects development/production behavior in the hosted framework handler.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Given TypeScript: function Page({ loaderData }: Route.ComponentProps) { return <p>{loaderData?.user?.name ?? \"Guest\"}</p>; } with loader returning { user: null }, output is what?",
    "options": [
      "An empty user object rendered as [object Object]",
      "A runtime crash for accessing .name on null",
      "\"Guest\", because optional chaining handles the nullable user",
      "A type error only, with correct runtime output \"Guest\""
    ],
    "correctIndex": 2,
    "explanation": "Optional chaining plus a fallback renders safely for nullable inferred shapes.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Given an action: const fd = await request.formData(); for (const [k,v] of fd.entries()) log(k, typeof v); with text a=1 and file f, logs are what?",
    "options": [
      "a/string then f/File (object), in entry order",
      "f/File then a/string sorted by key",
      "Only f, because text fields are skipped",
      "Both as strings because FormData stringifies files on read"
    ],
    "correctIndex": 0,
    "explanation": "Entries preserve submission order and value types.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Given a fetcher POST to /other returning data({saved:true}), the current page's useActionData (same route component) receives what from that fetcher?",
    "options": [
      "An ErrorBoundary render",
      "The other route's loader data automatically",
      "undefined action data from the other route's action; saved is in fetcher.data, not the page useActionData",
      "{saved:true}, because all action data is page-global"
    ],
    "correctIndex": 2,
    "explanation": "useActionData is route-scoped; fetcher results stay on the fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Given navigation.formData?.get(\"title\") used to render a preview while a Form POST to create a post is submitting, after the server confirms and revalidates, the list shows what?",
    "options": [
      "Nothing, because formData clearing deletes loader items",
      "The title stored in a session cookie",
      "The preview forever, keyed by the submitted title",
      "The persisted post from loader data, replacing the provisional preview"
    ],
    "correctIndex": 3,
    "explanation": "Confirmed loader data supersedes provisional navigation formData.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Given a thrown Response 503 in a loader with ErrorBoundary rendering error.statusText when no data payload exists, output is what?",
    "options": [
      "A stack trace from the framework",
      "The route component with empty loaderData",
      "503 with its status text (e.g. Service Unavailable) and no payload message",
      "A redirect to /503 automatically"
    ],
    "correctIndex": 2,
    "explanation": "Boundaries fall back to statusText when thrown data has no payload.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Given meta() returning [{ title: \"Blog\" }, { property: \"og:title\", content: \"Blog\" }] and <Meta/> in root, head includes what?",
    "options": [
      "A title element and an og:title meta property for the document",
      "A JSON-LD script only",
      "Only a title, because og entries are ignored",
      "HTTP headers instead of head tags"
    ],
    "correctIndex": 0,
    "explanation": "Meta descriptors render corresponding head elements including Open Graph properties.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Given a loader returning data(rows, { headers: { \"Cache-Control\": \"public, max-age=0, must-revalidate\" } }) forwarded by headers(), a cache must do what on reuse?",
    "options": [
      "Never store it because max-age=0 forbids storage entirely in all caches",
      "Add a session cookie to the cached entry",
      "Serve it stale indefinitely within the hour",
      "Revalidate with the origin before serving a stored response"
    ],
    "correctIndex": 3,
    "explanation": "must-revalidate with max-age 0 forces revalidation before reuse once stored/expired.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Given two <Await> components both inside one Suspense boundary (one fast field, one slow field in the same boundary), the slow field delays what?",
    "options": [
      "Nothing, because Suspense is per-field automatically",
      "The document head meta tags",
      "Only the slow field, preserving the fast sibling in place",
      "The whole boundary's content until both resolve"
    ],
    "correctIndex": 3,
    "explanation": "A shared Suspense boundary reveals together, unlike separate boundaries.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Given: return redirect(\"/files/9\", { headers: { \"Set-Cookie\": await commitSession(s) } }); after upload, the /files/9 loader reads identity from what?",
    "options": [
      "The formData file entry",
      "The uploaded file bytes",
      "A localStorage flag set by the action",
      "The session cookie just set, sent on the redirect-follow request"
    ],
    "correctIndex": 3,
    "explanation": "Committed session cookies travel with the redirect navigation.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "file-uploads"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Given createCookie(\"theme\", { path: \"/\" }) parsed from a request without that cookie, parse returns what?",
    "options": [
      "undefined (the default when absent) for the named cookie",
      "\"\" empty string guaranteed",
      "The default browser theme",
      "An error thrown to ErrorBoundary"
    ],
    "correctIndex": 0,
    "explanation": "Absent cookies parse to undefined unless a default is configured.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Given a dashboard loader: const user = await getUser(request); if (!user) throw redirect(\"/login\"); with a valid session cookie, what renders?",
    "options": [
      "A cached dashboard from another user",
      "Always the login page, because guards ignore sessions",
      "An ErrorBoundary 401 page",
      "The dashboard component with its loader data for that user"
    ],
    "correctIndex": 3,
    "explanation": "A valid session passes the guard and loader data renders normally.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Given upload handling: const files = fd.getAll(\"docs\").filter(v=>v instanceof File); with one file and one empty file input, files contains what?",
    "options": [
      "A string entry for the empty input included by filter",
      "No entries, because getAll excludes files",
      "Only the real File entry (length 1)",
      "Both entries, because empty inputs are Files with size 0 named empty"
    ],
    "correctIndex": 2,
    "explanation": "Empty file inputs yield string/empty entries that instanceof File filtering removes.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Given a Cloudflare-style fetch export returning handler(request, { env, ctx }) from the framework build, loaders access env bindings through what?",
    "options": [
      "Client-side import.meta.env secrets",
      "The server context passed by entry.server/adaptor code",
      "document meta tags",
      "The session cookie payload"
    ],
    "correctIndex": 1,
    "explanation": "Platform env is server context, not client-exposed data.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "typescript"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Given loader return inferred as { count: number } and component code loaderData.count.toFixed(1) where loader returns count 3, rendering shows what?",
    "options": [
      "\"3.0\" from Number.prototype.toFixed",
      "A type error at runtime and no output",
      "\"3\" because numbers stringify without decimals",
      "NaN because loader numbers become strings"
    ],
    "correctIndex": 0,
    "explanation": "Typed numeric loader data retains number behavior at runtime.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Given useParams() in a component under route teams/:teamId/members/:memberId at /teams/7/members/3, it returns what?",
    "options": [
      "Only { memberId: \"3\" } for the leaf route",
      "{ teamId: \"7\", memberId: \"3\" }",
      "Numeric params {teamId:7,memberId:3} automatically",
      "The splat \"*\" for nested routes"
    ],
    "correctIndex": 1,
    "explanation": "useParams merges all matched dynamic segments in the branch.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Given an action using throw redirect(\"/done\") after a fetcher POST, the fetcher submission ends with what?",
    "options": [
      "The current component renders an ErrorBoundary",
      "The router follows the redirect for the fetcher/navigation flow rather than populating fetcher.data with a page payload",
      "The POST is retried as a GET to /done automatically in all cases without router handling",
      "fetcher.data becomes the string \"/done\""
    ],
    "correctIndex": 1,
    "explanation": "Thrown redirects are control flow handled by the router, including for submissions.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Given shouldRevalidate({ formMethod }) { return formMethod === \"post\"; } after a plain Link navigation (no form), loaders do what?",
    "options": [
      "They are blocked by useBlocker",
      "They revalidate because every navigation is a post",
      "They do not revalidate solely from that rule for the link navigation",
      "They run only on the server"
    ],
    "correctIndex": 2,
    "explanation": "formMethod distinguishes mutation-driven from navigation-driven revalidation checks.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "forms"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Given <Form encType=\"application/x-www-form-urlencoded\"><input type=\"file\" name=\"doc\"></Form>, the action's fd.get(\"doc\") for a chosen file is what?",
    "options": [
      "A filename string (not file bytes), because urlencoded forms do not carry file contents",
      "A File with full bytes, because browsers upgrade encoding",
      "undefined, because file inputs are stripped",
      "A Blob URL string usable server-side"
    ],
    "correctIndex": 0,
    "explanation": "File contents require multipart encoding; urlencoded sends only the filename.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "file-uploads"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Given optimistic delete via fetcher where the action succeeds but revalidation is still loading (fetcher.state===\"loading\"), the row state is what?",
    "options": [
      "Shown with the fetcher.formData id as its key",
      "Permanently removed from loader data by the fetcher",
      "Immediately restored because loading means failure",
      "Still optimistically hidden/pending until idle with confirmed loader data"
    ],
    "correctIndex": 3,
    "explanation": "Optimistic removal persists through the revalidation phase until confirmed data settles.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Given headers({ loaderHeaders, actionHeaders }) returning actionHeaders when present, after a POST action sets X-Action: save, document header includes what?",
    "options": [
      "Only loader headers, because actions cannot set document headers",
      "The action's X-Action header forwarded through the headers export",
      "The form field title as a header",
      "A Set-Cookie automatically"
    ],
    "correctIndex": 1,
    "explanation": "Action headers are available to the headers export for merging.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "actions"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Given a session cookie with SameSite=Strict sent on a cross-site top-level GET navigation link from another site, the cookie is what?",
    "options": [
      "Sent because Strict allows top-level GETs like Lax",
      "Duplicated by the browser for each site",
      "Not sent on that cross-site navigation, so the app sees an anonymous session",
      "Sent only if the navigation is a POST"
    ],
    "correctIndex": 2,
    "explanation": "Strict withholds cookies on cross-site requests entirely, unlike Lax's top-level GET exception.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Given login code: const from = new URL(request.url).searchParams.get(\"from\") ?? \"/dashboard\"; return redirect(from); after posting from /login?from=/settings, where does the user land?",
    "options": [
      "The session cookie's stored path",
      "The referer header value automatically",
      "/settings, taken from the login action request URL query",
      "Always /dashboard, because from is ignored by redirect()"
    ],
    "correctIndex": 2,
    "explanation": "Preserving the intended destination in the login URL lets the action redirect back after authentication.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Given a public asset referenced via a route-relative href helper for a subpath deployment, the generated URL is rooted where?",
    "options": [
      "On the CDN root with no path prefix ever",
      "According to the configured route/base rules for the deployment, keeping the link under the app path",
      "In a data: URL",
      "Always at the domain root regardless of base"
    ],
    "correctIndex": 1,
    "explanation": "Built links respect the app's configured base/routing prefix.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Given Route.ActionArgs typing: export async function action({ request, params }: Route.ActionArgs) { const id = params.id; ... } for posts/:id, params.id is typed as what?",
    "options": [
      "number, parsed by the framework",
      "unknown requiring a cast in all cases",
      "string, from the generated route params type",
      "undefined because ActionArgs omits params"
    ],
    "correctIndex": 2,
    "explanation": "Generated ActionArgs types params from the route pattern as strings.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  }
];
