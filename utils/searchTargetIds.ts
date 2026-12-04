export type IndexedSearchTarget =
  | 'formation'
  | 'certification'
  | 'experience'
  | 'project'
  | 'skill'
  | 'language';

export function getIndexedSearchTargetId(type: IndexedSearchTarget, index: number): string {
  return `${type}-${index}`;
}
