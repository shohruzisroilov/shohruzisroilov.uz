// Tells Bing, Yandex and other IndexNow search engines about every URL in the
// live sitemap. Run after a new post is deployed: npm run indexnow
const HOST = "www.shohruzisroilov.uz";
// Public by design: search engines check it against public/<KEY>.txt
const KEY = "b065b4dc981d2e0addc10d9d322af402";

const sitemap = await fetch(`https://${HOST}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`sitemap.xml: HTTP ${sitemap.status}`);
const urlList = Array.from((await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);

let failed = false;
for (const engine of ["https://www.bing.com/indexnow", "https://yandex.com/indexnow"]) {
  const res = await fetch(engine, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(`${engine}: HTTP ${res.status} (${urlList.length} URLs) ${await res.text()}`);
  if (!res.ok) failed = true;
}
if (failed) process.exitCode = 1;
