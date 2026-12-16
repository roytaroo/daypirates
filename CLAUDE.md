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
- 展示の説明(2026-12-15): 1行目に「03 種類」と、右に1つのカプセルにまとめた「← 1/7 →」。本文13.5px・字間を詰める(palt)。ボタンは36pxの小さめの丸。前の44pxの丸ボタン3つ並びは右にはみ出して「キモい」と言われた
- 展示の説明は「種類」「← →」「本文」「リンク」だけ。番号(03)と枚数(1/7)は出さない(無駄と言われた)
- 入口の「WORKS」の巨大な文字・「Works of ROY — since 2026」・操作ヒントは削除(不要と言われた)。スマホ枠は細い黒ふち+1pxの縁+島だけ(横ボタンや輪を重ねたら「ズタズタ」と言われた)

## 2026-12-15 作り直し(参考サイト研究のあと)
- 方針: 1画面1主役、文字と飾りは最小、動きは意味のある所だけ。参考は 60fps / ui-pocket / motionsites / interfaceingame / cta.gallery
- 書体: 英字は General Sans(Fontshare `api.fontshare.com/v2/css?f[]=general-sans@400,500,600`)、和文は源ノ角ゴ(Adobe kit)→Zen Kaku。太さは500/600(和文見出し700)
- 作品一覧: 展示室と同じ暗い色(#101211)の面(明るいグレーはだいきがNG→暗くした)、作品ごとに線で区切る。アイコン56px・名前・種類・1文・主ボタン1つ(黒)+あとは文字リンク。画面は `.wk-plate`(#f7f7f5の台)に1枚ずつ、1作品内は同じ高さ(`--h`)。目次は文字だけ。点(dots)なし。VENUS PARTYは画像なし。ROYも同じ形+動画サムネ4つ
- `.wk-list` は `minmax(0,1fr)` 必須(無いと横スクロールの中身で幅が広がって崩れる)
- 展示室: 末尾の「2026-12-15 作り直し」CSSで上書き。光の一周・1文字ずつ・浮遊・地図の流れる線・四隅のカギを止めた。到着時はキャプションの0.5秒フェードだけ。主ボタン1つ、2つ目からは文字リンク。スマホは下の題名を1段上に分けた(切れ防止)
- 未: ui-pocket / gameuidatabase の中身は見られず(Googleログインは自動ブラウザとして拒否された)。環境kouryakuに変数GEとgstatic許可が残っている
- YouTubeの部屋のキャラクターのアニメ(stinger)は 902ce12 で誤って消していたので復活(到着時と画像切り替え時に再生、覆っている間に差し替え)。消さないこと
- TWITCHの部屋は粒子をやめて赤髪のROY(room-9-1.webp, logo)。Twitchアイコンではない。粒子のコードは style=particles の時だけ動くので今は止まっている
- 作品一覧の画像の後ろに台(白い背景)は置かない(だいきがNG)
- ROYは c87282d の形(大きな青い円=半円の上にキャラクター、スクロールで--pでせり上がる)。他の作品と同じ並びや角丸カードはNG
- ROYの動画サムネは4枚並べない。`media/crt.webp`(だいき提供のブラウン管、縁の赤黄のにじみを除去済み)の画面(left15.2% top14.2% w69.6% h58.6%)の中で1枚ずつ3.6秒ごとに切り替え、スワイプ可
- VENUS PARTYは作品一覧から削除
- だいきの評価: 「シンプルにしただけで独創性がない」。次はシンプルさを保ったまま、作品ごとの見せ方に独自の工夫を足すこと
- 展示室のキャプションは説明を出さない(種類・説明文・小さい←→・リンクはCSSで非表示。作品一覧がDOMから読むので消さない)。代わりに `.mg-cta` の大きいボタン1つ: 画像が複数=「次の画面へ →」、YouTube=「次の動画へ →」+グッド/バッド(`.mg-vote`、動画ごとにlocalStorage `dp-vote:<src>`)、1枚だけ=「配信を見る ↗」
- `.mg-cta` は `pointer-events:auto` が必要(展示の中は既定でクリックを通さない)
- BOWFLITのアイコンは `media/bowflit-icon.webp`(角丸の紫、2026-12-15支給)。mark-bowflit.webp は使わない
- 展示のボタンは小さめ(高さ40px、半透明の枠線)。スマホは展示を左右スワイプで次/前(`.mg-prevpage` は隠しボタン)
- 不具合修正: stinger(2.5秒)は decode 後に表示して2.7秒で消す(以前は2.51秒で途中で切れていた)。読み込みは load 後に先読み。到着時の光は paintCorridor で `arrivalLight` 中も schedule() する(以前は1コマで止まって光が出ないことがあった)
- 館内マップは縦の一覧(アイコン44px・名前・種類・現在地)。図(svg)は非表示
- 背景色は無彩色の #0b0b0d(以前の #101211 は緑がかって見えるとNG)。作品一覧も同じ
- PC(900px以上)は画面を大きく(スマホ高さ min(78vh,700px)、横長 min(62vh,560px))。マウス環境だけ右上に ← → ボタン(`.wk-nav`、端で折り返し)
- ROYのモニター: 画面は left14.4% top14% w70.4% h59%。切り替えは鶏のstinger(media/stinger.webp)で覆って1.3秒で差し替え、2.7秒で消す。3.8秒待って次へ
- stinger は `media/stinger-once.webp`(ループ回数1。元のstinger.webpは無限ループで、消す直前に2周目の鶏が出ていた)

## 入口を円のカルーセルに作り替え(2026/12)
- 館内マップと部屋を歩く仕組みはやめた。`#mg-tour`は1画面の高さ(100svh)。粒子の背景(`.mg-corridor`/`.mg-sky`)はそのまま
- `#dp-ring`: 作品アイコン5つ(BOWFLIT/FLASHPASS/まよナビ/YouTube/TWITCH=ROYの顔)を円に並べる。ドラッグで回り、慣性で正面に止まる。正面の説明は隠れている`.mg-mount`の文(`.mg-meta small`、`.mg-plate > p`)から取り、光の色は`--exhibit-light`。←→キー、横ホイールでも回る
- 正面をタップ(または「見る」)→`#dp-view`(展示)。画面はスマホ枠/画面枠、YouTubeはCRT(`crt.webp`)の中で鶏(`stinger-once.webp`、1.3秒で切替・2.7秒で消す)+グッド/バッド(`dp-vote:<src>`)、TWITCHは顔+「配信を見る」。「← 戻る」で円に戻る。スワイプ・←→で送る
- コードは`</body>`直前の最後の`<script>`、CSSは`</style>`直前の`#dp-ring`/`#dp-view`
- (12/15修正) アイコンの後ろの四角い枠をやめた(タイルの背景・`-webkit-box-reflect`・`filter`を使わない。映り込みは`.refl`の複製)。YouTubeのアイコンはROYの顔(ピンク背景の`roy-pink.webp`)。TWITCHはトップに載せない(4つ)。円の足元に粒子の軌道(`.dr-orbit`のcanvas、円と一緒に回り、正面の色に染まる)。ボタンは背景なしの文字だけ(`.dp-btn`も`.wk-link`も)
- 展示の中: YouTube以外は横スクロール(`.dv-track`、1画面1枚)+下にスクロールバー(`.dv-bar`、押す・なぞるで移動)。全部に点(`.dv-dots`)。「次の動画へ」はYouTubeだけ
- 作品一覧: スマホ画面は1画面に1枚、全部の下に点(`.wk-dots`、押せる)。「展示室で見る」は削除、フッターは「TOPへ戻る」
- (12/15) スマホと画面の枠は、だいきが生成した画像 `media/frame-phone.webp`(409x773、画面は左11.49% 上6.21% 幅76.28% 高さ87.84%)と `media/frame-monitor.webp`(足なし997x648、画面は左2.91% 上5.71% 幅94.28% 高さ82.41%)。`figure.dev`の中に`.scr`(スクショ)+`.frm`(枠)。展示と作品一覧の両方で使う。YouTubeのCRTはそのまま
- (12/15) スマホ・画面の展示は「枠は固定、中の画面だけ横に送る」(展示は`.dv-fig.dev .scr`の中に`.dv-track`、作品一覧は`.wk-shots.is-dev`の`figure.dev .scr`の中に`.wk-track`)。画像は`object-fit:contain`で切り抜かない(だいきは無理な拡大・切り抜きが嫌い)。BOWFLITの写真は`bowflit-1〜5.webp`(1600x907、モニターの画面とほぼ同じ比率。公式サイト・ユニーク・WIDOW・キャラ図鑑・バッジ)
- トップの背景は自作の銀河(`.dr-orbit`を`.mg-sticky`直下に移動、z-index 4)。元の廊下の粒子(`.mg-corridor`/`.mg-sky`/`.mg-haze`)は隠している。円を回すと渦が回り、回すほど明るく、正面の作品の色に染まる
- 読み込み画面: 暗いロゴが左から金色に満ちていき(下に細い進み具合の線)、満ちたら光が走り、ロゴがそのままトップのロゴ(`.dr-logo`)の位置へ飛んで収まる。読み込み中は`html.dp-loading`で`.dr-logo`を隠す
- 枚数は下の点(大きめ、押すとその枚へ。今の枚は横長)。右上の←→ボタンはやめた
- (12/15) 右上の「Contact」は「SNS」に変更。中身は`.dp-sns`の一覧(YouTube / X / Twitch / note / Discord / クラフターズコロニー(マイクラ配布サイト) / Mail)。リンクはすべて roy_megami。Discordは https://discord.gg/8GnWBd3QT
- (12/15) リポジトリ名を `daypirates` に変更(だいきが手で)。サイトは https://roytaroo.github.io/daypirates/
- SNSは丸いガラスの板(角30px、ぼかし)に、ブランド色の丸いアイコン付きのタイルを2列(アイコンはsimple-iconsのパス)。閉じるは丸い×
- **金・ベージュ系の色(#c9b18a / #f4ede0 など)は「変な色合い」と言われたので全部やめて、白とグレーにした。** 選択中の四角(フォーカスの枠)はキーボード操作の時だけ丸い白い輪(`html.kbd`)

## 2026-12-16 試験版(trial)の作業
- 本番は `main` の `index.html`/`media/`。**だいきの承認なしに触らない**。バックアップ: ブランチ `backup-2026-12-16`(0fcfde3ed78bb0b79dea6705b2f1819d4db825e2。タグはこの環境からpushできなかった)
- 試験版: ブランチ `trial/mobile-ui` で作り、main には `trial/` フォルダだけを入れる(`git checkout trial/mobile-ui -- trial` で main にコミット。このCLAUDE.mdの追記は trial ブランチにだけある)。URL https://roytaroo.github.io/daypirates/trial/ (noindex)。画像は `../media/` を参照、新素材は `trial/media/`
- 研究リポジトリ: roytaroo/roytaroo-daypirates-research(非公開。素材を外に出さない、外部Skillは実行しない)。研究資料より最新のサイトとだいきの指定を優先
- 第2段階(済・コミット別): hover 20個を (hover:hover) で囲む / `dp-base.js|css`=押下の沈み・正面の作品色のtheme-color・動きを減らす設定で銀河を止める / `dp-react.js|css`=BOWFLIT矢を引いて放つ(円の「見る」で正面がBOWFLIT時、作品一覧の主ボタン)・FLASHPASSのPASSの判(円のみ。作品一覧はボタンが無い)・まよナビの羊(自作SVG)・YouTubeマークが一時停止に・ROYはスクロールで傾く
- 不採用: 文字の差分切り替えと写真24px移動(今のビューアのスクロール・stingerの方が良い)、ROYのまばたき(閉じ目の絵が無い)、Twitchの反応(トップに無い)
- 次: 第3段階(ABOUT/NEWS+X/忘れ物センター/LIFTFLOW/作品詳細/CONTACT/メニュー)。素材はだいきが順次送る。届くまで「準備中」
- (12/16 夕) だいきとGPTの評価: 第2段階は本番反映しない。判・羊・一時停止マークは不採用、押し込みは採用、矢は保留。「作品名から連想した飾り」はNG。判定基準: ①消したら内容の何が失われるか ②その物体の自然な動かし方か ③誰もが通る操作の中で起きるか
- 企画書(Artifact): https://claude.ai/artifact/TvNbCRbVxVoAd1AtYgUvjE 。企画A 作品詳細「画面の中へ入る」(優先1)、B GALLERY「回して選び手に取って回す」(素材がそろってから)、C 情報ページ(作品の色+名前のラベル)。実装はだいきの決定待ち
- 本番で再現確認済みの不具合: 展示の「← 戻る」と左上の文字が重なる / 135pxを速く払うと2つ飛ぶ / 下部ジャンプリンク高さ17px / SNSのクラフターズコロニーが切れる
- 参考: Design Spells はVercelのボット確認で見られない。Inspicadoは休止中。Memorablesは説明文のみ(動画は media.memorabl.es が未許可)
