// Remix questions (ru), from the standalone question bank.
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "question": "Какие атрибуты cookie усиливают сессионные cookie?",
    "options": [
      "Читаемость JavaScript по дизайну",
      "HttpOnly, Secure на HTTPS, SameSite и подходящие Path и срок истечения",
      "Атрибуты не нужны",
      "Domain, установленный для каждого сайта"
    ],
    "correctIndex": 1,
    "explanation": "HttpOnly блокирует кражу через JS, Secure требует HTTPS, SameSite ограничивает cross-site отправку.",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "question": "Чем поведение сессионной cookie SameSite=Lax отличается от Strict?",
    "options": [
      "Lax отключает cookie",
      "Strict разрешает доступ из JS",
      "Различий нет",
      "Lax всё равно отправляет cookie при навигациях top-level GET; Strict удерживает их при cross-site запросах"
    ],
    "correctIndex": 3,
    "explanation": "Уровень SameSite настраивает баланс удобства и подверженности cross-site запросам.",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "question": "Дано отдача ассетов по подпути проекта с base ./ в конфиге Vite, собранные теги ассетов ссылаются на URL какого вида?",
    "options": [
      "Абсолютные корневые URL, которые ломаются под подпутями",
      "Только URL CDN",
      "URL loader маршрутов",
      "Относительные URL ассетов, которые разрешаются под отдаваемым подпутем"
    ],
    "correctIndex": 3,
    "explanation": "Относительные базы сохраняют загрузку ассетов сайта-проекта из вложенных путей.",
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/start/framework/meta",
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
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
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
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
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
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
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
    "docUrl": "https://reactrouter.com/how-to/authentication",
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
    "docUrl": "https://reactrouter.com/start/framework/deployment",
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
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "deployment"
    ]
  }
];
