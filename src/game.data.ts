import { GameDto } from './dto/game.dto';
import { EventType } from './types/event-type.enum';

export const gameData: GameDto = {
  statCash: 600_000,
  statTechDebt: 0,
  statDevelopingSpeed: 0,
  rounds: [
    {
      id: 'round_web_app',
      name: 'Web App',
      quiz: [
        {
          id: 'quiz_web_frontend_language',
          name: 'FE language',
          theme: 'red',
          description: '1 из 3 шагов',
          units: [
            {
              id: 'fe_language_javascript',
              name: 'JavaScript',
              description:
                'Универсальный язык с большим сообществом и множеством инструментов, подходит для быстрого прототипирования.',
              cost: 10000,
              profits: { speed: 2, techDebt: 7, cash: 0 },
              events: [
                {
                  id: 'fe_language_javascript_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Вышел новый стандарт JavaScript, включающий встроенные функции для работы с машинным обучением прямо в браузере!',
                  profits: { speed: 5, techDebt: -2, cash: 0 },
                },
                {
                  id: 'fe_language_javascript_event_bad1',
                  type: EventType.SUPERBAD,
                  description:
                    'Произошел массовый переход разработчиков на использование WebAssembly, постепенно вытесняя JavaScript!',
                  profits: { speed: -2, techDebt: 5, cash: -5000 },
                },
              ],
            },
            {
              id: 'fe_language_typescript',
              name: 'TypeScript',
              description:
                'Статическая типизация помогает JavaScript избежать ошибок на этапе разработки, но требуется время на настройку системы типов.',
              cost: 15000,
              profits: { speed: 3, techDebt: 1, cash: 0 },
              events: [
                {
                  id: 'fe_language_typescript_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Революционный плагин для TypeScript ускоряет процесс типизации и снижает количество ошибок на 50 %!',
                  profits: { speed: 5, techDebt: -3, cash: 0 },
                },
                {
                  id: 'fe_language_typescript_event_bad1',
                  type: EventType.SUPERBAD,
                  description:
                    'Изменения в синтаксисе TypeScript вызвали массовый пересмотр кода в крупных проектах!',
                  profits: { speed: -4, techDebt: 4, cash: -3500 },
                },
              ],
            },
            {
              id: 'fe_language_flow',
              name: 'Flow',
              description:
                'Статическая типизация помогает JavaScript избежать ошибок на этапе разработки, но требуется время на настройку системы типов. Популярность по сравнению с TS снижается.',
              cost: 13000,
              profits: { speed: 3, techDebt: 5, cash: 0 },
              events: [
                {
                  id: 'fe_language_flow_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Flow получил интеграцию с передовыми инструментами статического анализа — ошибки выявляются на этапе написания кода!',
                  profits: { speed: 2, techDebt: -2, cash: 0 },
                },
                {
                  id: 'fe_language_flow_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Ограниченная совместимость Flow с новыми версиями библиотек замедляет разработку проектов!',
                  profits: { speed: -3, techDebt: 5, cash: -3000 },
                },
              ],
            },
            {
              id: 'fe_language_coffeescript',
              name: 'CoffeeScript',
              description:
                'Компактный язык программирования, который компилируется в JavaScript, но ограничивает совместимость с современными инструментами и библиотеками.',
              cost: 11000,
              profits: { speed: 3, techDebt: 10, cash: 0 },
              events: [
                {
                  id: 'fe_language_coffeescript_event_good1',
                  type: EventType.GOOD,
                  description:
                    'CoffeeScript получил обновление с поддержкой современных стандартов JavaScript!',
                  profits: { speed: 2, techDebt: -2, cash: 0 },
                },
                {
                  id: 'fe_language_coffeescript_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Устаревший CoffeeScript тормозит развитие проекта: сложности с интеграцией с новыми библиотеками!',
                  profits: { speed: -3, techDebt: 5, cash: -4000 },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_web_fe_wiew',
          name: 'FE view',
          theme: 'blue',
          description: '2 из 3 шагов',
          units: [
            {
              id: 'fe_view_react',
              name: 'React',
              description:
                'Популярный фреймворк для создания пользовательских интерфейсов с богатой экосистемой и широкими возможностями для кастомизации.',
              cost: 10000,
              profits: {
                speed: 4,
                techDebt: 1,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_view_react_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Революционное обновление React! Ускорение разработки компонентов и сокращение объёма кода на 40 %!',
                  profits: {
                    speed: 5,
                    techDebt: 0,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_view_react_event_bad1',
                  type: EventType.SUPERBAD,
                  description:
                    'Критическая уязвимость в популярной библиотеке React парализовала работу множества приложений!',
                  profits: {
                    speed: -2,
                    techDebt: 6,
                    cash: -8000,
                  },
                },
              ],
            },
            {
              id: 'fe_view_vue',
              name: 'Vue',
              description:
                'Гибкий и простой в использовании фреймворк для создания интерфейсов с хорошей производительностью и возможностями для масштабирования.',
              cost: 12000,
              profits: {
                speed: 4,
                techDebt: 4,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_view_vue_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Новая версия Vue с улучшенной поддержкой Composition API упрощает архитектуру приложений и ускоряет разработку!',
                  profits: {
                    speed: 4,
                    techDebt: -2,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_view_vue_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Несовместимость новых плагинов с последней версией Vue вызвала задержки в реализации функционала в крупных проектах!',
                  profits: {
                    speed: -1,
                    techDebt: 5,
                    cash: -6000,
                  },
                },
              ],
            },
            {
              id: 'fe_view_angular',
              name: 'Angular',
              description:
                'Мощный фреймворк с богатой функциональностью и строгими требованиями к структуре приложения.',
              cost: 15000,
              profits: {
                speed: 5,
                techDebt: 3,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_view_angular_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Angular получил мощные новые инструменты для генерации кода — разработка модулей стала в два раза быстрее!',
                  profits: {
                    speed: 3,
                    techDebt: 0,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_view_angular_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Изменения в архитектуре Angular потребовали масштабной переработки кода в существующих проектах!',
                  profits: {
                    speed: -2,
                    techDebt: 5,
                    cash: -5500,
                  },
                },
              ],
            },
            {
              id: 'fe_view_svelte',
              name: 'Svelte',
              description:
                'Компилятор компонентов, который преобразует код в эффективный JavaScript, обеспечивая высокую производительность и простоту разработки.',
              cost: 17000,
              profits: {
                speed: 5,
                techDebt: 5,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_view_svelte_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Svelte получил поддержку новых синтаксических конструкций — код стал ещё компактнее и производительнее!',
                  profits: {
                    speed: 3,
                    techDebt: -1,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_view_svelte_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Ограниченная экосистема Svelte затрудняет поиск готовых решений для реализации специфического функционала!',
                  profits: {
                    speed: 0,
                    techDebt: 6,
                    cash: -4500,
                  },
                },
              ],
            },
            {
              id: 'fe_view_ibem',
              name: 'i-bem.js',
              description:
                'Фреймворк на основе методологии BEM для организации кода компонентов с возможностью динамической загрузки блоков.',
              cost: 9000,
              profits: {
                speed: 3,
                techDebt: 11,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_view_ibem_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Обновлённый i-bem.js значительно упростил работу с BEM-методологией — разработка масштабируемых проектов стала проще!',
                  profits: {
                    speed: 4,
                    techDebt: -1,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_view_ibem_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Устаревшие подходы в i-bem.js создают сложности при интеграции с современными фреймворками и библиотеками!',
                  profits: {
                    speed: -5,
                    techDebt: 5,
                    cash: -5000,
                  },
                },
              ],
            },
            {
              id: 'fe_view_backbone',
              name: 'Backbone',
              description:
                'Минималистичная библиотека для организации структуры приложений с поддержкой моделей, коллекций и представлений.',
              cost: 6000,
              profits: {
                speed: 3,
                techDebt: 12,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_view_backbone_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Backbone получил обновления, совместимые с современными стандартами — фреймворк обрёл вторую жизнь!',
                  profits: {
                    speed: 3,
                    techDebt: -2,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_view_backbone_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Из-за устаревшей архитектуры Backbone крупные проекты сталкиваются с ограничениями в масштабируемости и производительности!',
                  profits: {
                    speed: -5,
                    techDebt: 5,
                    cash: -4000,
                  },
                },
              ],
            },
            {
              id: 'fe_view_jquery',
              name: 'jQuery',
              description:
                'Библиотека для манипуляции DOM, AJAX-запросов и анимации, проста в использовании для базовых задач, но может быть недостаточно гибкой для сложных проектов.',
              cost: 4000,
              profits: {
                speed: 2,
                techDebt: 15,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_view_jquery_event_good1',
                  type: EventType.GOOD,
                  description:
                    'jQuery получил набор новых плагинов для упрощения работы с анимациями и эффектами — разработка интерактивных элементов стала проще!',
                  profits: {
                    speed: 2,
                    techDebt: -2,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_view_jquery_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Использование jQuery в современных проектах приводит к избыточной нагрузке и конфликтам с прогрессивными веб-стандартами!',
                  profits: {
                    speed: -5,
                    techDebt: 5,
                    cash: -3000,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_web_fe_state_manager',
          name: 'FE state manager',
          theme: 'green',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'fe_state_manager_redux',
              name: 'Redux',
              description:
                'Популярный менеджер состояния с широкой экосистемой и строгими правилами.',
              cost: 9000,
              profits: { speed: 3, techDebt: 10, cash: 0 },
              events: [
                {
                  id: 'fe_state_manager_redux_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Революционный плагин для Redux сокращает время на настройку хранилища состояния и упрощает работу с middleware!',
                  profits: { speed: 3, techDebt: -1, cash: 0 },
                },
                {
                  id: 'fe_state_manager_redux_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Масштабные изменения в API Redux потребовали пересмотра архитектуры управления состоянием в крупных проектах!',
                  profits: { speed: -1, techDebt: 5, cash: -3500 },
                },
              ],
            },
            {
              id: 'fe_state_manager_mobx',
              name: 'Mobx',
              description:
                'Менеджер состояния, основанный на реактивных принципах, прост в использовании и настройке, подходит для проектов средней сложности.',
              cost: 12000,
              profits: { speed: 5, techDebt: 7, cash: 0 },
              events: [
                {
                  id: 'fe_state_manager_mobx_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Mobx получил поддержку новых синтаксических конструкций — управление состоянием стало ещё проще и интуитивно понятнее!',
                  profits: { speed: 4, techDebt: 0, cash: 0 },
                },
                {
                  id: 'fe_state_manager_mobx_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Проблемы с совместимостью Mobx с последними версиями популярных фреймворков замедлили разработку нескольких проектов!',
                  profits: { speed: -1, techDebt: 5, cash: -4000 },
                },
              ],
            },
            {
              id: 'fe_state_manager_zustand',
              name: 'Zustand',
              description:
                'Лёгкий менеджер состояния с простым API, подходит для небольших и средних проектов, обеспечивает быструю разработку.',
              cost: 11000,
              profits: { speed: 4, techDebt: 5, cash: 0 },
              events: [
                {
                  id: 'fe_state_manager_zustand_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Zustand получил набор готовых хуков для распространённых сценариев работы с состоянием — разработка ускорилась!',
                  profits: { speed: 3, techDebt: -2, cash: 0 },
                },
                {
                  id: 'fe_state_manager_zustand_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Ограниченные возможности Zustand для масштабирования привели к проблемам в крупных проектах с сложным состоянием!',
                  profits: { speed: -2, techDebt: 5, cash: -4500 },
                },
              ],
            },
            {
              id: 'fe_state_manager_recoil',
              name: 'Recoil',
              description:
                'Менеджер состояния от создателей React, интегрируется с хуками и предоставляет возможности для работы с асинхронными данными, подходит для сложных проектов.',
              cost: 10500,
              profits: { speed: 4, techDebt: 6, cash: 0 },
              events: [
                {
                  id: 'fe_state_manager_recoil_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Recoil получил улучшения в работе с асинхронными состояниями — разработка стала более эффективной!',
                  profits: { speed: 4, techDebt: -2, cash: 0 },
                },
                {
                  id: 'fe_state_manager_recoil_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Сложности в настройке и понимании работы Recoil привели к увеличению времени на онбординг новых разработчиков!',
                  profits: { speed: -4, techDebt: 4, cash: -4000 },
                },
              ],
            },
            {
              id: 'fe_state_manager_effector',
              name: 'Effector',
              description:
                'Гибкий менеджер состояния с мощными возможностями для работы с потоками данных, подходит для сложных проектов, но требует времени на изучение.',
              cost: 15000,
              profits: { speed: 7, techDebt: 7, cash: 0 },
              events: [
                {
                  id: 'fe_state_manager_effector_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Effector получил новые инструменты для отладки и логирования состояний — устранение ошибок стало быстрее!',
                  profits: { speed: 2, techDebt: -4, cash: 0 },
                },
                {
                  id: 'fe_state_manager_effector_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Специфичность подхода Effector затруднила интеграцию с некоторыми популярными библиотеками и фреймворками!',
                  profits: { speed: -2, techDebt: 6, cash: -2500 },
                },
              ],
            },
            {
              id: 'fe_state_manager_rtk_query',
              name: 'RTK Query',
              description:
                'Часть Redux Toolkit, упрощает работу с API и управление состоянием, ускоряет разработку за счёт готовых решений для работы с данными.',
              cost: 13000,
              profits: { speed: 6, techDebt: 6, cash: 0 },
              events: [
                {
                  id: 'fe_state_manager_rtk_query_event_good1',
                  type: EventType.GOOD,
                  description:
                    'RTK Query получил улучшения в кэшировании данных — производительность приложений значительно возросла!',
                  profits: { speed: 3, techDebt: -5, cash: 0 },
                },
                {
                  id: 'fe_state_manager_rtk_query_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Проблемы с настройкой RTK Query в сложных проектах привели к задержкам в реализации функционала!',
                  profits: { speed: -1, techDebt: 4, cash: -4000 },
                },
              ],
            },
            {
              id: 'fe_state_manager_jotai',
              name: 'Jotai',
              description:
                'Простой и лёгкий менеджер состояния, основанный на атомарном подходе, подходит для небольших проектов и быстрого старта.',
              cost: 12000,
              profits: { speed: 5, techDebt: 5, cash: 0 },
              events: [
                {
                  id: 'fe_state_manager_jotai_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Jotai получил поддержку новых хуков и улучшенную интеграцию с React — работа с состоянием стала проще!',
                  profits: { speed: 5, techDebt: -2, cash: 0 },
                },
                {
                  id: 'fe_state_manager_jotai_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Ограниченная документация и сообщество Jotai затруднили решение возникающих проблем в процессе разработки!',
                  profits: { speed: -1, techDebt: 5, cash: -5000 },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_web_fe_build',
          name: 'FE build',
          theme: 'red',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'fe_build_webpack',
              name: 'Webpack',
              description:
                'Популярный инструмент для сборки проектов с широкими возможностями настройки, подходит для крупных и сложных приложений.',
              cost: 8000,
              profits: {
                speed: 6,
                techDebt: 12,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_build_webpack_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Новая версия Webpack с революционным интерфейсом для конфигурации упрощает настройку проекта и сокращает время на сборку!',
                  profits: {
                    speed: 6,
                    techDebt: -2,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_build_webpack_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Критические изменения в архитектуре Webpack вызвали проблемы с совместимостью популярных лоадеров и плагинов!',
                  profits: {
                    speed: -2,
                    techDebt: 4,
                    cash: -4000,
                  },
                },
              ],
            },
            {
              id: 'fe_build_parcel',
              name: 'Parcel',
              description:
                'Простой и быстрый инструмент для сборки, подходит для быстрых прототипов и небольших проектов, упрощает процесс разработки.',
              cost: 10000,
              profits: {
                speed: 7,
                techDebt: 15,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_build_parcel_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Parcel получил поддержку новейших стандартов JavaScript — сборка проектов стала быстрее и эффективнее!',
                  profits: {
                    speed: 2,
                    techDebt: -1,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_build_parcel_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Ограниченные возможности настройки Parcel привели к проблемам с оптимизацией в крупных и сложных проектах!',
                  profits: {
                    speed: -2,
                    techDebt: 2,
                    cash: -5000,
                  },
                },
              ],
            },
            {
              id: 'fe_build_vite',
              name: 'Vite',
              description:
                'Современный инструмент для сборки с быстрой производительностью и удобной разработкой, подходит для новых проектов и обеспечивает высокую скорость работы.',
              cost: 13000,
              profits: {
                speed: 8,
                techDebt: 9,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_build_vite_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Vite получил новые инструменты для горячей замены модулей — разработка стала ещё быстрее и комфортнее!',
                  profits: {
                    speed: 4,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_build_vite_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Обнаружена проблема с поддержкой определённых плагинов в новой версии Vite!',
                  profits: {
                    speed: -2,
                    techDebt: 4,
                    cash: -2000,
                  },
                },
              ],
            },
            {
              id: 'fe_build_rollup',
              name: 'Rollup',
              description:
                'Инструмент для сборки модульного кода с фокусом на оптимизации, подходит для библиотек и небольших приложений.',
              cost: 11000,
              profits: {
                speed: 8,
                techDebt: 10,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_build_rollup_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Rollup получил улучшения в минификации кода — размер бандлов сократился на 20 %!',
                  profits: {
                    speed: 4,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_build_rollup_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Произошли изменения в API Rollup, требующие пересмотра и обновления конфигурации проектов!',
                  profits: {
                    speed: -3,
                    techDebt: 2,
                    cash: -4000,
                  },
                },
              ],
            },
            {
              id: 'fe_build_rspack',
              name: 'Rspack',
              description:
                'Экспериментальный инструмент для сборки, основанный на Webpack, предлагает улучшения в производительности.',
              cost: 11500,
              profits: {
                speed: 9,
                techDebt: 9,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_build_rspack_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Rspack продемонстрировал рекордную скорость сборки проектов — разработчики отмечают значительное ускорение рабочего процесса!',
                  profits: {
                    speed: 4,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_build_rspack_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Обнаружена проблема с совместимостью новой версии Rspack с некоторыми популярными плагинами!',
                  profits: {
                    speed: -3,
                    techDebt: 3,
                    cash: -2500,
                  },
                },
              ],
            },
            {
              id: 'fe_build_turbopack',
              name: 'Turbopack',
              description:
                'Инновационный инструмент для сборки от создателей Vite, предлагает высокую скорость и удобство разработки.',
              cost: 13000,
              profits: {
                speed: 10,
                techDebt: 9,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_build_turbopack_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Появилась новая функция в Turbopack для автоматической оптимизации изображений!',
                  profits: {
                    speed: 3,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_build_turbopack_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Несовместимость Turbopack с некоторыми инструментами разработки привела к необходимости искать альтернативные решения!',
                  profits: {
                    speed: -2,
                    techDebt: 3,
                    cash: -3000,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_web_fe_bff',
          name: 'FE BFF',
          theme: 'green',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'fe_bff_node',
              name: 'Node.js',
              description:
                'Платформа для разработки серверных приложений на JavaScript с широкой экосистемой и возможностями.',
              cost: 10000,
              profits: {
                speed: 5,
                techDebt: 10,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_bff_node_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Новая версия Node.js с поддержкой последних стандартов JavaScript радикально ускорила выполнение ресурсоёмких задач!',
                  profits: {
                    speed: 4,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_bff_node_event_bad1',
                  type: EventType.SUPERBAD,
                  description:
                    'Критическая уязвимость в стандартной библиотеке Node.js поставила под угрозу безопасность множества приложений!',
                  profits: {
                    speed: -1,
                    techDebt: 5,
                    cash: -4000,
                  },
                },
              ],
            },
            {
              id: 'fe_bff_express',
              name: 'Express',
              description:
                'Популярный фреймворк для Node.js с простой настройкой и широкими возможностями для создания API и BFF, требует внимания к организации кода.',
              cost: 11000,
              profits: {
                speed: 6,
                techDebt: 8,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_bff_express_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Express получил набор новых middleware для упрощения работы с аутентификацией и авторизацией!',
                  profits: {
                    speed: 3,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_bff_express_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Изменения в API Express потребовали пересмотра и обновления middleware в крупных проектах!',
                  profits: {
                    speed: -2,
                    techDebt: 6,
                    cash: -3000,
                  },
                },
              ],
            },
            {
              id: 'fe_bff_nest',
              name: 'Nest',
              description:
                'Фреймворк для Node.js на основе TypeScript с модульной архитектурой, подходит для создания масштабируемых и структурированных BFF.',
              cost: 14000,
              profits: {
                speed: 10,
                techDebt: 5,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_bff_nest_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Появился новый плагин для Nest, который упрощает работу с микросервисами и улучшает интеграцию с gRPC!',
                  profits: {
                    speed: 3,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_bff_nest_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Сложности с интеграцией Nest с некоторыми базами данных замедлили разработку нескольких проектов!',
                  profits: {
                    speed: -2,
                    techDebt: 4,
                    cash: -2500,
                  },
                },
              ],
            },
            {
              id: 'fe_bff_next',
              name: 'Next',
              description:
                'Фреймворк для React с поддержкой серверного рендеринга и статической генерации, удобен для создания BFF с использованием компонентов React.',
              cost: 13000,
              profits: {
                speed: 10,
                techDebt: 5,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_bff_next_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Next получил новые инструменты для оптимизации SSR и SSG — скорость загрузки страниц увеличилась на 30 %!',
                  profits: {
                    speed: 6,
                    techDebt: -2,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_bff_next_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Произошли изменения в API Next.js, требующие пересмотра и обновления существующих страниц и компонентов!',
                  profits: {
                    speed: -2,
                    techDebt: 5,
                    cash: -2000,
                  },
                },
              ],
            },
            {
              id: 'fe_bff_koa',
              name: 'Koa',
              description:
                'Фреймворк для Node.js с минималистичным API и поддержкой async/await, подходит для создания гибких и модульных BFF.',
              cost: 10000,
              profits: {
                speed: 6,
                techDebt: 10,
                cash: 0,
              },
              events: [
                {
                  id: 'fe_bff_koa_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Koa получил поддержку новейших стандартов асинхронного программирования — разработка API стала проще и быстрее!',
                  profits: {
                    speed: 4,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'fe_bff_koa_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Ограниченная экосистема Koa затруднила поиск готовых решений для реализации некоторых функций!',
                  profits: {
                    speed: -1,
                    techDebt: 6,
                    cash: -4000,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_web_be_language',
          name: 'BE language',
          theme: 'blue',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'be_language_go',
              name: 'Go',
              description:
                'Язык с простым синтаксисом и высокой производительностью, подходит для разработки высоконагруженных систем.',
              cost: 12000,
              profits: {
                speed: 7,
                techDebt: 4,
                cash: 0,
              },
              events: [
                {
                  id: 'be_language_go_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Революционный инструмент для статического анализа кода в Go ускоряет разработку и снижает количество ошибок на 40 %!',
                  profits: {
                    speed: 3,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'be_language_go_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Проблемы с масштабированием Go-приложений на новых архитектурах процессоров замедлили выход обновлений!',
                  profits: {
                    speed: -2,
                    techDebt: 3,
                    cash: -2000,
                  },
                },
              ],
            },
            {
              id: 'be_language_java',
              name: 'Java',
              description:
                'Мощный и строгий язык с богатой экосистемой и инструментами для разработки крупных проектов.',
              cost: 10500,
              profits: {
                speed: 6,
                techDebt: 7,
                cash: 0,
              },
              events: [
                {
                  id: 'be_language_java_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Новая версия Java с улучшенной поддержкой многопоточности удвоила производительность корпоративных приложений!',
                  profits: {
                    speed: 1,
                    techDebt: -5,
                    cash: 0,
                  },
                },
                {
                  id: 'be_language_java_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Произошли изменения в API Java, требующие пересмотра и обновления существующих проектов!',
                  profits: {
                    speed: -2,
                    techDebt: 4,
                    cash: -3000,
                  },
                },
              ],
            },
            {
              id: 'be_language_python',
              name: 'Python',
              description:
                'Простой и понятный язык с множеством библиотек, подходит для быстрого прототипирования, но может иметь проблемы с производительностью в высоконагруженных проектах.',
              cost: 9000,
              profits: {
                speed: 7,
                techDebt: 12,
                cash: 0,
              },
              events: [
                {
                  id: 'be_language_python_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Новый фреймворк для Python радикально упростил работу с асинхронными операциями и микросервисами!',
                  profits: {
                    speed: 4,
                    techDebt: -2,
                    cash: 0,
                  },
                },
                {
                  id: 'be_language_python_event_bad1',
                  type: EventType.SUPERBAD,
                  description:
                    'Уязвимость в популярной библиотеке Python поставила под угрозу безопасность множества приложений!',
                  profits: {
                    speed: -1,
                    techDebt: 5,
                    cash: -4000,
                  },
                },
              ],
            },
            {
              id: 'be_language_cpp',
              name: 'C++',
              description:
                'Высокопроизводительный язык с большим контролем над ресурсами, подходит для разработки требовательных к производительности систем.',
              cost: 10000,
              profits: {
                speed: 5,
                techDebt: 8,
                cash: 0,
              },
              events: [
                {
                  id: 'be_language_cpp_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Новые инструменты для работы с памятью в C++ сократили время на отладку и повысили стабильность приложений!',
                  profits: {
                    speed: 3,
                    techDebt: -3,
                    cash: 0,
                  },
                },
                {
                  id: 'be_language_cpp_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Обнаружена проблема с совместимостью новой версии компилятора C++ с некоторыми популярными библиотеками!',
                  profits: {
                    speed: -2,
                    techDebt: 3,
                    cash: -4000,
                  },
                },
              ],
            },
            {
              id: 'be_language_scala',
              name: 'Scala',
              description:
                'Язык, объединяющий возможности ООП и функционального программирования, подходит для разработки сложных систем.',
              cost: 9500,
              profits: {
                speed: 6,
                techDebt: 9,
                cash: 0,
              },
              events: [
                {
                  id: 'be_language_scala_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Scala получила улучшения в интеграции с популярными фреймворками для больших данных — разработка ускорилась!',
                  profits: {
                    speed: 3,
                    techDebt: -5,
                    cash: 0,
                  },
                },
                {
                  id: 'be_language_scala_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Снижение активности в сообществе Scala затруднило поиск решений для возникающих проблем в проектах!',
                  profits: {
                    speed: -2,
                    techDebt: 5,
                    cash: -5000,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_web_be_api',
          name: 'BE api',
          theme: 'green',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'be_api_rest',
              name: 'REST',
              description:
                'Стандартный подход к разработке API с понятной структурой и множеством инструментов, но требует внимания к организации кода для сложных операций.',
              cost: 8000,
              profits: {
                speed: 5,
                techDebt: 10,
                cash: 0,
              },
              events: [
                {
                  id: 'be_api_rest_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Новый инструмент для автоматической генерации REST API сократил время на разработку интерфейсов на 30%!',
                  profits: {
                    speed: 5,
                    techDebt: -2,
                    cash: 0,
                  },
                },
                {
                  id: 'be_api_rest_event_bad1',
                  type: EventType.SUPERBAD,
                  description:
                    'Уязвимость в популярном фреймворке для REST API привела к массовым атакам на веб-сервисы!',
                  profits: {
                    speed: -1,
                    techDebt: 5,
                    cash: -5000,
                  },
                },
              ],
            },
            {
              id: 'be_api_grpc',
              name: 'gRPC',
              description:
                'Высокопроизводительный фреймворк для удалённого вызова процедур с строгой типизацией и возможностями потоковой передачи данных.',
              cost: 12000,
              profits: {
                speed: 6,
                techDebt: 6,
                cash: 0,
              },
              events: [
                {
                  id: 'be_api_grpc_event_good1',
                  type: EventType.GOOD,
                  description:
                    'gRPC получил поддержку новых языков программирования — разработка кроссплатформенных приложений стала проще!',
                  profits: {
                    speed: 3,
                    techDebt: -4,
                    cash: 0,
                  },
                },
                {
                  id: 'be_api_grpc_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Произошли изменения в спецификации gRPC, требующие пересмотра и обновления существующих сервисов!',
                  profits: {
                    speed: -2,
                    techDebt: 5,
                    cash: -4000,
                  },
                },
              ],
            },
            {
              id: 'be_api_graphql',
              name: 'GraphQL',
              description:
                'Гибкий язык запросов, позволяющий клиентам получать только необходимые данные, упрощает клиентскую логику.',
              cost: 10000,
              profits: {
                speed: 7,
                techDebt: 7,
                cash: 0,
              },
              events: [
                {
                  id: 'be_api_graphql_event_good1',
                  type: EventType.GOOD,
                  description:
                    'GraphQL получил новые инструменты для оптимизации запросов — скорость работы приложений увеличилась на 30%!',
                  profits: {
                    speed: 2,
                    techDebt: -6,
                    cash: 0,
                  },
                },
                {
                  id: 'be_api_graphql_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Сложности с масштабированием GraphQL в крупных проектах привели к проблемам с производительностью!',
                  profits: {
                    speed: -1,
                    techDebt: 5,
                    cash: -4500,
                  },
                },
              ],
            },
            {
              id: 'be_api_soap',
              name: 'SOAP',
              description:
                'Протокол с строгой структурой и множеством инструментов для разработки, но может быть сложным и избыточным для простых задач.',
              cost: 13000,
              profits: {
                speed: 6,
                techDebt: 12,
                cash: 0,
              },
              events: [
                {
                  id: 'be_api_soap_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Обновлённый стандарт SOAP улучшил совместимость с современными протоколами безопасности!',
                  profits: {
                    speed: 4,
                    techDebt: -1,
                    cash: 0,
                  },
                },
                {
                  id: 'be_api_soap_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Избыточная сложность SOAP замедлила разработку и увеличила количество ошибок в веб-сервисах!',
                  profits: {
                    speed: -3,
                    techDebt: 5,
                    cash: -6000,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_web_be_database',
          name: 'Data Base',
          theme: 'red',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'db_mysql',
              name: 'MySQL',
              description:
                'Реляционная база данных с широким распространением и множеством инструментов, требует внимания к оптимизации запросов.',
              cost: 10000,
              profits: {
                speed: 7,
                techDebt: 7,
                cash: 0,
              },
              events: [
                {
                  id: 'db_mysql_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Новая версия MySQL с улучшенной оптимизацией запросов ускорила работу баз данных на 25%!',
                  profits: {
                    speed: 5,
                    techDebt: -2,
                    cash: 0,
                  },
                },
                {
                  id: 'db_mysql_event_bad1',
                  type: EventType.SUPERBAD,
                  description:
                    'Обнаружена уязвимость в популярной версии MySQL, требующая немедленного обновления сервера!',
                  profits: {
                    speed: -1,
                    techDebt: 5,
                    cash: -4000,
                  },
                },
              ],
            },
            {
              id: 'db_postgresql',
              name: 'PostgreSQL',
              description:
                'Мощная реляционная база данных с широкими возможностями, требует времени на настройку, но обеспечивает гибкость и функциональность.',
              cost: 12000,
              profits: {
                speed: 5,
                techDebt: 2,
                cash: 0,
              },
              events: [
                {
                  id: 'db_postgresql_event_good1',
                  type: EventType.GOOD,
                  description:
                    'PostgreSQL получил поддержку новых типов данных и улучшенную интеграцию с машинным обучением!',
                  profits: {
                    speed: 4,
                    techDebt: -4,
                    cash: 0,
                  },
                },
                {
                  id: 'db_postgresql_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Проблемы с масштабированием PostgreSQL в крупных кластерах замедлили работу нескольких микросервисов!',
                  profits: {
                    speed: 0,
                    techDebt: 5,
                    cash: -2000,
                  },
                },
              ],
            },
            {
              id: 'db_mongodb',
              name: 'MongoDB',
              description:
                'Документоориентированная база данных с простой настройкой и гибкостью, подходит для проектов с динамическими данными, но требует внимания к структуре данных.',
              cost: 7000,
              profits: {
                speed: 8,
                techDebt: 9,
                cash: 0,
              },
              events: [
                {
                  id: 'db_mongodb_event_good1',
                  type: EventType.GOOD,
                  description:
                    'MongoDB получила значительные улучшения в области индексации и поиска — скорость запросов возросла в несколько раз!',
                  profits: {
                    speed: 0,
                    techDebt: -6,
                    cash: 0,
                  },
                },
                {
                  id: 'db_mongodb_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Ошибки в новой версии MongoDB привели к проблемам с целостностью данных в нескольких проектах!',
                  profits: {
                    speed: -2,
                    techDebt: 5,
                    cash: -4000,
                  },
                },
              ],
            },
            {
              id: 'db_firebase',
              name: 'Firebase',
              description:
                'Облачная база данных с простой интеграцией и управлением данными, подходит для быстрых прототипов и простых проектов, но может быть ограничена для сложных запросов.',
              cost: 7000,
              profits: {
                speed: 6,
                techDebt: 10,
                cash: 0,
              },
              events: [
                {
                  id: 'db_firebase_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Появился новый плагин для интеграции Firebase с популярными фреймворками, упрощающий работу с Realtime Database и Firestore!',
                  profits: {
                    speed: 5,
                    techDebt: -1,
                    cash: 0,
                  },
                },
                {
                  id: 'db_firebase_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Произошли изменения в API Firebase, требующие обновления конфигурации и пересмотра существующих запросов к базе данных!',
                  profits: {
                    speed: -2,
                    techDebt: 5,
                    cash: -4500,
                  },
                },
              ],
            },
            {
              id: 'db_sqlite',
              name: 'SQLite',
              description:
                'Лёгкая встраиваемая реляционная база данных, простая в настройке и использовании, подходит для небольших приложений, но может быть ограничена по функциональности для крупных проектов.',
              cost: 5000,
              profits: {
                speed: 6,
                techDebt: 11,
                cash: 0,
              },
              events: [
                {
                  id: 'db_sqlite_event_good1',
                  type: EventType.GOOD,
                  description:
                    'Вышел новый инструмент для визуализации данных SQLite и анализа производительности запросов!',
                  profits: {
                    speed: 5,
                    techDebt: -1,
                    cash: 0,
                  },
                },
                {
                  id: 'db_sqlite_event_bad1',
                  type: EventType.BAD,
                  description:
                    'Обнаружена проблема с масштабируемостью SQLite при работе с очень большими объёмами данных!',
                  profits: {
                    speed: -2,
                    techDebt: 8,
                    cash: -5000,
                  },
                },
              ],
            },
          ],
        },
      ],
      projects: [
        {
          id: 'project_web_product_1',
          name: 'Продуктовый проект',
          description: 'Возможность оплаты при помощи Сплит на Отелях',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_product_2',
          name: 'Продуктовый проект',
          description:
            'Возможность бронирования Поезда Туда-Обратно в одном заказе',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_product_3',
          name: 'Продуктовый проект',
          description:
            'Возможность бронирования и оплаты Авиа на нашем сервисе',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_product_4',
          name: 'Продуктовый проект',
          description: 'Предварительное бронирование на Поездах',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_product_5',
          name: 'Продуктовый проект',
          description:
            'Интеграция с Яндекс Плюс для оплаты и получения баллов на всех сервисах',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_marketing_campaign_1',
          name: 'Маркетинговый проект',
          description:
            'Совместный проект с популярным блогером о путешествии по Северу России',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_marketing_campaign_2',
          name: 'Маркетинговый проект',
          description: 'Розыгрыш "1 млн за бронирование Отелей"',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_marketing_campaign_3',
          name: 'Маркетинговый проект',
          description:
            'Скидки пользователям за бронирование отелей при заезде с домашними животными',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_marketing_campaign_4',
          name: 'Маркетинговый проект',
          description: 'Возможность раннего бронирования',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_marketing_campaign_5',
          name: 'Маркетинговый проект',
          description: 'День рождения Путешествий - скидки и промокоды',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'project_web_techdebt_1',
          name: 'Arcanum CI',
          description:
            'Arcanum CI автоматизирует процессы сборки, тестирования и развёртывания приложения',
          type: 'techDebt',
          cost: 7000,
          profits: {
            speed: 0,
            techDebt: -8,
            cash: 0,
          },
          events: [
            {
              id: 'project_web_techdebt_1_event_good1',
              type: EventType.GOOD,
              description:
                'Революция в разработке: Arcanum CI получил интеграцию с системой автоматического исправления багов!',
              profits: {
                speed: 5,
                techDebt: 0,
                cash: 0,
              },
            },
            {
              id: 'project_web_techdebt_1_event_bad1',
              type: EventType.BAD,
              description:
                'Проблемы с масштабируемостью: Arcanum CI не справляется с ростом нагрузки!',
              profits: {
                speed: -4,
                techDebt: 2,
                cash: -1500,
              },
            },
          ],
        },
        {
          id: 'project_web_techdebt_2',
          name: 'Интеграция c Testplane',
          description:
            'Testplane ускоряет процесс тестирования приложений, автоматизируя запуск тестов',
          type: 'techDebt',
          cost: 6500,
          profits: {
            speed: 0,
            techDebt: -7,
            cash: 0,
          },
          events: [
            {
              id: 'project_web_techdebt_2_event_good1',
              type: EventType.GOOD,
              description:
                'Testplane обновился: тестирование стало быстрее и эффективнее!',
              profits: {
                speed: 2,
                techDebt: -2,
                cash: 0,
              },
            },
            {
              id: 'project_web_techdebt_2_event_bad1',
              type: EventType.BAD,
              description:
                'Проблемы с интеграцией Testplane: тесты начали давать ложные результаты!',
              profits: {
                speed: -1,
                techDebt: 5,
                cash: -1000,
              },
            },
          ],
        },
        {
          id: 'project_web_techdebt_3',
          name: 'Cистема защиты от DDoS',
          description:
            'Система защиты от DDoS-атак повышает стабильность работы приложения, предотвращая сбои при высоких нагрузках',
          type: 'techDebt',
          cost: 9000,
          profits: {
            speed: 0,
            techDebt: -8,
            cash: 0,
          },
          events: [
            {
              id: 'project_web_techdebt_3_event_good1',
              type: EventType.GOOD,
              description:
                'Новая система защиты: DDoS-атаки больше не страшны!!',
              profits: {
                speed: 0,
                techDebt: -5,
                cash: 0,
              },
            },
            {
              id: 'project_web_techdebt_3_event_bad1',
              type: EventType.BAD,
              description:
                'Система защиты от DDoS блокирует легитимных пользователей!',
              profits: {
                speed: 0,
                techDebt: 2,
                cash: -2500,
              },
            },
          ],
        },
        {
          id: 'project_web_techdebt_4',
          name: 'Подключение Monium',
          description:
            'Система мониторинга позволит отслеживать состояние приложений и инфраструктуры',
          type: 'techDebt',
          cost: 8000,
          profits: {
            speed: 0,
            techDebt: -6,
            cash: 0,
          },
          events: [
            {
              id: 'project_web_techdebt_4_event_good1',
              type: EventType.GOOD,
              description:
                'Мониторинг получил модуль прогнозирования сбоев: проблемы устраняются до их появления!',
              profits: {
                speed: 0,
                techDebt: -4,
                cash: 0,
              },
            },
            {
              id: 'project_web_techdebt_4_event_bad1',
              type: EventType.BAD,
              description:
                'Кризис хранения данных: Мониторинг генерирует слишком много логов!',
              profits: {
                speed: 0,
                techDebt: 4,
                cash: -1500,
              },
            },
          ],
        },
        {
          id: 'project_web_techdebt_5',
          name: 'UI-kit',
          description:
            'UI-kit упростит разработку новых страниц и компонентов, обеспечит единый стиль приложения',
          type: 'techDebt',
          cost: 5000,
          profits: {
            speed: 0,
            techDebt: -4,
            cash: 0,
          },
          events: [
            {
              id: 'project_web_techdebt_5_event_good1',
              type: EventType.GOOD,
              description:
                'UI-kit ускорил разработку: время на создание страниц сократилось вдвое!',
              profits: {
                speed: 4,
                techDebt: 0,
                cash: 0,
              },
            },
            {
              id: 'project_web_techdebt_5_event_bad1',
              type: EventType.BAD,
              description:
                'Ограничения UI-kit сковывают креативность дизайнеров!',
              profits: {
                speed: -4,
                techDebt: 0,
                cash: 0,
              },
            },
          ],
        },
      ],
      actions: [
        {
          id: 'action_web_1',
          name: 'Корпоратив в Веретьево',
          description: '',
          cost: 20000,
          events: [],
          profits: {
            speed: 15,
            techDebt: 0,
            cash: 0,
          },
        },
        {
          id: 'action_web_2',
          name: 'Запилить проект на выходных',
          description: '',
          cost: 0,
          events: [],
          profits: {
            speed: -5,
            techDebt: 0,
            cash: 5000,
          },
        },
        {
          id: 'action_web_3',
          name: 'Устроить Хакатон по техническим проектам',
          description: '',
          cost: 5000,
          events: [],
          profits: {
            speed: 0,
            techDebt: -3,
            cash: 0,
          },
        },
        {
          id: 'action_web_4',
          name: 'День мороженого раз в неделю в течение квартала',
          description: '',
          cost: 2000,
          events: [],
          profits: {
            speed: 4,
            techDebt: 0,
            cash: 0,
          },
        },
        {
          id: 'action_web_5',
          name: 'Едем всей командой гладить и кормить Капибар',
          description: '',
          cost: 5000,
          events: [],
          profits: {
            speed: 6,
            techDebt: 0,
            cash: 0,
          },
        },
        {
          id: 'action_web_6',
          name: 'Каждую пятницу устраиваем день с котиками в офисе',
          description: '',
          cost: 0,
          events: [],
          profits: {
            speed: 2,
            techDebt: 0,
            cash: 0,
          },
        },
        {
          id: 'action_web_7',
          name: 'Нет времени объяснять, едем в бассейн на крыше',
          description: '',
          cost: 5000,
          events: [],
          profits: {
            speed: 10,
            techDebt: 0,
            cash: 0,
          },
        },
      ],
    },
    {
      id: 'round_mobile_app',
      name: 'Mobile App',
      quiz: [
        {
          id: 'quiz_mobile_ios_language',
          name: 'Mobile IOS language',
          theme: 'red',
          description: '1 из 3 шагов',
          units: [
            {
              id: 'swift',
              name: 'Swift',
              cost: 13000,
              profits: {
                speed: 6,
                techDebt: 3,
                cash: 0,
              },
              description:
                'Swift — современный язык программирования для iOS, обеспечивает высокую производительность и безопасность',
              events: [
                {
                  id: 'badSwiftCompatibility',
                  type: EventType.SUPERBAD,
                  description:
                    'Критические проблемы совместимости с устаревшими версиями iOS парализовали разработку!',
                  profits: { speed: -4, techDebt: 2, cash: -5000 },
                },
                {
                  id: 'goodSwiftPerformanceUpdate',
                  type: EventType.GOOD,
                  description:
                    'Революционное обновление Swift удвоило скорость работы приложения!',
                  profits: { speed: 5, techDebt: -2, cash: 0 },
                },
              ],
            },
            {
              id: 'objc',
              name: 'Objective-C',
              cost: 9000,
              profits: {
                speed: 3,
                techDebt: 7,
                cash: 0,
              },
              description:
                'Objective-C — традиционный язык программирования для iOS, но менее удобен в разработке по сравнению с современными языками',
              events: [
                {
                  id: 'badObjcLegacyCode',
                  type: EventType.BAD,
                  description:
                    'Наследие Objective-C затормозило внедрение новых технологий и функций!',
                  profits: {
                    speed: -3,
                    techDebt: 4,
                    cash: -5500,
                  },
                },
                {
                  id: 'goodObjcIntegration',
                  type: EventType.GOOD,
                  description:
                    'Успешная интеграция Objective-C с новыми библиотеками открыла новые возможности для проекта!',
                  profits: {
                    speed: 3,
                    techDebt: -4,
                    cash: 0,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_mobile_android_language',
          name: 'Mobile Android language',
          theme: 'green',
          description: '2 из 3 шагов',
          units: [
            {
              id: 'kotlin',
              name: 'Kotlin',
              cost: 11000,
              profits: { speed: 5, techDebt: 4, cash: 0 },
              description:
                'Kotlin — современный язык программирования для Android, обеспечивает безопасность и удобство разработки',
              events: [
                {
                  id: 'badKotlinCompatibility',
                  type: EventType.SUPERBAD,
                  description:
                    'Проблемы совместимости с устаревшими библиотеками замедлили разработку!',
                  profits: { speed: -4, techDebt: 4, cash: -4000 },
                },
                {
                  id: 'goodKotlinUpdate',
                  type: EventType.GOOD,
                  description:
                    'Революционное обновление Kotlin радикально упростило работу с корутинами!',
                  profits: { speed: 5, techDebt: -2, cash: 0 },
                },
              ],
            },
            {
              id: 'java',
              name: 'Java',
              cost: 7000,
              profits: {
                speed: 4,
                techDebt: 6,
                cash: 0,
              },
              description:
                'Java — традиционный язык программирования для Android с большим сообществом и множеством библиотек',
              events: [
                {
                  id: 'badJavaLegacyCode',
                  type: EventType.BAD,
                  description:
                    'Наследие старого кода Java тормозит внедрение новых функций!',
                  profits: {
                    speed: -5,
                    techDebt: 5,
                    cash: -10000,
                  },
                },
                {
                  id: 'goodJavaPerformanceTuning',
                  type: EventType.GOOD,
                  description:
                    'Новые инструменты для оптимизации Java взвинтили производительность приложения!',
                  profits: {
                    speed: 4,
                    techDebt: -3,
                    cash: 0,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_mobile_multiplatform',
          name: 'Mobile Multiplatform',
          theme: 'blue',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'reactNative',
              name: 'React Native',
              cost: 11000,
              profits: {
                speed: 4,
                techDebt: 5,
                cash: 0,
              },
              description:
                'React Native позволяет разрабатывать кроссплатформенные приложения, но может иметь проблемы с производительностью и совместимостью',
              events: [
                {
                  id: 'badReactNativePerformance',
                  type: EventType.BAD,
                  description:
                    'Серьёзные проблемы с производительностью React Native привели к недовольству пользователей!',
                  profits: {
                    speed: -3,
                    techDebt: 4,
                    cash: -3000,
                  },
                },
                {
                  id: 'goodReactNativeUpdate',
                  type: EventType.GOOD,
                  description:
                    'Масштабное обновление React Native устранило баги и повысило производительность приложения!',
                  profits: {
                    speed: 5,
                    techDebt: -3,
                    cash: 0,
                  },
                },
              ],
            },
            {
              id: 'flutter',
              name: 'Flutter',
              cost: 13000,
              profits: {
                speed: 6,
                techDebt: 4,
                cash: 0,
              },
              description:
                'Flutter обеспечивает высокую производительность и красивый UI, упрощает разработку кроссплатформенных приложений',
              events: [
                {
                  id: 'badFlutterCompatibility',
                  type: EventType.BAD,
                  description:
                    'Проблемы с совместимостью Flutter с некоторыми платформами замедлили релиз обновления!',
                  profits: {
                    speed: -4,
                    techDebt: 5,
                    cash: -4000,
                  },
                },
                {
                  id: 'goodFlutterUIUpdate',
                  type: EventType.GOOD,
                  description:
                    'Нововведения во Flutter радикально улучшили пользовательский интерфейс приложения!',
                  profits: {
                    speed: 5,
                    techDebt: -2,
                    cash: 0,
                  },
                },
              ],
            },
            {
              id: 'webview',
              name: 'WebView',
              cost: 6000,
              profits: {
                speed: 7,
                techDebt: 7,
                cash: 0,
              },
              description:
                'WebView позволяет встраивать в мобильное приложение уже готовые веб-страницы с небольшими доработками',
              events: [
                {
                  id: 'badWebView',
                  type: EventType.SUPERBAD,
                  description:
                    'Критические уязвимости в WebView поставили под угрозу безопасность данных пользователей!',
                  profits: {
                    speed: -1,
                    techDebt: 6,
                    cash: -6000,
                  },
                },
                {
                  id: 'goodWebView',
                  type: EventType.GOOD,
                  description:
                    'Революция в WebView: новое обновление кардинально ускорило загрузку контента и улучшило взаимодействие с пользователем!',
                  profits: {
                    speed: 1,
                    techDebt: -4,
                    cash: 0,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_mobile_ios_state_manager',
          name: 'Mobile IOS state manager',
          theme: 'red',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'customUdf',
              name: 'Custom UDF',
              cost: 7000,
              profits: { speed: 4, techDebt: 8, cash: 0 },
              description:
                'Custom UDF — пользовательская реализация управления состоянием, даёт гибкость и контроль',
              events: [
                {
                  id: 'badCustomUdfComplexity',
                  type: EventType.BAD,
                  description:
                    'Сложность поддержки кастомного UDF привела к росту технического долга и ошибкам!',
                  profits: { speed: -3, techDebt: 4, cash: -4000 },
                },
                {
                  id: 'goodCustomUdfOptimization',
                  type: EventType.GOOD,
                  description:
                    'Революционная оптимизация Custom UDF ускорила работу с состоянием на 50 %!',
                  profits: { speed: 5, techDebt: -4, cash: 0 },
                },
              ],
            },
            {
              id: 'tca',
              name: 'TCA',
              cost: 6000,
              profits: {
                speed: 5,
                techDebt: 5,
                cash: 0,
              },
              description:
                'TCA (Type-safe Combine Architecture) — архитектура для управления состоянием с использованием Combine, обеспечивает безопасность типов и удобство работы',
              events: [
                {
                  id: 'badTcaCompatibility',
                  type: EventType.BAD,
                  description:
                    'Проблемы совместимости TCA с некоторыми фреймворками замедлили разработку функционала!',
                  profits: {
                    speed: -2,
                    techDebt: 3,
                    cash: -6000,
                  },
                },
                {
                  id: 'goodTcaUpdate',
                  type: EventType.GOOD,
                  description:
                    'Обновление TCA радикально упростило интеграцию с новыми фреймворками!',
                  profits: {
                    speed: 5,
                    techDebt: -2,
                    cash: 0,
                  },
                },
              ],
            },
            {
              id: 'mvx',
              name: 'MV(X)',
              cost: 5000,
              profits: {
                speed: 3,
                techDebt: 7,
                cash: 0,
              },
              description:
                'MV(X) — вариация шаблонного проектирования, обеспечивает структурированность кода',
              events: [
                {
                  id: 'badMvxDuplication',
                  type: EventType.BAD,
                  description:
                    'Избыточная сложность MV(X) привела к дублированию кода и увеличению технического долга!',
                  profits: {
                    speed: -2,
                    techDebt: 4,
                    cash: -4000,
                  },
                },
                {
                  id: 'goodMvXRefactoring',
                  type: EventType.GOOD,
                  description:
                    'Рефакторинг MV(X) значительно упростил архитектуру и ускорил разработку новых фич!',
                  profits: {
                    speed: 4,
                    techDebt: -2,
                    cash: 0,
                  },
                },
              ],
            },
            {
              id: 'mvvm',
              name: 'MVVM',
              cost: 5500,
              profits: {
                speed: 4,
                techDebt: 6,
                cash: 0,
              },
              description:
                'MVVM — упрощает работу с пользовательским интерфейсом и данными, но требует внимательного подхода к реализации связующего слоя',
              events: [
                {
                  id: 'badMvvmBinding',
                  type: EventType.BAD,
                  description:
                    'Проблемы с привязкой данных в MVVM замедлили разработку и увеличили количество ошибок!',
                  profits: {
                    speed: -2,
                    techDebt: 3,
                    cash: -5000,
                  },
                },
                {
                  id: 'goodMvvmUpdate',
                  type: EventType.GOOD,
                  description:
                    'Обновлённые инструменты для MVVM радикально упростили работу с привязкой данных!',
                  profits: {
                    speed: 4,
                    techDebt: -1,
                    cash: 0,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_mobile_android_state_manager',
          name: 'Mobile Android state manager',
          theme: 'green',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'mvi',
              name: 'MVI',
              cost: 7500,
              profits: { speed: 5, techDebt: 6, cash: 0 },
              description:
                'MVI (Model-View-Intent) — архитектурный паттерн, обеспечивающий чёткое разделение ответственности и предсказуемость состояния',
              events: [
                {
                  id: 'badMvIComplexity',
                  type: EventType.BAD,
                  description:
                    'Сложность внедрения MVI замедлила разработку и увеличила количество ошибок!',
                  profits: { speed: -2, techDebt: 3, cash: -3000 },
                },
                {
                  id: 'goodMvIPredictability',
                  type: EventType.GOOD,
                  description:
                    'Революционное обновление MVI радикально упростило отладку и тестирование приложения!',
                  profits: { speed: 3, techDebt: -2, cash: 0 },
                },
              ],
            },
            {
              id: 'mvvmand',
              name: 'MVVM',
              cost: 5500,
              profits: {
                speed: 4,
                techDebt: 6,
                cash: 0,
              },
              description:
                'MVVM — упрощает работу с пользовательским интерфейсом и данными, но требует внимательного подхода к реализации связующего слоя',
              events: [
                {
                  id: 'badMvvmBindinand',
                  type: EventType.BAD,
                  description:
                    'Проблемы с привязкой данных в MVVM замедлили разработку и увеличили количество ошибок!',
                  profits: {
                    speed: -2,
                    techDebt: 3,
                    cash: -5000,
                  },
                },
                {
                  id: 'goodMvvmUpdatadne',
                  type: EventType.GOOD,
                  description:
                    'Обновлённые инструменты для MVVM радикально упростили работу с привязкой данных!',
                  profits: {
                    speed: 4,
                    techDebt: -1,
                    cash: 0,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_mobile_ios_build_modularization',
          name: 'IOS build & modularization',
          theme: 'blue',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'tuist',
              name: 'Tuist',
              cost: 8000,
              profits: { speed: 6, techDebt: -2, cash: 0 },
              description:
                'Современный инструмент для управления Xcode проектами — автоматизирует настройку, ускоряет сборку',
              events: [
                {
                  id: 'badTuistMigration',
                  type: EventType.BAD,
                  description:
                    'Миграция на Tuist оказалась сложнее ожидаемого — потеряли неделю на настройку!',
                  profits: { speed: -3, techDebt: 2, cash: -4000 },
                },
                {
                  id: 'goodTuistCaching',
                  type: EventType.GOOD,
                  description:
                    'Кэширование Tuist сократило время сборки с 15 до 3 минут!',
                  profits: { speed: 5, techDebt: -3, cash: 0 },
                },
              ],
            },
            {
              id: 'vanillaXcodeproj',
              name: 'Ванильный xcodeproj',
              cost: 2000,
              profits: {
                speed: 2,
                techDebt: 8,
                cash: 0,
              },
              description:
                'Классический подход — ручное управление Xcode проектом без дополнительных инструментов',
              events: [
                {
                  id: 'badXcodeprojConflicts',
                  type: EventType.BAD,
                  description:
                    'Конфликты в .xcodeproj при мерже веток парализовали команду на полдня!',
                  profits: {
                    speed: -4,
                    techDebt: 5,
                    cash: -2000,
                  },
                },
                {
                  id: 'goodXcodeprojSimplicity',
                  type: EventType.GOOD,
                  description:
                    'Простота ванильного проекта позволила быстро онбордить нового разработчика!',
                  profits: {
                    speed: 3,
                    techDebt: -1,
                    cash: 1000,
                  },
                },
              ],
            },
            {
              id: 'cocoapods',
              name: 'CocoaPods',
              cost: 4500,
              profits: {
                speed: 3,
                techDebt: 4,
                cash: 0,
              },
              description:
                'Проверенный временем менеджер зависимостей для iOS — прост в использовании, но медленный',
              events: [
                {
                  id: 'badCocoaPodsInstall',
                  type: EventType.BAD,
                  description:
                    'pod install завис на 40 минут из-за медленного CDN — команда простаивает!',
                  profits: {
                    speed: -3,
                    techDebt: 3,
                    cash: -1500,
                  },
                },
                {
                  id: 'goodCocoaPodsEcosystem',
                  type: EventType.GOOD,
                  description:
                    'Огромная экосистема CocoaPods помогла найти готовое решение за 5 минут!',
                  profits: {
                    speed: 4,
                    techDebt: -1,
                    cash: 0,
                  },
                },
              ],
            },
            {
              id: 'bazel',
              name: 'Bazel',
              cost: 12000,
              profits: {
                speed: 8,
                techDebt: -4,
                cash: 0,
              },
              description:
                'Мощная система сборки от Google — сложная в настройке, но невероятно быстрая и масштабируемая',
              events: [
                {
                  id: 'badBazelComplexity',
                  type: EventType.SUPERBAD,
                  description:
                    'Настройка Bazel заняла месяц — команда чуть не взбунтовалась!',
                  profits: {
                    speed: -2,
                    techDebt: 6,
                    cash: -8000,
                  },
                },
                {
                  id: 'goodBazelPerformance',
                  type: EventType.GOOD,
                  description:
                    'Инкрементальная сборка Bazel работает молниеносно — продуктивность выросла в разы!',
                  profits: {
                    speed: 10,
                    techDebt: -5,
                    cash: 0,
                  },
                },
              ],
            },
            {
              id: 'gn',
              name: 'GN',
              cost: 15000,
              profits: {
                speed: 7,
                techDebt: -3,
                cash: 0,
              },
              description:
                'Экзотическая система сборки от Chromium — для тех, кто хочет полный контроль над процессом',
              events: [
                {
                  id: 'badGnDocumentation',
                  type: EventType.BAD,
                  description:
                    'Документация GN оказалась настолько скудной, что пришлось читать исходники!',
                  profits: {
                    speed: -4,
                    techDebt: 7,
                    cash: -5000,
                  },
                },
                {
                  id: 'goodGnFlexibility',
                  type: EventType.GOOD,
                  description:
                    'Гибкость GN позволила создать уникальную систему сборки под наши нужды!',
                  profits: {
                    speed: 6,
                    techDebt: -4,
                    cash: 2000,
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'quiz_mobile_android_build_modularization',
          name: 'Android build & modularization',
          theme: 'red',
          description: 'последний шаг и начинаем',
          units: [
            {
              id: 'gradle',
              name: 'Gradle',
              cost: 6000,
              profits: { speed: 5, techDebt: 3, cash: 0 },
              description:
                'Стандартная система сборки Android — гибкая и мощная, но иногда капризная',
              events: [
                {
                  id: 'badGradleSync',
                  type: EventType.BAD,
                  description:
                    'Gradle sync завис на час — вся команда Android разработки простаивает!',
                  profits: { speed: -3, techDebt: 4, cash: -3000 },
                },
                {
                  id: 'goodGradleBuildCache',
                  type: EventType.GOOD,
                  description:
                    'Настройка build cache сократила время сборки в 3 раза!',
                  profits: { speed: 6, techDebt: -2, cash: 0 },
                },
              ],
            },
            {
              id: 'bazelAndroid',
              name: 'Bazel',
              cost: 14000,
              profits: {
                speed: 9,
                techDebt: -3,
                cash: 0,
              },
              description:
                'Промышленная система сборки от Google — сложно настроить, но работает как часы',
              events: [
                {
                  id: 'badBazelMigration',
                  type: EventType.SUPERBAD,
                  description:
                    'Миграция Android проекта на Bazel превратилась в кошмар — потеряли 2 месяца!',
                  profits: {
                    speed: -4,
                    techDebt: 8,
                    cash: -10000,
                  },
                },
                {
                  id: 'goodBazelScaling',
                  type: EventType.GOOD,
                  description:
                    'Bazel позволил собирать огромный монорепозиторий за минуты вместо часов!',
                  profits: {
                    speed: 12,
                    techDebt: -5,
                    cash: 0,
                  },
                },
              ],
            },
            {
              id: 'maven',
              name: 'Maven',
              cost: 4000,
              profits: {
                speed: 3,
                techDebt: 5,
                cash: 0,
              },
              description:
                'Классический инструмент сборки Java — надежный, но устаревший для современной Android разработки',
              events: [
                {
                  id: 'badMavenDependencies',
                  type: EventType.BAD,
                  description:
                    'Конфликт зависимостей в Maven привел к dependency hell — проект не собирается!',
                  profits: {
                    speed: -4,
                    techDebt: 6,
                    cash: -2500,
                  },
                },
                {
                  id: 'goodMavenStability',
                  type: EventType.GOOD,
                  description:
                    'Стабильность Maven спасла проект — сборка работает годами без изменений!',
                  profits: {
                    speed: 2,
                    techDebt: -3,
                    cash: 1500,
                  },
                },
              ],
            },
            {
              id: 'gnAndroid',
              name: 'GN',
              cost: 18000,
              profits: {
                speed: 8,
                techDebt: -2,
                cash: 0,
              },
              description:
                'Экстремальный выбор — система сборки из мира Chromium, для тех кто любит сложности',
              events: [
                {
                  id: 'badGnLearningCurve',
                  type: EventType.SUPERBAD,
                  description:
                    'Изучение GN заняло полгода — команда чуть не уволилась!',
                  profits: {
                    speed: -5,
                    techDebt: 10,
                    cash: -8000,
                  },
                },
                {
                  id: 'goodGnPerformance',
                  type: EventType.GOOD,
                  description:
                    'Кастомная настройка GN дала невероятную скорость сборки!',
                  profits: {
                    speed: 10,
                    techDebt: -4,
                    cash: 3000,
                  },
                },
              ],
            },
          ],
        },
      ],
      projects: [
        {
          id: 'project_mobile_product_1',
          name: 'Продуктовый проект',
          description: 'Шазам достопримечательностей',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_mobile_product_2',
          name: 'Продуктовый проект',
          description: 'Подборки на новой главной',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_mobile_product_3',
          name: 'Продуктовый проект',
          description: '3D туры',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_mobile_product_4',
          name: 'Продуктовый проект',
          description: 'Новая галерея в отелях',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_mobile_product_5',
          name: 'Продуктовый проект',
          description: 'Добавление участников поездки',
          type: 'product',
          cost: 0,
          events: [],
        },
        {
          id: 'project_mobile_marketing_campaign_1',
          name: 'Маркетинговый проект',
          description: 'Горящие предложения',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'project_mobile_marketing_campaign_2',
          name: 'Маркетинговый проект',
          description: 'Итоги года в приложении',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'project_mobile_marketing_campaign_3',
          name: 'Маркетинговый проект',
          description: 'Повод для поездки: путешествие на концерты и фестивали',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'project_mobile_marketing_campaign_4',
          name: 'Маркетинговый проект',
          description: 'Ночь отелей в приложении',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'project_mobile_marketing_campaign_5',
          name: 'Маркетинговый проект',
          description: 'Лотерея в приложении',
          type: 'marketing',
          profits: { speed: 0, techDebt: 0, cash: 5000 },
          cost: 0,
          events: [],
        },
        {
          id: 'uiKitDevelopment',
          name: 'Разработка UI-kit для мобильного приложения',
          cost: 5000,
          type: 'techDebt',
          profits: {
            speed: 4,
            techDebt: -3,
            cash: 0,
          },
          description:
            'UI-kit упростит разработку новых экранов и компонентов, обеспечит единый стиль приложения, потребует времени на создание и согласование дизайн-системы.',
          events: [
            {
              id: 'badUiKitConstraints',
              type: EventType.SUPERBAD,
              description:
                'Ограничения UI-kit сковывают креативность дизайнеров!',
              profits: {
                speed: -2,
                techDebt: 2,
                cash: -4000,
              },
            },
            {
              id: 'goodUiKitAcceleration',
              type: EventType.GOOD,
              description:
                'UI-kit ускорил разработку: время на создание экранов сократилось вдвое!',
              profits: {
                speed: 3,
                techDebt: -1,
                cash: 8000,
              },
            },
          ],
        },
        {
          id: 'grafanaPrometheusSetup',
          name: 'Настройка мониторинга Grafana + Prometheus + Alertmanager',
          cost: 7500,
          type: 'techDebt',

          profits: {
            speed: 4,
            techDebt: -5,
            cash: 0,
          },
          description:
            'Внедрение полноценного стека мониторинга: Prometheus для сбора метрик, Grafana для визуализации, Alertmanager для уведомлений. Настройка дашбордов для отслеживания производительности API, использования памяти, времени отклика и ошибок.',
          events: [
            {
              id: 'badPrometheusStorageIssue',
              type: EventType.BAD,
              description:
                'Prometheus съел всё дисковое пространство из-за неправильной настройки retention policy!',
              profits: {
                speed: -2,
                techDebt: 2,
                cash: -5000,
              },
            },
            {
              id: 'goodAlertingPreventsOutage',
              type: EventType.GOOD,
              description:
                'Система алертов предотвратила критический сбой: Alertmanager вовремя уведомил о росте нагрузки!',
              profits: {
                speed: 3,
                techDebt: -3,
                cash: 12000,
              },
            },
          ],
        },
        {
          id: 'cypressE2ETestingSuite',
          name: 'Внедрение Cypress для E2E тестирования + Jest для unit-тестов',
          cost: 8500,
          type: 'techDebt',

          profits: {
            speed: 5,
            techDebt: -6,
            cash: 0,
          },
          description:
            'Настройка полноценного тестового окружения: Cypress для end-to-end тестирования пользовательских сценариев, Jest для unit-тестов компонентов, настройка CI/CD pipeline с автоматическим запуском тестов при каждом коммите.',
          events: [
            {
              id: 'badCypressFlakiness',
              type: EventType.SUPERBAD,
              description:
                'Cypress тесты стали нестабильными из-за изменений в UI: 30% тестов падают случайно!',
              profits: {
                speed: -4,
                techDebt: 3,
                cash: -7000,
              },
            },
            {
              id: 'goodTestAutomationSavesTime',
              type: EventType.GOOD,
              description:
                'Автотесты обнаружили критический баг перед релизом: экономия времени и репутации!',
              profits: {
                speed: 6,
                techDebt: -4,
                cash: 15000,
              },
            },
          ],
        },
        {
          id: 'oauthJwtSecurityImplementation',
          name: 'Внедрение OAuth 2.0 + JWT токенов + двухфакторная аутентификация',
          cost: 9500,
          type: 'techDebt',

          profits: {
            speed: 2,
            techDebt: -7,
            cash: 0,
          },
          description:
            'Полная модернизация системы безопасности: внедрение OAuth 2.0 для авторизации через соцсети, JWT токены для stateless аутентификации, двухфакторная аутентификация через SMS/TOTP, шифрование персональных данных по стандарту AES-256.',
          events: [
            {
              id: 'badOAuthProviderOutage',
              type: EventType.BAD,
              description:
                'Сбой OAuth провайдера Google заблокировал вход 60% пользователей на 4 часа!',
              profits: {
                speed: -3,
                techDebt: 4,
                cash: -8000,
              },
            },
            {
              id: 'goodSecurityAuditPassed',
              type: EventType.GOOD,
              description:
                'Приложение успешно прошло аудит безопасности: получен сертификат SOC 2 Type II!',
              profits: {
                speed: 2,
                techDebt: -5,
                cash: 20000,
              },
            },
          ],
        },
        {
          id: 'redisCachingAndDatabaseOptimization',
          name: 'Внедрение Redis кеширования + оптимизация SQL запросов',
          cost: 6500,
          type: 'techDebt',

          profits: {
            speed: 6,
            techDebt: -4,
            cash: 0,
          },
          description:
            'Комплексная оптимизация производительности: внедрение Redis для кеширования частых запросов, оптимизация медленных SQL запросов с добавлением индексов, настройка connection pooling, внедрение lazy loading для тяжелых операций.',
          events: [
            {
              id: 'badRedisCacheInvalidation',
              type: EventType.BAD,
              description:
                'Проблема с инвалидацией кеша Redis: пользователи видят устаревшие данные!',
              profits: {
                speed: -2,
                techDebt: 3,
                cash: -6000,
              },
            },
            {
              id: 'goodDatabasePerformanceBoost',
              type: EventType.GOOD,
              description:
                'Оптимизация запросов сократила время отклика API в 5 раз: нагрузка на сервер снизилась на 70%!',
              profits: {
                speed: 8,
                techDebt: -3,
                cash: 18000,
              },
            },
          ],
        },
      ],
      actions: [
        {
          id: 'action_mobile_1',
          name: 'Всей командой идем курить кальян',
          description: '',
          cost: 5000,
          events: [],
          profits: {
            speed: 10,
            techDebt: 0,
            cash: 0,
          },
        },
        {
          id: 'action_mobile_2',
          name: 'Сгенерировать коллеге веселое AI поздравление',
          description: '',
          cost: 0,
          events: [],
          profits: {
            speed: 3,
            techDebt: 0,
            cash: 0,
          },
        },
        {
          id: 'action_mobile_3',
          name: 'Написать в TravelBar и пригласить всех в пятницу на балкон',
          description: '',
          cost: 1000,
          events: [],
          profits: {
            speed: 6,
            techDebt: 0,
            cash: 0,
          },
        },
        {
          id: 'action_mobile_4',
          name: 'Прихватить дополнительно парочку багов и озеленить zbp',
          description: '',
          cost: 2000,
          events: [],
          profits: {
            speed: 0,
            techDebt: -4,
            cash: 0,
          },
        },
        {
          id: 'action_mobile_5',
          name: 'Устроить Хакатон по автоматизации написания автотестов',
          description: '',
          cost: 2500,
          events: [],
          profits: {
            speed: 2,
            techDebt: -4,
            cash: 0,
          },
        },
        {
          id: 'action_mobile_6',
          name: 'Каждую пятницу устраиваем день с котиками в офисе',
          description: '',
          cost: 0,
          events: [],
          profits: {
            speed: 4,
            techDebt: 0,
            cash: 0,
          },
        },
      ],
    },
  ],
};
