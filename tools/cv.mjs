import {chromium} from "playwright-core";
import {collect} from "./content.mjs";
import {readFileSync} from "node:fs";
const {content:{profile:p,projects}}=collect();
const details=JSON.parse(readFileSync("content/cv.json","utf8").replace(/^\uFEFF/,""));
const esc=s=>String(s||"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const link=(label,url)=>url && /^(https:\/\/|mailto:)/.test(url)?'<a href="'+esc(url)+'">'+esc(label)+'</a>':"";
const dates=x=>[x.start,x.end].filter(Boolean).map(esc).join(" – ");
function records(group){
return (p.history[group]||[]).map(x=>`<section><div class="line"><strong>${esc(x.organization)} · ${esc(x.role)}</strong><span>${dates(x)}</span></div>${x.description?'<p>'+esc(x.description)+'</p>':''}</section>`).join("")
}
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(p.name)} | ${esc(p.title)}</title>
<style>
@page{size:A4;margin:15mm 17mm}
*{box-sizing:border-box}
body{color:#162443;margin:0;font:10.4pt/1.39 Arial,sans-serif}
h1{font-size:29pt;margin:0;letter-spacing:-1.2pt;line-height:1.1} .role{font-size:14pt;color:#244bc8;font-weight:600;margin:3pt 0 7pt}
.line{display:flex;align-items:baseline;justify-content:space-between;gap:8pt}
span{font-size:9.4pt;color:#4b5872;white-space:nowrap}
a{color:#214ac6;text-decoration:underline;text-underline-offset:2pt;font-size:9.8pt}
nav{display:flex;gap:18pt;margin-bottom:10pt}
h2{font-size:10pt;color:#214ac6;margin:14pt 0 7pt;border-bottom:1px solid #c8d3f2;padding-bottom:3pt;text-transform:uppercase;letter-spacing:1.2pt}
p{margin:2pt 0 0;color:#36445e}
section{margin-top:6pt;break-inside:avoid}
strong{font-size:10.8pt}
.tech{font-size:9.5pt;color:#495c79}
aside{margin-top:4pt} b{font-weight:600}
</style><body><h1>${esc(p.name)}</h1><div class="role">${esc(p.title)}</div>
<nav>${[link(p.email,"mailto:"+p.email),link("Portfolio",details.site),link("GitHub",p.github),link("LinkedIn",p.linkedin),link("Kaggle",p.kaggle)].join("")}</nav>
<p>${esc(details.summary)}</p>
<h2>Experience</h2>${records("Experience")}${records("Mentorship")}
<h2>Selected projects</h2>
${details.projects.map(({slug,summary})=>{const x=projects.find(x=>x.slug===slug);if(!x)return "";return `<section><div class="line"><strong>${esc(x.title)}</strong><span>${[link('Demo',x.demo),link('Code',x.github)].filter(Boolean).join(' &nbsp; · &nbsp; ')}</span></div><p>${esc(summary)}</p></section>`}).join("")}
<h2>Technical skills</h2>${Object.entries(details.skills).map(([k,v])=>'<aside><b>'+esc(k)+'</b> &nbsp; '+esc(v)+'</aside>').join('')}
<h2>Education</h2>${records("Education")}</body></html>`;
const browser=await chromium.launch({channel:process.env.BROWSER||"msedge",headless:true});
try{
const page=await browser.newPage();
await page.setContent(html);
await page.pdf({path:"content/personal/cv.pdf",format:"A4",preferCSSPageSize:true,printBackground:true,tagged:true});
}finally{await browser.close()}

