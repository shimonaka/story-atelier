// 質問データベース
export const questions = [
  {
    id: 1,
    category: "name",
    text: "この子のなまえは？",
    emoji: "✨"
  },
  {
    id: 2,
    category: "name",
    text: "なんていうなまえにする？",
    emoji: "🌟"
  },
  {
    id: 3,
    category: "feeling",
    text: "どんなきもち？",
    emoji: "💭"
  },
  {
    id: 4,
    category: "feeling",
    text: "うれしい？かなしい？それとも…",
    emoji: "😊"
  },
  {
    id: 5,
    category: "feeling",
    text: "ワクワクしてる？ドキドキしてる？",
    emoji: "💓"
  },
  {
    id: 6,
    category: "action",
    text: "なにをしているところ？",
    emoji: "🎯"
  },
  {
    id: 7,
    category: "action",
    text: "これからなにをするのかな？",
    emoji: "🚀"
  },
  {
    id: 8,
    category: "action",
    text: "どこにいくところ？",
    emoji: "🗺️"
  },
  {
    id: 9,
    category: "reason",
    text: "どうしてそうなったの？",
    emoji: "🤔"
  },
  {
    id: 10,
    category: "reason",
    text: "なにがあったのかな？",
    emoji: "❓"
  },
  {
    id: 11,
    category: "place",
    text: "ここはどんなばしょ？",
    emoji: "🏠"
  },
  {
    id: 12,
    category: "place",
    text: "おそとかな？おへやのなか？",
    emoji: "🌳"
  },
  {
    id: 13,
    category: "friend",
    text: "おともだちはいるかな？",
    emoji: "👫"
  },
  {
    id: 14,
    category: "wish",
    text: "なにがほしいのかな？",
    emoji: "🎁"
  },
  {
    id: 15,
    category: "wish",
    text: "どんなゆめをみているの？",
    emoji: "💫"
  }
];

// 質問フロー（どの順番でカテゴリの質問を出すか）
export const questionFlow = [
  ["name"],
  ["feeling", "action"],
  ["reason", "place"],
  ["wish", "friend"]
];

// ランダムに質問を選ぶ
export function getRandomQuestion(category) {
  const categoryQuestions = questions.filter(q => q.category === category);
  return categoryQuestions[Math.floor(Math.random() * categoryQuestions.length)];
}

// フローに従って質問セットを取得
export function getQuestionsForPage(pageIndex = 0) {
  const flowIndex = Math.min(pageIndex, questionFlow.length - 1);
  const categories = questionFlow[flowIndex];
  return categories.map(category => getRandomQuestion(category));
}
