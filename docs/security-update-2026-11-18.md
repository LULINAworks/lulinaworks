# LULINAworks セキュリティ更新・検証記録

確認日: 2026-11-18（日本時間）

## 結果

Next.js と eslint-config-next を 16.4.3 から 16.4.5 に更新した。Next.js の11月修正に加え、監査で判明した開発用間接依存の minimatch の脆弱性を解消した。最終ビルド、型チェック、静的出力の検査、ローカル開発サーバーでの主要画面の動作確認は成功した。

`output: "export"`、ビルドコマンド `npm run build`、出力先 `out` を維持した。アプリのソース・CSS・画像・配信設定は変更していない。コミット、push、Cloudflare Pages への公開操作は行っていない。

## 実環境と更新内容

開始時の Git 作業ツリーに差分はなかった。package.json、package-lock.json、インストール済みパッケージを照合した。

| 対象 | 更新前 | 更新後 |
| --- | --- | --- |
| next | 16.4.3 | 16.4.5（完全固定） |
| eslint-config-next | 16.4.3 | 16.4.5（完全固定） |
| @next/env、@next/eslint-plugin-next、各OSの @next/swc-* | 16.4.3 | 16.4.5 |
| typescript-eslint、関連 @typescript-eslint/* | 8.59.0 | 8.73.0 |
| 上記ツリー内の minimatch | 10.2.5 | 11.0.9 |
| React / React DOM | 19.2.5 | 変更なし |
| Node.js / .node-version | 24.22.1 | 変更なし |
| sharp | 0.35.5 | 変更なし |
| source-map-js | 1.2.2 | 変更なし |
| zod | 4.6.7 | 変更なし |
| TypeScript | 6.0.3 | 変更なし |
| ESLint | 9.39.4 | 変更なし |

npm は 11.19.1。React など既存の `latest` 指定は維持し、lockfile の解決済みバージョンも維持した。

開発用の追加更新は、eslint-config-next の既存の許容範囲 `typescript-eslint: ^8.56.0` 内で実施した。このツリーに従って ignore、brace-expansion、semver も更新され、@isaacs/nonrecursive-glob-match が追加された。直接依存の追加や overrides の導入はしていない。

実行した更新コマンド:

```powershell
npm install next@16.4.5 eslint-config-next@16.4.5 --save-exact --ignore-scripts --no-audit --no-fund
npm update typescript-eslint --ignore-scripts --no-audit --no-fund
```

## Next.js の修正情報と適用条件

[公式16.4.5リリース](https://github.com/vercel/next.js/releases/tag/v16.4.5)は、2026年11月3日に次の7件の修正を公開している。依頼文の `CVE-2026-119` は途中までだったため、公式一覧全体を確認した。

| CVE / 公式アドバイザリー | 内容・必要条件 |
| --- | --- |
| [CVE-2026-119790](https://github.com/vercel/next.js/security/advisories/GHSA-mfr8-8qww-v76h) | use cache と unstable_cache の併用による root params 間の情報漏えい |
| [CVE-2026-119351](https://github.com/vercel/next.js/security/advisories/GHSA-vc7v-qv4w-wrv8) | 入れ子の use cache と遅延ストリームによるキャッシュ漏えい |
| [CVE-2026-119350](https://github.com/vercel/next.js/security/advisories/GHSA-vvgp-ww4w-46vf) | next start、Cache Components、動的パラメーター等の条件下での共有シェル汚染 |
| [CVE-2026-119349](https://github.com/vercel/next.js/security/advisories/GHSA-rhh4-g77r-r9qj) | use cache に渡すバイナリー引数によるキャッシュ共有・汚染 |
| [CVE-2026-119348](https://github.com/vercel/next.js/security/advisories/GHSA-pc58-hwjq-p385) | セルフホストの上流レスポンス転送とHTTP/1.1プロキシ等の条件下での応答混線 |
| [CVE-2026-119347](https://github.com/vercel/next.js/security/advisories/GHSA-7qx7-33qx-rqx2) | サーバー画像最適化でのSVG拒否回避 |
| [CVE-2026-119346](https://github.com/vercel/next.js/security/advisories/GHSA-f3mh-rxg3-f5g2) | Edgeルートで設定するHttpOnly Cookieの内部ヘッダー経由の露出 |

ソース検索では use cache、unstable_cache、cacheComponents、next/root-params、next/image、Edge実行指定、Cookie設定の該当利用は見つからなかった。ビルドでも全ルートが静的生成されている。ユーザー申告どおり Cloudflare Pages が `out` のみを配信する構成では、これらのリクエスト時サーバー処理は公開されないと判断する。Cloudflare管理画面の実設定は今回検査していない。

[16.4.6の公式変更内容](https://github.com/vercel/next.js/releases/tag/v16.4.6)も確認した。今回は指定されたセキュリティ修正版16.4.5を採用した。

## npm audit

| 監査対象 | 更新前 | 最終結果 |
| --- | --- | --- |
| 全依存 | 16件（high 9、moderate 7） | 14件（high 14） |
| 本番依存: npm audit --omit=dev | 更新前は個別実行せず | 0件 |
| Next.js に対する監査指摘 | あり | なし |

全依存の件数は影響を受けるパッケージ単位であり、独立したCVEの件数ではない。Next.js と [minimatch の CVE-2026-118764](https://github.com/advisories/GHSA-g3hv-75wg-m249) の指摘は解消した。minimatch は11.0.1以降が修正版。

最終的に残った14件はすべて、開発用ESLint依存ツリーの [picomatch / CVE-2026-112366](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) と、その影響を受ける親パッケージの指摘。攻撃者が指定できるglobパターンによるReDoSで、公式アドバイザリーには確認時点で修正版が掲載されていない。minimatch を除いた後も picomatch による影響が残り、親パッケージの重大度評価が high に集約されている。

この残存指摘は公開済み静的ファイルにNode.jsのESLint処理を追加するものではないが、開発・CI依存に指摘が残ることは明示する。監査が提案する eslint-config-next の旧版への変更や `npm audit fix --force` は採用していない。今後、picomatch と上流ツールの対応版を確認する必要がある。

## 検証

- `npm run build`: 最終実行で終了コード0。Next.js 16.4.5、全27件の静的生成が成功。
- `tsc --noEmit --incremental false`: 終了コード0。
- `npm ls --all --parseable`: 終了コード0。依存関係の不整合なし。
- ESLint APIによる設定読込み: core-web-vitals と TypeScript設定を読み込み、app/page.tsx に対して Next.jsルール22件、TypeScriptルール20件を解決できた。
- `git diff --check`: 成功。
- `out`: 1,443ファイル、HTML 22ページ、prerender manifest の静的ルート27件、動的ルート0件。
- HTML内のルート相対 src / href の参照先を検査し、不足するファイル・ページは0件。既存の `/articles` と `/articles/` は `_redirects` の転送対象として扱った。
- `public` の574ファイルは、`out` 内の同名ファイルとバイト単位で一致。`_redirects` も含む。
- 更新前もHTML 22ページ、出力1,443ファイルを確認。ビルドログ上のルート一覧は更新後も同じ。HTML全文や画面ピクセルの更新前後比較は行っていない。

更新前の16.4.3ビルドは静的生成後、既知脆弱性を通知する SecurityFatalError で終了コード1となった。最終ビルドでは発生していない。途中のサンドボックス内ビルドでは `.next` 内の mkdir が EPERM となったが、通常権限で同じコマンドを再実行して成功した。

### ブラウザ確認

ユーザーが起動した `http://localhost:3000` の開発サーバーで実施。Codex側から常駐サーバーは起動していない。

- ホームのヘッダー、ヒーロー画像、本文を表示し、スクリーンショットを確認。
- ホームからコンテンツ一覧へ遷移。ツールカテゴリ選択で14件から2件に絞り込まれることを確認。
- 一覧からプロンプトガイドジェネレーターへ遷移。「品質」を選択すると出力に `[品質]` が追加され、「AI発注書」選択で出力形式が変わることを確認。
- ナビゲーションから辞書一覧、髪型辞書へ遷移。ベリーショートの女性→男性切替で選択状態とサンプル画像が更新されることを確認し、スクリーンショットを保存。
- 確認終了時のブラウザログに warn / error は0件。

ブラウザ確認は開発サーバーでの代表的操作の確認であり、Cloudflare Pages上での本番動作確認ではない。全ページの個別操作、モバイル表示、クリップボードへのコピーは今回の確認対象に含めていない。

## 既存の検証上の制約

`npm run lint` は更新前から `next lint` を呼んでおり、`Invalid project directory .../lint` で失敗した。今回の依存更新ではlintスクリプトや設定を変更していない。上記の設定読込み確認は、ソース全体のlint合格を意味しない。lintを復旧する場合は、ESLint CLI用スクリプトと設定ファイルの整備が別途必要。
