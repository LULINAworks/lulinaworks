export type DictionarySampleVariant = "female";

export type DictionarySample = {
  variant: DictionarySampleVariant;
  label: "女性";
  image: string;
};

export type ExpressionDictionaryItem = {
  id: string;
  category: string;
  categoryLabel: string;
  nameJa: string;
  prompt: string;
  memo: string[];
  samples: DictionarySample[];
};

export const expressionCategories = [
  { id: "joy", label: "喜び・笑顔" },
  { id: "anger_displeasure", label: "怒り・不満・嫌悪" },
  { id: "sadness", label: "悲しみ・涙" },
  { id: "surprise_fear", label: "驚き・恐怖" },
  { id: "embarrassment", label: "照れ・赤面" },
  { id: "worry_discomfort", label: "不安・緊張・困り" },
  { id: "neutral_tired", label: "無表情・真面目・ぼんやり" },
  { id: "symbol_expression", label: "記号顔・特殊な目" },
  { id: "mouth_tongue", label: "口元・舌" },
  { id: "expression_parts", label: "表情パーツ・演出" },
] as const;

export const expressionDictionaryItems: ExpressionDictionaryItem[] = [
  {
    id: "smile",
    category: "joy",
    categoryLabel: "喜び・笑顔",
    nameJa: "笑顔",
    prompt: "smile",
    memo: [
      "自然な笑顔を指定する基本の表情",
      "日常の会話シーンや穏やかなキャラの基本形で、最も出番の多い表情の一つ",
      "笑顔の強さまで決めたいときは、やわらかい笑顔／にっこり笑う／大きく笑うで段階を選ぶ。単独では控えめな微笑み寄りになることもある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-smile.webp",
      },
    ],
  },
  {
    id: "soft_smile",
    category: "joy",
    categoryLabel: "喜び・笑顔",
    nameJa: "やわらかい笑顔",
    prompt: "soft smile",
    memo: [
      "控えめで穏やかな笑顔を出したいときの表情",
      "優しい先輩キャラや穏やかな日常シーンに合いやすく、笑顔よりも落ち着いた印象になる",
      "口元の開きが小さい分、歯を見せる笑顔とは別物として扱うのが基本。赤面（blush）を足すと照れを含んだやさしい笑顔に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-soft-smile.webp",
      },
    ],
  },
  {
    id: "grin",
    category: "joy",
    categoryLabel: "喜び・笑顔",
    nameJa: "にっこり笑う",
    prompt: "grin",
    memo: [
      "口角を上げてはっきり笑う表情",
      "元気なキャラの挨拶や、嬉しさを前面に出したい場面で使いやすい",
      "笑顔より歯が見えやすい形になりやすい。大きく笑う（laughing）との違いは口の開きで、こちらは口を閉じ気味に保ちやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-grin.webp",
      },
    ],
  },
  {
    id: "laughing",
    category: "joy",
    categoryLabel: "喜び・笑顔",
    nameJa: "大きく笑う",
    prompt: "laughing",
    memo: [
      "口を開けて大きく笑う表情",
      "爆笑シーンや、喜びがはじける場面で映える。口を開けた笑顔（:d）と近いが、こちらは自然な笑いの形になりやすい",
      "口の開きが大きい分、歯や舌が見えやすい。照れ笑いなど他の笑顔タグと重ねると笑いの方向がぶれやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-laughing.webp",
      },
    ],
  },
  {
    id: "excited",
    category: "joy",
    categoryLabel: "喜び・笑顔",
    nameJa: "はしゃいだ表情",
    prompt: "excited",
    memo: [
      "楽しさや高揚感を出したいときの表情",
      "イベントやお祭りなど、テンションの高い場面で使いやすく、元気なキャラの表現に向く",
      "笑顔の要素と驚きの要素が混ざりやすい。落ち着いた喜びを出したいときは笑顔ややわらかい笑顔が向く",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-excited.webp",
      },
    ],
  },
  {
    id: "smirk",
    category: "joy",
    categoryLabel: "喜び・笑顔",
    nameJa: "ニヤリ",
    prompt: "smirk",
    memo: [
      "余裕やいたずらっぽさを出したいときの表情",
      "策士キャラや、いたずらを仕掛ける場面で効果的。口角の片側が上がる形になりやすい",
      "笑顔とは別系統の表情で、重ねると笑顔寄りに戻りやすい。得意げ（smug）とは余裕の出し方が近く、狙いのニュアンスで選ぶ",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-smirk.webp",
      },
    ],
  },
  {
    id: "smug",
    category: "joy",
    categoryLabel: "喜び・笑顔",
    nameJa: "得意げ",
    prompt: "smug",
    memo: [
      "自信や得意そうな印象を出したいときの表情",
      "勝負に勝った場面や、自分の計画がうまくいった場面で使いやすい",
      "ニヤリ（smirk）と近いが、こちらは満足感や自信の方が前面に出やすい。悪い笑み（evil grin）と重ねると悪役寄りに寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-smug.webp",
      },
    ],
  },
  {
    id: "evil_grin",
    category: "joy",
    categoryLabel: "喜び・笑顔",
    nameJa: "悪い笑み",
    prompt: "evil grin",
    memo: [
      "企みや悪役っぽい笑みを出したいときの表情",
      "悪役キャラや、裏のある笑みを見せたい場面で使いやすい",
      "目の印象が鋭くなりやすい。笑顔やにっこり笑うと重ねると普通の笑顔に寄ることがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-evil-grin.webp",
      },
    ],
  },
  {
    id: "angry",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "怒り顔",
    prompt: "angry",
    memo: [
      "怒りをはっきり出したいときの基本の表情",
      "怒りの場面の基本形で、感情の核として使いやすい。強さは他の怒り系タグで調整する",
      "軽い不満を出したいときはイラッとした表情（annoyed）や不機嫌（upset）の方が向く。つり上がった眉（v-shaped eyebrows）を足すと怒りの印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-angry.webp",
      },
    ],
  },
  {
    id: "annoyed",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "イラッとした表情",
    prompt: "annoyed",
    memo: [
      "軽い不満や苛立ちを出したいときの表情",
      "ささいなことに苛立つ場面や、ツンデレ系キャラの照れ隠しにも使いやすい",
      "怒り顔（angry）の弱い段階として位置づけられる。強く出すぎた場合はいらだち（irritated）との違いが薄くなることがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-annoyed.webp",
      },
    ],
  },
  {
    id: "irritated",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "いらだち",
    prompt: "irritated",
    memo: [
      "落ち着かない不快感や苛立ちを出したいときの表情",
      "イラッとした表情より一歩強く、落ち着かない不快感を出したい場面に向く",
      "怒り顔との中間の段階として使える。ふくれっ面（pout）と重ねると拗ねた印象に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-irritated.webp",
      },
    ],
  },
  {
    id: "upset",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "不機嫌",
    prompt: "upset",
    memo: [
      "怒りや落ち込みが混ざった不機嫌な表情",
      "怒りと悲しさの中間の感情で、ショックを受けた後の場面などにも使いやすい",
      "怒り顔より柔らかく、悲しい顔（sad）よりは苛立ちが強い。どちらかに寄せたいときは怒り顔や悲しい顔と使い分ける",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-upset.webp",
      },
    ],
  },
  {
    id: "frown",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "ムッとした表情",
    prompt: "frown",
    memo: [
      "口元や眉で不満を出したいときの表情",
      "口角を下げて不満を示す形で、黙ったままの不機嫌さを出したいときに使いやすい",
      "眉の印象が強く出やすい。しかめっ面（scowl）より弱い段階で、つり上がった眉を足すと怒り寄りに寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-frown.webp",
      },
    ],
  },
  {
    id: "scowl",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "しかめっ面",
    prompt: "scowl",
    memo: [
      "眉間に力を入れた強い不満や怒りの表情",
      "怒りの強い段階で、眉間にしわを寄せた形になりやすい",
      "ムッとした表情（frown）より強い怒りとして使える。口元が閉じ気味になりやすいので、叫ぶ（shouting）と重ねると口の開きで競合しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-scowl.webp",
      },
    ],
  },
  {
    id: "pout",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "ふくれっ面",
    prompt: "pout",
    memo: [
      "頬や口元で拗ねた印象を出したいときの表情",
      "拗ねた子供キャラや、甘えたい場面で使いやすい。ほっぺを膨らませる（puffed cheeks）と近いが、こちらは口元の形が主役になりやすい",
      "怒り系タグと重ねると不機嫌寄りになりやすい。単独では可愛らしい拗ねの印象が出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-pout.webp",
      },
    ],
  },
  {
    id: "clenched_teeth",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "歯を食いしばる",
    prompt: "clenched teeth",
    memo: [
      "怒りや我慢を歯を食いしばって出す表情",
      "怒りを堪える場面や、悔しさを噛みしめる場面で使いやすい",
      "歯の描写が出にくいことがある。怒り顔（angry）や決意した表情（determined）と組み合わせると感情の方向が定まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-clenched-teeth.webp",
      },
    ],
  },
  {
    id: "shouting",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "叫ぶ",
    prompt: "shouting",
    memo: [
      "声を荒げるような強い感情を出す表情",
      "怒鳴る場面や、声を出して訴える場面で使いやすい。口を大きく開けた形になりやすい",
      "悲鳴顔（screaming face）と近いが、こちらは怒り寄りの叫びになりやすい。叫びの種類は感情タグと組み合わせて決める",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-shouting.webp",
      },
    ],
  },
  {
    id: "disgust",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "嫌悪感",
    prompt: "disgust",
    memo: [
      "不快感や拒否感を出したいときの表情",
      "汚いものや嫌なものを見た場面で使いやすい。鼻にしわが寄る形になりやすい",
      "怒り顔とは別の感情で、軽蔑（disdain）よりは身体的な不快感が強い。拒否のニュアンスを出したいときに選ぶ",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-disgust.webp",
      },
    ],
  },
  {
    id: "disdain",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "軽蔑",
    prompt: "disdain",
    memo: [
      "相手を見下すような冷たい表情",
      "高慢なキャラや、相手を軽く見る場面で使いやすい",
      "嫌悪感（disgust）より冷静で、感情の温度が低い。得意げ（smug）と重ねると見下した余裕のある印象に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-disdain.webp",
      },
    ],
  },
  {
    id: "v_shaped_eyebrows",
    category: "anger_displeasure",
    categoryLabel: "怒り・不満・嫌悪",
    nameJa: "つり上がった眉",
    prompt: "v-shaped eyebrows",
    memo: [
      "怒りや真剣さを眉の形で強める指定",
      "怒り系・真剣系の表情に足す補助タグで、眉の形だけで感情を強められる",
      "単独では表情全体までは決まらない。怒り顔（angry）や真面目な表情（serious）と組み合わせるのが基本",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-v-shaped-eyebrows.webp",
      },
    ],
  },
  {
    id: "sad",
    category: "sadness",
    categoryLabel: "悲しみ・涙",
    nameJa: "悲しい顔",
    prompt: "sad",
    memo: [
      "悲しさを出したいときの基本の表情",
      "悲しみの場面の基本形で、涙を出す前の段階としても使いやすい",
      "強さは涙系のタグで調整する。涙ぐむ（tearing up）や泣き（crying）と組み合わせると涙の段階がはっきりしやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-sad.webp",
      },
    ],
  },
  {
    id: "tearing_up",
    category: "sadness",
    categoryLabel: "悲しみ・涙",
    nameJa: "涙ぐむ",
    prompt: "tearing up",
    memo: [
      "泣く前の涙がにじむ表情",
      "泣きの弱い段階で、目に涙がにじむ形になりやすい。感動シーンにも使いやすい",
      "涙（tears）を足すと涙の量が増えやすい。泣き（crying）より控えめで、我慢している印象を出したいときに選ぶ",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-tearing-up.webp",
      },
    ],
  },
  {
    id: "tears",
    category: "sadness",
    categoryLabel: "悲しみ・涙",
    nameJa: "涙",
    prompt: "tears",
    memo: [
      "表情に涙を加えたいときの指定",
      "涙の有無を足す補助タグで、他の表情に涙を加えたいときに使う",
      "単独では表情の方向が決まらない。悲しい顔（sad）や涙ぐむ（tearing up）と組み合わせるのが基本で、流れる涙（streaming tears）との違いは量の多さ",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-tears.webp",
      },
    ],
  },
  {
    id: "streaming_tears",
    category: "sadness",
    categoryLabel: "悲しみ・涙",
    nameJa: "流れる涙",
    prompt: "streaming tears",
    memo: [
      "涙が流れている状態を強めたいときの指定",
      "頬を涙が流れる形で、泣きの強さを上げたいときに使う補助タグ",
      "涙（tears）より量が多く、すすり泣き（sobbing）と組み合わせると激しい泣き方に寄りやすい。笑顔と重ねると泣き笑いの方向に寄ることもある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-streaming-tears.webp",
      },
    ],
  },
  {
    id: "crying",
    category: "sadness",
    categoryLabel: "悲しみ・涙",
    nameJa: "泣き",
    prompt: "crying",
    memo: [
      "涙を流して泣いている表情",
      "泣きの中間の段階で、涙を流しながら泣く形になりやすい",
      "涙ぐむ（tearing up）より強く、すすり泣き（sobbing）よりは声を抑えた印象が弱い。泣き笑い（tearful smile）と重ねると複雑な感情に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-crying.webp",
      },
    ],
  },
  {
    id: "sobbing",
    category: "sadness",
    categoryLabel: "悲しみ・涙",
    nameJa: "すすり泣き",
    prompt: "sobbing",
    memo: [
      "声を抑えて泣いている印象の表情",
      "泣きの強い段階で、声を抑えて泣く形になりやすい",
      "泣き（crying）より感情が溢れた印象になる。流れる涙（streaming tears）を足すと涙の量がさらに増えやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-sobbing.webp",
      },
    ],
  },
  {
    id: "tearful_smile",
    category: "sadness",
    categoryLabel: "悲しみ・涙",
    nameJa: "泣き笑い",
    prompt: "tearful smile",
    memo: [
      "悲しさと笑顔が混ざった複雑な表情",
      "悲しみと喜びが混ざる場面で、複雑な感情を一度に出したいときに使いやすい",
      "笑顔と泣きの両方の要素を持つため、どちらかに寄りやすい。笑顔を強くしたい場合は笑顔（smile）と組み合わせるが、悲しさが弱まることがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-tearful-smile.webp",
      },
    ],
  },
  {
    id: "surprised",
    category: "surprise_fear",
    categoryLabel: "驚き・恐怖",
    nameJa: "驚いた顔",
    prompt: "surprised",
    memo: [
      "驚きを出したいときの基本の表情",
      "驚きの場面の基本形で、目と口が開いた形になりやすい",
      "怖がる表情（scared）との違いは恐怖の有無で、こちらは純粋な驚き寄り。目を見開く（wide eyed）を足すと驚きが強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-surprised.webp",
      },
    ],
  },
  {
    id: "wide_eyed",
    category: "surprise_fear",
    categoryLabel: "驚き・恐怖",
    nameJa: "目を見開く",
    prompt: "wide eyed",
    memo: [
      "驚きや緊張を目の開きで強める指定",
      "目の開きで驚きや緊張を強める補助タグ",
      "単独では表情全体までは決まらない。驚いた顔（surprised）や怖がる表情（scared）と組み合わせるのが基本",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-wide-eyed.webp",
      },
    ],
  },
  {
    id: "scared",
    category: "surprise_fear",
    categoryLabel: "驚き・恐怖",
    nameJa: "怖がる表情",
    prompt: "scared",
    memo: [
      "不安や恐怖を感じている表情",
      "恐怖の弱い段階で、怯えた印象を出したいときに使いやすい",
      "驚いた顔（surprised）より恐怖が強く、おびえた表情（frightened）よりは軽い。冷や汗（cold sweat）を足すと不安が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-scared.webp",
      },
    ],
  },
  {
    id: "frightened",
    category: "surprise_fear",
    categoryLabel: "驚き・恐怖",
    nameJa: "おびえた表情",
    prompt: "frightened",
    memo: [
      "怖さに反応して身構えるような表情",
      "恐怖の中間の段階で、身構えた印象を出したいときに使いやすい",
      "怖がる表情（scared）より強く、恐怖にひきつった表情（horrified）よりは軽い。パニック顔（panicking）と重ねると混乱が加わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-frightened.webp",
      },
    ],
  },
  {
    id: "horrified",
    category: "surprise_fear",
    categoryLabel: "驚き・恐怖",
    nameJa: "恐怖にひきつった表情",
    prompt: "horrified",
    memo: [
      "強い恐怖やショックを出したいときの表情",
      "恐怖の強い段階で、ショックを受けたような表情になりやすい",
      "おびえた表情（frightened）より強い恐怖として使える。口が開きやすいので、悲鳴顔（screaming face）と近い形になることがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-horrified.webp",
      },
    ],
  },
  {
    id: "panicking",
    category: "surprise_fear",
    categoryLabel: "驚き・恐怖",
    nameJa: "パニック顔",
    prompt: "panicking",
    memo: [
      "慌てた恐怖や混乱を出したいときの表情",
      "恐怖に混乱が混ざった場面で、慌てた印象を出したいときに使いやすい",
      "怖がる表情（scared）やおびえた表情（frightened）に混乱の要素を足した形になりやすい。汗マーク（sweatdrop）と組み合わせると焦りが強調されやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-panicking.webp",
      },
    ],
  },
  {
    id: "screaming",
    category: "surprise_fear",
    categoryLabel: "驚き・恐怖",
    nameJa: "悲鳴顔",
    prompt: "screaming face",
    memo: [
      "恐怖や驚きで叫ぶような表情",
      "恐怖や驚きで叫ぶ場面で、口を大きく開けた形になりやすい",
      "叫ぶ（shouting）と近いが、こちらは恐怖・驚き寄りの叫びになりやすい。恐怖にひきつった表情（horrified）と組み合わせるとショックの強さが増しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-screaming.webp",
      },
    ],
  },
  {
    id: "blush",
    category: "embarrassment",
    categoryLabel: "照れ・赤面",
    nameJa: "赤面",
    prompt: "blush",
    memo: [
      "頬を赤らめた表情にしたいときの指定",
      "頬の赤みで照れや好意を足す補助タグで、多くの表情に重ねられる",
      "赤面の強さまで決めたいときは強い赤面（deep blush）で段階を選ぶ。恥ずかしそう（embarrassed）と組み合わせると照れの印象がはっきりしやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-blush.webp",
      },
    ],
  },
  {
    id: "deep_blush",
    category: "embarrassment",
    categoryLabel: "照れ・赤面",
    nameJa: "強い赤面",
    prompt: "deep blush",
    memo: [
      "赤面をより強く出したいときの指定",
      "赤面の強い段階で、頬から耳まで赤くなるような形になりやすい",
      "赤面（blush）より強い照れとして使える。照れ笑い（embarrassed smile）と組み合わせると、照れながら笑う印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-deep-blush.webp",
      },
    ],
  },
  {
    id: "embarrassed",
    category: "embarrassment",
    categoryLabel: "照れ・赤面",
    nameJa: "恥ずかしそう",
    prompt: "embarrassed",
    memo: [
      "恥ずかしさや気まずさを出したいときの表情",
      "恥ずかしさの基本形で、気まずい場面や照れの場面に使いやすい",
      "赤面（blush）を足すと照れがはっきりしやすい。照れ笑い（embarrassed smile）との違いは笑顔の有無で、こちらは笑顔を含まない形になりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-embarrassed.webp",
      },
    ],
  },
  {
    id: "shy",
    category: "embarrassment",
    categoryLabel: "照れ・赤面",
    nameJa: "控えめな表情",
    prompt: "shy",
    memo: [
      "控えめな雰囲気やおずおずした印象の表情",
      "内気なキャラや、初対面で緊張している場面に使いやすい",
      "恥ずかしそう（embarrassed）より控えめで、赤面が弱い形になりやすい。目線が下がりやすいので、視線の指定と合わせると印象が定まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-shy.webp",
      },
    ],
  },
  {
    id: "embarrassed_smile",
    category: "embarrassment",
    categoryLabel: "照れ・赤面",
    nameJa: "照れ笑い",
    prompt: "embarrassed smile",
    memo: [
      "恥ずかしさを笑顔でごまかすような表情",
      "照れと笑顔が混ざる場面で、複雑な感情を一度に出したいときに使いやすい",
      "笑顔と恥ずかしさの両方の要素を持つため、どちらかに寄りやすい。強い赤面（deep blush）を足すと照れが強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-embarrassed-smile.webp",
      },
    ],
  },
  {
    id: "flustered",
    category: "embarrassment",
    categoryLabel: "照れ・赤面",
    nameJa: "あわてた照れ",
    prompt: "flustered",
    memo: [
      "照れや動揺が混ざった落ち着かない表情",
      "照れに動揺が混ざった場面で、落ち着かない印象を出したいときに使いやすい",
      "恥ずかしそう（embarrassed）より慌てた印象が強い。パニック顔（panicking）と重ねると混乱寄りになることがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-flustered.webp",
      },
    ],
  },
  {
    id: "worried",
    category: "worry_discomfort",
    categoryLabel: "不安・緊張・困り",
    nameJa: "心配",
    prompt: "worried",
    memo: [
      "不安や心配を感じている表情",
      "誰かを案じる場面や、先行きが不安な場面に使いやすい",
      "緊張（nervous）より落ち着いた不安として使える。悲しい顔（sad）との違いは感情の方向で、こちらは相手や状況への心配寄り",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-worried.webp",
      },
    ],
  },
  {
    id: "nervous",
    category: "worry_discomfort",
    categoryLabel: "不安・緊張・困り",
    nameJa: "緊張",
    prompt: "nervous",
    memo: [
      "緊張や落ち着かなさを出したいときの表情",
      "本番前や初対面など、緊張している場面に使いやすい",
      "心配（worried）より身体的な落ち着かなさが強い。汗マーク（sweatdrop）や冷や汗（cold sweat）と組み合わせると緊張感が増しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-nervous.webp",
      },
    ],
  },
  {
    id: "sweatdrop",
    category: "worry_discomfort",
    categoryLabel: "不安・緊張・困り",
    nameJa: "汗マーク",
    prompt: "sweatdrop",
    memo: [
      "困りや気まずさを記号的に出したいときの指定",
      "頭の横に汗のしずくを出す記号的な演出で、困りや気まずさを強調できる",
      "単独では表情全体までは決まらない。困惑（confused）や緊張（nervous）と組み合わせるのが基本。冷や汗（cold sweat）とは汗の出方が違う",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-sweatdrop.webp",
      },
    ],
  },
  {
    id: "cold_sweat",
    category: "worry_discomfort",
    categoryLabel: "不安・緊張・困り",
    nameJa: "冷や汗",
    prompt: "cold sweat",
    memo: [
      "焦りや不安を汗で強調したいときの指定",
      "焦りや不安を汗で強調する演出で、緊張感のある場面に使いやすい",
      "汗マーク（sweatdrop）より汗の量が多く、切迫感が出やすい。怖がる表情（scared）と組み合わせると恐怖の印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-cold-sweat.webp",
      },
    ],
  },
  {
    id: "confused",
    category: "worry_discomfort",
    categoryLabel: "不安・緊張・困り",
    nameJa: "困惑",
    prompt: "confused",
    memo: [
      "状況が分からず戸惑っている表情",
      "意味が分からない場面や、予想外の出来事に戸惑う場面に使いやすい",
      "眉が寄りやすい形になりやすい。顔をしかめる（wince）と近いが、こちらは痛みより戸惑い寄り",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-confused.webp",
      },
    ],
  },
  {
    id: "wince",
    category: "worry_discomfort",
    categoryLabel: "不安・緊張・困り",
    nameJa: "顔をしかめる",
    prompt: "wince",
    memo: [
      "痛みや気まずさで顔をしかめる表情",
      "痛みや気まずさで顔をしかめる場面に使いやすい",
      "困惑（confused）より身体的な反応が強い。しかめっ面（scowl）との違いは怒りの有無で、こちらは痛みや気まずさ寄り",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-wince.webp",
      },
    ],
  },
  {
    id: "sigh",
    category: "worry_discomfort",
    categoryLabel: "不安・緊張・困り",
    nameJa: "ため息",
    prompt: "sigh",
    memo: [
      "疲れやあきらめを含んだ落ち着かない表情",
      "疲れた場面や、あきらめを含んだ場面に使いやすい",
      "ため息の動作自体は出にくいことがある。疲れや気だるさを出したいときは眠そうな表情（sleepy）と組み合わせると印象が定まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-sigh.webp",
      },
    ],
  },
  {
    id: "forced_smile",
    category: "worry_discomfort",
    categoryLabel: "不安・緊張・困り",
    nameJa: "作り笑い",
    prompt: "forced smile",
    memo: [
      "無理に笑っているようなぎこちない表情",
      "無理に笑っている場面や、ぎこちない社交的な場面に使いやすい",
      "笑顔（smile）と比べると目元が笑っていない形になりやすい。恥ずかしそう（embarrassed）と重ねると気まずさが増しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-forced-smile.webp",
      },
    ],
  },
  {
    id: "neutral",
    category: "neutral_tired",
    categoryLabel: "無表情・真面目・ぼんやり",
    nameJa: "普通の表情",
    prompt: "neutral",
    memo: [
      "感情を強く出さない自然な表情",
      "感情を抑えた自然な顔で、キャラ紹介や立ち絵の基本形として使いやすい",
      "無表情（expressionless）より感情が残る形になりやすい。強い感情を出したいときは他の表情タグに置き換える",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-neutral.webp",
      },
    ],
  },
  {
    id: "expressionless",
    category: "neutral_tired",
    categoryLabel: "無表情・真面目・ぼんやり",
    nameJa: "無表情",
    prompt: "expressionless",
    memo: [
      "感情を抑えた無表情を出したいときの表情",
      "感情を出さないクールなキャラや、淡々とした場面に使いやすい",
      "普通の表情（neutral）より感情が薄い形になりやすい。感情の薄い表情（blank expression）との違いはぼんやり感の有無",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-expressionless.webp",
      },
    ],
  },
  {
    id: "blank_expression",
    category: "neutral_tired",
    categoryLabel: "無表情・真面目・ぼんやり",
    nameJa: "感情の薄い表情",
    prompt: "blank expression",
    memo: [
      "反応が薄くぼんやりした印象の表情",
      "反応が薄いキャラや、ぼんやりした場面に使いやすい",
      "無表情（expressionless）よりぼんやり感が強い。ぼんやり見つめる（blank stare）と組み合わせると視線の焦点も外れやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-blank-expression.webp",
      },
    ],
  },
  {
    id: "blank_stare",
    category: "neutral_tired",
    categoryLabel: "無表情・真面目・ぼんやり",
    nameJa: "ぼんやり見つめる",
    prompt: "blank stare",
    memo: [
      "焦点が合わないように見つめる表情",
      "ぼんやりと一点を見つめる場面に使いやすい。視線の焦点が外れた形になりやすい",
      "感情の薄い表情（blank expression）と組み合わせるとぼんやり感が強まりやすい。虚ろな目（empty eyes）とは目の印象の違いで選ぶ",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-blank-stare.webp",
      },
    ],
  },
  {
    id: "empty_eyes",
    category: "neutral_tired",
    categoryLabel: "無表情・真面目・ぼんやり",
    nameJa: "虚ろな目",
    prompt: "empty eyes",
    memo: [
      "感情の抜けた目元にしたいときの指定",
      "感情の抜けた目元で、放心した印象を出したいときに使う補助タグ",
      "単独では表情全体までは決まらない。感情の薄い表情（blank expression）や生気のない目（dead eyes）と組み合わせるのが基本",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-empty-eyes.webp",
      },
    ],
  },
  {
    id: "dead_eyes",
    category: "neutral_tired",
    categoryLabel: "無表情・真面目・ぼんやり",
    nameJa: "生気のない目",
    prompt: "dead eyes",
    memo: [
      "生気のない暗い目元を出したいときの指定",
      "生気のない暗い目元で、闇を抱えたキャラや、疲れ切った場面に使いやすい",
      "虚ろな目（empty eyes）より暗さが強い。無表情（expressionless）と組み合わせると感情の抜けた印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-dead-eyes.webp",
      },
    ],
  },
  {
    id: "serious",
    category: "neutral_tired",
    categoryLabel: "無表情・真面目・ぼんやり",
    nameJa: "真面目な表情",
    prompt: "serious",
    memo: [
      "落ち着いた真剣さを出したいときの表情",
      "真剣な場面や、落ち着いた大人のキャラに使いやすい",
      "決意した表情（determined）より感情の温度が低く、日常の真剣さとして使える。つり上がった眉（v-shaped eyebrows）を足すと真剣さが強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-serious.webp",
      },
    ],
  },
  {
    id: "determined",
    category: "neutral_tired",
    categoryLabel: "無表情・真面目・ぼんやり",
    nameJa: "決意した表情",
    prompt: "determined",
    memo: [
      "意志の強さや覚悟を出したいときの表情",
      "覚悟を決めた場面や、戦いに臨む場面で使いやすい",
      "真面目な表情（serious）より意志の強さが前面に出やすい。歯を食いしばる（clenched teeth）と組み合わせると覚悟の印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-determined.webp",
      },
    ],
  },
  {
    id: "sleepy",
    category: "neutral_tired",
    categoryLabel: "無表情・真面目・ぼんやり",
    nameJa: "眠そうな表情",
    prompt: "sleepy",
    memo: [
      "眠気や気だるさを出したいときの表情",
      "寝起きや、気だるい場面に使いやすい。目が半開きの形になりやすい",
      "ため息（sigh）と組み合わせると疲れや気だるさが増しやすい。眠気の強さはモデルの出方に左右されやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-sleepy.webp",
      },
    ],
  },
  {
    id: "colon_d",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "口を開けた笑顔",
    prompt: ":d",
    memo: [
      "大きく口を開けた笑顔を出したいときの表情",
      "口を大きく開けた笑顔で、明るく元気なキャラに使いやすい",
      "大きく笑う（laughing）と近いが、こちらは記号顔としてのデフォルメが強い。顔文字風の表現として扱うのが基本",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-colon-d.webp",
      },
    ],
  },
  {
    id: "greater_less",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "＞＜顔",
    prompt: "> <",
    memo: [
      "ぎゅっと目を閉じた記号風の表情",
      "目をぎゅっと閉じた形で、照れや笑い、痛みなど幅広い場面の記号として使える",
      "記号顔は顔全体のデフォルメが強く出ることがある。＞＜笑顔（xd）との違いは笑顔の要素の有無",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-greater-less.webp",
      },
    ],
  },
  {
    id: "xd",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "＞＜笑顔",
    prompt: "xd",
    memo: [
      "＞＜顔に笑顔の印象を加えた表情",
      "＞＜顔に笑顔を加えた形で、楽しそうな場面に使いやすい",
      "＞＜顔（> <）より笑顔の印象が強い。記号顔のため、自然な笑顔とは別物として扱うのが基本",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-xd.webp",
      },
    ],
  },
  {
    id: "caret_caret",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "にこにこ目",
    prompt: "^ ^",
    memo: [
      "目を細めたにこにこした表情",
      "目を細めたにこにこした形で、穏やかな笑顔の記号として使いやすい",
      "にこにこ顔（^o^）との違いは口の開きで、こちらは口を閉じ気味に保ちやすい。やわらかい笑顔（soft smile）と組み合わせると自然な笑顔寄りになることがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-caret-caret.webp",
      },
    ],
  },
  {
    id: "caret_o_caret",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "にこにこ顔",
    prompt: "^o^",
    memo: [
      "口を開けた明るい顔文字風の表情",
      "口を開けた明るい顔文字風の表情で、元気な笑顔の記号として使いやすい",
      "にこにこ目（^ ^）より口の開きが大きい。口を開けた笑顔（:d）と近いが、こちらは目の形がにこにこ寄り",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-caret-o-caret.webp",
      },
    ],
  },
  {
    id: "x3",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "猫口っぽい笑顔",
    prompt: ":3",
    memo: [
      "猫口風のかわいい笑顔を出したいときの表情",
      "猫口風の笑顔で、可愛さを強調したいときに使いやすい",
      "猫口（cat mouth）と組み合わせると口元の猫っぽさが強まりやすい。記号顔のため、自然な笑顔とは別物として扱うのが基本",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-x3.webp",
      },
    ],
  },
  {
    id: "equal_equal",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "==目",
    prompt: "= =",
    memo: [
      "目を横線に閉じた、力の抜けた印象の記号顔",
      "眠そうな脱力感や、呆れ・無関心な場面に使いやすい。モデルによっては普通の閉じ目として出ることもある",
      "目が線になるため、他の目の指定とは競合しやすい。単独で使うのが基本",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-equal-equal.webp",
      },
    ],
  },
  {
    id: "x_x",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "xx顔",
    prompt: "x x",
    memo: [
      "ぐったりしたり倒れたような記号顔の表情",
      "ぐったりした印象や、倒れたような記号顔で、疲れ切った場面や気絶した場面に使いやすい",
      "目がバツ印になるため、他の目の指定とは競合しやすい。眠そうな表情（sleepy）とは別系統の表現",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-x-x.webp",
      },
    ],
  },
  {
    id: "o_o",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "丸目",
    prompt: "o o",
    memo: [
      "目を丸くした記号風の驚き表情",
      "目を丸くした記号風の驚きで、驚きの場面のデフォルメとして使いやすい",
      "驚いた顔（surprised）より記号寄りの表現。目を見開く（wide eyed）とは目の形の違いで選ぶ",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-o-o.webp",
      },
    ],
  },
  {
    id: "at_at",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "ぐるぐる記号目",
    prompt: "@ @",
    memo: [
      "混乱や目が回る印象を出したいときの指定",
      "目が回るような記号で、混乱した場面に使いやすい",
      "ぐるぐる目（spiral eyes）と近いが、こちらは記号（@ @）としての表現。混乱の強さは他の表情タグと組み合わせて調整する",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-at-at.webp",
      },
    ],
  },
  {
    id: "spiral_eyes",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "ぐるぐる目",
    prompt: "spiral eyes",
    memo: [
      "混乱や気絶気味の印象を目で出す指定",
      "渦巻き状の目で、混乱や気絶気味の印象を出したいときに使いやすい",
      "ぐるぐる記号目（@ @）と近いが、こちらは渦巻きの目の表現。パニック顔（panicking）と組み合わせると混乱が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-spiral-eyes.webp",
      },
    ],
  },
  {
    id: "plus_plus",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "十字目",
    prompt: "+ +",
    memo: [
      "記号的な目元でデフォルメ感を強める指定",
      "十字の目でデフォルメ感を強める記号で、個性的な表現に使いやすい",
      "目が十字になるため、他の目の指定とは競合しやすい。単独で使うのが基本",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-plus-plus.webp",
      },
    ],
  },
  {
    id: "heart_eyes",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "ハート目",
    prompt: "heart eyes",
    memo: [
      "好意や夢中な印象を目で強める指定",
      "ハートの目で好意や夢中さを出す記号で、恋した場面や推しを前にした場面に使いやすい",
      "赤面（blush）と組み合わせると好意の印象が強まりやすい。目がハートになるため、他の目の指定とは競合しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-heart-eyes.webp",
      },
    ],
  },
  {
    id: "starry_eyes",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "星目",
    prompt: "starry eyes",
    memo: [
      "憧れや期待感を目で強める指定",
      "星の目で憧れや期待感を出す記号で、憧れの人や物を見た場面に使いやすい",
      "きらきら目（sparkling eyes）と近いが、こちらは星形の目の表現。はしゃいだ表情（excited）と組み合わせると高揚感が増しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-starry-eyes.webp",
      },
    ],
  },
  {
    id: "sparkling_eyes",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "きらきら目",
    prompt: "sparkling eyes",
    memo: [
      "目を輝かせた期待感を出す指定",
      "目を輝かせた期待感で、憧れやワクワクした場面に使いやすい",
      "星目（starry eyes）と近いが、こちらは輝きの表現。笑顔（smile）と組み合わせると明るい期待感が出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-sparkling-eyes.webp",
      },
    ],
  },
  {
    id: "sanpaku",
    category: "symbol_expression",
    categoryLabel: "記号顔・特殊な目",
    nameJa: "三白眼",
    prompt: "sanpaku",
    memo: [
      "白目部分を強調した独特な目元の指定",
      "白目を強調した独特な目元で、鋭い印象や個性的な目元を出したいときに使いやすい",
      "目元の印象が強く出るため、他の目の指定とは競合しやすい。真面目な表情（serious）や怒り顔（angry）と組み合わせると鋭さが増しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-sanpaku.webp",
      },
    ],
  },
  {
    id: "cat_mouth",
    category: "mouth_tongue",
    categoryLabel: "口元・舌",
    nameJa: "猫口",
    prompt: "cat mouth",
    memo: [
      "猫のような口元にしたいときの指定",
      "猫のような口元で、可愛さを足したいときに使う補助タグ",
      "W字口（w shaped mouth）と近いが、こちらは猫口としての表現。笑顔（smile）と組み合わせると可愛い笑顔に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-cat-mouth.webp",
      },
    ],
  },
  {
    id: "w_shaped_mouth",
    category: "mouth_tongue",
    categoryLabel: "口元・舌",
    nameJa: "W字口",
    prompt: "w shaped mouth",
    memo: [
      "W字の口元でかわいさを出したいときの指定",
      "W字の口元で可愛さを出す記号で、笑顔の口元として使いやすい",
      "猫口（cat mouth）と近いが、こちらはW字の口元の表現。にこにこ目（^ ^）と組み合わせると顔文字風の笑顔に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-w-shaped-mouth.webp",
      },
    ],
  },
  {
    id: "triangle_mouth",
    category: "mouth_tongue",
    categoryLabel: "口元・舌",
    nameJa: "三角口",
    prompt: "triangle mouth",
    memo: [
      "三角形の口元でデフォルメ感を出す指定",
      "三角形の口元でデフォルメ感を出す記号で、個性的な口元に使いやすい",
      "口の形が三角になるため、他の口元の指定とは競合しやすい。単独で使うのが基本",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-triangle-mouth.webp",
      },
    ],
  },
  {
    id: "o_shaped_mouth",
    category: "mouth_tongue",
    categoryLabel: "口元・舌",
    nameJa: "O字口",
    prompt: "o shaped mouth",
    memo: [
      "驚きや発声中のような丸い口元の指定",
      "丸い口元で驚きや発声中の印象を出す記号",
      "驚いた顔（surprised）と組み合わせると驚きの印象が強まりやすい。口を開けた笑顔（:d）とは口の形の違いで選ぶ",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-o-shaped-mouth.webp",
      },
    ],
  },
  {
    id: "jagged_mouth",
    category: "mouth_tongue",
    categoryLabel: "口元・舌",
    nameJa: "ギザギザ口",
    prompt: "jagged mouth",
    memo: [
      "焦りや怒りをギザギザの口元で出す指定",
      "ギザギザの口元で焦りや怒りを出す記号",
      "怒り顔（angry）やパニック顔（panicking）と組み合わせると感情の強さが増しやすい。口の形がギザギザになるため、他の口元の指定とは競合しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-jagged-mouth.webp",
      },
    ],
  },
  {
    id: "tongue_out",
    category: "mouth_tongue",
    categoryLabel: "口元・舌",
    nameJa: "舌を出す",
    prompt: "tongue out",
    memo: [
      "舌を出した遊び心を加える指定",
      "舌を出した遊び心で、元気なキャラやおどけた場面に使いやすい",
      "ちょこんと舌を出す（blep）より舌の出し方が大きい。大きく笑う（laughing）と組み合わせると元気な笑顔に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-tongue-out.webp",
      },
    ],
  },
  {
    id: "blep",
    category: "mouth_tongue",
    categoryLabel: "口元・舌",
    nameJa: "ちょこんと舌を出す",
    prompt: "blep",
    memo: [
      "少しだけ舌を出した軽いデフォルメ指定",
      "少しだけ舌を出した軽いデフォルメで、可愛さを足したいときに使いやすい",
      "舌を出す（tongue out）より控えめな表現。猫口（cat mouth）と組み合わせると猫っぽさが強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-blep.webp",
      },
    ],
  },
  {
    id: "drooling",
    category: "mouth_tongue",
    categoryLabel: "口元・舌",
    nameJa: "よだれ",
    prompt: "drooling",
    memo: [
      "よだれで夢中さやだらしなさを出す指定",
      "よだれで夢中さやだらしなさを出す演出で、美味しそうなものを見た場面などに使いやすい",
      "ハート目（heart eyes）と組み合わせると夢中さが強まりやすい。よだれの量はモデルでぶれやすいことがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-drooling.webp",
      },
    ],
  },
  {
    id: "fanged_smile",
    category: "mouth_tongue",
    categoryLabel: "口元・舌",
    nameJa: "牙見せ笑顔",
    prompt: "fanged smile",
    memo: [
      "牙を見せたいたずらっぽい笑顔",
      "牙を見せた笑顔で、いたずらっぽいキャラや小悪魔系のキャラに使いやすい",
      "ニヤリ（smirk）や悪い笑み（evil grin）と組み合わせると、いたずらっぽさが強まりやすい。牙の出方はモデルでぶれやすいことがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-fanged-smile.webp",
      },
    ],
  },
  {
    id: "wink",
    category: "expression_parts",
    categoryLabel: "表情パーツ・演出",
    nameJa: "ウインク",
    prompt: "wink",
    memo: [
      "片目を閉じた合図のような表情",
      "片目を閉じた合図で、ウィンクする場面や、気の利いた合図を送る場面に使いやすい",
      "片目を閉じる（one eye closed）と近いが、こちらは合図としての意味が強い。笑顔（smile）と組み合わせると明るいウィンクに寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-wink.webp",
      },
    ],
  },
  {
    id: "one_eye_closed",
    category: "expression_parts",
    categoryLabel: "表情パーツ・演出",
    nameJa: "片目を閉じる",
    prompt: "one eye closed",
    memo: [
      "片目だけを閉じた表情にしたいときの指定",
      "片目だけを閉じた形で、ウィンクの形そのものを指定したいときに使う補助タグ",
      "ウインク（wink）より中立的な指定で、感情の方向は他の表情タグで決める。左右どちらを閉じるかはモデル任せになることがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-one-eye-closed.webp",
      },
    ],
  },
  {
    id: "puffed_cheeks",
    category: "expression_parts",
    categoryLabel: "表情パーツ・演出",
    nameJa: "ほっぺを膨らませる",
    prompt: "puffed cheeks",
    memo: [
      "頬をふくらませた表情にしたいときの指定",
      "頬を膨らませた形で、拗ねた場面や、食べ物を頬張った場面に使いやすい",
      "ふくれっ面（pout）と組み合わせると拗ねた印象が強まりやすい。頬の膨らみ方はモデルでぶれやすいことがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-puffed-cheeks.webp",
      },
    ],
  },
  {
    id: "anger_vein",
    category: "expression_parts",
    categoryLabel: "表情パーツ・演出",
    nameJa: "怒りマーク",
    prompt: "anger vein",
    memo: [
      "怒りを記号的に強調したいときの指定",
      "額に怒りマークを出す記号的な演出で、怒りを漫画的に強調したいときに使いやすい",
      "怒り顔（angry）やしかめっ面（scowl）と組み合わせると怒りの印象が強まりやすい。記号のため、写実的な絵柄とは相性が悪いことがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/expression/female/expression-anger-vein.webp",
      },
    ],
  },
];

