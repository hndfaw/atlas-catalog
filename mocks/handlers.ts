import { http, HttpResponse } from 'msw';
import { datasets } from './fixture/datasetFactory';
import { savedLists } from './fixture/savedLists';
import { parseSearchRequest, searchDatasets } from './fixture/searchEngine';

export const handlers = [
  http.get('/api/search', ({ request }) => {
    const url = new URL(request.url);
    return HttpResponse.json(searchDatasets(datasets, parseSearchRequest(url)));
  }),

  http.get('/api/datasets/:urn', ({ params }) => {
    const urn = decodeURIComponent(String(params.urn));
    const dataset = datasets.find((item) => item.urn === urn);
    if (!dataset) return HttpResponse.json({ code: 'not_found', message: 'Dataset not found' }, { status: 404 });
    return HttpResponse.json(dataset);
  }),

  http.get('/api/lists', () => {
    const summaries = savedLists.map((list) => ({
      id: list.id,
      name: list.name,
      description: list.description,
      datasetCount: list.datasetCount,
      updatedAt: list.updatedAt,
      owner: list.owner,
    }));
    return HttpResponse.json(summaries);
  }),

  http.get('/api/lists/:id', ({ params }) => {
    const list = savedLists.find((item) => item.id === params.id);
    if (!list) return HttpResponse.json({ code: 'not_found', message: 'Saved list not found' }, { status: 404 });
    return HttpResponse.json(list);
  }),
];
