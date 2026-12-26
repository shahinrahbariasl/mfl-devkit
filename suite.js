(()=>{
const catalog=[{"slug": "system-design", "title": "System Design", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-workflow\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M7 11v4a2 2 0 0 0 2 2h4\" />\n  <rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\" />\n</svg>\n", "col": "#a895ff", "desc": "Wire services together, simulate traffic and see where requests fail."}, {"slug": "loadlab", "title": "LoadLab", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-activity\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />\n</svg>\n", "col": "#60dec4", "desc": "Replay a traffic surge and compare retries, rate limits and circuit breakers."}, {"slug": "kafka-lab", "title": "Kafka Lab", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-blocks\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2\" />\n  <rect x=\"14\" y=\"2\" width=\"8\" height=\"8\" rx=\"1\" />\n</svg>\n", "col": "#e9aa60", "desc": "Follow messages through partitions, rebalance consumers and watch lag change."}, {"slug": "api-studio", "title": "API Studio", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-braces\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1\" />\n  <path d=\"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1\" />\n</svg>\n", "col": "#79c3ff", "desc": "Explore OpenAPI files, run requests and check for breaking changes."}, {"slug": "schema", "title": "Schema", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-database\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" />\n  <path d=\"M3 5v14a9 3 0 0 0 18 0V5\" />\n  <path d=\"M3 12a9 3 0 0 0 18 0\" />\n</svg>\n", "col": "#c59aff", "desc": "Connect tables, generate PostgreSQL and compare schema revisions."}, {"slug": "promptlab", "title": "PromptLab", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-messages-square\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\" />\n  <path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\" />\n</svg>\n", "col": "#fc99bd", "desc": "Compare two model responses, timing, token usage and estimated cost.", "keywords": "AI"}, {"slug": "groove", "title": "Groove", "group": "Music", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-grid-2x2\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 3v18\" />\n  <path d=\"M3 12h18\" />\n  <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />\n</svg>\n", "col": "#a88bff", "desc": "Program a drum loop, dial in swing and export audio or MIDI."}, {"slug": "mixlab", "title": "MixLab", "group": "Music", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-audio-lines\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M2 10v3\" />\n  <path d=\"M6 6v11\" />\n  <path d=\"M10 3v18\" />\n  <path d=\"M14 8v7\" />\n  <path d=\"M18 5v13\" />\n  <path d=\"M22 10v3\" />\n</svg>\n", "col": "#53dfbd", "desc": "Check loudness, peaks and stereo balance against a reference track."}, {"slug": "audio-splitter", "title": "Audio Splitter", "group": "Music", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-split\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 3h5v5\" />\n  <path d=\"M8 3H3v5\" />\n  <path d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\" />\n  <path d=\"m15 9 6-6\" />\n</svg>\n", "col": "#85baff", "desc": "Separate a track into vocals, drums, bass and other instruments.", "keywords": "AI stems"}, {"slug": "release-kit", "title": "Release Kit", "group": "Visual", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-disc-3\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M6 12c0-1.7.7-3.2 1.8-4.2\" />\n  <circle cx=\"12\" cy=\"12\" r=\"2\" />\n  <path d=\"M18 12c0 1.7-.7 3.2-1.8 4.2\" />\n</svg>\n", "col": "#fca27f", "desc": "Design cover art and export a matching set of social graphics."}, {"slug": "palette", "title": "Palette", "group": "Visual", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-pipette\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12\" />\n  <path d=\"m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z\" />\n  <path d=\"m2 22 .414-.414\" />\n</svg>\n", "col": "#a999ff", "desc": "Pull colors from an image and export a palette for your next project."}, {"slug": "photolab", "title": "PhotoLab", "group": "Visual", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-aperture\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"m14.31 8 5.74 9.94\" />\n  <path d=\"M9.69 8h11.48\" />\n  <path d=\"m7.38 12 5.74-9.94\" />\n  <path d=\"M9.69 16 3.95 6.06\" />\n  <path d=\"M14.31 16H2.83\" />\n  <path d=\"m16.62 12-5.74 9.94\" />\n</svg>\n", "col": "#ffbc70", "desc": "Grade a photo with film presets, tone curves and grain.", "keywords": "photography"}, {"slug": "melodic", "title": "Melodic", "group": "Music", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-clapperboard\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m12.296 3.464 3.02 3.956\" />\n  <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\" />\n  <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />\n  <path d=\"m6.18 5.276 3.1 3.899\" />\n</svg>\n", "col": "#b59aff", "desc": "AI music video studio"}, {"slug": "melody", "title": "MFL Melody", "group": "Music", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-piano\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 13v4\" />\n  <path d=\"M14 13v4\" />\n  <path d=\"M18 13v4\" />\n  <path d=\"M2 13h20\" />\n  <path d=\"M22 11.5A3.5 3.5 0 0 0 18.5 8a3.52 3.52 0 0 1-3.173-2A7 7 0 0 0 2 9v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z\" />\n  <path d=\"M6 13v4\" />\n</svg>\n", "col": "#75daff", "desc": "Melody, chords and MIDI", "keywords": "AI"}, {"slug": "devkit", "title": "MFL DevKit", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-square-terminal\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m7 11 2-2-2-2\" />\n  <path d=\"M11 13h4\" />\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" />\n</svg>\n", "col": "#70d6ff", "desc": "JSON, types, JWT, regex and encoders"}, {"slug": "ai-devtools", "title": "AI DevTools", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-sparkles\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" />\n  <path d=\"M20 2v4\" />\n  <path d=\"M22 4h-4\" />\n  <circle cx=\"4\" cy=\"20\" r=\"2\" />\n</svg>\n", "col": "#c69bff", "desc": "Commit messages, SQL and release notes"}, {"slug": "hooks", "title": "Webhook Inspector", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-webhook\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2\" />\n  <path d=\"m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06\" />\n  <path d=\"m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8\" />\n</svg>\n", "col": "#52dfd7", "desc": "Inspect webhook requests"}, {"slug": "monitor", "title": "MFL Monitor", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-activity\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />\n</svg>\n", "col": "#70e8bb", "desc": "Uptime and change detection"}, {"slug": "links", "title": "MFL Links", "group": "Engineering", "svg": "<svg aria-hidden=\"true\" \n  class=\"lucide lucide-link-2\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M9 17H7A5 5 0 0 1 7 7h2\" />\n  <path d=\"M15 7h2a5 5 0 1 1 0 10h-2\" />\n  <line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\" />\n</svg>\n", "col": "#9caeff", "desc": "Short URLs and click analytics"}, {"slug": "slice", "title": "Slice", "group": "Music", "svg": "<svg\n  class=\"lucide lucide-scissors\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"6\" cy=\"6\" r=\"3\" />\n  <path d=\"M8.12 8.12 12 12\" />\n  <path d=\"M20 4 8.12 15.88\" />\n  <circle cx=\"6\" cy=\"18\" r=\"3\" />\n  <path d=\"M14.8 14.8 20 20\" />\n</svg>", "col": "#bc9aff", "desc": "Chop a sample into playable pads, sequence a new rhythm and bounce a stereo WAV.", "keywords": "sampler beat wav"}, {"slug": "tracescope", "title": "TraceScope", "group": "Engineering", "svg": "<svg\n  class=\"lucide lucide-chart-gantt\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 6h8\" />\n  <path d=\"M12 16h6\" />\n  <path d=\"M3 3v16a2 2 0 0 0 2 2h16\" />\n  <path d=\"M8 11h7\" />\n</svg>", "col": "#64e1d6", "desc": "Inspect an OpenTelemetry trace, isolate slow operations and see where requests overlap.", "keywords": "coding otlp distributed waterfall"}, {"slug": "proofroom", "title": "Proofroom", "group": "Visual", "svg": "<svg\n  class=\"lucide lucide-gallery-horizontal-end\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M2 7v10\" />\n  <path d=\"M6 5v14\" />\n  <rect width=\"12\" height=\"18\" x=\"10\" y=\"3\" rx=\"2\" />\n</svg>", "col": "#ffbb82", "desc": "Compare photos at matching zoom, flag your picks and export a client contact sheet.", "keywords": "photo photography contact sheet"}, {"slug": "intent-lab", "title": "Intent Lab", "group": "AI", "svg": "<svg\n  class=\"lucide lucide-brain-circuit\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 13h4\" />\n  <path d=\"M12 18h6a2 2 0 0 1 2 2v1\" />\n  <path d=\"M12 8h8\" />\n  <path d=\"M12 9a4.17 4.17 0 0 1-3 4\" />\n  <path d=\"M16 8V5a2 2 0 0 1 2-2\" />\n  <path d=\"M6 18a4 4 0 0 1-2-7.465\" />\n  <path d=\"M6.004 5.125a4 4 0 0 0-2.526 5.77\" />\n  <path d=\"M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518\" />\n  <circle cx=\"16\" cy=\"13\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"18\" cy=\"3\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"20\" cy=\"21\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"20\" cy=\"8\" r=\".5\" fill=\"currentColor\" />\n</svg>", "col": "#ffa2c5", "desc": "Train a text classifier, test a message and see which words drive the prediction.", "keywords": "machine learning NLP intent AI"}];
const external={
  "melodic": "https://melodic-studio.vercel.app",
  "melody": "https://mfl-melody.vercel.app",
  "devkit": "https://mfl-devkit.vercel.app",
  "ai-devtools": "https://mfl-ai-devtools.vercel.app",
  "hooks": "https://mfl-hooks.vercel.app",
  "links": "https://mfl-links.vercel.app",
  "monitor": "https://mfl-monitor.vercel.app"
};
const toolURL=slug=>external[slug]||'https://mfl-tools.vercel.app/'+slug+'/';
const one=(s,parent=document)=>parent.querySelector(s);
const many=(s,parent=document)=>Array.from(parent.querySelectorAll(s));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const ease='cubic-bezier(.18,.8,.24,1)';
const tool=document.body.dataset.tool||document.body.dataset.legacy;
const entry=catalog.find(a=>a.slug===tool);
const listen=(node,fn,subtree=false)=>{
  if(node)new MutationObserver(fn).observe(node,{childList:true,subtree});
};
function fx(el,frames,duration=310,delay=0) {
  if(!el||reduce.matches)return;
  el.getAnimations().filter(a=>a.id==='mfl-interaction').forEach(a=>a.cancel());
  el.animate(frames,{id:'mfl-interaction',duration,delay,easing:ease,fill:'backwards'});
}
const appear=(el,n=0)=>fx(el,[{opacity:.35,translate:'0 8px'},{opacity:1,translate:'0 0'}],300,n);
const sweep=el=>fx(el,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],525);
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
// The same palette, tool order and keyboard behavior on every app.
const command=document.createElement('dialog');
command.className='find-tools';
command.setAttribute('aria-label','Find a tool');
command.innerHTML='<div class="query"><input type="search" placeholder="Find a tool" aria-label="Find a tool" autocomplete="off"><button aria-label="Close search">Esc</button></div><div class="found"></div>';
document.body.append(command);
const box=one('input',command),found=one('.found',command);
const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('/finder.css',document.currentScript.src).href;document.head.append(css);
// Set a reviewed public origin at release. A local preview can point to the
// protected catalog with a meta tag. Never take a checkout host from the URL.
const publicShop = 'https://mfl-store.vercel.app';
const previewShop = ['localhost','127.0.0.1'].includes(location.hostname)
  ? one('meta[name="mfl-review-shop"]')?.content : '';
const shop = previewShop || publicShop;
const related = {
  'after-hours': ['After Hours','Production kits', 'melody','groove','mastering'],
  district: ['District','Stems and MIDI', 'melodic','mixlab','release-kit'],
  signal: ['Signal','Sample organizer','audio-splitter','slice'],
  chromatic: ['Chromatic','Presets and LUTs','palette','photolab'],
  folio: ['Folio','Client galleries','proofroom'],
  prism: ['Prism','Batch photo tools','photo-studio'],
  blueprint: ['Blueprint','Engineering demos','system-design','loadlab','kafka-lab','tracescope','cloud'],
  relay: ['Relay','Webhook delivery','api-studio','hooks','monitor','workflow'],
  orbit: ['Orbit','SaaS starter','devkit','links','schema'],
  atlas: ['Atlas','Document search','knowledge','intent-lab'],
  brief: ['Brief','Prompt workflows','promptlab','ai-devtools'],
};
if (shop && /^https:\/\/[a-z0-9.-]+$/i.test(shop)) {
  const choice = Object.entries(related).find(([,items])=>items.slice(2).includes(tool));
  if (choice || !tool) {
    const [slug,[title,subtitle]] = choice || ['', ['MFL Store','All digital products']];
    const link = document.createElement('a');
    link.className='mfl-recommendation';
    link.href = shop + (slug ? '/products/'+slug+'/' : '/') + '?utm_source=' + encodeURIComponent(tool || 'tools');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:14px;border-radius:12px;background:#a78bfa12;border:1px solid #a78bfa30;text-decoration:none;color:#f6f4ff;font:600 14px/1.45 system-ui';
    const details = document.createElement('span');
    details.style.cssText = 'color:#c3bcd4;font-size:12px;font-weight:400';
    details.textContent=subtitle;
    const action = document.createElement('span');
    action.style.cssText='margin-left:auto;color:#c5b4ff;font-size:12px';
    action.textContent='Coming soon ↗';
    link.append(title,details,action);
    command.append(link);
  }
}
function results(){
  const query=box.value.toLowerCase().trim();
  const list=catalog.filter(a=>[a.title,a.group,a.desc,a.keywords].join(' ').toLowerCase().includes(query));
  found.innerHTML=list.length?list.map(a=>'<a href="'+toolURL(a.slug)+'" style="--tone:'+a.col+'">'+a.svg+'<strong>'+a.title+'</strong><small>'+(a===entry?'Current':a.group)+'</small></a>').join(''):'<p>No tools found.</p>';
  found.scrollTop=0;
}
box.oninput=results;
one('button',command).onclick=()=>command.close();
command.onclick=e=>{if(e.target===command)command.close()};
function openPalette(){
  if(one('dialog[open]'))return;
  const menu=one('#switch');if(menu)menu.open=false;
  box.value='';results();command.showModal();box.focus();
}
document.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault();command.open?command.close():openPalette();return;
  }
  if(!command.open)return;
  e.stopPropagation();
  const items=many('.found a',command);
  if(!items.length)return;
  if(['ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();
    const i=items.indexOf(document.activeElement);
    if(e.key==='ArrowUp'&&i===0)box.focus();
    else items[i===-1?(e.key==='ArrowUp'?items.length-1:0):(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus();
  }
  if(e.key==='Enter'&&document.activeElement===box){e.preventDefault();items[0].click()}
},true);
const trigger=document.createElement('button');
trigger.className='tool-search';
trigger.setAttribute('aria-label','Find a tool');
trigger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><span>Find a tool</span><kbd>'+(/Mac/.test(navigator.platform)?'⌘ K':'Ctrl K')+'</kbd>';
trigger.onclick=openPalette;
if(!entry){
  one('.nav-links')?.prepend(trigger);
  return;
}
if(document.body.dataset.legacy){
  const addFind=()=>{
    const bar=one('.nav-actions,.app-actions,nav .nav-links');
    if(!bar)return false;
    bar.prepend(trigger);return true;
  };
  if(!addFind())new MutationObserver((_,observer)=>{if(addFind())observer.disconnect()}).observe(document.body,{childList:true,subtree:true});
}else{
  one('.author')?.before(trigger);
  const links=one('#switch>div');
  for(const item of catalog){
    if(external[item.slug]||many('a',links).some(a=>a.pathname==='/'+item.slug+'/'))continue;
    const link=document.createElement('a');
    link.href=toolURL(item.slug);
    link.style.setProperty('--color',item.col);
    link.innerHTML=item.svg;
    link.append(item.title);
    links.append(link);
  }
  const active=many('a',links).find(a=>a.pathname==='/'+tool+'/');
  active?.setAttribute('aria-current','page');
  const more=document.createElement('button');
  more.className='all-tools';more.textContent='Search all tools →';more.onclick=openPalette;links.append(more);
  const help=one('#app + section');
  if(help){
    const picks=catalog.filter(a=>(entry.group==='AI'?['promptlab','ai-devtools'].includes(a.slug):a.group===entry.group)&&a!==entry).slice(0,2);
    const related=document.createElement('div');related.className='other-apps';
    related.innerHTML=picks.map(a=>'<a href="'+toolURL(a.slug)+'" style="--tone:'+a.col+'">'+a.svg+a.title+'<span>↗</span></a>').join('');
    help.after(related);
  }
}
function fill(el){
  const amount=(Number(el.value)-Number(el.min||0))/(Number(el.max||100)-Number(el.min||0));
  el.style.setProperty('--p',Math.round(amount*1000)/10+'%');
}
function sync(){many('input[type=range]').forEach(fill)}
sync();document.addEventListener('input',e=>{if(e.target.type==='range')fill(e.target)});
listen(one('#editor'),sync);
document.addEventListener('click',e=>{
  const b=e.target.closest('button,[role=button]');
  if(!b)return;
  if(b.matches('.padbtn'))fx(b,[{scale:'.86'},{scale:'1.04'},{scale:'1'}],190);
  if(b.matches('.thumb,#films button,#formats button,#reset')){
    fx(one('#art'),[{opacity:.68,scale:'.985'},{opacity:1,scale:'1'}],355);
    if(b.matches('.thumb'))many('.thumb').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
  }
  if(b.matches('#ops button,#send'))appear(one('#response'));
  if(b.matches('#use0,#use1,.track'))sweep(one('#wave'));
  if(b.matches('#apply,#create,#add,#sql'))appear(one('#editor'));
  if(b.matches('.tab'))appear(one('.panel.on,#input'));
  if(b.matches('#play,#run,#generateBtn'))fx(one('h1 span svg'),[{scale:'.7',opacity:.35},{scale:'1',opacity:1}],380);
  requestAnimationFrame(sync);
});
if(tool==='system-design'||tool==='schema'){
  const board=one('#board');
  function conduits(){
    const cables=one('#wires');if(!cables)return;
    const live=one('#run .lucide-pause');
    const paths=many('#wires>path:not(.beam)');
    let hover=one('.blockNode.chosen');
    paths.forEach((path,i)=>{
      const focused=hover&&[path.dataset.from,path.dataset.to].includes(hover.dataset.node);
      path.style.opacity=focused?'1':'.52';
      const flow=tool==='system-design'&&one('#rate'+path.dataset.from);
      const available=flow&&!/Offline|^0 rps/.test(flow.textContent);
      if(!((live&&available)||(!live&&focused))||reduce.matches)return;
      const beam=path.cloneNode(false);beam.classList.add('beam');beam.removeAttribute('marker-end');
      beam.setAttribute('pathLength','100');beam.style.animationDelay=(i%3)*-.42+'s';
      if(!live)beam.style.animationIterationCount='1';
      cables.append(beam);
    });
  }
  const watch=new MutationObserver(changes=>{
    if(changes.some(c=>[...c.addedNodes].some(x=>x.id==='wires'||x.tagName==='defs')))conduits();
  });
  watch.observe(board,{childList:true,subtree:true});
  function updateWires(){many('#wires .beam').forEach(x=>x.remove());conduits()}
  one('#run')?.addEventListener('click',updateWires);
  document.addEventListener('change',e=>{if(e.target.id==='down')updateWires()});
  conduits();
}
if(tool==='kafka-lab'){
  let lengths=[];
  function lanes(){
    many('#lanes .grow>div:nth-child(2)>div:first-child').forEach((bar,i)=>{
      const next=parseFloat(bar.style.width);
      const before=lengths[i]??0;lengths[i]=next;
      if(next>0&&Math.abs(next-before)>.1)fx(bar,[{scale:before/next+' 1'},{scale:'1 1'}],380,i*15);
    });
  }
  listen(one('#lanes'),lanes);lanes();
  listen(one('#events'),()=>appear(one('#events>*:first-child')));
}
if(tool==='loadlab'){
  const plot=one('#plot'),panel=plot.parentElement;
  const data=one('#strip');
  const tip=document.createElement('div');tip.className='hover-point';tip.hidden=true;
  panel.append(tip);
  function read(e){
    const rect=plot.getBoundingClientRect(),pos=clamp((e.clientX-rect.left)/rect.width);
    const i=Math.min(data.children.length-1,Math.floor(pos*data.children.length));
    if(!data.children[i])return;
    tip.textContent=data.children[i].title||('Second '+(i+1));tip.hidden=false;
    tip.style.left=Math.min(innerWidth-tip.offsetWidth-12,Math.max(10,e.clientX+12))+'px';
    tip.style.top=e.clientY-45+'px';
  }
  plot.onpointermove=read;plot.onpointerleave=()=>tip.hidden=true;
  function clamp(v){return Math.max(0,Math.min(v,1))}
  one('#breaker').addEventListener('change',()=>sweep(plot));
}
if(tool==='palette'){
  const colors=()=>many('#swatches>.row').forEach((el,i)=>appear(el,i*29));
  listen(one('#swatches'),colors);
}
if(tool==='api-studio')listen(one('#response'),()=>appear(one('#response')));
if(tool==='promptlab')for(let i=0;i<2;i++){
  const state=one('#state'+i);
  listen(state,()=>{state.classList.toggle('thinking',state.textContent.includes('Running'));appear(one('#reply'+i))});
}
if(tool==='audio-splitter')listen(one('#status'),()=>appear(one('#status')));
if(tool==='mixlab')listen(one('#playing'),()=>appear(one('#playing')));
if(tool==='ai-devtools')listen(one('#output'),()=>appear(one('#output')));
if(tool==='melody')listen(one('#results'),()=>many('#results > *').slice(0,5).forEach((el,i)=>appear(el,i*45)));
if(tool==='devkit')many('.tab').forEach(el=>el.addEventListener('click',()=>appear(one('.panel.on'))));
if(tool==='hooks')listen(one('#reqs'),()=>appear(one('.req')));
if(tool==='links'||tool==='monitor'){
  for(const id of ['#links','#monitors','#watches'])listen(one(id),()=>many(id+' > div').forEach((el,i)=>appear(el,i*44)));
}
if(document.body.dataset.legacy){
  document.body.style.setProperty('--tint',entry.col);
  const head=one('header.hero .wrap, .container header');
  if(head){
    const art=document.createElement('div');
    art.setAttribute('aria-hidden','true');art.className='sigil';
    let lines='';
    if(tool==='links'){
      lines=times(3,i=>'<rect transform="rotate(-29 '+(120+60*i)+' 80)" x="'+(69+60*i)+'" y="58" width="102" height="44" rx="22" stroke-width="7"/>');
    }else if(tool==='monitor'){
      lines='<path d="M10 82H67L82 64 99 110 119 25 141 137 164 71 176 83H206L224 53 235 116 251 21 269 101 283 82H350" stroke-width="3"/>';
    }else if(tool==='hooks'){
      lines=times(3,i=>'<path d="M38 '+(26+54*i)+' C120 '+(26+54*i)+' 97 80 173 80H320" stroke-width="2"/><circle cx="30" cy="'+(26+54*i)+'" r="7"/>')+'<circle cx="331" cy="80" r="10"/>';
    }else if(tool==='devkit'){
      lines='<path d="M113 36 56 80l57 44M247 36l57 44-57 44M203 15l-46 130" stroke-width="7"/>';
    }else{
      lines=times(37,i=>{const v=6+Math.abs(61*Math.cos(i*.35)*Math.sin(i*.087));return '<path stroke-width="4.6" d="M'+(18+i*9)+' '+(80-v)+'v'+(v*2)+'"/>'});
    }
    art.innerHTML='<svg viewBox="0 0 360 160" fill="none" stroke-linecap="round"><defs><linearGradient id="accent-ink" gradientUnits="userSpaceOnUse" x1="0" x2="360"><stop stop-color="#ab83ff"/><stop offset="1" stop-color="#62edff"/></linearGradient></defs><g stroke="url(#accent-ink)">'+lines+'</g></svg>';
    head.append(art);
    const repeat=()=>{many('path,rect',art).forEach((line,i)=>{
      const len=line.getTotalLength();fx(line,[{strokeDasharray:len+' '+len,strokeDashoffset:len},{strokeDasharray:len+' '+len,strokeDashoffset:0}],740,Math.min(i*24,700))
    })};
    repeat();one('#tabs')?.addEventListener('click',repeat);one('#randomAllBtn')?.addEventListener('click',repeat);
  }
  if(tool==='melodic'){
    const place=()=>{
      const hero=one('.landing .hero');
      if(!hero||one('.filmroll',hero))return;
      const strip=document.createElement('div');strip.className='filmroll';strip.setAttribute('aria-hidden','true');
      strip.innerHTML=['neon-megacity','marble-awakening','chrome-deity','blood-moon'].map(t=>'<img src="themes/'+t+'.jpg" alt="">').join('');
      hero.append(strip);
    };
    place();listen(one('#root'),place,true);
  }
}
// Direct manipulation mirrors the input, so controls remain available to keyboard users.
function scrub(view,input) {
  if(!view||!input)return;
  let pending,scheduled=false;
  function position(e){
    const rect=view.getBoundingClientRect();
    const w=view.tagName==='CANVAS'&&getComputedStyle(view).objectFit==='contain'?
      Math.min(rect.width,rect.height*view.width/view.height):rect.width;
    if(!w)return;
    pending=Math.min(1,Math.max(0,(e.clientX-rect.left-(rect.width-w)/2)/w));
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(()=>{
      scheduled=false;
      input.value=String(+input.min+pending*(input.max-input.min));
      input.dispatchEvent(new Event('input',{bubbles:true}));
    });
  }
  view.style.cursor='ew-resize';
  view.style.touchAction='pan-y';
  view.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return;
    view.setPointerCapture(e.pointerId);position(e);
  });
  view.addEventListener('pointermove',e=>{if(view.hasPointerCapture(e.pointerId))position(e)});
}
if(tool==='photolab'){
  scrub(one('#art'),one('#compare'));
  const handle=document.createElement('span');
  handle.className='cutpoint';handle.textContent='↔';handle.setAttribute('aria-hidden','true');
  const art=one('#art'), input=one('#compare');
  art.parentElement.append(handle);
  function align(){
    const w=Math.min(art.clientWidth,art.clientHeight*art.width/art.height);
    handle.style.left='calc(50% + '+(input.value/100-.5)*w+'px)';
    handle.hidden=+input.value===0||+input.value===100;
  }
  new ResizeObserver(align).observe(art);
  new MutationObserver(align).observe(art,{attributes:true,attributeFilter:['width','height']});
  input.addEventListener('input',align);align();
}
if(tool==='mixlab'){
  scrub(one('#wave'),one('#seek'));
  const cursor=one('#cursor');
  new MutationObserver(()=>fill(one('#seek'))).observe(cursor,{attributes:true,attributeFilter:['style']});
}
if(tool==='release-kit'){
  const stage=one('#art');
  const show=()=>fx(stage,[{opacity:.55,transform:'scale(.954)'},{opacity:1,transform:'none'}],400);
  listen(one('#dims'),show);
}
if(tool==='groove'){
  const pads=one('#pads');
  pads.addEventListener('keydown',e=>{
    const key=e.target;
    if(!key.matches('.padbtn'))return;
    const next={ArrowDown:[1,0],ArrowUp:[-1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];
    if(!next)return;
    e.preventDefault();
    const i=(Number(key.dataset.row)+next[0]+8)%8,j=(Number(key.dataset.step)+next[1]+16)%16;
    one('[data-row="'+i+'"][data-step="'+j+'"]',pads)?.focus();
  });
}

})();
