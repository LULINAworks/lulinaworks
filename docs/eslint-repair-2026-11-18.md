# LULINAworks ESLint実行環境の修復・検証

確認日: 2026-11-18（日本時間）

## 結果

`npm run lint` をESLint CLIで実行できる状態に修復した。検査は設定エラーや解析エラーを起こさずに実行され、既存コードにエラー2件・警告30件を検出したため終了コード1となる。Lint合格の状態にはまだなっていない。

アプリのソース、UI、Next.js設定、依存バージョン、package-lock.jsonは変更していない。自動修正、commit、push、Cloudflare Pagesへの公開も実施していない。

## 原因と互換性

修正前のスクリプトは `"lint": "next lint"` だった。Next.js 16ではこのサブコマンドが廃止されており、実行すると `Invalid project directory .../lint` で検査前に失敗した。リポジトリにはFlat Config、旧形式の .eslintrc、.eslintignore、package.json内のeslintConfigのいずれもなかった。

[Next.js公式のESLint設定・移行手順](https://nextjs.org/docs/app/api-reference/config/eslint)に沿って、ESLint CLIとFlat Configを使用する構成にした。

| 対象 | インストール済みバージョン | 確認内容 |
| --- | --- | --- |
| Node.js | 24.22.1 | ESLintの対応Node範囲内 |
| Next.js / eslint-config-next | 16.4.5 | バージョン一致、変更なし |
| ESLint | 9.39.4 | eslint-config-nextのpeer条件 `>=9.0.0` を満たす |
| TypeScript | 6.0.3 | パーサーの対応範囲 `>=4.8.4 <6.1.0` 内 |
| typescript-eslint / パーサー | 8.73.0 | 変更なし、実際のTS/TSX解析で互換性エラーなし |

## 修正ファイル

- `package.json`: lintスクリプトのみを `"lint": "eslint ."` に変更。
- `eslint.config.mjs`: 新規追加。ESLint 9のFlat Config形式。
- `docs/eslint-repair-2026-11-18.md`: この検証報告書。

設定は `eslint-config-next/core-web-vitals` と `eslint-config-next/typescript` をそのまま展開する。個別ルールの無効化・重大度変更は追加していない。未使用変数などがwarningになるのはNext.js提供設定の既定値によるもの。

除外対象はNext.js既定の `.next/**`、`out/**`、`build/**`、`next-env.d.ts` に加え、既存.gitignoreで対象外になっているデプロイ生成物 `.vercel/**` と素材保管用 `renewal-assets-source/**`。node_modulesと.gitはESLintの既定除外を利用する。[ESLint公式の除外設定](https://eslint.org/docs/latest/use/configure/ignore)も確認した。

ESLint APIで、app、components、data、tools/ogpのソースと next.config.ts、eslint.config.mjs が除外されないこと、および上記生成物等が除外されることを確認した。HTML・CSS・画像の検査ツールは今回追加していない。

実行方法:

```powershell
npm run lint
# 同等の直接実行
npx eslint .
# 特定ファイルを調べる場合
npx eslint app/tools/anima-prompt-template/AnimaPromptTemplateClient.tsx
```

## Lint結果と分類

合計32件（error 2、warning 30）。ルール設定・モジュール読込み・TypeScriptパーサーの失敗はなかった。以下は新たに有効化した標準ルールによって可視化された既存コードの指摘であり、アプリソースの変更によって発生したものではない。修正前にLintが正常実行されていたという意味ではない。

| 重大度 | ルール | 件数 | 分類 |
| --- | --- | --- | --- |
| error | react-hooks/set-state-in-effect | 1 | 既存のEffect内の同期的state更新 |
| error | @next/next/no-html-link-for-pages | 1 | 既存の内部リンクでのa要素使用 |
| warning | @next/next/no-img-element | 29 | 既存のimg要素に対する画像最適化の推奨 |
| warning | @typescript-eslint/no-unused-vars | 1 | 既存の未使用関数 |

### エラーの内容と修正方針

1. `app/tools/anima-prompt-template/AnimaPromptTemplateClient.tsx:403`
   - モード・人数・プリセットの変化を監視するEffect（399〜410行）で、setSinglePreset等を同期実行している。
   - 別工程で、選択イベントで関連stateを一緒に更新する設計や、stateの統合・派生値化を検討する。単にEffectやsetterを削除すると、プリセット切替や選択カテゴリのリセット動作が変わるため、現行の単数／複数・タグ／自然文・シーン切替を確認しながら対応する。
2. `components/prompt-list/PromptListPageShell.tsx:51`
   - TOPへのリンクに `<a href="/">` を使用している。
   - 別工程でnext/linkのLinkへの置換を検討する。同じパンくずの53行にも内部リンクがあるため合わせて確認する。今回のerror検出件数は51行の1件。

### 警告の内容と修正方針

- `AnimaPromptTemplateClient.tsx:93`: getCategoryが未使用。別工程で呼出しが不要であることを確認して整理する。
- img要素29件: 記事、ヘッダー・フッター、カード、辞書などに存在する。現在はStatic Exportのため、next/imageへの機械的な置換は行わない。必要なら静的配信・画像ローダー・サイズ指定・レイアウトを含む画像方針を先に確認する。警告を抑えるためのルール無効化は実施していない。

## その他の検証

| コマンド | 結果 |
| --- | --- |
| npm run lint | 検査実行完了、終了コード1（上記の既存エラー2件） |
| npx tsc --noEmit --incremental false | 成功、終了コード0 |
| npm run build | 成功、終了コード0。Next.js 16.4.5、全27件の静的生成成功 |
| npm audit --omit=dev | 脆弱性0件、終了コード0 |
| npm audit --json | 開発用picomatch由来のhigh 14件が残存、終了コード1 |
| git diff --check | 成功 |

`output: "export"` と `out` 出力を維持した。build成功はLint合格を意味しない。buildスクリプトへのLintの組込みやCI設定の変更は今回行っていない。

## picomatch

確認時のnpm最新版は4.0.7。[公式アドバイザリー GHSA-fc5q-39xc-vjpf / CVE-2026-112366](https://github.com/advisories/GHSA-fc5q-39xc-vjpf)では4.0.7以下が対象で、修正版はNoneとなっている。このため現状を維持した。

インストール済みのpicomatchは2.3.2と4.0.4。14件は関連する親パッケージへの影響を含む監査件数であり、独立した14個のCVEではない。依存更新、旧版への変更、overrides追加、npm audit fix --forceは行っていない。

## 次工程

今回の実行環境修復は完了。Lintを終了コード0にするには、別途承認された範囲で既存エラー2件を修正する必要がある。未使用関数と画像警告の整理、picomatch修正版の継続確認も保守上の検討事項。ユーザーの承認を待ち、今回の変更は未コミットのまま残す。
