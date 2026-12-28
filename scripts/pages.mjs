import {build} from "esbuild";
import {readFileSync,writeFileSync,copyFileSync} from "node:fs";
await build({
  stdin:{contents:'import {createRoot} from "react-dom/client"; import Home from "./app/page.tsx"; createRoot(document.getElementById("root")).render(<Home/>);',resolveDir:process.cwd(),loader:"tsx"},
  bundle:true, minify:true, jsx:"automatic",target:"es2020",outfile:"health.js",legalComments:"inline",
  define:{"process.env.NODE_ENV":'"production"'}
});
copyFileSync("public/favicon.svg","favicon.svg");
const layout=readFileSync("app/layout.tsx","utf8");
const field=key=>layout.match(new RegExp(key+': "([^"]+)"'))[1];
writeFileSync("index.html",`<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${field("title")}</title>
<meta name="description" content="${field("description")}">
<link rel="icon" href="./favicon.svg">
<link rel="stylesheet" href="./app/globals.css?v=2">
<script defer src="./health.js?v=2"></script>
</head>
<body style="margin:0"><div id="root"></div></body>
</html>
`);
