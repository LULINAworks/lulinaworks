import type { Metadata } from "next";
import Link from "next/link";
import { ArticleNavigation } from "@/components/ArticleNavigation";
import { ArticleBody } from "@/components/content/ArticleBody";
import { ContentHero } from "@/components/content/ContentHero";
import { ContentPageShell } from "@/components/content/ContentPageShell";
import { contentCategoryLabels } from "@/data/content";
import { allPublishedContents } from "@/data/contents";
import styles from "./article.module.css";

const currentHref = "/articles/expression-prompt-guide";
const canonicalUrl = "https://lulinaworks.com/articles/expression-prompt-guide";
const imageBase = "/assets/articles/expression-prompt-guide/";
const ogImage = `${imageBase}expression-embarrassed-smile.webp`;
const contentRecord = allPublishedContents.find((content) => content.href === currentHref);

if (!contentRecord) {
  throw new Error(`Published content is missing for ${currentHref}`);
}

const { title, description, publishedAt, primaryCategory, cardImage } = contentRecord;
const backHref = `/contents?category=${primaryCategory}`;
const lead =
  "表情タグは1つでもそれなりに出ますが、強さを変えたり、照れと笑顔を両方出したりしようとすると、重ね方で迷いやすくなります。\n\nこの記事では、表情を「感情の核」と「パーツ・演出」に分けて重ねる考え方と、指定したのに効かないときの見直しポイントを整理します。";
