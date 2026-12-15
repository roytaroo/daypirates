# DAYPIRATES サイト(旧 PROJECT MEGAMI)引き継ぎメモ

**更新を報告するときは、毎回サイトのリンクを添える: https://roytaroo.github.io/project-megami/**

ユーザーは「だいき」。日本語のタメ口で、関西弁は使わない(標準語)。使用量に厳しい(大きいファイルを丸ごと読まない、画像は1回だけ確認、大きい作業の前に一言聞く)。

## ファイル
- **正本はこのリポジトリの `index.html` と `media/`**(前のセッションのscratchpadは消えている前提)。編集はここで行い、確認はPlaywright(`file://` で開く。WebGLは `--use-gl=swiftshader`)
- 本番: このリポジトリ(roytaroo/project-megami)の main を GitHub Pages で公開 → https://roytaroo.github.io/project-megami/ 。直したら main に commit・push で反映
- 中身は `index.html` 1ファイル + `media/`(旧サイトの `assets/` は使っていない)
- プレビュー用Artifact: https://claude.ai/artifact/TLqseUgAfLkhWhwWRzJ7KV(新しいmediaを足したら publish の `files` に入れる)
- 画像は WebP・長辺1200px以内(縦長スマホ画面は幅760)にそろえる。重いと遅いと言われた

## 構成
- 上: 夜の美術館(`#mg-tour`)。WebGLの粒子の通路と、CSSの3D展示
- 空の星座: `.mg-sky` canvasに `paintSky()` が描く。黄道星座7つ(展示1〜7 = いて/ふたご/おひつじ/おうし/おとめ/しし/さそり)。歩いても動かず、カメラの向きでだけ回る。目立たない背景扱い
  - 星座絵は Stellarium の modern illustrations(Johan Meuris、Free Art License)の輪郭を点にしたもの。フッターにクレジットあり
  - データを作るスクリプト: `tools/zodiac_build.py`(Stellariumの modern/index.json・illustrations と d3-celestial の stars.8.json を raw.githubusercontent.com から落として同じフォルダで実行。出力 zodiac.json を index.html の `const zodiac=` に埋める)
- 下: 作品一覧(`#works`、明るいクリーム地)。`buildWorks()` が展示DOMと `mg-library` のJSONから作る
  - 各作品の画像は横スワイプ(`.wk-track`)。1枚だけの作品は `.wk-solo`。`W` 配列の `box`/`w` で画像サイズを揃える
- フォント: Adobe Fonts のキット `zrh4yyb`(だいきのアカウント、許可ドメイン roytaroo.github.io と localhost)。roc-grotesk(500/900)・roc-grotesk-wide(900)・source-han-sans-cjk-ja(500/700/900)。CJKなのでJSの埋め込みコード(head先頭)。読み込めると `html.wf-active` が付く
  - 読めない環境(Artifactのプレビューなど)では Google Fonts の Archivo / Zen Kaku Gothic New / M PLUS 1 Code / JetBrains Mono で表示される
  - ドメインを足すときはキットの許可ドメインも足す(Adobeのツール font_update_kit)

## 決まったこと・NG
- 明朝体はNG。ボタンは箱にせず、下線つきの文字だけ。エントランスの看板・チケット・紫のAI配色はNG
- 展示の絵の上を横スワイプ = 画像送り、それ以外の場所を横スワイプ = 部屋移動
- ROYのアイコンのすぐ下の1行は削除済み

## 保留
- YouTubeのテレビ枠: だいきがChatGPTで生成する(プロンプトは会話で渡した)。届いたら、緑の画面部分の位置を測ってサムネを重ね、切り替えアニメを付ける
- Adobe Fonts の見た目はまだ本番で目視確認していない(この環境からは use.typekit.net が見られない)
- 忘れ物センターを載せるか(返事待ち)

