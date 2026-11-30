/**
 * The single native-banner ad zone used across the site.
 *
 * The ad network's invoke script looks up `#container-<zone hash>` by id, so a
 * page may render only one `AdSlot` — two on the same page would collide on the
 * container id and the second slot would never fill.
 */
export const NATIVE_AD = {
  scriptSrc: 'https://bauval.org/21/ad3a879f7acefad94dcedffe0b2a6b57',
  containerId: 'container-ad3a879f7acefad94dcedffe0b2a6b57',
} as const;
