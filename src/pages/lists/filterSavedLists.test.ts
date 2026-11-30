import { savedLists } from '../../../mocks/fixture/savedLists';
import { filterSavedLists } from './filterSavedLists';

describe('saved-list filtering and ordering', () => {
  it('matches list names, descriptions, owner names, and owner teams', () => {
    expect(filterSavedLists(savedLists, 'month-end', 'updated').map((list) => list.id)).toContain(savedLists[0].id);
    expect(filterSavedLists(savedLists, 'finance close', 'updated').map((list) => list.id)).toContain(savedLists[0].id);
    expect(filterSavedLists(savedLists, savedLists[0].owner.displayName, 'updated').map((list) => list.id)).toContain(savedLists[0].id);
    expect(filterSavedLists(savedLists, savedLists[0].owner.team, 'updated').map((list) => list.id)).toContain(savedLists[0].id);
  });

  it('treats surrounding whitespace and case as irrelevant', () => {
    expect(filterSavedLists(savedLists, '  PRODUCT HEALTH  ', 'name').map((list) => list.id)).toEqual([savedLists[1].id]);
  });

  it('sorts by updated time descending or by name ascending without mutating source order', () => {
    const originalOrder = savedLists.map((list) => list.id);
    expect(filterSavedLists(savedLists, '', 'updated').map((list) => list.id)).toEqual([savedLists[0].id, savedLists[1].id]);
    expect(filterSavedLists(savedLists, '', 'name').map((list) => list.name)).toEqual(['Month-end review', 'Product health signals']);
    expect(savedLists.map((list) => list.id)).toEqual(originalOrder);
  });

  it('returns an empty result for a query with no matches', () => {
    expect(filterSavedLists(savedLists, 'volcano observatory', 'updated')).toEqual([]);
  });
});
