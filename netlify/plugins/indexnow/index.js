// After a production deploy, tells IndexNow (Bing, Yandex and others) which pages changed.
// The key is public by design: it only proves that whoever submits also controls this site.
// Public pages from the sitemap are the only thing sent. A failure here never affects the deploy.
const ORIGIN = "https://bevelgraphics.com"
const KEY = "52ad9db4e1e1c39e916e4ca3b26be143"
const DAY = 24 * 60 * 60 * 1000

/** Pages whose sitemap date is within the last two days. Not exported: Netlify rejects plugin exports that are not events. */
function changedUrls(sitemap, now) {
  return [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].flatMap(([, entry]) => {
    const url = entry.match(/<loc>(.*?)<\/loc>/)?.[1]
    const modified = Date.parse(entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? "")
    return url && now - modified < 2 * DAY ? [url] : []
  })
}

export const onSuccess = async () => {
  if (process.env.CONTEXT !== "production") return
  try {
    const signal = AbortSignal.timeout(20_000)
    const sitemap = await fetch(`${ORIGIN}/sitemap.xml`, { signal })
    if (!sitemap.ok) throw new Error(`Sitemap returned ${sitemap.status}`)
    const urlList = changedUrls(await sitemap.text(), Date.now())
    if (!urlList.length) return console.log("IndexNow: no recently changed pages")
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST", signal,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(ORIGIN).host, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
    })
    console.log(`IndexNow: sent ${urlList.length} pages, response ${response.status}`)
  } catch (error) {
    console.log(`IndexNow: skipped (${error.message})`)
  }
}
