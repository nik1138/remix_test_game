// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "В чём основная идея framework mode в React Router (наследника Remix)?",
    "options": [
      "Маршруты — это только статические HTML-файлы, генерируемые при сборке",
      "Каждый экран должен сам получать данные через useEffect в браузере",
      "Модули маршрутов определяют loaders, actions и UI, а фреймворк обрабатывает серверный рендеринг, загрузку данных и мутации",
      "Маршрутизация полностью обрабатывается написанным вручную сервером"
    ],
    "correctIndex": 2,
    "explanation": "Маршруты в framework mode запускают loaders на сервере для документов и при клиентских навигациях, а actions обрабатывают мутации, в то время как React-компоненты рендерят UI.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Где обычно декларируется дерево маршрутов в framework mode React Router?",
    "options": [
      "Внутри package.json под ключом routes",
      "В файле конфигурации маршрутов, например app/routes.ts, с помощью хелперов route() и index()",
      "В корневом компоненте в виде жёстко прописанного массива JSX-ссылок",
      "В таблице базы данных, читаемой во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Конфигурация маршрутов экспортирует RouteConfig, собранный с помощью хелперов route, index, layout и prefix, и фреймворк строит из него дерево маршрутов.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Что делает хелпер route() в конфигурации маршрутов?",
    "options": [
      "Создаёт миграцию базы данных для указанного пути",
      "Компилирует только тип TypeScript",
      "Заменяет необходимость в файле модуля маршрута",
      "Регистрирует маршрут с URL-путём, файлом модуля маршрута и необязательными дочерними маршрутами"
    ],
    "correctIndex": 3,
    "explanation": "route(path, file, children) связывает URL-шаблон с модулем; children вложены в маршрут.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Что делает маршрут index-маршрутом?",
    "options": [
      "Это первый маршрут по алфавиту в конфигурации",
      "У него нет собственного пути, и он рендерится, когда родительский путь совпадает точно",
      "Он всегда перенаправляет на главную страницу",
      "Его путь заканчивается на /index"
    ],
    "correctIndex": 1,
    "explanation": "Index-маршрут, добавленный через index(file), заполняет Outlet родительского layout только для точного родительского URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Как вложенные дочерние маршруты рендерятся внутри родительского layout в framework mode?",
    "options": [
      "Родитель напрямую импортирует дочерние компоненты и рендерит их по имени",
      "Дочерний маршрут полностью заменяет родительский layout",
      "Фреймворк конкатенирует JSX всех совпавших модулей",
      "Родитель рендерит Outlet, и совпавший дочерний маршрут появляется там"
    ],
    "correctIndex": 3,
    "explanation": "Совпавшие маршруты образуют ветку; каждый родитель рендерит Outlet, куда помещается UI его совпавшего дочернего маршрута.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Что такое layout-маршрут (pathless)?",
    "options": [
      "Маршрут с UI и необязательным loader, но без собственного сегмента URL, используемый для группировки дочерних маршрутов",
      "Маршрут, существующий только на мобильных вьюпортах",
      "Маршрут без компонента и loader",
      "Маршрут, определённый только в CSS"
    ],
    "correctIndex": 0,
    "explanation": "Layout-маршруты оборачивают дочерние маршруты общим UI или данными, не добавляя сегмента пути.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Как динамические сегменты URL, например products/:productId, доступны loader?",
    "options": [
      "В виде чисел, автоматически преобразуемых фреймворком",
      "Только через useSearchParams в компоненте",
      "В виде строковых значений в объекте params, передаваемом в аргументах loader",
      "В составе тела запроса"
    ],
    "correctIndex": 2,
    "explanation": "Параметры URL всегда являются строками; loaders получают их в params и должны парсить или валидировать их.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Какое значение захватывает splat-сегмент для path files/* при URL /files/a/b.txt?",
    "options": [
      "Только последний сегмент b.txt",
      "Массив сегментов [a, b.txt]",
      "Ничего, splat игнорируется",
      "Строку a/b.txt"
    ],
    "correctIndex": 3,
    "explanation": "Конечный * захватывает остаток пути, включая слэши, как один строковый параметр с именем *.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Как сопоставление маршрутов ранжирует статический сегмент относительно динамического на той же позиции?",
    "options": [
      "Статический сегмент выигрывает, потому что он более конкретен",
      "Динамический сегмент выигрывает, потому что он более гибок",
      "Всегда выигрывает маршрут, объявленный первым",
      "Всегда выигрывает более короткий путь"
    ],
    "correctIndex": 0,
    "explanation": "Роутер оценивает ветки так, что статические сегменты опережают динамические независимо от порядка объявления.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Что происходит, когда ни один маршрут не совпадает с URL и catch-all отсутствует?",
    "options": [
      "Отдаётся пустая страница со статусом 200",
      "Ближайший loader вызывается с пустыми params",
      "Фреймворк рендерит корневой ErrorBoundary с ответом 404",
      "Браузер показывает собственную офлайн-страницу"
    ],
    "correctIndex": 2,
    "explanation": "Несовпавшие URL приводят к 404, который всплывает до ближайшего ErrorBoundary, обычно корневого.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "error-boundaries"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Когда запускается loader?",
    "options": [
      "Только один раз при старте сервера для каждого маршрута",
      "На сервере для исходного запроса документа и для клиентских навигаций к его маршруту",
      "Только в браузере после гидрации",
      "Только при отправке формы"
    ],
    "correctIndex": 1,
    "explanation": "Loaders запускаются на сервере для SSR-документов и вызываются снова через fetch-протокол данных при SPA-навигациях.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Какие аргументы получает loader в framework mode?",
    "options": [
      "Объект с params, request и context",
      "Только сырые объекты Node req и res",
      "Одну строку URL",
      "Props родительского компонента"
    ],
    "correctIndex": 0,
    "explanation": "LoaderArgs предоставляет params для значений пути, стандартный веб-Request и серверный контекст загрузки.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "С помощью чего компонент маршрута может получить данные собственного loader в классическом стиле Remix?",
    "options": [
      "С помощью useActionData()",
      "Только с помощью глобального объекта window.loaderData",
      "С помощью useLoaderData(), ограниченного этим маршрутом",
      "Только через document.cookie"
    ],
    "correctIndex": 2,
    "explanation": "useLoaderData возвращает данные маршрута, рендерящего компонент; данные родительских маршрутов читаются через useRouteLoaderData.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "В сгенерированных типах React Router что даёт Route.ComponentProps компоненту доступ к чему?",
    "options": [
      "Нетипизированные props, которые нужно приводить к any",
      "Типизированные loaderData, actionData, params и связанные props для этого модуля маршрута",
      "Прямые модели базы данных",
      "Объект серверного запроса"
    ],
    "correctIndex": 1,
    "explanation": "Типизированные props компонента генерируются из экспортов модуля маршрута, поэтому loaderData соответствует типу возвращаемого значения loader.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Что происходит, если модуль маршрута не экспортирует loader?",
    "options": [
      "Фреймворк выдаёт ошибку при сборке",
      "Всегда подставляется пустой объект",
      "В него копируются данные родительского loader",
      "Его loaderData равен undefined, и запрос loader для этого маршрута не нужен"
    ],
    "correctIndex": 3,
    "explanation": "У маршрутов без loaders просто нет данных loader; дочерние и родительские маршруты сохраняют свои.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Как loader может вызвать перенаправление?",
    "options": [
      "Вернув строку, начинающуюся со слэша",
      "Выбросив или вернув ответ redirect()",
      "Вызвав useNavigate внутри loader",
      "Установив cookie с именем redirect"
    ],
    "correctIndex": 1,
    "explanation": "Loaders могут выбрасывать redirect(...) или возвращать его; фреймворк превращает это в ответ с перенаправлением или клиентскую навигацию.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Как loader может сигнализировать 404 для отсутствующего ресурса?",
    "options": [
      "Вернув null, что всегда означает 404",
      "Вызвав notFound() из клиентского хука",
      "Вернув пустой массив",
      "Выбросив Response со статусом 404, что рендерит ближайший ErrorBoundary"
    ],
    "correctIndex": 3,
    "explanation": "Выброс Response раскручивается до ближайшего ErrorBoundary с этим статусом; возврат данных предназначен для успешных загрузок.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Как ведут себя loaders всех совпавших вложенных маршрутов при навигации?",
    "options": [
      "Они запускаются параллельно на сервере, а не водопадом",
      "Всегда сначала родитель, затем дочерний только после полного завершения родителя",
      "Сначала дочерний, затем родитель",
      "Запускается только loader самого глубокого дочернего маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Фреймворк вызывает совпавшие loaders конкурентно, что избегает вложенных водопадов запросов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Почему серверный код, например доступ к базе данных, следует держать внутри loaders?",
    "options": [
      "Потому что loaders всегда запускаются и в браузере",
      "Потому что базы данных нельзя вызывать из actions",
      "Код loader вырезается из клиентского бандла, поэтому секреты и серверные импорты не попадают в браузер",
      "Потому что компоненты не могут импортировать базы данных только из соображений стиля"
    ],
    "correctIndex": 2,
    "explanation": "Серверные экспорты модуля маршрута удаляются из клиентских бандлов, что делает loaders безопасным местом для серверных импортов и секретов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "В чём одно преимущество хранения доступа к данным в loaders вместо useEffect?",
    "options": [
      "useEffect вообще не может вызывать fetch",
      "Loaders работают без сервера после деплоя",
      "Компонентам во фреймворках никогда не нужны состояния загрузки",
      "Данные рендерятся на сервере для первой отрисовки и избегают клиентского водопада fetch"
    ],
    "correctIndex": 3,
    "explanation": "Серверные loaders доставляют данные вместе с HTML, улучшая первый рендер и избегая водопадов, вызванных эффектами.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Как родительский компонент может прочитать данные loader родительского маршрута из дочернего компонента?",
    "options": [
      "С помощью useRouteLoaderData с id родительского маршрута",
      "С помощью useLoaderData, который автоматически объединяет всех предков",
      "Импортировав функцию родительского loader и вызвав её в дочернем компоненте",
      "Через props.children"
    ],
    "correctIndex": 0,
    "explanation": "useLoaderData ограничен маршрутом; useRouteLoaderData(id) читает данные конкретного маршрута-предка.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Что контролирует экспорт shouldRevalidate?",
    "options": [
      "Может ли компонент вообще рендериться",
      "Проверяет ли TypeScript loader",
      "Запустится ли loader снова при ревалидации после actions или навигаций",
      "Будет ли маршрут пререндериться"
    ],
    "correctIndex": 2,
    "explanation": "shouldRevalidate получает флаги, например actionResult и URL, и может пропускать избыточные вызовы loader.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Когда обычно происходит ревалидация после мутации?",
    "options": [
      "Никогда, страницы нужно перезагружать вручную",
      "После завершения action активные loaders маршрутов запускаются снова, чтобы UI показывал свежие данные",
      "Только при жёсткой перезагрузке браузера",
      "Только если action возвращает перенаправление на ту же страницу"
    ],
    "correctIndex": 1,
    "explanation": "Фреймворк ревалидирует данные после actions, чтобы loaders и компоненты оставались в синхронизации с мутациями.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Как loader может прочитать значения строки запроса, например ?q=shirt?",
    "options": [
      "Из new URL(request.url).searchParams",
      "Из params.q автоматически",
      "Только из useActionData",
      "Из заголовка Cookie"
    ],
    "correctIndex": 0,
    "explanation": "Строки запроса не являются параметрами пути; loaders парсят их из URL запроса.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Что такое resource-маршрут?",
    "options": [
      "Маршрут, отдающий только статические изображения с диска",
      "Маршрут с компонентом, но без URL",
      "Модуль маршрута с loader или action, возвращающим данные или Response и не рендерящим UI",
      "Маршрут, определённый внутри CSS-файла"
    ],
    "correctIndex": 2,
    "explanation": "Resource-маршруты обеспечивают работу конечных точек, например sitemap.xml или загрузок, возвращая Response напрямую.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "routing"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Какие экспорты может предоставить модуль маршрута в framework mode?",
    "options": [
      "Только компонент по умолчанию, больше ничего",
      "Компонент по умолчанию плюс loader, action, meta, headers, ErrorBoundary, HydrationFallback и клиентские варианты",
      "Только строки HTML",
      "Только серверные функции без UI"
    ],
    "correctIndex": 1,
    "explanation": "Модули маршрутов — это единица соглашений: серверные экспорты, экспорты UI и клиентские экспорты могут сосуществовать в одном файле.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Для чего используется HydrationFallback?",
    "options": [
      "Запасные шрифты для документа",
      "Резерв базы данных при сбое loader",
      "Стилизация только страниц ошибок",
      "UI, показываемый во время гидрации или пока clientLoader загружается при исходном рендере"
    ],
    "correctIndex": 3,
    "explanation": "Когда данные поступают из clientLoader, HydrationFallback рендерится вместо компонента, пока данные не будут готовы.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Каково назначение экспорта clientLoader?",
    "options": [
      "Выполнять запросы к базе данных в браузере",
      "Загружать данные в браузере, например когда доступны только клиентские API или локальное хранилище",
      "Заменять серверный loader для безопасных данных",
      "Генерировать статический HTML во время сборки"
    ],
    "correctIndex": 1,
    "explanation": "clientLoader запускается на клиенте при навигациях и не должен обращаться к секретам; он дополняет серверные loaders.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Что позволяет контролировать возврат data() из loader?",
    "options": [
      "Только вывод типов TypeScript",
      "Путь маршрута",
      "Ключи шифрования cookie",
      "Код статуса и заголовки вместе с возвращаемыми данными"
    ],
    "correctIndex": 3,
    "explanation": "Хелпер data() оборачивает значение параметрами ответа, например status и headers.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "meta-and-headers"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Как разделены данные нескольких совпавших вложенных loaders?",
    "options": [
      "Каждый маршрут хранит собственные данные loader с ключом по id маршрута",
      "Они объединяются в один объект, где поздние ключи перезаписывают ранние",
      "Сохраняется только результат самого глубокого маршрута",
      "Они хранятся в session storage"
    ],
    "correctIndex": 0,
    "explanation": "Данные хранятся по id маршрута, поэтому родительский и дочерний loaders могут безопасно возвращать разные формы данных.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Каким становится состояние навигации, пока навигация по Link находится в процессе выполнения?",
    "options": [
      "idle",
      "submitting",
      "loading",
      "destroyed"
    ],
    "correctIndex": 2,
    "explanation": "useNavigation сообщает loading во время клиентских переходов и submitting, пока выполняется мутация формы или fetcher.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Что NavLink добавляет по сравнению с Link?",
    "options": [
      "Автоматическую отправку формы",
      "Серверный prefetch для actions",
      "Доступ к базе данных в компоненте",
      "Стилизацию активного состояния и обработку aria-current на основе текущего местоположения"
    ],
    "correctIndex": 3,
    "explanation": "NavLink знает, совпадает ли его цель с текущим URL, и применяет классы плюс aria-current=\"page\".",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Что делает prefetch=\"viewport\" на Link?",
    "options": [
      "Выполняет prefetch данных целевого маршрута, когда ссылка входит в область просмотра",
      "Выполняет prefetch только при фокусе с клавиатуры",
      "Отправляет ближайшую форму",
      "Скачивает все маршруты приложения"
    ],
    "correctIndex": 0,
    "explanation": "Режимы prefetch, такие как intent, viewport и render, прогревают данные маршрута до клика.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Зачем использовать ScrollRestoration в корневом маршруте?",
    "options": [
      "Для ленивой загрузки изображений",
      "Для сохранения состояния формы",
      "Для восстановления позиций прокрутки при навигациях назад и вперёд и сброса прокрутки на новых страницах",
      "Для шифрования cookie"
    ],
    "correctIndex": 2,
    "explanation": "ScrollRestoration координируется с позицией истории роутера для управления прокруткой.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "route-modules"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Как layout может передавать типизированные значения дочерним маршрутам, рендерящимся в его Outlet?",
    "options": [
      "Только через глобальную переменную",
      "Через контекст Outlet, читаемый в потомках с помощью useOutletContext",
      "Через document.title",
      "Через наследование params loader"
    ],
    "correctIndex": 1,
    "explanation": "Контекст Outlet — это типизированный канал от layout к вложенным маршрутам без prop drilling.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "typescript"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Какого типа параметры URL в loader?",
    "options": [
      "Строки, даже для сегментов, выглядящих как числа, например 42",
      "Числа, когда сегмент состоит только из цифр",
      "Числа, если маршрут объявляет схему",
      "То, что отправил клиент в JSON"
    ],
    "correctIndex": 0,
    "explanation": "Params парсятся из пути URL как строки, поэтому требуются преобразования вроде Number(params.id).",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Какое серверное значение доступно loaders как context в framework mode?",
    "options": [
      "Браузерный localStorage",
      "Props родительского компонента",
      "Контекст загрузки, предоставляемый обработчиком серверного адаптера, например auth или дескрипторы базы данных",
      "Сгенерированные CSS-переменные"
    ],
    "correctIndex": 2,
    "explanation": "Серверы в стиле createRequestHandler передают объект context, который loaders и actions могут использовать для общих сервисов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Как экспорт headers вносит вклад в ответ документа?",
    "options": [
      "Он устанавливает только HTML meta-теги",
      "Он объединяет и может переопределять заголовки, внесённые loaders и actions для совпавших маршрутов",
      "Он автоматически заменяет Content-Type",
      "Он запускается только в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Экспорт headers получает заголовки loaders и actions и определяет финальные заголовки документа.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Что возвращает экспорт meta?",
    "options": [
      "Одну HTML-строку",
      "HTTP-заголовки ответа",
      "Определения полей формы",
      "Массив дескрипторов meta, например записи title, name и property, объединённые из совпавших маршрутов"
    ],
    "correctIndex": 3,
    "explanation": "meta() возвращает дескрипторы, рендеримые компонентом Meta; дочерние маршруты могут переопределять заголовки.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Какой компонент рендерит дескрипторы meta, собранные из экспортов meta маршрутов?",
    "options": [
      "Scripts",
      "Meta, обычно помещаемый в корневой layout",
      "Outlet",
      "ScrollRestoration"
    ],
    "correctIndex": 1,
    "explanation": "Компонент Meta выдаёт теги link и meta на основе экспортов meta совпавших маршрутов.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Где компоненты Links и Scripts должны находиться в framework mode?",
    "options": [
      "В каждом листовом маршруте",
      "Только в ErrorBoundary",
      "В файле конфигурации маршрутов",
      "В компоненте документа корневого layout маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Корневой layout рендерит HTML-оболочку с Meta, Links, Outlet, ScrollRestoration и Scripts.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "navigation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Что происходит с дочерней страницей, когда Outlet опущен в компоненте родительского layout?",
    "options": [
      "UI дочернего маршрута не рендерится, даже если его loader может запуститься",
      "Дочерний маршрут автоматически добавляется после родителя",
      "Родительский компонент заменяется дочерним",
      "Всегда возникает ошибка сборки"
    ],
    "correctIndex": 0,
    "explanation": "Без Outlet нет места для UI совпавшего дочернего маршрута, поэтому он никогда не появляется.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Что pathless layout-маршрут с loader предоставляет своим дочерним маршрутам?",
    "options": [
      "Сегмент URL, равный имени его файла",
      "Автоматические перенаправления для дочерних маршрутов",
      "Общее выполнение loader и, возможно, общие данные для каждой навигации дочернего маршрута",
      "CSS для дочерних маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Pathless layouts группируют маршруты для совместного использования loaders и UI без изменения URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Почему валидация params в loader важна?",
    "options": [
      "Потому что params всегда являются числами",
      "Потому что TypeScript стирает их во время выполнения",
      "Потому что компоненты не могут читать params",
      "Params поступают из URL и являются строками, контролируемыми атакующим"
    ],
    "correctIndex": 3,
    "explanation": "Loaders должны парсить и валидировать params перед использованием их в запросах, чтобы избежать ошибок и рисков инъекций.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Что даёт сигнал abort на запросе loader?",
    "options": [
      "Отмену выполняющейся серверной работы, когда запрос прерывается клиентом",
      "Отмену компиляции TypeScript",
      "Остановку CSS-анимаций",
      "Прерывание валидации формы в браузере"
    ],
    "correctIndex": 0,
    "explanation": "request.signal позволяет loaders передавать отмену fetch-запросам и запросам к данным, когда навигации прерываются.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Как обрабатываются ошибки loader без ближайшей границы?",
    "options": [
      "Они молча проглатываются",
      "Они всегда аварийно завершают процесс сервера",
      "Они всплывают до корневого ErrorBoundary",
      "Они рендерят родительский layout дважды"
    ],
    "correctIndex": 2,
    "explanation": "Необработанные выбросы loader распространяются вверх по ветке маршрутов до ближайшего ErrorBoundary.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "В чём главное преимущество data() перед возвратом голого объекта из loader при установке 201?",
    "options": [
      "Он делает данные доступными в CSS",
      "Он прикрепляет статус и заголовки к ответу с данными",
      "Он пропускает сериализацию",
      "Он шифрует полезную нагрузку"
    ],
    "correctIndex": 1,
    "explanation": "data(value, { status, headers }) — это поддерживаемый способ добавить метаданные ответа к данным loader или action.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Когда навигация прерывается более новой навигацией, что происходит с первым результатом loader?",
    "options": [
      "Он отбрасывается, и выигрывают данные новейшего маршрута",
      "Оба результата объединяются в UI",
      "Первый результат кэшируется навсегда",
      "Браузер перезагружает документ"
    ],
    "correctIndex": 0,
    "explanation": "Роутер отменяет устаревшие навигации, чтобы компоненты всегда отражали последнее местоположение.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Как фреймворк решает, какие данные loader видит хук компонента, когда у нескольких предков тоже есть loaders?",
    "options": [
      "useLoaderData автоматически объединяет каждого предка",
      "Всегда возвращаются только данные корневого loader",
      "useLoaderData ограничен собственным маршрутом компонента; для предков нужен useRouteLoaderData с их id маршрута",
      "Дочерние компоненты получают данные родителя через props.children"
    ],
    "correctIndex": 2,
    "explanation": "Данные loader ключуются по id маршрута, поэтому каждый компонент должен запрашивать именно те данные маршрута, которые ему нужны.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Для чего разумно возвращать полный Response из loader?",
    "options": [
      "Для возврата данных страницы для типизации useLoaderData",
      "Для отдачи загрузок или сгенерированных файлов, например sitemap.xml или экспортов CSV, из resource-маршрута",
      "Для запуска клиентской навигации",
      "Для прямой установки состояния компонента"
    ],
    "correctIndex": 1,
    "explanation": "Сырой Response обходит сериализацию данных, что подходит для загрузок, лент и сгенерированных документов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Дано route \"concerts/:city\" и запрос к /concerts/trending, где существуют и статический маршрут \"concerts/trending\", и динамический маршрут, какой рендерится?",
    "options": [
      "Динамический маршрут concerts/:city с city=trending",
      "Ни один, совпадение неоднозначно и приводит к ошибке",
      "Маршрут, объявленный первым в файле",
      "Статический маршрут concerts/trending"
    ],
    "correctIndex": 3,
    "explanation": "Статические сегменты ранжируются выше динамических, поэтому /concerts/trending совпадает со статическим маршрутом.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Дано loader: export async function loader({ params }) { return { id: params.productId }; } для /products/42, что такое params.productId?",
    "options": [
      "Число 42",
      "Строка \"42\"",
      "undefined до парсинга в компоненте",
      "Весь путь /products/42"
    ],
    "correctIndex": 1,
    "explanation": "Параметры пути — это строки, извлечённые из URL, поэтому productId — строка 42.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Дано: function Layout() { return <div>Header only</div>; } с дочерним маршрутом, но без Outlet, что рендерит дочерний маршрут?",
    "options": [
      "Дочерний маршрут автоматически ниже заголовка",
      "Дочерний маршрут заменяет заголовок",
      "Ошибка сборки фреймворка",
      "Ничего; у UI дочернего маршрута нет места, и он не показывается"
    ],
    "correctIndex": 3,
    "explanation": "Дочерние маршруты рендерятся в Outlet; без него совпавший дочерний компонент никогда не появляется.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Какой URL активирует index-дочерний маршрут маршрута \"dashboard\", объявленного как index(\"routes/dashboard/index.tsx\")?",
    "options": [
      "/dashboard точно",
      "/dashboard/index",
      "/dashboard/settings",
      "Любой URL под /dashboard"
    ],
    "correctIndex": 0,
    "explanation": "Index-маршруты совпадают, когда родительский путь точен и за ним не следует дочерний сегмент.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Дано: export function loader() { throw new Response(\"Gone\", { status: 404 }); } Что рендерится?",
    "options": [
      "Пустая страница со статусом 200",
      "Компонент с loaderData null",
      "Ближайший ErrorBoundary с ответом 404",
      "Перенаправление на главную"
    ],
    "correctIndex": 2,
    "explanation": "Выброс Response раскручивается до ближайшего ErrorBoundary с этим статусом и телом.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Дано: export function loader() { return redirect(\"/login\"); } для неавторизованного посетителя, что происходит при запросе документа?",
    "options": [
      "Компонент рендерится с неопределёнными данными",
      "ErrorBoundary рендерит страницу 302",
      "Результат loader сохраняется в cookie",
      "Браузер получает ответ с перенаправлением на /login"
    ],
    "correctIndex": 3,
    "explanation": "Возврат или выброс redirect() даёт ответ с перенаправлением вместо данных компонента.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Дано: export async function loader({ params }) { const n = Number(params.id); return { n }; } для /items/007, что такое n?",
    "options": [
      "Число 7",
      "Строка \"007\"",
      "NaN, потому что ведущие нули не подходят",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Number() парсит строковый параметр 007 в число 7 после явного преобразования в loader.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Дано: const url = new URL(request.url); const q = url.searchParams.get(\"q\"); для /search?q=hats, что такое q?",
    "options": [
      "undefined, потому что для строк запроса нужен useActionData",
      "Объект { q: hats }",
      "Строка \"hats\"",
      "Строка ?q=hats"
    ],
    "correctIndex": 2,
    "explanation": "Loaders читают значения запроса из searchParams в request.url во время SSR и запросов данных навигации.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Дано <NavLink to=\"/invoices\" className={({ isActive }) => isActive ? \"active\" : \"\"}>, когда местоположение — /invoices, какой класс применяется?",
    "options": [
      "Встречи",
      "active",
      "Пустая строка никогда не применяется",
      "invoices"
    ],
    "correctIndex": 1,
    "explanation": "NavLink передаёт isActive в функцию className, чтобы совпадающие ссылки можно было стилизовать.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Дано <Link to=\"/pricing\" prefetch=\"viewport\">, когда происходит prefetch?",
    "options": [
      "Когда ссылка прокручивается в область просмотра",
      "Только при клике",
      "При каждом наведении на любую ссылку",
      "При старте сервера для всех маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Prefetch в области просмотра прогревает данные целевого маршрута, как только ссылка становится видимой.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Дано дочерний компонент, вызывающий useRouteLoaderData(\"routes/dashboard\"), где этот родитель вернул { user }, что он получает?",
    "options": [
      "Свои собственные данные loader, объединённые с родительскими",
      "undefined, потому что в дочерних компонентах работает только useLoaderData",
      "Данные loader родительского маршрута { user }",
      "Данные action родителя"
    ],
    "correctIndex": 2,
    "explanation": "useRouteLoaderData читает данные loader для конкретного id маршрута из любого места ниже него.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Дано layout: <Outlet context={{ user }} /> и дочерний: const { user } = useOutletContext(); что получает дочерний компонент?",
    "options": [
      "Результат родительского loader автоматически",
      "Значение user, переданное через контекст Outlet",
      "Копию document.cookie",
      "Props кликнутой ссылки Link"
    ],
    "correctIndex": 1,
    "explanation": "Контекст Outlet распространяет значения layout потомкам без prop drilling.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "typescript"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Дано файл resource-маршрута, экспортирующий только loader, возвращающий new Response(csv, { headers }), к GET-запросу приводит что?",
    "options": [
      "Отрендеренный компонент с loaderData",
      "Перенаправление на путь маршрута",
      "ErrorBoundary",
      "Тело ответа CSV без HTML UI"
    ],
    "correctIndex": 3,
    "explanation": "Resource-маршруты возвращают сырые Response и не рендерят UI, идеально для лент и загрузок.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Дано конфигурация маршрутов prefix(\"admin\", [route(\"users\", \"...\"), route(\"settings\", \"...\")]) с layout, какие пути получаются?",
    "options": [
      "/users и /settings без префикса",
      "/admin/users и /admin/settings под layout",
      "Файлы admin/users.html",
      "Совпадает только /admin"
    ],
    "correctIndex": 1,
    "explanation": "prefix() группирует маршруты под общим префиксом пути, сохраняя их вложенность в layout.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Два совпавших loaders логируют время старта; фреймворк запускает их параллельно. Каков практический эффект?",
    "options": [
      "Время всегда суммируется",
      "Дочерний loader никогда не запускается, если родитель медленный",
      "Loaders запускаются только параллельно в браузере",
      "Общее время ближе ко времени самого медленного loader, чем к сумме обоих"
    ],
    "correctIndex": 3,
    "explanation": "Конкурентные loaders избегают водопадов, поэтому задержка навигации следует за самым медленным совпавшим loader.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Дано маршрут, экспортирующий только clientLoader и HydrationFallback, что показывается при самом первом клиентском рендере до разрешения clientLoader?",
    "options": [
      "HydrationFallback",
      "Компонент по умолчанию с пустыми данными",
      "Всегда пустая белая страница",
      "Корневой ErrorBoundary"
    ],
    "correctIndex": 0,
    "explanation": "HydrationFallback подставляет собой компонент, пока клиентские данные загружаются при гидрации, затем рендерится компонент.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Дано loader, который ожидает медленный промис перед возвратом, вместо того чтобы вернуть его без ожидания для стриминга, что происходит?",
    "options": [
      "Промис автоматически стримится без необходимости в Suspense",
      "Промис игнорируется",
      "Документ и навигация ждут этот промис перед рендером данных",
      "Результат loader становится ожидающим промисом в компоненте"
    ],
    "correctIndex": 2,
    "explanation": "Ожидание внутри loader блокирует ответ; возврат промиса без ожидания включает паттерны стриминга.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "streaming"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Дано loader, возвращающий new Response(\"plain\", { status: 200 }) из UI-маршрута, что получает useLoaderData?",
    "options": [
      "Строку plain как loaderData",
      "Объект { status: 200 }",
      "undefined, а компонент всё равно рендерится нормально",
      "Никакого пригодного объекта данных loader; сырой Response становится ответом документа"
    ],
    "correctIndex": 3,
    "explanation": "Возврат полного Response обходит обработку данных, что предназначено для маршрутов в стиле resource.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Дано useNavigation() во время перехода по клику Link до завершения loaders, navigation.state равен чему?",
    "options": [
      "loading",
      "submitting",
      "idle",
      "pending"
    ],
    "correctIndex": 0,
    "explanation": "Клиентские навигации устанавливают состояние в loading, пока данные нового маршрута не зафиксируются.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Дано loader: return data({ created: true }, { status: 201 }); что несёт внутренний ответ с данными?",
    "options": [
      "Перенаправление на созданный ресурс",
      "Рендер ErrorBoundary",
      "Статус 201 с сериализованной полезной нагрузкой данных",
      "Только заголовки, без полезной нагрузки"
    ],
    "correctIndex": 2,
    "explanation": "data() сочетает полезную нагрузку с параметрами ответа, такими как статус 201.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Дано конфигурация маршрута route(\"files/*\", ...) и URL /files/a/b/c, splat-параметр равен чему?",
    "options": [
      "Массиву [\"a\", \"b\", \"c\"]",
      "Строке \"a/b/c\"",
      "Только последнему сегменту c",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Параметр * захватывает оставшийся путь, включая слэши, как одну строку.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Дано export function meta() { return [{ title: \"Invoices\" }]; } и корень рендерит <Meta />, что появляется в head документа?",
    "options": [
      "Элемент title с текстом Invoices (если дочерний маршрут его не переопределяет)",
      "HTTP-заголовок title: Invoices",
      "Ничего до клиентской гидрации",
      "Cookie с именем title"
    ],
    "correctIndex": 0,
    "explanation": "Дескрипторы meta из совпавших маршрутов рендерятся как теги head компонентом Meta.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Дано root.tsx рендерит <ScrollRestoration /> и происходит навигация назад, каково предполагаемое поведение?",
    "options": [
      "Прокрутка всегда переходит в середину",
      "Страница перезагружается с сервера",
      "Предыдущая позиция прокрутки восстанавливается",
      "Поля формы очищаются"
    ],
    "correctIndex": 2,
    "explanation": "ScrollRestoration интегрируется с историей роутера для восстановления позиций при pop-навигациях.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Дано useRouteLoaderData вызван с id маршрута, у которого нет loader, что возвращается?",
    "options": [
      "Всегда пустой объект",
      "undefined",
      "Данные ближайшего родителя",
      "Выброшенная ошибка"
    ],
    "correctIndex": 1,
    "explanation": "У маршрутов без loaders нет сохранённых данных loader, поэтому хук возвращает undefined.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Дано компонент, написанный как export default function Page({ loaderData }: Route.ComponentProps) и возвращающий loaderData.message, откуда берётся тип message?",
    "options": [
      "Из вручную написанного глобального интерфейса",
      "Из useActionData во время выполнения",
      "Из файла конфигурации маршрутов",
      "Из вывода типа возвращаемого значения loader того же модуля маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Сгенерированные типы Route связывают props компонента с формой возвращаемого значения loader для этого маршрута.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Дано GET <Form>, отправленная на /search с полем ввода name q и значением boots, на какой URL происходит навигация?",
    "options": [
      "/search с q в теле запроса",
      "/search?q=boots, и loader видит boots в searchParams",
      "POST action с FormData",
      "/search/boots как параметр пути"
    ],
    "correctIndex": 1,
    "explanation": "GET-формы сериализуют поля в строку запроса и навигируют как ссылка.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Дано <Link to=\"..\" relative=\"route\"> внутри вложенного маршрута, куда он разрешается?",
    "options": [
      "Всегда на один сегмент пути вверх в URL",
      "В корень приложения",
      "В родительскую папку файловой системы",
      "На один уровень маршрута вверх в иерархии маршрутов"
    ],
    "correctIndex": 3,
    "explanation": "Ссылки, относительные к маршруту, разрешаются относительно совпавших маршрутов, а не сырых сегментов URL.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Дано <Link to=\"/x\" reloadDocument>, клик по нему вызывает что?",
    "options": [
      "Полную загрузку документа вместо клиентского перехода",
      "Отправку fetcher",
      "Только сброс прокрутки",
      "Prefetch всех дочерних маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "reloadDocument отключает SPA-навигацию и выполняет обычную навигацию браузера.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Дано loader, использующий await fetch(url, { signal: request.signal }), и пользователь уходит во время запроса, что происходит с fetch?",
    "options": [
      "Он продолжает работать и перезаписывает новую страницу",
      "Он становится POST",
      "Он прерывается, когда срабатывает сигнал запроса",
      "Он автоматически повторяется бесконечно"
    ],
    "correctIndex": 2,
    "explanation": "Передача request.signal распространяет отмену на нижележащие fetch-запросы.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Дано родительский и дочерний маршруты, оба экспортирующие ErrorBoundary, и loader дочернего маршрута выбрасывает ошибку, какой boundary рендерится?",
    "options": [
      "Всегда родительский ErrorBoundary",
      "Всегда корневой boundary",
      "Никакой; сервер аварийно завершается",
      "Дочерний ErrorBoundary"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки всплывают до ближайшего boundary в совпавшей ветке, здесь — дочернего.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Дано export function shouldRevalidate() { return false; } и на странице завершается action, что происходит с данными loader?",
    "options": [
      "Loaders пропускаются при ревалидации, если другие правила их не форсят, поэтому данные могут быть устаревшими",
      "Loaders всегда запускаются снова независимо ни от чего",
      "Страница перенаправляется на главную",
      "Данные action заменяют данные loader"
    ],
    "correctIndex": 0,
    "explanation": "Возврат false отключает loader от ревалидации, меняя свежесть на меньшее число запросов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Дано pathless layout-маршрут, оборачивающий /settings и /billing, навигация к /billing запускает какие loaders?",
    "options": [
      "Только loader billing",
      "Только loader layout",
      "Loader layout плюс loader billing, параллельно",
      "Все loaders в приложении"
    ],
    "correctIndex": 2,
    "explanation": "Совпавшая ветка включает pathless layouts, поэтому их loaders запускаются при каждой навигации дочернего маршрута.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Дано UI-модуль маршрута без экспорта по умолчанию, но с loader, что рендерится для этого пути?",
    "options": [
      "Возвращаемое значение loader как текст",
      "Нет UI страницы; маршрут ведёт себя как модуль в стиле resource, а не экран",
      "Родительский компонент, сдвинутый вниз",
      "Всегда страница ошибки фреймворка"
    ],
    "correctIndex": 1,
    "explanation": "Без компонента по умолчанию нечего рендерить как UI для совпавших навигаций.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Дано params, переданные loader дочернего маршрута, у родителя которого также есть :teamId, params дочернего loader включают что?",
    "options": [
      "И его собственные params, и унаследованный параметр teamId из ветки",
      "Только самый глубокий сегмент",
      "Только params, объявленные в его собственном пути",
      "Ничего, если не вызван useParams"
    ],
    "correctIndex": 0,
    "explanation": "Params loader содержат все params, совпавшие вдоль ветки маршрутов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Дано index-маршрут под \"reports\" с собственным loader, посещение /reports запускает что?",
    "options": [
      "Только layout с пустым Outlet",
      "Перенаправление на /reports/index",
      "Loader layout reports (если есть) и loader index, рендерящий index в Outlet",
      "Loader reports пропускается"
    ],
    "correctIndex": 2,
    "explanation": "Index-маршруты совпадают с точным родительским путём, и их loaders запускаются для этого URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Дано: const { pathname } = useLocation(); на /invoices/9, pathname равен чему?",
    "options": [
      "\"9\"",
      "\"/invoices/9\"",
      "Объекту с сегментами",
      "undefined в компонентах"
    ],
    "correctIndex": 1,
    "explanation": "useLocation предоставляет части текущего URL, включая pathname как строку.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Дано loader, возвращающий { items: [] }, и компонент, читающий loaderData.items.length, после клиентской навигации со свежими данными компонент получает что?",
    "options": [
      "Устаревшие SSR items навсегда",
      "Вместо этого данные action",
      "undefined при каждой навигации",
      "Только что загруженные items для этого маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Клиентские навигации обменивают данные loader, чтобы компоненты рендерили последние совпавшие данные.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Дано <Link prefetch=\"intent\" to=\"/heavy\">, когда начинается prefetch?",
    "options": [
      "Только когда ссылка входит в область просмотра",
      "Когда пользователь наводит или фокусирует ссылку (intent)",
      "Немедленно для каждой ссылки при монтировании",
      "После завершения клика"
    ],
    "correctIndex": 1,
    "explanation": "Intent-prefetch ждёт сигналов наведения или фокуса, указывающих, что пользователь, вероятно, намерен перейти.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Дано файл маршрута в файловой конвенции Remix v2 с именем routes/concerts.$city.tsx, какой сегмент пути создаёт $city?",
    "options": [
      "Статическую папку с именем $city",
      "Параметр запроса",
      "Имя cookie",
      "Динамический сегмент, эквивалентный :city"
    ],
    "correctIndex": 3,
    "explanation": "В файловой маршрутизации префикс $ обозначает динамический параметр пути, как :city в маршрутизации через конфигурацию.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Дано routes/concerts._index.tsx в файловой конвенции, какого это рода маршрут?",
    "options": [
      "Index-маршрут для родительского пути concerts",
      "Маршрут на /concerts/_index",
      "Splat-маршрут",
      "Только resource-маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Суффикс _index обозначает index-маршрут, точно совпадающий с родительским путём.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Дано loader: const id = params.id; const user = await db.get(id); if (!user) throw new Response(null, { status: 404 }); Что происходит для отсутствующего пользователя?",
    "options": [
      "Компонент рендерится с user undefined и без ошибки",
      "Происходит перенаправление на login",
      "Ближайший ErrorBoundary рендерится с 404",
      "Loader автоматически возвращает null"
    ],
    "correctIndex": 2,
    "explanation": "Явный выброс Response с 404 — это паттерн фреймворка для отсутствующих ресурсов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Дано компонент, разворачивающий loaderData, который равен undefined, потому что у маршрута нет loader, какая первая безопасная проверка?",
    "options": [
      "Приведение к any и слепой доступ к полям",
      "Предположение, что подставлен пустой объект",
      "Вместо этого вызов родительского loader",
      "Экспортирует ли маршрут loader вообще; защитить или типизировать loaderData как возможно undefined"
    ],
    "correctIndex": 3,
    "explanation": "loaderData может быть undefined для маршрутов без loader, поэтому код должен обрабатывать этот случай.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Дано: export async function loader({ request }) { return { method: request.method }; } вызываемый через клиентскую навигацию, method равен чему?",
    "options": [
      "GET",
      "POST",
      "PUT",
      "Тому, что использовала последняя форма"
    ],
    "correctIndex": 0,
    "explanation": "Запросы данных loader — это GET-запросы, соответствующие HTTP-семантике безопасных чтений.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Дано два вложенных loaders, где дочерний выбрасывает ошибку, и только у родителя есть ErrorBoundary, что рендерится?",
    "options": [
      "Дочерний компонент с частичными данными",
      "Пустая страница",
      "Родительский ErrorBoundary заменяет ветку от родителя вниз",
      "Дочерний boundary автогенерируется"
    ],
    "correctIndex": 2,
    "explanation": "Без дочернего boundary ошибка всплывает до родительского boundary.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Дано: <Outlet /> присутствует, но модуль дочернего маршрута не компилируется, исходный SSR приводит к чему?",
    "options": [
      "Молча пустой Outlet и всегда статус 200",
      "Рендер ErrorBoundary вместо UI дочернего маршрута, обрабатываемый boundary родительского layout",
      "Автоматический откат к clientLoader",
      "Исходный код дочернего маршрута показывается пользователям"
    ],
    "correctIndex": 1,
    "explanation": "Ошибки модулей и рендера перехватываются boundaries, а не аварийно завершают весь ответ молча.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "error-boundaries"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Дано useParams() в глубоко вложенном компоненте на /teams/7/members/3, что он возвращает по умолчанию?",
    "options": [
      "Params, объединённые из совпавших маршрутов, включая id команды и участника",
      "Только params самого глубокого маршрута",
      "Только последний сегмент",
      "Числа для цифровых сегментов"
    ],
    "correctIndex": 0,
    "explanation": "useParams объединяет params по совпавшей ветке, чтобы потомки могли читать значения предков.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Дано ссылка на маршрут, чей loader перенаправляет на /login, обычный клик по Link заканчивается где?",
    "options": [
      "На исходной странице с ошибкой",
      "В ErrorBoundary, показывающем 302",
      "/login после следования за перенаправлением loader",
      "На внешней странице, нативной для браузера"
    ],
    "correctIndex": 2,
    "explanation": "Клиентские навигации следуют за перенаправлениями loader и оказываются на целевом маршруте перенаправления.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "loaders"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Дано loader, импортирующий серверную секретную переменную окружения, почему это безопасно там, но не при импорте в компонент?",
    "options": [
      "Компоненты никогда не бандлятся",
      "Серверные экспорты вырезаются из клиентского бандла, в то время как код компонента отправляется в браузер",
      "Переменные окружения шифруются в компонентах",
      "Loaders запускаются в браузере со скрытыми секретами"
    ],
    "correctIndex": 1,
    "explanation": "Только код loader и action подходит для серверных импортов; общий код компонента попадает на клиент.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Дано экспорт headers, возвращающий { \"Cache-Control\": \"public, max-age=60\" } из маршрута с loader, ответ документа получает что?",
    "options": [
      "Meta-тег вместо заголовка",
      "Только cookie с этим значением",
      "Ничего, если файл не читает CDN",
      "Этот заголовок Cache-Control, объединённый в финальные заголовки ответа"
    ],
    "correctIndex": 3,
    "explanation": "Экспорт headers управляет настоящими HTTP-заголовками ответов loader и документа.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Дано навигация на тот же URL через Link с preventScrollReset, какое поведение прокрутки ожидается?",
    "options": [
      "Прокрутка всегда сбрасывается",
      "Позиция прокрутки сохраняется вместо сброса в начало",
      "Страница полностью перезагружается",
      "Фокус переключается на body"
    ],
    "correctIndex": 1,
    "explanation": "preventScrollReset отключает для навигации поведение по умолчанию «прокрутить в начало».",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Когда action запускается в framework mode?",
    "options": [
      "Перед каждым loader при исходной загрузке страницы",
      "В браузере после монтирования компонента",
      "Во время сборки для пререндеренных страниц",
      "На сервере в ответ на не-GET запрос, например отправку POST формы"
    ],
    "correctIndex": 3,
    "explanation": "Actions — это пара loaders для мутаций и отвечают на запросы POST, PUT, PATCH и DELETE.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Какие аргументы получает action?",
    "options": [
      "Объект в том же стиле, что и loaders: params, request и context",
      "Только FormData",
      "Объект props компонента",
      "Только pathname URL"
    ],
    "correctIndex": 0,
    "explanation": "ActionArgs повторяет LoaderArgs, чтобы мутации могли читать params, проверять запрос и данные формы и использовать серверный контекст.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "typescript"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Где доступные данные, возвращённые из action?",
    "options": [
      "Автоматически через useLoaderData",
      "В document.cookie",
      "Через useActionData в маршруте, владеющем action (или его prop actionData)",
      "Только если action перенаправляет"
    ],
    "correctIndex": 2,
    "explanation": "Возвращённые данные action предоставляются как actionData компоненту этого маршрута.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Какому паттерну следует перенаправление после успешного POST action?",
    "options": [
      "Возврату той же страницы со статусом 200 всегда",
      "Выбросу Response 500",
      "Сохранению формы в session storage",
      "Паттерну Post/Redirect/Get, который предотврашает случайную повторную отправку при обновлении"
    ],
    "correctIndex": 3,
    "explanation": "Перенаправление после мутации делает обновления безопасными и сохраняет URL для закладок.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Как обычно следует возвращать пользовательские ошибки валидации из action?",
    "options": [
      "В виде возвращаемых данных, необязательно со статусом 400 через data(), чтобы форма могла рендерить ошибки полей",
      "Выбросив Response, что показывает ErrorBoundary вместо формы",
      "Перенаправлением на страницу ошибки",
      "Вызовом useNavigate в action"
    ],
    "correctIndex": 0,
    "explanation": "Возврат ошибок как данных action оставляет пользователя на форме с сообщениями; выброс показывает boundary.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Что происходит, когда action выбрасывает Response или неожиданную ошибку?",
    "options": [
      "Возвращаемое значение используется как данные action",
      "Форма молча очищается",
      "Рендерится ближайший ErrorBoundary, а не useActionData",
      "Loader запускается снова и игнорирует ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Выброшенные ошибки раскручиваются до boundaries; только возвращённые значения становятся данными action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Как fetcher, находящийся на другой странице, может адресовать конечную точку action?",
    "options": [
      "Только строковым id маршрута в путях URL",
      "С помощью fetcher.submit или Form action, указывающего на URL целевого маршрута",
      "Импортировав функцию action в компонент",
      "Fetchers не могут пересекать маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Fetchers и формы отправляются на путь URL, позволяя одной странице мутировать данные другого маршрута.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Что предоставляет fetcher из useFetcher по сравнению с Form?",
    "options": [
      "Отправку и загрузку других маршрутов без ухода с текущей страницы",
      "Автоматическую навигацию после отправки",
      "Только нативную браузерную валидацию формы",
      "Серверный доступ к базе данных с клиента"
    ],
    "correctIndex": 0,
    "explanation": "Fetchers запускают actions или loaders в фоновом режиме, пока текущий UI остаётся на месте.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Каковы основные состояния fetcher?",
    "options": [
      "mounted, active, done",
      "posting, fetching, cached",
      "idle, submitting пока работает action, и loading пока данные ревалидируются или загружаются",
      "только waiting, ready, error"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.state проходит через idle, submitting и loading по мере протекания отправок и загрузок.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Как fetcher может загрузить данные с GET-маршрута без отправки?",
    "options": [
      "С помощью fetcher.submit с методом get только для actions",
      "С помощью fetcher.load(url), который вызывает loader этого маршрута и сохраняет результат в fetcher.data",
      "Вызвав функцию loader напрямую",
      "Установив fetcher.state вручную"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.load выдаёт запрос данных к целевому loader и предоставляет результат отдельно.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Что содержит fetcher.formData во время отправки fetcher?",
    "options": [
      "Данные loader страницы",
      "Только прогресс загрузки файла",
      "Заголовки ответа сервера",
      "Отправленные поля формы во время отправки, что позволяет оптимистичный UI"
    ],
    "correctIndex": 3,
    "explanation": "Во время отправки ожидающий FormData доступен, на что опирается оптимистичный рендер.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "optimistic-ui"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Что предоставляет useNavigation().formData во время обычной отправки Form?",
    "options": [
      "Постоянные данные action после завершения",
      "Поля формы в процессе отправки для текущей навигации",
      "Params loader для следующего маршрута",
      "Значения cookie"
    ],
    "correctIndex": 1,
    "explanation": "Навигационный formData существует во время отправки и очищается после, полезен для оптимистичного UI при навигациях.",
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
    "question": "После успешного action какие loaders обычно ревалидируются?",
    "options": [
      "Каждый loader во всём приложении",
      "Только корневой loader",
      "Никакие, если нет ручного перенаправления",
      "Loaders текущих активных маршрутов, плюс маршруты, загруженные через fetchers по необходимости"
    ],
    "correctIndex": 3,
    "explanation": "Ревалидация фреймворка обновляет данные активных маршрутов после завершения мутаций.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Какую информацию получает shouldRevalidate для решения о повторном запуске loader?",
    "options": [
      "Флаги, такие как actionResult, текущий и следующий URL, и детали формы, например formMethod и formAction",
      "Только возвращаемое значение loader",
      "Схему базы данных",
      "Props компонента"
    ],
    "correctIndex": 0,
    "explanation": "shouldRevalidate может проверить, как навигация или мутация запустила ревалидацию, и пропустить не относящиеся к делу перезагрузки.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Как компоненты могут вручную запускать ревалидацию после клиентских изменений?",
    "options": [
      "Только вызвав window.location.reload",
      "Мутируя loaderData напрямую",
      "С помощью useRevalidator().revalidate()",
      "Отправив событие storage"
    ],
    "correctIndex": 2,
    "explanation": "Хук revalidator повторно запускает активные loaders по требованию.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Какой encType требуется для Form, загружающей файлы?",
    "options": [
      "application/json",
      "text/plain",
      "только application/x-www-form-urlencoded",
      "multipart/form-data"
    ],
    "correctIndex": 3,
    "explanation": "Поля файлов отправляются как multipart form data, чтобы бинарное содержимое сохранилось.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Как action читает загруженные поля и файлы из отправки?",
    "options": [
      "Ожидая request.formData() и используя get или getAll для имён полей",
      "Из useLoaderData в action",
      "Только из request.json",
      "Из URL searchParams для файлов"
    ],
    "correctIndex": 0,
    "explanation": "Actions парсят отправки с помощью formData(), что включает файловые записи для полей ввода.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Как обычно серверно определяется значение чекбокса?",
    "options": [
      "Он всегда отправляет boolean false, когда не отмечен",
      "Только через скрытое поле ввода с именем checked",
      "По присутствию в FormData (часто строка on) против отсутствия, когда не отмечен",
      "Чтением cookie"
    ],
    "correctIndex": 2,
    "explanation": "Неотмеченные чекбоксы ничего не отправляют, поэтому проверки присутствия — обычный паттерн.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Почему скрытым полям формы никогда нельзя доверять в вопросах авторизации или цен?",
    "options": [
      "Скрытые поля по умолчанию шифруются",
      "Пользователи могут подделывать любые отправляемые значения до их попадания на сервер",
      "Фреймворк валидирует их автоматически",
      "Их нельзя изменить в браузерных инструментах"
    ],
    "correctIndex": 1,
    "explanation": "Все отправляемые клиентом значения недоверенны и должны ревалидироваться на сервере.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Какую встроенную защиту формы фреймворка получают от межсайтовых POST?",
    "options": [
      "Проверки same-origin, такие как сверка Origin с Host для отправок формы",
      "Автоматические вызовы CAPTCHA",
      "Шифрование каждого поля",
      "Полное отключение cookie"
    ],
    "correctIndex": 0,
    "explanation": "Фреймворк отклоняет межсайтовые отправки формы, чей Origin не совпадает, добавляя устойчивость к CSRF для форм приложения.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Как можно уменьшить двойную отправку в UI, пока мутация выполняется?",
    "options": [
      "Полагаясь на то, что сервер всегда игнорирует дубликаты",
      "Предотвратив перенаправление после POST",
      "Отключить элементы отправки на основе состояния отправки навигации или fetcher",
      "Используя GET-формы для мутаций"
    ],
    "correctIndex": 2,
    "explanation": "Ожидающее состояние навигации или fetcher позволяет UI отключать кнопки во время отправки.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "fetchers"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Чем fetcher отличается от useNavigation в отношении loaders других страниц?",
    "options": [
      "Fetchers никогда не запускают loaders",
      "Fetcher может загружать или отправлять на неактивные маршруты без изменения текущего местоположения",
      "Fetchers всегда навигируют",
      "Fetchers работают только в корневом маршруте"
    ],
    "correctIndex": 1,
    "explanation": "Fetchers отделяют фоновые вызовы данных от текущего местоположения.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "navigation"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Когда fetcher.submit адресует action другого маршрута, где появляются его возвращённые данные?",
    "options": [
      "Только в компоненте целевого маршрута",
      "Автоматически объединяются в данные loader",
      "В document.title",
      "В экземпляре fetcher.data этого fetcher, а не в useActionData текущей страницы"
    ],
    "correctIndex": 3,
    "explanation": "Каждый fetcher владеет своими данными отдельно от данных action маршрута.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Как можно использовать несколько независимых fetchers на одной странице?",
    "options": [
      "На один маршрут допустим только один fetcher",
      "Вызывать useFetcher несколько раз, необязательно с отдельными ключами",
      "Fetchers должны разделять fetcher страницы",
      "Использовать один fetcher и перезапрашивать вручную"
    ],
    "correctIndex": 1,
    "explanation": "Каждый вызов useFetcher независим; ключи помогают идентифицировать и адресовать их.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Что обновляет оптимистичный UI, когда серверный action в итоге терпит неудачу?",
    "options": [
      "Оптимистичное значение сохраняется навсегда",
      "Страница всегда аварийно переходит к boundary",
      "Данные action перезаписывают объект с ошибкой",
      "Ревалидация восстанавливает авторитетные данные loader, заменяя оптимистичную догадку"
    ],
    "correctIndex": 3,
    "explanation": "Ревалидация после завершения сверяет оптимистичный UI с серверной истиной, включая случаи ошибок.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Какой распространённый паттерн оптимистичного UI с fetcher?",
    "options": [
      "Рендерить ожидающий элемент из fetcher.formData, пока fetcher.state равен submitting",
      "Рендерить из actionData до отправки",
      "Использовать document.cookie для ожидающих элементов",
      "Скрывать список до завершения POST"
    ],
    "correctIndex": 0,
    "explanation": "Ожидающие данные формы дают мгновенную обратную связь, пока работает action.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Какая проблема с временными клиентскими идентификаторами возникает в оптимистичных списках?",
    "options": [
      "Server-идентификаторы случайны при каждом рендере",
      "Ключи нельзя менять после вставки",
      "Временные id позже нужно сверить с серверными id после ревалидации",
      "Оптимистичным элементам ключ не нужен до сохранения"
    ],
    "correctIndex": 2,
    "explanation": "Оптимистичные строки обычно используют временные ключи, которые заменяются настоящими записями после ревалидации.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Как action может объявить статус 400, при этом возвращая ошибки полей как данные?",
    "options": [
      "Выбросить data(errors, { status: 400 })",
      "Перенаправить только с ошибками в URL",
      "Установить статус в компоненте",
      "Вернуть data(errors, { status: 400 })"
    ],
    "correctIndex": 3,
    "explanation": "data() прикрепляет статус к возвращаемым данным, поэтому ошибки остаются доступны форме.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Что очищает actionData для маршрута?",
    "options": [
      "Последующая навигация или жизненный цикл отправки этого маршрута заменяет или очищает его",
      "Никогда, пока браузер не закроется",
      "Только жёсткая перезагрузка",
      "Только если action выбрасывает ошибку"
    ],
    "correctIndex": 0,
    "explanation": "Данные action эфемерны для каждой отправки и состояния навигации.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Почему GET неуместен для мутаций в формах и fetchers?",
    "options": [
      "GET не может нести никаких данных",
      "Браузеры блокируют GET-формы",
      "GET-запросы ожидаются безопасными и могут префетчиться, кэшироваться или повторяться",
      "Actions по протоколу принимают только POST"
    ],
    "correctIndex": 2,
    "explanation": "Мутации принадлежат методам вроде POST, чтобы кэши и prefetch никогда не вызывали побочных эффектов.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Что возвращает FormData.getAll для повторяющихся имён полей?",
    "options": [
      "Только последнее значение",
      "Массив всех значений, отправленных под этим именем, в порядке отправки",
      "Всегда строку, соединённую запятыми",
      "Ошибку при дубликатах"
    ],
    "correctIndex": 1,
    "explanation": "getAll сохраняет многозначные поля, например мультиселекты и повторяющиеся поля ввода.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Как работает progressive enhancement для Form фреймворка без JavaScript?",
    "options": [
      "Браузер нативно отправляет запрос на URL action, и фреймворк отвечает перенаправлением или HTML",
      "Форма без JS ничего не делает",
      "Требуется service worker",
      "Пользователь отправляется на статическую страницу"
    ],
    "correctIndex": 0,
    "explanation": "Формы фреймворка — это настоящие HTML-формы, поэтому они работают до гидрации и без JS.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "deployment"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Что происходит, если JS вызывает e.preventDefault() в обработчике onSubmit Form и больше ничего не делает?",
    "options": [
      "Фреймворк всё равно отправляет форму",
      "Action всегда запускается",
      "Отправка браузером останавливается, и action не запускается, если код не отправит форму вручную",
      "Автоматически происходит перенаправление"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault отменяет нативный путь отправки, контролируемый фреймворком.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Как показываются ошибки fetcher.load?",
    "options": [
      "Они появляются в fetcher.data как ошибки",
      "Они всплывают до ближайшего ErrorBoundary ветки отправляющего маршрута",
      "Они молча игнорируются",
      "Они всегда становятся actionData"
    ],
    "correctIndex": 1,
    "explanation": "Выброшенные ошибки loader при загрузках fetcher следуют распространению до boundary.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "error-boundaries"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "В чём разница для UX между возвратом ошибок и выбросом их в action?",
    "options": [
      "Выброс лучше показывает внутристрочные ошибки полей",
      "Возврат всегда показывает boundary",
      "Разницы нет",
      "Возврат показывает ошибки инлайн в всё ещё отрендеренной форме; выброс заменяет страницу boundary"
    ],
    "correctIndex": 3,
    "explanation": "Выбор между инлайн-обратной связью и полноценной страницей ошибки — ключевое различие для UX.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Почему нужно валидировать на сервере, даже если существует клиентская валидация?",
    "options": [
      "Серверная валидация всегда быстрее",
      "Клиентские проверки — только для UX и их можно обойти; серверная валидация — граница безопасности",
      "Клиенты не могут отправить невалидные данные",
      "TypeScript гарантирует безопасность во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Авторитетная валидация и авторизация должны происходить в loaders и actions.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Каким становится revalidate после завершения fetcher POST?",
    "options": [
      "Остаётся idle, потому что fetchers пропускают ревалидацию",
      "Навсегда становится submitting",
      "Происходит навигация на маршрут fetcher",
      "Состояние UseRevalidator переходит в loading, пока активные loaders обновляются, затем в idle"
    ],
    "correctIndex": 3,
    "explanation": "Мутации через fetchers также запускают ревалидацию активных данных.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Как форма может указать целевой маршрут для fetcher на той же странице?",
    "options": [
      "Установить prop action формы Form или fetcher равным пути этого маршрута",
      "Установить cookie с id маршрута",
      "Вызвать useNavigate после отправки",
      "Импортировать целевой action"
    ],
    "correctIndex": 0,
    "explanation": "URL action определяет, какой action маршрута обрабатывает отправку.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Что возвращает успешная загрузка fetcher в fetcher.data?",
    "options": [
      "Данные loader текущей страницы",
      "Данные action последнего POST",
      "Возвращаемое значение loader целевого маршрута, типизированное отдельно от данных loader страницы",
      "Undefined до отправки"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.load повторяет запрос данных loader, ограниченный fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Почему actions должны возвращать перенаправления после создания ресурсов, а не сами новые данные?",
    "options": [
      "Возвращаемые данные нельзя типизировать",
      "Перенаправления требуются HTTP для POST",
      "Actions не могут возвращать объекты",
      "Перенаправления дают чистый URL, поддерживают безопасный для обновления PRG и позволяют loaders поставлять канонические данные"
    ],
    "correctIndex": 3,
    "explanation": "PRG сохраняет URL доступными для обмена и избегает дублирующих отправок при обновлении.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Какова роль атрибутов name в формах фреймворка?",
    "options": [
      "Они становятся ключами FormData, которые action читает на сервере",
      "Они автоматически устанавливают CSS-классы",
      "Они становятся параметрами маршрута",
      "Они должны совпадать с ключами состояния компонента"
    ],
    "correctIndex": 0,
    "explanation": "Серверные actions парсят поля по именам их полей ввода.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Как useSubmit соотносится с fetchers?",
    "options": [
      "Он заменяет loaders",
      "Он всегда создаёт fetcher",
      "useSubmit — это хуковая форма отправки без рендера элемента Form, с семантикой навигации",
      "Он автоматически валидирует файлы"
    ],
    "correctIndex": 2,
    "explanation": "useSubmit отправляет программно через роутер, подобно fetcher, но на основе навигации.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "fetchers"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Что происходит с ожидающим оптимистичным UI, если action перенаправляет на другую страницу?",
    "options": [
      "Оптимистичное состояние сохраняется между страницами",
      "Оптимистичная страница заменяется целью перенаправления и её данными loader",
      "Пока идёт оптимистичная отрисовка, перенаправление игнорируется",
      "Fetchers отменяют перенаправление"
    ],
    "correctIndex": 1,
    "explanation": "Перенаправления фиксируют новую навигацию, отбрасывая предыдущий оптимистичный вид.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "navigation"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Когда loader должен использовать shouldRevalidate, чтобы вернуть false при изменениях поиска?",
    "options": [
      "Когда изменение несвязанных query-параметров не должно без необходимости перезапрашивать дорогие данные",
      "Всегда при любой навигации",
      "Никогда, его игнорируют",
      "Только для POST-запросов"
    ],
    "correctIndex": 0,
    "explanation": "Кастомный shouldRevalidate может сравнивать URL, чтобы избежать избыточных вызовов loader.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Чем помогает fetcher.key?",
    "options": [
      "Шифрованием данных fetcher",
      "Установкой имён cookie",
      "Придаёт fetcher стабильную идентичность, чтобы компоненты могли находить его по ключу",
      "Именованием параметров loader"
    ],
    "correctIndex": 2,
    "explanation": "Fetchers с ключами можно получить с помощью useFetcher(key) в другом месте дерева.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Для чего используется action в стиле resource?",
    "options": [
      "Для рендера форм",
      "Для обработки POST-загрузок или webhook-подобных конечных точек, возвращающих Response без UI",
      "Для хранения сессионных данных",
      "Для замены loaders"
    ],
    "correctIndex": 1,
    "explanation": "Actions на resource-маршрутах могут обрабатывать бинарные или машинные POST и возвращать обычные ответы.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "file-uploads"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Как файловые поля ввода отображаются в записи FormData в action?",
    "options": [
      "Автоматически как строки base64",
      "Как query-параметры URL",
      "Как данные loader",
      "Как значения File под именем поля ввода, извлекаемые через get или getAll"
    ],
    "correctIndex": 3,
    "explanation": "Multipart-отправки доставляют объекты File серверному action.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Каков риск доверия клиентски сгенерированным id в actions?",
    "options": [
      "Id всегда шифруются",
      "Атакующие могут подделывать id для мутации записей других пользователей без серверных проверок авторизации",
      "Фреймворк автоматически проверяет владение",
      "Клиентские id нельзя изменить"
    ],
    "correctIndex": 1,
    "explanation": "Actions должны авторизовать каждый id относительно аутентифицированного пользователя на сервере.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Что обычно означает состояние loading у fetcher после отправки?",
    "options": [
      "Только скачивание загруженного файла",
      "Ожидание гидрации",
      "Произошла ошибка",
      "Ревалидацию loaders или загрузку последующих данных перед возвратом в idle"
    ],
    "correctIndex": 3,
    "explanation": "После отправки fetcher переходит в loading, пока завершается ревалидация.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Почему actions должны возвращать структурированные объекты ошибок вместо обычных строк для много-полевых форм?",
    "options": [
      "Компоненты могут надёжно отображать сообщения на отдельные поля",
      "Строки нельзя рендерить",
      "Объекты автоматически фокусируют поля ввода",
      "Структурированные данные позволяют только серверную i18n"
    ],
    "correctIndex": 0,
    "explanation": "Ошибки с ключами полей делают инлайн-обратную связь валидации поддерживаемой.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Дано: export async function action({ request }) { const title = (await request.formData()).get(\"title\"); await db.create({ title }); return redirect(\"/posts\"); } Что происходит после валидного POST?",
    "options": [
      "Форма остаётся только с actionData",
      "Компонент автоматически отправляет POST снова",
      "Создаётся запись, и клиент переходит на /posts со свежими данными loader",
      "Рендерится ErrorBoundary"
    ],
    "correctIndex": 2,
    "explanation": "Action выполняет мутацию, затем делает redirect (PRG), а целевые loader повторно запускаются для получения свежих данных.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Дано: return data({ email: \"Invalid\" }, { status: 400 }); из action, что получит useActionData в этом маршруте?",
    "options": [
      "Ничего, потому что статус 400 вызывает исключение",
      "Redirect на страницу ошибки",
      "Только код статуса",
      "Объект { email: \"Invalid\" }, а форма при этом остаётся отрендеренной"
    ],
    "correctIndex": 3,
    "explanation": "Возврат data со статусом сохраняет полезную нагрузку доступной как action data для встроенных ошибок.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Дано: throw new Response(\"Nope\", { status: 403 }); в action, что рендерится?",
    "options": [
      "Ближайший ErrorBoundary с кодом 403",
      "Форма с actionData, содержащим Nope",
      "Тихий redirect домой",
      "Данные loader без изменений и без UI ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Выброшенные Response раскручиваются до границ ошибок, а не становятся action data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Дано const f = useFetcher(); f.submit({ title: \"Hi\" }, { method: \"post\", action: \"/posts\" }); пока идёт отправка, каким будет f.state?",
    "options": [
      "loading",
      "idle",
      "submitting",
      "success"
    ],
    "correctIndex": 2,
    "explanation": "Отправка через fetcher устанавливает состояние submitting до ответа action.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Дано const f = useFetcher(); f.load(\"/api/stats\"); после успешного разрешения, где окажутся данные статистики?",
    "options": [
      "В useLoaderData текущего маршрута",
      "В f.data",
      "В useActionData",
      "Только в состоянии навигации"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.load сохраняет результат целевого loader в этом экземпляре fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Дано fetcher для удаления элемента списка, где компонент проверяет f.formData?.get(\"id\") === item.id && f.state !== \"idle\", что показывается во время удаления?",
    "options": [
      "Оптимистичный стиль удаления только для этого элемента",
      "Стиль удаления для каждого элемента",
      "Ничего, потому что formData недоступен",
      "Полная навигация страницы"
    ],
    "correctIndex": 0,
    "explanation": "Сопоставление ожидающего formData с id строки позволяет показывать оптимистичный UI для отдельного элемента.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Дано код action: const fd = await request.formData(); const agree = fd.get(\"agree\"); при снятом флажке checkbox, чему будет равно agree?",
    "options": [
      "Строке \"false\"",
      "Строке \"on\"",
      "null",
      "Булеву false"
    ],
    "correctIndex": 2,
    "explanation": "Снятые checkbox отсутствуют в FormData, поэтому get возвращает null.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Дано inputs с name=\"tag\", повторённым три раза, что возвращает fd.getAll(\"tag\")?",
    "options": [
      "Только третье значение",
      "Массив из трёх отправленных значений по порядку",
      "Одну строку через запятую",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "getAll собирает все значения для повторяющихся имён полей.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Дано <Form method=\"get\"><input name=\"q\" defaultValue=\"shoes\"/></Form>, после отправки навигация ведёт куда?",
    "options": [
      "На POST к action",
      "На /shoes как путь",
      "Нигде без JS-форм",
      "На текущий URL action с ?q=shoes"
    ],
    "correctIndex": 3,
    "explanation": "GET-формы кодируют поля в строку запроса.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Дано const nav = useNavigation(); во время POST из Form, какими будут nav.state и nav.formData?",
    "options": [
      "loading без данных формы",
      "submitting, при этом ожидающие поля доступны",
      "idle с action data",
      "submitting с данными loader"
    ],
    "correctIndex": 1,
    "explanation": "Отправки форм проявляются как навигация submitting с доступным formData.",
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
    "question": "Дано shouldRevalidate({ actionResult, currentUrl, nextUrl }) { return actionResult !== undefined; } после обычной навигации по ссылке loader делают что?",
    "options": [
      "Всегда повторно запускаются",
      "Делают redirect",
      "Выбрасывают исключение",
      "Пропускаются для этой навигации, потому что результата action нет"
    ],
    "correctIndex": 3,
    "explanation": "Этот предикат привязывает ревалидацию к мутациям и пропускает обычные навигации.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Дано const revalidator = useRevalidator(); revalidator.state равен \"loading\", что происходит?",
    "options": [
      "Активные loader повторно запускаются из-за вызова revalidate или мутации",
      "Отправляется форма",
      "Браузер не в сети",
      "Гидратация не удалась"
    ],
    "correctIndex": 0,
    "explanation": "Состояние loading у revalidator сигнализирует о идущей ревалидации loader.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Дано fetcher делает POST на /other и возвращает данные, что получает useActionData на текущей странице?",
    "options": [
      "Возвращённые данные, слитые со страницей",
      "Данные loader маршрута /other",
      "Ничего; результат находится в fetcher.data этого fetcher",
      "Ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Результаты fetcher для другого маршрута остаются привязанными к экземпляру fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Дано <Form encType=\"multipart/form-data\"><input type=\"file\" name=\"avatar\"/></Form>, action читает файл через что?",
    "options": [
      "request.json().avatar",
      "searchParams.get(\"avatar\")",
      "useLoaderData",
      "formData.get(\"avatar\") как File"
    ],
    "correctIndex": 3,
    "explanation": "Multipart-формы передают записи File по имени input.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Дано Form с onSubmit={(e) => e.preventDefault()} и больше никаким кодом, что делает отправка такой формы?",
    "options": [
      "Ничего не доходит до action",
      "Action всё равно запускается",
      "Fetcher автоматически отправляет данные",
      "Страница переходит на URL action"
    ],
    "correctIndex": 0,
    "explanation": "preventDefault отменяет отправку фреймворком, если только код не отправляет данные вручную.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Дано код action, который проверяет данные и возвращает { errors: { title: \"Required\" } } без data(), компонент читает errors из чего?",
    "options": [
      "useLoaderData",
      "Только fetcher.data",
      "useActionData (или свойства actionData) этого маршрута",
      "Параметров поиска в URL"
    ],
    "correctIndex": 2,
    "explanation": "Возвращённые ошибки — это action data, отличающиеся от данных loader.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Дано два fetcher a = useFetcher(\"a\") и b = useFetcher(\"b\"), отправка через a обновляет что?",
    "options": [
      "Данные обоих fetcher",
      "Только a.data и a.state; b независим",
      "Данные loader страницы напрямую",
      "Глобальное состояние fetcher"
    ],
    "correctIndex": 1,
    "explanation": "Независимые fetcher хранят отдельные состояние и данные.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Дано оптимистичный код, который рендерит fetcher.formData.get(\"title\") во время отправки, после ревалидации сервером список покажет что?",
    "options": [
      "Авторитетные серверные записи, включая новый элемент",
      "Только оптимистичное название навсегда",
      "Пустой список до перезагрузки",
      "Отправленный объект FormData"
    ],
    "correctIndex": 0,
    "explanation": "Ревалидация заменяет оптимистичные заглушки серверной правдой.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Дано: export async function action({ request }) { if (request.method !== \"POST\") throw new Response(null, { status: 405 }); ... } fetcher GET-загрузка на этот маршрут обрабатывается чем?",
    "options": [
      "Action с кодом 405 только через fetcher",
      "Ничем, потому что GET заблокирован",
      "Loader, а не action",
      "Рендер компонента"
    ],
    "correctIndex": 2,
    "explanation": "GET-запросы направляются в loader; проверки метода в action касаются только глаголов мутации.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "loaders"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Дано скрытое поле input name=\"price\" value=\"1\" для товара, который обычно стоит 100, безопасный action должен сделать что?",
    "options": [
      "Доверять 1, потому что форму рендерил сервер",
      "Игнорировать отправленную цену или перепроверять её по серверным данным и авторизации",
      "Хешировать её с помощью сессионной cookie",
      "Передать её в loader только для проверки"
    ],
    "correctIndex": 1,
    "explanation": "Скрытые поля можно подделать; цены и разрешения решаются на сервере.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Дано cross-site POST-форма с evil.example на action приложения, проверки same-origin обычно приводят к чему?",
    "options": [
      "Action запускается и устанавливает cookie",
      "Записывается только предупреждение",
      "Redirect на вредоносный сайт",
      "Отправка отклоняется ещё до запуска action с клиентским ответом об ошибке"
    ],
    "correctIndex": 3,
    "explanation": "Проверка Origin против Host блокирует cross-site отправки форм.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Дано disabled={nav.state === \"submitting\"} на кнопке отправки, во время отправки кнопка находится в каком состоянии?",
    "options": [
      "Всегда активна",
      "Отключена, что снижает риск случайных двойных отправок",
      "Удалена из DOM",
      "Преобразована в ссылку"
    ],
    "correctIndex": 1,
    "explanation": "Ожидающее состояние навигации можно использовать для управления отключёнными элементами управления.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Дано fetcher.submit(new FormData(form), { method: \"post\" }), где у формы нет свойства action, отправка нацелена куда?",
    "options": [
      "Всегда на корневой action",
      "На ближайший родительский loader",
      "На случайный совпавший маршрут",
      "На action текущего маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Без явного action отправки по умолчанию идут в текущий маршрут.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Дано useSubmit()( { q: \"x\" }, { method: \"get\" } ) на /search, результатом будет что?",
    "options": [
      "Навигация на /search?q=x с повторным запуском loader для поисковых данных",
      "Только фоновый результат fetcher",
      "Вызов action",
      "POST-мутация"
    ],
    "correctIndex": 0,
    "explanation": "useSubmit с GET выполняет навигацию так же, как отправка поисковой формы.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Дано action возвращает redirect(\"/posts/1\") после создания, обновление получившейся страницы делает что?",
    "options": [
      "Повторно отправляет форму и дублирует запись",
      "Снова запускает action",
      "Повторно делает GET страницы без повторной отправки POST создания",
      "Показывает пустую форму"
    ],
    "correctIndex": 2,
    "explanation": "PRG делает обновления безопасными GET-запросами нового ресурса.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Дано fetcher в состоянии loading сразу после того, как его POST action вернул результат, loader делают что?",
    "options": [
      "Загружают HTML страницы",
      "Повторяют POST",
      "Ждут гидратации",
      "Ревалидируют данные активных маршрутов, прежде чем fetcher вернётся в idle"
    ],
    "correctIndex": 3,
    "explanation": "Состояние loading у fetcher следует за отправкой во время ревалидации.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Дано: const fd = await request.formData(); const file = fd.get(\"doc\"); if (!(file instanceof File)) return data({ error: \"File required\" }, { status: 400 }); Если файл не выбран, пользователь видит что?",
    "options": [
      "Форму снова с возвращённым сообщением об ошибке",
      "Ошибку файла в ErrorBoundary",
      "Пустую отправку",
      "Документ, созданный пустым"
    ],
    "correctIndex": 0,
    "explanation": "Возврат 400 с data оставляет пользователя на форме с обратной связью.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "file-uploads"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Дано шаблон checkbox: fd.get(\"newsletter\") !== null, отмеченное состояние было отправлено как on, какое булево значение даёт проверка?",
    "options": [
      "false",
      "Строку on как булево значение",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Присутствие в FormData — надёжный сигнал отмеченного состояния.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Дано Optimistic UI с использованием useNavigation().formData в обычном списке Form, после завершения, но до ревалидации, отрендеренный список опирается на что?",
    "options": [
      "Сохранённый navigation formData",
      "Данные loader, обновлённые ревалидацией",
      "Копии в local storage",
      "Возвращённое значение action, эхо которого длится вечно"
    ],
    "correctIndex": 1,
    "explanation": "Navigation formData очищается после отправки; дальше работают ревалидированные данные loader.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "navigation"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Дано action, который неявно возвращает undefined, поведение фреймворка лучше всего описывается как что?",
    "options": [
      "Action data равен undefined, и может появиться предупреждение для разработки; возвращайте явные данные или redirect",
      "Он автоматически делает redirect домой",
      "Он всегда выбрасывает TypeError",
      "Он повторно использует предыдущие action data"
    ],
    "correctIndex": 0,
    "explanation": "Action следует явно возвращать данные или Response, чтобы избежать неоднозначности.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Дано fetcher.load(\"/missing\"), где ни один маршрут не совпадает, результат проявляется как что?",
    "options": [
      "fetcher.data, содержащий пустой объект",
      "Тихое состояние idle",
      "Ошибка, обработанная ближайшим ErrorBoundary с кодом 404",
      "Redirect домой"
    ],
    "correctIndex": 2,
    "explanation": "Неудачные загрузки fetcher идут по обычному распространению ошибок.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "error-boundaries"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Дано поля формы с именами user[email] как обычные имена input, action должен разбирать ключи как?",
    "options": [
      "Как автоматически вложенные объекты от фреймворка",
      "Как литеральные строковые ключи FormData, если приложение само не реализует разбор в скобках",
      "Как параметры URL",
      "Как cookie"
    ],
    "correctIndex": 1,
    "explanation": "Ключи FormData — плоские строки; вложенное именование — это соглашение приложения, которое разбирают вручную.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Дано action использует request.formData() дважды, почему второе await request.formData() обычно всё равно работает в framework action, но не везде для сырых тел?",
    "options": [
      "Тела можно читать бесконечно в браузерах",
      "formData кэшируется в Response, а не в Request",
      "Action повторно отправляют запрос",
      "Фреймворк разбирает тело для action, поэтому formData — поддерживаемый API; правила клонирования сырого запроса вне action отличаются"
    ],
    "correctIndex": 3,
    "explanation": "Используйте поддерживаемый API formData в action вместо ручного чтения тела.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Дано кнопка удаления в форме, которая отправляет id=3, и оптимистичное удаление по ключу navigation.formData, во время отправки строка показывает что?",
    "options": [
      "Визуальное изменение невозможно",
      "Строка оформлена как ожидающая удаления, потому что id 3 совпадает с ожидающими данными формы",
      "Только спиннер загрузки на всю страницу",
      "Строка навсегда удалена до подтверждения сервером во всех случаях"
    ],
    "correctIndex": 1,
    "explanation": "Ожидающие данные формы, совпадающие с id, задают оптимистичную стилизацию удаления.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Дано: return data(null, { status: 204 }); из action, что получит useActionData?",
    "options": [
      "ErrorBoundary",
      "Redirect",
      "Предыдущие action data",
      "null как action data с намерением ответа 204 для fetcher"
    ],
    "correctIndex": 3,
    "explanation": "data() может нести null-полезные нагрузки с явными статусами для эндпоинтов мутаций.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "typescript"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Дано поисковая страница с loader, читающим q, и GET-форма, переход с ?q=a на ?q=b запускает что?",
    "options": [
      "Loader повторно запускается, потому что URL изменился и searchParams теперь дают b",
      "Ничего, потому что GET-формы пропускают loader",
      "Только компонент перерендеривается с устаревшим a",
      "Action вместо loader"
    ],
    "correctIndex": 0,
    "explanation": "Поисковые навигации управляются loader; новые значения запроса дают новые данные loader.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "loaders"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Дано состояние fetcher переходит submitting в loading в idle для POST, средняя фаза loading означает что?",
    "options": [
      "Action запускается дважды",
      "Повтор загрузки",
      "Идёт ревалидация или последующая загрузка",
      "Очередь офлайн в браузере"
    ],
    "correctIndex": 2,
    "explanation": "Loading после action охватывает ревалидацию до перехода в idle.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Дано action проверяет владение: const post = await db.get(id); if (post.ownerId !== user.id) throw new Response(null, { status: 403 }); при редактировании чужого поста результатом будет что?",
    "options": [
      "Правка сохранится, потому что id публичны",
      "Поле сообщения об ошибке в FormData",
      "Тихий успех",
      "ErrorBoundary с кодом 403 и никакой мутации"
    ],
    "correctIndex": 3,
    "explanation": "Серверная авторизация в action предотвращает мутации с подделанными id.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Дано две последовательные отправки через один и тот же экземпляр fetcher, вторая отправка во время первой обычно делает что?",
    "options": [
      "Она заменяет/вытесняет ожидающую работу fetcher в зависимости от тайминга; отдельные fetcher избегают коллизий",
      "Всегда идеально встаёт в очередь",
      "Всегда синхронно выбрасывает исключение",
      "Дважды выполняет навигацию"
    ],
    "correctIndex": 0,
    "explanation": "Повторное использование одного fetcher для параллельной работы может вызвать коллизии; независимые fetcher безопаснее.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Дано Form с method=\"post\", но без свойства action внутри дочернего компонента маршрута, какой action её обрабатывает?",
    "options": [
      "Всегда корневой action",
      "Автоматически action родительского layout",
      "Action маршрута, который контекстно рендерит форму (ближайший маршрут)",
      "Никакой action без явного свойства"
    ],
    "correctIndex": 2,
    "explanation": "Отправка формы по умолчанию нацелена на URL action рендерящего маршрута.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Дано валидация возвращена как data со статусом 400, HTTP-ответ для отправки через fetcher несёт что?",
    "options": [
      "Всегда статус 200",
      "Статус 400 и полезную нагрузку ошибки в fetcher.data",
      "Redirect на страницу формы",
      "Тело ErrorBoundary"
    ],
    "correctIndex": 1,
    "explanation": "Статус из data() учитывается и для ответов fetcher.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Дано оптимистичный элемент с временным id tmp-1 и серверным id 42 после ревалидации, ключ списка должен стать каким?",
    "options": [
      "42 из авторитетных данных loader",
      "tmp-1 навсегда",
      "Ключом FormData",
      "Случайным ключом при каждом рендере"
    ],
    "correctIndex": 0,
    "explanation": "Сверяйте временные оптимистичные ключи с серверными записями после ревалидации.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Дано итерация записей request.formData() через forEach(([key, value]) => ...) даёт какие пары?",
    "options": [
      "Только текстовые поля",
      "Заголовки запроса",
      "Имя и значение каждого отправленного поля, включая объекты File для файлов",
      "Параметры loader"
    ],
    "correctIndex": 2,
    "explanation": "Записи FormData перечисляют все отправленные поля.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Дано action ждёт медленный внешний API, а клиент уходит, передача request.signal в fetch делает что?",
    "options": [
      "Гарантирует завершение",
      "Отменяет внешний fetch при срабатывании сигнала",
      "Преобразует его в loader",
      "Автоматически повторяет с backoff"
    ],
    "correctIndex": 1,
    "explanation": "Распространение сигнала отменяет нижестоящую работу при отмене запросов.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Дано: if (fetcher.state === \"submitting\") return optimisticList; после idle компонент должен рендерить что?",
    "options": [
      "fetcher.formData навсегда",
      "Только последние action data",
      "Ничего до перезагрузки",
      "Серверные данные loader (возможно, через props), а не ожидающие данные формы"
    ],
    "correctIndex": 3,
    "explanation": "Оптимистичный рендер — это наложение на время ожидания поверх авторитетных данных loader.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Дано POST action возвращает redirect() через throw redirect(\"/done\"), отправка через fetcher завершается чем?",
    "options": [
      "fetcher.data, содержащим объект с URL redirect",
      "Навигацией на /done, а не полезной нагрузкой fetcher.data",
      "ErrorBoundary",
      "Тихим no-op"
    ],
    "correctIndex": 1,
    "explanation": "Выброшенные redirect следуются как навигации даже из мутаций.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Дано поля email и password, отправленные в login action, атрибуты name становятся серверными ключами как?",
    "options": [
      "Автоматически user.email",
      "Cookie с именем email",
      "Сегментами пути URL",
      "formData.get(\"email\") и formData.get(\"password\")"
    ],
    "correctIndex": 3,
    "explanation": "Имена input напрямую отображаются в ключи FormData в action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Дано shouldRevalidate безусловно возвращает false, после action страница может показать что?",
    "options": [
      "Устаревшие данные loader до принудительной ревалидации или навигации",
      "Всё равно свежие данные",
      "Ошибку",
      "Action data, слитые в loader"
    ],
    "correctIndex": 0,
    "explanation": "Отказ от ревалидации обменивает свежесть на экономию запросов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Дано fetcher.load на маршрут, чей loader выбрасывает redirect, fetcher завершается где?",
    "options": [
      "fetcher.data равен Response",
      "Текст ErrorBoundary с кодом 302",
      "Следует redirect к целевой странице/данным, а не сохраняет полезную нагрузку redirect",
      "Idle без изменений"
    ],
    "correctIndex": 2,
    "explanation": "Redirect из loader — это инструкции навигации и в протоколе данных тоже.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Дано action разбирает тело в стиле JSON API вместо formData для поста формы, правильный разбор — что?",
    "options": [
      "request.json() для multipart-форм",
      "searchParams для полей файлов",
      "Cookie для полей",
      "await request.formData() для постов форм; разбор JSON относится к API-эндпоинтам с JSON-телами"
    ],
    "correctIndex": 3,
    "explanation": "Подбирайте разбор тела под отправленный encType.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Какой компонент рендерится, когда loader или action выбрасывает неожиданную ошибку?",
    "options": [
      "Ближайший экспорт ErrorBoundary в совпавшей ветке маршрутов",
      "Всегда встроенная страница ошибки браузера",
      "Компонент по умолчанию с частичными данными",
      "Автоматический redirect домой"
    ],
    "correctIndex": 0,
    "explanation": "Экспорты ErrorBoundary перехватывают выброшенные ошибки и рендерят запасной UI с обработкой статуса.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Как ErrorBoundary может проверить статус выброшенного Response?",
    "options": [
      "Читая error.status напрямую во всех случаях",
      "Разбирая document.title",
      "С помощью isRouteErrorResponse(error) из API фреймворка/данных",
      "Только в серверных логах"
    ],
    "correctIndex": 2,
    "explanation": "isRouteErrorResponse сужает выброшенные Response, чтобы границы могли ветвиться по статусу и данным.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Что обычно должен рендерить корневой ErrorBoundary?",
    "options": [
      "Только фрагмент без html",
      "Полную оболочку HTML-документа с Meta, Links и Scripts, чтобы страницы ошибок были валидными документами",
      "Данные loader упавшего маршрута",
      "Redirect-ответ"
    ],
    "correctIndex": 1,
    "explanation": "Корневые границы заменяют корневой layout, поэтому в корне они должны выдавать полный документ.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Зачем различать 404 и 500 в UI ErrorBoundary?",
    "options": [
      "Страницы «не найдено» должны предлагать навигацию для восстановления, а серверные ошибки не должны раскрывать внутренности",
      "Статусы нельзя прочитать в границах",
      "Страницы 500 должны показывать пользователям трассировки стека",
      "404 всегда должен делать redirect домой"
    ],
    "correctIndex": 0,
    "explanation": "isRouteErrorResponse позволяет границам показывать подходящие сообщения и скрывать детали реализации.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Что получает экспорт headers в framework mode?",
    "options": [
      "Только заголовки запроса",
      "Props компонента",
      "Объекты заголовков loader и action от совпавших маршрутов для слияния в финальный ответ",
      "Секреты cookie"
    ],
    "correctIndex": 2,
    "explanation": "headers() получает loaderHeaders и actionHeaders и возвращает заголовки документа для отправки.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Как экспорты meta дочерних маршрутов взаимодействуют с meta родителя?",
    "options": [
      "Рендерится только корневой meta",
      "Результаты meta совпавших маршрутов сливаются, а более поздние/глубокие маршруты могут переопределять записи, такие как title",
      "Дочерний meta заменяет все теги родителя, включая charset",
      "Meta существует только на сервере и никогда не доходит до HTML"
    ],
    "correctIndex": 1,
    "explanation": "Фреймворк комбинирует дескрипторы meta вниз по ветке, самый глубокий побеждает при дублях вроде title.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Какова цель компонента Links в корне?",
    "options": [
      "Создавать навигационные ссылки между страницами",
      "Шифровать ассеты",
      "Устанавливать заголовки ответа",
      "Рендерить дескрипторы stylesheet и preload link, собранные маршрутами"
    ],
    "correctIndex": 3,
    "explanation": "Links выдаёт теги link, такие как stylesheet, собранные из модулей маршрутов.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Как следует устанавливать заголовки кэша для публичных данных loader?",
    "options": [
      "Только мета-тегом",
      "Возвращать через заголовки data() или экспорт headers, чтобы HTTP-кэши их учитывали",
      "В клиентском useEffect",
      "Только в конфигурации деплоя"
    ],
    "correctIndex": 1,
    "explanation": "Настоящее кэширование использует HTTP-заголовки от loader/action, слитые экспортом headers.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "В чём разница между ревалидацией loader и HTTP-кэшированием?",
    "options": [
      "Это идентичные механизмы",
      "HTTP-кэш повторно запускает action",
      "Ревалидация влияет только на статические ассеты",
      "Ревалидация повторно запускает loader для свежих данных; HTTP-кэш позволяет браузерам или CDN повторно использовать ответы без обращения к серверу"
    ],
    "correctIndex": 3,
    "explanation": "Ревалидация фреймворка — это свежесть на уровне роутера; HTTP-кэш — повторное использование на транспортном уровне.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Когда уместно Cache-Control: private?",
    "options": [
      "Для персонализированных ответов, которые разделяемые кэши не должны хранить, например пользовательских панелей, если ключи не подобраны тщательно",
      "Для публичных маркетинговых страниц",
      "Для sitemap.xml",
      "Для статических шрифтов"
    ],
    "correctIndex": 0,
    "explanation": "Директива private удерживает пользовательский HTML вне разделяемых кэшей.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Что даёт стриминг обещания loader?",
    "options": [
      "Все loader должны завершиться до любого HTML",
      "Стриминг работает только для статических ассетов",
      "Оболочка и более ранний UI могут рендериться, пока более медленные данные разрешаются внутри границ Suspense/Await",
      "Обещания пропускают исполнение на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Отложенные обещания позволяют документам стримиться, показывая сначала быстрое содержимое.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Какой компонентный шаблон доставляет значение отложенного обещания в загрузке данных в стиле Remix?",
    "options": [
      "useLoaderData автоматически разворачивает с запасным UI",
      "Обещание становится cookie",
      "Только ErrorBoundary может читать обещания",
      "Await (или React Suspense с шаблоном, понимающим обещания), рендерящий разрешившееся значение против fallback"
    ],
    "correctIndex": 3,
    "explanation": "Отложенным значениям нужна граница Await/Suspense, чтобы не блокировать весь рендер.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Какой риск несёт ожидание каждого обещания в loader?",
    "options": [
      "Медленные вторичные данные блокируют всю страницу, хотя основное содержимое могло бы стримиться раньше",
      "Риска нет; блокировка обязательна",
      "Типы становятся необязательными",
      "Кэширование отключается"
    ],
    "correctIndex": 0,
    "explanation": "Стратегический выбор между ожиданием и отложкой управляет временем до первого содержимого.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Как обычно хранятся сессии в framework mode?",
    "options": [
      "Только обычный localStorage",
      "Строки запроса URL",
      "Подписанное или зашифрованное хранилище сессий на базе cookie либо внешние хранилища через адаптеры в стиле createSessionStorage",
      "Состояние компонента"
    ],
    "correctIndex": 2,
    "explanation": "createCookieSessionStorage и связанные адаптеры сохраняют доверенные сервером данные сессии.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Что делает commitSession?",
    "options": [
      "Читает cookie на сервере",
      "Сериализует данные сессии в заголовок Set-Cookie, который обновляет cookie клиента",
      "Уничтожает сессию",
      "Шифрует базу данных"
    ],
    "correctIndex": 1,
    "explanation": "Мутация и последующий commit сессии выдаёт обновлённый заголовок cookie в ответе.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Что делает destroySession?",
    "options": [
      "Очищает данные сессии и истекает cookie у клиента",
      "Удаляет аккаунты пользователей",
      "Глобально инвалидирует сессии всех других пользователей",
      "Ротирует секреты подписи"
    ],
    "correctIndex": 0,
    "explanation": "Уничтожение сессии завершает состояние текущей браузерной сессии.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Почему секреты не следует держать в данных cookie-сессии?",
    "options": [
      "Cookie не могут хранить строки",
      "Секреты автоматически истекают",
      "Данные cookie видны клиенту даже при подписанной целостности; подписанное не значит конфиденциальное",
      "Клиенты могут читать подписанные cookie"
    ],
    "correctIndex": 2,
    "explanation": "Используйте cookie-сессии для id и флагов; секреты держите в серверных хранилищах.",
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
    "question": "Какие атрибуты cookie усиливают сессионные cookie?",
    "options": [
      "Читаемость JavaScript по дизайну",
      "HttpOnly, Secure на HTTPS, SameSite и подходящие Path и срок истечения",
      "Атрибуты не нужны",
      "Domain, установленный для каждого сайта"
    ],
    "correctIndex": 1,
    "explanation": "HttpOnly блокирует кражу через JS, Secure требует HTTPS, SameSite ограничивает cross-site отправку.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "В loader как обычно получают текущую сессию?",
    "options": [
      "Автоматически из useLoaderData",
      "Из параметров URL",
      "Синхронным чтением из localStorage",
      "Разбором заголовка Cookie с помощью вспомогательной функции getSession хранилища сессий"
    ],
    "correctIndex": 3,
    "explanation": "Серверный код читает сессию из заголовка cookie запроса в loader и action.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "loaders"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Что является надёжным шаблоном аутентификации с framework action?",
    "options": [
      "Хранить пароли в cookie",
      "Проверять учётные данные в login action, создавать флаг сессии на сервере, фиксировать его и делать redirect",
      "Проверять auth только в компонентах",
      "Доверять user id, присланному клиентом"
    ],
    "correctIndex": 1,
    "explanation": "Состояние аутентификации должно устанавливаться и проверяться на сервере.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Где должны происходить проверки авторизации для записи?",
    "options": [
      "Только в скрытых кнопках в компонентах",
      "В правилах видимости CSS",
      "Только в клиентском роутере",
      "В loader и action на сервере перед чтением или мутацией"
    ],
    "correctIndex": 3,
    "explanation": "Скрытие в UI — не авторизация; владение обеспечивают серверные loader/action.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Как loader могут делиться текущим пользователем со многими маршрутами?",
    "options": [
      "Через серверный контекст загрузки или вспомогательную функцию состояния сессии, читаемую в каждом loader/action",
      "Через глобальную клиентскую переменную",
      "Через инжекцию параметров loader",
      "Через document.cookie только в компонентах"
    ],
    "correctIndex": 0,
    "explanation": "Серверный контекст и вспомогательные функции сессии надёжно распределяют auth по функциям данных.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Чем опасно доверять user id из FormData в action?",
    "options": [
      "Id в FormData подписаны фреймворком",
      "Id зашифрованы в скрытых полях",
      "Атакующие могут отправить чужие id, поэтому владение нужно проверять по пользователю сессии",
      "Роутер проверяет владение"
    ],
    "correctIndex": 2,
    "explanation": "Серверные action должны заново авторизовать id и никогда не наследовать доверие клиента.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Как следует хранить пароли?",
    "options": [
      "Открытым текстом для быстрого входа",
      "MD5 для скорости",
      "В cookie сессии",
      "Хешировать медленным адаптивным хешем, таким как bcrypt или argon2, никогда не открытым текстом или обратимым шифрованием"
    ],
    "correctIndex": 3,
    "explanation": "Хранилище учётных данных использует специализированное хеширование паролей, а соли для каждого пользователя встроены в сами алгоритмы.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Какая проблема фиксации сессии затрагивает вход?",
    "options": [
      "Идентификаторы сессии следует ротировать при смене привилегий, например при входе, чтобы предотвратить атаки фиксации",
      "Сессии никогда не меняют id",
      "Фиксация — это только проблема CSS",
      "Cookie предотвращают все атаки"
    ],
    "correctIndex": 0,
    "explanation": "Перегенерация состояния сессии после входа снижает риск фиксации.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Как обычно обрабатываются загрузки файлов в action?",
    "options": [
      "Отправляются через searchParams loader",
      "Хранятся автоматически роутером",
      "Разбираются как multipart FormData, проверяются, затем потоково передаются или записываются в хранилище, при ошибке возвращая ошибки как data",
      "Читаются из cookie"
    ],
    "correctIndex": 2,
    "explanation": "Action получают записи File и решают вопросы сохранения и проверки.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Зачем проверять тип и размер файла на сервере?",
    "options": [
      "File input обеспечивает ограничения во всех браузерах",
      "Клиентские проверки можно обойти, а вредоносным файлам нельзя доверять никогда",
      "Фреймворк автоматически сканирует вредоносное ПО",
      "Типы нельзя подделать"
    ],
    "correctIndex": 1,
    "explanation": "Серверные ограничения и списки разрешений — граница безопасности загрузок.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Какой хороший шаблон после сохранения загрузки в action?",
    "options": [
      "Сохранять метаданные в базе данных, возвращать или делать redirect с PRG и отдавать файлы через контролируемый маршрут или URL CDN",
      "Всегда встраивать base64 в данные loader",
      "Показывать сырые серверные пути в HTML",
      "Возвращать объект File как action data"
    ],
    "correctIndex": 0,
    "explanation": "Метаданные плюс контролируемая отдача делают загрузки безопасными и кэшируемыми.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Что означает public, max-age=31536000, immutable для статичных ассетов с отпечатком версии?",
    "options": [
      "Никогда не кэшировать",
      "Приватное пользовательское кэширование",
      "Долгосрочное разделяемое кэширование безопасно, потому что URL меняется при изменении содержимого",
      "Ревалидировать каждый запрос"
    ],
    "correctIndex": 2,
    "explanation": "URL ассетов с хешем можно агрессивно кэшировать в браузерах и CDN.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Чем полезен stale-while-revalidate для публичных страниц?",
    "options": [
      "Заставляет каждого посетителя ждать",
      "Мгновенно отдаёт кэшированное содержимое, пока обновляет его в фоне для следующего посетителя",
      "Отключает кэши после мутаций",
      "Аутентифицирует пользователей"
    ],
    "correctIndex": 1,
    "explanation": "Заголовки SWR балансируют свежесть и скорость для публичных ответов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "За что отвечают адаптеры деплоя?",
    "options": [
      "Пишут компоненты маршрутов",
      "По умолчанию хранят сессии",
      "Автоматически оптимизируют изображения",
      "Связывают стандартный обработчик запросов с конкретным runtime или платформой сервера и выводом сборки"
    ],
    "correctIndex": 3,
    "explanation": "Адаптеры, такие как пресеты Node, Cloudflare или Deno, запускают обработчик фреймворка на каждой платформе.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Как серверный адаптер обычно создаёт обработчик запросов?",
    "options": [
      "Экспортируя только компоненты",
      "С помощью подключения в стиле createRequestHandler(build, mode) к циклам запрос/ответ платформы",
      "Через драйвер базы данных",
      "Через CSS-загрузчики"
    ],
    "correctIndex": 1,
    "explanation": "Объект сборки адаптера питает обработчик, который рендерит документы и запросы данных.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Почему для деплоев на сайт-проекте нужно правильно настраивать базовый путь?",
    "options": [
      "Base влияет только на TypeScript",
      "Подпути никогда не влияют на ассеты",
      "CDN игнорируют пути",
      "Если ассеты отдаются по подпути, абсолютные URL ассетов дадут 404, если base не совпадает"
    ],
    "correctIndex": 3,
    "explanation": "Относительные или совпадающие с репозиторием базы Vite сохраняют загрузку собранных ассетов по отдаваемому подпути.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Для чего в framework mode нужна настройка clientEntryPoint / entry?",
    "options": [
      "Управлять клиентской точкой входа гидратации и точками интеграции оболочки документа",
      "Миграции базы данных",
      "Кодировки форм",
      "Секреты сессий"
    ],
    "correctIndex": 0,
    "explanation": "Файлы entry связывают гидратацию и корневой документ для клиентского бандла.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Как сгенерированные Route-типы улучшают безопасность данных loader?",
    "options": [
      "Проверяют данные в runtime",
      "Заменяют серверную проверку",
      "Props компонента выводятся из возвратов loader, обнаруживая несоответствия при компиляции",
      "Генерируют API-клиенты"
    ],
    "correctIndex": 2,
    "explanation": "Генерация типов связывает формы производителя и потребителя статически, а не как runtime-гарантии.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Чем помогает типизация в стиле satisfies Route.ActionArgs?",
    "options": [
      "Шифрует данные формы",
      "Устанавливает HTTP-заголовки",
      "Генерирует маршруты",
      "Гарантирует, что экспортируемые loader/action соответствуют ожидаемым формам аргументов и возвратов"
    ],
    "correctIndex": 3,
    "explanation": "Ограничение экспортов сгенерированными типами рано обнаруживает дрейф сигнатур.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Почему всё равно нужно валидировать выходы loader в runtime несмотря на сгенерированные типы?",
    "options": [
      "Внешние API и базы данных в runtime могут возвращать формы, нарушающие предполагаемые типы",
      "Типы работают в продакшене",
      "Проверка нужна только компонентам",
      "Сгенерированные типы очищают данные"
    ],
    "correctIndex": 0,
    "explanation": "Статические типы не гарантируют недоверенные runtime-полезные нагрузки.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Как можно типизировать loaderData без сгенерированных типов в классических шаблонах?",
    "options": [
      "Везде приводить к any",
      "Вручную объявлять глобальный интерфейс",
      "Использовать useLoaderData<typeof loader>(), чтобы хук выводил тип из функции loader",
      "Использовать useActionData для типов loader"
    ],
    "correctIndex": 2,
    "explanation": "Обобщённая форма привязывает тип результата хука к типу возврата loader.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Что даёт generic в useActionData<typeof action>()?",
    "options": [
      "Runtime-проверку",
      "Типизированный доступ к возвращённым данным action без приведений",
      "Автоматические redirect",
      "Данные сессии"
    ],
    "correctIndex": 1,
    "explanation": "Обобщения хуков выводят тип возврата action для кода компонента.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Какое предупреждение по авторизации есть у оптимистичного UI?",
    "options": [
      "Оптимистичный рендер не должен подразумевать, что сервер принял мутацию, которая ещё может быть отклонена",
      "Оптимистичный UI обходит серверы",
      "Сервер всегда согласен с UI",
      "Авторизация происходит в CSS"
    ],
    "correctIndex": 0,
    "explanation": "Ожидающий UI предварителен, пока ревалидация не подтвердит состояние сервера.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "authentication"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Как ожидающие загрузки файлов должны давать обратную связь?",
    "options": [
      "Предполагать успех в момент выбора файла",
      "Прятать ошибки только в границах",
      "Показывать прогресс или ожидающее состояние из submitting fetcher/navigation, затем подтверждать ревалидированными метаданными",
      "Хранить объекты File в данных loader"
    ],
    "correctIndex": 2,
    "explanation": "Завершение загрузки известно только после того, как action и ревалидация улягутся.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "optimistic-ui"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Какой шаблон чисто поддерживает выход?",
    "options": [
      "GET-ссылка, которая очищает только localStorage",
      "POST action, который уничтожает сессию, фиксирует истекающую cookie и делает redirect на публичную страницу",
      "Удаление cookie через CSS",
      "Redirect без серверного action"
    ],
    "correctIndex": 1,
    "explanation": "Выход — это мутация, и он должен уничтожать серверное состояние сессии через action.",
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
    "question": "Чем поведение сессионной cookie SameSite=Lax отличается от Strict?",
    "options": [
      "Lax отключает cookie",
      "Strict разрешает доступ из JS",
      "Различий нет",
      "Lax всё равно отправляет cookie при навигациях top-level GET; Strict удерживает их при cross-site запросах"
    ],
    "correctIndex": 3,
    "explanation": "Уровень SameSite настраивает баланс удобства и подверженности cross-site запросам.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Что выгодно дорогому loader за дорогими публичными страницами?",
    "options": [
      "Отключение всех кэшей",
      "Заголовки HTTP-кэша плюс кэширование CDN, при этом персонализированные варианты остаются приватными",
      "Более долгие запросы к базе данных",
      "Только клиентские loader с секретами"
    ],
    "correctIndex": 1,
    "explanation": "Заголовки кэша переносят повторяющуюся работу в браузеры/CDN для публичных данных.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Почему следует избегать полных перезагрузок через `<a href>` для внутренних маршрутов фреймворка?",
    "options": [
      "Якоря не могут навигировать внутри",
      "Links только для внешних сайтов",
      "Полные перезагрузки быстрее для SPA-маршрутов",
      "Link включает клиентские переходы, префетчинг и сохранённое состояние приложения без запроса документа"
    ],
    "correctIndex": 3,
    "explanation": "Framework Links держат навигацию внутри протокола данных SPA.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Как loader может использовать fetch к внутреннему API-маршруту?",
    "options": [
      "Запросив его URL с пробросом входящих заголовков или сигнала по мере необходимости",
      "Импортировав его компонент",
      "Только браузерный fetch может вызывать маршруты",
      "Внутренние вызовы всегда пропускают loader"
    ],
    "correctIndex": 0,
    "explanation": "Серверные loader могут делать fetch к собственным эндпоинтам, пробрасывая cookie или сигналы для auth и отмены.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Что даёт meta-дескриптор с property og:title?",
    "options": [
      "HTTP-заголовок ответа",
      "Поле формы для заголовка",
      "Meta-тег Open Graph title для карточек социального шаринга",
      "Cookie сессии"
    ],
    "correctIndex": 2,
    "explanation": "Meta-дескрипторы с property рендерят социальные meta-теги, отличные от HTTP-заголовков.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Когда несколько совпавших маршрутов экспортируют headers, как решается финальный набор заголовков документа?",
    "options": [
      "Консультируется только корневой экспорт headers",
      "Экспорты headers не могут задавать Cache-Control",
      "Все экспорты запускаются в браузере",
      "Каждый экспорт headers маршрута может сливать или переопределять заголовки loader и action, обычно самый глубокий маршрут контролирует свой ответ"
    ],
    "correctIndex": 3,
    "explanation": "Экспорт headers на маршрут компонует финальные заголовки ответа для его сегмента.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Для чего нужен clientAction?",
    "options": [
      "Обрабатывать отправку в браузере вместо (или перед) серверным action для клиентских мутаций",
      "Заменять loader для безопасных данных",
      "Строить статичные страницы",
      "Устанавливать cookie сессии"
    ],
    "correctIndex": 0,
    "explanation": "clientAction работает на клиенте во время навигаций и не должен содержать секретов.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "route-modules"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Почему аутентифицированный HTML обычно должен избегать публичного кэширования CDN даже с залогиненной оболочкой?",
    "options": [
      "CDN вообще не могут кэшировать HTML",
      "Аутентификация повсеместно запрещает кэширование",
      "Персонализированные данные в разделяемых кэшах могут протекать между пользователями при неверных заголовках или ключах",
      "Сессии истекают в кэшах"
    ],
    "correctIndex": 2,
    "explanation": "Заголовки private или no-store защищают пользовательские ответы от разделяемых кэшей.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Дано код ErrorBoundary: if (isRouteErrorResponse(error)) return <p>{error.status} {error.statusText}</p>; return <p>Unexpected</p>; и выброшенный Response 404, выводом будет что?",
    "options": [
      "Unexpected для каждой ошибки",
      "404 Not Found (строки статуса из выброшенного Response)",
      "Объект ошибки, напечатанный как есть",
      "Redirect домой"
    ],
    "correctIndex": 1,
    "explanation": "isRouteErrorResponse сужает выброшенный Response, чтобы отрендерился UI статуса.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Дано export function headers({ loaderHeaders }) { return { \"Cache-Control\": loaderHeaders.get(\"Cache-Control\") ?? \"public, max-age=60\" }; } при отсутствии заголовка кэша loader документ получит что?",
    "options": [
      "Cache-Control public, max-age=60",
      "Никакого заголовка, потому что loader ничего не задал",
      "Private по умолчанию",
      "Принудительный max-age=0"
    ],
    "correctIndex": 0,
    "explanation": "Запасное значение в экспорте headers поставляет публичную директиву кэша.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Дано родительский meta title \"Shop\" и дочерний meta title \"Shoes\", отрендеренным заголовком будет что?",
    "options": [
      "Shop, потому что корень побеждает",
      "Оба заголовка объединены",
      "Shoes",
      "Никакого заголовка при вложенности"
    ],
    "correctIndex": 2,
    "explanation": "Meta более глубокого маршрута переопределяет дубли, такие как title.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Дано loader возвращает data(rows, { headers: { \"Cache-Control\": \"public, max-age=30\" } }), а экспорт headers его пробрасывает, CDN может сделать что?",
    "options": [
      "В любом случае повторно запускать loader для каждого посетителя",
      "Кэшировать ответ с данными/документом на 30 секунд согласно заголовку",
      "Хранить его в cookie сессии",
      "Преобразовать его в action"
    ],
    "correctIndex": 1,
    "explanation": "Проброшенные заголовки кэша позволяют разделяемым кэшам повторно использовать ответ в пределах max-age.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Дано хранилище сессии: const [session, commit] = await storage.getSession(req.headers.get(\"Cookie\")); session.set(\"userId\", id); return redirect(\"/\", { headers: { \"Set-Cookie\": await commit(session) } }); Что сохраняется?",
    "options": [
      "userId только в памяти сервера",
      "Cookie с паролем",
      "Ничего до записей в localStorage",
      "userId в обновлённой cookie сессии, отправленной браузеру"
    ],
    "correctIndex": 3,
    "explanation": "Фиксация изменённой сессии выдаёт Set-Cookie, чтобы последующие запросы её несли.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Дано код loader деструктурирует отложенное обещание: const data = { item: slowPromise }; return data; и компонент использует <Await resolve={data.item}>. До разрешения показывается fallback; после рендерится что?",
    "options": [
      "Сам объект обещания как текст",
      "Разрешённое значение элемента внутри дочерних элементов Await",
      "Повторный запуск loader",
      "ErrorBoundary"
    ],
    "correctIndex": 1,
    "explanation": "Await разворачивает значение отложенного обещания для рендера после разрешения.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Дано action обрабатывает загрузки: const file = formData.get(\"doc\"); if (!file || typeof file === \"string\") return data({ error: \"Choose a file\" }, { status: 400 }); при отсутствии файла пользователь видит что?",
    "options": [
      "ErrorBoundary",
      "Созданный пустой документ",
      "Redirect с успехом",
      "Форму с возвращённой ошибкой, статус 400"
    ],
    "correctIndex": 3,
    "explanation": "Проверка отсутствующего файла возвращает встроенные данные ошибки, а не выбрасывает исключение.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Дано loader с auth: const user = await getUser(request); if (!user) throw redirect(\"/login?from=/admin\"); неаутентифицированный запрос /admin завершается где?",
    "options": [
      "/login с сохранённым from=/admin для redirect после входа",
      "Страница админа с пустым пользователем",
      "Всегда граница 403",
      "Домой без возвратного пути"
    ],
    "correctIndex": 0,
    "explanation": "Охранные loader делают redirect неаутентифицированных пользователей с сохранением намеченного пути.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Дано action обновляет пост, принадлежащий другому пользователю, код проверяет post.ownerId !== sessionUserId и выбрасывает 403. Результат — что?",
    "options": [
      "Обновление проходит, потому что id был валиден",
      "Встроенно возвращается ошибка поля",
      "Обновления не происходит, и рендерится граница 403",
      "Владелец молча меняется"
    ],
    "correctIndex": 2,
    "explanation": "Авторизация владения в action блокирует межпользовательские мутации.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Дано headers: { \"Set-Cookie\": await cookie.serialize(value, { httpOnly: true, secure: true, sameSite: \"lax\", path: \"/\" }) }, получившаяся cookie — что?",
    "options": [
      "Читается из JS страницы по HTTP",
      "Хранится в localStorage",
      "Отправляется на каждый домен",
      "HttpOnly cookie только для HTTPS с Lax, ограниченная корневым путём сайта"
    ],
    "correctIndex": 3,
    "explanation": "Опции сериализуют усиленные атрибуты cookie.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Дано ресурсный loader публичного sitemap возвращает XML Response, лучшая поза кэширования — что?",
    "options": [
      "Публичные довольно длинные заголовки кэша, отражающие частоту обновлений",
      "Всегда приватный no-store",
      "Требуется cookie сессии",
      "Шаблон action data"
    ],
    "correctIndex": 0,
    "explanation": "Публичные сгенерированные документы выигрывают от разделяемого кэширования.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Дано типизация Route.ComponentProps: function Page({ loaderData }: Route.ComponentProps) { return <p>{loaderData.count}</p>; } и loader возвращает { count: \"3\" } как строку, рендер показывает что?",
    "options": [
      "Runtime-ошибку типа в продакшене",
      "Число 3 после автоматического преобразования",
      "Строку 3, и count типизирован как string, а не number",
      "undefined, потому что типы преобразуют"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированные типы отражают возврат loader; строка рендерится как текст.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Дано const data = useLoaderData<typeof loader>(); и loader возвращает { user: { id: 1 } }, data.user.id типизирован как что?",
    "options": [
      "Автоматически any",
      "number (выведен из возврата loader)",
      "string, потому что id в URL — строки",
      "unknown, требующий приведения"
    ],
    "correctIndex": 1,
    "explanation": "Generic выводит точную форму возврата loader.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Дано оптимистичный список комментариев использует fetcher.formData, пока состояние submitting, а action отклоняет комментарий, после ревалидации список покажет что?",
    "options": [
      "Серверные комментарии без отклонённого оптимистичного комментария",
      "Отклонённый комментарий навсегда",
      "Пустую страницу",
      "Всегда ошибку границы"
    ],
    "correctIndex": 0,
    "explanation": "Ревалидация сверяет оптимистичный UI с авторитетными данными при неудаче.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Дано форма выхода публикует на /logout, чей action уничтожает сессию и делает redirect на /, после отправки пользователь — кто?",
    "options": [
      "Всё ещё залогинен до перезапуска браузера",
      "Перенаправлен на ошибку входа",
      "Неаутентифицирован на публичной домашней странице с истёкшей cookie сессии",
      "Способен получить доступ к /admin из кэша"
    ],
    "correctIndex": 2,
    "explanation": "Уничтожение и фиксация сессии завершает auth для последующих запросов.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Дано корневой ErrorBoundary рендерит только <p>Oops</p> без html/head, соседние корневые ошибки всё равно дают что?",
    "options": [
      "Автоматически идеальный валидный HTML",
      "Невалидную структуру документа, потому что корневая граница заменяет оболочку",
      "Запасные данные loader",
      "Автоматическую вставку Meta"
    ],
    "correctIndex": 1,
    "explanation": "Корневые границы должны сами рендерить полную оболочку документа.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Дано сборка адаптера деплоя импортируется точкой входа серверной платформы, её работа во время запроса — что?",
    "options": [
      "Рендерить компоненты только во время деплоя",
      "Автоматически хранить загрузки",
      "Компилировать маршруты TypeScript",
      "Отдавать сборку обработчика фреймворка для запросов документов и данных на этой платформе"
    ],
    "correctIndex": 3,
    "explanation": "Адаптеры подключают сборку фреймворка к серверным платформам.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Дано URL ассета /assets/app-abc123.js с Cache-Control public, max-age=31536000, immutable, повторные посещения делают что?",
    "options": [
      "Повторно запрашивают при каждой навигации",
      "Повторно используют кэшированный ассет без ревалидации до истечения или нового хешированного URL",
      "Запускают action",
      "Истекают сессию"
    ],
    "correctIndex": 1,
    "explanation": "Ассеты с отпечатком безопасно кэшировать неизменно.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Дано loader проверяет request.signal aborted перед долгим запросом и выбрасывает при отмене, уход навигации приводит к чему?",
    "options": [
      "Обе страницы рендерятся слитно",
      "Старая страница остаётся из-за запроса",
      "Всегда граница 500",
      "Работа устаревшего loader останавливается, и побеждают данные более нового маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Отмена чисто отбрасывает вытесненную работу навигации.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Дано meta() возвращает [{ title: \"Post\" }, { name: \"description\", content: desc }] и корневой <Meta />, head содержит что?",
    "options": [
      "Заголовок Post и meta-описание с содержимым desc",
      "Только HTTP-заголовки",
      "Поле формы с именем description",
      "Ничего до гидратации"
    ],
    "correctIndex": 0,
    "explanation": "Meta-дескрипторы становятся тегами head через компонент Meta.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Дано данные cookie-сессии содержат пароль, потому что приложение хранило его там, проблема безопасности — что?",
    "options": [
      "Пароли в cookie автоматически шифруются",
      "Подписанные cookie по умолчанию скрывают значения",
      "Любой, у кого есть значение cookie, может прочитать встроенные данные пароля на клиенте",
      "Браузеры не могут читать свои собственные cookie"
    ],
    "correctIndex": 2,
    "explanation": "Значения cookie-сессии видны клиенту; никогда не храните там секреты.",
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
    "question": "Дано upload action стримит File в объектное хранилище с ограничением размера и при успехе возвращает data({ url }), компонент формы использует для обратной связи что?",
    "options": [
      "Ожидающий объект File как URL",
      "Document.cookie",
      "Параметры пути",
      "Action data или ревалидированные метаданные loader с сохранённым url"
    ],
    "correctIndex": 3,
    "explanation": "Обратная связь об успешной загрузке приходит из возвращённых или ревалидированных данных.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Дано loader выбрасывает redirect(\"/login\"), но посетитель — вызывающий fetcher.load, fetcher обычно завершается чем?",
    "options": [
      "Следует навигацией на /login, а не полезной нагрузкой данных в fetcher.data",
      "fetcher.data, установленный в Response",
      "Неизменённый idle",
      "Только текст ErrorBoundary с кодом 302"
    ],
    "correctIndex": 0,
    "explanation": "Redirect из loader следуются в протоколе данных и для fetcher тоже.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "fetchers"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Дано слияние в экспорте headers: return new Headers(loaderHeaders); merged.set(\"X-Frame-Options\", \"DENY\"); ответы документа получают что?",
    "options": [
      "Только DENY и ничего больше",
      "Meta-тег",
      "Заголовки loader плюс X-Frame-Options DENY",
      "Cookie"
    ],
    "correctIndex": 2,
    "explanation": "Экспорт headers компонует финальные заголовки ответа.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Дано персонализированный loader /settings без заголовков кэша на деплое CDN, рискованный исход — что?",
    "options": [
      "CDN всегда обнаруживают персонализацию",
      "Разделяемые кэши могут сохранить персонализированный HTML, если не заданы заголовки private/no-store",
      "Приватные данные шифруются одними лишь заголовками",
      "Роутеры автоматически добавляют приватные умолчания"
    ],
    "correctIndex": 1,
    "explanation": "Персонализированным ответам нужны явные директивы приватного кэширования.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Дано стриминговый код ждёт fastData, но возвращает slowData отложенным, начальный HTML содержит что?",
    "options": [
      "Оболочку быстрого содержимого, пока slowData позже встримится",
      "Ничего до разрешения slowData",
      "Только границу ошибок",
      "Медленное обещание, сериализованное как текст"
    ],
    "correctIndex": 0,
    "explanation": "Откладывание медленных данных позволяет постепенно рендерить.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Дано код компонента обращается к loaderData.items без optional chaining, где loader может возвращать форму ошибки data() при 400 через fetcher, безопасный шаблон — что?",
    "options": [
      "Предполагать, что обе формы идентичны",
      "Читать данные fetcher из useLoaderData",
      "Явно ветвиться по состоянию и формам fetcher/action; не предполагать форму loader для результатов мутаций",
      "Всё приводить к any"
    ],
    "correctIndex": 2,
    "explanation": "Полезные нагрузки fetcher и action имеют отдельные типы и жизненный цикл от данных loader.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "fetchers"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Дано login action устанавливает session userId, затем commitSession в redirect на /dashboard, следующий запрос loader к /dashboard читает пользователя откуда?",
    "options": [
      "Из глобальной серверной переменной",
      "Из cookie, зафиксированной ответом redirect входа",
      "Из localStorage, записанного action",
      "Из исходного тела POST навсегда"
    ],
    "correctIndex": 1,
    "explanation": "Зафиксированная cookie путешествует с последующими запросами для чтения сессии.",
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
    "question": "Дано отдача ассетов по подпути проекта с base ./ в конфиге Vite, собранные теги ассетов ссылаются на URL какого вида?",
    "options": [
      "Абсолютные корневые URL, которые ломаются под подпутями",
      "Только URL CDN",
      "URL loader маршрутов",
      "Относительные URL ассетов, которые разрешаются под отдаваемым подпутем"
    ],
    "correctIndex": 3,
    "explanation": "Относительные базы сохраняют загрузку ассетов сайта-проекта из вложенных путей.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Дано action использует argon2.verify(storedHash, password) и получает false при входе, action должен вернуть что?",
    "options": [
      "Детали сохранённого хеша клиенту",
      "Общую ошибку недействительных учётных данных как action data, скупую на обратную связь атакующему",
      "Всегда границу 500",
      "Сессию с неустановленным userId"
    ],
    "correctIndex": 1,
    "explanation": "Неудачные проверки учётных данных возвращают единообразные встроенные ошибки без раскрытия деталей аккаунта.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Дано file input с accept=\"image/png\" только в браузере, вредоносный клиент всё равно может отправить что?",
    "options": [
      "Только файлы PNG по принуждению",
      "Ничего вне списка accept",
      "Автоматически зашифрованные файлы",
      "Любой тип файла, потому что accept — лишь подсказка выбора, которую сервер должен перепроверять"
    ],
    "correctIndex": 3,
    "explanation": "Проверка в серверном action — настоящая граница типа файла.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Дано экспорт headers только на дочернем маршруте задаёт Cache-Control, ответы документа совпавшего дочернего маршрута получают что?",
    "options": [
      "Заголовок, внесённый дочерним маршрутом, слитый согласно логике headers",
      "Заголовки для детей игнорируются",
      "Применяются только корневые заголовки всегда",
      "Вместо этого cookie"
    ],
    "correctIndex": 0,
    "explanation": "Экспорты headers совпавших маршрутов участвуют в финальном ответе.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Дано useFetcher().data типизирован через эквиваленты шаблона useFetcher<typeof action>(), значением является что?",
    "options": [
      "Данные loader текущей страницы",
      "Любой объект, требующий приведений",
      "Выведенные данные возврата action для этого fetcher",
      "Состояние навигации"
    ],
    "correctIndex": 2,
    "explanation": "Типизированные fetcher выводят полезные нагрузки из generic целевого action или loader.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "fetchers"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Дано отложенное обещание loader позже отклоняется внутри Await с соседней ErrorBoundary, неудача рендерит что?",
    "options": [
      "Всегда весь документ 500",
      "Гарантированное молчаливое пустое содержимое",
      "Автоматический вечный повтор",
      "Запасной вариант ближайшей ErrorBoundary для отклонённого обещания"
    ],
    "correctIndex": 3,
    "explanation": "Неудачи стриминга всплывают к границам, как и прочие выброшенные ошибки.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Дано шаблон edit action load-then-check-owner, где запись отсутствует, выброс 404 даёт какой UX?",
    "options": [
      "Ближайшую ErrorBoundary со статусом 404",
      "Встроенную ошибку формы Required",
      "Автоматический redirect к списку",
      "Успех с пустой формой"
    ],
    "correctIndex": 0,
    "explanation": "Отсутствующие ресурсы в loader/action отображаются в границы 404.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Дано сессионная cookie с SameSite=Strict, cross-site top-level POST-форма с этой cookie приводит к чему?",
    "options": [
      "Cookie всегда отправляется без разницы",
      "JS может её прочитать",
      "Cookie удерживается, поэтому action видит сессию отсутствующей",
      "Вход проходит по referrer"
    ],
    "correctIndex": 2,
    "explanation": "Строгий SameSite удерживает cookie при cross-site запросах.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Дано публичные данные loader с заголовками stale-while-revalidate, после истечения max-age посетитель сначала получает что?",
    "options": [
      "Принудительное ожидание origin",
      "Кэшированное содержимое немедленно, пока фоновое обновление обновляет кэш",
      "Страницу ошибки",
      "Никакого содержимого до action"
    ],
    "correctIndex": 1,
    "explanation": "SWR быстро отдаёт устаревшее, затем ревалидирует в фоне.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Дано точка входа адаптера вызывает createRequestHandler(build, \"production\") для Node-сервера, её роль — что?",
    "options": [
      "Привязать платформенные HTTP-запросы к обработчику сборки фреймворка",
      "Определять маршруты",
      "Напрямую рендерить деревья React",
      "По необходимости хранить сессии в памяти"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики соединяют runtime с рендером фреймворка и обработкой данных.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Дано код loader: const user = await db.user.findUnique({ where: { id: Number(params.id) } }); URL id 12x внутри Number() становится чем?",
    "options": [
      "12",
      "12x, разобранным как hex",
      "NaN, который loader должен проверить перед запросом",
      "undefined, автоматически преобразованным в 0"
    ],
    "correctIndex": 2,
    "explanation": "Number нечисловой строки равен NaN и должен быть защищён проверкой.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Дано форма комментария оптимистична через navigation.formData, после redirect на ту же страницу после action список показывает что?",
    "options": [
      "Ожидающий FormData навсегда",
      "Свежие серверные комментарии из ревалидированных данных loader",
      "Пустой список до ручного обновления",
      "Только строку возврата action"
    ],
    "correctIndex": 1,
    "explanation": "Redirect плюс ревалидация заменяют оптимистичные заглушки серверными данными.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Дано слияние meta, где листовой маршрут не возвращает title, а родитель задаёт \"Docs\", заголовок документа — что?",
    "options": [
      "Пустой, потому что лист его опустил",
      "Принудительный заголовок 404",
      "Гарантированно оба заголовка отдельными тегами",
      "Docs из родительского meta"
    ],
    "correctIndex": 3,
    "explanation": "Незаданные дескрипторы наследуются от предков в совпавшей ветке.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Дано loader возвращает Response с Set-Cookie из commitSession вручную, последующие запросы браузера включают что?",
    "options": [
      "Сохраняются только cookie от action",
      "Эту cookie сессии для чтения серверной сессии",
      "Cookie, установленные loader, игнорируются",
      "Тело ответа как cookie"
    ],
    "correctIndex": 1,
    "explanation": "Ответы loader могут устанавливать cookie, которые браузер затем отправляет.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "loaders"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Дано action сохраняет загрузку и возвращает redirect(\"/files/9\"), loader страницы файлов затем предоставляет что?",
    "options": [
      "Объект multipart File напрямую",
      "Отправленные записи FormData",
      "Учётные данные объектного хранилища",
      "Сохранённые метаданные файла из базы данных по ключу нового ресурса"
    ],
    "correctIndex": 3,
    "explanation": "Loader после redirect поставляют авторитетные данные ресурса.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Дано TypeScript код loaderData.user.name, где loader возвращает { user: null } для гостей, выведенный тип требует чего?",
    "options": [
      "Обработки null для user перед доступом к name",
      "Автоматического преобразования в undefined",
      "Предотвращения runtime-краша типами",
      "Non-null утверждение не нужно"
    ],
    "correctIndex": 0,
    "explanation": "Сгенерированные типы показывают nullable поля, поэтому компоненты должны их защищать.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Дано заголовок кэша Cache-Control: private, max-age=60 на панели, поведение разделяемого CDN — что?",
    "options": [
      "Все пользователи разделяют одну кэшированную панель",
      "CDN всегда игнорирует private",
      "Он не должен хранить разделяемый ответ для других пользователей, хотя браузер может кэшировать приватно",
      "Origin должен ревалидировать для каждого посетителя только на CDN"
    ],
    "correctIndex": 2,
    "explanation": "Директивы private предотвращают хранение персонализированных ответов в разделяемых кэшах.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Дано два отложенных обещания в одном loader и только одна граница Await, оборачивающая оба поля, медленное поле задерживает что?",
    "options": [
      "Весь документ поровну",
      "Ничего; оба автоматически стримятся отдельно",
      "Только заголовки",
      "Всю эту область Await, а не обязательно остальную страницу"
    ],
    "correctIndex": 3,
    "explanation": "Гранулярность границ управляет гранулярностью стриминга.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Дано fetcher удаляет через оптимистичное удаление и action проходит успешно, после idle строка исчезла потому что что?",
    "options": [
      "Ревалидированные данные loader больше не включают удалённую запись",
      "Клиент навсегда запомнил удаление",
      "fetcher.data удалил её из db",
      "CSS скрывает устаревшие строки на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Авторитетная ревалидация убирает запись из отрендеренных данных.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Дано login redirect сохраняет ?from=/settings, а код после входа читает его из searchParams URL запроса action, где живёт from?",
    "options": [
      "Автоматически в cookie",
      "В параметрах loader",
      "В строке запроса URL страницы входа, которую action может разобрать из request.url",
      "Только в скрытых полях"
    ],
    "correctIndex": 2,
    "explanation": "Серверные action разбирают searchParams текущего URL запроса для возвратных целей.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Дано вывод пресета деплоя отдаётся платформой, требующей экспорт fetch-обработчика, framework mode предоставляет что?",
    "options": [
      "Навсегда только Node http-серверы",
      "Обработчик запросов, совместимый с платформами в стиле стандартного web fetch через его адаптер",
      "Только статичный HTML",
      "Соединение с базой данных"
    ],
    "correctIndex": 1,
    "explanation": "Адаптеры целятся в каждый runtime, а базовая обработка остаётся стандартной для веба.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Дано ErrorBoundary получает неожиданный Error со стеком в продакшене, лучшая практика вывода — что?",
    "options": [
      "Общее сообщение без трассировок стека или внутренних деталей",
      "Полная трассировка стека для пользователей-отладчиков",
      "Сырой JSON объекта ошибки",
      "Детали запросов к базе данных"
    ],
    "correctIndex": 0,
    "explanation": "Продакшен-границы скрывают внутренности, логируя на сервере.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "deployment"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "В React Router v7 что представляет собой framework mode по сравнению со старым отдельным фреймворком Remix?",
    "options": [
      "Фреймворк-преемник, интегрированный в React Router и объединяющий маршрутизацию, SSR, loaders, actions и модули маршрутов в одном инструменте",
      "Отдельная библиотека роутера без серверного рендеринга",
      "Генератор статических сайтов на этапе сборки без маршрутов времени выполнения",
      "CSS-фреймворк только для серверных компонентов"
    ],
    "correctIndex": 0,
    "explanation": "Framework mode воссоединяет модель данных и рендеринга в стиле Remix с React Router, поэтому модули маршрутов могут запускать loaders и actions на сервере.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Какую оболочку документа должен предоставлять корневой модуль маршрута в framework mode?",
    "options": [
      "Только Outlet внутри фрагмента, а остальное придумывает браузер",
      "Полную структуру <html>, <head> и <body>, содержащую Meta, Links, Outlet и Scripts",
      "Только компонент неудавшейся страницы и перенаправление",
      "JSON-объект, описывающий дерево маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Корневой маршрут заменяет документ, поэтому он должен рендерить HTML-оболочку и компоненты фреймворка, которые выводят теги head, вложенное содержимое и скрипты.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "nested-routes"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Для чего используется clientLoader.hydrate в модуле маршрута?",
    "options": [
      "Он заставляет серверный loader запускаться дважды при каждом запросе",
      "Он дегидрирует cookies в localStorage",
      "Он помечает loader как серверный action",
      "Он запускается на клиенте после гидрации, чтобы при необходимости (повторно) загрузить данные clientLoader перед рендером компонента вместо данных SSR loader"
    ],
    "correctIndex": 3,
    "explanation": "clientLoader.hydrate позволяет только клиентскому loader завершить или заменить свои данные во время гидрации, пока HydrationFallback закрывает первый клиентский рендер.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Для чего нужен clientAction в framework mode?",
    "options": [
      "Выполнять транзакцию базы данных на сервере",
      "Полностью обрабатывать POST в браузере для маршрута, например мутацию только на клиенте или в SPA mode",
      "Загружать файлы напрямую на диск сервера",
      "Создавать ответ с перенаправлением из loader"
    ],
    "correctIndex": 1,
    "explanation": "clientAction — это клиентский аналог action для маршрутов, которые мутируют без вызова серверного action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "route-modules"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Какую проблему решает single fetch для запросов данных в framework mode?",
    "options": [
      "Он заменяет HTTP-кэширование состоянием компонентов в памяти",
      "Он убирает необходимость для любого loader валидировать params",
      "Он заставляет каждую страницу пререндериться при сборке",
      "Он уменьшает лишние походы за .data, объединяя данные совпавших loaders/actions, нужные для навигации, в меньшее число запросов"
    ],
    "correctIndex": 3,
    "explanation": "Single fetch группирует запросы данных для навигации, поэтому вложенным совпавшим маршрутам не нужен отдельный поход за каждым.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Что позволяет делать useBlocker компоненту в framework mode React Router?",
    "options": [
      "Блокировать все loaders до разрешения promise",
      "Блокировать навигацию, пока условие blocker истинно, например когда в форме есть несохранённые изменения",
      "Фильтровать заблокированные маршруты из дерева маршрутов",
      "Запрещать рендер Form без JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "useBlocker перехватывает попытки навигации и предоставляет выбор proceed/reset, когда его условие выполняется.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Почему framework Form по-прежнему успешно отправляется при отключённом JavaScript?",
    "options": [
      "Потому что loaders полностью выполняются в парсере HTML",
      "Потому что это настоящая HTML-форма, чья отправка доходит до action, после чего фреймворк прогрессивно улучшает взаимодействие при загрузке JS",
      "Потому что браузер синтезирует данные action без запроса",
      "Потому что Forms откатываются к хранению в localStorage"
    ],
    "correctIndex": 1,
    "explanation": "Progressive enhancement означает, что нативный POST формы работает без JS; с JS роутер перехватывает его для клиентских переходов.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Что означают состояния fetcher submitting, loading и idle для POST fetcher?",
    "options": [
      "Submitting отправляет мутацию, loading повторно валидирует/загружает данные в полёте после её возврата, а idle означает, что fetcher завершил работу",
      "Idle означает, что должен рендериться ErrorBoundary",
      "Все три означают, что fetcher по-прежнему рендерит компонент маршрута",
      "Submitting загружает только GET данные, а loading только отправляет POST"
    ],
    "correctIndex": 0,
    "explanation": "Средняя фаза loading после POST fetcher сигнализирует о ревалидации затронутых loaders перед возвратом к idle.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Как фреймворк обрабатывает ошибку, выброшенную во время рендера компонента, по сравнению с loader?",
    "options": [
      "Ни один из видов не может перехватить ErrorBoundary, экспортируемый маршрутом",
      "Ошибки loader логируются, а ошибки рендеринга становятся перенаправлениями",
      "Оба вида всплывают до ближайшего ErrorBoundary в совпавшей ветке, а ошибки рендеринга тоже перехватывает эта граница",
      "Ошибки рендеринга всегда аварийно завершают документ и обходят boundaries"
    ],
    "correctIndex": 2,
    "explanation": "Экспорты ErrorBoundary формируют обработку ошибок для loaders, actions и рендеринга внутри поддерева их маршрута.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Когда несколько совпавших маршрутов экспортируют headers(), как формируется набор заголовков ответа документа?",
    "options": [
      "Заголовки объединяются только из маршрутов без loaders",
      "Их результаты объединяются вниз по ветке, а более глубокие маршруты могут устанавливать или переопределять заголовки ответа документа",
      "Каждый результат headers() отправляется как отдельный HTTP-ответ",
      "Отправляется только результат headers() корневого маршрута"
    ],
    "correctIndex": 1,
    "explanation": "Экспорт headers получает заголовки loaders и actions предков и вносит вклад в один объединённый набор заголовков документа.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "В чём главное отличие cookie session storage от серверного хранилища сессий?",
    "options": [
      "Cookie storage шифрует данные, поэтому может надёжно хранить полезные нагрузки неограниченного размера в мегабайты",
      "Cookie storage хранит подписанные данные сессии в самой cookie, а серверное хранилище хранит в cookie только id, а данные — на сервере",
      "Серверное storage вообще никогда не использует cookie",
      "Cookie storage отправляет пароль сессии в каждый API"
    ],
    "correctIndex": 1,
    "explanation": "createCookieSessionStorage подписывает сериализованные данные в cookie, поэтому они читаемы клиентом и ограничены по размеру, в отличие от хранилища на сервере.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Почему один и тот же секрет не следует легкомысленно повторно использовать для разных целей подписания cookie?",
    "options": [
      "Браузеры отклоняют cookies, чей секрет уникален",
      "Секреты игнорируются, как только cookie помечена httpOnly",
      "Утёкшее или подделанное значение для одной цели можно было бы воспроизвести для другой, поэтому секреты следует ограничивать областью и ротировать для каждой цели",
      "Общий секрет делает cookies меньше"
    ],
    "correctIndex": 2,
    "explanation": "Секреты подписания обеспечивают целостность именно этой cookie; ограничение их области и ротация ограничивают радиус ущерба при компрометации одного секрета.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "В чём различие между authentication и authorization в приложении на фреймворке?",
    "options": [
      "Это взаимозаменяемые названия проверки пароля",
      "Authorization — это только скрытие кнопок на клиенте",
      "Authentication доказывает, кто пользователь, а authorization решает, может ли этот пользователь выполнить запрошенное действие над ресурсом",
      "Authentication решает заголовки кэша"
    ],
    "correctIndex": 2,
    "explanation": "Loaders и actions сначала устанавливают личность, а затем применяют проверки владения или роли для конкретного ресурса.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Что делает parseMultipartFormData при загрузке файла в action?",
    "options": [
      "Рендерит превью файлов в браузере",
      "Парсит тело multipart-запроса и вызывает обработчик загрузки для каждой файловой части, собирая записи для action",
      "Сжимает файлы до того, как они дойдут до Form",
      "Преобразует JSON-тело в cookie сессии"
    ],
    "correctIndex": 1,
    "explanation": "Хелпер загрузки фреймворка потребляет multipart form data и передаёт части File обработчику, например обработчику в памяти или на диске.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Почему ответы loader для аутентифицированных пользователей обычно должны избегать директив общего кэша, таких как public, даже когда HTML-оболочка выглядит общей?",
    "options": [
      "CDN отклоняют любой ответ, содержащий заголовок cookie",
      "Общий кэш мог бы сохранить и воспроизвести персонализированные данные другому пользователю, если заголовки или ключи неверны",
      "Аутентифицированные страницы вообще не могут использовать HTTP",
      "Public-кэширование полностью отключает loaders"
    ],
    "correctIndex": 1,
    "explanation": "Персонализированные HTML и данные должны использовать оформление private или no-store, чтобы общие кэши не отдавали ответ одного пользователя другому.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Какое видимое пользователю преимущество у streaming SSR по сравнению с ожиданием каждого promise loader?",
    "options": [
      "Быстрое содержимое можно отправить первым, пока медленные разделы показывают fallbacks, что улучшает время до первого значимого рендера",
      "Он заставляет браузеры кэшировать весь документ",
      "Он гарантирует, что все данные придут одним пакетом",
      "Он убирает необходимость в fallbacks ErrorBoundary"
    ],
    "correctIndex": 0,
    "explanation": "Отложенные promises позволяют серверу отправить оболочку и быстрые данные рано, а затем транслировать медленные разделы в границы Suspense.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Что дают команды react-router build и typegen в framework mode?",
    "options": [
      "typegen заменяет валидацию params во время выполнения",
      "build записывает пароли конечных пользователей в бандл",
      "build компилирует только CSS и никогда серверный код",
      "build создаёт клиентский и серверный бандлы для деплоя, а typegen генерирует типы маршрутов для TypeScript"
    ],
    "correctIndex": 3,
    "explanation": "CLI build выдаёт деплой-артефакты, а шаг typegen поддерживает сгенерированные +types в синхронизации с конфигурацией маршрутов.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "typescript"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Чем href() помогает в framework mode вместо ручного написания строки пути?",
    "options": [
      "Он обходит сопоставление маршрутов для неизвестных путей",
      "Он строит путь из зарегистрированной записи конфигурации маршрута и её params с проверкой типов по сконфигурированным маршрутам",
      "Он шифрует URL перед навигацией",
      "Он запрашивает HTML маршрута и возвращает его как строку"
    ],
    "correctIndex": 1,
    "explanation": "Типизированный хелпер href строит ссылки из определений маршрутов, поэтому пути и params остаются согласованными с конфигурацией.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Что происходит с импортами только для сервера, используемыми внутри loader или action, когда компонент маршрута рендерится на клиенте?",
    "options": [
      "Они копируются в видимый клиентский тег script",
      "Они снова выполняются в браузере с доступом к window",
      "Они отправляются как meta-теги для отладки",
      "Фреймворк вырезает серверный код loader/action из клиентского бандла, поэтому секреты там не попадают в браузер"
    ],
    "correctIndex": 3,
    "explanation": "Loaders и actions выполняются на сервере; клиентский бандл содержит их контракт данных, а не их серверную реализацию.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "В SPA mode (ssr отключён) где обычно выполняются loaders?",
    "options": [
      "Только в кэше service worker",
      "На клиенте через clientLoader или полученные данные, потому что нет серверного рендеринг-запроса, чтобы выполнить серверные loaders для оболочки",
      "Только в статическом генераторе на этапе сборки",
      "Внутри каждого компонента Link при наведении"
    ],
    "correctIndex": 1,
    "explanation": "Без SSR нет серверного запроса документа, поэтому загрузка данных смещается на клиентскую сторону фреймворка.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "data-loading"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "За что отвечает server entry при деплое на фреймворке?",
    "options": [
      "Объявлять каждую цель Link в JSX",
      "Рендерить компоненты HydrationFallback",
      "Хранить данные сессии в cookies",
      "Создавать обработчик запросов из собранного приложения фреймворка и предоставлять платформ-контекст, например значения окружения, loaders и actions"
    ],
    "correctIndex": 3,
    "explanation": "entry.server связывает собранное приложение с сервером платформы и передаёт контекст в обработку запросов фреймворка.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Как loader должен использовать AbortSignal запроса при внешнем fetch?",
    "options": [
      "Игнорировать его, потому что fetch никогда нельзя отменить",
      "Передавать request.signal в fetch, чтобы уход с навигации или отмена могли прервать нисходящий запрос вместо траты серверной работы",
      "Использовать его как код статуса ответа",
      "Передавать document.cookie как сигнал"
    ],
    "correctIndex": 1,
    "explanation": "Пересылка сигнала распространяет отмену от навигации в браузере на вышестоящие fetch-запросы, начатые loader.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "По какой причине после успешного POST action следует перенаправлять, а не возвращать созданные данные в ответе?",
    "options": [
      "Кнопки назад в браузере не могут обрабатывать встроенные данные action",
      "Перенаправления — единственный способ вернуть data() из action",
      "Паттерн POST-redirect-GET делает обновление безопасным и показывает новый канонический URL вместо повторной отправки мутации",
      "Возврат данных раскрыл бы id нового ресурса"
    ],
    "correctIndex": 2,
    "explanation": "Перенаправление после создания избегает дублирующих POST при обновлении и приводит пользователя на страницу ресурса.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Как shouldRevalidate может отличить POST от обычной навигации?",
    "options": [
      "Он получает информацию, включая formMethod и formAction для ревалидаций, вызванных action, наряду с currentUrl и nextUrl",
      "Он получает только новый id маршрута",
      "Он должен напрямую проверять window.location",
      "Он получает props компонента страницы"
    ],
    "correctIndex": 0,
    "explanation": "Аргументы shouldRevalidate описывают, что вызвало возможный повторный запуск, поэтому loader может ревалидироваться только после релевантных мутаций.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Как action надёжно отличает текстовое поле от загруженного файла в FormData?",
    "options": [
      "URL-декодированием границы multipart",
      "Чтением значений через document.querySelector",
      "Проверкой только суффикса имени поля",
      "Проверкой типа значения: текстовые поля дают строки, а файловые поля дают записи File (или Blob)"
    ],
    "correctIndex": 3,
    "explanation": "FormData.get возвращает строку для обычных полей и File для файловых полей, и actions явно валидируют это.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "file-uploads"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Когда два экземпляра useFetcher разделяют состояние, а когда каждый независим?",
    "options": [
      "Fetchers разделяют состояние только после отправки Form",
      "Ключ fetcher объединяет два разных action в один",
      "Отдельные вызовы независимы по умолчанию, а экземпляры fetcher, созданные с одним ключом, разделяют одно состояние fetcher",
      "Все fetchers на странице всегда разделяют одно состояние"
    ],
    "correctIndex": 2,
    "explanation": "useFetcher({ key }) координирует несколько компонентов вокруг одного fetcher, а разные ключи сохраняют отправки независимыми.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "optimistic-ui"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Что optimistic UI должен сделать, когда серверный action в итоге отклоняет ожидающее изменение?",
    "options": [
      "Автоматически перенаправить на страницу входа",
      "Откатиться к подтверждённым сервером данным после ревалидации или обработки ошибок, заменив временное оптимистичное значение",
      "Продолжать показывать отклонённое значение, потому что пользователь сначала его видел",
      "Сохранить оптимистичное значение в cookie"
    ],
    "correctIndex": 1,
    "explanation": "Оптимистичный рендер является предварительным; результат action и ревалидированные данные loader являются источником истины, когда они завершатся.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "В чём разница между HydrationFallback и ErrorBoundary в модуле маршрута?",
    "options": [
      "ErrorBoundary показывается только до завершения гидрации",
      "HydrationFallback перехватывает ошибки loader с сервера",
      "HydrationFallback рендерится, пока идёт гидрация только клиентской загрузки, а ErrorBoundary рендерится, когда маршрут выбрасывает ошибку",
      "Это два названия одного компонента"
    ],
    "correctIndex": 2,
    "explanation": "Один покрывает ожидающую клиентскую инициализацию, а другой — сбои, поэтому они появляются при разных условиях.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Какие виды дескрипторов, кроме title, может вносить экспорт meta маршрута?",
    "options": [
      "Только значения cookie",
      "Только имена файлов JS-бандла",
      "Meta-теги, свойства Open Graph, links и scripts, собранные для head документа",
      "Только коды статуса HTTP-ответа"
    ],
    "correctIndex": 2,
    "explanation": "meta() возвращает дескрипторы, которые корневой компонент Meta рендерит как элементы head, например title и теги og.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Почему cookie сессии обычно имеют срок действия (maxAge или expires)?",
    "options": [
      "Срок действия шифрует данные сессии",
      "Срок действия нужен, чтобы cookie можно было подписать",
      "Срок действия делает cookie видимой для JavaScript",
      "Чтобы браузер перестал отправлять сессию по истечении заданного времени жизни, и устаревшие сессии не жили бесконечно"
    ],
    "correctIndex": 3,
    "explanation": "Атрибуты времени жизни сессии ограничивают срок предъявления cookie с учётными данными, дополняя серверную инвалидацию при выходе.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Почему следует ротировать или перегенерировать сессию после входа или смены привилегий?",
    "options": [
      "Чтобы id сессии до входа (возможно, зафиксированный) не остался валидным для теперь аутентифицированного пользователя",
      "Чтобы cookie хранилище стало больше",
      "Чтобы изменить хэш пароля пользователя",
      "Чтобы заставить каждый loader ревалидироваться"
    ],
    "correctIndex": 0,
    "explanation": "Выдача свежего id сессии при аутентификации убирает риск fixation, связанный с анонимной сессией.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Почему валидации только расширения загружаемого файла недостаточно на сервере?",
    "options": [
      "Браузеры всегда переписывают недоверенные расширения",
      "Фреймворк автоматически переписывает каждую загрузку в PNG",
      "Имена файлов и объявленные типы содержимого предоставляет клиент; сервер должен также ограничивать размер и безопасно проверять/принимать содержимое перед хранением или отдачей",
      "Расширения определяют заголовки HTTP-кэша"
    ],
    "correctIndex": 2,
    "explanation": "Атрибуты accept и расширения — это только подсказки, поэтому серверная валидация не должна доверять им в решениях о безопасности.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Что сигнализирует заголовок Vary: Cookie на кэшируемом ответе?",
    "options": [
      "Что ответ нельзя кэшировать никогда",
      "Что ответ устанавливает новое значение cookie",
      "Что loaders должны игнорировать cookies",
      "Что сохранённый ответ может различаться по заголовку Cookie запроса, поэтому кэши должны ключировать варианты, а не слепо воспроизводить один вариант"
    ],
    "correctIndex": 3,
    "explanation": "Vary сообщает общим кэшам, что Cookie входит в измерение ключа кэша для таких ответов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "cookies"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "В чём компромисс streaming ответа документа в framework mode?",
    "options": [
      "Пользователи раньше видят оболочку и быстрые разделы, но медленные разделы могут дольше показывать fallbacks, а поздние ошибки всплывают в boundaries",
      "Streaming делает ответ невозможным для публичного кэширования",
      "Streaming отключает SSR для всей страницы",
      "Streaming заставляет все loaders выполняться на клиенте"
    ],
    "correctIndex": 0,
    "explanation": "Прогрессивная отправка улучшает воспринимаемую скорость, откладывая медленные данные ценой placeholder UI.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Чем различаются платформенные адаптеры между сервером Node и edge/fetch адаптером платформы?",
    "options": [
      "Fetch-адаптеры никогда не получают контекст окружения",
      "Node-адаптеры адаптируют Node-запросы к обработчику фреймворка, а fetch-адаптеры предоставляют стандартный для веба fetch-обработчик для runtime платформы",
      "Node-адаптеры рендерят React-компоненты вместо фреймворка",
      "Оба хранят сессии в одной и той же cookie"
    ],
    "correctIndex": 1,
    "explanation": "Собранный обработчик фреймворка размещается через адаптер, подходящий для модели запросов целевого runtime.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Почему вывод typegen нужно перегенерировать при изменении маршрутов?",
    "options": [
      "Перегенерация шифрует данные loader",
      "Сгенерированные типы описывают текущее дерево маршрутов, params и контракты loader/action; устаревшие типы больше не соответствуют конфигурации",
      "Typegen создаёт хранилище сессий",
      "Сгенерированные типы отправляются браузерам как валидаторы времени выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Запуск шага typegen в dev/build сохраняет +types согласованными с routes.ts после изменений маршрутов.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "route-modules"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Как getKey у ScrollRestoration настраивает позиции прокрутки?",
    "options": [
      "Он выбирает ключ хранилища для location, обычно по pathname, чтобы разные страницы восстанавливались независимо от записей истории",
      "Он полностью отключает прокрутку",
      "Он генерирует случайное смещение прокрутки",
      "Он устанавливает заголовок Cache-Control"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательская функция getKey сопоставляет locations с ключами восстановления, когда ключей на основе pathname недостаточно.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Что заставляет splat-маршрут ранжироваться ниже статических и динамических сегментов при сопоставлении?",
    "options": [
      "Splat сопоставляет самый широкий остаток пути, поэтому более конкретные сегменты предпочтительнее, когда может совпасть несколько маршрутов",
      "Splat никогда не сопоставляет оставшиеся сегменты",
      "Статические маршруты исключаются при наличии splat",
      "Splat сопоставляются только после фиксированного тайм-аута"
    ],
    "correctIndex": 0,
    "explanation": "Ранжирование предпочитает самое конкретное совпадение; catch-all splat — наименее конкретный fallback.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Когда контекст Outlet предпочтительнее useRouteLoaderData для передачи родительских данных глубоко вложенному дочернему маршруту?",
    "options": [
      "Контекст Outlet заменяет собственный loader дочернего маршрута",
      "Контекст Outlet предназначен для значений, которые layout уже рендерит, а useRouteLoaderData читает конкретный loader предка по id маршрута из любого места",
      "Контекст Outlet передаёт серверные секреты клиенту",
      "useRouteLoaderData работает только в корневом компоненте"
    ],
    "correctIndex": 1,
    "explanation": "Оба передают данные вниз, но один — это контекст времени рендера от layout, а другой — типизированные данные loader, адресуемые по id маршрута.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Что компонент Scripts выдаёт в корневом маршруте?",
    "options": [
      "Заголовки Set-Cookie для сессий",
      "Meta-теги title для текущей страницы",
      "Элементы навигационных ссылок для каждого маршрута",
      "Теги script, нужные для гидрации приложения фреймворка и загрузки его клиентских бандлов"
    ],
    "correctIndex": 3,
    "explanation": "Scripts рендерит клиентские entry-скрипты фреймворка, чтобы серверно отрендеренный документ гидратировался.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "meta-and-headers"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Какое серверное значение framework context обычно передаёт в loaders в приложении, размещённом адаптером?",
    "options": [
      "Содержимое localStorage браузера",
      "Props компонента корневого маршрута",
      "Сгенерированный объект типа TypeScript",
      "Платформенно-специфичные значения из entry.server, например привязки окружения или контекст запроса от хоста"
    ],
    "correctIndex": 3,
    "explanation": "Context — это серверно-определённый канал для хост-значений, например Cloudflare env или опций Node-сервера.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Чем возврат data(payload, { status: 400 }) из action отличается от выброса Response с 400?",
    "options": [
      "Оба всегда одинаково заполняют useActionData",
      "Выброс отправляет payload компоненту action",
      "Возврат data всегда запускает ErrorBoundary",
      "Возвращённый payload доходит до useActionData/fetchers как данные action, а выброшенный ответ вместо этого уходит в обработку ошибок"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки валидации обычно возвращаются как данные, чтобы форма могла рендерить ошибки полей, не переходя в boundary.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Как совпавшие вложенные loaders избегают последовательного водопада при навигации?",
    "options": [
      "Фреймворк запускает совпавшие loaders параллельно и объединяет их результаты для перехода",
      "Loaders выполняются только после демонтирования предыдущего маршрута",
      "Loader родителя пропускается при наличии дочернего маршрута",
      "Каждый дочерний loader ждёт монтирования родительского компонента"
    ],
    "correctIndex": 0,
    "explanation": "Параллельное выполнение loaders не даёт глубине вложенности сериализовать каждый запрос данных.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "nested-routes"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Почему мутация никогда не должна использовать GET framework Form?",
    "options": [
      "Браузеры блокируют каждую отправку GET",
      "GET actions не могут читать search params",
      "GET-запросы предназначены для безопасных и кэшируемых чтений; мутации принадлежат POST actions, чтобы их не запускали ссылки, prefetch или краулеры",
      "GET-формы не могут содержать поля ввода"
    ],
    "correctIndex": 2,
    "explanation": "Использование POST для мутаций сохраняет семантику безопасной и предотвращает случайные изменения состояния от запросов на чтение.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Как fetcher.submit сериализует отправку обычным объектом?",
    "options": [
      "Кодирует объект только в query string URL",
      "Строит записи в стиле FormData из объекта (обрабатывая значения, например строки и файлы) и отправляет их целевому action как отправку формы",
      "Сохраняет объект в cookie сессии",
      "Отправляет объект как JSON-тело, которое action должен парсить как JSON"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.submit с объектом имитирует поля формы, поэтому actions стабильно читают записи через formData.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Как React useOptimistic может дополнять паттерны optimistic UI фреймворка?",
    "options": [
      "Он делает fetcher.formData ненужным в каждом случае",
      "Он может удерживать предварительное значение, пока идёт transition/action, и автоматически откатываться, когда подтверждённое значение завершается",
      "Он навсегда заменяет loaders локальным состоянием",
      "Он шифрует оптимистичные значения перед отправкой"
    ],
    "correctIndex": 1,
    "explanation": "Источники ожидающих данных фреймворка, такие как fetcher.formData или navigation.formData, можно сверять с предварительным клиентским значением.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "loaders"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Какие сбои route ErrorBoundary может перехватить от clientLoader или clientAction?",
    "options": [
      "Ошибки, выброшенные во время клиентской загрузки или клиентских actions, всплывают до ближайшей границы, как другие ошибки маршрута",
      "Только серверные ошибки loader, никогда клиентские ошибки",
      "Клиентские сбои автоматически становятся перенаправлениями",
      "Клиентские ошибки обходят все boundaries к консоли браузера"
    ],
    "correctIndex": 0,
    "explanation": "Независимо от того, поступают ли данные от серверных или клиентских экспортов, выброшенные ошибки распространяются до ближайшей границы в ветке.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Что представляют аргументы headers() actionHeaders и loaderHeaders?",
    "options": [
      "Заголовки запроса, отправленные только браузером",
      "Сгенерированные объявления TypeScript",
      "Заголовки, возвращённые совпавшими actions и loaders, которые маршрут может пересылать или переопределять в ответе документа",
      "Props компонента, переданные корню"
    ],
    "correctIndex": 2,
    "explanation": "Экспорт headers объединяет то, что установили loaders и actions, чтобы ответы документа могли сохранять заголовки кэша или cookie.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "actions"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Почему cookie-сессия не подходит для больших или чувствительных полезных нагрузок?",
    "options": [
      "Cookies ограничены по размеру и, будучи просто подписанными, читаемы клиентом, поэтому большие или секретные данные принадлежат серверному хранилищу с ключом по id",
      "Cookies не могут хранить никакие строковые значения",
      "Подписанные cookies шифруются ключом сервера",
      "Браузеры отправляют cookies только fetch-запросам с того же origin"
    ],
    "correctIndex": 0,
    "explanation": "Cookie storage обменивает серверное состояние на подписанную cookie с данными, с ограничениями ёмкости и конфиденциальности.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Что сгенерированная типизация Route.ActionArgs даёт action помимо request?",
    "options": [
      "Клиентское хранилище сессий",
      "Автоматическое HTML-экранирование полей формы",
      "Валидацию отправленных паролей во время выполнения",
      "Типизированные params для маршрута action, чтобы доступ к params action проверялся по определению маршрута"
    ],
    "correctIndex": 3,
    "explanation": "ActionArgs связывает типизацию params и request с сконфигурированным маршрутом, дополняя выведенный тип возврата.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Дано route(\"teams/:teamId\", \"team.tsx\", [index(\"team-home.tsx\")]) и посещение /teams/9, что рендерится и что такое params.teamId в index loader?",
    "options": [
      "params.teamId — это число 9 без преобразования",
      "URL даёт 404, потому что у index-маршрута нет сегмента",
      "Рендерится только родитель, потому что у index-маршрутов нет loader",
      "Index-дочерний маршрут рендерится внутри layout команды, а params.teamId равен \"9\""
    ],
    "correctIndex": 3,
    "explanation": "Index-дочерний маршрут совпадает с родительским путём точно, а динамические params передаются как строки из URL.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Дано loader: export function loader({ params }) { return { slug: params.slug }; } для /blog/hello-world, что получает компонент?",
    "options": [
      "loaderData.slug равен undefined, потому что loaders не могут читать slugs",
      "loaderData.slug равен \"hello-world\"",
      "loaderData.slug равен /blog/hello-world",
      "loaderData.slug — это число, распарсенное из slug"
    ],
    "correctIndex": 1,
    "explanation": "Значение динамического сегмента передаётся через params неизменённым как строка.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Дано: const { isActive, isPending } = ... на NavLink, реализованном как className={({isActive,isPending})=>isPending?\"pending\":isActive?\"active\":\"\"} для /settings во время навигации на /settings, какой класс показывается во время перехода?",
    "options": [
      "Никакой класс, потому что NavLink отключает pending-стилизацию",
      "Только класс active, потому что pending никогда не сообщается",
      "Серверно сгенерированный класс от loader",
      "Класс pending, пока навигация в полёте"
    ],
    "correctIndex": 3,
    "explanation": "Состояние render-prop у NavLink различает цель в полёте (pending) и текущее местоположение (active).",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Дано <Form method=\"get\" action=\"/search\"><input name=\"q\" value=\"rain boots\"/></Form> отправлена, какой URL получается?",
    "options": [
      "/search?q=rain+boots (URL-кодированная query string)",
      "/search#rain+boots только как фрагмент",
      "/search/rain boots как сегмент пути",
      "POST на /search с JSON-телом"
    ],
    "correctIndex": 0,
    "explanation": "Отправка GET-формы сериализует именованные поля в query string URL action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Дано: export function shouldRevalidate({ formAction }) { return formAction === \"/posts\"; } после того, как action отправил POST на /comments, что происходит с этим loader?",
    "options": [
      "Он повторно выполняется только на сервере",
      "Он заменяется результатом action в компоненте",
      "Он не ревалидируется для этого action на /comments",
      "Он всегда ревалидируется, потому что выполнился action"
    ],
    "correctIndex": 2,
    "explanation": "formAction позволяет shouldRevalidate ограничивать ревалидацию мутациями от конкретного маршрута.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Дано код ErrorBoundary: if (isRouteErrorResponse(error)) return <p>{error.status}: {error.data?.title}</p>; и выброшенный data({title:\"No entry\"},{status:404}), что рендерится?",
    "options": [
      "Общая страница с трассировкой стека",
      "Компонент loader с частичными данными",
      "404: undefined, потому что error.data никогда не доступен",
      "404: No entry"
    ],
    "correctIndex": 3,
    "explanation": "Выброшенные ответы data() несут свою полезную нагрузку в error.data для отображения boundary.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Дано cookie сессии, подписанная createCookieSessionStorage, и session.get(\"theme\"), когда cookie не отправлялась, что возвращает get?",
    "options": [
      "Ошибка заголовка null cookie, выброшенная getSession",
      "undefined, потому что у новой пустой сессии нет значения theme",
      "Сама сериализованная строка cookie",
      "\"dark\" как значение фреймворка по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Отсутствующая cookie даёт свежую сессию; отсутствующие ключи читаются как undefined.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Дано loader, возвращающий data(post, { status: 200, headers: { \"Cache-Control\": \"private, no-store\" } }) для черновика владельца, что должен сделать общий CDN?",
    "options": [
      "Не сохранять и не воспроизводить ответ для других пользователей, потому что private/no-store запрещает общее кэширование",
      "Пересылать его каждому посетителю с браузерной cookie",
      "Срезать статус до 304",
      "Кэшировать его публично только с ключом по URL"
    ],
    "correctIndex": 0,
    "explanation": "Заголовки кэша private/no-store защищают персонализированные ответы loader от общих кэшей.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Дано: <Suspense fallback={<p>Loading…</p>}><Await resolve={loaderData.post}>{(post)=><h1>{post.title}</h1>}</Await></Suspense> до разрешения promise, что показывается?",
    "options": [
      "Абзац fallback, а затем заголовок, когда транслируемое значение придёт",
      "h1 с неопределённым заголовком",
      "Пустая страница до завершения всего документа",
      "ErrorBoundary, потому что promises — это ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Await показывает дочерние элементы только после разрешения своего promise; Suspense между тем показывает fallback.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Дано fetcher: const f = useFetcher(); f.submit({title:\"Hi\"},{method:\"post\",action:\"/posts\"}); пока f.state===\"submitting\" и после того, как станет idle с возвращёнными данными {id:7}, что видит компонент?",
    "options": [
      "f.formData остаётся {id:7} после idle",
      "f.data равен {id:7} во время submitting, а formData очищается только при размонтировании",
      "Маршрутный useActionData автоматически получает {id:7}",
      "Во время submitting в f.formData есть title Hi; после idle в f.data находится {id:7}"
    ],
    "correctIndex": 3,
    "explanation": "fetcher.formData — это отправка в полёте, а fetcher.data содержит завершённый результат action.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Дано <input type=\"hidden\" name=\"role\" value=\"admin\"/> в форме регистрации, которую отправляет обычный пользователь, что должен сделать безопасный action?",
    "options": [
      "Отклонять каждую форму со скрытыми полями ввода",
      "Сохранять role в cookie сессии как доказательство",
      "Игнорировать скрытую role при авторизации и назначать роль пользователя по умолчанию на сервере",
      "Доверять role=admin, потому что скрытые поля устанавливает сервер"
    ],
    "correctIndex": 2,
    "explanation": "Скрытые поля при отправке всё равно контролирует клиент, поэтому решения о привилегиях должны приниматься на сервере.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Дано элементы: items.map(item => { const pending = fetcher.formData?.get(\"id\") === item.id && fetcher.state!==\"idle\"; return <li className={pending?\"deleting\":\"\"}>}), во время delete POST для элемента 3 какая строка помечается?",
    "options": [
      "Каждая строка, потому что состояние fetcher — это глобальная стилизация страницы",
      "Только строка, чей id совпадает с id формы в formData",
      "Ни одна строка, потому что formData недоступен во время submitting",
      "Всегда первая строка, независимо от id"
    ],
    "correctIndex": 1,
    "explanation": "Сопоставление fetcher.formData с id элемента ограничивает оптимистичную стилизацию затронутой строкой.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Дано layout: <Outlet context={{ section: \"Billing\" }} /> и дочерний маршрут, читающий useOutletContext(), что получает дочерний маршрут?",
    "options": [
      "undefined, потому что контекст не может пересекать маршруты",
      "Автоматически данные родительского loader",
      "{ section: \"Billing\" } из ближайшего контекста Outlet предка",
      "Вместо этого собственные данные loader дочернего маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Контекст Outlet передаёт значения времени рендера от layout вложенным дочерним маршрутам.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "route-modules"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Дано маршрут только с clientLoader (без серверного loader) и HydrationFallback, при первом клиентском рендере до готовности отложенных клиентских данных что показывается?",
    "options": [
      "Компонент по умолчанию с неопределённым loaderData",
      "ErrorBoundary, потому что loader отсутствует",
      "UI HydrationFallback",
      "Серверно отрендеренный компонент из файла clientLoader"
    ],
    "correctIndex": 2,
    "explanation": "HydrationFallback закрывает промежуток до доступности данных clientLoader во время гидрации.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Дано: if (isRouteErrorResponse(error) && error.status===400) return <p>{error.data.field} is invalid</p>; для выброшенного data({field:\"email\"},{status:400}) вывод — что?",
    "options": [
      "\"email is invalid\"",
      "Компонент маршрута с полезной нагрузкой ошибки как loaderData",
      "Трассировка стека 500, потому что 400 не является error response",
      "Перенаправление на action формы"
    ],
    "correctIndex": 0,
    "explanation": "Boundaries могут ветвиться и по суженному статусу, и по выброшенной полезной нагрузке данных.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Дано headers({ loaderHeaders }) { const h = new Headers(loaderHeaders); h.set(\"X-Request-Id\", \"abc\"); return h; } на совпавшем маршруте, ответы документа получают что?",
    "options": [
      "Заголовки loader плюс X-Request-Id: abc",
      "Только X-Request-Id, потому что конструкция Headers отбрасывает заголовки loader",
      "Заголовок Set-Cookie автоматически",
      "Метод запроса как заголовок"
    ],
    "correctIndex": 0,
    "explanation": "Копирование loaderHeaders в новый объект Headers сохраняет их при добавлении новых записей.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Дано: return redirect(\"/dashboard\", { headers: { \"Set-Cookie\": await commitSession(session, { maxAge: 60*60*24 }) } }) после входа, что браузер отправит дальше?",
    "options": [
      "Пароль, использованный при входе",
      "Полный объект сессии как query param",
      "Cookie сессии до её истечения через один день (если ещё валидна)",
      "Никакой cookie, потому что ответы с перенаправлением не могут устанавливать cookies"
    ],
    "correctIndex": 2,
    "explanation": "commitSession сериализует сессию в Set-Cookie с выбранным временем жизни в ответе с перенаправлением.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Дано createCookie(\"prefs\") и await prefs.parse(request.headers.get(\"Cookie\")), когда заголовок cookie содержит prefs=dark, что возвращается?",
    "options": [
      "\"dark\", распарсенное значение cookie",
      "Новая cookie для установки",
      "Вся строка заголовка Cookie",
      "undefined, потому что parse работает только с ответами"
    ],
    "correctIndex": 0,
    "explanation": "createCookie связывает serialize (ответ) с parse (запрос) для одной и той же именованной cookie.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Дано защищённый loader: const user = await getUser(request); if (!user) throw redirect(\"/login?next=/admin\"); для анонимного запроса /admin результат — что?",
    "options": [
      "Перенаправление на /login?next=/admin",
      "Компонент администратора с неопределённым user",
      "Страница ErrorBoundary со статусом 401 всегда",
      "Кэшированный HTML администратора для следующего посетителя"
    ],
    "correctIndex": 0,
    "explanation": "Защита в loader до возврата данных отправляет анонимных пользователей на логин.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Дано upload action: const file = fd.get(\"avatar\"); if (!(file instanceof File)) return data({error:\"Avatar required\"},{status:400}); когда файл не выбран, useActionData получает что?",
    "options": [
      "undefined, потому что валидация требует выброса",
      "Запись File с именем avatar",
      "Страница ErrorBoundary с 400, потому что возврат data() выбрасывает ошибку",
      "{ error: \"Avatar required\" } как данные action с ответом 400"
    ],
    "correctIndex": 3,
    "explanation": "Возврат data() (а не выброс) доставляет ошибки валидации в данные action формы.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Дано loader: const fast = await getFast(); return { fast, slow: getSlow() }; с <Await resolve={slow}> в Suspense, что содержит начальный транслируемый HTML?",
    "options": [
      "Только медленное содержимое, потому что быстрые данные отложены",
      "Клиентское перенаправление для перезагрузки страницы",
      "Ничего до разрешения getSlow(), потому что возврат поля-promise блокирует",
      "Оболочку/быстрое содержимое с показом fallback медленного раздела"
    ],
    "correctIndex": 3,
    "explanation": "Ожидание только быстрых данных позволяет ответу отправиться рано, пока возвращённый медленный promise транслируется позже.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "data-loading"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Дано: const data = useLoaderData<typeof loader>(); при loader, возвращающем { user: { id: 1, name: \"Ada\" } }, data.user.name типизируется как что?",
    "options": [
      "string, выведенный из типа возврата loader",
      "number, потому что имена преобразуются",
      "any без проверки ни при каких обстоятельствах",
      "unknown, потому что useLoaderData стирает типы"
    ],
    "correctIndex": 0,
    "explanation": "Generic typeof loader переносит форму возврата loader в компонент.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Дано action: return data({ errors: { title: \"Required\" } }, { status: 422 }); отправленный fetcher, что содержит fetcher.data?",
    "options": [
      "{ errors: { title: \"Required\" } } со статусом ответа 422",
      "Рендер ErrorBoundary, потому что возвращённые данные 4xx выбрасывают",
      "Данные loader текущей страницы без изменений как fetcher.data",
      "undefined, потому что до fetchers доходят только данные 200"
    ],
    "correctIndex": 0,
    "explanation": "Возвращённые (не выброшенные) полезные нагрузки action попадают в fetcher.data независимо от выбранного статуса.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Дано const revalidator = useRevalidator(); revalidator.revalidate(); в idle, какие переходы происходят?",
    "options": [
      "state становится loading, пока совпавшие loaders повторно выполняются, затем idle со свежими данными",
      "Текущий маршрут размонтируется и загружается новый документ",
      "Повторно выполняется только корневой loader, никогда текущий маршрут",
      "state становится submitting, потому что отправляется POST"
    ],
    "correctIndex": 0,
    "explanation": "Ручная ревалидация повторно запускает применимые loaders без навигации или мутации.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Дано два компонента, каждый вызывает useFetcher({ key: \"cart\" }), и один отправляет, какое состояние видят оба?",
    "options": [
      "Обновляется только отправляющий компонент; другой выбрасывает ошибку",
      "Ключ игнорируется, если Form его не использует",
      "Одно общее состояние fetcher, включая fetcher.data после завершения",
      "Два независимых состояния, потому что каждый вызов хука изолирован"
    ],
    "correctIndex": 2,
    "explanation": "Одинаковые ключи fetcher намеренно разделяют один fetcher между компонентами.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "route-modules"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Дано route(\"docs/*\", \"docs.tsx\") и URL /docs, splat-параметр \"*\" в loader — это что?",
    "options": [
      "undefined выбрасывается как ошибка маршрутизации",
      "Пустая строка для несопоставленного остатка",
      "\"docs\", потому что префикс захвачен",
      "null, и маршрут даёт 404"
    ],
    "correctIndex": 1,
    "explanation": "Splat может совпадать с нулём сегментов, давая пустой захват остатка.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Дано export function loader() { return redirect(\"/login\"); } (возвращён, а не выброшен), вызванный клиентской навигацией по Link, что происходит?",
    "options": [
      "Роутер следует ему как навигационному перенаправлению на /login",
      "Перенаправление игнорируется, потому что возвраты работают только для документов",
      "Компонент рендерит объект Response как loaderData",
      "ErrorBoundary рендерит перенаправление"
    ],
    "correctIndex": 0,
    "explanation": "Возвращённые из loaders перенаправления роутер учитывает и для документов, и для клиентских навигаций.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Дано NavLink to=\"/\" без пропа end при местоположении /invoices, активна ли ссылка?",
    "options": [
      "Да, потому что \"/\" префиксно совпадает с каждым путём, если end не ограничивает это",
      "Только после перенаправления loader",
      "Нет, потому что корневые ссылки никогда не активны в других местах",
      "Только если включён prefetch"
    ],
    "correctIndex": 0,
    "explanation": "Без end активное сопоставление NavLink основано на префиксе, поэтому корневая ссылка совпадает с вложенными путями.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Дано вложенные маршруты родитель :teamId и дочерний :memberId с конфликтующим именем параметра :id на обоих, useParams() в дочернем маршруте возвращает для id что?",
    "options": [
      "Id родителя, потому что родители всегда выигрывают",
      "Оба id, соединённые слэшем",
      "undefined, потому что конфликты удаляют параметр",
      "Выигрывает значение id дочернего (более глубокого) маршрута для объединённых params"
    ],
    "correctIndex": 3,
    "explanation": "Params объединяются вниз по ветке, и на конфликтах более глубокие совпадения переопределяют более мелкие.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Дано const navigate = useNavigate(); navigate(-1); в браузере с историей, что происходит?",
    "options": [
      "Документ перезагружается с сервера",
      "Отправляется ближайшая форма",
      "Происходит навигация назад на одну запись истории",
      "Происходит навигация на индекс маршрута -1, что даёт 404"
    ],
    "correctIndex": 2,
    "explanation": "Отрицательные дельты перемещаются по истории подобно кнопке назад браузера.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Дано useRouteLoaderData(\"root\") в глубоком дочернем маршруте, где корневой loader вернул { shop: \"Books\" }, что возвращается?",
    "options": [
      "undefined, потому что адресовать можно только предков",
      "{ shop: \"Books\" }, адресуемый по id корневого маршрута",
      "Данные action корня",
      "Собственные данные loader дочернего маршрута"
    ],
    "correctIndex": 1,
    "explanation": "Данные loader маршрута можно читать по id маршрута от любого потомка (или самого маршрута).",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Дано action: const fd = await request.formData(); return { kind: typeof fd.get(\"note\") }; с текстовым полем note=hi, kind равен чему?",
    "options": [
      "\"object\" для всех записей FormData",
      "\"string\"",
      "\"File\", потому что каждое поле становится File",
      "undefined, потому что typeof строк скрыт"
    ],
    "correctIndex": 1,
    "explanation": "Текстовые поля в FormData являются строками; только файловые поля дают записи File.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Дано Route.ComponentProps в компоненте, деструктурирующем actionData, где action возвращает data({error:\"Bad\"},{status:400}), actionData.error типизируется из чего?",
    "options": [
      "Только из типа возврата loader",
      "Из search params в window.location",
      "Из выведенной формы возврата action маршрута",
      "Из вручную объявленного глобального интерфейса"
    ],
    "correctIndex": 2,
    "explanation": "ComponentProps связывает actionData с выведенным типом возврата action.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Дано <Form method=\"post\" encType=\"multipart/form-data\"> с <input type=\"file\" name=\"photo\"> и отключённым JS, action получает фото как что?",
    "options": [
      "JSON-поле в query string",
      "Строку base64, автоматически вставленную браузером",
      "Запись File, читаемую после парсинга multipart-тела в action",
      "Ничего, потому что загрузки требуют JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Нативная multipart-отправка несёт файловые части, которые серверный action парсит без JS.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "file-uploads"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Дано: const f = useFetcher(); f.load(\"/api/stats\"); дважды подряд на одном fetcher, что происходит с первой загрузкой?",
    "options": [
      "Маршруты объединяют оба ответа в один объект",
      "Второй вызов синхронно выбрасывает ошибку",
      "Обе загрузки конкурируют, и более медленная всегда перезаписывает",
      "Более поздняя загрузка замещает/отменяет предыдущее ожидающее состояние загрузки для этого fetcher"
    ],
    "correctIndex": 3,
    "explanation": "Один fetcher отслеживает одну загрузку/отправку в полёте, поэтому новая загрузка заменяет ожидающую.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Дано blocker: const blocker = useBlocker(dirty); if (blocker.state===\"blocked\") render a confirm that calls blocker.proceed(), что делает proceed?",
    "options": [
      "Позволяет заблокированной навигации продолжиться",
      "Автоматически отправляет форму",
      "Сбрасывает маршрут к его данным loader",
      "Выбрасывает Response с перенаправлением"
    ],
    "correctIndex": 0,
    "explanation": "proceed() отпускает перехваченную навигацию; reset() отменил бы её.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Дано поля формы, отправленные в DOM-порядке name, email, снова name, request.formData().entries() даёт какой порядок?",
    "options": [
      "Алфавитный порядок по имени поля",
      "Обратный порядок полей ввода",
      "Только уникальные имена, без дублей",
      "Записи в порядке отправки/DOM: name, email, затем снова name"
    ],
    "correctIndex": 3,
    "explanation": "FormData сохраняет порядок, в котором поля были добавлены/отправлены.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Дано корневой маршрут рендерит <Outlet/>, но опускает <Scripts/>, что ломается после SSR?",
    "options": [
      "Сессии нельзя читать в loaders",
      "Meta-теги дублируются",
      "Страница рендерит серверный HTML, но не гидратируется/не запускает клиентские бандлы фреймворка",
      "Loaders перестают выполняться на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Scripts загружает клиентскую точку входа; без неё интерактивность и клиентская маршрутизация никогда не стартуют.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "deployment"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Дано meta() родителя возвращает [{title:\"Docs\"}], а дочерний возвращает [{title:\"Intro\"}], заголовок документа — что?",
    "options": [
      "\"Intro\" от более глубокого совпавшего маршрута",
      "Никакого заголовка, потому что дублирующиеся title отменяются",
      "Оба заголовка, соединённые пайпом по умолчанию",
      "\"Docs\", потому что родители всегда выигрывают при объединении meta"
    ],
    "correctIndex": 0,
    "explanation": "Более глубокие записи meta переопределяют записи предков для одного и того же дескриптора, например title.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Дано экспорт headers возвращает { \"Cache-Control\": \"no-store\" } на аутентифицированном маршруте дашборда, ответ браузера/прокси обрабатывается как?",
    "options": [
      "Лишается заголовков Set-Cookie",
      "Автоматически преобразуется в 304",
      "Публично кэшируется для всех по URL",
      "Не сохраняется кэшами, уважающими no-store, поэтому персонализированные данные перезапрашиваются/ревалидируются по правилам"
    ],
    "correctIndex": 3,
    "explanation": "no-store запрещает сохранять ответ, защищая персонализированное содержимое.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Дано два отложенных поля, ожидаемых отдельными границами <Await> внутри отдельных fallback <Suspense>, медленное второе поле задерживает что?",
    "options": [
      "Весь документ до загрузки JS клиентом",
      "Только fallback собственной границы; первый раздел может показаться раньше",
      "Оба раздела, потому что один promise loader блокирует всё",
      "Результат экспорта headers"
    ],
    "correctIndex": 1,
    "explanation": "Отдельные границы Suspense/Await транслируются независимо.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Дано cookie, созданная с serialize(\"dark\", { httpOnly: true }) для UI-предпочтения, которое клиентский JS должен читать, в чём проблема?",
    "options": [
      "httpOnly cookies нельзя отправлять браузером",
      "Cookie истекает немедленно",
      "httpOnly cookies невидимы для document.cookie, поэтому клиентский JS не может прочитать значение предпочтения",
      "Значение шифруется и нечитаемо для parse()"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly — это атрибут безопасности для секретов; читаемым предпочтениям его устанавливать не следует.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Дано login action, проверяющий пароль, затем устанавливающий userId и возвращающий redirect(\"/dashboard\"), dashboard loader опознаёт пользователя по чему?",
    "options": [
      "Cookie сессии, отправленной с запросом дашборда и прочитанной через getSession",
      "Полю пароля, закэшированному браузером",
      "Query param, добавленному хелпером redirect",
      "localStorage, записанному action"
    ],
    "correctIndex": 0,
    "explanation": "Зафиксированная cookie сессии несёт личность в последующие запросы loader.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Дано <input type=\"file\" accept=\"image/png\"> и загрузка через curl shell-скрипта, переименованного в photo.png, в action; безопасный action полагается на что?",
    "options": [
      "Блокирование curl-загрузок браузером",
      "Применение атрибута accept сервером",
      "Расширение имени файла как доказательство содержимого",
      "Серверную валидацию размера/типа/содержимого, потому что accept — только подсказка для выбора файла"
    ],
    "correctIndex": 3,
    "explanation": "Клиентские подсказки можно обойти; загрузки должны валидироваться и обрабатываться безопасно на сервере.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Дано loader публичного sitemap, возвращающий new Response(xml, { headers: { \"Content-Type\": \"application/xml\", \"Cache-Control\": \"public, max-age=3600\" } }), как CDN может обращаться с повторными запросами?",
    "options": [
      "Преобразует XML в JSON для посетителей",
      "Может отдавать закэшированный sitemap до часа без обращения к origin",
      "Должен обращаться к origin при каждом запросе, потому что XML нельзя кэшировать",
      "Устанавливает cookie сессии в ответе"
    ],
    "correctIndex": 1,
    "explanation": "Публичные заголовки кэша у ответа ресурса разрешают общее кэширование на заданное время жизни.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Дано обработка в стиле <Await resolve={data.item} errorElement={<p>Failed</p>}> где promise отклоняется и существует окружающий ErrorBoundary, что рендерится?",
    "options": [
      "Перенаправление на URL loader",
      "Элемент с неопределёнными полями",
      "Fallback навсегда, потому что отклонение трактуется как pending",
      "Boundary/error UI для этого раздела вместо содержимого элемента"
    ],
    "correctIndex": 3,
    "explanation": "Отклонённый отложенный promise всплывает как ошибка в своей границе вместо разрешённого содержимого.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Дано entry-код для fetch-платформы: export default { fetch(request, env) { return handler(request, { env }); } } адаптированный из сборки фреймворка, loaders получают доступ к env как?",
    "options": [
      "Через window.env в браузере",
      "Через контекст, переданный обработчику запросов серверной точкой входа",
      "Через значение cookie сессии",
      "Через meta-тег, отрендеренный корнем"
    ],
    "correctIndex": 1,
    "explanation": "Привязки платформы передаются как серверный контекст и не попадают в клиентский HTML.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "loaders"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Дано loaderData с типом { user: { name: string } | null } и код loaderData.user.name без защиты для гостя (user null), результат во время выполнения — что?",
    "options": [
      "TypeScript автоматически вставляет проверку null во время выполнения",
      "Loader повторно выполняется до ненулевого user",
      "Имя безопасно рендерится как пустой текст",
      "TypeError при рендере, перехватываемый ближайшим ErrorBoundary"
    ],
    "correctIndex": 3,
    "explanation": "Nullable выведенные типы требуют сужения/защиты; сами типы не меняют значения во время выполнения.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "error-boundaries"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Дано код action: const fd = await request.formData(); const tags = fd.getAll(\"tag\"); с отправленными tag=a&tag=b, tags — это что?",
    "options": [
      "\"a,b\" как одна строка",
      "[\"a\", \"b\"] в порядке отправки",
      "\"b\" только, потому что поздние значения перезаписывают в getAll",
      "Список File для текстовых полей"
    ],
    "correctIndex": 1,
    "explanation": "getAll собирает каждую запись для повторяющегося имени поля.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Дано shouldRevalidate({ actionResult }) { return actionResult !== undefined; } после того, как fetcher POST вернул данные другому маршруту, loaders текущей страницы делают что?",
    "options": [
      "Они никогда не ревалидируются после POST fetcher",
      "Они перенаправляются на URL action fetcher",
      "Они ревалидируются, потому что для решения о ревалидации присутствует результат action",
      "Ререндерится только компонент целевого маршрута fetcher"
    ],
    "correctIndex": 2,
    "explanation": "Результаты action запускают проверку shouldRevalidate для затронутых loaders.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "В React Router v7 чем различаются declarative, data и framework modes?",
    "options": [
      "Framework mode только для CSS, data mode только для баз данных",
      "Declarative mode требует серверной точки входа для каждого маршрута",
      "Declarative mode — это только роутер, data mode добавляет loaders/actions с экземпляром роутера, а framework mode добавляет конфигурацию маршрутов, SSR и соглашения файлов/точек входа",
      "Это три названия одной и той же SPA-настройки"
    ],
    "correctIndex": 2,
    "explanation": "Режимы наслаивают возможности: примитивы маршрутизации, затем API данных, затем полные соглашения фреймворка и конвейер SSR.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Что происходит с соседними страницами, когда дочерний маршрут выбрасывает ошибку и дочернего ErrorBoundary нет?",
    "options": [
      "Всё приложение перенаправляется на корневой маршрут",
      "Соседние страницы пререндерятся без дочернего маршрута",
      "Только текст дочернего маршрута становится пустым, а соседние маршруты продолжают рендерить ошибки",
      "Ошибка всплывает до ближайшего ErrorBoundary предка, заменяя рендеринг этого поддерева"
    ],
    "correctIndex": 3,
    "explanation": "Распространение до границы заменяет поддерево ближайшей границы, которая может находиться в родительском layout.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "За что отвечает client entry в framework mode?",
    "options": [
      "Хранить пароли в cookies",
      "Определять loader каждого маршрута",
      "Отдавать статические ассеты с диска",
      "Загружать гидрацию серверно отрендеренного приложения или запускать SPA с клиентским runtime фреймворка"
    ],
    "correctIndex": 3,
    "explanation": "entry.client создаёт клиентский роутер/гидрацию поверх отрендеренного документа.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Как взаимодействуют preventScrollReset на Link и ScrollRestoration?",
    "options": [
      "Оба всегда заставляют прокручивать наверх",
      "ScrollRestoration применяется только к внешним URL",
      "preventScrollReset просит конкретную навигацию не сбрасывать прокрутку, а ScrollRestoration в остальном управляет восстановлением/сбросом позиций",
      "preventScrollReset отключает навигацию Link"
    ],
    "correctIndex": 2,
    "explanation": "Опции для отдельной навигации могут отказаться от поведения прокрутки по умолчанию, управляемого в корне.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Почему клиентская навигация может повторно использовать данные loader маршрута вместо перезапроса каждый раз?",
    "options": [
      "Кэш браузера автоматически хранит JSON loader",
      "Клиентские навигации пропускают loaders для всех маршрутов",
      "Кэш loaders роутера и shouldRevalidate решают свежесть, поэтому неизменённые совпавшие loaders не обязаны повторно выполняться при каждом переходе",
      "Loaders мемоизируются навсегда после первой загрузки"
    ],
    "correctIndex": 2,
    "explanation": "Правила ревалидации балансируют свежесть и стоимость перезапроса во время клиентских переходов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "На какую защиту same-origin полагается фреймворк для улучшенных POST Form?",
    "options": [
      "Он проверяет характеристики origin/host отправки для мутаций, обрабатываемых роутером, дополняя cookies SameSite против кросс-сайтовых POST",
      "Он требует CAPTCHA в каждой форме",
      "Он доверяет только скрытым полям, похожим на CSRF",
      "Он отключает POST из fetchers"
    ],
    "correctIndex": 0,
    "explanation": "Проверки same-origin на запросах мутаций снижают риск кросс-сайтовой подделки наряду с атрибутами cookie.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Какой шаблон запросов single fetch использует для клиентских данных loader?",
    "options": [
      "Запросы данных для совпавших маршрутов объединяются (обычно через конечные точки .data) вместо одного запроса на маршрут",
      "Сообщения WebSocket для каждого loader",
      "Один запрос документа на сегмент маршрута",
      "Статические JSON-файлы, сгенерированные для каждого URL"
    ],
    "correctIndex": 0,
    "explanation": "Группирование данных совпавших loaders сокращает походы за данными при клиентских навигациях.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Что происходит с улучшенной отправкой framework Form, если JS включён, но action роутера отсутствует?",
    "options": [
      "Вместо этого ресурс создаёт loader",
      "Форма преобразуется в GET-поиск",
      "Отправка доходит до маршрутизации без совпавшего action и всплывает как ошибка/сбой в стиле 405, а не молча создавая данные",
      "Браузер придумывает action по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "Для целевых POST должны существовать actions; loaders обрабатывают чтения, а не мутации.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Чем fetcher.load отличается от клика по префетченному Link на тот же GET-маршрут?",
    "options": [
      "Они идентичны, включая навигацию",
      "Prefetch по Link никогда не вызывает loaders",
      "fetcher.load всегда запускает целевой action",
      "fetcher.load запрашивает данные loader этого маршрута в fetcher.data без навигации, а переход по Link заменяет страницу и запускает совпавшие loaders"
    ],
    "correctIndex": 3,
    "explanation": "Fetchers отделяют загрузку данных от состояния навигации и замены страницы.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Что происходит с optimistic UI, когда action возвращает ошибки валидации как данные вместо выброса?",
    "options": [
      "Отправка завершается данными action, оптимистичные ожидающие значения очищаются, и подтверждённые данные loader снова ведут UI",
      "Страница попадает в ErrorBoundary для возвратов data с 400",
      "Оптимистичные значения сохраняются, пока пользователь вручную их не очистит",
      "Loaders пропускаются, потому что валидация не пройдена"
    ],
    "correctIndex": 0,
    "explanation": "Возврат ошибок — это обычный результат action, поэтому ожидающее оптимистичное состояние разрешается серверными данными.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Почему корневой ErrorBoundary должен рендерить Meta/Links/Scripts, когда заменяет корневой layout?",
    "options": [
      "Чтобы скрыть статус ошибки от пользователей",
      "Чтобы повторно запустить падающий loader",
      "Чтобы устанавливать cookie сессии на страницах ошибок",
      "Чтобы документы ошибок оставались валидными HTML-страницами со стилями, тегами head и скриптами гидрации, где уместно"
    ],
    "correctIndex": 3,
    "explanation": "Корневая граница — это оболочка документа для ошибок своего поддерева и должна выдавать полную страницу.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Какие записи дескрипторов meta() может возвращать для структурированных данных помимо простых тегов?",
    "options": [
      "Коды статуса HTTP",
      "Записи, описывающие элементы link и script, а также meta-теги для head документа",
      "Определения столбцов базы данных",
      "Только строки og:title"
    ],
    "correctIndex": 1,
    "explanation": "Дескрипторы Meta сопоставляются элементам head, которые фреймворк рендерит через компонент Meta.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Почему подписанные, но незашифрованные данные cookie-сессии вызывают беспокойство о приватности?",
    "options": [
      "Любой, у кого есть cookie, может прочитать её содержимое, хотя не может подделать валидные подписанные данные без секрета",
      "Любой может подделать их без секрета",
      "Подпись шифрует их публичным ключом",
      "Cookies по умолчанию отправляются каждому сайту"
    ],
    "correctIndex": 0,
    "explanation": "Подпись целостности не является конфиденциальностью; секреты и персональные данные принадлежат серверу.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Какие атрибуты cookie наиболее прямо усиливают cookie сессии?",
    "options": [
      "Опускание имени cookie",
      "Установка Domain в публичный суффикс",
      "Большое значение cookie",
      "HttpOnly, Secure (по HTTPS), SameSite и подходящий ограниченный Path, плюс срок действия"
    ],
    "correctIndex": 3,
    "explanation": "Эти атрибуты ограничивают доступ скриптов, подверженность транспорту, кросс-сайтовую отправку и область действия.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Почему проверка пароля использует медленное сравнение с солью и хэшом, а не хранение/сравнение в открытом виде?",
    "options": [
      "Адаптивные хэши с солью сопротивляются офлайн-подбору при утечке базы данных и не раскрывают повторно используемые пароли",
      "Сравнение в открытом виде быстрее, поэтому предпочтительнее",
      "Хэширование полностью убирает необходимость в ограничении частоты логина",
      "Соли хранятся как cookie сессии"
    ],
    "correctIndex": 0,
    "explanation": "Authentication хранит верификаторы, а не пароли, и сравнивает их библиотекой хэширования.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "В чём преимущество потоковой передачи обработчика multipart-загрузки в объектное хранилище вместо буферизации в памяти?",
    "options": [
      "Загрузки в память всегда отклоняются браузерами",
      "Объектное хранилище убирает необходимость в проверках авторизации",
      "Streaming автоматически шифрует файл",
      "Большие файлы не нужно полностью держать в серверной памяти, и они могут сохраняться по мере поступления с ограничением размера во время streaming"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики загрузок могут направлять части в хранилище, соблюдая ограничения, что подходит для больших файлов.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "deployment"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Чем HTTP-кэширование данных loader отличается от свежести loaders в памяти роутера?",
    "options": [
      "Это один и тот же кэш под двумя названиями",
      "HTTP Cache-Control управляет браузерами/общими кэшами, хранящими ответы, а свежесть роутера управляет тем, перезапускают ли клиентские навигации loaders",
      "Свежесть роутера автоматически устанавливает заголовки CDN",
      "HTTP-кэширование перезапускает loaders при каждом попадании"
    ],
    "correctIndex": 1,
    "explanation": "Оба слоя влияют на устаревание, но работают с разными хранилищами и триггерами.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Какой порядок отправки даёт streaming SSR для отложенного раздела?",
    "options": [
      "Streaming отправляет отдельные документы для каждого раздела",
      "Оболочка и разрешённые разделы отправляются первыми, а затем поздние куски заменяют fallback Suspense по мере разрешения promises",
      "Все разделы отправляются вместе только в конце",
      "Отложенные разделы отправляются до head документа"
    ],
    "correctIndex": 1,
    "explanation": "Streaming SSR в React сначала выдаёт fallbacks и правит их по мере поступления отложенных данных.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Как fetch-платформенный адаптер обычно получает привязки окружения в framework mode?",
    "options": [
      "entry.server передаёт env/context платформы в createRequestHandler, который предоставляет его loaders/actions как context",
      "Привязки читаются loaders из localStorage",
      "Значения env рендерятся в meta-теги",
      "Файлы .env собираются в клиентский JS"
    ],
    "correctIndex": 0,
    "explanation": "Значения, предоставленные хостом, проходят через серверный контекст, удерживая секреты вне клиента.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "loaders"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Что вывод перегрузки data() даёт TypeScript в loader?",
    "options": [
      "Валидацию во время выполнения, что статус соответствует полезной нагрузке",
      "Тип возвращённой полезной нагрузки выводится для loaderData, а опции status/headers остаются отдельными от полезной нагрузки",
      "Стирание типа полезной нагрузки до unknown",
      "Автоматическое преобразование полезной нагрузки в тип тела Response"
    ],
    "correctIndex": 1,
    "explanation": "data() сохраняет вывод полезной нагрузки для потребителей, неся опции ответа.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Что различает useNavigation().state во время переходов?",
    "options": [
      "idle в покое, loading, пока выполняются loaders для навигации, и submitting, пока идёт отправка формы/action",
      "Только то, завершил ли документ загрузку",
      "Включено ли восстановление прокрутки",
      "Есть ли на странице какой-нибудь fetcher"
    ],
    "correctIndex": 0,
    "explanation": "Фазы навигации и отправки формы по-разному ведут ожидающий UI.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Почему layout-маршруту нужен стабильный id для useRouteLoaderData от дочерних маршрутов?",
    "options": [
      "Id полностью заменяют params URL",
      "Id маршрутов адресуют данные loader в хранилище роутера, поэтому дочерние маршруты должны ссылаться на фактический id layout",
      "Id генерируются из display name компонентов во время выполнения",
      "Стабильные id позволяют loaders пропускать ревалидацию"
    ],
    "correctIndex": 1,
    "explanation": "Адресация по id избегает неоднозначности, когда у нескольких предков есть loaders.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Какие данные loader выигрывают на клиенте, когда для маршрута существуют и серверный loader, и clientLoader?",
    "options": [
      "Браузер выбирает то, что завершится последним",
      "clientLoader всегда заменяет серверные данные до SSR",
      "Правила фреймворка используют серверные данные loader для SSR/гидрации, если только clientLoader.hydrate не решит загрузить/заменить их на клиенте",
      "Оба автоматически объединяются по полям"
    ],
    "correctIndex": 2,
    "explanation": "clientLoader.hydrate — это явный opt-in на клиентскую загрузку во время гидрации.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Может ли clientLoader выбрасывать перенаправление, которому следует роутер?",
    "options": [
      "Да, клиентские ошибки loader и перенаправления участвуют в той же обработке маршрутизации/ошибок, что и другие навигации",
      "Их нужно перехватывать в window.onerror",
      "Нет, перенаправления работают только от серверных loaders",
      "Перенаправления от clientLoader рендерятся как компоненты"
    ],
    "correctIndex": 0,
    "explanation": "Клиентские loaders выполняются внутри роутера, поэтому выброшенные перенаправления — это сигналы навигации.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Что action, возвращающий полный Response (не data() или redirect()), доставляет fetcher?",
    "options": [
      "Fetcher получает распарсенные/данные тела ответа согласно обработке фреймворка, а POST документа следуют семантике ответа",
      "Полные Responses может получать только ErrorBoundary",
      "Fetchers игнорируют все возвраты не data()",
      "Полные Responses становятся cookie сессии"
    ],
    "correctIndex": 0,
    "explanation": "Actions могут возвращать Responses напрямую; fetchers выводят их данные в fetcher.data.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Какие аргументы помогают shouldRevalidate избежать перезапроса loader для нерелевантного изменения поиска?",
    "options": [
      "Объект props компонента",
      "Содержимое cookie сессии",
      "currentUrl/nextUrl и информация о форме позволяют вернуть false, когда изменение не влияет на входы этого loader",
      "Записи производительности браузера"
    ],
    "correctIndex": 2,
    "explanation": "Контекст об URL и отправках поддерживает выборочную ревалидацию.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Как следует предпочитать неуправляемые поля ввода в framework-формах без библиотеки состояния?",
    "options": [
      "Синхронизировать каждое нажатие клавиши в cookie",
      "Никогда не давать полям ввода атрибуты name",
      "Требовать управляемые поля ввода для всех полей",
      "Позволить DOM держать значения и читать их из FormData в action, при необходимости перерендеривая значения по умолчанию из данных loader/action"
    ],
    "correctIndex": 3,
    "explanation": "Нативное состояние формы плюс парсинг серверным action — это базовая линия progressive enhancement.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Что такое fetcher.data до завершения какой-либо загрузки или отправки?",
    "options": [
      "Пустой объект {}, гарантированный фреймворком",
      "Данные loader текущей страницы по умолчанию",
      "undefined, пока fetcher успешно не получит данные",
      "Объект отправленной FormData"
    ],
    "correctIndex": 2,
    "explanation": "Fetch заполняют fetcher.data только после завершения ответа.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Как оптимистичный список может показать настоящий серверный id ожидающего элемента после успеха?",
    "options": [
      "Ревалидированные данные loader заменяют временный элемент, поэтому ключи/id рендера должны браться из подтверждённых данных после завершения",
      "Оптимистичные элементы навсегда сохраняют временные id",
      "Временный id переписывается в cookie",
      "Сервер принимает временный id как свой первичный ключ"
    ],
    "correctIndex": 0,
    "explanation": "Подтверждение заменяет предварительные идентификаторы сохранёнными из данных loader.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Что рендерится для отложенного раздела, пока его promise ожидается во время streaming SSR?",
    "options": [
      "ErrorBoundary, потому что pending — это ошибка",
      "Пустой документ до гидрации",
      "Снова вся страница родительского loader",
      "Его fallback Suspense в транслируемом HTML с заменой при приходе куска promise"
    ],
    "correctIndex": 3,
    "explanation": "Fallbacks — это заглушки для ожидающего транслируемого содержимого.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "streaming"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Когда листовой маршрут не возвращает meta с title, а его родитель возвращает, какой title выигрывает?",
    "options": [
      "Корневой title всегда переопределяет всех остальных",
      "Title автоматически объединяются",
      "Title родителя остаётся эффективным, потому что meta объединяется вниз по ветке, а лист не добавляет переопределения",
      "Никакой элемент title не выдаётся"
    ],
    "correctIndex": 2,
    "explanation": "Объединение заполняет отсутствующие дескрипторы листа из предков.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Почему результат destroySession нужно отправлять браузеру, а не просто вызывать на сервере?",
    "options": [
      "Заголовок Set-Cookie с истёкшей/очищенной сессией должен дойти до браузера, чтобы удалить/заменить сохранённую cookie сессии",
      "Сервер может отозвать cookie, которую больше никогда не отправляет",
      "Вызов удаляет cookie из хранилища браузера удалённо",
      "destroySession автоматически перенаправляет"
    ],
    "correctIndex": 0,
    "explanation": "Удаление cookie происходит, когда браузер получает истёкший заголовок Set-Cookie в ответе.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Как в createCookie сочетаются parse и serialize?",
    "options": [
      "serialize создаёт значение Set-Cookie для ответов, а parse читает значение обратно из заголовков Cookie запросов",
      "Оба работают только в клиентских компонентах",
      "parse автоматически устанавливает expires",
      "serialize читает запросы, а parse пишет ответы"
    ],
    "correctIndex": 0,
    "explanation": "Пара поддерживает круговой обмен именованной cookie между серверными запросами и ответами.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Почему после входа следует выдавать новый id сессии вместо повторного использования анонимного?",
    "options": [
      "Новые id делают пароли короче",
      "Старые id не могут нести значения userId",
      "Браузеры требуют новую cookie после перенаправления",
      "Свежий аутентифицированный id предотвращает fixation и ограничивает ценность любой cookie до входа, посаженной атакующим"
    ],
    "correctIndex": 3,
    "explanation": "Ротация идентификатора сессии при смене привилегий — стандартная гигиена сессий.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Почему нужно проверять magic bytes или определённое по содержимому в дополнение к объявленному типу загрузки?",
    "options": [
      "Объявленные типы и расширения контролирует атакующий, поэтому проверка содержимого помогает отклонять несоответствующие или опасные файлы",
      "Расширения меняют содержимое файлов",
      "Браузеры всегда врут о типах содержимого",
      "Magic bytes автоматически устанавливают Cache-Control"
    ],
    "correctIndex": 0,
    "explanation": "Серверная валидация не должна доверять одним только клиентским метаданным.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Что ETag/условные запросы добавляют к кэшируемому ответу loader?",
    "options": [
      "Они полностью заменяют Cache-Control",
      "Они шифруют полезную нагрузку loader",
      "Они заставляют loaders повторно выполняться при каждом запросе",
      "Клиенты или кэши могут ревалидироваться с If-None-Match и получать 304, когда представление неизменно"
    ],
    "correctIndex": 3,
    "explanation": "Валидаторы позволяют кэшам дёшево освежать записи без полных полезных нагрузок.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Чем отклонённый отложенный promise внутри <Await> проявляется по сравнению с выбросом loader?",
    "options": [
      "Отложенные отклонения молча проглатываются",
      "До boundaries могут доходить только выбросы loader",
      "Оба рендерит ближайший ErrorBoundary этого поддерева после завершения отклонения",
      "Отклонения становятся перенаправлениями на тот же маршрут"
    ],
    "correctIndex": 2,
    "explanation": "Ошибки streaming по-прежнему участвуют в обработке boundaries.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Что даёт пререндеринг деплою фреймворка для подходящих маршрутов?",
    "options": [
      "Каждый loader затем выполняется только при сборке",
      "Пререндеренные страницы не могут гидратироваться",
      "Пререндеринг убирает необходимость в адаптерах",
      "Собранный HTML для известных путей можно раздавать статично/быстро, а маршруты с данными по-прежнему обрабатываются динамически, как сконфигурировано"
    ],
    "correctIndex": 3,
    "explanation": "Пререндеренные оболочки/страницы обменивают рендеринг во время выполнения на предсобранный вывод, где уместно.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Почему href() предпочтительнее URL из шаблонных строк для внутренних ссылок?",
    "options": [
      "Шаблонные строки всегда ломают якоря",
      "href() устанавливает cookie сессии",
      "Типизированные хелперы маршрутов проверяют имена маршрутов/params по конфигурации и согласованно кодируют params",
      "href() запрашивает данные перед навигацией"
    ],
    "correctIndex": 2,
    "explanation": "Хелперы с учётом маршрутов уменьшают опечатки и несоответствующие params в ссылках.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "navigation"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Какой код должен оставаться вне компонента маршрута, импортируемого клиентскими бандлами?",
    "options": [
      "Обычные utility-функции без серверных зависимостей",
      "Импорты только типов",
      "Модули только для сервера, например клиенты базы данных и секреты, которым место в loaders/actions/entry server code",
      "JSX-элементы"
    ],
    "correctIndex": 2,
    "explanation": "Всё, достижимое из графа клиентских компонентов, может быть собрано для браузера.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Как серверные переменные окружения остаются секретными в framework mode?",
    "options": [
      "Meta-теги несут их к гидрации",
      "Loaders выполняются в браузере с вырезанным env",
      "Они читаются в серверных entry/loaders/actions, а клиентские бандлы получают только явно сериализованные публичные значения",
      "Они скрываются переименованием в клиентском раскрытии конфигурации Vite"
    ],
    "correctIndex": 2,
    "explanation": "Граница — это контекст серверного выполнения; клиентский код не должен импортировать модули с секретами.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Как можно уменьшить дублирующие повторы мутаций помимо отключения кнопки отправки?",
    "options": [
      "Серверные actions должны быть идемпотентными или защищёнными уникальностью, потому что отключённые кнопки не останавливают повторы, двойные клики во вкладках или вредоносные повторные отправки",
      "Loaders автоматически дедуплицируют POST fetch",
      "Отключение кнопки гарантирует ровно один POST навсегда",
      "Cookies предотвращают дублирующие отправки"
    ],
    "correctIndex": 0,
    "explanation": "Отключение на клиенте — это полировка UX; корректность требует серверных проверок идемпотентности/уникальности.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Запускает ли GET-загрузка fetcher обычно ревалидацию loader текущей страницы?",
    "options": [
      "Только fetcher.load на текущий маршрут осуществляет навигацию",
      "Каждый fetcher.load ревалидирует все совпавшие loaders",
      "Нет, загрузка данных в fetcher.data сама по себе не ревалидирует loaders текущей страницы; ревалидацию ведут мутации (результаты action)",
      "Загрузки всегда очищают actionData"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.load — это чтение в изолированное состояние fetcher, в отличие от завершения POST action.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Какая стратегия ключей подходит оптимистичным элементам до присвоения сервером id?",
    "options": [
      "Использовать индекс массива навсегда как id",
      "Использовать отправленный текст title как единственный ключ",
      "Попросить серверный action принять URL hash",
      "Использовать стабильный временный клиентский id (например, случайный UUID) для ожидающей строки, затем заменить на серверный id после ревалидации"
    ],
    "correctIndex": 3,
    "explanation": "Временные id идентифицируют предварительные строки, пока подтверждённые данные их не заменят.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Чем isRouteErrorResponse отличается от проверки error instanceof Error в boundary?",
    "options": [
      "Обе проверки идентичны во всех случаях",
      "Route errors — это выброшенные Responses со статусом/данными, а неожиданные Errors — обычные объекты Error; хелпер сужает первые",
      "Route errors никогда не доходят до boundaries",
      "instanceof Error также совпадает с выброшенными Responses"
    ],
    "correctIndex": 1,
    "explanation": "Boundaries по-разному ветвятся для HTTP-ответов и неожиданных исключений.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Используют ли resource-маршруты экспорт headers() документа, чтобы устанавливать заголовки своего ответа?",
    "options": [
      "Resource-маршруты возвращают собственный Response, поэтому их заголовки берутся из этого ответа, а не из объединения документа",
      "headers() может переопределить Content-Type loader ресурса",
      "Resource-маршруты рендерят корневой layout",
      "Resource-маршруты наследуют все meta-теги документа"
    ],
    "correctIndex": 0,
    "explanation": "Маршруты без UI обходят рендеринг документа и напрямую контролируют свои ответы.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Какое ограничение размера действует на данные сессии в cookie?",
    "options": [
      "Cookie-сессии могут надёжно хранить мегабайты",
      "Браузеры ограничивают cookies примерно 4 KB каждой, поэтому специалисты держат cookie-сессии небольшими и выносят большее состояние в серверное хранилище",
      "Серверы могут устанавливать cookies больше, чем принимает браузер",
      "Подписанные cookies сжимаются до неограниченного размера"
    ],
    "correctIndex": 1,
    "explanation": "Ёмкость cookie делает серверные хранилища сессий предпочтительнее для объёмного состояния.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Какая валидация всё ещё требуется после проверки размера и объявленного типа загрузки?",
    "options": [
      "Никакая, фреймворк санитаризирует все файлы",
      "Авторизация на загрузку, безопасное хранение/отдача (content disposition/type) и обработка повреждённых multipart-тел",
      "Только установка флага cookie",
      "Только переименование файла на диске"
    ],
    "correctIndex": 1,
    "explanation": "Безопасность загрузок — это задача на уровне action помимо принятия тела.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Чем stale-while-revalidate отличается от обычного истечения max-age?",
    "options": [
      "SWR применяется только к cookies",
      "SWR отключает фоновую ревалидацию",
      "SWR продлевает max-age, отдавая свежие данные навсегда",
      "После max-age кэши могут отдавать устаревшее содержимое в окне SWR, асинхронно ревалидируясь вместо блокировки на origin"
    ],
    "correctIndex": 3,
    "explanation": "SWR обменивает ограниченное окно устаревания на задержку.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Что генерация +types даёт на этапе сборки помимо подсказок редактора?",
    "options": [
      "Проверка типов во время сборки может упасть на устаревших/несоответствующих контрактах маршрутов, рано перехватывая интеграционные ошибки",
      "Типы загружают файлы быстрее",
      "Типы устанавливают HTTP-заголовки",
      "Сгенерированные типы выполняются как валидаторы времени выполнения в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Typegen сохраняет контракты времени компиляции согласованными через проверки CI/сборки.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "deployment"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Дано route(\"*\", \"not-found.tsx\") и посещение /nowhere/deep, params[\"*\"] в loader catch-all — это что?",
    "options": [
      "undefined, потому что у catch-all нет params",
      "\"nowhere/deep\"",
      "\"*\" буквально, потому что splat захватывает шаблон",
      "\"/nowhere/deep\" с ведущим слэшем"
    ],
    "correctIndex": 1,
    "explanation": "Корневой splat захватывает весь несопоставленный остаток после ведущего слэша.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Дано <NavLink to=\"/\" end className={({isActive})=>isActive?\"home-on\":\"\"}> при /invoices, какой класс применяется?",
    "options": [
      "Pending-класс от loader",
      "Пустая строка, потому что end ограничивает корневую ссылку точными совпадениями",
      "home-on, потому что / префиксно совпадает со всем",
      "home-on только после завершения prefetch"
    ],
    "correctIndex": 1,
    "explanation": "end делает активное сопоставление точным, поэтому корневая ссылка неактивна вне /.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Дано action: const fd = await request.formData(); const first = fd.get(\"owner\"); return { first }; с отправленным owner=Ada, данные action у fetcher/страницы показывают что?",
    "options": [
      "File с именем Ada",
      "{ first: undefined }, потому что actions не могут возвращать fetcher голые объекты",
      "{ first: [\"Ada\"] } как массив от get",
      "{ first: \"Ada\" }"
    ],
    "correctIndex": 3,
    "explanation": "get возвращает первое строковое значение для текстового поля.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Дано shouldRevalidate({ currentUrl, nextUrl }) { return currentUrl.pathname !== nextUrl.pathname; } и клик по Link на тот же pathname с новым hash, loaders делают что?",
    "options": [
      "Они выполняются только в серверной точке входа",
      "Они не ревалидируются, потому что pathname не изменился",
      "Они всегда ревалидируются при любом изменении URL",
      "Они уходят и возвращаются, чтобы форсировать повторный запуск"
    ],
    "correctIndex": 1,
    "explanation": "Сравнение pathname позволяет loaders пропускать изменения hash/search только у той же страницы, от которых они не зависят.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "navigation"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Дано <Form method=\"get\" action=\"/find\"><input name=\"tag\" value=\"a b\"/><input name=\"tag\" value=\"c#d\"/></Form>, отправленный query содержит что?",
    "options": [
      "Только одно значение tag, потому что имена дедуплицируются",
      "tag=a+b&tag=c%23d, повторяющиеся ключи с URL-кодированием",
      "JSON во фрагменте URL",
      "Путь /find/a b/c#d"
    ],
    "correctIndex": 1,
    "explanation": "GET-формы кодируют повторяющиеся поля как повторяющиеся ключи query с надлежащим кодированием.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Дано код fetcher: {fetcher.state===\"submitting\" ? <p>Sending {String(fetcher.formData?.get(\"email\"))}</p> : <p>Send</p>} во время отправки с email=a@b.c, что показывается?",
    "options": [
      "\"Sending a@b.c\" из fetcher.formData в полёте",
      "\"Sending undefined\", потому что formData существует только после idle",
      "Предыдущий email из fetcher.data",
      "Email loader страницы"
    ],
    "correctIndex": 0,
    "explanation": "fetcher.formData раскрывает значения ожидающей отправки во время submitting.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Дано delete-мутация: if (fetcher.state===\"submitting\" && fetcher.formData?.get(\"id\")===\"3\") hide row 3, и action вместо этого возвращает данные валидации с 400, после idle строка делает что?",
    "options": [
      "Удаляется по содержимому fetcher.formData",
      "Перенаправляется на страницу ошибки",
      "Появляется снова, потому что неудавшаяся валидация завершается подтверждёнными данными loader",
      "Остаётся скрытой, потому что оптимистичные удаления локально постоянны"
    ],
    "correctIndex": 2,
    "explanation": "Когда fetcher.formData очищается при завершении, скрытыми остаются только подтверждённые сервером удаления.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Дано ErrorBoundary: if (isRouteErrorResponse(error)) return <p>{error.status} {error.data?.message ?? error.statusText}</p>; и выброшенный data({message:\"Quota\"},{status:429}), вывод — что?",
    "options": [
      "\"400 Quota\" из статуса по умолчанию",
      "Только \"429 Too Many Requests\", потому что данные скрыты",
      "Пустая страница, потому что полезные нагрузки data выбрасываются в boundaries",
      "\"429 Quota\""
    ],
    "correctIndex": 3,
    "explanation": "Boundary читает и статус, и выброшенную полезную нагрузку данных.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Дано ErrorBoundary в root.tsx рендерит <html><head><Meta/><Links/></head><body><Outlet/><Scripts/></body></html> (заменяя падающий корень), выброс корневого loader даёт что?",
    "options": [
      "Только абзац boundary без структуры документа",
      "Всегда нативная страница ошибок браузера",
      "Обычный корневой layout с неудавшимися данными loader",
      "Полную ошибочную оболочку документа с ресурсами head и скриптами плюс содержимое boundary"
    ],
    "correctIndex": 3,
    "explanation": "Полная корневая оболочка boundary сохраняет валидность документов ошибок.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Дано код loader, возвращающий new Response(JSON.stringify({ok:true}), { headers: { \"Content-Type\": \"application/json\" } }) из loader UI-маршрута, useLoaderData получает что?",
    "options": [
      "Объект Response, для которого компонент должен вызвать .json()",
      "undefined, потому что UI loaders не могут возвращать Responses",
      "Распарсенное JSON-значение { ok: true } как данные loader, а не сырой объект Response",
      "Только строку заголовка"
    ],
    "correctIndex": 2,
    "explanation": "Фреймворк парсит ответы с данными для loaders UI-маршрутов в loaderData.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Дано action возвращает redirect(\"https://example.com/done\") для внешнего назначения через обычный POST Form, что происходит?",
    "options": [
      "Fetchers всегда получают его неизменённым как данные action",
      "Браузер отправляется на внешний URL как результат перенаправления/навигации документа",
      "Он трактуется как внутренний маршрут и даёт 404 в дереве маршрутов",
      "URL сохраняется в cookie сессии"
    ],
    "correctIndex": 1,
    "explanation": "Внешние перенаправления покидают контекст маршрутизации приложения подобно потокам в стиле redirectDocument.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Дано входы checkout toppings=a, toppings=b через checkboxes, fd.getAll(\"toppings\") в action — это что?",
    "options": [
      "\"ab\" в конкатенации",
      "\"a\" только, потому что checkboxes перезаписывают",
      "[\"a\", \"b\"]",
      "Запись File для каждого checkbox"
    ],
    "correctIndex": 2,
    "explanation": "Отмеченные checkboxes с одним именем собираются через getAll.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Дано код params: const id = params[\"*\"]; для ссылки /files/report.pdf при files/*, id равен чему?",
    "options": [
      "1, распарсенное из имени файла",
      "\"report.pdf\"",
      "\"files/report.pdf\"",
      "undefined на splat-маршрутах"
    ],
    "correctIndex": 1,
    "explanation": "Остаток splat исключает статический префикс.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Дано <Link to=\".\" relative=\"path\"> при /teams/7/members, куда оно разрешается?",
    "options": [
      "Всегда в корневой маршрут \"/\"",
      "Во внешний URL из splat-параметра",
      "В родителя текущей иерархии маршрутов независимо от сегментов URL",
      "/teams/7, родительский каталог текущего пути URL"
    ],
    "correctIndex": 3,
    "explanation": "Сегменты \".\" относительно пути разрешаются по сегментам пути URL, поэтому \".\" отбрасывает последний сегмент.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Дано useSearchParams при /search?q=hats&page=2 с setSearchParams({ q: \"boots\" }), что происходит с page?",
    "options": [
      "page остаётся 2, потому что params автоматически объединяются",
      "Навигация блокируется useBlocker",
      "page удаляется, потому что новый объект params заменяет query string",
      "Loader автоматически повторно выполняется дважды"
    ],
    "correctIndex": 2,
    "explanation": "setSearchParams заменяет полную search string предоставленными значениями.",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Дано loader запрашивает внутренний API-маршрут с fetch(`${origin}/api/me`, { headers: { cookie: request.headers.get(\"cookie\") ?? \"\" } }), зачем пересылать cookie?",
    "options": [
      "Чтобы установить Cache-Control ответа",
      "Чтобы внутренний запрос был аутентифицирован как тот же пользователь вместо анонимного вызова",
      "Чтобы сделать API-маршрут resource-маршрутом",
      "Чтобы обойти ревалидацию loader"
    ],
    "correctIndex": 1,
    "explanation": "Внутренним вызовам, нуждающимся в личности, нужно явно распространять учётные данные.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "authentication"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Дано код валидации action: const email = String(fd.get(\"email\")); if (!email.includes(\"@\")) return data({email:\"Invalid\"},{status:400}); с email=x, actionData.email компонента равен чему?",
    "options": [
      "\"Invalid\"",
      "undefined, потому что ответы 400 уходят в ErrorBoundary",
      "\"x\", отражённый из поля ввода",
      "statusText выброшенного Response"
    ],
    "correctIndex": 0,
    "explanation": "Возвращённые полезные нагрузки валидации видны как данные action.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Дано const revalidator = useRevalidator(); revalidator.revalidate() после того, как внешний webhook изменил данные, каков правильный источник истины после этого?",
    "options": [
      "Устаревшие данные loader, сохранённые от первой загрузки",
      "FormData последней отправки",
      "Свежие данные совпавших loaders, полученные при ревалидации",
      "Полезная нагрузка webhook, отправленная в fetcher.data"
    ],
    "correctIndex": 2,
    "explanation": "Ручная ревалидация перезапрашивает loaders, чтобы UI отражал внешние изменения.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Дано fetcher отправляет, пока его состояние loading (ревалидация предыдущего POST), начало другой отправки на том же fetcher делает что?",
    "options": [
      "Навигирует всю страницу на маршрут action",
      "Начинает новую отправку на этом fetcher, соответственно меняя его состояние и замещая предыдущую ожидающую работу",
      "Выбрасывает ошибку, потому что fetchers блокируются во время loading",
      "Объединяет обе отправки в один FormData"
    ],
    "correctIndex": 1,
    "explanation": "Один fetcher обрабатывает одну активную операцию за раз, и новая отправка занимает этот fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Дано <Form method=\"post\" onSubmit={(e)=>{e.preventDefault();}}><button>Save</button></Form> без другого кода обработчика, клик Save делает что?",
    "options": [
      "Происходит GET-навигация на тот же URL",
      "Ничего не отправляется: отправка по умолчанию предотвращена, и action не выполняется",
      "Браузер показывает только нативный попап валидации",
      "Action маршрута всё равно выполняется, потому что Forms игнорируют preventDefault"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault останавливает отправку фреймворка/нативную, если код сам не выполняет отправку.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Дано loader дочернего маршрута, чей родитель уже совпал с :teamId=7, params дочернего включают для teamId что?",
    "options": [
      "undefined до монтирования родительского компонента",
      "Только локальные params дочернего маршрута; предки скрыты",
      "teamId как число 7",
      "teamId \"7\", объединённый из родительского сегмента, плюс собственные params дочернего маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Params loader объединяют полный совпавший путь для листового маршрута.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Дано объединение meta, где дочерний возвращает [{ name: \"description\", content: \"Shoes\" }], а родитель тоже возвращает description, отрендеренный description — что?",
    "options": [
      "Никакого description, потому что дубли невалидны",
      "Оба тега description рендерятся всегда",
      "Выигрывает description дочернего маршрута \"Shoes\"",
      "Description родителя выигрывает всегда"
    ],
    "correctIndex": 2,
    "explanation": "Более глубокие дескрипторы meta переопределяют предков для того же name/property.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Дано экспорт headers: return { \"Cache-Control\": \"public, max-age=60\", \"X-Frame-Options\": \"DENY\" } на resource-маршруте, возвращающем собственные заголовки Response, какие заголовки управляют ответом ресурса?",
    "options": [
      "Оба набора объединяются в гарантированное объединение",
      "Собственные заголовки Response loader ресурса, а не объединение headers() документа",
      "Результат headers() заменяет Content-Type ответа",
      "DENY добавляется в тело ресурса"
    ],
    "correctIndex": 1,
    "explanation": "Ответы ресурсов обходят рендеринг документа и владеют своими заголовками.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Дано streaming-код с <Await resolve={data.a}> и <Await resolve={data.b}> в отдельных границах Suspense, где b медленный, раздел a делает что?",
    "options": [
      "Появляется, как только разрешится a, пока b по-прежнему показывает свой fallback",
      "Показывает fallback b в обеих границах",
      "Выбрасывает ошибку до ближайшего ErrorBoundary",
      "Ждёт b, потому что один loader блокирует все Await"
    ],
    "correctIndex": 0,
    "explanation": "Каждая граница транслируется независимо.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Дано: const res = await fetch(url, {headers:{Accept:\"application/json\"}}); return res.json(); в loader, компонент получает значение какого типа?",
    "options": [
      "Объект fetch Response для чтения позже",
      "Всегда строку сырого JSON-текста",
      "undefined, потому что loaders не могут ожидать fetch",
      "Распарсенное JSON-значение как данные loader"
    ],
    "correctIndex": 3,
    "explanation": "Loaders обычно возвращают сериализуемые распарсенные данные для компонентов.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Дано серверная точка входа: const handler = createRequestHandler(build, process.env.NODE_ENV); export default handler; для Node-адаптера, env/режим влияют на что?",
    "options": [
      "Значение секрета сессии",
      "Какие маршруты существуют в дереве маршрутов",
      "Поведение runtime фреймворка, например детали ошибок разработки против продакшен-обработки",
      "Цветовую схему браузера"
    ],
    "correctIndex": 2,
    "explanation": "Режим выбирает поведение разработки/продакшена в размещённом обработчике фреймворка.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Дано TypeScript: function Page({ loaderData }: Route.ComponentProps) { return <p>{loaderData?.user?.name ?? \"Guest\"}</p>; } при loader, возвращающем { user: null }, вывод — что?",
    "options": [
      "Пустой объект пользователя, отрендеренный как [object Object]",
      "Аварийное завершение во время выполнения при доступе к .name у null",
      "\"Guest\", потому что optional chaining обрабатывает nullable user",
      "Только ошибка типов при корректном выводе во время выполнения \"Guest\""
    ],
    "correctIndex": 2,
    "explanation": "Optional chaining плюс fallback безопасно рендерят для nullable выведенных форм.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Дано action: const fd = await request.formData(); for (const [k,v] of fd.entries()) log(k, typeof v); с текстом a=1 и файлом f, логи — что?",
    "options": [
      "a/string затем f/File (object), в порядке записей",
      "f/File затем a/string по сортировке по ключу",
      "Только f, потому что текстовые поля пропускаются",
      "Оба как строки, потому что FormData превращает файлы в строки при чтении"
    ],
    "correctIndex": 0,
    "explanation": "Записи сохраняют порядок отправки и типы значений.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Дано fetcher POST на /other, возвращающий data({saved:true}), useActionData текущей страницы (тот же компонент маршрута) получает от этого fetcher что?",
    "options": [
      "Рендер ErrorBoundary",
      "Автоматически данные loader другого маршрута",
      "Неопределённые данные action от action другого маршрута; saved находится в fetcher.data, а не в useActionData страницы",
      "{saved:true}, потому что все данные action глобальны для страницы"
    ],
    "correctIndex": 2,
    "explanation": "useActionData ограничен маршрутом; результаты fetcher остаются на fetcher.",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Дано navigation.formData?.get(\"title\"), используемый для рендера превью, пока POST Form для создания поста отправляется, после подтверждения сервером и ревалидации список показывает что?",
    "options": [
      "Ничего, потому что очистка formData удаляет элементы loader",
      "Title, сохранённый в cookie сессии",
      "Превью навсегда с ключом по отправленному title",
      "Сохранённый пост из данных loader, заменяющий предварительное превью"
    ],
    "correctIndex": 3,
    "explanation": "Подтверждённые данные loader замещают предварительные navigation.formData.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Дано выброшенный Response 503 в loader с ErrorBoundary, рендерящим error.statusText, когда полезной нагрузки данных нет, вывод — что?",
    "options": [
      "Трассировка стека от фреймворка",
      "Компонент маршрута с пустым loaderData",
      "503 со своим status text (например, Service Unavailable) и без сообщения полезной нагрузки",
      "Автоматическое перенаправление на /503"
    ],
    "correctIndex": 2,
    "explanation": "Boundaries откатываются к statusText, когда у выброшенных данных нет полезной нагрузки.",
    "docUrl": "https://reactrouter.com/how-to/error-boundary",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Дано meta() возвращает [{ title: \"Blog\" }, { property: \"og:title\", content: \"Blog\" }] и <Meta/> в корне, head содержит что?",
    "options": [
      "Элемент title и meta-свойство og:title для документа",
      "Только скрипт JSON-LD",
      "Только title, потому что записи og игнорируются",
      "HTTP-заголовки вместо тегов head"
    ],
    "correctIndex": 0,
    "explanation": "Дескрипторы Meta рендерят соответствующие элементы head, включая свойства Open Graph.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Дано loader возвращает data(rows, { headers: { \"Cache-Control\": \"public, max-age=0, must-revalidate\" } }), пересылаемый headers(), кэш при повторном использовании должен делать что?",
    "options": [
      "Никогда не сохранять его, потому что max-age=0 полностью запрещает хранение во всех кэшах",
      "Добавить cookie сессии к закэшированной записи",
      "Отдавать его устаревшим бесконечно в течение часа",
      "Ревалидироваться с origin перед отдачей сохранённого ответа"
    ],
    "correctIndex": 3,
    "explanation": "must-revalidate с max-age 0 заставляет ревалидироваться перед повторным использованием после сохранения/истечения.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Дано два компонента <Await> оба внутри одной границы Suspense (одно быстрое поле, одно медленное поле в той же границе), медленное поле задерживает что?",
    "options": [
      "Ничего, потому что Suspense автоматически по полям",
      "Meta-теги head документа",
      "Только медленное поле, сохраняя быстрое соседнее на месте",
      "Содержимое всей границы до разрешения обоих"
    ],
    "correctIndex": 3,
    "explanation": "Общая граница Suspense появляется вместе, в отличие от отдельных границ.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Дано: return redirect(\"/files/9\", { headers: { \"Set-Cookie\": await commitSession(s) } }); после загрузки, loader /files/9 читает личность из чего?",
    "options": [
      "Записи formData с файлом",
      "Байтов загруженного файла",
      "Флага localStorage, установленного action",
      "Cookie сессии, только что установленной и отправленной с запросом следования перенаправлению"
    ],
    "correctIndex": 3,
    "explanation": "Зафиксированные cookie сессии путешествуют с навигацией перенаправления.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "sessions",
      "file-uploads"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Дано createCookie(\"theme\", { path: \"/\" }), распарсенная из запроса без этой cookie, parse возвращает что?",
    "options": [
      "undefined (значение по умолчанию при отсутствии) для именованной cookie",
      "Гарантированную пустую строку \"\"",
      "Тема браузера по умолчанию",
      "Ошибка, выброшенная в ErrorBoundary"
    ],
    "correctIndex": 0,
    "explanation": "Отсутствующие cookie парсятся в undefined, если не сконфигурировано значение по умолчанию.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Дано loader дашборда: const user = await getUser(request); if (!user) throw redirect(\"/login\"); с валидной cookie сессии рендерится что?",
    "options": [
      "Закэшированный дашборд другого пользователя",
      "Всегда страница логина, потому что защита игнорирует сессии",
      "Страница ErrorBoundary с 401",
      "Компонент дашборда с его данными loader для этого пользователя"
    ],
    "correctIndex": 3,
    "explanation": "Валидная сессия проходит защиту, и данные loader рендерятся как обычно.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Дано обработка загрузки: const files = fd.getAll(\"docs\").filter(v=>v instanceof File); при одном файле и одном пустом файловом поле, files содержит что?",
    "options": [
      "Строковую запись для пустого поля, включённую фильтром",
      "Никаких записей, потому что getAll исключает файлы",
      "Только настоящую запись File (длиной 1)",
      "Обе записи, потому что пустые поля — это File размера 0 с именем empty"
    ],
    "correctIndex": 2,
    "explanation": "Пустые файловые поля дают строковые/пустые записи, которые фильтр instanceof File удаляет.",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Дано fetch-экспорт в стиле Cloudflare, возвращающий handler(request, { env, ctx }) из сборки фреймворка, loaders получают доступ к привязкам env через что?",
    "options": [
      "Клиентские секреты import.meta.env",
      "Серверный контекст, переданный кодом entry.server/адаптора",
      "Meta-теги документа",
      "Полезную нагрузку cookie сессии"
    ],
    "correctIndex": 1,
    "explanation": "Env платформы — это серверный контекст, а не данные, раскрытые клиенту.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "typescript"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Дано возврат loader выведен как { count: number } и код компонента loaderData.count.toFixed(1), где loader возвращает count 3, рендер показывает что?",
    "options": [
      "\"3.0\" от Number.prototype.toFixed",
      "Ошибку типов во время выполнения и отсутствие вывода",
      "\"3\", потому что числа превращаются в строки без дробной части",
      "NaN, потому что числа loader становятся строками"
    ],
    "correctIndex": 0,
    "explanation": "Типизированные числовые данные loader сохраняют поведение number во время выполнения.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Дано useParams() в компоненте под маршрутом teams/:teamId/members/:memberId при /teams/7/members/3, он возвращает что?",
    "options": [
      "Только { memberId: \"3\" } для листового маршрута",
      "{ teamId: \"7\", memberId: \"3\" }",
      "Автоматически числовые params {teamId:7,memberId:3}",
      "Splat \"*\" для вложенных маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "useParams объединяет все совпавшие динамические сегменты в ветке.",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Дано action использует throw redirect(\"/done\") после fetcher POST, отправка fetcher завершается чем?",
    "options": [
      "Текущий компонент рендерит ErrorBoundary",
      "Роутер следует перенаправлению для потока fetcher/навигации, а не заполняет fetcher.data полезной нагрузкой страницы",
      "POST автоматически повторяется как GET на /done во всех случаях без обработки роутером",
      "fetcher.data становится строкой \"/done\""
    ],
    "correctIndex": 1,
    "explanation": "Выброшенные перенаправления — это управляющие потоки, обрабатываемые роутером, включая отправки.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Дано shouldRevalidate({ formMethod }) { return formMethod === \"post\"; } после обычной навигации по Link (без формы), loaders делают что?",
    "options": [
      "Они блокируются useBlocker",
      "Они ревалидируются, потому что каждая навигация — это post",
      "Они не ревалидируются только по этому правилу для навигации по ссылке",
      "Они выполняются только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "formMethod различает проверки ревалидации, вызванные мутацией, и вызванные навигацией.",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "forms"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Дано <Form encType=\"application/x-www-form-urlencoded\"><input type=\"file\" name=\"doc\"></Form>, fd.get(\"doc\") в action для выбранного файла — это что?",
    "options": [
      "Строка имени файла (не байты файла), потому что urlencoded-формы не несут содержимое файлов",
      "File с полными байтами, потому что браузеры обновляют кодирование",
      "undefined, потому что файловые поля вырезаются",
      "Строка Blob URL, пригодная для использования на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Содержимое файлов требует multipart-кодирования; urlencoded отправляет только имя файла.",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "forms",
      "file-uploads"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Дано оптимистичное удаление через fetcher, где action успешен, но ревалидация всё ещё loading (fetcher.state===\"loading\"), состояние строки — что?",
    "options": [
      "Показана с id из fetcher.formData как её ключ",
      "Навсегда удалена fetcher из данных loader",
      "Немедленно восстановлена, потому что loading означает сбой",
      "По-прежнему оптимистично скрыта/ожидает до idle с подтверждёнными данными loader"
    ],
    "correctIndex": 3,
    "explanation": "Оптимистичное удаление сохраняется сквозь фазу ревалидации, пока не завершатся подтверждённые данные.",
    "docUrl": "https://reactrouter.com/start/framework/pending-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Дано headers({ loaderHeaders, actionHeaders }) возвращает actionHeaders, когда они присутствуют, после того как POST action установил X-Action: save, заголовок документа содержит что?",
    "options": [
      "Только заголовки loader, потому что actions не могут устанавливать заголовки документа",
      "Заголовок X-Action action, пересланный через экспорт headers",
      "Поле формы title как заголовок",
      "Set-Cookie автоматически"
    ],
    "correctIndex": 1,
    "explanation": "Заголовки action доступны экспорту headers для объединения.",
    "docUrl": "https://reactrouter.com/start/framework/route-module",
    "topics": [
      "meta-and-headers",
      "actions"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Дано cookie сессии с SameSite=Strict отправляется при кросс-сайтовой навигации top-level GET по ссылке с другого сайта, cookie делает что?",
    "options": [
      "Отправляется, потому что Strict разрешает top-level GET, как Lax",
      "Дублируется браузером для каждого сайта",
      "Не отправляется при этой кросс-сайтовой навигации, поэтому приложение видит анонимную сессию",
      "Отправляется только если навигация — это POST"
    ],
    "correctIndex": 2,
    "explanation": "Strict полностью удерживает cookies при кросс-сайтовых запросах, в отличие от исключения Lax для top-level GET.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Дано код логина: const from = new URL(request.url).searchParams.get(\"from\") ?? \"/dashboard\"; return redirect(from); после отправки с /login?from=/settings, куда попадает пользователь?",
    "options": [
      "Сохранённый путь cookie сессии",
      "Значение заголовка referer автоматически",
      "/settings, взятый из query URL запроса login action",
      "Всегда /dashboard, потому что from игнорируется redirect()"
    ],
    "correctIndex": 2,
    "explanation": "Сохранение целевого назначения в URL логина позволяет action перенаправить обратно после аутентификации.",
    "docUrl": "https://reactrouter.com/how-to/security",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Дано публичный ассет, на который ссылается route-relative хелпер href для деплоя в подпуть, сгенерированный URL укоренён где?",
    "options": [
      "В корне CDN вообще без префикса пути",
      "Согласно сконфигурированным правилам route/base для деплоя, удерживая ссылку под путём приложения",
      "В URL data:",
      "Всегда в корне домена независимо от base"
    ],
    "correctIndex": 1,
    "explanation": "Собранные ссылки уважают сконфигурированный base/префикс маршрутизации приложения.",
    "docUrl": "https://reactrouter.com/start/framework/deploying",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Дано типизация Route.ActionArgs: export async function action({ request, params }: Route.ActionArgs) { const id = params.id; ... } для posts/:id, params.id типизируется как что?",
    "options": [
      "number, распарсенный фреймворком",
      "unknown, требующий приведения во всех случаях",
      "string из сгенерированного типа params маршрута",
      "undefined, потому что ActionArgs опускает params"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированный ActionArgs типизирует params из шаблона маршрута как строки.",
    "docUrl": "https://reactrouter.com/how-to/route-module-type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  }
];
