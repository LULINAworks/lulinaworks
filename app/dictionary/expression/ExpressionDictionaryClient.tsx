"use client";

import { useMemo, useState } from "react";
import { DictionaryCard, type CopyFormat } from "@/components/dictionary/DictionaryCard";
import {
  DictionarySearchBar,
  DictionarySearchEmpty,
  filterCategoriesByQuery,
} from "@/components/dictionary/DictionarySearch";
import { RelatedDictionaries } from "@/components/dictionary/RelatedDictionaries";
import { SegmentedControl } from "@/components/dictionary/SegmentedControl";
import {
  PromptListCardGrid,
  PromptListCategorySection,
  PromptListPageShell,
} from "@/components/prompt-list/PromptListPageShell";
import { expressionCategories, expressionDictionaryItems } from "@/data/dictionaries/expression";
import shellStyles from "@/components/prompt-list/PromptListPageShell.module.css";

const copyFormatOptions = [
  { value: "plain", label: "カンマなし" },
  { value: "comma", label: "カンマあり" },
] satisfies { value: CopyFormat; label: string }[];

const relatedDictionaryDescriptions = {
  "/dictionary/hairstyle": "髪の長さ・前髪・ポニーテール・三つ編みなど、髪型指定に使いやすいプロンプトをまとめています。",
};

export function ExpressionDictionaryClient() {
  const [copyFormat, setCopyFormat] = useState<CopyFormat>("plain");
  const [searchQuery, setSearchQuery] = useState("");

  const itemsByCategory = useMemo(() => {
    return expressionCategories.map((category) => ({
      ...category,
      items: expressionDictionaryItems.filter((item) => item.category === category.id),
    }));
  }, []);

  const totalCount = useMemo(
    () => itemsByCategory.reduce((sum, category) => sum + category.items.length, 0),
    [itemsByCategory],
  );
  const { categories: visibleCategories, resultCount } = useMemo(
    () => filterCategoriesByQuery(itemsByCategory, searchQuery),
    [itemsByCategory, searchQuery],
  );

  const renderCopyFormatControl = () => (
    <SegmentedControl label="コピー形式" options={copyFormatOptions} value={copyFormat} onChange={setCopyFormat} />
  );

  return (
    <PromptListPageShell
      title="表情プロンプト一覧"
      heroImage="/assets/eyecatch/eyecatch-dictionary-expression-bg-pc.webp"
      heroImagePosition="center"
      lead="Stable DiffusionやNovelAIなどの画像生成AIで使いやすい表情プロンプトを、笑顔・怒り・涙・照れ・記号表情などのカテゴリ別に整理しています。"
      introContent={
        <a className={shellStyles.introLink} href="/articles/expression-prompt-guide">
          <span>関連記事</span>
          <strong>表情プロンプトの組み合わせ方｜重ね方と効かないときの直し方</strong>
          <p>
            タグ単体では思い通りの表情にならないときの、重ね方・段階の選び方・効かないときの見直しポイントを整理しています。
          </p>
        </a>
      }
      usageItems={[
        "画像サンプルを見ながら、AIイラストに使いたい表情タグと英語プロンプトを確認できます。",
        "英語プロンプトは、各カードのコピーボタンからコピーできます。",
        "コピー形式は「カンマなし / カンマあり」で切り替えできます。現在は女性サンプルのみを掲載しています。",
      ]}
      noteTitle="注意点：モデルによる違いについて"
      noteItems={[
        "サンプル画像はAnima系モデルで生成した一例です。同じプロンプトでも、使用するモデルやバージョン、LoRA、サンプラー、ステップ数、シードによって仕上がりは大きく変わります。",
        "Illustrious / Pony系などのSDXLモデルやNovelAIなど、モデルが異なると同じタグでも効き方や解釈が変わったり、効きにくかったりする場合があります。その場合はタグの重み付けの調整や、似た意味のタグの追加を試してみてください。",
        "細部が出にくいときは、関連するタグを組み合わせたり、並び順を入れ替えたりすると安定しやすくなります。",
        "このページのプロンプトは、特定のモデルでの生成結果を保証するものではありません。お使いの環境に合わせて調整してください。",
      ]}
      categories={visibleCategories.map((category) => ({
        id: category.id,
        label: category.label,
        count: category.items.length,
      }))}
      categoryControl={renderCopyFormatControl()}
      searchBar={
        <DictionarySearchBar
          dictionaryLabel="表情"
          query={searchQuery}
          onQueryChange={setSearchQuery}
          totalCount={totalCount}
          resultCount={resultCount}
          placeholder="例：笑顔 / smile"
        />
      }
      relatedContent={
        <RelatedDictionaries
          currentHref="/dictionary/expression"
          descriptionsByHref={relatedDictionaryDescriptions}
          showEyebrow={false}
        />
      }
    >
      {visibleCategories.length === 0 ? (
        <DictionarySearchEmpty query={searchQuery.trim()} onClear={() => setSearchQuery("")} />
      ) : null}
      {visibleCategories.map((category) => (
        <PromptListCategorySection
          key={category.id}
          id={category.id}
          label={category.label}
          count={category.items.length}
          control={renderCopyFormatControl()}
        >
          <PromptListCardGrid>
            {category.items.map((item) => (
              <DictionaryCard key={item.id} item={item} copyFormat={copyFormat} />
            ))}
          </PromptListCardGrid>
        </PromptListCategorySection>
      ))}
    </PromptListPageShell>
  );
}
