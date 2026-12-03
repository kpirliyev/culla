// The address of Culla's page on the Mac App Store, from release.json's
// `appStore`. Empty until the app is approved and live there: while it is
// empty no page names the store (docs/landing-page-plan.md, "Not to claim"),
// and once it holds an address the hero and the closing section show a
// "View on the Mac App Store" button. Plain JavaScript so that nuxt.config.ts
// (which refuses a bad value before anything is built), composables/site.ts
// and the build's checks (containers/build.sh) share it.

const ADDRESS = /^https:\/\/apps\.apple\.com\/[A-Za-z0-9\-._~/%]+(?:\?[A-Za-z0-9\-._~%=&]*)?$/

/**
 * The store address to link to, or '' while there is none; an error when the
 * value is anything but an empty string or an https://apps.apple.com/… address.
 * @param {{ appStore?: unknown }} release
 * @returns {string}
 */
export function appStoreLink(release) {
  const value = release.appStore
  const refuse = () => {
    throw new Error(`release.json: "appStore" is ${JSON.stringify(value)}; expected an https://apps.apple.com/… address, or empty while Culla is not on the Mac App Store`)
  }
  if (typeof value !== 'string') refuse()
  if (value === '') return ''
  if (!ADDRESS.test(value)) refuse()
  let url
  try {
    url = new URL(value)
  } catch {
    refuse()
  }
  if (url.protocol !== 'https:' || url.hostname !== 'apps.apple.com' || url.port || url.username || url.password
      || url.pathname === '/' || url.href !== value) {
    refuse()
  }
  return value
}
