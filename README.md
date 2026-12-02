# unremoted.com

会社のサイト（https://www.unremoted.com）です。手で書いた HTML と CSS だけで、できています。
ビルドの道具（npm・Next.js・Tailwind）も、GitHub Actions も使いません。
GitHub Pages の「Deploy from a branch」で、`main` の一番上のフォルダを、そのまま出します。

## 中身

| 場所 | 内容 |
|---|---|
| `index.html`、`ai-dlc.html`、`prof.html` など | 各ページ。`prof.html` は `/prof` で開きます |
| `aws-summit-2025-report.html` と `aws-summit-2025-report/sessions/` | AWS Summit のレポート |
| `mission.html` | `/ai-dlc` へ移す小さなページ（元の `/mission` の住所を残すため） |
| `404.html` | 見つからないときのページ |
| `nekoasobi/` | アプリ「ネコあそび」のサポートとプライバシーポリシー。元の文書は別の場所（`catcha` の `docs/release/`）にあり、こちらには**写したもの**を置きます。直すときは、元を直して写してください |
| `assets/style.css` | CSS（このファイル 1 つだけ） |
| `assets/site.js` | JavaScript（暗い表示の切りかえ、スマホのメニュー、メールのコピー） |
| `assets/icons.svg` | アイコン |
| `.nojekyll` | GitHub Pages が Jekyll を動かさないための印 |

## 手元で見る

拡張子なしの住所（`/prof` など）は、GitHub Pages では `prof.html` が返ります。
手元で同じ動きにするには、フォルダを配る小さなサーバーが要ります。
`python3 -m http.server` だけでは、`/prof` が開きません（`/prof.html` なら開きます）。

## 直すときの決まり

- **リンクは相対で書く**（`prof`、`../../prof`）。`/` から始めると、github.io の確認用の住所（`/unremoted.com/` の下）で崩れます。ただし `404.html` だけは、どの深さでも開かれるので、`/` から始めています。
- **ヘッダーとフッターは、全ページに同じものを書いてあります**。メニューを変えるときは、全ページを直します。いま開いているメニューの印は、`aria-current="page"` です。
- **`aws-summit-2025-report` の下のページ**の CSS は、`assets/style.css` の後ろの「小さな部品」の部分（`mb-8`、`dark:bg-gray-800` のような名前）を使います。それ以外のページは、意味のある名前（`card-soft`、`table` など）です。
- 色は `assets/style.css` の先頭の変数にあります。暗い表示は `html.dark` で切りかわります。
