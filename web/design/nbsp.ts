import type { Plugin } from "vite";

/**
 * Česká sazba: jednopísmenná předložka ani číslo s jednotkou nesmí zůstat na konci řádku.
 * Běží až po překladu JSX, takže mění mezery uvnitř textů i v kódu, kde je pevná mezera
 * pro JavaScript totéž co obyčejná.
 */
export function czechSpaces(): Plugin {
  return {
    name: "czech-spaces",
    enforce: "post",
    transform(code, id) {
      if (id.includes("node_modules") || !/\.tsx?($|\?)/.test(id)) return;
      return {
        code: code
          .replace(/(?<![\p{L}\p{N}_.$-])([kszvuoaiKSZVUOAI]) (?=[\p{L}\p{N}])/gu, "$1\u00a0")
          .replace(/(\d) (?=(?:\d{3}[ \u00a0])+Kč)/gu, "$1\u00a0")
          .replace(/(\d) (?=(?:Kč|let|minut|měsíc|student|lid|škol|bod|%)[^:]*)/gu, "$1\u00a0"),
        map: null,
      };
    },
  };
}
