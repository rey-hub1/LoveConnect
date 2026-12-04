export function bilingualPool<T>(pairs: readonly (readonly [en: T, id: T])[]) {
  return {
    en: pairs.map(([en]) => en),
    id: pairs.map(([, id]) => id),
  };
}
