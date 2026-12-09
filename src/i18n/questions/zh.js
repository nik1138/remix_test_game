// Remix questions (zh), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "在 React Router 框架模式（Remix 的继任者）中，核心思想是什么？",
    "options": [
      "路由只是构建时生成的静态 HTML 文件",
      "每个界面都必须在浏览器中使用 useEffect 自己获取数据",
      "路由模块定义 loaders、actions 和 UI，由框架处理服务端渲染、数据加载和变更",
      "路由完全由手写的服务器处理"
    ],
    "correctIndex": 2,
    "explanation": "框架模式的路由在文档请求以及客户端导航时在服务器上运行 loaders，actions 负责变更，而 React 组件负责渲染 UI。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "在 React Router 框架模式中，路由树通常在哪里声明？",
    "options": [
      "在 package.json 的 routes 键下",
      "在 routes 配置文件中，例如 app/routes.ts，使用 route() 和 index() 等辅助函数",
      "在根组件中用硬编码的 JSX 链接数组声明",
      "在运行时读取的数据库表中声明"
    ],
    "correctIndex": 1,
    "explanation": "routes 配置会导出一个用 route、index、layout 和 prefix 等辅助函数构建的 RouteConfig，框架据此构建路由树。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "route-modules"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "routes 配置中的 route() 辅助函数有什么作用？",
    "options": [
      "为给定路径创建数据库迁移",
      "只编译出一个 TypeScript 类型",
      "取代路由模块文件的需要",
      "注册一条路由，包含 URL 路径、路由模块文件以及可选的子路由"
    ],
    "correctIndex": 3,
    "explanation": "route(path, file, children) 将 URL 模式映射到一个模块；children 表示在其下嵌套路由。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "一条路由怎样才算 index 路由？",
    "options": [
      "它是配置中按字母排序的第一条路由",
      "它没有自己的路径，当父级路径精确匹配时才渲染",
      "它总是重定向到首页",
      "它的路径以 /index 结尾"
    ],
    "correctIndex": 1,
    "explanation": "使用 index(file) 添加的 index 路由仅在父级 URL 精确匹配时填充父级布局的 Outlet。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "在框架模式中，嵌套的子路由如何渲染到父级布局内部？",
    "options": [
      "父级直接导入子组件并按名称渲染",
      "子路由完全替换父级布局",
      "框架把所有匹配模块的 JSX 拼接在一起",
      "父级渲染一个 Outlet，匹配到的子路由便显示在那里"
    ],
    "correctIndex": 3,
    "explanation": "匹配的路由构成一个分支；每个父级在其匹配子路由 UI 的位置渲染 Outlet。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "什么是布局（无路径）路由？",
    "options": [
      "一条拥有 UI 和可选 loader 但没有自己 URL 段的路由，用于对子路由分组",
      "一条只在移动端视口中存在的路由",
      "一条没有任何组件或 loader 的路由",
      "一条只在 CSS 中定义的路由"
    ],
    "correctIndex": 0,
    "explanation": "布局路由用共享的 UI 或数据包裹子路由，而不增加任何路径段。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "像 products/:productId 这样的动态 URL 段如何暴露给 loader？",
    "options": [
      "以框架自动转换的数字形式暴露",
      "只能通过组件中的 useSearchParams 暴露",
      "以字符串形式出现在传给 loader 参数的 params 对象上",
      "作为请求体的一部分暴露"
    ],
    "correctIndex": 2,
    "explanation": "URL 参数始终是字符串；loaders 在 params 中接收它们，并必须自行解析或校验。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "当 URL 为 /files/a/b.txt 时，路径 files/* 中的 splat 段会捕获什么值？",
    "options": [
      "仅最后一个段 b.txt",
      "一个段数组 [a, b.txt]",
      "什么都不捕获，splat 会被忽略",
      "字符串 a/b.txt"
    ],
    "correctIndex": 3,
    "explanation": "末尾的 * 会将路径的剩余部分（包括斜杠）作为一个名为 * 的字符串参数捕获。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "在同一位置上，路由匹配如何对静态段与动态段排序？",
    "options": [
      "静态段胜出，因为它更具体",
      "动态段胜出，因为它更灵活",
      "总是先声明的路由胜出",
      "较短的路径总是胜出"
    ],
    "correctIndex": 0,
    "explanation": "路由器会对分支进行评分，使静态段优于动态段，与声明顺序无关。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "当没有路由匹配 URL 且不存在 catch-all 时，会发生什么？",
    "options": [
      "返回状态为 200 的空白页面",
      "使用空 params 调用最近的 loader",
      "框架用 404 响应渲染根 ErrorBoundary",
      "浏览器显示自己的离线页面"
    ],
    "correctIndex": 2,
    "explanation": "未匹配的 URL 会产生 404，并冒泡到最近的 ErrorBoundary，通常是根部的那个。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "error-boundaries"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "loader 什么时候运行？",
    "options": [
      "仅在服务器启动时为每条路由运行一次",
      "在初始文档请求的服务器端运行，并且在客户端导航到其路由时运行",
      "仅在水合之后在浏览器中运行",
      "仅在提交表单时运行"
    ],
    "correctIndex": 1,
    "explanation": "Loaders 在服务器端为 SSR 文档运行，在 SPA 导航期间通过基于 fetch 的数据协议再次被调用。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "框架模式的 loader 会接收哪些参数？",
    "options": [
      "包含 params、request 和 context 的对象",
      "仅原始的 Node req 和 res 对象",
      "单个 URL 字符串",
      "来自父组件的 props"
    ],
    "correctIndex": 0,
    "explanation": "LoaderArgs 提供路径值的 params、符合 Web 标准的 Request 以及服务器加载上下文。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "在经典 Remix 风格中，路由组件通过什么名称访问其自身的 loader 数据？",
    "options": [
      "通过 useActionData()",
      "只能通过全局的 window.loaderData 对象",
      "通过限定在该路由作用域内的 useLoaderData()",
      "只能通过 document.cookie"
    ],
    "correctIndex": 2,
    "explanation": "useLoaderData 返回渲染该组件的路由的数据；父级数据通过 useRouteLoaderData 读取。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "在生成的 React Router 类型中，Route.ComponentProps 让组件能访问到什么？",
    "options": [
      "必须强制转换为 any 的无类型 props",
      "该路由模块带类型的 loaderData、actionData、params 及相关 props",
      "直接的数据库模型",
      "服务器请求对象"
    ],
    "correctIndex": 1,
    "explanation": "带类型的组件 props 从路由模块的导出生成，因此 loaderData 与 loader 的返回类型一致。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "如果某个路由模块没有导出 loader，会发生什么？",
    "options": [
      "框架在构建时报错",
      "总是提供一个空对象",
      "会把父级 loader 数据复制进来",
      "其 loaderData 为 undefined，而且不需要为该路由发起 loader 请求"
    ],
    "correctIndex": 3,
    "explanation": "没有 loader 的路由就是没有 loader 数据；子路由或父级仍保留各自的数据。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "loader 如何触发重定向？",
    "options": [
      "返回一个以斜杠开头的字符串",
      "抛出或返回一个 redirect() 响应",
      "在 loader 内部调用 useNavigate",
      "设置一个名为 redirect 的 cookie"
    ],
    "correctIndex": 1,
    "explanation": "Loaders 可以抛出 redirect(...) 或返回它；框架会将其转换为重定向响应或客户端导航。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "loader 如何为缺失的资源发出 404 信号？",
    "options": [
      "返回 null，因为这总是意味着 404",
      "调用客户端 hook 中的 notFound()",
      "返回一个空数组",
      "抛出状态为 404 的 Response，从而渲染最近的 ErrorBoundary"
    ],
    "correctIndex": 3,
    "explanation": "抛出 Response 会以该状态展开到最近的 ErrorBoundary；返回数据用于成功的加载。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "在一次导航中，所有匹配的嵌套路由 loaders 如何运行？",
    "options": [
      "它们在服务器上并行运行，而不是瀑布式地运行",
      "总是父级先运行，父级完全结束后才运行子级",
      "子级先运行，然后运行父级",
      "只有最深层子路由的 loader 运行"
    ],
    "correctIndex": 0,
    "explanation": "框架会并发调用匹配的 loaders，从而避免嵌套的请求瀑布。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "为什么应把数据库访问等仅限服务器的代码保留在 loaders 内部？",
    "options": [
      "因为 loaders 也总是在浏览器中运行",
      "因为数据库不能从 actions 中调用",
      "loader 代码会从客户端 bundle 中剔除，因此机密信息和服务器导入不会进入浏览器",
      "因为组件不能导入数据库纯粹是出于风格原因"
    ],
    "correctIndex": 2,
    "explanation": "路由模块的服务器导出会从客户端 bundle 中移除，因此 loaders 是放置仅限服务器的导入和机密信息的安全之地。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "与用 useEffect 相比，把数据访问放在 loaders 中有什么好处？",
    "options": [
      "useEffect 根本无法调用 fetch",
      "部署之后 loaders 无需任何服务器即可工作",
      "在框架中组件永远不需要加载状态",
      "数据会在服务器上为首次绘制而渲染，并避免客户端的 fetch 瀑布"
    ],
    "correctIndex": 3,
    "explanation": "服务器 loaders 随 HTML 一起交付数据，改善首次渲染，并避免由 effect 驱动的瀑布。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "子组件如何读取父路由的 loader 数据？",
    "options": [
      "使用父路由 id 调用 useRouteLoaderData",
      "使用 useLoaderData，它会自动合并所有祖先的数据",
      "导入父级 loader 函数并在子组件中调用",
      "通过 props.children"
    ],
    "correctIndex": 0,
    "explanation": "useLoaderData 限定在路由作用域内；useRouteLoaderData(id) 读取特定祖先路由的数据。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "shouldRevalidate 导出控制什么？",
    "options": [
      "组件能否渲染",
      "TypeScript 是否检查 loader",
      "在 actions 或导航后的重新校验期间 loader 是否再次运行",
      "路由是否预渲染"
    ],
    "correctIndex": 2,
    "explanation": "shouldRevalidate 会接收 actionResult 和 URL 等标志，并可跳过冗余的 loader 调用。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "变更之后重新校验通常何时发生？",
    "options": [
      "从不发生，页面必须手动重新加载",
      "action 完成后，活跃路由的 loaders 重新运行，使 UI 显示新鲜数据",
      "仅在浏览器硬刷新时发生",
      "仅当 action 返回重定向到同一页面时发生"
    ],
    "correctIndex": 1,
    "explanation": "框架在 actions 之后重新校验数据，使 loaders 和组件与变更保持同步。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "loader 如何读取 ?q=shirt 这类查询字符串值？",
    "options": [
      "通过 new URL(request.url).searchParams",
      "通过 params.q 自动读取",
      "只能通过 useActionData",
      "通过 Cookie 请求头"
    ],
    "correctIndex": 0,
    "explanation": "查询字符串不是路径参数；loaders 从请求 URL 中解析它们。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "什么是资源路由？",
    "options": [
      "一条仅从磁盘提供静态图片的路由",
      "一条有组件但没有 URL 的路由",
      "一个带有 loader 或 action 并返回数据或 Response 且不渲染 UI 的路由模块",
      "一条定义在 CSS 文件中的路由"
    ],
    "correctIndex": 2,
    "explanation": "资源路由通过直接返回 Response，为 sitemap.xml 或下载等端点提供服务。",
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
    "topics": [
      "route-modules",
      "routing"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "框架模式下路由模块可以提供哪些导出？",
    "options": [
      "仅一个默认组件，别无其他",
      "默认组件，加上 loader、action、meta、headers、ErrorBoundary、HydrationFallback 以及客户端变体",
      "仅 HTML 字符串",
      "仅没有 UI 的服务器函数"
    ],
    "correctIndex": 1,
    "explanation": "路由模块是约定俗成的单位：服务器导出、UI 导出和客户端导出可以在同一个文件中共存。",
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
    "topics": [
      "route-modules"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "HydrationFallback 有什么用途？",
    "options": [
      "文档的后备字体",
      "loader 失败时的数据库后备",
      "仅错误页面的样式",
      "在水合期间或首次渲染时 clientLoader 加载期间显示的 UI"
    ],
    "correctIndex": 3,
    "explanation": "当数据来自 clientLoader 时，在数据准备就绪之前，HydrationFallback 会代替组件渲染。",
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "clientLoader 导出的目的是什么？",
    "options": [
      "在浏览器中运行数据库查询",
      "在浏览器中加载数据，例如只有客户端 API 或本地存储可用时",
      "为安全数据取代服务器 loader",
      "在构建时生成静态 HTML"
    ],
    "correctIndex": 1,
    "explanation": "clientLoader 在客户端导航期间运行，不得接触机密信息；它是对服务器 loaders 的补充。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "从 loader 返回 data() 能让你控制什么？",
    "options": [
      "仅 TypeScript 类型推断",
      "路由路径",
      "Cookie 加密密钥",
      "返回数据旁边的状态码和响应头"
    ],
    "correctIndex": 3,
    "explanation": "data() 辅助函数用状态、响应头等响应选项包装一个值。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "meta-and-headers"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "多个嵌套匹配 loaders 的数据如何区分？",
    "options": [
      "每条路由按 route id 保存自己的 loader 数据",
      "它们合并为一个对象，后面的键覆盖前面的键",
      "只保留最深层的结果",
      "它们存储在 session storage 中"
    ],
    "correctIndex": 0,
    "explanation": "数据按 route id 存储，因此父级和子级 loaders 可以安全地返回不同形状的数据。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Link 导航进行期间 navigation 状态会变成什么？",
    "options": [
      "idle",
      "submitting",
      "loading",
      "destroyed"
    ],
    "correctIndex": 2,
    "explanation": "useNavigation 在客户端切换期间报告 loading，在表单或 fetcher 变更进行期间报告 submitting。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "与 Link 相比，NavLink 增加了什么？",
    "options": [
      "自动提交表单",
      "预取 actions 的服务器数据",
      "在组件中访问数据库",
      "根据当前位置处理活跃状态样式和 aria-current"
    ],
    "correctIndex": 3,
    "explanation": "NavLink 知道其目标是否匹配当前 URL，并会应用 class 以及 aria-current=\"page\"。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Link 上的 prefetch=viewport 有什么作用？",
    "options": [
      "当链接进入视口时预取目标路由数据",
      "仅在键盘聚焦时预取",
      "提交最近的表单",
      "下载应用中的所有路由"
    ],
    "correctIndex": 0,
    "explanation": "intent、viewport 和 render 等预取模式会在点击之前预热路由数据。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "为什么在根组件中使用 ScrollRestoration？",
    "options": [
      "为了懒加载图片",
      "为了持久化表单状态",
      "为了在前进和后退导航时恢复滚动位置，并在新页面上重置滚动",
      "为了加密 cookie"
    ],
    "correctIndex": 2,
    "explanation": "ScrollRestoration 与路由器历史位置协同工作以管理滚动。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "route-modules"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "布局如何向其 Outlet 中渲染的子路由传递带类型的值？",
    "options": [
      "只能通过全局变量",
      "通过 Outlet context，后代使用 useOutletContext 读取",
      "通过 document.title",
      "通过 loader params 继承"
    ],
    "correctIndex": 1,
    "explanation": "Outlet context 是布局到嵌套路由之间无需逐层传参的带类型通道。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "typescript"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "loader 中的 URL params 是什么类型？",
    "options": [
      "字符串，即使是像 42 这样看起来像数字的段也是字符串",
      "当段全为数字时为数字",
      "如果路由声明了 schema 则为数字",
      "客户端发送的任意 JSON"
    ],
    "correctIndex": 0,
    "explanation": "Params 从 URL 路径解析为字符串，因此需要像 Number(params.id) 这样的转换。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "loaders"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "框架模式下，loaders 可以作为 context 使用什么服务器值？",
    "options": [
      "浏览器的 localStorage",
      "父组件的 props",
      "服务器适配器处理器提供的加载上下文，例如身份验证或数据库句柄",
      "生成的 CSS 变量"
    ],
    "correctIndex": 2,
    "explanation": "类似 createRequestHandler 的服务器会传递一个 context 对象，loaders 和 actions 可用它来访问共享服务。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "deployment"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "headers 导出如何影响文档响应？",
    "options": [
      "它仅设置 HTML meta 标签",
      "它合并并可覆盖匹配路由的 loaders 和 actions 贡献的响应头",
      "它会自动替换 Content-Type",
      "它仅在浏览器中运行"
    ],
    "correctIndex": 1,
    "explanation": "headers 导出接收 loaders 和 actions 的响应头，并决定最终的文档响应头。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "meta 导出返回什么？",
    "options": [
      "单个 HTML 字符串",
      "HTTP 响应头",
      "表单字段定义",
      "由匹配路由合并而成的 meta 描述符数组，例如 title、name 和 property 条目"
    ],
    "correctIndex": 3,
    "explanation": "meta() 返回由 Meta 组件渲染的描述符；子路由可以覆盖标题。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "哪个组件渲染从路由 meta 导出收集的 meta 描述符？",
    "options": [
      "Scripts",
      "Meta，通常放在根布局中",
      "Outlet",
      "ScrollRestoration"
    ],
    "correctIndex": 1,
    "explanation": "Meta 组件根据匹配路由的 meta 导出生成 link 和 meta 标签。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "在框架模式中，Links 和 Scripts 组件应放在哪里？",
    "options": [
      "放在每条叶子路由中",
      "仅放在错误边界中",
      "放在 routes 配置文件中",
      "放在根路由布局的文档组件中"
    ],
    "correctIndex": 3,
    "explanation": "根布局渲染包含 Meta、Links、Outlet、ScrollRestoration 和 Scripts 的 html 外壳。",
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
    "topics": [
      "route-modules",
      "navigation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "如果父布局组件中省略了 Outlet，子页面会怎样？",
    "options": [
      "即使子路由的 loader 可能运行，子路由 UI 也不会渲染",
      "子路由会自动追加到父级之后",
      "父组件会被子组件替换",
      "总是会发生构建错误"
    ],
    "correctIndex": 0,
    "explanation": "没有 Outlet 就没有放置匹配子路由 UI 的占位符，因此它永远不会出现。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "带 loader 的无路径布局路由为其子路由提供什么？",
    "options": [
      "等于其文件名的 URL 段",
      "为子路由自动重定向",
      "共享的 loader 执行，以及在每次子导航时可能共享的数据",
      "子路由的 CSS"
    ],
    "correctIndex": 2,
    "explanation": "无路径布局对路由进行分组，在不改变 URL 的情况下共享 loaders 和 UI。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "为什么在 loader 中校验 params 很重要？",
    "options": [
      "因为 params 总是数字",
      "因为 TypeScript 在运行时会擦除它们",
      "因为组件无法读取 params",
      "Params 来自 URL，是攻击者可控的字符串"
    ],
    "correctIndex": 3,
    "explanation": "Loaders 应在将 params 用于查询之前先解析和校验，以避免错误和注入风险。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "loader 请求上的 abort signal 能实现什么？",
    "options": [
      "当请求被客户端中止时，取消正在进行的服务器工作",
      "取消 TypeScript 编译",
      "停止 CSS 动画",
      "中止浏览器中的表单校验"
    ],
    "correctIndex": 0,
    "explanation": "request.signal 让 loaders 能在导航被中断时将取消传递给 fetch 和查询。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "没有最近边界的 loader 错误如何处理？",
    "options": [
      "它们会被静默吞掉",
      "它们总是导致服务器进程崩溃",
      "它们冒泡到根 ErrorBoundary",
      "它们会把父布局渲染两次"
    ],
    "correctIndex": 2,
    "explanation": "未处理的 loader 抛出会沿路由分支向上冒泡到最近的 ErrorBoundary。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "loaders"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "在设置 201 状态时，从 loader 返回 data() 而非裸对象的主要优势是什么？",
    "options": [
      "它使数据可在 CSS 中使用",
      "它把状态和响应头附加到数据响应上",
      "它跳过序列化",
      "它对载荷进行加密"
    ],
    "correctIndex": 1,
    "explanation": "data(value, { status, headers }) 是为 loader 或 action 数据添加响应元数据的官方方式。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "当一次导航被更新的导航打断时，第一个 loader 结果会怎样？",
    "options": [
      "它会被丢弃，以最新路由数据为准",
      "两个结果都会合并到 UI 中",
      "第一个结果会被永久缓存",
      "浏览器会重新加载文档"
    ],
    "correctIndex": 0,
    "explanation": "路由器会取消过期的导航，使组件始终反映最新位置。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "当多个祖先也有 loaders 时，框架如何决定组件 Hook 看到哪份 loader 数据？",
    "options": [
      "useLoaderData 会自动合并每个祖先的数据",
      "永远只返回根 loader 数据",
      "useLoaderData 限定在组件自身路由内；祖先数据需要用其 route id 调用 useRouteLoaderData",
      "子组件通过 props.children 接收父级数据"
    ],
    "correctIndex": 2,
    "explanation": "Loader 数据按 route id 键控，因此每个组件必须请求其所需的特定路由数据。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "从 loader 返回完整的 Response 有什么合理的用途？",
    "options": [
      "返回供 useLoaderData 定型的页面数据",
      "通过资源路由提供下载或生成的文件，例如 sitemap.xml 或 CSV 导出",
      "触发客户端导航",
      "直接设置组件状态"
    ],
    "correctIndex": 1,
    "explanation": "原始 Response 跳过数据序列化，适合下载、订阅源和生成的文档。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "给定路由 \"concerts/:city\"，当同时存在静态路由 \"concerts/trending\" 和动态路由时，请求 /concerts/trending 会渲染哪一个？",
    "options": [
      "动态的 concerts/:city 路由，city=trending",
      "都不会渲染，匹配有歧义并报错",
      "文件中先声明的路由",
      "静态的 concerts/trending 路由"
    ],
    "correctIndex": 3,
    "explanation": "静态段的优先级高于动态段，因此 /concerts/trending 会匹配静态路由。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "给定 loader：export async function loader({ params }) { return { id: params.productId }; }，请求 /products/42 时，params.productId 是什么？",
    "options": [
      "数字 42",
      "字符串 \"42\"",
      "在组件中解析之前为 undefined",
      "整条路径 /products/42"
    ],
    "correctIndex": 1,
    "explanation": "路径参数是从 URL 中提取的字符串，因此 productId 是字符串 42。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "routing"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "给定：function Layout() { return <div>Header only</div>; }，它有一个子路由但没有 Outlet，子路由会渲染什么？",
    "options": [
      "子路由自动显示在页眉下方",
      "子路由替换页眉",
      "框架构建错误",
      "什么都不显示；子路由 UI 没有占位符，因而不会显示"
    ],
    "correctIndex": 3,
    "explanation": "子路由渲染到 Outlet 中；没有 Outlet，匹配到的子组件永远不会出现。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "用 index(\"routes/dashboard/index.tsx\") 声明的 \"dashboard\" 子级 index 路由会被哪个 URL 激活？",
    "options": [
      "/dashboard 精确匹配",
      "/dashboard/index",
      "/dashboard/settings",
      "/dashboard 下的任意 URL"
    ],
    "correctIndex": 0,
    "explanation": "当父级路径精确匹配且其后没有子段时，index 路由才会匹配。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "给定：export function loader() { throw new Response(\"Gone\", { status: 404 }); }，会渲染什么？",
    "options": [
      "状态为 200 的空白页面",
      "loaderData 为 null 的组件",
      "携带 404 响应的最近 ErrorBoundary",
      "重定向到首页"
    ],
    "correctIndex": 2,
    "explanation": "抛出 Response 会展开到最近的 ErrorBoundary，并携带该状态和响应体。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "给定：export function loader() { return redirect(\"/login\"); }，未登录访客发起文档请求时会发生什么？",
    "options": [
      "组件以 undefined 数据渲染",
      "ErrorBoundary 渲染一个 302 页面",
      "loader 结果存入 cookie",
      "浏览器收到发往 /login 的重定向响应"
    ],
    "correctIndex": 3,
    "explanation": "返回或抛出 redirect() 会产生重定向响应，而不是组件数据。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "navigation"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "给定：export async function loader({ params }) { const n = Number(params.id); return { n }; }，请求 /items/007 时，n 是什么？",
    "options": [
      "数字 7",
      "字符串 \"007\"",
      "因为前导零导致 NaN",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "loader 显式转换后，Number() 会把字符串参数 007 解析为数字 7。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "给定：const url = new URL(request.url); const q = url.searchParams.get(\"q\");，请求 /search?q=hats 时，q 是什么？",
    "options": [
      "undefined，因为查询字符串需要 useActionData",
      "对象 { q: hats }",
      "字符串 \"hats\"",
      "字符串 ?q=hats"
    ],
    "correctIndex": 2,
    "explanation": "Loaders 在 SSR 和导航数据请求期间从 request.url 的 searchParams 中读取查询值。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "给定 <NavLink to=\"/invoices\" className={({ isActive }) => isActive ? \"active\" : \"\"}>，当前位置为 /invoices 时，会应用什么 class？",
    "options": [
      "Appointments",
      "active",
      "永远不应用空字符串",
      "invoices"
    ],
    "correctIndex": 1,
    "explanation": "NavLink 会把 isActive 传给 className 函数，以便为匹配的链接设置样式。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "给定 <Link to=\"/pricing\" prefetch=\"viewport\">，预取何时发生？",
    "options": [
      "当链接滚动进入视口时",
      "仅在点击时",
      "悬停任意链接时",
      "服务器启动时为所有路由预取"
    ],
    "correctIndex": 0,
    "explanation": "viewport 预取会在链接一可见就预热目标路由数据。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "子组件调用 useRouteLoaderData(\"routes/dashboard\")，而该父级返回了 { user }，它会得到什么？",
    "options": [
      "自身 loader 数据与父级合并后的数据",
      "undefined，因为子组件中只有 useLoaderData 可用",
      "父路由的 loader 数据 { user }",
      "父级的 action 数据"
    ],
    "correctIndex": 2,
    "explanation": "useRouteLoaderData 可在其下任何位置读取指定 route id 的 loader 数据。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "给定布局：<Outlet context={{ user }} />，子组件：const { user } = useOutletContext();，子组件得到什么？",
    "options": [
      "自动得到的父级 loader 结果",
      "通过 Outlet context 传递的 user 值",
      "document.cookie 的副本",
      "所点击 Link 的 props"
    ],
    "correctIndex": 1,
    "explanation": "Outlet context 无需逐层传参即可把布局的值传播到后代。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "typescript"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "资源路由文件只导出一个返回 new Response(csv, { headers }) 的 loader，GET 请求会得到什么？",
    "options": [
      "带 loaderData 的渲染组件",
      "重定向到该路由路径",
      "ErrorBoundary",
      "没有 HTML UI 的 CSV 响应体"
    ],
    "correctIndex": 3,
    "explanation": "资源路由返回原始 Response，不渲染 UI，适合订阅源和下载。",
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "给定 routes 配置 prefix(\"admin\", [route(\"users\", \"...\"), route(\"settings\", \"...\")]) 并带布局，会产生哪些路径？",
    "options": [
      "没有前缀的 /users 和 /settings",
      "布局下的 /admin/users 和 /admin/settings",
      "admin/users.html 文件",
      "仅匹配 /admin"
    ],
    "correctIndex": 1,
    "explanation": "prefix() 在共享路径前缀下对路由分组，同时保留其布局嵌套关系。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "两个匹配的 loaders 记录开始时间，框架并行运行它们。实际效果是什么？",
    "options": [
      "时间总是相加",
      "如果父级慢，子级 loader 永不运行",
      "loaders 只在浏览器中并行运行",
      "总时间更接近最慢的 loader，而非两者之和"
    ],
    "correctIndex": 3,
    "explanation": "并发 loaders 避免了瀑布，因此导航延迟取决于最慢的匹配 loader。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "给定一条只导出 clientLoader 和 HydrationFallback 的路由，在 clientLoader 解析之前的首次客户端渲染上显示什么？",
    "options": [
      "HydrationFallback",
      "带空数据的默认组件",
      "总是空白白页",
      "根 ErrorBoundary"
    ],
    "correctIndex": 0,
    "explanation": "HydrationFallback 在仅客户端数据于水合期间加载时充当占位，随后组件才渲染。",
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
    "topics": [
      "route-modules",
      "loaders"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "给定一个 loader 在返回前 await 了一个慢 promise，而不是不 await 地返回它以便流式传输，会发生什么？",
    "options": [
      "promise 自动流式传输，无需 Suspense",
      "promise 被忽略",
      "文档和导航会等该 promise 完成才渲染数据",
      "loader 结果在组件中变成 pending promise"
    ],
    "correctIndex": 2,
    "explanation": "在 loader 内部 await 会阻塞响应；不 await 地返回 promise 则可以实现流式模式。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "streaming"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "给定 UI 路由中的 loader 返回 new Response(\"plain\", { status: 200 })，useLoaderData 会收到什么？",
    "options": [
      "字符串 plain 作为 loaderData",
      "对象 { status: 200 }",
      "undefined，且组件仍正常渲染",
      "没有可用的 loader 数据对象；原始 Response 会成为文档响应"
    ],
    "correctIndex": 3,
    "explanation": "返回完整的 Response 会短路数据处理，这是面向资源风格路由的用法。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "route-modules"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "给定在 Link 点击切换期间 loaders 尚未完成时调用 useNavigation()，navigation.state 是什么？",
    "options": [
      "loading",
      "submitting",
      "idle",
      "pending"
    ],
    "correctIndex": 0,
    "explanation": "客户端导航会把状态设为 loading，直到新路由数据提交。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "data-loading"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "给定 loader：return data({ created: true }, { status: 201 });，内部数据响应携带什么？",
    "options": [
      "重定向到已创建的资源",
      "ErrorBoundary 渲染",
      "状态 201 及序列化后的数据载荷",
      "仅响应头，没有载荷"
    ],
    "correctIndex": 2,
    "explanation": "data() 会把载荷与响应选项（例如 201 状态）配对。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "给定路由配置 route(\"files/*\", ...)，URL 为 /files/a/b/c 时，splat 参数是什么？",
    "options": [
      "数组 [\"a\", \"b\", \"c\"]",
      "字符串 \"a/b/c\"",
      "仅最后一个段 c",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "* 参数将包含斜杠的剩余路径捕获为单个字符串。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "给定 export function meta() { return [{ title: \"Invoices\" }]; }，且根组件渲染 <Meta />，文档 head 中会出现什么？",
    "options": [
      "文本为 Invoices 的 title 元素（除非子路由覆盖它）",
      "HTTP 头 title: Invoices",
      "在客户端水合之前什么都没有",
      "名为 title 的 cookie"
    ],
    "correctIndex": 0,
    "explanation": "Meta 组件会把匹配路由的 meta 描述符渲染为 head 标签。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "给定 root.tsx 渲染 <ScrollRestoration /> 并后退导航，预期行为是什么？",
    "options": [
      "滚动总是跳到中间",
      "页面从服务器重新加载",
      "恢复之前的滚动位置",
      "表单字段被清空"
    ],
    "correctIndex": 2,
    "explanation": "ScrollRestoration 与路由器历史集成，在 pop 导航时恢复位置。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "给定以没有 loader 的路由 id 调用 useRouteLoaderData，会返回什么？",
    "options": [
      "总是空对象",
      "undefined",
      "最近父级的数据",
      "抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "没有 loader 的路由没有存储的 loader 数据，因此该 hook 返回 undefined。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "给定组件 export default function Page({ loaderData }: Route.ComponentProps) 并返回 loaderData.message，message 的类型从何而来？",
    "options": [
      "手写的全局 interface",
      "运行时的 useActionData",
      "routes 配置文件",
      "同一路由模块中 loader 返回类型的推断"
    ],
    "correctIndex": 3,
    "explanation": "生成的 Route 类型把组件 props 与该路由的 loader 返回形状绑定在一起。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "给定一个 GET <Form> 提交到带有 name 为 q、值为 boots 的输入框的 /search，它会导航到哪个 URL？",
    "options": [
      "/search，q 放在请求体中",
      "/search?q=boots，且 loader 在 searchParams 中看到 boots",
      "带 FormData 的 POST action",
      "/search/boots 作为路径参数"
    ],
    "correctIndex": 1,
    "explanation": "GET 表单会把字段序列化到查询字符串中，并像链接一样导航。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "给定嵌套路由中的 <Link to=\"..\" relative=\"route\">，它会解析到哪里？",
    "options": [
      "URL 中向上一个路径段",
      "应用根目录",
      "父级文件系统文件夹",
      "路由层级中向上一个路由层级"
    ],
    "correctIndex": 3,
    "explanation": "相对于路由的链接，是相对于匹配的路由解析的，而不是原始 URL 段。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "nested-routes"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "给定 <Link to=\"/x\" reloadDocument>，点击它会造成什么？",
    "options": [
      "完整文档加载，而非客户端切换",
      "fetcher 提交",
      "仅重置滚动",
      "预取所有子路由"
    ],
    "correctIndex": 0,
    "explanation": "reloadDocument 会退出 SPA 导航，执行普通的浏览器导航。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "给定 loader 使用 await fetch(url, { signal: request.signal })，用户在请求中途离开时，该 fetch 会怎样？",
    "options": [
      "它继续运行并覆盖新页面",
      "它变成 POST",
      "当请求 signal 触发时它被中止",
      "它会被自动无限重试"
    ],
    "correctIndex": 2,
    "explanation": "传入 request.signal 会把取消传播到底层的 fetch。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "给定父路由和子路由都导出 ErrorBoundary，且子 loader 抛出错误，会渲染哪个边界？",
    "options": [
      "总是父级的 ErrorBoundary",
      "总是根边界",
      "没有边界；服务器崩溃",
      "子级的 ErrorBoundary"
    ],
    "correctIndex": 3,
    "explanation": "错误会冒泡到匹配分支中最近的边界，这里是子级边界。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "给定 export function shouldRevalidate() { return false; }，且页面上的 action 完成，loader 数据会怎样？",
    "options": [
      "除非其他规则强制运行，否则 loaders 跳过重新校验，因此数据可能过期",
      "loaders 总是重新运行",
      "页面重定向到首页",
      "action 数据取代 loader 数据"
    ],
    "correctIndex": 0,
    "explanation": "返回 false 会让 loader 退出重新校验，以较少请求换取新鲜度。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "给定一个无路径布局路由包裹 /settings 和 /billing，导航到 /billing 时运行哪些 loaders？",
    "options": [
      "仅 billing loader",
      "仅 layout loader",
      "layout loader 加上 billing loader，并行运行",
      "应用中的所有 loaders"
    ],
    "correctIndex": 2,
    "explanation": "匹配的分支 loaders 包含无路径布局，因此每次子导航都会运行其 loaders。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "loaders"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "给定一个没有默认导出但有 loader 的 UI 路由模块，该路径会渲染什么？",
    "options": [
      "loader 返回值以文本形式渲染",
      "没有页面 UI；该路由表现得像资源风格模块，而非界面",
      "父组件被推到下方",
      "总是框架错误页面"
    ],
    "correctIndex": 1,
    "explanation": "没有默认组件，就没有可为匹配导航渲染的 UI。",
    "docUrl": "https://reactrouter.com/start/framework/route-modules",
    "topics": [
      "route-modules"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "给定传给子路由 loader 的 params，其父级也有 :teamId，子 loader 的 params 包含什么？",
    "options": [
      "它自身的 params 以及从分支继承的 teamId 参数",
      "仅最深的段",
      "仅其自身路径中声明的 params",
      "除非调用 useParams，否则什么都没有"
    ],
    "correctIndex": 0,
    "explanation": "Loader params 包含沿路由分支匹配的所有参数。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "nested-routes"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "给定 \"reports\" 下带自身 loader 的 index 路由，访问 /reports 会触发什么？",
    "options": [
      "仅布局，Outlet 为空",
      "重定向到 /reports/index",
      "reports 布局 loader（如有）与 index loader，index 渲染到 Outlet 中",
      "跳过 reports loader"
    ],
    "correctIndex": 2,
    "explanation": "Index 路由匹配精确的父级路径，其 loaders 会为该 URL 运行。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "routing"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "给定：const { pathname } = useLocation();，在 /invoices/9 处，pathname 是什么？",
    "options": [
      "\"9\"",
      "\"/invoices/9\"",
      "包含段的对象",
      "组件中为 undefined"
    ],
    "correctIndex": 1,
    "explanation": "useLocation 以字符串形式公开当前 URL 的各组成部分，包括 pathname。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "给定 loader 返回 { items: [] }，组件读取 loaderData.items.length，客户端导航拿到新鲜数据后，组件会收到什么？",
    "options": [
      "永远是过期的 SSR items",
      "改为 action 数据",
      "每次导航都是 undefined",
      "该路由新加载的 items"
    ],
    "correctIndex": 3,
    "explanation": "客户端导航会交换 loader 数据，使组件渲染最新匹配的数据。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "给定 <Link prefetch=\"intent\" to=\"/heavy\">，预取何时开始？",
    "options": [
      "仅当链接进入视口时",
      "当用户悬停或聚焦链接时（意图）",
      "挂载时立即为每个链接预取",
      "点击完成后"
    ],
    "correctIndex": 1,
    "explanation": "intent 预取等待悬停或聚焦信号，表明用户很可能意图导航。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "caching"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "给定 Remix v2 文件约定中名为 routes/concerts.$city.tsx 的路由文件，$city 会创建什么路径段？",
    "options": [
      "名为 $city 的静态文件夹",
      "查询参数",
      "cookie 名",
      "等价于 :city 的动态段"
    ],
    "correctIndex": 3,
    "explanation": "在文件路由中，$ 前缀表示动态路径参数，类似于配置路由中的 :city。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "给定文件约定中的 routes/concerts._index.tsx，它是什么类型的路由？",
    "options": [
      "concerts 父路径的 index 路由",
      "/concerts/_index 处的路由",
      "splat 路由",
      "仅资源路由"
    ],
    "correctIndex": 0,
    "explanation": "_index 后缀标记一条精确匹配父路径的 index 路由。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "nested-routes"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "给定 loader：const id = params.id; const user = await db.get(id); if (!user) throw new Response(null, { status: 404 });，用户不存在时会发生什么？",
    "options": [
      "组件以 user 为 undefined 且无错误地渲染",
      "发生重定向到登录",
      "最近的 ErrorBoundary 以 404 渲染",
      "loader 自动返回 null"
    ],
    "correctIndex": 2,
    "explanation": "显式抛出 404 Response 是框架处理缺失资源的模式。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "error-boundaries"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "给定组件展开的 loaderData 因路由没有 loader 而为 undefined，安全的第一步检查是什么？",
    "options": [
      "强制转 any 并盲目访问字段",
      "假设会注入空对象",
      "改为调用父级 loader",
      "该路由是否确实导出了 loader；对 loaderData 做守卫或将其类型标注为可能 undefined"
    ],
    "correctIndex": 3,
    "explanation": "没有 loader 的路由中 loaderData 可能为 undefined，因此代码必须处理这种情况。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "给定：export async function loader({ request }) { return { method: request.method }; }，通过客户端导航调用时，method 是什么？",
    "options": [
      "GET",
      "POST",
      "PUT",
      "最后一个表单使用的任何方法"
    ],
    "correctIndex": 0,
    "explanation": "Loader 数据请求是 GET 请求，符合安全读取的 HTTP 语义。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "给定两个嵌套 loaders，子级抛出且只有父级有 ErrorBoundary，会渲染什么？",
    "options": [
      "带部分数据的子组件",
      "空白页面",
      "父级 ErrorBoundary 替换从父级向下的整个分支",
      "子级边界会被自动生成"
    ],
    "correctIndex": 2,
    "explanation": "没有子级边界时，错误冒泡到父级边界。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "nested-routes"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "给定存在 <Outlet /> 但子路由模块编译失败，初始 SSR 会导致什么？",
    "options": [
      "Outlet 静默为空且总是状态 200",
      "错误边界渲染代替子 UI，由父布局边界处理",
      "自动回退到 clientLoader",
      "子源代码会展示给用户"
    ],
    "correctIndex": 1,
    "explanation": "模块和渲染错误由边界捕获，而不是静默地使整个响应崩溃。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "nested-routes",
      "error-boundaries"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "给定在 /teams/7/members/3 的深层嵌套组件中调用 useParams()，默认返回什么？",
    "options": [
      "从匹配路由合并的 params，包括 team 和 member id",
      "仅最深路由的 params",
      "仅最后一个段",
      "数字段为数字"
    ],
    "correctIndex": 0,
    "explanation": "useParams 会跨匹配分支合并 params，使后代能读取祖先的值。",
    "docUrl": "https://reactrouter.com/start/framework/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "给定一个链接到 loader 重定向到 /login 的路由，普通 Link 点击最终停在哪里？",
    "options": [
      "留在原页面并报错",
      "在显示 302 的 ErrorBoundary 中",
      "跟随 loader 重定向后到达 /login",
      "浏览器原生的外部页面"
    ],
    "correctIndex": 2,
    "explanation": "客户端导航会跟随 loader 重定向，并落在重定向目标路由上。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "loaders"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "给定 loader 代码导入仅限服务器的机密环境变量，为什么在那里安全而导入到组件中不安全？",
    "options": [
      "组件从不打包",
      "服务器导出会从客户端 bundle 中剔除，而组件代码会送往浏览器",
      "环境变量在组件中是加密的",
      "loaders 在浏览器中运行且机密被隐藏"
    ],
    "correctIndex": 1,
    "explanation": "只有 loader 和 action 代码才符合仅限服务器导入的条件；共享组件代码会到达客户端。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "给定有 loader 的路由的 headers 导出返回 { \"Cache-Control\": \"public, max-age=60\" }，文档响应会得到什么？",
    "options": [
      "meta 标签而非响应头",
      "仅带该值的 cookie",
      "除非 CDN 读取该文件，否则什么都没有",
      "该 Cache-Control 头合并到最终响应头中"
    ],
    "correctIndex": 3,
    "explanation": "headers 导出控制 loader 响应和文档响应上的真实 HTTP 头。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "给定位于同一 URL 的导航使用带 preventScrollReset 的 Link，预期滚动行为是什么？",
    "options": [
      "滚动总是重置",
      "保留滚动位置，而不是重置到顶部",
      "页面完全重新加载",
      "焦点移动到 body"
    ],
    "correctIndex": 1,
    "explanation": "preventScrollReset 让该导航退出默认的回滚到顶部行为。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "action 在框架模式中何时运行？",
    "options": [
      "初始页面加载时在每个 loader 之前",
      "组件挂载后在浏览器中",
      "为预渲染页面的构建时",
      "在服务器上响应非 GET 请求，例如表单 POST 提交"
    ],
    "correctIndex": 3,
    "explanation": "Actions 是 loaders 的变更对应方，响应的请求包括 POST、PUT、PATCH 和 DELETE。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "action 会接收哪些参数？",
    "options": [
      "与 loaders 相同风格的对象：params、request 和 context",
      "仅 FormData",
      "组件 props 对象",
      "仅 URL 路径名"
    ],
    "correctIndex": 0,
    "explanation": "ActionArgs 与 LoaderArgs 镜像一致，使变更能读取 params、检查请求和表单数据，并使用服务器上下文。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "typescript"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "action 返回的数据在哪里可用？",
    "options": [
      "自动通过 useLoaderData",
      "在 document.cookie 中",
      "通过拥有该 action 的路由的 useActionData（或其 actionData prop）",
      "仅当 action 重定向时"
    ],
    "correctIndex": 2,
    "explanation": "action 返回的数据会以 actionData 形式暴露给该路由组件。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "成功的 POST action 之后重定向遵循什么模式？",
    "options": [
      "总是以状态 200 返回同一页面",
      "抛出 Response 500",
      "把表单存入 session storage",
      "Post/Redirect/Get 模式，可防止刷新时意外重复提交"
    ],
    "correctIndex": 3,
    "explanation": "变更后重定向使刷新变得安全，并保持 URL 可收藏。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "action 的用户校验错误通常应如何返回？",
    "options": [
      "作为返回数据，可选择通过 data() 附带 400 状态，使表单能渲染字段错误",
      "抛出 Response，这会显示 ErrorBoundary 而非表单",
      "重定向到错误页面",
      "在 action 中调用 useNavigate"
    ],
    "correctIndex": 0,
    "explanation": "把错误作为 action 数据返回，用户会留在表单上看到消息；抛出错误则显示边界。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "当 action 抛出 Response 或意外错误时，会发生什么？",
    "options": [
      "返回值被用作 action 数据",
      "表单被静默清空",
      "最近的 ErrorBoundary 渲染，而不是 useActionData",
      "loader 重新运行并忽略该错误"
    ],
    "correctIndex": 2,
    "explanation": "抛出的错误会展开到边界；只有返回值才会成为 action 数据。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "位于另一页面的 fetcher 如何定位 action 端点？",
    "options": [
      "仅通过 URL 路径中的 route id 字符串",
      "用 fetcher.submit 或指向目标路由 URL 的 Form action",
      "在组件中导入 action 函数",
      "Fetchers 不能跨路由"
    ],
    "correctIndex": 1,
    "explanation": "Fetchers 和表单提交到 URL 路径，使一个页面能变更另一条路由的数据。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "与 Form 相比，useFetcher 提供的 fetcher 有什么不同？",
    "options": [
      "在不离开当前页面的情况下提交和加载其他路由",
      "提交后自动导航",
      "仅浏览器原生的表单校验",
      "客户端直接访问数据库（仅限服务器）"
    ],
    "correctIndex": 0,
    "explanation": "Fetchers 在后台运行 actions 或 loaders，当前 UI 保持不动。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "fetcher 的主要状态有哪些？",
    "options": [
      "mounted、active、done",
      "posting、fetching、cached",
      "idle、action 运行期间的 submitting，以及数据重新校验或加载期间的 loading",
      "仅 waiting、ready、error"
    ],
    "correctIndex": 2,
    "explanation": "随着提交和加载进行，fetcher.state 会在 idle、submitting 和 loading 之间切换。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "fetcher 如何在不提交的情况下从 GET 路由加载数据？",
    "options": [
      "用 fetcher.submit 且方法仅为 get（用于 actions）",
      "用 fetcher.load(url)，它调用该路由 loader 并把结果存入 fetcher.data",
      "直接调用 loader 函数",
      "手动设置 fetcher.state"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.load 向目标 loader 发出数据请求，并单独暴露结果。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "fetcher 提交期间 fetcher.formData 持有什么？",
    "options": [
      "页面的 loader 数据",
      "仅文件上传进度",
      "服务器响应头",
      "提交期间的已提交表单字段，从而实现乐观 UI"
    ],
    "correctIndex": 3,
    "explanation": "提交期间可访问待处理的 FormData，乐观渲染正依赖于此。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "optimistic-ui"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "常规 Form 提交期间 useNavigation().formData 提供什么？",
    "options": [
      "完成后永久的 action 数据",
      "当前导航提交进行中的表单字段",
      "下一条路由的 loader params",
      "Cookie 值"
    ],
    "correctIndex": 1,
    "explanation": "Navigation formData 在 submitting 期间存在、之后清除，可用于基于导航的乐观 UI。",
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
    "question": "成功的 action 之后，哪些 loaders 通常会重新校验？",
    "options": [
      "整个应用的每个 loader",
      "仅根 loader",
      "除非手动重定向，否则没有 loader",
      "当前活跃路由的 loaders，以及按需通过 fetchers 加载的路由"
    ],
    "correctIndex": 3,
    "explanation": "框架重新校验会在变更完成后刷新活跃路由数据。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "shouldRevalidate 接收哪些信息来决定是否重运行 loader？",
    "options": [
      "诸如 actionResult、当前和下一个 URL 等标志，以及 formMethod 和 formAction 等表单细节",
      "仅 loader 返回值",
      "数据库 schema",
      "组件 props"
    ],
    "correctIndex": 0,
    "explanation": "shouldRevalidate 可以检查导航或变更如何触发重新校验，并跳过无关的过期重新加载。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "组件如何在客户端变更后手动触发重新校验？",
    "options": [
      "仅调用 window.location.reload",
      "直接变更 loaderData",
      "使用 useRevalidator().revalidate()",
      "派发 storage 事件"
    ],
    "correctIndex": 2,
    "explanation": "revalidator hook 会按需重运行活跃的 loaders。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "fetchers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "上传文件的 Form 需要什么 encType？",
    "options": [
      "application/json",
      "text/plain",
      "仅 application/x-www-form-urlencoded",
      "multipart/form-data"
    ],
    "correctIndex": 3,
    "explanation": "文件字段以 multipart 表单数据发送，以保留二进制内容。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "action 如何从提交中读取已上传的字段和文件？",
    "options": [
      "await request.formData()，并用 get 或 getAll 按字段名读取",
      "在 action 中从 useLoaderData 读取",
      "仅从 request.json 读取",
      "从 URL searchParams 读取文件"
    ],
    "correctIndex": 0,
    "explanation": "Actions 用 formData() 解析提交内容，其中包含输入字段的文件条目。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "服务器端通常如何检测复选框的值？",
    "options": [
      "未选中时总是提交布尔值 false",
      "只能通过名为 checked 的隐藏输入",
      "看它是否存在于 FormData 中（通常为字符串 on），未选中时则不存在",
      "读取 cookie"
    ],
    "correctIndex": 2,
    "explanation": "未选中的复选框不提交任何内容，因此存在性检查是常见模式。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "为什么隐藏表单字段绝不能被信任用于授权或定价？",
    "options": [
      "隐藏字段默认加密",
      "用户可以在任何提交值到达服务器之前篡改它们",
      "框架会自动校验它们",
      "它们无法在浏览器工具中更改"
    ],
    "correctIndex": 1,
    "explanation": "所有客户端提交的值都不可信，必须在服务器上重新校验。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "框架表单对跨站 POST 有什么内置防护？",
    "options": [
      "同源检查，例如表单提交时校验 Origin 与 Host 是否一致",
      "自动 CAPTCHA 挑战",
      "加密每个字段",
      "完全禁用 cookie"
    ],
    "correctIndex": 0,
    "explanation": "框架会拒绝 Origin 不匹配的跨站表单提交，为应用表单增加 CSRF 防护。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "变更进行期间，如何在 UI 中减少重复提交？",
    "options": [
      "依赖服务器总是忽略重复项",
      "阻止 POST 后重定向",
      "根据 submitting 导航或 fetcher 状态禁用提交控件",
      "对变更使用 GET 表单"
    ],
    "correctIndex": 2,
    "explanation": "导航或 fetcher 的待处理状态使 UI 能在提交期间禁用按钮。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "fetchers"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "在其他页面的 loaders 方面，fetcher 与 useNavigation 有何不同？",
    "options": [
      "Fetchers 从不触发 loaders",
      "fetcher 可以在不改变当前位置的情况下加载或提交到非活跃路由",
      "Fetchers 总是导航",
      "Fetchers 仅在根路由中工作"
    ],
    "correctIndex": 1,
    "explanation": "Fetchers 把后台数据调用与当前位置解耦。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "navigation"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "当 fetcher.submit 定位到另一条路由的 action 时，其返回数据出现在哪里？",
    "options": [
      "仅在目标路由组件中",
      "自动合并到 loader 数据中",
      "在 document.title 中",
      "在该 fetcher.data 实例中，而非当前页面的 useActionData 中"
    ],
    "correctIndex": 3,
    "explanation": "每个 fetcher 拥有自己的数据，与路由的 action 数据相互独立。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "如何在同一页面使用多个独立的 fetchers？",
    "options": [
      "每条路由只能存在一个 fetcher",
      "多次调用 useFetcher，可选择使用不同的 key",
      "Fetchers 必须共享页面 fetcher",
      "使用一个 fetcher 并手动重新 fetch"
    ],
    "correctIndex": 1,
    "explanation": "每次 useFetcher 调用都是独立的；key 有助于识别和定位它们。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "当服务器 action 最终失败时，什么会更新乐观 UI？",
    "options": [
      "乐观值永远保留",
      "页面总是崩溃到边界",
      "action 数据以错误对象覆盖",
      "重新校验恢复权威的 loader 数据，取代乐观猜测"
    ],
    "correctIndex": 3,
    "explanation": "完成后的重新校验会把乐观 UI 与服务器真实情况对齐，包括错误情形。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "使用 fetcher 的常见乐观 UI 模式是什么？",
    "options": [
      "在 fetcher.state 为 submitting 时从 fetcher.formData 渲染待处理项",
      "提交前从 actionData 渲染",
      "用 document.cookie 保存待处理项",
      "隐藏列表直到 POST 完成"
    ],
    "correctIndex": 0,
    "explanation": "待处理的表单数据在 action 运行期间提供即时反馈。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "乐观列表中会出现什么临时客户端标识符问题？",
    "options": [
      "服务器 id 每次渲染都随机",
      "插入后 key 不能更改",
      "临时 id 之后必须在重新校验后与服务器 id 对齐",
      "乐观项在保存前不需要 key"
    ],
    "correctIndex": 2,
    "explanation": "乐观行通常使用临时 key，重新校验后会被真实记录取代。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "action 如何在仍以数据形式返回字段错误的同时声明 400 状态？",
    "options": [
      "抛出 data(errors, { status: 400 })",
      "仅在 URL 中带错误重定向",
      "在组件中设置状态",
      "返回 data(errors, { status: 400 })"
    ],
    "correctIndex": 3,
    "explanation": "data() 会把状态附加到返回数据上，因此错误仍可供表单使用。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "什么会清除路由的 actionData？",
    "options": [
      "该路由后续的导航或提交生命周期会取代或清除它",
      "除非浏览器关闭，否则永远不会清除",
      "仅硬重新加载",
      "仅当 action 抛出错误时"
    ],
    "correctIndex": 0,
    "explanation": "Action 数据是每次提交和导航状态的临时数据。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "为什么在表单和 fetchers 中 GET 不适合用于变更？",
    "options": [
      "GET 不能携带任何数据",
      "浏览器会阻止 GET 表单",
      "GET 请求被期望是安全的，并且可能被预取、缓存或重试",
      "按协议 actions 只接受 POST"
    ],
    "correctIndex": 2,
    "explanation": "变更应使用类似 POST 的方法，使缓存和预取永远不会触发副作用。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "对于重复的字段名，FormData.getAll 返回什么？",
    "options": [
      "仅最后一个值",
      "按顺序提交在该名称下的所有值组成的数组",
      "总是逗号连接的字符串",
      "重复时报错"
    ],
    "correctIndex": 1,
    "explanation": "getAll 保留多值字段，例如多选框和重复输入。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "没有 JavaScript 时，框架 Form 的渐进增强如何工作？",
    "options": [
      "浏览器原生地 POST 到 action URL，框架以重定向或 HTML 响应",
      "没有 JS 表单什么都不做",
      "需要 service worker",
      "用户会被送到静态页面"
    ],
    "correctIndex": 0,
    "explanation": "框架表单是真实的 HTML 表单，因此在水合之前和没有 JS 时也能工作。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "deployment"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "如果 JS 在 Form 的 onSubmit 中调用 e.preventDefault() 且别无其他，会发生什么？",
    "options": [
      "框架仍会提交",
      "action 总是运行",
      "浏览器提交被停止，除非代码手动提交，否则 action 不运行",
      "会自动发生重定向"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault 取消了框架控制的原生提交路径。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "fetcher.load 的错误如何呈现？",
    "options": [
      "它们作为错误出现在 fetcher.data 中",
      "它们冒泡到提交路由分支最近的 ErrorBoundary",
      "它们会被静默忽略",
      "它们总是变成 actionData"
    ],
    "correctIndex": 1,
    "explanation": "fetcher 加载期间抛出的 loader 错误遵循边界传播。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "error-boundaries"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "在 action 中就用户体验而言，返回错误与抛出错误有什么区别？",
    "options": [
      "抛出错误更好地显示内联字段错误",
      "返回总是显示边界",
      "没有区别",
      "返回会在仍渲染的表单中内联显示错误；抛出会用边界替换页面"
    ],
    "correctIndex": 3,
    "explanation": "内联反馈与完整错误页之间的选择是关键的用户体验区别。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "即使存在客户端校验，为什么还要在服务器上校验？",
    "options": [
      "服务器校验总是更快",
      "客户端检查只为用户体验且可绕过；服务器校验是安全边界",
      "客户端无法提交无效数据",
      "TypeScript 保证运行时安全"
    ],
    "correctIndex": 1,
    "explanation": "权威的校验和授权必须在 loaders 和 actions 中进行。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "fetcher POST 完成后 revalidate 会变成什么？",
    "options": [
      "因为 fetchers 跳过重新校验，它保持 idle",
      "它永远变成 submitting",
      "它导航到 fetcher 路由",
      "UseRevalidator 状态在活跃 loaders 刷新期间变为 loading，然后回到 idle"
    ],
    "correctIndex": 3,
    "explanation": "通过 fetchers 进行的变更也会触发对活跃数据的重新校验。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "同一页面的表单如何携带 fetcher 的目标路由？",
    "options": [
      "把 Form 或 fetcher 的 action prop 设为该路由路径",
      "设置带 route id 的 cookie",
      "提交后调用 useNavigate",
      "导入目标 action"
    ],
    "correctIndex": 0,
    "explanation": "action URL 决定由哪条路由的 action 处理提交。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "成功的 fetcher 加载在 fetcher.data 中返回什么？",
    "options": [
      "当前页面的 loader 数据",
      "上一次 POST 的 action 数据",
      "目标路由 loader 的返回值，与页面 loader 数据分开定型",
      "提交前为 undefined"
    ],
    "correctIndex": 2,
    "explanation": "fetcher.load 镜像了限定在该 fetcher 内的 loader 数据请求。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "创建资源后为什么 action 应返回重定向，而不是直接返回新数据？",
    "options": [
      "返回的数据无法定型",
      "HTTP 要求 POST 使用重定向",
      "Actions 不能返回对象",
      "重定向提供干净的 URL，支持可安全刷新的 PRG，并让 loaders 提供规范数据"
    ],
    "correctIndex": 3,
    "explanation": "PRG 使 URL 可分享，并避免刷新时重复提交。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "name 属性在框架表单中起什么作用？",
    "options": [
      "它们成为 action 在服务器端读取的 FormData 键",
      "它们自动设置 CSS class",
      "它们成为路由参数",
      "它们必须与组件状态的键匹配"
    ],
    "correctIndex": 0,
    "explanation": "服务器端 actions 按输入的 name 解析字段。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "useSubmit 与 fetchers 有何关系？",
    "options": [
      "它取代 loaders",
      "它总是创建一个 fetcher",
      "useSubmit 是无需渲染 Form 元素的 hook 式提交，使用导航语义",
      "它自动校验文件"
    ],
    "correctIndex": 2,
    "explanation": "useSubmit 通过路由器以编程方式提交，与 fetcher 类似但基于导航。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "fetchers"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "如果 action 重定向到另一页面，待处理的乐观 UI 会怎样？",
    "options": [
      "乐观状态跨页面保留",
      "乐观页面被重定向目标及其 loader 数据取代",
      "乐观期间重定向被忽略",
      "Fetchers 取消重定向"
    ],
    "correctIndex": 1,
    "explanation": "重定向会提交一次新导航，丢弃先前的乐观视图。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "navigation"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "loader 何时应使用 shouldRevalidate 对搜索变更返回 false？",
    "options": [
      "当更改无关的查询参数时，不应不必要地重新 fetch 昂贵的数据",
      "总是对任何导航都这样",
      "从不，这样会被忽略",
      "仅对 POST 请求"
    ],
    "correctIndex": 0,
    "explanation": "自定义 shouldRevalidate 可以比较 URL 以避免冗余的 loader 调用。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "loaders"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "fetcher.key 有助于什么？",
    "options": [
      "加密 fetcher 数据",
      "设置 cookie 名",
      "为 fetcher 提供稳定标识，使组件能按 key 查找它",
      "命名 loader params"
    ],
    "correctIndex": 2,
    "explanation": "带 key 的 fetchers 可以在树中其他位置用 useFetcher(key) 取回。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "资源风格的 action 用途是什么？",
    "options": [
      "渲染表单",
      "处理 POST 上传或类似 webhook 的端点，返回没有 UI 的 Response",
      "存储 session 数据",
      "取代 loaders"
    ],
    "correctIndex": 1,
    "explanation": "资源路由上的 actions 可以处理二进制或机器提交，并返回纯响应。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "file-uploads"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "文件输入在 action 中如何映射到 FormData 条目？",
    "options": [
      "自动映射为 base64 字符串",
      "映射为 URL 查询参数",
      "映射为 loader 数据",
      "映射为输入 name 下的 File 值，可用 get 或 getAll 取回"
    ],
    "correctIndex": 3,
    "explanation": "Multipart 提交会把 File 对象交付给服务器端 action。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "信任客户端生成的 id 在 actions 中有什么风险？",
    "options": [
      "Ids 总是加密的",
      "攻击者可以伪造 id，在没有服务器授权检查的情况下变更其他用户的记录",
      "框架会自动验证归属",
      "客户端 id 无法更改"
    ],
    "correctIndex": 1,
    "explanation": "Actions 必须在服务器上对照已认证用户对每个 id 进行授权。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "提交后 fetcher 的 loading 状态通常表示什么？",
    "options": [
      "仅正在下载文件上传",
      "等待水合",
      "发生了错误",
      "在回到 idle 之前重新校验 loaders 或加载后续数据"
    ],
    "correctIndex": 3,
    "explanation": "提交后，fetcher 进入 loading 直至重新校验完成。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "对于多字段表单，为什么 action 应返回结构化的错误对象而非纯字符串？",
    "options": [
      "组件能可靠地把消息映射到单个字段",
      "字符串无法渲染",
      "对象会自动聚焦输入框",
      "结构化数据仅能实现服务器端 i18n"
    ],
    "correctIndex": 0,
    "explanation": "按字段键控的错误使内联校验反馈更易维护。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "给定：export async function action({ request }) { const title = (await request.formData()).get(\"title\"); await db.create({ title }); return redirect(\"/posts\"); } 有效 POST 之后会发生什么？",
    "options": [
      "表单停留在原处，仅显示 actionData",
      "组件自动再次提交",
      "创建一条记录，客户端导航到 /posts 并获取新的 loader 数据",
      "渲染 ErrorBoundary"
    ],
    "correctIndex": 2,
    "explanation": "该 action 先修改数据再重定向（PRG），目标路由的 loader 会重新运行以获取新数据。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "给定：action 返回 data({ email: \"Invalid\" }, { status: 400 }); 时，该路由中的 useActionData 会收到什么？",
    "options": [
      "什么都收不到，因为状态 400 会抛错",
      "重定向到错误页面",
      "仅状态码",
      "对象 { email: \"Invalid\" }，且表单仍保持渲染"
    ],
    "correctIndex": 3,
    "explanation": "带状态码返回 data 会让载荷仍可作为 action 数据用于行内错误提示。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "给定 action 中 throw new Response(\"Nope\", { status: 403 }); 时，会渲染什么？",
    "options": [
      "最近的 ErrorBoundary，并显示 403",
      "表单，并把 Nope 放进 actionData",
      "静默重定向到首页",
      "loader 数据不变，且没有错误界面"
    ],
    "correctIndex": 0,
    "explanation": "抛出的 Response 会向上传播到边界，而不是成为 action 数据。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "给定 const f = useFetcher(); f.submit({ title: \"Hi\" }, { method: \"post\", action: \"/posts\" }); 提交期间，f.state 是什么？",
    "options": [
      "loading",
      "idle",
      "submitting",
      "success"
    ],
    "correctIndex": 2,
    "explanation": "fetcher 提交期间 state 为 submitting，直到 action 返回响应。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "给定 const f = useFetcher(); f.load(\"/api/stats\"); 解析完成后，统计数据位于什么地方？",
    "options": [
      "当前路由的 useLoaderData",
      "f.data",
      "useActionData",
      "仅导航状态"
    ],
    "correctIndex": 1,
    "explanation": "fetcher.load 会把目标 loader 的结果存到该 fetcher 实例上。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "给定列表项的删除 fetcher，组件检查 f.formData?.get(\"id\") === item.id && f.state !== \"idle\" 时，删除期间会显示什么？",
    "options": [
      "仅该项的乐观删除样式",
      "所有项都显示删除样式",
      "什么都不显示，因为 formData 不可用",
      "整页导航"
    ],
    "correctIndex": 0,
    "explanation": "把待处理 formData 与行 id 匹配，即可实现逐项乐观界面。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "给定 action 代码：const fd = await request.formData(); const agree = fd.get(\"agree\"); 复选框未勾选时，agree 是什么？",
    "options": [
      "字符串 \"false\"",
      "字符串 \"on\"",
      "null",
      "布尔值 false"
    ],
    "correctIndex": 2,
    "explanation": "未勾选的复选框不会出现在 FormData 中，因此 get 返回 null。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "给定 name=\"tag\" 的输入重复出现三次时，fd.getAll(\"tag\") 返回什么？",
    "options": [
      "仅第三个值",
      "按顺序排列的三个已提交值组成的数组",
      "单个逗号分隔字符串",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "getAll 会收集同名字段的每一个值。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "给定 <Form method=\"get\"><input name=\"q\" defaultValue=\"shoes\"/></Form> 提交后，导航到哪里？",
    "options": [
      "向 action 发起 POST",
      "/shoes 路径",
      "没有 JS 表单则什么都不发生",
      "当前 action URL，并附带 ?q=shoes"
    ],
    "correctIndex": 3,
    "explanation": "GET 表单会把字段编码进查询字符串。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "给定 const nav = useNavigation(); 在 Form POST 期间，nav.state 和 nav.formData 分别是什么？",
    "options": [
      "loading 且无 form data",
      "submitting，且待处理字段可用",
      "idle 并带有 action 数据",
      "submitting 并带有 loader 数据"
    ],
    "correctIndex": 1,
    "explanation": "表单提交表现为 submitting 导航状态，且 formData 可访问。",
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
    "question": "给定 shouldRevalidate({ actionResult, currentUrl, nextUrl }) { return actionResult !== undefined; } 在普通链接导航之后，loader 会怎么样？",
    "options": [
      "始终重新运行",
      "重定向",
      "抛错",
      "由于没有 action 结果，该导航时被跳过"
    ],
    "correctIndex": 3,
    "explanation": "这个判断把重新验证与变更绑定起来，普通导航会被跳过。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "给定 const revalidator = useRevalidator(); revalidator.state 为 \"loading\" 时，正在发生什么？",
    "options": [
      "由于重新验证调用或变更，活动中的 loader 正在重新运行",
      "表单正在提交",
      "浏览器离线",
      "水合失败"
    ],
    "correctIndex": 0,
    "explanation": "revalidator 的 loading 状态表示 loader 重新验证进行中。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "给定向 /other 发起的 fetcher POST 返回数据时，当前页面 useActionData 收到什么？",
    "options": [
      "返回数据合并进页面",
      "/other 的 loader 数据",
      "什么都收不到；结果位于该 fetcher.data 中",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "跨路由 fetcher 的结果只限于该 fetcher 实例。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "actions"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "给定 <Form encType=\"multipart/form-data\"><input type=\"file\" name=\"avatar\"/></Form> 时，action 通过什么读取文件？",
    "options": [
      "request.json().avatar",
      "searchParams.get(\"avatar\")",
      "useLoaderData",
      "formData.get(\"avatar\")，得到 File"
    ],
    "correctIndex": 3,
    "explanation": "multipart 表单会按输入名称提供 File 条目。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "forms"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "给定除 <Form onSubmit={(e) => e.preventDefault()}> 之外没有其他代码时，提交它会怎样？",
    "options": [
      "什么都到不了 action",
      "action 仍会运行",
      "fetcher 自动提交",
      "页面导航到 action URL"
    ],
    "correctIndex": 0,
    "explanation": "preventDefault 会取消框架提交，除非代码手动提交。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "给定 action 校验后未用 data() 返回 { errors: { title: \"Required\" } } 时，组件从哪里读取 errors？",
    "options": [
      "useLoaderData",
      "仅 fetcher.data",
      "该路由的 useActionData（或 actionData prop）",
      "URL 查询参数"
    ],
    "correctIndex": 2,
    "explanation": "返回的 errors 是 action 数据，与 loader 数据不同。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "给定两个 fetcher：a = useFetcher(\"a\") 和 b = useFetcher(\"b\")，提交 a 会更新什么？",
    "options": [
      "两个 fetcher 的数据",
      "仅 a.data 和 a.state；b 保持独立",
      "直接更新页面 loader 数据",
      "全局 fetcher 状态"
    ],
    "correctIndex": 1,
    "explanation": "独立的 fetcher 保持各自独立的状态和数据。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "给定乐观代码在 submitting 期间渲染 fetcher.formData.get(\"title\") 时，服务器重新验证后列表显示什么？",
    "options": [
      "权威的服务器记录，包括新项",
      "只有乐观标题，且一直如此",
      "刷新前列表为空",
      "已提交的 FormData 对象"
    ],
    "correctIndex": 0,
    "explanation": "重新验证会用服务器真相替换乐观占位符。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "给定：export async function action({ request }) { if (request.method !== \"POST\") throw new Response(null, { status: 405 }); ... } 向该路由发 fetcher GET load 时由什么处理？",
    "options": [
      "仅通过 fetcher 用 405 处理的 action",
      "GET 被阻止，什么都不处理",
      "loader，而不是 action",
      "组件渲染"
    ],
    "correctIndex": 2,
    "explanation": "GET 请求面向 loader；action 中的方法守卫只适用于变更动词。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "loaders"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "给定通常售价 100 的商品带有隐藏输入 name=\"price\" value=\"1\" 时，安全的 action 必须做什么？",
    "options": [
      "因为表单由服务器渲染，所以信任 1",
      "忽略已提交价格，或根据服务器数据和授权重新核查",
      "用 session cookie 哈希它",
      "传给 loader 仅作校验"
    ],
    "correctIndex": 1,
    "explanation": "隐藏字段可以被篡改；定价和权限由服务器决定。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "给定来自 evil.example 的跨站 POST 表单提交到应用 action，同源检查通常导致什么？",
    "options": [
      "action 运行并设置 cookie",
      "仅记录警告",
      "重定向到恶意站",
      "在 action 运行前用客户端错误响应拒绝提交"
    ],
    "correctIndex": 3,
    "explanation": "Origin 与 Host 的校验能阻止跨站表单提交。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "给定提交按钮 disabled={nav.state === \"submitting\"} 时，提交期间按钮是什么状态？",
    "options": [
      "始终启用",
      "禁用，从而减少意外重复提交",
      "从 DOM 中移除",
      "转换为链接"
    ],
    "correctIndex": 1,
    "explanation": "待处理导航状态可驱动控件禁用。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "给定 fetcher.submit(new FormData(form), { method: \"post\" }) 且表单无 action prop 时，提交目标是什么？",
    "options": [
      "始终是根 action",
      "最近的父 loader",
      "任意已匹配路由",
      "当前路由的 action"
    ],
    "correctIndex": 3,
    "explanation": "未显式指定 action 时，提交默认指向当前路由。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "forms"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "给定在 /search 执行 useSubmit()( { q: \"x\" }, { method: \"get\" } ) 时，结果是什么？",
    "options": [
      "导航到 /search?q=x，并重新运行 loader 获取搜索数据",
      "仅后台 fetcher 结果",
      "调用 action",
      "POST 变更"
    ],
    "correctIndex": 0,
    "explanation": "带 GET 的 useSubmit 导航行为如同搜索表单提交。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "navigation"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "给定创建后 action 返回 redirect(\"/posts/1\") 时，刷新结果页面会怎样？",
    "options": [
      "重复提交表单并重复创建记录",
      "再次运行 action",
      "重新 GET 页面，不再重提创建 POST",
      "显示空白表单"
    ],
    "correctIndex": 2,
    "explanation": "PRG 让刷新变成对新资源的安全 GET。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "navigation"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "给定 fetcher 的 POST action 刚返回后处于 loading 状态时，loader 正在做什么？",
    "options": [
      "下载页面 HTML",
      "重试 POST",
      "等待水合",
      "在 fetcher 回到 idle 之前重新验证活动路由数据"
    ],
    "correctIndex": 3,
    "explanation": "fetcher 的 loading 状态紧跟提交阶段，发生在重新验证期间。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "给定：const fd = await request.formData(); const file = fd.get(\"doc\"); if (!(file instanceof File)) return data({ error: \"File required\" }, { status: 400 }); 未选择文件时，用户会看到什么？",
    "options": [
      "再次显示表单并附带返回的错误信息",
      "ErrorBoundary 文件错误",
      "空白提交",
      "创建出空文档"
    ],
    "correctIndex": 0,
    "explanation": "带 400 返回数据会让用户留在表单上并看到反馈。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "file-uploads"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "给定复选框模式：fd.get(\"newsletter\") !== null，已提交的勾选状态为 on 时，该检查给出什么布尔值？",
    "options": [
      "false",
      "字符串 on 本身作为布尔值",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "是否存在于 FormData 中是可靠的勾选信号。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "给定在普通 Form 列表中使用 useNavigation().formData 的乐观界面，完成之后但在重新验证之前，渲染列表依赖什么？",
    "options": [
      "持久化的导航 formData",
      "重新验证刷新的 loader 数据",
      "local storage 副本",
      "一直回显 action 返回值"
    ],
    "correctIndex": 1,
    "explanation": "导航 formData 在提交后清除；由重新验证的 loader 数据接管。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "navigation"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "给定 action 隐式返回 undefined 时，框架行为最好描述为？",
    "options": [
      "action 数据为 undefined，且可能出现开发警告；应显式返回数据或重定向",
      "自动重定向到首页",
      "始终抛 TypeError",
      "复用之前的 action 数据"
    ],
    "correctIndex": 0,
    "explanation": "action 应显式返回数据或 Response，避免歧义。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "给定 fetcher.load(\"/missing\") 且无路由匹配时，结果以何种形式呈现？",
    "options": [
      "fetcher.data 包含空对象",
      "静默的 idle 状态",
      "由最近的 ErrorBoundary 以 404 处理的错误",
      "重定向到首页"
    ],
    "correctIndex": 2,
    "explanation": "失败的 fetcher 加载遵循正常的错误传播。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "error-boundaries"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "给定表单字段只是普通输入名称 user[email] 时，action 必须如何解析键？",
    "options": [
      "由框架自动生成嵌套对象",
      "作为字面 FormData 键字符串，除非应用自己实现方括号解析",
      "URL 参数",
      "Cookie"
    ],
    "correctIndex": 1,
    "explanation": "FormData 键是扁平字符串；嵌套命名是应用层需手动解析的约定。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "给定 action 两次使用 request.formData() 时，为何第二次 await request.formData() 通常在框架 action 中仍可工作，但在其他地方原始请求体却不行？",
    "options": [
      "浏览器中请求体可无限读取",
      "formData 缓存在 Response 上而非 Request",
      "action 会重发请求",
      "框架为 action 解析请求体，所以 formData 是受支持的 API；action 之外的原始请求克隆规则不同"
    ],
    "correctIndex": 3,
    "explanation": "在 action 中使用受支持的 formData API，而非手动读取请求体。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "给定删除按钮表单提交 id=3，并以 navigation.formData 为键做乐观移除时，submitting 期间该行显示什么？",
    "options": [
      "无法有任何视觉变化",
      "因 id 3 与待处理表单数据匹配，该行显示为待删除样式",
      "仅整页 loading 指示器",
      "在所有情况下服务器确认前都永久移除该行"
    ],
    "correctIndex": 1,
    "explanation": "待处理表单数据与 id 匹配会驱动乐观删除样式。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "forms"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "给定 action 返回 data(null, { status: 204 }); 时，useActionData 收到什么？",
    "options": [
      "ErrorBoundary",
      "重定向",
      "之前的 action 数据",
      "null 作为 action 数据，并带 204 响应意图供 fetcher 使用"
    ],
    "correctIndex": 3,
    "explanation": "data() 可为变更端点携带 null 载荷并附带显式状态码。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "typescript"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "给定搜索页 loader 读取 q 并使用 GET 表单时，从 ?q=a 导航到 ?q=b 会触发什么？",
    "options": [
      "URL 已变且 searchParams 现给出 b，因此 loader 重新运行",
      "什么都不发生，因为 GET 表单跳过 loader",
      "仅组件用旧值 a 重新渲染",
      "改为调用 action 而非 loader"
    ],
    "correctIndex": 0,
    "explanation": "搜索导航由 loader 驱动；新的查询值会生成新的 loader 数据。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "loaders"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "给定 POST 时 fetcher 状态从 submitting 转到 loading 再转到 idle，中间的 loading 阶段意味着什么？",
    "options": [
      "action 运行了两次",
      "上传重试",
      "重新验证或后续加载进行中",
      "浏览器离线队列"
    ],
    "correctIndex": 2,
    "explanation": "action 之后的 loading 涵盖重新验证，直至回到 idle。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "data-loading"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "给定检查所有权的 action：const post = await db.get(id); if (post.ownerId !== user.id) throw new Response(null, { status: 403 }); 另一用户编辑时结果是什么？",
    "options": [
      "因 id 公开而保存编辑",
      "FormData 错误信息字段",
      "静默成功",
      "403 ErrorBoundary 且不发生变更"
    ],
    "correctIndex": 3,
    "explanation": "action 中的服务器授权可防止篡改 id 的变更。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "authentication"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "给定同一 fetcher 实例上连续两次提交 fetcher 时，第一次期间的第二次提交通常会怎样？",
    "options": [
      "视时机替换/取代待处理的 fetcher 工作；使用独立 fetcher 可避免冲突",
      "始终完美排队",
      "始终同步抛错",
      "导航两次"
    ],
    "correctIndex": 0,
    "explanation": "复用同一 fetcher 做并发工作可能冲突；独立 fetcher 更安全。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "给定子路由组件内 method=\"post\" 且无 action prop 的 Form，哪一个 action 处理它？",
    "options": [
      "始终是根 action",
      "自动是父布局 action",
      "在上下文中渲染该表单的路由的 action（最近路由）",
      "没有显式 prop 则无 action"
    ],
    "correctIndex": 2,
    "explanation": "默认表单提交指向渲染路由的 action URL。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "给定校验结果以带状态 400 的 data 返回时，fetcher 提交的 HTTP 响应携带什么？",
    "options": [
      "始终状态 200",
      "状态 400，且错误载荷位于 fetcher.data 中",
      "重定向到表单页面",
      "ErrorBoundary 正文"
    ],
    "correctIndex": 1,
    "explanation": "data() 的状态码同样适用于 fetcher 响应。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "给定乐观项临时 id 为 tmp-1，重新验证后服务器 id 为 42 时，列表键应变为？",
    "options": [
      "权威 loader 数据中的 42",
      "一直是 tmp-1",
      "FormData 键",
      "每次渲染随机键"
    ],
    "correctIndex": 0,
    "explanation": "重新验证后要把临时乐观键与服务器记录对齐。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "data-loading"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "给定 request.formData() 条目迭代 forEach(([key, value]) => ...) 会产生哪些键值对？",
    "options": [
      "仅文本字段",
      "请求的请求头",
      "每个已提交字段的名称和值，包括文件对应的 File 对象",
      "loader 参数"
    ],
    "correctIndex": 2,
    "explanation": "FormData 条目会枚举所有已提交字段。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "给定 action 等待慢速外部 API 且客户端离开时，把 request.signal 传给 fetch 会怎样？",
    "options": [
      "保证完成",
      "信号触发时中止外部 fetch",
      "把它转换成 loader",
      "自动退避重试"
    ],
    "correctIndex": 1,
    "explanation": "传播 signal 可在请求中止时取消下游工作。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "data-loading"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "给定：if (fetcher.state === \"submitting\") return optimisticList; idle 之后组件应渲染什么？",
    "options": [
      "一直使用 fetcher.formData",
      "仅最后一次 action 数据",
      "刷新前什么都不渲染",
      "服务器 loader 数据（可能经 props 传入），而非待处理表单数据"
    ],
    "correctIndex": 3,
    "explanation": "乐观渲染是覆盖在权威 loader 数据之上的待处理状态层。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "给定 POST action 通过 throw redirect(\"/done\") 抛出 redirect() 时，fetcher 提交最终结果是什么？",
    "options": [
      "fetcher.data 包含重定向 URL 对象",
      "导航到 /done，而不是 fetcher.data 载荷",
      "ErrorBoundary",
      "静默无操作"
    ],
    "correctIndex": 1,
    "explanation": "抛出的重定向即便来自变更也会被作为导航跟随。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "fetchers"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "给定 email 和 password 字段提交到登录 action 时，name 属性如何成为服务器键？",
    "options": [
      "自动成为 user.email",
      "名为 email 的 Cookie",
      "URL 路径段",
      "formData.get(\"email\") 和 formData.get(\"password\")"
    ],
    "correctIndex": 3,
    "explanation": "输入名称在 action 中直接映射为 FormData 键。",
    "docUrl": "https://reactrouter.com/start/framework/forms-and-uploads",
    "topics": [
      "forms",
      "authentication"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "给定 shouldRevalidate 无条件返回 false 时，action 之后页面可能显示什么？",
    "options": [
      "直到强制重新验证或导航前一直是旧的 loader 数据",
      "无论如何都是新数据",
      "错误",
      "action 数据合并进 loader"
    ],
    "correctIndex": 0,
    "explanation": "退出重新验证是以新鲜度换取请求节省。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "data-loading",
      "actions"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "给定 fetcher.load 到的路由其 loader 抛出重定向时，fetcher 最终到哪里？",
    "options": [
      "fetcher.data 等于 Response",
      "ErrorBoundary 302 文本",
      "跟随重定向到目标页面/数据，而非存储重定向载荷",
      "idle 且无变化"
    ],
    "correctIndex": 2,
    "explanation": "loader 的重定向在数据协议中也是导航指令。",
    "docUrl": "https://reactrouter.com/api/hooks/useFetcher",
    "topics": [
      "fetchers",
      "loaders"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "给定 action 对 Form POST 用 JSON API 风格的请求体而非 formData 解析时，正确解析是什么？",
    "options": [
      "multipart 表单用 request.json()",
      "文件字段用 searchParams",
      "字段用 Cookie",
      "表单 POST 用 await request.formData()；JSON 解析属于带 JSON 请求体的 API 风格端点"
    ],
    "correctIndex": 3,
    "explanation": "让请求体解析器与已提交的 encType 匹配。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "forms"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "当 loader 或 action 抛出意外错误时，渲染哪个组件？",
    "options": [
      "已匹配路由分支中最近的 ErrorBoundary 导出",
      "始终是浏览器原生错误页面",
      "带部分数据的默认组件",
      "自动重定向到首页"
    ],
    "correctIndex": 0,
    "explanation": "ErrorBoundary 导出会捕获抛出的错误，并带状态处理渲染备用界面。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "ErrorBoundary 如何检查抛出的 Response 状态？",
    "options": [
      "在所有情况下直接读取 error.status",
      "解析 document.title",
      "用框架/数据 API 中的 isRouteErrorResponse(error)",
      "仅在服务器日志中查看"
    ],
    "correctIndex": 2,
    "explanation": "isRouteErrorResponse 可缩小抛出的 Response 类型，使边界按状态和数据分支。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "根 ErrorBoundary 通常应渲染什么？",
    "options": [
      "仅无 html 的片段",
      "包含 Meta、Links 和 Scripts 的完整 HTML 文档外壳，确保错误页面是有效文档",
      "失败路由的 loader 数据",
      "重定向响应"
    ],
    "correctIndex": 1,
    "explanation": "根边界会替代根布局，因此位于根时必须输出完整文档。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "为什么要在 ErrorBoundary 界面中区分 404 和 500？",
    "options": [
      "未找到页面应提供恢复导航，而服务器错误应避免泄露内部信息",
      "边界中无法读取状态",
      "500 页面必须向用户显示堆栈跟踪",
      "404 必须始终重定向到首页"
    ],
    "correctIndex": 0,
    "explanation": "isRouteErrorResponse 让边界能呈现相应信息并隐藏实现细节。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "框架模式下，headers 导出接收到什么？",
    "options": [
      "仅请求头",
      "组件 props",
      "已匹配路由的 loader 和 action 请求头对象，用于合并成最终响应",
      "Cookie 密钥"
    ],
    "correctIndex": 2,
    "explanation": "headers() 接收 loaderHeaders 和 actionHeaders，并返回要发送的文档请求头。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "子路由 meta 导出如何与父 meta 相互作用？",
    "options": [
      "只渲染根 meta",
      "已匹配的 meta 结果会合并，后层/更深路由可覆盖 title 等条目",
      "子 meta 替换包括 charset 在内的所有父标签",
      "Meta 仅在服务器，永不到达 HTML"
    ],
    "correctIndex": 1,
    "explanation": "框架沿分支组合 meta 描述符；重复项如 title 由最深者胜出。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "根组件中 Links 组件的用途是什么？",
    "options": [
      "在页面之间创建导航链接",
      "加密资源",
      "设置响应头",
      "渲染路由贡献的样式表和预加载 link 描述符"
    ],
    "correctIndex": 3,
    "explanation": "Links 输出从路由模块收集的 link 标签，例如样式表。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "route-modules"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "公开 loader 数据的缓存头应如何设置？",
    "options": [
      "仅设置 meta 标签",
      "通过 data() 请求头或 headers 导出返回，使 HTTP 缓存遵守",
      "在客户端 useEffect 中设置",
      "仅在部署配置中设置"
    ],
    "correctIndex": 1,
    "explanation": "真正的缓存使用 loader/action 的 HTTP 头，再由 headers 导出合并。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "loader 重新验证与 HTTP 缓存有何区别？",
    "options": [
      "二者机制相同",
      "HTTP 缓存会重新运行 action",
      "重新验证只影响静态资源",
      "重新验证重新运行 loader 获取新数据；HTTP 缓存让浏览器或 CDN 复用响应而不访问服务器"
    ],
    "correctIndex": 3,
    "explanation": "框架重新验证是路由器层面的新鲜度；HTTP 缓存是传输层面的复用。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "data-loading"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "何时适合用 Cache-Control: private？",
    "options": [
      "个性化响应不应被共享缓存存储时，例如在未仔细分键情况下的用户面板",
      "公开营销页面",
      "sitemap.xml",
      "静态字体"
    ],
    "correctIndex": 0,
    "explanation": "private 指令可把用户专属 HTML 排除在共享缓存之外。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "流式返回 loader 的 Promise 有何作用？",
    "options": [
      "所有 loader 必须在任何 HTML 输出前完成",
      "流式仅适用于静态资源",
      "慢速数据在 Suspense/Await 边界中解析期间，外壳和较早界面可先渲染",
      "Promise 跳过服务器执行"
    ],
    "correctIndex": 2,
    "explanation": "延迟的 Promise 让文档得以流式输出，先显示快速内容。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Remix 风格数据加载中，哪种组件模式提供延迟 Promise 的值？",
    "options": [
      "useLoaderData 自动解包并带备用界面",
      "Promise 变成 Cookie",
      "只有 ErrorBoundary 能读取 Promise",
      "Await（或带 Promise 感知模式的 React Suspense），渲染已解析值与备用界面相对照"
    ],
    "correctIndex": 3,
    "explanation": "延迟值需要 Await/Suspense 边界，避免阻塞整个渲染。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "在 loader 中等待每一个 Promise 有什么风险？",
    "options": [
      "尽管主内容本可更早流式输出，慢速次级数据仍会阻塞整页",
      "无风险；阻塞是必需的",
      "类型变成可选",
      "禁用缓存"
    ],
    "correctIndex": 0,
    "explanation": "策略性等待与延迟决定首内容时间。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "框架模式中 session 通常以什么存储？",
    "options": [
      "仅明文 localStorage",
      "URL 查询字符串",
      "签名或加密的以 Cookie 为后端的 session 存储，或经 createSessionStorage 风格适配器的外部存储",
      "组件状态"
    ],
    "correctIndex": 2,
    "explanation": "createCookieSessionStorage 及相关适配器持久化受服务器信任的 session 数据。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "commitSession 做什么？",
    "options": [
      "在服务器读取 Cookie",
      "把 session 数据序列化进 Set-Cookie 头，更新客户端 Cookie",
      "销毁 session",
      "加密数据库"
    ],
    "correctIndex": 1,
    "explanation": "修改后再提交 session 会发出更新的 Cookie 响应头。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "destroySession 做什么？",
    "options": [
      "清除 session 数据并在客户端过期 Cookie",
      "删除用户账户",
      "全局使所有其他用户 session 失效",
      "轮换签名密钥"
    ],
    "correctIndex": 0,
    "explanation": "销毁 session 会结束当前浏览器 session 状态。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "为何要把密钥排除在 Cookie session 数据之外？",
    "options": [
      "Cookie 装不下字符串",
      "密钥会自动过期",
      "Cookie 数据即便为完整性而签名，客户端仍可见；签名不等于保密",
      "客户端能读取签名 Cookie"
    ],
    "correctIndex": 2,
    "explanation": "Cookie session 适合放 id 和标志；密钥应放在服务器存储中。",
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
    "question": "哪些 Cookie 属性可加固 session Cookie？",
    "options": [
      "设计上供 JavaScript 读取",
      "HttpOnly、HTTPS 上的 Secure、SameSite，以及合适的 Path 和过期时间",
      "不需要任何属性",
      "Domain 设为每个站点"
    ],
    "correctIndex": 1,
    "explanation": "HttpOnly 阻断 JS 窃取，Secure 要求 HTTPS，SameSite 限制跨站发送。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "在 loader 中，通常如何访问当前 session？",
    "options": [
      "自动从 useLoaderData 获取",
      "从 URL 参数获取",
      "同步从 localStorage 读取",
      "用 session 存储的 getSession 辅助函数解析 Cookie 头"
    ],
    "correctIndex": 3,
    "explanation": "服务器代码在 loader 和 action 中从请求 Cookie 头读取 session。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "sessions",
      "loaders"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "与框架 action 配合的良好认证模式是什么？",
    "options": [
      "把密码存进 Cookie",
      "在登录 action 中验证凭据，创建服务器后端的 session 标志，提交它，并重定向",
      "只在组件中检查认证",
      "信任客户端发送的用户 id"
    ],
    "correctIndex": 1,
    "explanation": "认证状态必须在服务器上建立并检查。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "记录的授权检查应在何处进行？",
    "options": [
      "仅在组件隐藏按钮中",
      "在 CSS 可见性规则中",
      "仅在客户端路由器中",
      "读取或变更前在服务器的 loader 和 action 中"
    ],
    "correctIndex": 3,
    "explanation": "隐藏界面不是授权；服务器 loader/action 强制所有权。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "loader 如何与众多路由共享当前用户？",
    "options": [
      "经服务器加载上下文，或在每个 loader/action 中读取的 session 辅助工具",
      "经全局客户端变量",
      "经 loader 参数注入",
      "仅在组件中经 document.cookie"
    ],
    "correctIndex": 0,
    "explanation": "服务器上下文和 session 辅助工具可可靠地向数据函数分发认证信息。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "在 action 中信任 FormData 的用户 id 有何危险？",
    "options": [
      "FormData id 由框架签名",
      "隐藏字段中的 id 经过加密",
      "攻击者可提交其他 id，因此必须相对于 session 用户验证所有权",
      "路由器会检查所有权"
    ],
    "correctIndex": 2,
    "explanation": "服务器 action 必须重新授权 id，绝不能继承客户端的信任。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "密码应如何存储？",
    "options": [
      "明文以便快速登录",
      "为速度用 MD5",
      "存进 session Cookie",
      "用 bcrypt 或 argon2 等慢速自适应哈希，绝不用明文或可逆加密"
    ],
    "correctIndex": 3,
    "explanation": "凭据存储使用带每用户盐的专用密码哈希，盐已内置于算法中。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "登录受到什么 session 固定问题的影响？",
    "options": [
      "权限变化如登录时应轮换 session 标识符，防止固定攻击",
      "Session 永不改变 id",
      "固定只是 CSS 问题",
      "Cookie 可防止所有攻击"
    ],
    "correctIndex": 0,
    "explanation": "登录后重新生成 session 状态可降低固定风险。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "文件上传通常如何在 action 中处理？",
    "options": [
      "经 loader 的 searchParams 发送",
      "由路由器自动存储",
      "解析为 multipart FormData，校验，然后流式写入或写入存储，失败时以数据形式返回错误",
      "从 Cookie 读取"
    ],
    "correctIndex": 2,
    "explanation": "action 接收 File 条目，并决定持久化与校验。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "为什么要在服务器上校验文件类型和大小？",
    "options": [
      "所有浏览器的文件输入都会强制限制",
      "客户端检查可绕过，恶意文件绝不应受信任",
      "框架会自动扫描恶意软件",
      "类型无法伪造"
    ],
    "correctIndex": 1,
    "explanation": "服务器端限制和白名单是上传的安全边界。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "在 action 中存储上传后，良好的模式是什么？",
    "options": [
      "把元数据存入数据库，用 PRG 返回或重定向，并经受控路由或 CDN URL 提供文件",
      "始终把 base64 嵌入 loader 数据",
      "在 HTML 中暴露原始服务器路径",
      "把 File 对象作为 action 数据返回"
    ],
    "correctIndex": 0,
    "explanation": "元数据加受控提供可让上传既安全又可缓存。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "public, max-age=31536000, immutable 对带指纹静态资源意味着什么？",
    "options": [
      "永不缓存",
      "按用户私有缓存",
      "内容变化时 URL 也改变，因此长期共享缓存是安全的",
      "每次请求都重新验证"
    ],
    "correctIndex": 2,
    "explanation": "哈希过的资源 URL 可在浏览器和 CDN 中激进缓存。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "stale-while-revalidate 对公开页面有何用处？",
    "options": [
      "迫使每个访客等待",
      "立即提供缓存内容，同时后台刷新，为下一位访客更新",
      "变更后禁用缓存",
      "认证用户"
    ],
    "correctIndex": 1,
    "explanation": "SWR 头在公开响应的新鲜度与速度之间取得平衡。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "部署适配器负责什么？",
    "options": [
      "编写路由组件",
      "默认存储 session",
      "自动优化图片",
      "把符合 Web 标准的请求处理器桥接到特定运行时或平台服务器及构建输出"
    ],
    "correctIndex": 3,
    "explanation": "Node、Cloudflare 或 Deno 预设之类的适配器在各平台上运行框架处理器。",
    "docUrl": "https://reactrouter.com/start/framework/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "服务器适配器通常如何创建请求处理器？",
    "options": [
      "仅导出组件",
      "用 createRequestHandler(build, mode) 风格把处理器接到平台请求/响应周期",
      "经数据库驱动",
      "经 CSS loader"
    ],
    "correctIndex": 1,
    "explanation": "适配器的构建对象会喂给渲染文档和数据请求的处理器。",
    "docUrl": "https://reactrouter.com/start/framework/deployment",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "项目站点部署为何要正确配置基础路径？",
    "options": [
      "基础路径只影响 TypeScript",
      "子路径从不影响资源",
      "CDN 忽略路径",
      "若资源在子路径下提供，绝对资源 URL 会 404，除非基础路径匹配"
    ],
    "correctIndex": 3,
    "explanation": "相对或与仓库匹配的 Vite 基础路径可让构建资源在所服务的子路径下加载。",
    "docUrl": "https://reactrouter.com/start/framework/deployment",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "框架模式下 clientEntryPoint / 入口定制用于什么？",
    "options": [
      "控制客户端水合入口和文档外壳集成点",
      "数据库迁移",
      "表单编码",
      "Session 密钥"
    ],
    "correctIndex": 0,
    "explanation": "入口文件为客户端包接线水合和根文档。",
    "docUrl": "https://reactrouter.com/start/framework/deployment",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "生成的 Route 类型如何提高 loader 数据的安全性？",
    "options": [
      "它们校验运行时数据",
      "它们替代服务器校验",
      "组件 props 由 loader 返回值推断，在编译时捕获不匹配",
      "它们生成 API 客户端"
    ],
    "correctIndex": 2,
    "explanation": "类型生成静态关联生产者与消费者的形状，而非运行时保证。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "satisfies Route.ActionArgs 风格的类型标注有什么帮助？",
    "options": [
      "加密表单数据",
      "设置 HTTP 头",
      "生成路由",
      "确保导出的 loader/action 符合预期的参数和返回形状"
    ],
    "correctIndex": 3,
    "explanation": "用生成的类型约束导出可早期捕获签名漂移。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "尽管有生成的类型，为何仍要在运行时校验 loader 输出？",
    "options": [
      "外部 API 和数据库返回的形状在运行时可能违反假定的类型",
      "类型会在生产环境运行",
      "校验只针对组件",
      "生成的类型会净化数据"
    ],
    "correctIndex": 0,
    "explanation": "静态类型不保证不可信的运行时载荷。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "在经典模板中没有生成类型时，如何给 loaderData 标注类型？",
    "options": [
      "到处强制转换为 any",
      "手动声明全局接口",
      "使用 useLoaderData<typeof loader>()，让钩子从 loader 函数类型推断",
      "用 useActionData 标注 loader 类型"
    ],
    "correctIndex": 2,
    "explanation": "泛型形式把钩子结果类型与 loader 返回类型绑定。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "useActionData<typeof action>() 上的泛型提供什么？",
    "options": [
      "运行时校验",
      "无需强制转换即可有类型地访问 action 返回数据",
      "自动重定向",
      "Session 数据"
    ],
    "correctIndex": 1,
    "explanation": "钩子泛型会为组件代码推断 action 返回类型。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "actions"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "乐观界面的授权注意事项是什么？",
    "options": [
      "乐观渲染不应暗示服务器已接受一项可能仍被拒绝的变更",
      "乐观界面绕过服务器",
      "服务器始终与界面一致",
      "授权发生在 CSS 中"
    ],
    "correctIndex": 0,
    "explanation": "待处理界面是暂定的，直到重新验证确认服务器状态。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "authentication"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "待处理的文件上传应如何给出反馈？",
    "options": [
      "在选中文件时就假定成功",
      "仅在边界中隐藏错误",
      "用 fetcher/导航 submitting 显示进度或待处理状态，然后经重新验证的元数据确认",
      "把 File 对象存进 loader 数据"
    ],
    "correctIndex": 2,
    "explanation": "上传完成是在 action 与重新验证落定之后才知道的。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "optimistic-ui"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "哪种模式能干净地支持登出？",
    "options": [
      "仅清除 localStorage 的 GET 链接",
      "销毁 session、提交过期 Cookie 并重定向到公开页面的 POST action",
      "经 CSS 删除 Cookie",
      "无服务器 action 的重定向"
    ],
    "correctIndex": 1,
    "explanation": "登出是一项变更，应经 action 销毁服务器 session 状态。",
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
    "question": "SameSite=Lax 的 session Cookie 行为与 Strict 有何不同？",
    "options": [
      "Lax 禁用 Cookie",
      "Strict 允许 JS 访问",
      "没有区别",
      "Lax 在顶级 GET 导航时仍发送 Cookie；Strict 在跨站请求时保留不发送"
    ],
    "correctIndex": 3,
    "explanation": "SameSite 等级在可用性与跨站请求暴露之间调节。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "昂贵的公开页面背后的昂贵 loader 能从什么获益？",
    "options": [
      "禁用所有缓存",
      "HTTP 缓存头加 CDN 缓存，同时让个性化变体保持私有",
      "更长的数据库查询",
      "含密钥的仅客户端 loader"
    ],
    "correctIndex": 1,
    "explanation": "缓存头把重复工作移给浏览器/CDN 处理公开数据。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "loaders"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "为何避免内部框架路由使用 `<a href>` 整页重载？",
    "options": [
      "锚点无法内部导航",
      "链接仅供外部站点",
      "整页重载对 SPA 路由更快",
      "Link 无需文档请求即可实现客户端转场、预取并保留应用状态"
    ],
    "correctIndex": 3,
    "explanation": "框架 Link 让导航保持在 SPA 数据协议内。",
    "docUrl": "https://reactrouter.com/api/components/Link",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "loader 如何使用 fetch 调用内部 API 路由？",
    "options": [
      "按需转发传入请求头或 signal 来请求其 URL",
      "导入它的组件",
      "只有浏览器 fetch 能调用路由",
      "内部调用始终跳过 loader"
    ],
    "correctIndex": 0,
    "explanation": "服务器 loader 可获取自身端点，同时为认证和取消转发 Cookie 或 signal。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "带 property og:title 的 meta 描述符生成什么？",
    "options": [
      "HTTP 响应头",
      "标题的表单字段",
      "用于社交分享卡片的 Open Graph 标题 meta 标签",
      "Session Cookie"
    ],
    "correctIndex": 2,
    "explanation": "带 property 的 meta 描述符渲染与 HTTP 头不同的社交 meta 标签。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "多个已匹配路由导出 headers 时，最终文档头集合如何决定？",
    "options": [
      "仅查根 headers 导出",
      "headers 导出无法设置 Cache-Control",
      "所有导出都在浏览器运行",
      "每路由的 headers 导出都可合并或覆盖 loader 和 action 请求头，最深路由通常控制其响应"
    ],
    "correctIndex": 3,
    "explanation": "每路由的 headers 导出组合其分段的最终响应头。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "clientAction 用于什么？",
    "options": [
      "在浏览器中处理提交，而非（或在）服务器 action 之前，用于仅客户端变更",
      "替代 loader 处理安全数据",
      "构建静态页面",
      "设置 session Cookie"
    ],
    "correctIndex": 0,
    "explanation": "clientAction 在导航期间客户端运行，不得持有密钥。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "route-modules"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "即便外壳已登录，为何已认证 HTML 通常应避免公开 CDN 缓存？",
    "options": [
      "CDN 根本无法缓存 HTML",
      "认证普遍禁止缓存",
      "共享缓存中的个性化数据若头或键错误，会跨用户泄露",
      "Session 会在缓存中过期"
    ],
    "correctIndex": 2,
    "explanation": "private 或 no-store 头可保护每用户响应，避免进入共享缓存。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "给定 ErrorBoundary 代码：if (isRouteErrorResponse(error)) return <p>{error.status} {error.statusText}</p>; return <p>Unexpected</p>; 且抛出 Response 404 时，输出是什么？",
    "options": [
      "每个错误都输出 Unexpected",
      "404 Not Found（来自抛出 Response 的状态行）",
      "原始打印错误对象",
      "重定向到首页"
    ],
    "correctIndex": 1,
    "explanation": "isRouteErrorResponse 缩小了抛出的 Response 类型，使状态界面得以渲染。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "typescript"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "给定 export function headers({ loaderHeaders }) { return { \"Cache-Control\": loaderHeaders.get(\"Cache-Control\") ?? \"public, max-age=60\" }; } 且 loader 无缓存头时，文档得到什么？",
    "options": [
      "Cache-Control public, max-age=60",
      "loader 未设置则无头",
      "默认 private",
      "强制 max-age=0"
    ],
    "correctIndex": 0,
    "explanation": "headers 导出中的回退值提供了公开缓存指令。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "caching"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "给定父 meta title 为 \"Shop\"，子 meta title 为 \"Shoes\" 时，渲染出的 title 是什么？",
    "options": [
      "Shop，因为根胜出",
      "拼接两个 title",
      "Shoes",
      "嵌套时无 title"
    ],
    "correctIndex": 2,
    "explanation": "更深路由的 meta 覆盖重复项如 title。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "给定 loader 返回 data(rows, { headers: { \"Cache-Control\": \"public, max-age=30\" } })，且 headers 导出转发它时，CDN 可能做什么？",
    "options": [
      "不论如何都为每个访客重新运行 loader",
      "根据请求头把数据/文档响应缓存 30 秒",
      "存进 session Cookie",
      "把它转换成 action"
    ],
    "correctIndex": 1,
    "explanation": "转发的缓存头让共享缓存在 max-age 内复用响应。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "meta-and-headers"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "给定 session 存储：const [session, commit] = await storage.getSession(req.headers.get(\"Cookie\")); session.set(\"userId\", id); return redirect(\"/\", { headers: { \"Set-Cookie\": await commit(session) } }); 什么被持久化？",
    "options": [
      "userId 仅存于服务器内存",
      "密码 Cookie",
      "写入 localStorage 前什么都不持久化",
      "已更新 session Cookie 发送到浏览器，其中包含 userId"
    ],
    "correctIndex": 3,
    "explanation": "提交已变更的 session 会发出 Set-Cookie，使后续请求携带它。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "给定 loader 代码解构延迟 Promise：const data = { item: slowPromise }; return data; 组件使用 <Await resolve={data.item}> 时，resolve 前显示备用界面，之后渲染什么？",
    "options": [
      "Promise 对象本身以文本呈现",
      "Await 子元素内解析出的项值",
      "loader 重跑",
      "ErrorBoundary"
    ],
    "correctIndex": 1,
    "explanation": "Await 在解析后解包延迟 Promise 值以供渲染。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "给定处理上传的 action：const file = formData.get(\"doc\"); if (!file || typeof file === \"string\") return data({ error: \"Choose a file\" }, { status: 400 }); 无文件时用户看到什么？",
    "options": [
      "ErrorBoundary",
      "创建的空文档",
      "成功的重定向",
      "表单加返回的错误，状态 400"
    ],
    "correctIndex": 3,
    "explanation": "缺少文件时校验返回行内错误数据，而非抛错。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "给定带认证的 loader：const user = await getUser(request); if (!user) throw redirect(\"/login?from=/admin\"); 未认证的 /admin 请求最终到哪里？",
    "options": [
      "/login，并保留 from=/admin 供登录后重定向",
      "带空用户的管理员页",
      "始终是 403 边界",
      "无返回路径的首页"
    ],
    "correctIndex": 0,
    "explanation": "守卫 loader 重定向未认证用户，同时保留意图。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "loaders"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "给定更新他人帖子的 action，代码检查 post.ownerId !== sessionUserId 并抛 403 时，结果是什么？",
    "options": [
      "因 id 有效，更新成功",
      "行内返回字段错误",
      "不发生更新，并渲染 403 边界",
      "所有者被静默更改"
    ],
    "correctIndex": 2,
    "explanation": "action 中的所有权授权阻止跨用户变更。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "给定 headers：{ \"Set-Cookie\": await cookie.serialize(value, { httpOnly: true, secure: true, sameSite: \"lax\", path: \"/\" }) } 时，得到的 Cookie 是什么？",
    "options": [
      "页面 JS 在 HTTP 上可读",
      "存进 localStorage",
      "发送到每个域名",
      "HttpOnly、仅 HTTPS、Lax 且作用域为站点根路径的 Cookie"
    ],
    "correctIndex": 3,
    "explanation": "这些选项序列化了加固的 Cookie 属性。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "给定公开站点地图资源 loader 返回 XML Response 时，最合适的缓存姿态是什么？",
    "options": [
      "反映更新频率的较长公开缓存头",
      "始终 private no-store",
      "必需 session Cookie",
      "Action 数据模式"
    ],
    "correctIndex": 0,
    "explanation": "公开生成文档适合共享缓存。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "route-modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "给定 Route.ComponentProps 类型标注：function Page({ loaderData }: Route.ComponentProps) { return <p>{loaderData.count}</p>; } 且 loader 以字符串返回 { count: \"3\" } 时，渲染显示什么？",
    "options": [
      "生产环境运行时类型错误",
      "自动转换后的数字 3",
      "字符串 3，且 count 类型为 string 而非 number",
      "因类型会转换而为 undefined"
    ],
    "correctIndex": 2,
    "explanation": "生成的类型反映 loader 返回值；字符串按文本渲染。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "给定 const data = useLoaderData<typeof loader>(); 且 loader 返回 { user: { id: 1 } } 时，data.user.id 的类型是什么？",
    "options": [
      "自动为 any",
      "number（由 loader 返回值推断）",
      "因 URL id 是字符串，故为 string",
      "unknown，需要强制转换"
    ],
    "correctIndex": 1,
    "explanation": "泛型推断出确切的 loader 返回形状。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "给定乐观评论列表在 submitting 状态使用 fetcher.formData，且 action 拒绝了评论时，重新验证后列表显示什么？",
    "options": [
      "不含被拒绝乐观评论的服务器评论",
      "被拒绝评论一直存在",
      "空页面",
      "始终是边界错误"
    ],
    "correctIndex": 0,
    "explanation": "失败时重新验证会把乐观界面与权威数据对齐。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "给定登出 Form 提交到 /logout，其 action 销毁 session 并重定向到 /，提交后用户处于什么状态？",
    "options": [
      "浏览器重启前仍已登录",
      "被重定向到登录错误",
      "在公开首页未认证，且 session Cookie 已过期",
      "可从缓存访问 /admin"
    ],
    "correctIndex": 2,
    "explanation": "销毁并提交 session 会结束后续请求的认证。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "给定根 ErrorBoundary 仅渲染 <p>Oops</p>、无 html/head 时，同级根错误仍产生什么？",
    "options": [
      "自动完美有效的 HTML",
      "文档结构无效，因为根边界替代了外壳",
      "loader 数据回退",
      "自动插入 Meta"
    ],
    "correctIndex": 1,
    "explanation": "根边界必须自己渲染完整文档外壳。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "route-modules"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "给定平台服务器入口导入部署适配器构建时，其在请求时的职责是什么？",
    "options": [
      "仅在部署时渲染组件",
      "自动存储上传",
      "编译 TypeScript 路由",
      "为该平台的文档和数据请求提供框架处理器构建"
    ],
    "correctIndex": 3,
    "explanation": "适配器把框架构建接入平台服务器。",
    "docUrl": "https://reactrouter.com/start/framework/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "给定资源 URL /assets/app-abc123.js 带 Cache-Control public, max-age=31536000, immutable 时，重复访问会怎样？",
    "options": [
      "每次导航都重新获取",
      "在过期或新哈希 URL 出现前复用缓存资源且不重新验证",
      "运行 action",
      "使 session 过期"
    ],
    "correctIndex": 1,
    "explanation": "带指纹的资源可安全且不可变地缓存。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "给定 loader 在长时间查询前检查 request.signal 已中止并在中止时抛错，离开导航会导致什么？",
    "options": [
      "两页合并渲染",
      "因查询而留在旧页",
      "始终 500 边界",
      "过时 loader 工作停止，较新的路由数据胜出"
    ],
    "correctIndex": 3,
    "explanation": "取消可干净地丢弃已被取代的导航工作。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "data-loading"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "给定 meta() 返回 [{ title: \"Post\" }, { name: \"description\", content: desc }] 且根渲染 <Meta /> 时，head 包含什么？",
    "options": [
      "标题 Post 和内容为 desc 的 description meta",
      "仅 HTTP 头",
      "名为 description 的表单字段",
      "水合前什么都不包含"
    ],
    "correctIndex": 0,
    "explanation": "meta 描述符经 Meta 组件成为 head 标签。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "给定 Cookie session 数据因应用存入了密码而包含密码时，安全问题是什么？",
    "options": [
      "Cookie 中的密码会自动加密",
      "签名 Cookie 默认隐藏值",
      "持有 Cookie 值者可在客户端读取嵌入的密码数据",
      "浏览器无法读取自己的 Cookie"
    ],
    "correctIndex": 2,
    "explanation": "Cookie session 值客户端可见；切勿在其中存密钥。",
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
    "question": "给定上传 action 把 File 流式写入对象存储、设大小上限并在成功时返回 data({ url }) 时，表单组件用何反馈？",
    "options": [
      "把待处理 File 对象当作 URL",
      "Document.cookie",
      "路径参数",
      "带已存 url 的 action 数据或重新验证的 loader 元数据"
    ],
    "correctIndex": 3,
    "explanation": "上传成功反馈来自返回或重新验证的数据。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "给定 loader 抛 redirect(\"/login\")，但访客是 fetcher.load 调用者时，fetcher 通常最终得到什么？",
    "options": [
      "跟随导航到 /login，而非 fetcher.data 中的数据载荷",
      "fetcher.data 设为 Response",
      "idle 不变",
      "仅 ErrorBoundary 文本 302"
    ],
    "correctIndex": 0,
    "explanation": "loader 重定向在 fetcher 数据协议中也会被跟随。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "fetchers"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "给定 headers 导出合并：return new Headers(loaderHeaders); merged.set(\"X-Frame-Options\", \"DENY\"); 文档响应获得什么？",
    "options": [
      "仅 DENY，其余没有",
      "meta 标签",
      "loader 请求头加 X-Frame-Options DENY",
      "Cookie"
    ],
    "correctIndex": 2,
    "explanation": "headers 导出组合最终响应头。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "给定 CDN 部署上无缓存头的个性化 /settings loader 时，风险结果是什么？",
    "options": [
      "CDN 总能识别个性化",
      "若未设 private/no-store 头，共享缓存可能存下个性化 HTML",
      "仅靠请求头就加密私有数据",
      "路由器自动添加 private 默认值"
    ],
    "correctIndex": 1,
    "explanation": "个性化响应需要显式的私有缓存指令。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "给定流式代码等待 fastData，但把 slowData 延迟返回时，初始 HTML 包含什么？",
    "options": [
      "快速内容外壳，slowData 稍后流式进入",
      "slowData 解析前什么都没有",
      "仅错误边界",
      "slow Promise 序列化为文本"
    ],
    "correctIndex": 0,
    "explanation": "延迟慢速数据可实现渐进渲染。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "给定组件在不使用可选链的情况下访问 loaderData.items，而 loader 可能经 fetcher 以 400 返回 data() 错误形状时，安全模式是什么？",
    "options": [
      "假定两种形状一致",
      "对 fetcher 数据读 useLoaderData",
      "按 fetcher/action 状态和形状显式分支；不要把变更结果假定为 loader 形状",
      "把一切强制转为 any"
    ],
    "correctIndex": 2,
    "explanation": "fetcher 与 action 载荷有独立于 loader 数据的类型和生命周期。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "fetchers"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "给定登录 action 设置 session userId，随后在重定向到 /dashboard 时 commitSession 时，下一次到 /dashboard 的 loader 请求从何处读取 user？",
    "options": [
      "全局服务器变量",
      "登录重定向响应提交的 Cookie",
      "action 写入的 localStorage",
      "一直使用原始 POST 请求体"
    ],
    "correctIndex": 1,
    "explanation": "已提交的 Cookie 会随后续请求一起传递，供 session 读取。",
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
    "question": "给定 Vite 配置 base 为 ./、资源在项目子路径下提供时，构建后的资源标签引用什么 URL？",
    "options": [
      "在子路径下失效的绝对根 URL",
      "仅 CDN URL",
      "路由 loader URL",
      "能在所服务子路径下解析的相对资源 URL"
    ],
    "correctIndex": 3,
    "explanation": "相对基础路径让项目站点资源从嵌套路径加载。",
    "docUrl": "https://reactrouter.com/start/framework/deployment",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "给定登录时 argon2.verify(storedHash, password) 返回 false，action 应返回什么？",
    "options": [
      "把已存哈希细节交给客户端",
      "作为 action 数据返回通用的凭据无效错误，对攻击者反馈要友好",
      "始终 500 边界",
      "userId 未设置的 session"
    ],
    "correctIndex": 1,
    "explanation": "凭据校验失败返回统一的行内错误，不泄露账户细节。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "给定浏览器中只有文件输入 accept=\"image/png\" 时，恶意客户端仍可提交什么？",
    "options": [
      "按强制执行仅 PNG 文件",
      "accept 列表以外什么都不行",
      "自动加密文件",
      "任何文件类型，因为 accept 仅是选择器提示，服务器必须重新校验"
    ],
    "correctIndex": 3,
    "explanation": "服务器 action 校验是真正的文件类型边界。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "authentication"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "给定仅子路由上的 headers 导出设置 Cache-Control 时，已匹配子文档响应获得什么？",
    "options": [
      "子贡献的请求头按 headers 逻辑合并",
      "子路由请求头被忽略",
      "始终只应用根请求头",
      "改为 Cookie"
    ],
    "correctIndex": 0,
    "explanation": "已匹配路由的 headers 导出参与最终响应。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "给定 useFetcher().data 经 useFetcher<typeof action>() 模式等价方式标注类型时，值是什么？",
    "options": [
      "当前页面的 loader 数据",
      "需要强制转换的 any 对象",
      "该 fetcher 推断出的 action 返回数据",
      "导航状态"
    ],
    "correctIndex": 2,
    "explanation": "有类型 fetcher 会从目标 action 或 loader 泛型推断载荷。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "fetchers"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "给定延迟 loader Promise 在 Await 内稍后拒绝且有同级 ErrorBoundary 时，失败渲染什么？",
    "options": [
      "始终整文档 500",
      "保证静默空内容",
      "无限自动重试",
      "最近的、针对被拒绝 Promise 的 ErrorBoundary 回退"
    ],
    "correctIndex": 3,
    "explanation": "流式失败像其他抛出错误一样冒泡到边界。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "error-boundaries"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "给定编辑 action 先加载再检查所有者的模式中记录缺失时，抛 404 产生何种用户体验？",
    "options": [
      "带 404 状态的最近 ErrorBoundary",
      "行内表单错误 Required",
      "自动重定向到列表",
      "空白表单成功"
    ],
    "correctIndex": 0,
    "explanation": "loader/action 中缺少的资源映射到 404 边界。",
    "docUrl": "https://reactrouter.com/start/framework/actions",
    "topics": [
      "actions",
      "error-boundaries"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "给定带 SameSite=Strict 的 session Cookie，携带该 Cookie 的跨站顶级 POST 表单会导致什么？",
    "options": [
      "Cookie 无论如何始终发送",
      "JS 可读取它",
      "Cookie 被保留不发送，故 action 看到 session 缺失",
      "从 referrer 登录成功"
    ],
    "correctIndex": 2,
    "explanation": "Strict SameSite 在跨站请求时保留不发送 Cookie。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "给定带 stale-while-revalidate 头的公开 loader 数据，max-age 过期后访客先收到什么？",
    "options": [
      "被迫等待源站",
      "立即收到缓存内容，同时后台刷新更新缓存",
      "错误页面",
      "action 前无内容"
    ],
    "correctIndex": 1,
    "explanation": "SWR 先快速提供过期内容，再后台重新验证。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "给定适配器入口为 Node 服务器调用 createRequestHandler(build, \"production\") 时，其作用是什么？",
    "options": [
      "把平台 HTTP 请求绑定到框架构建处理器",
      "定义路由",
      "直接渲染 React 树",
      "必然在内存中存 session"
    ],
    "correctIndex": 0,
    "explanation": "处理器把运行时连接到框架渲染和数据处理。",
    "docUrl": "https://reactrouter.com/start/framework/deployment",
    "topics": [
      "deployment",
      "route-modules"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "给定 loader 代码：const user = await db.user.findUnique({ where: { id: Number(params.id) } }); URL id 12x 在 Number() 内变成什么？",
    "options": [
      "12",
      "12x 按十六进制解析",
      "NaN，loader 应在查询前校验",
      "自动转为 0 的 undefined"
    ],
    "correctIndex": 2,
    "explanation": "非数字字符串的 Number 为 NaN，必须守卫。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "loaders",
      "typescript"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "给定评论表单经 navigation.formData 做乐观处理，action 后重定向到同页时，列表显示什么？",
    "options": [
      "永久待处理 FormData",
      "重新验证 loader 数据中新的服务器评论",
      "手动刷新前列表为空",
      "仅 action 返回字符串"
    ],
    "correctIndex": 1,
    "explanation": "重定向加重新验证会用服务器数据替换乐观占位符。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "actions"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "给定 meta 合并中叶子未返回 title，但父设置了 \"Docs\" 时，文档 title 是什么？",
    "options": [
      "因叶子遗漏而为空",
      "强制 404 title",
      "必保证两 title 为独立标签",
      "父 meta 的 Docs"
    ],
    "correctIndex": 3,
    "explanation": "未设置的描述符会从已匹配分支的祖先继承。",
    "docUrl": "https://reactrouter.com/start/framework/meta",
    "topics": [
      "meta-and-headers",
      "nested-routes"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "给定 loader 返回带 commitSession 的 Set-Cookie 的 Response 时，后续浏览器请求包含什么？",
    "options": [
      "仅 action Cookie 持久化",
      "该 session Cookie，供服务器读取 session",
      "loader 设置的 Cookie 被忽略",
      "响应体作为 Cookie"
    ],
    "correctIndex": 1,
    "explanation": "loader 响应可设置浏览器后续发送的 Cookie。",
    "docUrl": "https://reactrouter.com/how-to/sessions-and-cookies",
    "topics": [
      "sessions",
      "loaders"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "给定 action 存储上传并返回 redirect(\"/files/9\") 时，files 页 loader 随后提供什么？",
    "options": [
      "multipart File 对象直接提供",
      "已提交的 FormData 条目",
      "对象存储凭据",
      "数据库中按新资源为键的已存文件元数据"
    ],
    "correctIndex": 3,
    "explanation": "重定向后 loader 提供权威资源数据。",
    "docUrl": "https://reactrouter.com/how-to/file-uploads",
    "topics": [
      "file-uploads",
      "actions"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "给定 TypeScript 代码 loaderData.user.name，而 loader 对访客返回 { user: null } 时，推断类型要求什么？",
    "options": [
      "访问 name 前对 user 做 null 处理",
      "自动转为 undefined",
      "类型防止运行时崩溃",
      "不需要非空断言"
    ],
    "correctIndex": 0,
    "explanation": "生成的类型会暴露可空字段，组件必须守卫它们。",
    "docUrl": "https://reactrouter.com/start/framework/type-safety",
    "topics": [
      "typescript",
      "loaders"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "给定面板上的缓存头 Cache-Control: private, max-age=60 时，共享 CDN 的行为是什么？",
    "options": [
      "所有用户共享一份缓存面板",
      "CDN 始终忽略 private",
      "不得为其他用户存储共享响应，不过浏览器可私有缓存",
      "源站必须仅在 CDN 按访客重新验证"
    ],
    "correctIndex": 2,
    "explanation": "private 指令防止共享缓存存储个性化响应。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "caching",
      "authentication"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "给定一个 loader 中有两个延迟 Promise，且仅一个 Await 边界包裹两字段时，慢字段延迟什么？",
    "options": [
      "同样延迟整个文档",
      "什么都不延迟；二者自动分开流式",
      "仅请求头",
      "整个 Await 区域，不必然是页面其余部分"
    ],
    "correctIndex": 3,
    "explanation": "边界粒度决定流式粒度。",
    "docUrl": "https://reactrouter.com/start/framework/data-loading",
    "topics": [
      "streaming",
      "loaders"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "给定 fetcher 经乐观移除删除且 action 成功时，idle 后行消失是因为什么？",
    "options": [
      "重新验证的 loader 数据不再包含已删记录",
      "客户端永久记住了删除",
      "fetcher.data 从数据库删除了它",
      "CSS 在服务器端隐藏旧行"
    ],
    "correctIndex": 0,
    "explanation": "权威重新验证会把记录从渲染数据中移除。",
    "docUrl": "https://reactrouter.com/how-to/optimistic-ui",
    "topics": [
      "optimistic-ui",
      "fetchers"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "给定登录重定向保留 ?from=/settings，登录后代码从 action 请求 URL 字符串的 searchParams 读取它时，from 位于何处？",
    "options": [
      "自动位于 Cookie 中",
      "位于 loader 参数中",
      "位于登录页 URL 查询中，action 可从 request.url 解析",
      "仅位于隐藏字段中"
    ],
    "correctIndex": 2,
    "explanation": "服务器 action 从当前请求 URL 的 searchParams 解析返回目标。",
    "docUrl": "https://reactrouter.com/how-to/authentication",
    "topics": [
      "authentication",
      "actions"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "给定部署预设输出由要求 fetch 处理器导出的平台提供服务时，框架模式提供什么？",
    "options": [
      "永远只有 Node http 服务器",
      "经其适配器与符合 Web 标准 fetch 风格平台兼容的请求处理器",
      "仅静态 HTML",
      "数据库连接"
    ],
    "correctIndex": 1,
    "explanation": "适配器面向各运行时，核心处理保持符合 Web 标准。",
    "docUrl": "https://reactrouter.com/start/framework/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "给定 ErrorBoundary 在生产环境收到带堆栈的意外 Error 时，最佳实践输出是什么？",
    "options": [
      "不含堆栈跟踪或内部细节的通用信息",
      "供调试用户的完整堆栈跟踪",
      "原始错误对象 JSON",
      "数据库查询细节"
    ],
    "correctIndex": 0,
    "explanation": "生产边界隐藏内部信息，同时在服务器端记录。",
    "docUrl": "https://reactrouter.com/start/framework/error-handling",
    "topics": [
      "error-boundaries",
      "deployment"
    ]
  }
];
