"use client";

import { useId, useRef } from "react";

export type SearchableDictionaryItem = {
  nameJa: string;
  prompt: string;
  categoryLabel: string;
};

export type SearchableCategory<TItem extends SearchableDictionaryItem> = {
  id: string;
  label: string;
  items: TItem[];
};

/**
 * 検索用に文字列をそろえる。
 * - 全角/半角や大文字小文字の違いを吸収（NFKC + 小文字化）
 * - カタカナをひらがなに寄せて「ぽにー」でも「ポニー」に当たるようにする
 * - 空白・ハイフン・アンダースコアを落として「pony tail」でも「ponytail」に当たるようにする
 */
function normalizeForSearch(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/[\s\-_]+/g, "");
}

function matchesQuery(item: SearchableDictionaryItem, normalizedTerms: string[]) {
  const haystack = normalizeForSearch(`${item.nameJa} ${item.prompt} ${item.categoryLabel}`);
  return normalizedTerms.every((term) => haystack.includes(term));
}

/**
 * カテゴリ単位で項目を絞り込む。一致のないカテゴリは返さない。
 * 空白区切りの複数語は AND 検索として扱う。
 */
export function filterCategoriesByQuery<TItem extends SearchableDictionaryItem>(
  categories: SearchableCategory<TItem>[],
  query: string,
) {
  const terms = query
    .trim()
    .split(/\s+/)
    .map(normalizeForSearch)
    .filter(Boolean);

  if (terms.length === 0) {
    return {
      categories,
      resultCount: categories.reduce((sum, category) => sum + category.items.length, 0),
    };
  }

  const filtered = categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => matchesQuery(item, terms)),
    }))
    .filter((category) => category.items.length > 0);

  return {
    categories: filtered,
    resultCount: filtered.reduce((sum, category) => sum + category.items.length, 0),
  };
}

type DictionarySearchBarProps = {
  /** 辞書名（例: 髪型）。aria-label に使う */
  dictionaryLabel: string;
  query: string;
  onQueryChange: (query: string) => void;
  totalCount: number;
  resultCount: number;
  placeholder: string;
};

export function DictionarySearchBar({
  dictionaryLabel,
  query,
  onQueryChange,
  totalCount,
  resultCount,
  placeholder,
}: DictionarySearchBarProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const isSearching = query.trim().length > 0;

  function handleClear() {
    onQueryChange("");
    inputRef.current?.focus();
  }

  return (
    <div className="dictionary-search">
      <form
        className="dictionary-search-form"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="dictionary-search-label" htmlFor={inputId}>
          {dictionaryLabel}を検索
        </label>
        <div className="dictionary-search-field">
          <input
            ref={inputRef}
            id={inputId}
            className="dictionary-search-input"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={placeholder}
            aria-label={`${dictionaryLabel}プロンプトを日本語名・英語タグ・カテゴリ名で検索`}
            autoComplete="off"
            enterKeyHint="search"
          />
          {isSearching ? (
            <button
              type="button"
              className="dictionary-search-clear"
              onClick={handleClear}
              aria-label="検索をクリア"
            >
              ×
            </button>
          ) : null}
        </div>
      </form>
      <p className="dictionary-search-count" aria-live="polite">
        {isSearching ? `${totalCount}件中 ${resultCount}件` : `全${totalCount}件`}
      </p>
      <p className="dictionary-search-hint">
        日本語名・英語タグ・カテゴリ名で、その場で絞り込めます。画像をクリックすると拡大表示とメモが見られます。
      </p>
    </div>
  );
}

type DictionarySearchEmptyProps = {
  query: string;
  onClear: () => void;
};

export function DictionarySearchEmpty({ query, onClear }: DictionarySearchEmptyProps) {
  return (
    <div className="dictionary-search-empty">
      <p>「{query}」に一致する項目はありませんでした。</p>
      <p className="dictionary-search-empty-sub">
        日本語名（例：ポニーテール）や英語タグ（例：ponytail）の一部でも検索できます。
      </p>
      <button type="button" className="dictionary-search-empty-clear" onClick={onClear}>
        検索をクリアして全件表示
      </button>
    </div>
  );
}
