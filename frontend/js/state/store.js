export function criarStore(inicial) {
  let estado = { ...inicial };
  const ouvintes = new Set();
  return {
    get: () => estado,
    set(parcial) {
      estado = { ...estado, ...parcial };
      ouvintes.forEach((fn) => fn(estado));
    },
    assinar(fn) {
      ouvintes.add(fn);
      return () => ouvintes.delete(fn);
    },
  };
}
