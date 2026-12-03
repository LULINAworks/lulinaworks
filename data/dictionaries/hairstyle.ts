export type DictionarySampleVariant = "female" | "male";

export type DictionarySample = {
  variant: DictionarySampleVariant;
  label: "女性" | "男性";
  image: string;
};

export type HairstyleDictionaryItem = {
  id: string;
  category: string;
  categoryLabel: string;
  nameJa: string;
  prompt: string;
  memo: string[];
  samples: DictionarySample[];
};

export const hairstyleCategories = [
  { id: "length", label: "長さ" },
  { id: "shape", label: "形・シルエット" },
  { id: "ponytail", label: "ポニーテール" },
  { id: "twintails", label: "ツインテール" },
  { id: "bun_updo", label: "お団子・アップ" },
  { id: "braid", label: "三つ編み" },
  { id: "bangs", label: "前髪" },
  { id: "face_around", label: "顔まわり" },
  { id: "other", label: "その他" },
] as const;

export const hairstyleDictionaryItems: HairstyleDictionaryItem[] = [
  {
    id: "very_short_hair",
    category: "length",
    categoryLabel: "長さ",
    nameJa: "ベリーショート",
    prompt: "very short hair",
    memo: ["前髪を追加する基本の指定", "前髪の形を指定しない基本形で、多くの女性キャラの土台になる", "形まで決めたいときは、ぱっつん前髪やセンター分けなど個別のタグに置き換えるのが基本"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-very-short-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-very-short-hair-male.webp",
      },
    ],
  },
  {
    id: "short_hair",
    category: "length",
    categoryLabel: "長さ",
    nameJa: "ショートヘア",
    prompt: "short hair",
    memo: ["短めで扱いやすい基本の髪型", "日常系のキャラや学生キャラなど幅広い場面で使いやすく、ボブカットやピクシーカットなど形のタグと組み合わせる土台にもなる", "長さ指定を入れないと中途半端な長さになりやすいので、短髪キャラでは明示しておくと安定しやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-short-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-short-hair-male.webp",
      },
    ],
  },
  {
    id: "medium_hair",
    category: "length",
    categoryLabel: "長さ",
    nameJa: "ミディアムヘア",
    prompt: "medium hair",
    memo: ["長すぎず短すぎない中間の髪型", "肩にかかる前後の長さで、落ち着いた印象のキャラや年上キャラに使いやすい", "モデルによってはロング寄りにもショート寄りにも振れやすい。外ハネヘアやレイヤーヘアなど形のタグを足すと印象を固定しやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-medium-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-medium-hair-male.webp",
      },
    ],
  },
  {
    id: "long_hair",
    category: "length",
    categoryLabel: "長さ",
    nameJa: "ロングヘア",
    prompt: "long hair",
    memo: ["肩より長い髪を指定する基本の髪型", "女性キャラの基本形として最も出番が多く、ストレートヘアやウェーブヘアなど質感のタグと組み合わせて印象を変えられる", "バストアップ構図では長さが伝わりにくいので、長さを見せたいときは全身や後ろ姿の構図と合わせやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-long-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-long-hair-male.webp",
      },
    ],
  },
  {
    id: "very_long_hair",
    category: "length",
    categoryLabel: "長さ",
    nameJa: "ベリーロング",
    prompt: "very long hair",
    memo: ["腰あたりまで伸びる長い髪型", "近い構図では髪の流れが崩れやすい", "お嬢様やファンタジー系のキャラなど、髪の量感自体を魅力にしたい場面で映える。姫カットやストレートヘアと組み合わせると整った印象に寄りやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-very-long-hair.webp",
      },
    ],
  },
  {
    id: "absurdly_long_hair",
    category: "length",
    categoryLabel: "長さ",
    nameJa: "スーパーロングヘア",
    prompt: "absurdly long hair",
    memo: ["画面内で大きく広がる長い髪型", "全身構図で髪の長さを見せやすい", "床まで届くような極端な長さになるため、非現実的な美しさを出したい場面向け。近い構図では髪が画面を埋めて表情や衣装が見えにくくなることがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-absurdly-long-hair.webp",
      },
    ],
  },
  {
    id: "straight_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ストレートヘア",
    prompt: "straight hair",
    memo: ["まっすぐな髪質や流れを指定する言葉", "清潔感のあるキャラやクールなキャラに合いやすく、ロングヘアと組み合わせると定番の黒髪ロング的な印象に寄せやすい", "ウェーブヘアやカーリーヘアとは競合するので、どちらか一方に絞るのが基本"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-straight-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-straight-hair-male.webp",
      },
    ],
  },
  {
    id: "wavy_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ウェーブヘア",
    prompt: "wavy hair",
    memo: ["ゆるく波打つ髪の流れを作る髪型", "やわらかく女性らしい印象を出したいときに使いやすく、大人っぽいキャラや私服シーンと相性が良い", "波の強さはモデルやシードでぶれやすく、強く出すぎた場合はカーリーヘア寄りの印象になることがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-wavy-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-wavy-hair-male.webp",
      },
    ],
  },
  {
    id: "curly_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "カーリーヘア",
    prompt: "curly hair",
    memo: ["巻きの強いカールを出しやすい髪型", "華やかで目立つ髪型なので、元気なキャラや外国人キャラの表現に使いやすい", "ボリュームが出やすい分、顔まわりが埋もれやすい。短めの長さ指定と組み合わせるとコンパクトにまとまりやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-curly-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-curly-hair-male.webp",
      },
    ],
  },
  {
    id: "messy_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "無造作ヘア",
    prompt: "messy hair",
    memo: ["整えすぎない自然な乱れを出す髪型", "寝起きやリラックスした場面、ラフな性格のキャラに合いやすい", "乱れの度合いはシードで変わりやすく、整った髪型にしたい場面では外しておく方が無難"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-messy-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-messy-hair-male.webp",
      },
    ],
  },
  {
    id: "bob_cut",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ボブカット",
    prompt: "bob cut",
    memo: ["丸みのある短めの定番シルエット", "学生キャラや清楚なキャラの定番で、前髪のバリエーション（ぱっつん前髪、センター分けなど）と組み合わせやすい", "short hair を重ねると顎ラインより短くなりやすいので、肩につかない程度の長さにしたい場合はボブ単独か弱めの指定が向くことがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-bob-cut.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-bob-cut-male.webp",
      },
    ],
  },
  {
    id: "long_bob",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ロングボブ",
    prompt: "long bob",
    memo: ["ボブより長めで肩周りに収まる髪型", "大人っぽさと扱いやすさの中間で、社会人キャラや落ち着いた私服シーンに使いやすい", "ボブカットと迷う場合は長さの違いで選ぶ形になる。外ハネヘアと組み合わせると毛先の動きが出やすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-long-bob.webp",
      },
    ],
  },
  {
    id: "pixie_cut",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ピクシーカット",
    prompt: "pixie cut",
    memo: ["短く軽いシルエットに寄せる髪型", "ボーイッシュなキャラや活発なキャラに合いやすく、耳や首筋を見せたい構図と相性が良い", "女性キャラでは短くなりすぎて少年っぽく寄ることがある。サイドロックなど顔まわりのタグを足すと女性らしさを残しやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-pixie-cut.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-pixie-cut-male.webp",
      },
    ],
  },
  {
    id: "bowl_cut",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ボウルカット",
    prompt: "bowl cut",
    memo: ["丸く切りそろえたラインが出やすい髪型", "いわゆるマッシュルーム系の形で、個性的なキャラやレトロな雰囲気を出したいときに目立つ", "丸みが強い分、幼い印象に寄りやすい。大人キャラに使う場合は色気のある表情や衣装でバランスを取ることが多い"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-bowl-cut.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-bowl-cut-male.webp",
      },
    ],
  },
  {
    id: "hime_cut",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "姫カット",
    prompt: "hime cut",
    memo: ["顔横を切りそろえた形が出やすい髪型", "和風のキャラやお嬢様キャラの定番で、ぱっつん前髪とサイドロックが切りそろった形が特徴", "ストレートヘア＋ロングヘアと組み合わせると形が安定しやすい。ウェーブやカールとは相性が悪く、形が崩れやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-hime-cut.webp",
      },
    ],
  },
  {
    id: "wolf_cut",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ウルフカット",
    prompt: "wolf cut",
    memo: ["段差と毛先の動きが出やすい髪型", "中性的なキャラや格好良さ寄りのキャラに合いやすく、男女どちらのキャラにも使いやすい", "上は丸く下は軽く、という段差が特徴。レイヤーヘアと近い表現になるため、重ねる場合はどちらか一方で十分なことが多い"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-wolf-cut.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-wolf-cut-male.webp",
      },
    ],
  },
  {
    id: "layered_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "レイヤーヘア",
    prompt: "layered hair",
    memo: ["髪に段差をつけて動きを出す指定", "ロングヘアに軽さを足したいときの補助タグとして使いやすく、毛先の表情が増えて単調さを減らせる", "単独では変化が分かりにくいことがある。長さや質感のタグとセットで使うのが基本"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-layered-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-layered-hair-male.webp",
      },
    ],
  },
  {
    id: "fluffy_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ふんわりヘア",
    prompt: "fluffy hair",
    memo: ["髪全体にやわらかい量感を足す指定", "やさしい雰囲気のキャラや、髪のボリュームが足りないときの補助に使いやすい", "量感が増える分、輪郭がぼやけやすい。シャープな印象にしたいキャラでは控えめにする方が合うことがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-fluffy-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-fluffy-hair-male.webp",
      },
    ],
  },
  {
    id: "asymmetrical_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "アシンメトリーヘア",
    prompt: "asymmetrical hair",
    memo: ["左右差のある髪型に寄せる指定", "個性派キャラやアーティスト系のキャラでアクセントとして効きやすい", "どの部分が非対称になるかはモデル任せになりやすい。片目にかかる髪やアシンメトリー前髪など、場所を決めるタグと組み合わせると狙いが定まりやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-asymmetrical-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-asymmetrical-hair-male.webp",
      },
    ],
  },
  {
    id: "ringlets",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "縦ロール",
    prompt: "ringlets",
    memo: ["高貴でクラシカルな印象を出しやすい髪型", "お嬢様キャラの代表格で、ドリルヘアより細く自然な縦巻きになる傾向がある", "ドリルヘアと重ねると巻きが太く強くなりやすい。クラシカルなドレス系の衣装と合わせると世界観がまとまりやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-ringlets.webp",
      },
    ],
  },
  {
    id: "slicked_back_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "オールバック",
    prompt: "slicked back hair",
    memo: ["前髪を後ろへ流して額を見せる髪型", "凛とした大人のキャラや、フォーマルな場面で額を見せたいときに使いやすい", "前髪系のタグとは競合するため、前髪なし寄りの指定として扱うのが基本。男性キャラではクールな印象に寄りやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-slicked-back-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-slicked-back-hair-male.webp",
      },
    ],
  },
  {
    id: "blunt_cut",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ブラントカット",
    prompt: "blunt cut",
    memo: ["毛先をまっすぐ切りそろえる指定", "ぱっつん前髪やボブカットと組み合わせると、切りそろえたラインの統一感が出やすい", "毛先の処理を指定する補助タグなので、長さや形のタグとセットで使うのが基本"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-blunt-cut.webp",
      },
    ],
  },
  {
    id: "flipped_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "外ハネヘア",
    prompt: "flipped hair",
    memo: ["毛先を外側に跳ねさせる指定", "ミディアムヘアやロングボブに足すと、明るく軽い印象に寄せやすい", "跳ねる位置や量はモデルでぶれやすい。ストレートヘアと重ねると跳ねが弱まることがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-flipped-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-flipped-hair-male.webp",
      },
    ],
  },
  {
    id: "one_side_up",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "サイドアップ",
    prompt: "one side up",
    memo: ["片側の髪だけを上げるアレンジ", "片耳や横顔を見せたいときに使いやすく、非対称なアレンジとしてアクセントになる", "どの高さで上げるかはモデル任せになりやすい。サイドポニーテールやサイドお団子とは形が近いので、狙いに合わせて選ぶ"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-one-side-up.webp",
      },
    ],
  },
  {
    id: "two_side_up",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ツーサイドアップ",
    prompt: "two side up",
    memo: ["両側の一部を上げるアレンジ", "ツインテールほど主張せず、さりげなく可愛さを足したい場面に使いやすい", "ダブルお団子やツインテールと混同されやすいことがある。結び目を丸くしたくない場合はこちらが向く"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-two-side-up.webp",
      },
    ],
  },
  {
    id: "drill_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "ドリルヘア",
    prompt: "drill hair",
    memo: ["太く巻いた特徴的な縦カール", "高飛車なお嬢様キャラの象徴的な髪型で、ツインテール状に左右に出す形が定番", "巻きが太い分、顔の横の占有率が高くなる。縦ロール（ringlets）と重ねるとさらに強調されやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-drill-hair.webp",
      },
    ],
  },
  {
    id: "undercut",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "アンダーカット",
    prompt: "undercut",
    memo: ["内側や下側を短く刈り込む髪型", "男性キャラの定番の一つで、上部の髪との長さの対比が特徴。クールで大人っぽい印象に寄せやすい", "表面の髪に隠れて刈り込み部分が見えにくい構図もある。横や後ろの角度で見せると伝わりやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-undercut.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-undercut-male.webp",
      },
    ],
  },
  {
    id: "side_shave",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "サイドシェーブ",
    prompt: "side shave",
    memo: ["横側を短く刈り込む髪型", "パンク系や反骨的なキャラのアクセントとして目立ちやすく、片側だけ刈る形が定番", "正面構図では刈り込みが目立ちにくいことがある。アシンメトリーヘアと組み合わせると左右差が強調されやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-side-shave.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-side-shave-male.webp",
      },
    ],
  },
  {
    id: "spiky_hair",
    category: "shape",
    categoryLabel: "形・シルエット",
    nameJa: "スパイクヘア",
    prompt: "spiky hair",
    memo: ["毛束を立たせたシャープな髪型", "少年キャラや熱血系キャラに合いやすく、シルエットだけで元気な印象を作れる", "立ち上がりの強さはシードで変わりやすい。女性キャラに使うとボーイッシュな寄りが強くなることがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-spiky-hair.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-spiky-hair-male.webp",
      },
    ],
  },
  {
    id: "ponytail",
    category: "ponytail",
    categoryLabel: "ポニーテール",
    nameJa: "ポニーテール",
    prompt: "ponytail",
    memo: ["後ろで一つにまとめた基本の結び髪"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-ponytail.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-ponytail-male.webp",
      },
    ],
  },
  {
    id: "high_ponytail",
    category: "ponytail",
    categoryLabel: "ポニーテール",
    nameJa: "ハイポニーテール",
    prompt: "high ponytail",
    memo: ["高い位置で一つにまとめたポニーテール", "元気で快活な印象が強く、学生キャラやチア系の衣装と相性が良い", "結び目が高い分、毛束が顔の横に落ちてこないすっきりした形になりやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-high-ponytail.webp",
      },
    ],
  },
  {
    id: "low_ponytail",
    category: "ponytail",
    categoryLabel: "ポニーテール",
    nameJa: "ローポニーテール",
    prompt: "low ponytail",
    memo: ["低い位置で一つにまとめたポニーテール", "落ち着いた大人のキャラや、穏やかな雰囲気の場面に合いやすい", "肩にかかる髪（hair over shoulder）と組み合わせると、毛束が前に流れる形を狙いやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-low-ponytail.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-low-ponytail-male.webp",
      },
    ],
  },
  {
    id: "side_ponytail",
    category: "ponytail",
    categoryLabel: "ポニーテール",
    nameJa: "サイドポニーテール",
    prompt: "side ponytail",
    memo: ["横側に寄せて一つにまとめたポニーテール", "正面構図でも毛束が見えるため、バストアップでも結び髪と分かる形になりやすい", "左右どちらに寄るかは指定しないとモデル任せになることがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-side-ponytail.webp",
      },
    ],
  },
  {
    id: "short_ponytail",
    category: "ponytail",
    categoryLabel: "ポニーテール",
    nameJa: "ショートポニーテール",
    prompt: "short ponytail",
    memo: ["短めの毛束を一つにまとめたポニーテール", "ショートヘアのキャラが結んだ形として自然で、元気な印象を保ちやすい", "元の髪が短い設定と合わせるのが基本で、ロングヘアのタグとは競合しやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-short-ponytail.webp",
      },
    ],
  },
  {
    id: "long_ponytail",
    category: "ponytail",
    categoryLabel: "ポニーテール",
    nameJa: "ロングポニーテール",
    prompt: "long ponytail",
    memo: ["長い毛束を一つにまとめたポニーテール", "巫女や武道系のキャラなど、長い毛束の動きを見せたい場面で映える", "毛束が長い分、構図によっては身体と重なって形が分かりにくくなることがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-long-ponytail.webp",
      },
    ],
  },
  {
    id: "folded_ponytail",
    category: "ponytail",
    categoryLabel: "ポニーテール",
    nameJa: "折り返しポニーテール",
    prompt: "folded ponytail",
    memo: ["毛束を折り返した形のポニーテール", "輪になった毛束が特徴で、通常のポニーテールと差を付けたいときの変化球として使いやすい", "折り返しの形はモデルによって再現度がぶれやすく、普通のポニーテールに寄ることもある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-folded-ponytail.webp",
      },
    ],
  },
  {
    id: "twin_tails",
    category: "twintails",
    categoryLabel: "ツインテール",
    nameJa: "ツインテール",
    prompt: "twin tails",
    memo: ["左右に分けて結んだ基本の結び髪", "幼さや可愛さを前面に出したいキャラの定番で、位置を指定しない基本形として使いやすい", "高さの印象はハイツインテール／ローツインテールで大きく変わるため、年齢感に合わせて選ぶと狙いが定まりやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-twin-tails.webp",
      },
    ],
  },
  {
    id: "high_twin_tails",
    category: "twintails",
    categoryLabel: "ツインテール",
    nameJa: "ハイツインテール",
    prompt: "high twin tails",
    memo: ["高い位置で左右に結んだツインテール", "元気で目立つ形で、アイドル系の衣装や明るいキャラに相性が良い", "結び目が高い分、頭のシルエットが大きく見えやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-high-twin-tails.webp",
      },
    ],
  },
  {
    id: "low_twin_tails",
    category: "twintails",
    categoryLabel: "ツインテール",
    nameJa: "ローツインテール",
    prompt: "low twin tails",
    memo: ["低い位置で左右に結んだツインテール", "おっとりしたキャラや幼いキャラに合いやすく、肩の横に毛束が落ちる形になりやすい", "三つ編みツインと形が近いため、編むかどうかで使い分ける"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-low-twin-tails.webp",
      },
    ],
  },
  {
    id: "short_twin_tails",
    category: "twintails",
    categoryLabel: "ツインテール",
    nameJa: "ショートツインテール",
    prompt: "short twin tails",
    memo: ["短めの毛束を左右に結んだツインテール", "幼いキャラやマスコット寄りのキャラに使いやすく、コンパクトな可愛さが出やすい", "長さ指定と競合しやすいので、長めの髪に短いツインテールという形は狙いにくいことがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-short-twin-tails.webp",
      },
    ],
  },
  {
    id: "long_twin_tails",
    category: "twintails",
    categoryLabel: "ツインテール",
    nameJa: "ロングツインテール",
    prompt: "long twin tails",
    memo: ["長い毛束を左右に結んだツインテール", "左右に広がる長い毛束が画面の見せ場になり、全身構図で映えやすい", "毛束同士や身体との重なりが増えるため、近い構図では形が崩れやすいことがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-long-twin-tails.webp",
      },
    ],
  },
  {
    id: "hair_bun",
    category: "bun_updo",
    categoryLabel: "お団子・アップ",
    nameJa: "お団子",
    prompt: "hair bun",
    memo: ["髪を丸くまとめた基本のお団子ヘア", "中華風の衣装やカジュアルな私服など幅広く使える、位置を指定しない基本形", "位置を決めたいときは高い位置のお団子／低い位置のお団子／サイドお団子と使い分ける"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-hair-bun.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-hair-bun-male.webp",
      },
    ],
  },
  {
    id: "high_bun",
    category: "bun_updo",
    categoryLabel: "お団子・アップ",
    nameJa: "高い位置のお団子",
    prompt: "high bun",
    memo: ["高い位置で髪をまとめたお団子ヘア", "頭頂のお団子がシルエットのアクセントになり、元気な印象に寄りやすい", "お団子の大きさはモデルでぶれやすい。小さくまとめたい場合は他のアレンジも候補になる"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-high-bun.webp",
      },
    ],
  },
  {
    id: "low_bun",
    category: "bun_updo",
    categoryLabel: "お団子・アップ",
    nameJa: "低い位置のお団子",
    prompt: "low bun",
    memo: ["低い位置で髪をまとめたお団子ヘア", "うなじ側でまとめる形で、大人っぽく落ち着いた印象に合いやすい", "正面構図ではお団子自体が見えにくいため、横や後ろの角度で見せる方が伝わりやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-low-bun.webp",
      },
    ],
  },
  {
    id: "double_bun",
    category: "bun_updo",
    categoryLabel: "お団子・アップ",
    nameJa: "ダブルお団子",
    prompt: "double bun",
    memo: ["左右に分けて丸くまとめたお団子ヘア", "中華風キャラの定番として知られ、可愛さと個性を両立しやすい", "ツインテールと混同されやすいことがある。毛束を垂らしたくない場合はこちらが向く"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-double-bun.webp",
      },
    ],
  },
  {
    id: "side_bun",
    category: "bun_updo",
    categoryLabel: "お団子・アップ",
    nameJa: "サイドお団子",
    prompt: "side bun",
    memo: ["横側に寄せてまとめたお団子ヘア", "正面からでもお団子が見えるため、バストアップ構図でもアレンジが伝わりやすい", "非対称な形がアクセントになる。左右どちらに寄るかはモデル任せになることがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-side-bun.webp",
      },
    ],
  },
  {
    id: "updo",
    category: "bun_updo",
    categoryLabel: "お団子・アップ",
    nameJa: "アップヘア",
    prompt: "updo",
    memo: ["髪を上げてまとめたアレンジヘア", "ドレスや着物など、首元や背中を見せたい衣装と合わせる定番のまとめ髪", "具体的なまとめ方はモデル任せになりやすい。形を決めたいときはお団子や三つ編みお団子など個別のタグを使う"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-updo.webp",
      },
    ],
  },
  {
    id: "half_updo",
    category: "bun_updo",
    categoryLabel: "お団子・アップ",
    nameJa: "ハーフアップ",
    prompt: "half updo",
    memo: ["上側の髪だけをまとめるアレンジ", "ロングヘアの流れを残しながら顔まわりをすっきり見せたいときに使いやすい", "まとめる量の加減はモデルでぶれやすい。お嬢様系のキャラや清楚な私服シーンと相性が良い"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-half-updo.webp",
      },
    ],
  },
  {
    id: "cone_hair_bun",
    category: "bun_updo",
    categoryLabel: "お団子・アップ",
    nameJa: "コーン型お団子",
    prompt: "cone hair bun",
    memo: ["高さのある形にまとめたお団子ヘア", "縦に伸びたお団子が強い個性になるため、コメディ寄りのキャラや目立たせたい場面向け", "再現度はモデルによって差が出やすい形で、通常のお団子に寄ることもある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-cone-hair-bun.webp",
      },
    ],
  },
  {
    id: "multi_tied_hair",
    category: "bun_updo",
    categoryLabel: "お団子・アップ",
    nameJa: "複数結びヘア",
    prompt: "multi tied hair",
    memo: ["複数の位置で髪を結んだアレンジヘア", "毛束を何段にも分けて結ぶ形で、個性的なアレンジとして目立ちやすい", "結ぶ位置や段数はモデル任せになりやすい。細かく決めたい場合には向かないことがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-multi-tied-hair.webp",
      },
    ],
  },
  {
    id: "braid",
    category: "braid",
    categoryLabel: "三つ編み",
    nameJa: "三つ編み",
    prompt: "braid",
    memo: ["髪を編み込んだ基本の三つ編み"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-braid.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-braid-male.webp",
      },
    ],
  },
  {
    id: "side_braid",
    category: "braid",
    categoryLabel: "三つ編み",
    nameJa: "三つ編みサイド",
    prompt: "side braid",
    memo: ["横側に三つ編みを作るアレンジ", "肩の前に編み目が来るため、正面やバストアップでも編み目が見せやすい", "大人っぽいキャラのゆるい編みおろしとしても使いやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-side-braid.webp",
      },
    ],
  },
  {
    id: "twin_braids",
    category: "braid",
    categoryLabel: "三つ編み",
    nameJa: "三つ編みツイン",
    prompt: "twin braids",
    memo: ["左右に分けて編んだ三つ編み", "幼く素朴な印象が強く、おさげ髪として子供キャラや学生キャラに合いやすい", "ローツインテールと形が近いので、編み目の有無で選ぶ形になる"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-twin-braids.webp",
      },
    ],
  },
  {
    id: "braided_ponytail",
    category: "braid",
    categoryLabel: "三つ編み",
    nameJa: "三つ編みポニーテール",
    prompt: "braided ponytail",
    memo: ["編み込んだ毛束をまとめたポニーテール", "凛とした印象と編み目の見せ場を両立でき、戦う女性キャラなどにも使いやすい", "結び目の高さはモデルでぶれやすい。高く結ぶ形にしたい場合はハイポニーテール的な指定と迷う場面がある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-braided-ponytail.webp",
      },
    ],
  },
  {
    id: "braided_bun",
    category: "braid",
    categoryLabel: "三つ編み",
    nameJa: "三つ編みお団子",
    prompt: "braided bun",
    memo: ["三つ編みを丸くまとめたお団子ヘア", "編み目の質感が残るまとめ髪で、清楚さと手の込んだ印象を出したいときに使いやすい", "近くで見ないと編み目が伝わりにくい。バストアップ以上の寄り構図と相性が良い"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-braided-bun.webp",
      },
    ],
  },
  {
    id: "french_braid",
    category: "braid",
    categoryLabel: "三つ編み",
    nameJa: "フレンチブレイド",
    prompt: "french braid",
    memo: ["頭に沿って編み込む三つ編みアレンジ", "後頭部に沿う編み込みが特徴で、すっきりしつつ凝った印象に寄せやすい", "後ろ姿で真価が伝わる形のため、正面構図では通常の三つ編みとの差が出にくいことがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-french-braid.webp",
      },
    ],
  },
  {
    id: "crown_braid",
    category: "braid",
    categoryLabel: "三つ編み",
    nameJa: "クラウンブレイド",
    prompt: "crown braid",
    memo: ["頭まわりを囲むように編んだ髪型", "王冠のような編み目が特徴で、花やリボンなどの飾りと合わせると映えやすい", "編み目が細かく崩れやすい形でもあるため、寄りの構図では再現度に差が出ることがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-crown-braid.webp",
      },
    ],
  },
  {
    id: "bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "前髪",
    prompt: "bangs",
    memo: ["前髪を追加する基本の指定"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-bangs.webp",
      },
    ],
  },
  {
    id: "blunt_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "ぱっつん前髪",
    prompt: "blunt bangs",
    memo: ["まっすぐ切りそろえた前髪", "幼く可愛い印象の定番で、姫カットやボブカットと組み合わせると切りそろえたラインが揃いやすい", "眉毛が見えるかどうかで印象が変わる。長さはモデルでぶれやすいことがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-blunt-bangs.webp",
      },
    ],
  },
  {
    id: "short_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "短い前髪",
    prompt: "short bangs",
    memo: ["短めの長さにした前髪", "眉上や眉間の高さで切る形で、元気で個性的な印象に寄りやすい", "短すぎると幼さが強く出ることがある。チョッピーバングと組み合わせると束感のある形を狙いやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-short-bangs.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-short-bangs-male.webp",
      },
    ],
  },
  {
    id: "long_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "長い前髪",
    prompt: "long bangs",
    memo: ["長めに伸びた前髪", "目元にかかる長さで、ミステリアスな雰囲気や大人っぽさを足したいときに使いやすい", "目にかかる髪（hair over eyes）と近い表現になるため、重ねると視線が読みにくくなることがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-long-bangs.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-long-bangs-male.webp",
      },
    ],
  },
  {
    id: "side_swept_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "流した前髪",
    prompt: "side swept bangs",
    memo: ["横方向に流した前髪", "自然で大人っぽい印象になりやすく、私服シーンや社会人キャラと相性が良い", "流す方向はモデル任せになることが多い。斜め前髪と近い形になるため、狙いの角度で選ぶ"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-side-swept-bangs.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-side-swept-bangs-male.webp",
      },
    ],
  },
  {
    id: "center_parted_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "センター分け",
    prompt: "center parted bangs",
    memo: ["中央で分けた前髪", "額の中央を見せる形で、クールなキャラや大人キャラに合いやすい", "カーテンバングと混同されやすいことがある。分け目を際立たせたい場合はこちらが向く"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-center-parted-bangs.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-center-parted-bangs-male.webp",
      },
    ],
  },
  {
    id: "curtained_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "カーテンバング",
    prompt: "curtained bangs",
    memo: ["顔まわりに分かれて落ちる前髪", "分けた前髪が頬の横まで流れる形で、やわらかく女性らしい印象に寄せやすい", "センター分けより前髪の存在感が残る形。サイドロックとつながって見えることもある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-curtained-bangs.webp",
      },
    ],
  },
  {
    id: "asymmetrical_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "アシンメトリー前髪",
    prompt: "asymmetrical bangs",
    memo: ["左右差のある前髪", "個性派キャラのアクセントとして使いやすく、アシンメトリーヘア全体と合わせると統一感が出る", "左右差の出方はモデル任せになりやすい。狙った側に寄らないこともある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-asymmetrical-bangs.webp",
      },
    ],
  },
  {
    id: "arched_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "アーチ前髪",
    prompt: "arched bangs",
    memo: ["丸みのあるラインを作る前髪", "中央が長く端が短い弧を描く形で、やさしく可愛い印象に寄せやすい", "ぱっつん前髪と混同されやすいことがある。ラインの丸みを強調したい場合に選ぶ"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-arched-bangs.webp",
      },
    ],
  },
  {
    id: "hair_between_eyes",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "目の間にかかる髪",
    prompt: "hair between eyes",
    memo: ["目の間に髪が落ちる指定", "前髪の中央から一房が垂れる形で、アニメキャラらしい顔まわりのアクセントになる", "前髪タグの補助として使うのが基本で、単独では前髪全体の形までは決まらない"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-hair-between-eyes.webp",
      },
    ],
  },
  {
    id: "choppy_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "チョッピーバング",
    prompt: "choppy bangs",
    memo: ["束感やすき間のある前髪", "ざっくりした切り口が元気な印象を作りやすく、ショートヘア系の髪型と相性が良い", "ぱっつん前髪と重ねると束感が弱まることがある。どちらを優先するかで選ぶ"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-choppy-bangs.webp",
      },
    ],
  },
  {
    id: "hair_over_eyes",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "目にかかる髪",
    prompt: "hair over eyes",
    memo: ["目元を髪で隠す指定", "陰のあるキャラやホラー寄りの雰囲気を出したいときに効果的な指定", "表情が見えなくなるため、表情を主役にしたい場面には向かない。影で目が透ける表現になることもある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-hair-over-eyes.webp",
      },
    ],
  },
  {
    id: "hair_over_one_eye",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "片目にかかる髪",
    prompt: "hair over one eye",
    memo: ["片目だけを髪で隠す指定", "中二的な格好良さやミステリアスな印象の定番で、片側の流し前髪と組み合わせやすい", "左右どちらを隠すかはモデル任せになることが多い"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-hair-over-one-eye.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-hair-over-one-eye-male.webp",
      },
    ],
  },
  {
    id: "diagonal_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "斜め前髪",
    prompt: "diagonal bangs",
    memo: ["斜めに流れる形の前髪", "額を斜めに見せる形で、爽やかさと大人っぽさの中間の印象に寄せやすい", "流した前髪（side swept bangs）と近い表現で、角度の付き方で使い分ける"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-diagonal-bangs.webp",
      },
    ],
  },
  {
    id: "no_bangs",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "前髪なし",
    prompt: "no bangs",
    memo: ["前髪を作らない指定", "デコ出しにしたいときの指定だが、モデルによっては前髪が残ることもある", "確実に額を見せたいときは、オールバックや留めた前髪など形のあるタグの方が安定しやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-no-bangs.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-no-bangs-male.webp",
      },
    ],
  },
  {
    id: "bangs_pinned_back",
    category: "bangs",
    categoryLabel: "前髪",
    nameJa: "留めた前髪",
    prompt: "bangs pinned back",
    memo: ["前髪を留めて額を見せる指定", "ピン留めした形が可愛いアクセントになり、明るく元気な印象に寄せやすい", "ヘアインテークと組み合わせると、前髪上部の盛り上がりと留めた形が両立しやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-bangs-pinned-back.webp",
      },
    ],
  },
  {
    id: "sidelocks",
    category: "face_around",
    categoryLabel: "顔まわり",
    nameJa: "サイドロック",
    prompt: "sidelocks",
    memo: ["顔の横に垂れる髪を指定する言葉", "姫カットの横髪や、まとめ髪から残した顔まわりの髪など、多くの髪型の補助として使われる", "長さの指定がないとモデル任せの長さになりやすい。顔まわりを強調したいときの土台になるタグ"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-sidelocks.webp",
      },
    ],
  },
  {
    id: "asymmetrical_sidelocks",
    category: "face_around",
    categoryLabel: "顔まわり",
    nameJa: "左右非対称のサイドロック",
    prompt: "asymmetrical sidelocks",
    memo: ["左右で長さや形の違うサイドロック", "片側だけ長い形などで、さりげない個性を足したいときに使いやすい", "サイドロックと重ねるより、こちら単独で指定する方が左右差が出やすいことがある"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-asymmetrical-sidelocks.webp",
      },
    ],
  },
  {
    id: "hair_intakes",
    category: "face_around",
    categoryLabel: "顔まわり",
    nameJa: "ヘアインテーク",
    prompt: "hair intakes",
    memo: ["前髪上部が盛り上がるアニメ風の髪型パーツ", "前髪の上にできる三角形の盛り上がりで、アニメ絵特有の髪の立体感を出すパーツ", "モデルやLoRAの画風によっては出にくいことがある。アニメ寄りの画風と相性が良い"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-hair-intakes.webp",
      },
    ],
  },
  {
    id: "ahoge",
    category: "face_around",
    categoryLabel: "顔まわり",
    nameJa: "アホ毛",
    prompt: "ahoge",
    memo: ["頭頂部から跳ねた毛を追加する指定", "天然なキャラや主人公キャラの象徴として使われることが多く、1本足すだけで印象が変わる", "本数や形はモデル任せになりやすい。横に跳ねた毛束（hair flaps）とは跳ねる位置が違う"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-ahoge.webp",
      },
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-ahoge-male.webp",
      },
    ],
  },
  {
    id: "hair_over_shoulder",
    category: "face_around",
    categoryLabel: "顔まわり",
    nameJa: "肩にかかる髪",
    prompt: "hair over shoulder",
    memo: ["髪が肩の前に流れる形を指定する言葉", "ロングヘアを前に流して見せたいときや、ローポニーテールの毛束を前に出すときに使いやすい", "後ろ髪のままにしたい場合は外す指定。髪の長さ自体は決まらない補助タグ"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-hair-over-shoulder.webp",
      },
    ],
  },
  {
    id: "hair_behind_ear",
    category: "face_around",
    categoryLabel: "顔まわり",
    nameJa: "耳かけヘア",
    prompt: "hair behind ear",
    memo: ["髪を耳にかけた形にする指定", "耳やピアスを見せたいとき、顔まわりをすっきりさせたいときに使いやすい", "サイドロックと重ねると、かける側と残す側の両方が出て自然な形になりやすい"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-hair-behind-ear.webp",
      },
    ],
  },
  {
    id: "hair_flaps",
    category: "face_around",
    categoryLabel: "顔まわり",
    nameJa: "横に跳ねた毛束",
    prompt: "hair flaps",
    memo: ["横方向に跳ねる毛束を追加する指定", "頭の横から跳ねる小さな毛束で、元気なキャラのアクセントとして使われることが多い", "アホ毛とは跳ねる位置が違うため、頭頂の跳ねが欲しい場合は使い分ける"],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/hairstyle/female/hairstyle-hair-flaps.webp",
      },
    ],
  },
  {
    id: "bald",
    category: "other",
    categoryLabel: "その他",
    nameJa: "スキンヘッド",
    prompt: "bald",
    memo: ["髪のない頭部を指定する言葉", "僧侶や格闘家タイプのキャラなど、髪型そのものを持たないキャラに使う", "髪型系のタグとは全面競合するため、他の髪タグは外すのが基本。モデルによっては短髪に寄ることもある"],
    samples: [
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-bald-male.webp",
      },
    ],
  },
  {
    id: "mohawk",
    category: "other",
    categoryLabel: "その他",
    nameJa: "モヒカン",
    prompt: "mohawk",
    memo: ["中央に髪を残して立てる髪型", "パンク系キャラの象徴で、両サイドを刈り込む形が特徴", "立ち上がりの高さはモデルでぶれやすい。サイドシェーブと近い要素を持つが、中央の毛束が主役になる点が違う"],
    samples: [
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-mohawk-male.webp",
      },
    ],
  },
  {
    id: "crew_cut",
    category: "other",
    categoryLabel: "その他",
    nameJa: "クルーカット",
    prompt: "crew cut",
    memo: ["全体を短く整えたすっきりした髪型", "軍人やスポーツ選手のような、清潔感のある男性キャラに合いやすい", "坊主（buzz cut）よりは長さが残る形。ベリーショートと近いが、全体の整い方で印象が変わる"],
    samples: [
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-crew-cut-male.webp",
      },
    ],
  },
  {
    id: "buzz_cut",
    category: "other",
    categoryLabel: "その他",
    nameJa: "坊主",
    prompt: "buzz cut",
    memo: ["短く刈り込んだシンプルな髪型", "均一に短く刈る形で、硬派な男性キャラや僧侶キャラに使いやすい", "クルーカットと混同されやすいことがある。より短く均一な形にしたい場合はこちらが向く"],
    samples: [
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-buzz-cut-male.webp",
      },
    ],
  },
  {
    id: "pompadour",
    category: "other",
    categoryLabel: "その他",
    nameJa: "ポンパドール",
    prompt: "pompadour",
    memo: ["前髪を大きく持ち上げた髪型", "不良キャラやリーゼント系キャラの定番で、前頭部のボリュームが最大の特徴", "高さの出方はモデルでぶれやすい。クイッフと重ねるとさらに前髪の存在感が増すことがある"],
    samples: [
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-pompadour-male.webp",
      },
    ],
  },
  {
    id: "quiff",
    category: "other",
    categoryLabel: "その他",
    nameJa: "クイッフ",
    prompt: "quiff",
    memo: ["前髪に高さと流れを出す髪型", "ポンパドールより控えめな盛り上がりで、大人の男性キャラの定番として使いやすい", "オールバックと組み合わせると、流しつつ高さのある形を狙いやすい"],
    samples: [
      {
        variant: "male",
        label: "男性",
        image: "/assets/dictionary/hairstyle/male/hairstyle-quiff-male.webp",
      },
    ],
  },
];
