import type { CardDataUpdateEntry } from './types'

// Add only reviewed, actually published updates. Do not infer historical entries.
export const CARD_DATA_UPDATE_HISTORY: readonly CardDataUpdateEntry[] = [
  {
    id: 'card-data-2026-12-17',
    publishedAt: '2026-12-17',
    cardsDataVersion:
      'sha256:72939739dcbe54f1f502ef42bf2f3c5a792a14b4d9377093bffac0ce929c07dc',
    printingsDataVersion:
      'sha256:8741548d8174e3953cd5689c00eb55ef61c62be0e580b7a83ae79bc55de69c6f',
    summary: 'グローリー・エコーのカード情報を追加しました',
    addedCards: 120,
    changedCards: 394,
    removedCards: 0,
    addedPrintings: 280,
    removedPrintings: 0,
    notes: [
      '12月18日発売のグローリー・エコーと、その他の公式カード情報の更新を反映しました。',
      '終了したセレクションカップの使用可能カード分類を外しました。',
    ],
  },
  {
    id: 'card-data-2026-10-24',
    publishedAt: '2026-10-24',
    cardsDataVersion:
      'sha256:8500a607759083a4a16220e619dae5590b674be939ec1256aad7fa14728dc599',
    printingsDataVersion:
      'sha256:e23422066c2a361c71986f165f0d76a8c5b80d0552ad03090f011668a8181a8e',
    summary: '公式カード情報を更新しました',
    addedCards: 22,
    changedCards: 14,
    removedCards: 0,
    addedPrintings: 36,
    removedPrintings: 0,
    notes: [
      '10月30日発売のスタートデッキ2商品のカード22枚を追加しました。',
      '公式カードリストの商品分類・イラストレーター・Q&A情報を更新しました。',
    ],
  },
  {
    id: 'card-data-2026-10-21',
    publishedAt: '2026-10-21',
    cardsDataVersion:
      'sha256:772677875c7f04652ff7e1a04e32866c25cddf2330e8d2722187b2bf12effeb7',
    printingsDataVersion:
      'sha256:30fcc4c9b04c011afcbba57cec4305e7601176f07aeed0d721088fa6a183f944',
    summary: '公式カード情報を更新しました',
    addedCards: 0,
    changedCards: 694,
    removedCards: 0,
    addedPrintings: 21,
    removedPrintings: 0,
    notes: [
      'エクストリーマーカップ25-26 Finalのパラレルカード21種を追加しました。',
      '公式カードリストの商品分類更新を反映しました。',
    ],
  },
  {
    id: 'card-data-2026-10-05',
    publishedAt: '2026-10-05',
    cardsDataVersion:
      'sha256:bb8cc445141984c75992408a96c06372f58826d5a5344f1a58403d627c632b8e',
    printingsDataVersion:
      'sha256:5ff6de8ecc3d565dce79bcaf33c6a14baed200a82a4ed041224819cbd3e59de4',
    summary: '公式カード情報を更新しました',
    addedCards: 6,
    changedCards: 121,
    removedCards: 0,
    addedPrintings: 146,
    removedPrintings: 0,
    notes: [
      'エールカード6枚を追加しました。',
      'セレクションカップ収録情報と公式Q&Aを更新しました。',
    ],
  },
  {
    id: 'deck-regulation-2026-09-25-selection-cup',
    publishedAt: '2026-09-25',
    summary: 'セレクションカップのデッキ構築ルールを更新しました',
    addedCards: 0,
    changedCards: 0,
    removedCards: 0,
    addedPrintings: 0,
    removedPrintings: 0,
    notes: [
      '使用可能カードを、ブースターパック バウンサーバウンド／エクストラブースター サマー・ホログラム／ブースターパック「ボリュームヴォルテックス」の3商品に収録されているカードと同じカードナンバーへ変更しました。',
      'カードプールの制限を受けるのは推しホロメンカードとメインデッキで、エールデッキは制限の対象外です。',
      '同じカードナンバーであれば、別イラストや別商品に収録されたカードも使用できます。',
      '開催期間は2026年9月19日～9月23日、2026年10月1日～10月31日です。',
      '以前のレギュレーション設定で保存したデッキは、そのままご利用いただけます。',
    ],
  },
  {
    id: 'card-data-2026-09-12-official-qa',
    publishedAt: '2026-09-12',
    cardsDataVersion:
      'sha256:75896a6a8901d8c07714a8e9ece1d718bc73daeb8569fd0f40d2287b0e3960ea',
    printingsDataVersion:
      'sha256:4b9eb6b47999b1809d07f79e484ddc777c47aab7ab62eac6182b11661d67b9a4',
    summary: 'カードデータ・公式Q&A情報を更新しました',
    addedCards: 111,
    changedCards: 411,
    removedCards: 0,
    addedPrintings: 129,
    removedPrintings: 0,
    notes: [
      '9月19日発売「ボリュームヴォルテックス」のカード111枚を追加しました。',
      'カード詳細から655件の公式Q&Aを確認できるようになりました。',
    ],
  },
  {
    id: 'card-data-2026-09-11',
    publishedAt: '2026-09-11',
    cardsDataVersion:
      'sha256:91388bb696beb83acb2371b130e07792bbfd7f743322b489b9b7345eda585ad8',
    printingsDataVersion:
      'sha256:6dc8dcce77d980ca8f6aadf885d5295f9e058f8eebfea6712eed82c5a0ca630b',
    summary: 'カード情報を修正しました',
    addedCards: 0,
    changedCards: 1,
    removedCards: 0,
    addedPrintings: 0,
    removedPrintings: 0,
    notes: ['hBP07-076のBuzz分類を修正しました。'],
  },
]

export function formatUpdateDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value)
  return match ? `${match[1]}/${match[2]}/${match[3]}` : value
}

export function latestFirst(
  entries: readonly CardDataUpdateEntry[],
): CardDataUpdateEntry[] {
  return [...entries].sort((left, right) => {
    const byDate = right.publishedAt.localeCompare(left.publishedAt, 'en')
    return byDate || right.id.localeCompare(left.id, 'en')
  })
}
