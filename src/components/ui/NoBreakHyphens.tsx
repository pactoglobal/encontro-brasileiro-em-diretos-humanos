import { Fragment } from "react";

/**
 * Mantém palavras compostas (ex.: "Castro-Riberos", "Centro-Oeste") inteiras
 * na quebra de linha. O navegador quebra no hífen por padrão, o que separa
 * nomes próprios em telas estreitas.
 */
export function NoBreakHyphens({ text }: { text: string }) {
  const parts = text.split(/(\S+-\S+)/g);
  return (
    <>
      {parts.map((part, i) =>
        /\S+-\S+/.test(part) ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
