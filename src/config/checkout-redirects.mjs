/** Checkout destinations keyed by internal product id (affiliate go links). */
export const CHECKOUT_URLS = {
  overwatch2: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Foverwatch-2&sf=zadeyo',
  cloudDma: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fcloud-dma&sf=zadeyo',
  skinChanger: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fskin-changer&sf=zadeyo',
  hwidSpoofer: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
  ugc: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fugc&sf=zadeyo',
};

/** Checkout paths → external product URLs (Node serve, CF _redirects, Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/overwatch-2', CHECKOUT_URLS.overwatch2],
  ['/go/overwatch-2/', CHECKOUT_URLS.overwatch2],
  ['/go/cloud-dma', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma/', CHECKOUT_URLS.cloudDma],
  ['/go/skin-changer', CHECKOUT_URLS.skinChanger],
  ['/go/skin-changer/', CHECKOUT_URLS.skinChanger],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
  ['/go/ugc', CHECKOUT_URLS.ugc],
  ['/go/ugc/', CHECKOUT_URLS.ugc],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}