import { PRIVACY_COPY } from "../constants";
import type {
  PrivacyBlock,
  PrivacyLabeledBlock,
  PrivacyParagraphsBlock,
  PrivacySubsectionBlock,
} from "../types";
import { BODY_CLASSES, SHARE_CLASSES } from "../styles";
import { getBlockHeadingId } from "../utils";

function ParagraphList({
  paragraphs,
}: {
  readonly paragraphs: readonly string[];
}) {
  return paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}

function ItemList({
  items,
  labelledBy,
}: {
  readonly items: readonly string[];
  readonly labelledBy: string;
}) {
  return (
    <ul aria-labelledby={labelledBy} className="list-disc pl-[1.5em]">
      {items.map((item) => (
        <li key={item} className="mb-[6px] last:mb-0 sm:mb-0">
          {item}
        </li>
      ))}
    </ul>
  );
}

function SubsectionHeading({
  id,
  heading,
}: {
  readonly id: string;
  readonly heading: string;
}) {
  return (
    <h3 id={id} className="font-bold">
      {heading}
    </h3>
  );
}

function SubsectionBlock({
  sectionId,
  block,
}: {
  readonly sectionId: string;
  readonly block: PrivacySubsectionBlock;
}) {
  const headingId = getBlockHeadingId(sectionId, block.heading);

  return (
    <div className="flex flex-col gap-[4px]">
      <SubsectionHeading id={headingId} heading={block.heading} />
      {block.items && <ItemList items={block.items} labelledBy={headingId} />}
      {block.paragraphs && <ParagraphList paragraphs={block.paragraphs} />}
    </div>
  );
}

function LabeledEntry({
  label,
  text,
}: {
  readonly label: string;
  readonly text: string;
}) {
  return (
    <p>
      <strong className="font-bold">
        {label}
        {PRIVACY_COPY.LABEL_SUFFIX}
      </strong>{" "}
      {text}
    </p>
  );
}

function LabeledBlock({ block }: { readonly block: PrivacyLabeledBlock }) {
  return (
    <div className={SHARE_CLASSES}>
      <ParagraphList paragraphs={block.lead} />
      {block.entries.map((entry) => (
        <LabeledEntry key={entry.label} label={entry.label} text={entry.text} />
      ))}
      {block.close && <p>{block.close}</p>}
    </div>
  );
}

function ParagraphsBlock({
  block,
}: {
  readonly block: PrivacyParagraphsBlock;
}) {
  return (
    <div className={BODY_CLASSES}>
      <ParagraphList paragraphs={block.paragraphs} />
    </div>
  );
}

function SubsectionView({
  sectionId,
  block,
}: {
  readonly sectionId: string;
  readonly block: PrivacySubsectionBlock;
}) {
  return (
    <div className={BODY_CLASSES}>
      <SubsectionBlock sectionId={sectionId} block={block} />
    </div>
  );
}

export function PrivacyBlockView({
  sectionId,
  block,
}: {
  readonly sectionId: string;
  readonly block: PrivacyBlock;
}) {
  if (block.kind === "paragraphs") {
    return <ParagraphsBlock block={block} />;
  }
  if (block.kind === "subsection") {
    return <SubsectionView sectionId={sectionId} block={block} />;
  }
  return <LabeledBlock block={block} />;
}
