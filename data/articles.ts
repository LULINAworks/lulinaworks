export type CardItem = {
  title: string;
  description: string;
  topSummary?: string;
  href: string;
  thumbnail?: string;
  tag: string;
  date?: string;
  readTime?: string;
  status?: string;
  featured: boolean;
  published: boolean;
};

export const articles: CardItem[] = [
  {
    title: "表情プロンプトの組み合わせ方｜重ね方と効かないときの直し方",
    description:
      "表情タグを「感情の核」と「パーツ・演出」に分けて重ねる考え方と、泣き・怒り・赤面の段階の選び方、照れ笑い・泣き笑いなど複合した感情の出し方、効かないときの見直しポイントを整理します。",
    topSummary: "表情タグの重ね方と、効かないときの直し方を段階・複合感情の作例付きで整理します。",
    href: "/articles/expression-prompt-guide",
    thumbnail: "/assets/articles/expression-prompt-guide/expression-embarrassed-smile.webp",
    tag: "Prompt",
    readTime: "約6分",
    status: "公開中",
    featured: true,
    published: true,
    date: "2026-12-14",
  },
  {
    title: "Animaは3ヶ月でどう変わった？ モデル・Turbo・プロンプトを使い続けて感じたこと",
    description:
      "Animaを約3ヶ月使い続けて感じた変化を、派生モデル、Turbo、プロンプトの使い方を中心に紹介。Anima-Aesthetic、Q-ANIMA、WAI-ANIMA、Illustriousとの比較も行います。",
    topSummary: "Animaを3ヶ月使って感じた、モデル・Turbo・プロンプトの変化を振り返ります。",
    href: "/articles/anima-3month-review",
    thumbnail: "/assets/articles/anima-3month-review/hero.webp",
    tag: "Model",
    status: "公開中",
    featured: true,
    published: true,
    date: "2026-09-15",
  },
  {
    title: "ChatGPT Images 2.5はAIイラスト制作でどう使える？ 生成・編集・絵柄変更を試してみた",
    description:
      "ChatGPT Images 2.5をAIイラスト制作で実際に使用。日本語からの生成、表情・服装・背景・人物の変更、絵柄変更、Anima画像の編集を作例付きで紹介します。",
    topSummary: "ChatGPT Images 2.5で生成・部分編集・人物差し替え・絵柄変更を実際の作例で試します。",
    href: "/articles/chatgpt-images-2-5",
    thumbnail: "/assets/articles/chatgpt-images-2-5/hero.webp",
    tag: "Model",
    status: "公開中",
    featured: true,
    published: true,
    date: "2026-09-13",
  },
  {
    title: "Animaでも使えるプロンプトガイドジェネレーター βの使い方｜AI発注書と骨組みプロンプトの作り方",
    description:
      "プロンプトの骨組みやAI発注書を作れる「プロンプトガイドジェネレーター β」の使い方を解説。タグのみ・タグ＋自然文の違い、ComfyUIでの使い方、ChatGPTなどの対話型AIへ渡す方法を紹介します。",
    topSummary: "ジェネレーターの基本操作やAI発注書・骨組みプロンプトの使い方を紹介します。",
    href: "/articles/anima-prompt-template-guide",
    thumbnail: "/assets/eyecatch/eyecatch-tool-anima-prompt-template.webp",
    tag: "Prompt",
    readTime: "約12分",
    status: "公開中",
    featured: true,
    published: true,
    date: "2026-06-27",
  },
  {
    title: "Animaで使える？プロンプトをタグと自然文で書く方法",
    description:
      "Animaでタグ指定と自然文を組み合わせ、キャラの特徴や複数人シーンを整理して書く方法を紹介します。",
    topSummary: "タグ指定と自然文を組み合わせたAnima向けプロンプトの書き方を紹介します。",
    href: "/articles/anima-prompt-writing",
    thumbnail: "/assets/articles/anima-prompt-writing/anima-prompt-writing-thumb.png",
    tag: "Model",
    readTime: "約10分",
    status: "公開中",
    featured: true,
    published: true,
    date: "2026-06-02",
  },
  {
    title: "Animaの絵柄はどう変わる？スタイル系プロンプト10種類を作例で比較",
    description:
      "Animaにスタイル系プロンプトを追加したときの絵柄・塗り・雰囲気の違いを、1人イラストと複数人シーンの作例で比較します。",
    topSummary: "10種類のスタイル系プロンプトを作例で比較します。",
    href: "/articles/anima-style-compare",
    thumbnail: "/assets/articles/anima-style-compare/anima-style-compare-thumb.png",
    tag: "Model",
    readTime: "約12分",
    status: "公開中",
    featured: true,
    published: true,
    date: "2026-05-22",
  },
  {
    title: "Animaとは？ComfyUIで試して感じた特徴と注意点",
    description: "AnimaをComfyUIで試し、タグ形式・自然文形式の違いや注意点を整理します。",
    topSummary: "AnimaをComfyUIで試し、タグ形式・自然文形式の違いや注意点を整理します。",
    href: "/articles/anima-basic",
    thumbnail: "/assets/articles/anima-basic/anima-basic-thumb.webp",
    tag: "Model",
    readTime: "約10分",
    status: "公開中",
    featured: true,
    published: true,
    date: "2026-05-19",
  },
  {
    title: "画像生成AIのモデルとは？SD1.5・SDXLの違いと選び方",
    description: "画像の雰囲気やプロンプトの効き方に関わる「モデル」の基本を整理します。",
    topSummary: "画像生成AIのモデルの基本と、SD1.5・SDXLの違いや選び方を整理します。",
    href: "/articles/model-basic",
    thumbnail: "/assets/articles/model-basic/model-basic-thumb.png",
    tag: "ComfyUI",
    readTime: "約8分",
    featured: true,
    published: true,
    date: "2026-05-12",
  },
  {
    title: "ComfyUIの始め方｜Portable版の導入から画像生成まで",
    description: "ComfyUI Portable版の導入から、公式Text to Image Workflowを使った画像生成までの流れをまとめました。",
    topSummary: "ComfyUI Portable版の導入から、基本的な画像生成までの流れを紹介します。",
    href: "/articles/comfyui-start-guide",
    thumbnail: "/assets/articles/comfyui-start-guide/comfyui-start-guide-08-workflow-loaded.png",
    tag: "ComfyUI",
    readTime: "約15分",
    featured: true,
    published: true,
    date: "2026-05-08",
  },
  {
    title: "AIイラストのプロンプトとは？基本の考え方と書き方を整理する",
    description: "AIイラストで使うプロンプトの基本と、要素ごとに分けて考える書き方を整理します。",
    topSummary: "AIイラスト用プロンプトの基本と、要素ごとに整理する考え方を紹介します。",
    href: "/articles/prompt-basic",
    thumbnail: "/assets/articles/prompt-basic/prompt-basic-thumb.png",
    tag: "Prompt",
    readTime: "約12分",
    status: "公開中",
    featured: true,
    published: true,
    date: "2026-05-14",
  },
  {
    title: "サンプラー・ステップ数・CFGの違い",
    description: "画像生成でよく出てくる設定項目を掲載予定です。",
    href: "/articles/basic-settings",
    thumbnail: "/assets/thumbs/thumb-article-note.png",
    tag: "Settings",
    status: "公開予定",
    featured: true,
    published: false,
  },
];

export const articleGuideOrderHrefs = [
  "/articles/comfyui-start-guide",
  "/articles/model-basic",
  "/articles/prompt-basic",
];

export const articleAnimaOrderHrefs = [
  "/articles/anima-basic",
  "/articles/anima-style-compare",
  "/articles/anima-prompt-writing",
  "/articles/anima-prompt-template-guide",
];

const featuredArticleHrefs = [
  "/articles/comfyui-start-guide",
  "/articles/prompt-basic",
  "/articles/anima-basic",
];

export const featuredArticles = featuredArticleHrefs
  .map((href) => articles.find((item) => item.href === href && item.featured))
  .filter((item): item is CardItem => Boolean(item));
export const publishedArticles = articles
  .filter((item) => item.published)
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
export const latestArticles = articles
  .filter((item) => item.published)
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
  .slice(0, 1);
