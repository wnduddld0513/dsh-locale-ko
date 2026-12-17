/**
 * dsh-locale-ko — Client half: the Korean language and its page on the Plugins page.
 *
 * Korean enters through the public locale API: `addLanguage` for the selectable language and
 * `register(ns, 'ko', dict)` for every namespace. Each translation pack keeps its dictionaries in
 * a package-local chunk fetched only while its switch on this bundle's Plugins page is on;
 * switching it off withdraws every registration. Third-party plugin packs default to off so users
 * opt in per plugin. Package titles and descriptions are LocalizedText maps that never consult
 * dictionaries, so while a pack is on `resolveText` answers Korean for the Japanese or English
 * entry those maps carry. Plugins that hardcode copy without `ctx.locale` (such as dsh-qwen-studio)
 * are translated inside their own DOM roots while their switch is on and restored when off.
 * The page's controls are this plugin's own, with the host's switch markup and tokens copied in:
 * Harness Client packages are not loaded as modules.
 */
window.__ModuleLoader__.load({
  id: 'dsh-locale-ko',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'langKorean'
    const ENTRY = 'locale-ko'
    const KO = 'ko'

    /** One switch per pack, rendered in this order within its group. */
    const PACKS = [
      { field: 'dsh', group: 'dsh', default: true, load: () => require.async('./client.dsh-ko.js') },
      { field: 'agyLink', group: 'plugins', default: false, load: () => require.async('./client.plugin-agy-link-ko.js') },
      { field: 'archiveManager', group: 'plugins', default: false, load: () => require.async('./client.plugin-archive-manager-ko.js') },
      { field: 'skillsManager', group: 'plugins', default: false, load: () => require.async('./client.plugin-skills-manager-ko.js') },
      { field: 'pluginSubscriptions', group: 'plugins', default: false, load: () => require.async('./client.plugin-plugin-subscriptions-ko.js') },
      { field: 'commandcodeProvider', group: 'plugins', default: false, load: () => require.async('./client.plugin-commandcode-provider-ko.js') },
      { field: 'qwenStudio', group: 'plugins', default: false, load: () => require.async('./client.plugin-qwen-studio-ko.js') },
    ]
    const GROUPS = ['dsh', 'plugins']

    const en = {
      'summary': 'Korean for the DeepSeek Harness interface and optional third-party plugins.',
      'pack.dsh': 'DeepSeek Harness Korean',
      'pack.dsh.hint': 'The interface copy and built-in plugin titles and descriptions. When off, they return to the language selected in General.',
      'group.plugins': 'Plugin translations',
      'group.plugins.hint': 'Optional Korean packs for third-party plugins (off by default). Enable only the plugins you want translated.',
      'pack.agyLink': 'dsh-agy-link Korean',
      'pack.agyLink.hint': 'Antigravity Link console, account pool, quotas, /atw side questions, and settings.',
      'pack.archiveManager': 'dsh-archive-manager Korean',
      'pack.archiveManager.hint': 'Archived session organizer, batch actions, quick preview, and cache rebuild.',
      'pack.skillsManager': 'dsh-skills-manager Korean',
      'pack.skillsManager.hint': 'Skills Manager pages, repositories, bulk actions, and token estimates.',
      'pack.pluginSubscriptions': 'dsh-plugin-subscriptions Korean',
      'pack.pluginSubscriptions.hint': 'Subscription accounts, usage dashboard, quota windows, and proxy settings.',
      'pack.commandcodeProvider': 'dsh-commandcode-provider Korean',
      'pack.commandcodeProvider.hint': 'Command Code settings, account rotation, quota panel, and usage analysis.',
      'pack.qwenStudio': 'dsh-qwen-studio Korean',
      'pack.qwenStudio.hint': 'Image & video studio, gallery, presets, advanced generation, and plugin settings.',
      'state.loading': 'Loading the dictionaries…',
      'state.failed': 'The dictionaries could not be loaded: {message}',
      'language.inactive': 'Korean is available, but another display language is selected.',
      'language.activate': 'Switch to Korean',
      'saveFailed': 'This value was not accepted.',
      'loading': 'Loading…',
      'unavailable': 'These settings are unavailable. Check that the plugin is on in Plugins.',
      'readOnly': 'Read only: a higher configuration layer sets these values.',
      'renderFailed': 'This page could not be displayed:',
    }
    const zh = {
      'summary': 'DeepSeek Harness 界面及可选第三方插件的韩语翻译。',
      'pack.dsh': 'DeepSeek Harness 韩语',
      'pack.dsh.hint': '界面文案以及内置插件的名称和说明。关闭后恢复为“通用”中选择的语言。',
      'group.plugins': '插件翻译',
      'group.plugins.hint': '第三方插件的可选韩语语言包（默认关闭）。仅开启需要翻译的插件即可。',
      'pack.agyLink': 'dsh-agy-link 韩语',
      'pack.agyLink.hint': 'Antigravity Link 控制台、账号池、额度、/atw 旁路提问与设置。',
      'pack.archiveManager': 'dsh-archive-manager 韩语',
      'pack.archiveManager.hint': '归档会话管理、批量操作、快速预览与缓存重建。',
      'pack.skillsManager': 'dsh-skills-manager 韩语',
      'pack.skillsManager.hint': '技能管理页面、仓库、批量操作与 Token 估算。',
      'pack.pluginSubscriptions': 'dsh-plugin-subscriptions 韩语',
      'pack.pluginSubscriptions.hint': '订阅账号、用量看板、额度窗口与代理设置。',
      'pack.commandcodeProvider': 'dsh-commandcode-provider 韩语',
      'pack.commandcodeProvider.hint': 'Command Code 设置、多账号轮换、额度面板与用量分析。',
      'pack.qwenStudio': 'dsh-qwen-studio 韩语',
      'pack.qwenStudio.hint': '图像与视频创作工坊、图库、预设、高级参数与插件设置。',
      'state.loading': '正在加载词典…',
      'state.failed': '无法加载词典：{message}',
      'language.inactive': '韩语已可用，但当前选择的是其他显示语言。',
      'language.activate': '切换到韩语',
      'saveFailed': '该值未被接受。',
      'loading': '加载中…',
      'unavailable': '无法读取这些设置。请确认插件页面中已启用该插件。',
      'readOnly': '只读：这些值由更高的配置层设置。',
      'renderFailed': '无法显示此页面：',
    }
    const ko = {
      'summary': 'DeepSeek Harness 화면과 서드파티 플러그인을 한국어로 표시합니다.',
      'pack.dsh': 'DeepSeek Harness 한글화',
      'pack.dsh.hint': '화면 문구와 내장 플러그인 이름·설명을 한국어로 표시합니다. 끄면 일반 설정에서 고른 언어로 돌아갑니다.',
      'group.plugins': '플러그인 번역',
      'group.plugins.hint': '서드파티 플러그인용 선택형 한국어 팩입니다(기본값: 꺼짐). 필요한 플러그인만 켜서 사용하세요.',
      'pack.agyLink': 'dsh-agy-link 한글화',
      'pack.agyLink.hint': 'Antigravity Link 콘솔, 계정 풀, 할당량, /atw 보조 질문 및 설정.',
      'pack.archiveManager': 'dsh-archive-manager 한글화',
      'pack.archiveManager.hint': '보관된 세션 관리, 일괄 작업, 빠른 미리보기 및 캐시 재구축.',
      'pack.skillsManager': 'dsh-skills-manager 한글화',
      'pack.skillsManager.hint': '스킬 관리 페이지, 저장소, 일괄 작업 및 토큰 추정치.',
      'pack.pluginSubscriptions': 'dsh-plugin-subscriptions 한글화',
      'pack.pluginSubscriptions.hint': '구독 계정, 사용량 대시보드, 할당량 창 및 프록시 설정.',
      'pack.commandcodeProvider': 'dsh-commandcode-provider 한글화',
      'pack.commandcodeProvider.hint': 'Command Code 설정, 다중 계정 순환, 할당량 패널 및 사용량 분석.',
      'pack.qwenStudio': 'dsh-qwen-studio 한글화',
      'pack.qwenStudio.hint': '이미지·동영상 스튜디오, 갤러리, 사전 설정, 고급 생성 및 플러그인 설정.',
      'state.loading': '사전을 불러오는 중…',
      'state.failed': '사전을 불러오지 못했습니다: {message}',
      'language.inactive': '한국어를 쓸 수 있지만 다른 표시 언어가 선택되어 있습니다.',
      'language.activate': '한국어로 전환',
      'saveFailed': '이 값이 반영되지 않았습니다.',
      'loading': '불러오는 중…',
      'unavailable': '설정을 읽을 수 없습니다. 플러그인 페이지에서 이 플러그인이 켜져 있는지 확인하세요.',
      'readOnly': '읽기 전용: 상위 설정 계층이 이 값을 정합니다.',
      'renderFailed': '이 페이지를 표시하지 못했습니다:',
    }

    const CSS = `
.lk-page{min-width:0;color:var(--dsw-alias-label-primary)}
.lk-group{margin:20px 0 2px;font-size:13px;font-weight:600;line-height:20px;color:var(--dsw-alias-label-secondary)}
.lk-row{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:.5px solid var(--dsw-alias-border-l2)}
.lk-row-text{min-width:0;flex:1}
.lk-label{display:block;font-size:14px;line-height:22px}
.lk-hint{margin:2px 0 0;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-tertiary)}
.lk-error{margin:4px 0 0;font-size:12px;line-height:1.5;color:var(--dsw-alias-state-error-primary)}
.lk-switch{box-sizing:border-box;position:relative;flex:0 0 auto;width:36px;height:20px;margin-top:1px;padding:2px;border:0;border-radius:999px;background:var(--dsw-alias-border-l3);cursor:pointer}
.lk-switch[aria-checked=true]{background:var(--dsw-alias-brand-primary)}
.lk-switch:disabled{cursor:default;opacity:.5}
.lk-switch:focus-visible,.lk-button:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}
.lk-thumb{display:block;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-label-primary-foreground);transition:transform .12s ease}
.lk-switch[aria-checked=false] .lk-thumb{background:var(--dsw-alias-switch-thumb)}
.lk-switch[aria-checked=true] .lk-thumb{transform:translate(16px)}
.lk-notice{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:12px 0 0;padding:10px 12px;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-module-platform);font-size:13px;line-height:1.5}
.lk-button{appearance:none;flex:0 0 auto;border:0;border-radius:var(--dsw-radius-md);padding:4px 12px;background:var(--dsw-alias-brand-primary);font:inherit;font-size:13px;line-height:1.5;color:var(--dsw-alias-label-primary-foreground);cursor:pointer}
`

    const isKorean = (id) => typeof id === 'string' && id.toLowerCase() === KO
    const DOM_ATTRS = ['placeholder', 'title', 'aria-label']

    /**
     * Scoped DOM translator for plugins that hardcode UI strings instead of using `ctx.locale`.
     * Records every original value before modifying a node so toggling the pack off or switching
     * away from Korean restores the exact original DOM content.
     */
    function createDomTranslator() {
      let observer = null
      let activeEntries = []
      let selectorStr = ''
      let scheduled = false
      const pendingRoots = new Set()
      const origText = new WeakMap()
      const lastText = new WeakMap()
      const trackedText = new Set()
      const origAttr = new WeakMap()
      const lastAttr = new WeakMap()
      const trackedAttr = new Set()

      const lookup = (raw) => {
        if (!raw) return undefined
        for (const entry of activeEntries) {
          const direct = entry.domText?.[raw]
          if (direct !== undefined) return direct
          const trimmed = raw.trim()
          if (trimmed && trimmed !== raw) {
            const inner = entry.domText?.[trimmed]
            if (inner !== undefined) {
              const lead = raw.slice(0, raw.indexOf(trimmed))
              const trail = raw.slice(raw.indexOf(trimmed) + trimmed.length)
              return lead + inner + trail
            }
          }
          if (entry.compiledPatterns) {
            for (const [re, replacement] of entry.compiledPatterns) {
              if (re.test(raw)) return raw.replace(re, replacement)
            }
          }
        }
        return undefined
      }

      const translateTextNode = (node) => {
        const cur = node.nodeValue
        if (typeof cur !== 'string' || !cur.trim()) return
        if (lastText.get(node) === cur) return
        const translated = lookup(cur)
        if (translated === undefined || translated === cur) return
        origText.set(node, cur)
        lastText.set(node, translated)
        trackedText.add(node)
        node.nodeValue = translated
      }

      const translateAttrs = (el) => {
        for (const attr of DOM_ATTRS) {
          if (!el.hasAttribute(attr)) continue
          const cur = el.getAttribute(attr)
          if (!cur) continue
          const lastMap = lastAttr.get(el)
          if (lastMap?.get(attr) === cur) continue
          const translated = lookup(cur)
          if (translated === undefined || translated === cur) continue
          let oMap = origAttr.get(el)
          if (!oMap) { oMap = new Map(); origAttr.set(el, oMap) }
          let lMap = lastMap
          if (!lMap) { lMap = new Map(); lastAttr.set(el, lMap) }
          oMap.set(attr, cur)
          lMap.set(attr, translated)
          trackedAttr.add(el)
          el.setAttribute(attr, translated)
        }
      }

      const translateSubtree = (root) => {
        if (!root || root.nodeType !== 1) return
        translateAttrs(root)
        const walker = document.createTreeWalker(root, 5 /* SHOW_ELEMENT | SHOW_TEXT */)
        let node = walker.nextNode()
        while (node) {
          if (node.nodeType === 3) translateTextNode(node)
          else if (node.nodeType === 1) translateAttrs(node)
          node = walker.nextNode()
        }
      }

      // Sidebar entry for dsh-qwen-studio renders a plain "创作" button outside .q2/.h3 roots.
      const SIDEBAR_SELECTOR = 'aside button, nav button, [role="navigation"] button, [data-slot*="sidebar"] button, [class*="panelEntry"] button, [class*="panelRow"]'
      const translateSidebarEntries = () => {
        if (!activeEntries.some((e) => e.domText?.['创作'] !== undefined)) return
        for (const el of document.querySelectorAll(SIDEBAR_SELECTOR)) {
          if (el.closest('[data-slot="conversation.chat.node"]')) continue
          const walker = document.createTreeWalker(el, 4 /* SHOW_TEXT */)
          let node = walker.nextNode()
          while (node) {
            if (node.nodeValue?.trim() === '创作') translateTextNode(node)
            node = walker.nextNode()
          }
          if (el.getAttribute('aria-label') === '创作' || el.getAttribute('title') === '创作') {
            translateAttrs(el)
          }
        }
      }

      const sweepAll = () => {
        if (!selectorStr || typeof document === 'undefined' || !document.body) return
        for (const root of document.querySelectorAll(selectorStr)) translateSubtree(root)
        translateSidebarEntries()
      }

      const pruneDisconnected = () => {
        for (const node of trackedText) {
          if (!node.isConnected) trackedText.delete(node)
        }
        for (const el of trackedAttr) {
          if (!el.isConnected) trackedAttr.delete(el)
        }
      }

      const flush = () => {
        scheduled = false
        if (activeEntries.length === 0) return
        for (const root of pendingRoots) {
          if (root.isConnected) translateSubtree(root)
        }
        pendingRoots.clear()
        translateSidebarEntries()
        pruneDisconnected()
      }

      const scheduleRoot = (el) => {
        if (!el || el.nodeType !== 1) return
        pendingRoots.add(el)
        if (!scheduled) {
          scheduled = true
          Promise.resolve().then(flush)
        }
      }

      const restoreAll = () => {
        pendingRoots.clear()
        scheduled = false
        for (const node of trackedText) {
          const orig = origText.get(node)
          if (orig !== undefined && node.isConnected && node.nodeValue === lastText.get(node)) {
            node.nodeValue = orig
          }
          origText.delete(node)
          lastText.delete(node)
        }
        trackedText.clear()
        for (const el of trackedAttr) {
          const oMap = origAttr.get(el)
          const lMap = lastAttr.get(el)
          if (oMap && el.isConnected) {
            for (const [attr, orig] of oMap.entries()) {
              if (el.getAttribute(attr) === lMap?.get(attr)) el.setAttribute(attr, orig)
            }
          }
          origAttr.delete(el)
          lastAttr.delete(el)
        }
        trackedAttr.clear()
      }

      const stopObserver = () => {
        if (observer !== null) {
          observer.disconnect()
          observer = null
        }
      }

      const startObserver = () => {
        if (observer !== null || typeof MutationObserver === 'undefined' || !document.body) return
        observer = new MutationObserver((records) => {
          if (!selectorStr) return
          for (const rec of records) {
            if (rec.type === 'characterData') {
              const parent = rec.target.parentElement
              const root = parent?.closest(selectorStr)
              if (root) translateTextNode(rec.target)
              else if (rec.target.nodeValue?.trim() === '创作' && parent?.closest('aside, nav, [role="navigation"], [data-slot*="sidebar"]')) {
                translateTextNode(rec.target)
              }
              continue
            }
            for (const added of rec.addedNodes) {
              if (added.nodeType === 3) {
                const root = added.parentElement?.closest(selectorStr)
                if (root) translateTextNode(added)
              } else if (added.nodeType === 1) {
                const closest = added.closest?.(selectorStr)
                if (closest) {
                  scheduleRoot(added)
                } else if (added.querySelectorAll) {
                  const nested = added.querySelectorAll(selectorStr)
                  for (const n of nested) scheduleRoot(n)
                  if (added.closest?.('aside, nav, [role="navigation"], [data-slot*="sidebar"]') || added.querySelector?.('aside, nav, [data-slot*="sidebar"]')) {
                    if (!scheduled) { scheduled = true; Promise.resolve().then(flush) }
                  }
                }
              }
            }
          }
        })
        observer.observe(document.body, { childList: true, subtree: true, characterData: true })
      }

      return {
        sync(entries, active) {
          const domEntries = active ? entries.filter((e) => e.domText || e.compiledPatterns) : []
          if (domEntries.length === 0) {
            stopObserver()
            activeEntries = []
            selectorStr = ''
            restoreAll()
            return
          }
          activeEntries = domEntries
          const selectors = [...new Set(domEntries.flatMap((e) => e.domSelectors ?? []))]
          selectorStr = selectors.join(', ')
          sweepAll()
          startObserver()
        },
        dispose() {
          stopObserver()
          activeEntries = []
          selectorStr = ''
          restoreAll()
        },
      }
    }

    /**
     * Applies the packs the settings document asks for. Only a change of a pack's effective state
     * acts, so a chunk that failed to load is retried by switching it off and on, not on every
     * settings update.
     */
    function createController(locale, source) {
      const states = {}
      const desired = {}
      const generation = {}
      const held = new Map()
      const listeners = new Set()
      const domTranslator = createDomTranslator()
      let version = 0
      let language
      let patched
      let activateWhenReady = false
      let disposed = false

      const switchedOn = (pack, value) => {
        const saved = value?.[pack.field]
        return typeof saved === 'boolean' ? saved : pack.default === true
      }

      const notify = () => {
        version++
        for (const listener of [...listeners]) listener()
      }
      const setState = (field, state) => {
        states[field] = state
        notify()
      }

      /** Holds the Korean definition while a pack is on, unless another plugin already provides it. */
      const syncLanguage = () => {
        const wanted = held.size > 0
        if (wanted && language === undefined && !locale.getSnapshot().locales.some((l) => isKorean(l.id))) {
          language = locale.addLanguage({ id: KO, label: '한국어', fallback: 'en' })
        } else if (!wanted && language !== undefined) {
          const dispose = language
          language = undefined
          dispose()
        }
      }

      const syncResolveText = () => {
        const wanted = [...held.values()].some((entry) => entry.packageText !== undefined || entry.englishText !== undefined)
        if (wanted && patched === undefined) {
          const proto = Object.getPrototypeOf(locale)
          const original = proto.resolveText
          const replacement = function resolveText(text) {
            if (text !== null && typeof text === 'object' && text.ko === undefined && isKorean(this.getSnapshot().active)) {
              if (typeof text.ja === 'string') {
                for (const entry of held.values()) {
                  const translated = entry.packageText?.[text.ja]
                  if (translated !== undefined) return translated
                }
              }
              if (typeof text.en === 'string') {
                for (const entry of held.values()) {
                  const translated = entry.englishText?.[text.en]
                  if (translated !== undefined) return translated
                }
              }
            }
            return original.call(this, text)
          }
          proto.resolveText = replacement
          patched = { proto, original, replacement }
        } else if (!wanted && patched !== undefined) {
          if (patched.proto.resolveText === patched.replacement) patched.proto.resolveText = patched.original
          patched = undefined
        }
      }

      const syncDomText = () => {
        domTranslator.sync([...held.values()], isKorean(locale.getSnapshot().active))
      }

      const syncAll = () => {
        syncLanguage()
        syncResolveText()
        syncDomText()
      }

      async function turnOn(pack) {
        const run = (generation[pack.field] = (generation[pack.field] ?? 0) + 1)
        setState(pack.field, { kind: 'loading' })
        let data
        try {
          data = await pack.load()
        } catch (error) {
          if (!disposed && generation[pack.field] === run) setState(pack.field, { kind: 'failed', error })
          return
        }
        if (disposed || generation[pack.field] !== run) return
        // Dictionaries first, so a stored Korean preference never resolves before its copy exists.
        const disposers = []
        try {
          for (const [ns, dict] of Object.entries(data.dictionaries ?? {})) disposers.push(locale.register(ns, KO, dict))
          const compiledPatterns = Array.isArray(data.domPatterns)
            ? data.domPatterns.map(([pattern, replacement]) => [new RegExp(pattern), replacement])
            : undefined
          held.set(pack.field, {
            packageText: data.packageText,
            englishText: data.englishText,
            domText: data.domText,
            domSelectors: data.domSelectors,
            compiledPatterns,
            dispose: () => {
              for (const dispose of disposers.reverse()) dispose()
            },
          })
          syncAll()
        } catch (error) {
          held.delete(pack.field)
          for (const dispose of disposers.reverse()) dispose()
          syncAll()
          setState(pack.field, { kind: 'failed', error })
          return
        }
        setState(pack.field, { kind: 'on' })
        if (activateWhenReady) {
          activateWhenReady = false
          if (!isKorean(locale.getSnapshot().active)) locale.setLocale(KO)
        }
      }

      function turnOff(pack) {
        generation[pack.field] = (generation[pack.field] ?? 0) + 1
        const entry = held.get(pack.field)
        held.delete(pack.field)
        entry?.dispose()
        syncAll()
        setState(pack.field, { kind: 'off' })
      }

      const reconcile = () => {
        const snapshot = source.getSnapshot()
        if (disposed || snapshot.status !== 'ready') return
        for (const pack of PACKS) {
          const want = switchedOn(pack, snapshot.value)
          if (desired[pack.field] === want) continue
          desired[pack.field] = want
          if (want) turnOn(pack)
          else turnOff(pack)
        }
      }

      return {
        start() {
          const stopSource = source.subscribe(reconcile)
          // Another plugin's Korean definition may unload while a pack is on; take it over then.
          const stopLocale = locale.subscribe(() => {
            if (!disposed) {
              syncLanguage()
              syncDomText()
            }
          })
          reconcile()
          return () => {
            disposed = true
            stopSource()
            stopLocale()
            for (const entry of held.values()) entry.dispose()
            held.clear()
            domTranslator.dispose()
            syncAll()
          }
        },
        subscribe(listener) {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        getVersion: () => version,
        switchedOn,
        state: (field) => states[field] ?? { kind: 'off' },
        anyOn: () => held.size > 0,
        requestActivation(value) {
          activateWhenReady = value
        },
      }
    }

    function Switch({ checked, disabled, label, onChange }) {
      return h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': checked,
        'aria-label': label,
        disabled,
        className: 'lk-switch',
        onClick: () => onChange(!checked),
      }, h('span', { className: 'lk-thumb' }))
    }

    function Row({ label, hint, error, children }) {
      return h('div', { className: 'lk-row' },
        h('div', { className: 'lk-row-text' },
          h('span', { className: 'lk-label' }, label),
          hint ? h('p', { className: 'lk-hint' }, hint) : null,
          error ? h('p', { className: 'lk-error', role: 'alert' }, error) : null),
        children)
    }

    function Panel({ form, controller, locale, t }) {
      const snapshot = React.useSyncExternalStore(form.subscribe, form.getSnapshot)
      React.useSyncExternalStore(controller.subscribe, controller.getVersion)
      const active = React.useSyncExternalStore(locale.subscribe, () => locale.getSnapshot().active)
      const [busy, setBusy] = React.useState(false)
      const [errors, setErrors] = React.useState({})
      const page = 'lk-page'
      if (snapshot.status !== 'ready') {
        return h('div', { className: page }, h('p', { className: 'lk-hint' }, t(snapshot.status === 'loading' ? 'loading' : 'unavailable')))
      }
      const write = async (field, value) => {
        setBusy(true)
        setErrors((current) => ({ ...current, [field]: undefined }))
        // Switching a pack on is a request to read Korean, so it also selects the language.
        controller.requestActivation(value === true)
        let accepted = false
        try {
          accepted = await form.set(field, value)
        } catch {
          accepted = false
        }
        setBusy(false)
        if (!accepted) {
          controller.requestActivation(false)
          setErrors((current) => ({ ...current, [field]: t('saveFailed') }))
        }
      }
      const locked = !snapshot.writable || busy
      const status = (field) => {
        const state = controller.state(field)
        if (state.kind === 'loading') return t('state.loading')
        if (state.kind === 'failed') return t('state.failed', { message: String(state.error?.message ?? state.error) })
        return undefined
      }
      return h('div', { className: page },
        h('style', null, CSS),
        GROUPS.map((group) => h('section', { key: group },
          group === 'dsh' ? null : h('h3', { className: 'lk-group' }, t(`group.${group}`)),
          group === 'dsh' ? null : h('p', { className: 'lk-hint' }, t(`group.${group}.hint`)),
          PACKS.filter((pack) => pack.group === group).map((pack) => h(Row, {
            key: pack.field,
            label: t(`pack.${pack.field}`),
            hint: t(`pack.${pack.field}.hint`),
            error: errors[pack.field] ?? status(pack.field),
          }, h(Switch, {
            checked: controller.switchedOn(pack, snapshot.value),
            disabled: locked,
            label: t(`pack.${pack.field}`),
            onChange: (value) => write(pack.field, value),
          }))))),
        controller.anyOn() && !isKorean(active)
          ? h('div', { className: 'lk-notice', role: 'status' },
            h('span', null, t('language.inactive')),
            h('button', { type: 'button', className: 'lk-button', onClick: () => locale.setLocale(KO) }, t('language.activate')))
          : null,
        snapshot.writable ? null : h('p', { className: 'lk-hint' }, t('readOnly')))
    }

    /** A failure stays readable on the page; an uncaught throw would blank the slot entry. */
    class Guard extends React.Component {
      constructor(props) {
        super(props)
        this.state = { error: null }
      }

      static getDerivedStateFromError(error) {
        return { error }
      }

      render() {
        if (this.state.error === null) return this.props.children
        return h('p', { className: 'lk-error', role: 'alert' }, `${this.props.t('renderFailed')} ${String(this.state.error?.message ?? this.state.error)}`)
      }
    }

    return {
      inject: ['slots', 'locale', 'configForms'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh, ko }), 'dsh-locale-ko: page dictionary')
        const t = ctx.locale.bind(NS)
        // Service objects are class instances whose methods read `this`; hooks detach them.
        const runtime = ctx.locale
        const locale = {
          subscribe: (listener) => runtime.subscribe(listener),
          getSnapshot: () => runtime.getSnapshot(),
          setLocale: (id) => runtime.setLocale(id),
        }
        const source = ctx.configForms.get(ENTRY)
        const form = {
          subscribe: (listener) => source.subscribe(listener),
          getSnapshot: () => source.getSnapshot(),
          set: (field, value) => source.set(field, value),
        }
        const controller = createController(runtime, form)
        ctx.effect(() => controller.start(), 'dsh-locale-ko: packs')
        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: 'dsh-locale-ko',
          locale: NS,
        }, ({ view }) => (view === 'summary' ? t('summary') : h(Guard, { t }, h(Panel, { form, controller, locale, t })))))
      },
    }
  },
})