## 2026-12-09 大幅改良(済)
- 展示キャプション(2026-12-11作り直し): **箱を使わない**。上下の帯と同じ金の細線(#c9b18a4d)の下に「02 / 07 種類 … ← 1/5 →」、説明文、リンクだけ。題名は下の帯の大きい題名と重なるので画面上は隠す(読み上げ用に残す)。生成り色のカード案は「めちゃくちゃ残念」と言われてNG
- 上の計器(ROOM/DIST/HDG)は無駄なので削除した。下の題名は1文字ずつ出る
- 作品一覧: 冒頭は作品の色で組んだ巨大「WORKS」(JSで横幅に合わせる)+行の目次。各作品は章`.wk-work`で、スクロール位置に合わせて背景が作品の色(`W`の`c/on/disc/acc`)に変わる。巨大な英字の帯が横に流れる、表紙(横長画像)は下から開く、アイコンは回るステッカー、画像はブラウザ枠/スマホ枠で高さをそろえて端から端まで横スワイプ。左下に「03 / 05 まよナビ」の固定表示`.wk-prog`
- ROY: サムネは傾いた帯で流れ続ける。フッターが青い円に隠れていたのを修正
- 全体: 読み込み画面`#dp-load`(ロゴが点で集まる+%。file://ではロゴ画像の表示に切り替わる)、「展示室で見る」で幕`.dp-wipe`。カーソルの位置に出る補助はだいきの指示で削除(付けない)
- 確認は`python3 -m http.server`で(file://だとcanvasが汚染されるため)

## 2026-12-11 展示を5部屋に・操作の変更
- 展示はBOWFLIT・FLASHPASS・まよナビ・YouTube・TWITCHの5部屋。VENUS PARTYとASTER Iは展示から削除(作品一覧には`W`に直書きのデータで残している)。部屋を増減するときは、HTMLのfigure、`mg-library`のrooms、`positions`(入口+部屋数)、`stopIcons`、`zodiac`の数をそろえる
- 画面の何も無い所をタップ/クリックすると次の展示へ(ボタン・リンク・絵・説明は除く)
- 入口の粒子のROYの顔は「邪魔」で削除。奥の巨大文字「WORKS OF ROY」は残している
- 読み込み画面は、点が集まり終わったら本物のロゴ画像に切り替える(点のままだと画質が悪く見えるため)

## 2026-12-11 夕方の作り直し
- 展示の1ページ目は額縁なしでアイコン/ロゴ(`style:"logo"`。`mg-library`の各部屋の先頭)。2ページ目からスクショ等を額縁で見せる
- TWITCHの部屋は粒子のROY(`style:"particles"`、`.mg-roy`のcanvas、最後の`<script>`)。近づくと集まり、指やマウスで粒が逃げる。入口には粒子を出さない(使い分け)
- 作品一覧は全部作り直し: 明るい背景(#f3f2f7)、作品ごとに丸みのある色の面(にじむグラデーション+光の玉がゆっくり動く=リキッド感)、アイコン+種類+名前+説明+丸いボタン、画像は高さをそろえて横スワイプ(右上の点で位置)。目次は丸いチップ。背景の色替え・巨大文字の帯・回るステッカー・左下表示・流れるサムネは全部削除
- アイコンは`flashpass-icon.webp`(ファイル名を変えるとスマホのキャッシュを避けられる)。だいきの画像は透過付き。**画像はRGBに変換せず、透過をそのまま使う**

## だいきの評価(2026-12-11)
- 「技術はあって凝ってるのに、無駄が多い。その割にディテールやUIの質が低く、一貫性がない」。足すより削る、線・文字・色をそろえる方針で直す

## 次の候補
- テレビ枠のYouTube(だいきが枠画像を作れたら)
- 本番(Adobeフォント読み込み時)の見た目確認

## 2026-12-11 夜: 操作はボタンだけに
- 展示の操作は**下のボタンだけ**(「次の展示へ」白い丸ボタン、←、画像の ← 1/5 → は丸ボタン)。画面タップで進む・スワイプ・画像タップ拡大(ルーペ)・粒子を指で触るのは全部やめた(スマホで操作しづらいと言われた)
- 画像の切り替えは `load(src)` で読み込み+デコードしてから一度に差し替え(チカチカ対策)。読み込み後の空き時間に全部屋の画像を先読み
- 道のトーチ(.mg-lamp)は削除。YouTubeの切り替えアニメ(stinger)も削除。YouTubeの1枚目はサムネ、「この動画を見る ↗」がページごとに変わる(`[data-watch]`)
- FLASHPASSの横長バナー(room-1-1)は削除。まよナビの画像は `media/mayonavi-1..6.webp`(スマホのスクショ、style:phone)
- style:phone は展示でも作品一覧でも**スマホの形の枠**に入れる
- library の各画像に `w`/`h` を入れた。作品一覧はこの比率で表示(見切れない)。最後の画像からさらにスワイプ/ドラッグで最初に戻る

## 2026-12-15
- 作品一覧からASTER Iを削除。まよナビのアイコンは `media/mayonavi-icon.webp`(透過、full:true)
- 作品一覧の横スクロールは横長バナー(style:wide)を出さない(他に画像がある時)。横長の画面(style:screen)はスマホ枠と同じ質感のモニター枠
- スマホ枠は `--pw`(枠の幅px)に比例して太さ・角丸・島・横ボタンを描く。--pw はbody末尾のJS(ResizeObserver)が実測して入れる(iPhoneのSafariでCSSだけの計算が効かず、枠が崩れた)。画像の高さは%指定にしない(Safariで下にはみ出す)。この環境にWebKitは無いのでSafariは実機でしか確認できない
