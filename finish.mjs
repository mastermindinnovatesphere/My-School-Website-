import fs from "node:fs";
const html = fs.readFileSync("dist/index.html", "utf8");
const get = (path) => fs.readFileSync("dist" + path, "utf8");
fs.writeFileSync(
  "Mazhalaiyar-Offline.html",
  html
    .replace(
      /<script type="module"[^>]*src="([^"]+)"><\/script>/,
      (_, src) => '<script type="module">' + get(src) + "</script>",
    )
    .replace(
      /<link rel="stylesheet"[^>]*href="([^"]+)">/,
      (_, src) => "<style>" + get(src) + "</style>",
    ),
);
const base =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "");
if (base) {
  const paths = [
    "",
    "about",
    "admissions",
    "academics",
    "facilities",
    "gallery",
    "campus-chronicle",
    "contact",
    "privacy",
    "accessibility",
  ];
  fs.writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths
        .map((p) => "<url><loc>" + new URL("/" + p, base) + "</loc></url>")
        .join("") +
      "</urlset>",
  );
}
let offline = fs.readFileSync("Mazhalaiyar-Offline.html", "utf8");
for (const name of ["school", "teachers-day", "hero"]) {
  const path = "/videos/" + name + ".mp4";
  if (!offline.includes(path)) throw Error("Missing video reference " + path);
  offline = offline.replaceAll(
    path,
    "data:video/mp4;base64," +
      fs.readFileSync("dist" + path).toString("base64"),
  );
}
fs.writeFileSync("Mazhalaiyar-Offline.html", offline);
