import { Fragment } from "react";
import { getLineSeparator } from "../format";
import { DESKTOP_LINE_CLASSES } from "../styles";
import type { WrappedText } from "../types";

export function TextLines({ lines }: { readonly lines: WrappedText }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {getLineSeparator(index)}
      <span className={DESKTOP_LINE_CLASSES}>{line}</span>
    </Fragment>
  ));
}
