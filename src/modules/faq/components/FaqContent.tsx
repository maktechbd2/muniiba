"use client";

import { FAQ_ITEMS } from "../data";
import { useFaq } from "../hooks/useFaq";
import { useFaqSearchField } from "../hooks/useFaqSearchField";
import { FaqHero } from "./FaqHero";
import { FaqQuestions } from "./FaqQuestions";
import { FaqSearch } from "./FaqSearch";

export function FaqContent() {
  const { query, search, clearSearch, ...results } = useFaq(FAQ_ITEMS);
  const { inputRef, resetSearch } = useFaqSearchField(clearSearch);

  return (
    <>
      <FaqHero>
        <FaqSearch value={query} onChange={search} inputRef={inputRef} />
      </FaqHero>
      <FaqQuestions {...results} onClearSearch={resetSearch} />
    </>
  );
}
