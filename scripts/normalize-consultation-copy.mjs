import fs from 'node:fs';
import path from 'node:path';
// Run after the legacy metadata/AEO sync checks. Do not touch the source database,
// payment flows, legaltech's free drafting offer, or historical review text.
function visit(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory()){visit(p);continue;}if(!/\.(?:html|js)$/.test(entry.name))continue;const before=fs.readFileSync(p,'utf8');const after=before.replace(/무료\s*비밀\s*상담\s*신청/g,'비밀 상담 신청').replace(/무료\s*상담\s*(신청|예약)/g,'상담 $1');if(after!==before)fs.writeFileSync(p,after);}}
visit('public/renewal');
