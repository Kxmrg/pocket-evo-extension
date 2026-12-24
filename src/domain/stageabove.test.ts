import { collectSiteDraft } from '../application/collect-site';
import { expect, it } from 'vitest';
import { detectArchitecture } from './detect-architecture';
import { adaptSite } from './adapt-site';
import { buildImportPayload, encodeImportPayload } from './payload';
import { draftPageFromSnapshot } from './torrent-pages';
import { validEntry } from './evo-entry';
import type { PageSnapshot } from './types';

const origin = 'https://www.stageabove.top';
const snapshot: PageSnapshot = {
  origin, host: 'www.stageabove.top', url: origin + '/torrents/official?page=2&category=1',
  title: '官方种子 · StageAbove', userAgent: 'Fixture', meta: [], links: [],
  resources: [], storage: [], candidates: [], textSample: '',
};
it('imports StageAbove using the web session and three list routes', () => {
  const detection = detectArchitecture(snapshot);
  expect(detection).toMatchObject({id:'stageabove',supported:true});
  const draft = adaptSite({snapshot, detection, cookieHeader:'session=fixture'});
  expect(buildImportPayload(draft).site).toMatchObject({
    name:'戏台之上',family:'api',address:origin,secrets:{cookie:'session=fixture'},
    entries:[{path:'/torrents/official'},{path:'/torrents/reprint'},{path:'/search'}],
  });
  expect(encodeImportPayload(draft).text).toMatch(/^pocket-evo:\/\/import\/site/);
  expect(draftPageFromSnapshot(snapshot,'分类')?.path).toBe('/torrents/official?category=1');
  for (const path of ['/torrents/12','/api/torrents/12/download','/search?token=x','/search?category=1&category=2']) {
    expect(validEntry('stageabove',path)).toBe(false);
  }
});

it('reads session cookies scoped to the token endpoint', async () => {
  const result = await collectSiteDraft({
    getContext: async () => ({origin,url:snapshot.url,hasPermission:true}),
    readSnapshot: async () => snapshot,
    readCookies: async url => {
      expect(url).toBe(origin+'/session/token');
      return [{name:'session',value:'fixture',path:'/session',domain:snapshot.host,secure:true}];
    },
  });
  expect(result).toMatchObject({state:'ready',draft:{cookie:'session=fixture'}});
});
