/**
 * dsh-locale-ko — Host half.
 *
 * Owns the `locale-ko` settings namespace: the switches of the core and third-party plugin
 * translation packs. The Client half reads them through `configForms` and registers or withdraws
 * the Korean dictionaries; nothing model-facing is registered.
 */

import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'

// A local directory installed as a link lies outside the profile's module routing, so a failed bare
// import resolves from the running Host's own entry file instead.
async function load(specifier) {
  try {
    return await import(specifier)
  } catch (error) {
    if (error?.code !== 'ERR_MODULE_NOT_FOUND' || !process.argv[1]) throw error
    return import(pathToFileURL(createRequire(process.argv[1]).resolve(specifier)).href)
  }
}

const z = (await load('@deepseek-ai/schemastery')).default

export const name = 'locale-ko'

/** Volatile fields are switched on this bundle's Plugins page and apply without a remount. */
export const Config = z.object({
  dsh: z.boolean().default(true).description('Show the DeepSeek Harness interface and built-in plugin titles in Korean.').volatile(),
  agyLink: z.boolean().default(false).description('Show dsh-agy-link in Korean.').volatile(),
  archiveManager: z.boolean().default(false).description('Show @michengai/dsh-archive-manager in Korean.').volatile(),
  skillsManager: z.boolean().default(false).description('Show @michengai/dsh-skills-manager in Korean.').volatile(),
  pluginSubscriptions: z.boolean().default(false).description('Show dsh-plugin-subscriptions in Korean.').volatile(),
  commandcodeProvider: z.boolean().default(false).description('Show @mars-sea/dsh-commandcode-provider in Korean.').volatile(),
  qwenStudio: z.boolean().default(false).description('Show dsh-qwen-studio in Korean.').volatile(),
})

export function apply(ctx) {
  // The Client half ships its own page, so a client building pages from the schema should not.
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber))
  })
}
