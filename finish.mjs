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
const seo=JSON.parse(fs.readFileSync("src/seo.json","utf8"))
const school="Mazhalaiyar Matriculation Higher Secondary School"
const origin=base?new URL(base).origin:""
const nav=Object.keys(seo).map(key=>'<a href="/'+key+'">'+(key?key.replaceAll('-',' '):'Home')+'</a>').join(' · ')
for(const [key,[title,description]] of Object.entries(seo)){
 const url=origin+'/'+key
 const data={"@context":"https://schema.org","@graph":[{"@type":"School",name:school,alternateName:["Mazhalaiyar Matric School","Mazhalaiyar Matric Hr Sec School"],telephone:"+917373704429",address:{"@type":"PostalAddress",streetAddress:"Ward No. 8, 2C/1A, Middle Street",addressLocality:"Gudalur, Theni",addressRegion:"Tamil Nadu",postalCode:"625518",addressCountry:"IN"},...(origin?{url:origin+'/',logo:origin+'/favicon.png'}:{})},...(origin&&!key?[{"@type":"WebSite",name:"Mazhalaiyar School",alternateName:school,url:origin+'/'}]:[])]}
 const page=html.replace(/<meta name="description"[\s\S]*?<\/title>/,`<title>${title}</title><meta name="description" content="${description}"><meta name="robots" content="index,follow"><link rel="icon" href="/favicon.png" type="image/png"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="website">${origin?'<link rel="canonical" href="'+url+'"><meta property="og:url" content="'+url+'">':''}<script type="application/ld+json">${JSON.stringify(data)}</script>`).replace('<div id="root"></div>',`<div id="root"><h1>${title}</h1><p>${description}</p><nav>${nav}</nav></div>`)
 fs.writeFileSync('dist/'+(key||'index')+'.html',page)
}
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':''))