const heroTitle = (
  <span className={styles.heroTitleText}>
    表情プロンプトの
    <br className={styles.mobileTitleBreak} />
    組み合わせ方
    <br />
    重ね方と効かないときの
    <br className={styles.mobileTitleBreak} />
    直し方
  </span>
);
const toc = [
  { id: "core-and-parts", label: "1. 表情タグは「感情の核＋パーツ・演出」で考える" },
  { id: "strength-levels", label: "2. 強さは段階で選ぶ（泣き・怒り・赤面）" },
  { id: "compound-emotions", label: "3. 複合した感情は、専用タグ→重ねる順で試す" },
  { id: "symbol-faces", label: "4. 記号顔・特殊な目を使うときの注意" },
  { id: "troubleshooting", label: "5. 表情が効かないときの直し方チェックリスト" },
  { id: "composition", label: "6. 表情が弱いときは構図も見直す" },
  { id: "summary", label: "7. まとめ" },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: "LULINAworks",
    type: "article",
    locale: "ja_JP",
    images: [{ url: ogImage, width: 1024, height: 1024, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

function ArticleFigure({ name, alt, caption }: { name: string; alt: string; caption: string }) {
  return (
    <figure className="article-figure">
      <img
        src={`${imageBase}${name}`}
        alt={alt}
        width={1024}
        height={1024}
        loading="lazy"
        decoding="async"
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function ExpressionDictionaryLinkCard() {
  return (
    <a className="related-article-card" href="/dictionary/expression">
      <span>プロンプト一覧</span>
      <strong>表情プロンプト一覧</strong>
      <p>
        笑顔・怒り・涙・照れ・記号表情などの表情タグを、カテゴリ別にサンプル付きでまとめています。
      </p>
    </a>
  );
}

function CompositionDictionaryLinkCard() {
  return (
    <a className="related-article-card" href="/dictionary/composition">
      <span>プロンプト一覧</span>
      <strong>構図プロンプト一覧</strong>
      <p>クローズアップや全身など、顔や体の見せ方を変える構図タグをサンプル付きでまとめています。</p>
    </a>
  );
}

export default function ExpressionPromptGuidePage() {
  return (
    <ContentPageShell articleId="article-top">
      <ContentHero
        className={styles.articleHero}
        backHref={backHref}
        backLabel="コンテンツ一覧へ"
        category={contentCategoryLabels[primaryCategory]}
        title={heroTitle}
        lead={lead}
        publishedAt={publishedAt}
        eyecatchSrc={cardImage.src}
        eyecatchAlt={title}
        imagePosition={cardImage.position}
        tone="light"
      />

      <ArticleBody>
        <h2 id="intro">はじめに</h2>
        <p>
          表情のタグは1つ指定するだけでもそれなりに出ますが、「もうちょっと強くしたい」「照れと笑顔を両方出したい」となると、タグの重ね方で迷いやすくなります。
        </p>
        <p>
          この記事では、LULINAworksの
          <Link href="/dictionary/expression">表情プロンプト一覧</Link>
          にあるタグを前提に、
          <strong>表情を「感情の核」と「パーツ・演出」に分けて重ねる考え方</strong>と、
          <strong>指定したのに効かないときの見直しポイント</strong>を整理します。
        </p>
        <p>
          表情辞書の項目は、実は「強さの段階」や「複合した感情」がそのままタグになっています。まずその並びを知っておくと、組み合わせで悩む場面はかなり減ります。
        </p>

        <h2 id="article-summary">この記事でわかること</h2>
        <ul>
          <li>表情タグを「感情の核＋パーツ・演出」に分けて重ねる基本の考え方</li>
          <li>辞書の項目を使った、強さの段階の選び方（泣き・怒り・赤面）</li>
          <li>照れ笑い、泣き笑いなど、複合した感情の出し方</li>
          <li>表情タグが効かないときの見直しチェックリスト</li>
        </ul>

        <nav className="toc-box" aria-labelledby="toc-title">
          <h2 id="toc-title">目次</h2>
          <ol>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <h2 id="core-and-parts">1. 表情タグは「感情の核＋パーツ・演出」で考える</h2>
        <p>表情の指定は、大きく2層に分けると整理しやすくなります。</p>
        <ul>
          <li>
            <strong>感情の核</strong>：<code>smile</code>（笑顔）、<code>angry</code>（怒り顔）、
            <code>sad</code>（悲しい顔）、<code>embarrassed</code>
            （恥ずかしそう）など、表情全体の方向を決めるタグ
          </li>
          <li>
            <strong>パーツ・演出</strong>：<code>blush</code>（赤面）、<code>tears</code>（涙）、
            <code>v-shaped eyebrows</code>（つり上がった眉）、<code>anger vein</code>
            （怒りマーク）、<code>cat mouth</code>（猫口）など、部分や記号的な演出を足すタグ
          </li>
        </ul>
        <p>
          表情辞書のカテゴリも、この分け方に沿っています。「喜び・笑顔」「怒り・不満・嫌悪」「悲しみ・涙」のような感情のカテゴリと、「表情パーツ・演出」「口元・舌」のようなパーツのカテゴリが分かれているので、
          <strong>核は感情カテゴリから1つ、演出はパーツカテゴリから足す</strong>
          という拾い方ができます。
        </p>
        <p>
          逆に、核同士を複数重ねると競合しやすくなります。たとえば <code>smile</code> と{" "}
          <code>angry</code>{" "}
          をそのまま並べると、どちらともつかない顔になりがちです。複合した感情を出したい場合は、3章で紹介する「複合専用のタグ」を先に試すのが近道です。
        </p>

        <h2 id="strength-levels">2. 強さは段階で選ぶ（泣き・怒り・赤面）</h2>
        <p>
          「もっと泣かせたい」「怒りを強めたい」というとき、タグを増やすより、
          <strong>段階が上のタグに置き換える</strong>
          方が意図通りに出やすくなります。表情辞書には、同じ感情の強弱が別項目として揃っています。
        </p>

        <h3 id="crying-levels">泣きの段階</h3>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">段階</th>
                <th scope="col">タグ</th>
                <th scope="col">使いどころ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>弱</td>
                <td>
                  <code>tearing up</code>（涙ぐむ）
                </td>
                <td>泣く前、涙がにじむ程度</td>
              </tr>
              <tr>
                <td>中</td>
                <td>
                  <code>crying</code>（泣き）
                </td>
                <td>涙を流して泣いている</td>
              </tr>
              <tr>
                <td>強</td>
                <td>
                  <code>sobbing</code>（すすり泣き）
                </td>
                <td>声を抑えて泣く、感情が溢れた状態</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={`${styles.comparison} ${styles.threeImages}`}>
          <ArticleFigure
            name="crying-weak.webp"
            alt="tearing upを指定した、涙ぐむ程度の弱い泣き表情の作例"
            caption="弱：tearing up（涙ぐむ）"
          />
          <ArticleFigure
            name="crying-mid.webp"
            alt="cryingとtearsを指定した、涙を流して泣く表情の作例"
            caption="中：crying＋tears（泣き）"
          />
          <ArticleFigure
            name="crying-strong.webp"
            alt="sobbingとstreaming tearsを指定した、強く泣く表情の作例"
            caption="強：sobbing＋streaming tears（すすり泣き）"
          />
        </div>
        <p>
          作例は、同一シード・同一キャラで段階タグだけを変えて生成した比較です。弱は{" "}
          <code>tearing up</code>、中は <code>crying</code>＋<code>tears</code>、強は{" "}
          <code>sobbing</code>＋<code>streaming tears</code> を指定しています。
        </p>
        <p>
          これに <code>tears</code>（涙）や <code>streaming tears</code>
          （流れる涙）を足すと、涙そのものの量を調整できます。感情の核は段階タグ、涙の量は追加タグ、と役割を分けると調整しやすくなります。
        </p>

        <h3 id="anger-levels">怒りの段階</h3>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">段階</th>
                <th scope="col">タグ</th>
                <th scope="col">使いどころ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>弱</td>
                <td>
                  <code>annoyed</code>（イラッとした表情）／<code>irritated</code>（いらだち）
                </td>
                <td>軽い不満、苛立ち</td>
              </tr>
              <tr>
                <td>中</td>
                <td>
                  <code>upset</code>（不機嫌）／<code>frown</code>（ムッとした表情）
                </td>
                <td>落ち込みの混ざった不機嫌、口元と眉で出す不満</td>
              </tr>
              <tr>
                <td>強</td>
                <td>
                  <code>angry</code>（怒り顔）／<code>scowl</code>（しかめっ面）
                </td>
                <td>はっきりした怒り、眉間に力を入れた強い不満</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          怒りはパーツとの相性が良い感情で、<code>v-shaped eyebrows</code>
          （つり上がった眉）、<code>clenched teeth</code>（歯を食いしばる）、
          <code>anger vein</code>
          （怒りマーク）を足すと強さと方向性を補強できます。拗ねた印象に寄せたい場合は、怒りの核ではなく{" "}
          <code>pout</code>（ふくれっ面）を核にする方が合います。
        </p>

        <h3 id="blush-levels">赤面の段階</h3>
        <p>
          <code>blush</code>（赤面）と <code>deep blush</code>
          （強い赤面）の2段階があります。赤面は感情ではなく演出なので、笑顔や恥ずかしさなど、核になる感情と組み合わせて使うのが基本です。
        </p>

        <h2 id="compound-emotions">3. 複合した感情は、専用タグ→重ねる順で試す</h2>
        <p>
          「照れているけど笑っている」「悲しいけど笑っている」のような複合した感情は、核同士を重ねる前に、
          <strong>複合専用のタグがないか探す</strong>
          のがおすすめです。表情辞書には次のような項目があります。
        </p>
        <ul>
          <li>
            <code>embarrassed smile</code>（照れ笑い）：恥ずかしさを笑顔でごまかすような表情
          </li>
          <li>
            <code>flustered</code>（あわてた照れ）：照れや動揺が混ざった、落ち着かない表情
          </li>
          <li>
            <code>tearful smile</code>（泣き笑い）：悲しさと笑顔が混ざった複雑な表情
          </li>
        </ul>

        <div className={`${styles.comparison} ${styles.threeImages}`}>
          <ArticleFigure
            name="expression-embarrassed-smile.webp"
            alt="embarrassed smileを指定した照れ笑いの作例"
            caption="embarrassed smile（照れ笑い）"
          />
          <ArticleFigure
            name="expression-flustered.webp"
            alt="flusteredを指定したあわてた照れの作例"
            caption="flustered（あわてた照れ）"
          />
          <ArticleFigure
            name="expression-tearful-smile.webp"
            alt="tearful smileを指定した泣き笑いの作例"
            caption="tearful smile（泣き笑い）"
          />
        </div>
        <p>
          作例はいずれも表情辞書のサンプルで、人物の共通条件で生成されたものです。タグはそれぞれ{" "}
          <code>embarrassed smile</code>、<code>flustered</code>、<code>tearful smile</code>{" "}
          を指定しています。
        </p>
        <p>
          専用タグで足りない部分だけ、演出を足して調整します。たとえば照れ笑いに <code>blush</code>{" "}
          を足す、泣き笑いに <code>tears</code> を足す、といった具合です。
        </p>
        <p>
          専用タグがない組み合わせの場合は、
          <strong>主役の感情を核に1つ決めて、もう一方はパーツで表現できないか</strong>
          を考えます。「怒りながら照れる」なら、核は <code>embarrassed</code> にして、眉だけ{" "}
          <code>v-shaped eyebrows</code>{" "}
          で怒りを添える、といった置き換えです。感情を両方とも核で指定するより、片方をパーツに降ろした方が競合しにくくなります。
        </p>

        <h2 id="symbol-faces">4. 記号顔・特殊な目を使うときの注意</h2>
        <p>
          表情辞書の「記号顔・特殊な目」カテゴリには、<code>:d</code>（口を開けた笑顔）、
          <code>^ ^</code>（にこにこ目）、<code>xd</code>（＞＜笑顔）、<code>heart eyes</code>
          （ハート目）、<code>@ @</code>
          （ぐるぐる記号目）のような、顔文字や記号に由来する指定が揃っています。
        </p>
        <p>
          これらは表情全体の形そのものを指定する力が強いので、
          <strong>他の表情タグと重ねると競合しやすい</strong>のが特徴です。たとえば <code>^ ^</code>{" "}
          は目を細めた形の指定なので、目の形を指定する別のタグとぶつかります。記号顔を使うときは、表情まわりの指定を記号顔1つに寄せて、他の要素（髪型・服装・構図）に指定を回すと安定しやすくなります。
        </p>
        <p>
          また、同じ「ぐるぐる」でも <code>@ @</code>（記号目）と <code>spiral eyes</code>
          （ぐるぐる目）では印象が変わります。デフォルメを強めたいなら記号寄り、通常の絵柄の中で目だけ演出したいなら通常タグ寄り、と使い分けてください。
        </p>

        <h2 id="troubleshooting">5. 表情が効かないときの直し方チェックリスト</h2>
        <p>指定した表情が出ないときは、次の順で見直すと原因を切り分けやすくなります。</p>
        <ol>
          <li>
            <strong>核が複数になっていないか</strong>
            ：感情の核は原則1つ。競合していたら、片方をパーツ指定に置き換える（3章参照）
          </li>
          <li>
            <strong>段階タグと追加タグが喧嘩していないか</strong>
            ：弱い段階のタグ（<code>tearing up</code>
            ）に強い追加指定を盛ると、中途半端になりやすい。まず段階の置き換えを試す
          </li>
          <li>
            <strong>記号顔が他と競合していないか</strong>
            ：記号顔を使うときは表情まわりの指定を減らす（4章参照）
          </li>
          <li>
            <strong>指定の順番と重み</strong>
            ：重要な指定ほど前に置く、効きが弱いタグは重み付けで少し持ち上げる、といった調整はモデル共通の基本操作として有効です
          </li>
          <li>
            <strong>顔が小さすぎないか</strong>
            ：全身構図では表情の情報量がそもそも足りません。次の6章の通り、構図を寄せるのが先の場合があります
          </li>
          <li>
            <strong>シードを固定して比較したか</strong>
            ：設定やタグを変えるときはシードを固定し、1か所ずつ変えて比べると、何が効いたか分からなくなりにくくなります
          </li>
        </ol>

        <h2 id="composition">6. 表情が弱いときは構図も見直す</h2>
        <p>
          チェックリストの5番目に関連して、表情は構図の影響を強く受けます。構図辞書には、顔の見せ方を変える項目が揃っています。
        </p>
        <ul>
          <li>
            <code>close-up shot</code>
            （クローズアップ）：顔や表情を大きく見せる寄り構図。表情を主役にしたいときの基本
          </li>
          <li>
            <code>extreme close-up</code>（超クローズアップ）：顔や目元を強く寄せる構図
          </li>
        </ul>

        <div className={styles.comparison}>
          <ArticleFigure
            name="composition-close-up-shot.webp"
            alt="close-up shotを指定したクローズアップ構図の作例"
            caption="close-up shot（クローズアップ）"
          />
          <ArticleFigure
            name="composition-full-body.webp"
            alt="全身構図の作例。顔が小さく表情の情報量が少ない"
            caption="全身構図（比較用）"
          />
        </div>
        <p>
          作例は構図辞書のサンプルです。左は <code>close-up shot</code>{" "}
          を指定したクローズアップ、右は比較用の全身構図です。
        </p>
        <p>
          「表情タグは合っているのに印象が薄い」という場合は、タグを増やす前に構図を寄せてみてください。逆に、全身で動きを見せたい絵では、表情の細部にこだわりすぎない割り切りも必要です。
        </p>
        <CompositionDictionaryLinkCard />

        <h2 id="summary">7. まとめ</h2>
        <ul>
          <li>表情は「感情の核1つ＋パーツ・演出」で組み立てる</li>
          <li>強さの調整は、タグを増やすより段階タグへの置き換えが先</li>
          <li>複合した感情は、専用タグ（照れ笑い・泣き笑いなど）を先に探す</li>
          <li>記号顔は表情まわりの指定を減らして使う</li>
          <li>
            効かないときは、競合の解消→構図の見直し→シード固定での比較、の順で切り分ける
          </li>
        </ul>
        <p>
          表情タグの一覧と見本画像は、表情プロンプト一覧にまとめています。組み合わせに迷ったら、まず辞書で段階とカテゴリを確認してみてください。
        </p>
        <ExpressionDictionaryLinkCard />
      </ArticleBody>

      <ArticleNavigation currentHref={currentHref} />
    </ContentPageShell>
  );
}
