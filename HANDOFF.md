# HANDOFF matometehikaku-portal

- 静的HTML/CSS/JS、ビルド不要。Cloudflare Pages出力ディレクトリは `/`。https://matometehikaku.com/（副サイト010）

## 2026-12-12 全9サイト回遊導線＋料金比較
- 全5ページ（トップ＋about/operator/privacy/contact）に #PR直下ポータルバー（総合＋8フロア、総合現在地active、375pxは横スクロール）、下層パンくず（総合トップ＞総合ポータル＞ページ）＋ローカルナビ、下部関連フロア8件、フッター全9サイトマップ＋about/operator/privacy/contactを実装。
- トップ8カテゴリカードに price_display相当の支出規模目安・data-price-sort・data-price-band・data-cost-notesを追加し、料金安い/高い順ソートと価格帯絞り込み、カードの料金・費用注意強調、目安注記（月額制は月額、購入・工事は1回あたり）を実装。特徴3点型表示は廃止し訴求文へ差し替え。
- 個人名・住所なし、運営表記は「まとめて比較 運営事務局」。
- 2026-12-12 追補: ジャンル別料金目安レンジ比較表（料金目安＋価格帯＋cost_notes強調）と価格帯で探す導線ボタン（既存フィルタ連動）を追加し、公式確認時点（2026年12月）の目安・一例注記を明記。PCパーツの価格帯を支出規模（5万円）に合わせて mid へ是正。


## 2026-12-12 ポータル全面アップデート
- 静的HTMLのためAstro ClientRouter相当はCSS `@view-transition` で代替。横断検索サジェスト、人気タグ、更新日、3シーン、注目ピックアップ、クレカカード追加（9カテゴリ）、sticky共通ナビ、fade-upスタガー、hover浮上、CTAシマー、IntersectionObserver、カウントアップ、prefers-reduced-motion対応。

## 2026-12-12 復旧＋安全再実装
- 表示崩れのため全面アップデート（b150227〜8101cea）を撤回し、直前正常コミット 8dd95f0 の index.html/style.css/search.js へ復旧（5a08e09/0639d57/9acfe0c）。本番24042バイト・崩れ解消確認。
- 安全再実装：既存素CSS・配色維持、追記のみ。sticky共通ナビ（既存portal-bar）、3シーン別グルーピング、人気タグチップ（既存検索#q連動）、更新日表示。モーションはJS初期化後motion-ready時のみ、CSSにopacity:0なし、below-foldのみJSで一時非表示＋2.5秒フォールバック全表示、prefers-reduced-motion対応。View Transitionsは入れていない。

## 2026-12-12 ピンポイント5箇所修正
- 上部portal-bar：クレジットカードリンクへportal-bar-link付与、横スクロール（nowrap・flex none・スクロールバー非表示）で全カテゴリ遷移可。
- 重複解消：「シーンで探す」scene-gridを撤去し人気タグ＋更新日のみに整理。下部「関連フロアも比べてみる」削除。
- 全9カテゴリ統一：クレジットカード比較カード（9件目）・料金表9行目・フッターリンク追加、meta全9カテゴリ。#PR・運営表記は維持。
- スマホカード圧縮：余白・文字詰め、支出目安とCTAを横並び、重複するprice-noteはスマホ非表示。
- 料金表：table-wrap overflow-x auto、table min-width 720px、列min-width/nowrapで文字折れ回避。

## 2026-12-12 ポータル価格帯UI削除
- フロントの「価格帯で探す」ボタン群と「価格帯で絞り込む」セレクトを削除。絞り込みはジャンル・キーワード・並び替え・リセットの最小構成。search.jsのband参照とstyle.cssの.band-navも除去。カードの支出規模目安・料金表は維持。
