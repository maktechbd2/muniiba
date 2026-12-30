import { Fragment } from "react";
import { WIDE_LINE_CLASSES } from "../styles";
import type { WrappedText } from "../types";
import { getLineSeparator } from "../utils";

export function TextLines({ lines }: { readonly lines: WrappedText }) {
  const [firstLine] = lines;

  return lines.map((line) => (
    <Fragment key={line}>
      {getLineSeparator(line, firstLine)}
      <span className={WIDE_LINE_CLASSES}>{line}</span>
    </Fragment>
  ));
}
