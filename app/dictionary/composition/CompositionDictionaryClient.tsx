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
import { compositionCategories, compositionDictionaryItems } from "@/data/dictionaries/composition";

const copyFormatOptions = [
  { value: "plain", label: "カンマなし" },
  { value: "comma", label: "カンマあり" },
] satisfies { value: CopyFormat; label: string }[];

const imageBasePath = "/assets/dictionary/composition/female";

export function CompositionDictionaryClient() {
  const [copyFormat, setCopyFormat] = useState<CopyFormat>("plain");
  const [searchQuery, setSearchQuery] = useState("");

  const itemsByCategory = useMemo(() => {
    return compositionCategories.map((category) => ({
      ...category,
      items: compositionDictionaryItems
        .filter((item) => item.categoryKey === category.id)
        .map((item) => ({
          id: item.id,
          category: item.categoryKey,
          categoryLabel: item.categoryLabel,
          nameJa: item.name,
          prompt: item.prompt,
          memo: [item.description, item.supplement].filter(Boolean),
          samples: [
            {
              variant: "female",
              label: "女性",
              image: `${imageBasePath}/${item.imageFilename}`,
            },
          ],
        })),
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
      title="構図プロンプト一覧"
      heroImage="/assets/eyecatch/eyecatch-dictionary-composition-bg-pc.webp"
      heroImagePosition="center"
      lead="構図やカメラ指定は、キャラクターをどの距離・角度・向きで見せるかを決めるためのプロンプトです。 このページでは、AIイラストで使いやすい構図・画角・目線タグを、サンプル付きで一覧化しています。"
      usageItems={[
        "画像サンプルを見ながら、使いたい構図・カメラ・目線タグと英語プロンプトを確認できます。",
        "英語プロンプトは、各カードのコピーボタンからコピーできます。",
        "コピー形式は「カンマなし / カンマあり」で切り替えできます。",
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
          dictionaryLabel="構図"
          query={searchQuery}
          onQueryChange={setSearchQuery}
          totalCount={totalCount}
          resultCount={resultCount}
          placeholder="例：クローズアップ / close-up"
        />
      }
      relatedContent={<RelatedDictionaries currentHref="/dictionary/composition" showEyebrow={false} />}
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
