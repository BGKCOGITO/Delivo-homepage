/** Dependency-free guardrails for the homepage. This is not a Next.js build. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const page = read('app/page.tsx');
const config = read('lib/site.ts');
const tracking = read('components/LandingEvents.tsx');
assert(config.includes('https://delivo-eight.vercel.app/auth/signup'), 'Direct signup URL required');
assert(config.includes('https://pf.kakao.com/_zXkBX'), 'Preserve DELIVO Kakao channel');
assert(!config.includes('_DCISX'), 'Do not mix WorkCraft Kakao channel');
for (const id of ['kr.co.bgk.delivo.company', 'kr.co.bgk.delivo.driver']) assert(config.includes(id));
for (const price of ['110,000','220,000']) assert(page.includes(price));
for (const word of ['사업자등록증','별도 이메일 인증 없이','출시 준비','출시 예정','Premium 14일','2026년 9월 30일까지','초기 세팅']) assert(page.includes(word));
assert(!page.includes('이메일 인증을 진행합니다.'), 'Homepage must match no-email-confirm signup policy');
assert(!page.includes('7단계') && !page.includes('광고에서 회사 가입'), 'Do not show internal advertising funnel to visitors');
assert(!page.includes('AppShowcase'), 'Do not load old fictional counters');
assert(!tracking.includes('gtag(') && !tracking.includes('fetch('), 'No unconfigured external tracking or fake conversions');
const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Unique section ids');
for (const id of ['top','main','about','features','screens','pricing','start','contact','ecosystem','status','faq']) assert(ids.includes(id));
for (const file of ['app/page.tsx','components/Header.tsx','components/ScreenGallery.tsx','lib/site.ts']) {
 const text=read(file);
 for (const match of text.matchAll(/["'](\/images\/[^"']+)["']/g)) assert(fs.existsSync(path.join(root,'public',match[1])), `Missing asset: ${match[1]}`);
}
assert(read('app/globals.css').includes('prefers-reduced-motion'));
assert(read('app/globals.css').includes('safe-area-inset-bottom'));
assert(page.includes('ScreenGallery'));
console.log('PASS: direct signup, September Premium trial messaging, no-email-confirm copy, pricing, KYC notices, asset paths, section IDs, mobile safe area.');
console.log('Next checks: npm run typecheck && npm run lint && npm run build');
