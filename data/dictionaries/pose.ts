export type DictionarySampleVariant = "female";

export type DictionarySample = {
  variant: DictionarySampleVariant;
  label: "女性";
  image: string;
};

export type PoseDictionaryItem = {
  id: string;
  category: string;
  categoryLabel: string;
  nameJa: string;
  prompt: string;
  memo: string[];
  samples: DictionarySample[];
};

export const poseCategories = [
  { id: "standing_pose", label: "立ちポーズ" },
  { id: "sitting_pose", label: "座りポーズ" },
  { id: "lying_floor_pose", label: "寝そべり・床ポーズ" },
  { id: "action_pose", label: "動き・アクション" },
  { id: "raised_extended_arms", label: "上げる・伸ばす腕" },
  { id: "bent_crossed_arms", label: "曲げる・組む腕" },
  { id: "hair_head_hands", label: "髪・頭まわりの手" },
  { id: "face_hands", label: "顔まわりの手" },
  { id: "front_body_hands", label: "胸・体の前の手" },
  { id: "waist_side_hands", label: "腰・横まわりの手" },
  { id: "legs_feet_pose", label: "脚・足のポーズ" },
  { id: "hand_sign", label: "手のサイン" },
] as const;

export const poseDictionaryItems: PoseDictionaryItem[] = [
  {
    id: "standing",
    category: "standing_pose",
    categoryLabel: "立ちポーズ",
    nameJa: "立ち姿勢",
    prompt: "standing",
    memo: [
      "基本の立ち姿勢",
      "全身を見せる基本形で、キャラ紹介や衣装の確認に使いやすい",
      "全身構図（full_body）と合わせると全体が伝わりやすい。指定を足さないと棒立ち寄りになることもある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-standing.webp",
      },
    ],
  },
  {
    id: "standing_straight",
    category: "standing_pose",
    categoryLabel: "立ちポーズ",
    nameJa: "まっすぐ立つ",
    prompt: "standing straight",
    memo: [
      "まっすぐ立つ姿勢",
      "整った印象の立ち姿で、制服・フォーマルな服装の見せ方や真面目なキャラに向く",
      "笑顔（smile）や普通の表情（neutral）と合わせると素直な立ち絵になりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-standing-straight.webp",
      },
    ],
  },
  {
    id: "relaxed_standing",
    category: "standing_pose",
    categoryLabel: "立ちポーズ",
    nameJa: "リラックス立ち",
    prompt: "relaxed standing",
    memo: [
      "力を抜いた立ち姿勢",
      "日常の一コマや、穏やかで親しみやすいキャラの立ち絵に使いやすい",
      "体重のかけ方まで指定しないと普通の立ち姿に戻りやすい。笑顔（smile）との相性が良い",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-relaxed-standing.webp",
      },
    ],
  },
  {
    id: "contrapposto",
    category: "standing_pose",
    categoryLabel: "立ちポーズ",
    nameJa: "コントラポスト",
    prompt: "contrapposto",
    memo: [
      "片脚に重心を乗せる立ち姿勢",
      "腰のひねりで立体感が出やすく、モデル立ちやおしゃれなキャラに向く",
      "脚の開きが曖昧だと棒立ちに戻りやすい。全身構図（full_body）で脚まで見せると効果的",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-contrapposto.webp",
      },
    ],
  },
  {
    id: "leaning_forward",
    category: "standing_pose",
    categoryLabel: "立ちポーズ",
    nameJa: "前かがみ",
    prompt: "leaning forward",
    memo: [
      "前に身を乗り出す姿勢",
      "興味や話しかける場面で使いやすく、親しみのある印象になりやすい",
      "角度が強いと背中が丸まりやすい。斜め構図（three_quarter_view）だと立体感が出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-leaning-forward.webp",
      },
    ],
  },
  {
    id: "leaning_to_the_side",
    category: "standing_pose",
    categoryLabel: "立ちポーズ",
    nameJa: "横に傾く",
    prompt: "leaning to the side",
    memo: [
      "横へ傾く姿勢",
      "壁にもたれる場面や、気だるい・色っぽい雰囲気のキャラに使いやすい",
      "傾きが弱いとただの立ち姿になりやすい。横向き（side_view）では傾きが伝わりにくいこともある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-leaning-to-the-side.webp",
      },
    ],
  },
  {
    id: "bent_over",
    category: "standing_pose",
    categoryLabel: "立ちポーズ",
    nameJa: "体を曲げる",
    prompt: "bent over",
    memo: [
      "体を前に大きく曲げる姿勢",
      "お辞儀や、物を拾う・覗き込む場面で使いやすい",
      "顔が見えにくくなりやすいので、表情を見せたいときは斜めや横からの構図と合わせると良い",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-bent-over.webp",
      },
    ],
  },
  {
    id: "arched_back",
    category: "standing_pose",
    categoryLabel: "立ちポーズ",
    nameJa: "背中を反らす",
    prompt: "arched back",
    memo: [
      "背中を反らせる姿勢",
      "ストレッチや、驚き・うっとりした場面で映えるポーズ",
      "腰の反りが強いと体勢が崩れやすい。全身構図（full_body）で体のライン全体を見せると伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-arched-back.webp",
      },
    ],
  },
  {
    id: "looking_back",
    category: "standing_pose",
    categoryLabel: "立ちポーズ",
    nameJa: "振り返る",
    prompt: "looking back",
    memo: [
      "後ろを見る姿勢",
      "呼び止められる場面や、別れ際の振り返りに使いやすい",
      "顔の向きが中途半端になりやすい。後ろ姿（from_behind）と組み合わせると振り返りが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-looking-back.webp",
      },
    ],
  },
  {
    id: "sitting",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "座る",
    prompt: "sitting",
    memo: [
      "基本の座り姿勢",
      "椅子や床など座る場所を足すと場面が決まりやすい",
      "場所の指定がないと座り方が曖昧になりやすい。全身構図（full_body）で脚まで見せると安定しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-sitting.webp",
      },
    ],
  },
  {
    id: "on_ground",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "地面に座る",
    prompt: "on ground",
    memo: [
      "地面に座る姿勢",
      "屋外や床に座る日常シーンで使いやすく、くつろいだ印象になる",
      "脚の形まで指定しないと座り方がぶれやすい。全身構図（full_body）で脚まで見せると安定しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-on-ground.webp",
      },
    ],
  },
  {
    id: "knees_up",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "膝を立てる",
    prompt: "knees up",
    memo: [
      "膝を立てて座る姿勢",
      "体育座りや、考え込む・落ち込む場面で使いやすい",
      "膝の位置が崩れると座り方が曖昧になりやすい。悲しい顔（sad）と合わせると心情が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-knees-up.webp",
      },
    ],
  },
  {
    id: "one_knee_up",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "片膝を立てる",
    prompt: "one knee up",
    memo: [
      "片膝を立てる座り方",
      "片膝立ちの待機姿勢として、戦士や冒険者キャラの構えに使いやすい",
      "両膝が立った形になりやすい。全身構図（full_body）で脚の形を見せると区別がつきやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-one-knee-up.webp",
      },
    ],
  },
  {
    id: "crossed_legs",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "脚を組む",
    prompt: "crossed legs",
    memo: [
      "脚を組む・交差させる座り姿勢",
      "余裕のある態度や、上品・高慢なキャラの座り方に使いやすい",
      "脚の交差が崩れやすい。得意げ（smug）やニヤリ（smirk）と合わせると態度が際立ちやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-crossed-legs.webp",
      },
    ],
  },
  {
    id: "legs_folded",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "脚を折りたたむ",
    prompt: "legs folded",
    memo: [
      "脚を折りたたむ座り方",
      "正座に近い落ち着いた座り方で、和風の場面や丁寧な印象に使いやすい",
      "脚の折り方が曖昧になりやすい。正座（seiza）との違いは脚の形まで指定すると伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-legs-folded.webp",
      },
    ],
  },
  {
    id: "seiza",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "正座",
    prompt: "seiza",
    memo: [
      "正座の姿勢",
      "和室や式典・面接の場面で使いやすく、礼儀正しい印象のキャラに向く",
      "足先の重なりが崩れるとあぐら寄りになることもある。和服系の服装と合わせると場面が締まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-seiza.webp",
      },
    ],
  },
  {
    id: "wariza",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "割座",
    prompt: "wariza",
    memo: [
      "割座の姿勢",
      "女の子らしい座り方として、可愛らしいキャラの日常シーンに使いやすい",
      "脚の開き方が崩れやすく、膝を立てる（knees_up）と混ざりやすい。脚の形まで指定すると安定しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-wariza.webp",
      },
    ],
  },
  {
    id: "yokozuwari",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "横座り",
    prompt: "yokozuwari",
    memo: [
      "横座りの姿勢",
      "脚を横に流す女性らしい座り方で、おしとやか・上品なキャラの日常シーンに使いやすい",
      "脚の向きが崩れやすい。横向き（side_view）では脚の流れが見えにくいこともある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-yokozuwari.webp",
      },
    ],
  },
  {
    id: "indian_style",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "あぐら",
    prompt: "indian style",
    memo: [
      "あぐら系の座り方",
      "くつろいだ場面や、男の子・気さくなキャラの座り方に使いやすい",
      "脚の組み方が崩れやすい。リラックスした表情や日常の服装と合わせると自然な印象になりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-indian-style.webp",
      },
    ],
  },
  {
    id: "hugging_own_legs",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "膝を抱える",
    prompt: "hugging own legs",
    memo: [
      "膝を抱えて座る姿勢",
      "落ち込んだり、ひとりで考え込んだりする場面で使いやすい",
      "腕と脚の絡みが崩れやすい。悲しい顔（sad）や涙ぐむ（tearing_up）と合わせると心情が強く伝わる",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hugging-own-legs.webp",
      },
    ],
  },
  {
    id: "on_chair",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "椅子に座る",
    prompt: "on chair",
    memo: [
      "椅子に座る姿勢",
      "教室やオフィス、カフェの日常シーンで出番が多く、No.73バリスタなど職業系の服装とも合う",
      "椅子まで指定しないと場所が曖昧になりやすい。全身（full_body）で椅子まで見せると安定しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-on-chair.webp",
      },
    ],
  },
  {
    id: "leaning_back_sitting",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "座って後ろにもたれる",
    prompt: "leaning back",
    memo: [
      "座った状態で後ろに寄りかかる姿勢",
      "くつろぎや、余裕・うんざりした態度の場面で使いやすい",
      "背もたれの有無で印象が変わりやすい。ため息（sigh）と合わせると態度が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-leaning-back-sitting.webp",
      },
    ],
  },
  {
    id: "sitting_backwards",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "後ろ向きに座る",
    prompt: "sitting backwards",
    memo: [
      "後ろ向きに座る姿勢",
      "椅子の背もたれ越しや、背中を見せたい場面で使いやすい",
      "顔が見えにくくなりやすい。後ろ姿（from_behind）と組み合わせると背中の印象が際立ちやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-sitting-backwards.webp",
      },
    ],
  },
  {
    id: "lounging",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "くつろいで座る",
    prompt: "lounging",
    memo: [
      "くつろいで座る姿勢",
      "ソファやベッドでのんびりする場面で使いやすく、親しみのある印象になる",
      "座り方がぶれやすい。リラックス立ち（relaxed_standing）より崩した座り方に使う",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-lounging.webp",
      },
    ],
  },
  {
    id: "arm_support",
    category: "sitting_pose",
    categoryLabel: "座りポーズ",
    nameJa: "腕で支える",
    prompt: "arm support",
    memo: [
      "手や腕で体を支える姿勢",
      "床に手をついて座る場面や、疲れて体を支える仕草に使いやすい",
      "手の形が崩れやすい。手の指まで見せたいときは上半身（upper_body）より近い構図が向く",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-arm-support.webp",
      },
    ],
  },
  {
    id: "lying",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "横たわる",
    prompt: "lying",
    memo: [
      "横たわる基本姿勢",
      "寝転ぶ場面の基本形で、屋外や室内のくつろぎシーンに使いやすい",
      "向きまで指定しないと寝方が曖昧になりやすい。全身（full_body）で体全体を見せると伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-lying.webp",
      },
    ],
  },
  {
    id: "on_back",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "仰向け",
    prompt: "on back",
    memo: [
      "仰向けに寝る姿勢",
      "空を見上げる場面や、眠る・休むシーンで使いやすい",
      "上向きで表情が見えにくいこともある。見上げる（looking_up）と合わせると視線が決まる",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-on-back.webp",
      },
    ],
  },
  {
    id: "on_stomach",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "うつ伏せ",
    prompt: "on stomach",
    memo: [
      "うつ伏せの姿勢",
      "本を読む・寝転んで遊ぶ場面や、ぐったりした様子に使いやすい",
      "顔が下向きになりやすい。顔を見せたいときは横向き（side_view）や斜めからの構図と合わせると良い",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-on-stomach.webp",
      },
    ],
  },
  {
    id: "on_side",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "横向き",
    prompt: "on side",
    memo: [
      "横向きに寝る姿勢",
      "添い寝や、丸まって眠る場面で使いやすく、安心感のある寝姿になりやすい",
      "向きが曖昧になりやすい。胎児姿勢（fetal_position）と重ねると丸まった寝姿になりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-on-side.webp",
      },
    ],
  },
  {
    id: "on_floor",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "床上",
    prompt: "on floor",
    memo: [
      "床上の姿勢",
      "床に寝転ぶ場面の基本形で、部屋でのくつろぎや倒れ込むシーンに使いやすい",
      "床の質感まで指定しないと場所が曖昧になりやすい。横たわる（lying）と重ねると寝転ぶ形が安定しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-on-floor.webp",
      },
    ],
  },
  {
    id: "on_bed",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "ベッド上",
    prompt: "on bed",
    memo: [
      "ベッド上の姿勢",
      "ベッドで眠る・くつろぐ場面で使いやすく、寝室シーンの基本形",
      "ベッドの指定がないと場所が曖昧になりやすい。眠そうな表情（sleepy）と合わせると場面が決まる",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-on-bed.webp",
      },
    ],
  },
  {
    id: "head_on_pillow",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "枕に頭を乗せる",
    prompt: "head on pillow",
    memo: [
      "枕に頭を乗せる姿勢",
      "眠る直前や、目覚めたばかりの場面で使いやすく、穏やかな寝起きの印象になる",
      "枕の位置がずれやすい。ベッド上（on_bed）と重ねると寝室の場面が安定しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-head-on-pillow.webp",
      },
    ],
  },
  {
    id: "sleeping",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "寝ている",
    prompt: "sleeping",
    memo: [
      "寝ている姿勢",
      "睡眠シーンの基本形で、穏やかな寝顔を見せたい場面に使いやすい",
      "目を閉じた顔になりにくいこともある。眠そうな表情（sleepy）を足すと寝ている印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-sleeping.webp",
      },
    ],
  },
  {
    id: "fetal_position",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "胎児姿勢",
    prompt: "fetal position",
    memo: [
      "体を丸めた寝姿勢",
      "不安や寒さで丸まる場面や、赤ちゃんのような寝姿に使いやすい",
      "丸まり方が弱いとただの横向き寝になりやすい。横向き（on_side）と重ねると丸まった形が安定しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-fetal-position.webp",
      },
    ],
  },
  {
    id: "all_fours",
    category: "lying_floor_pose",
    categoryLabel: "寝そべり・床ポーズ",
    nameJa: "四つん這い",
    prompt: "all fours",
    memo: [
      "四つん這いの姿勢",
      "這い始める場面や、床を探す・うなだれる場面で使いやすい",
      "手足の配置が崩れやすい。全身構図（full_body）で手足の位置まで見せると伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-all-fours.webp",
      },
    ],
  },
  {
    id: "walking",
    category: "action_pose",
    categoryLabel: "動き・アクション",
    nameJa: "歩く",
    prompt: "walking",
    memo: [
      "歩く動き",
      "移動シーンの基本形で、街歩きや登下校の場面に使いやすい",
      "脚の動きが止まった姿になりやすい。全身（full_body）で脚まで見せると歩いている印象になる",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-walking.webp",
      },
    ],
  },
  {
    id: "running",
    category: "action_pose",
    categoryLabel: "動き・アクション",
    nameJa: "走る",
    prompt: "running",
    memo: [
      "走る動き",
      "急ぐ場面や運動シーン、追いかける場面で使いやすく、勢いのある印象になる",
      "脚の動きが曖昧だと立ち姿に戻りやすい。ダッシュ（dashing）より軽い走りの印象に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-running.webp",
      },
    ],
  },
  {
    id: "dashing",
    category: "action_pose",
    categoryLabel: "動き・アクション",
    nameJa: "ダッシュ",
    prompt: "dashing",
    memo: [
      "勢いよく走り出す動き",
      "追いかけっこや、スタートダッシュの場面で使いやすい",
      "体の前傾が弱いとただの走りになりやすい。走る（running）より勢いの強い動きにしたいときに使う",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-dashing.webp",
      },
    ],
  },
  {
    id: "jumping",
    category: "action_pose",
    categoryLabel: "動き・アクション",
    nameJa: "ジャンプ",
    prompt: "jumping",
    memo: [
      "ジャンプする動き",
      "喜びの跳躍や、飛び越える場面で使いやすい",
      "着地の瞬間になりやすい。全身構図（full_body）で体全体を見せると跳んでいる印象が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-jumping.webp",
      },
    ],
  },
  {
    id: "dancing",
    category: "action_pose",
    categoryLabel: "動き・アクション",
    nameJa: "踊る",
    prompt: "dancing",
    memo: [
      "踊る動き",
      "ダンスシーンや、お祭り・ライブなど楽しい場面で使いやすく、華やかな印象になる",
      "腕や脚の動きが崩れやすい。大きく笑う（laughing）と合わせると楽しさが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-dancing.webp",
      },
    ],
  },
  {
    id: "stretching",
    category: "action_pose",
    categoryLabel: "動き・アクション",
    nameJa: "ストレッチ",
    prompt: "stretching",
    memo: [
      "全身を伸ばす姿勢",
      "朝の目覚めや、運動前後の場面で使いやすく、すっきりした印象になる",
      "腕の伸ばし方が曖昧になりやすい。背中を反らす（arched_back）と重ねると伸びの印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-stretching.webp",
      },
    ],
  },
  {
    id: "crawling",
    category: "action_pose",
    categoryLabel: "動き・アクション",
    nameJa: "這う",
    prompt: "crawling",
    memo: [
      "這う動き",
      "赤ちゃんのハイハイや、狭い場所を進む場面で使いやすく、幼い印象になりやすい",
      "手足の配置が崩れやすい。四つん這い（all_fours）と重ねると這う形が安定しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-crawling.webp",
      },
    ],
  },
  {
    id: "falling",
    category: "action_pose",
    categoryLabel: "動き・アクション",
    nameJa: "倒れる",
    prompt: "falling",
    memo: [
      "倒れる・落ちる動き",
      "転ぶ場面や、力尽きて倒れるシーンで使いやすい",
      "倒れた後の横たわりになりやすい。驚いた顔（surprised）と合わせると転倒の勢いが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-falling.webp",
      },
    ],
  },
  {
    id: "arm_up",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "片腕を上げる",
    prompt: "arm up",
    memo: [
      "片腕を上げる",
      "挙手や呼びかけの場面で使いやすく、元気なキャラの挨拶や注目を集めたい構図に合う",
      "上げた腕が画面外へ切れやすいので、全身（full_body）や腰上（waist_up_shot）など腕の収まる構図と合わせやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-arm-up.webp",
      },
    ],
  },
  {
    id: "arms_up",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "両腕を上げる",
    prompt: "arms up",
    memo: [
      "両腕を上げる",
      "万歳や喜びを表す場面で使いやすく、元気なキャラの感情表現に向く",
      "両腕が対称に上がりにくく、片腕だけの形になることがある。笑顔（smile）と合わせると喜びが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-arms-up.webp",
      },
    ],
  },
  {
    id: "hands_up",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "両手を上げる",
    prompt: "hands up",
    memo: [
      "両手を上げる",
      "降参や驚き、応援の場面など、両手のひらを見せるポーズとして使いやすい",
      "手のひらの向きがぶれやすく、指の形が崩れることがある。驚いた表情（surprised）と合わせると戸惑いが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-up.webp",
      },
    ],
  },
  {
    id: "outstretched_arm",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "片腕を伸ばす",
    prompt: "outstretched arm",
    memo: [
      "片腕を伸ばす",
      "何かを指し示す場面や、相手へ手を差し伸べる場面で使いやすい",
      "腕の向きが正面か横かで印象が変わりやすい。横向き（side_view）では腕の長さが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-outstretched-arm.webp",
      },
    ],
  },
  {
    id: "outstretched_arms",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "両腕を伸ばす",
    prompt: "outstretched arms",
    memo: [
      "両腕を伸ばす",
      "歓迎や抱擁の前触れなど、両腕を広げる場面で使いやすく、開放的な印象になる",
      "両腕の対称性が崩れやすく、片腕だけ伸びた形になることがある。全身（full_body）と合わせると腕の広がりが見せやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-outstretched-arms.webp",
      },
    ],
  },
  {
    id: "outstretched_hand",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "手を差し出す",
    prompt: "outstretched hand",
    memo: [
      "手を差し出す",
      "握手や物を渡す場面など、相手への働きかけを表したいときに使いやすい",
      "手のひらの向きがぶれやすく、指が崩れることがある。見つめる視線（looking_at_viewer）と合わせると呼びかけが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-outstretched-hand.webp",
      },
    ],
  },
  {
    id: "reaching",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "手を伸ばす",
    prompt: "reaching",
    memo: [
      "手を伸ばす",
      "届かない物へ手を伸ばす場面や、憧れを表す構図で使いやすい",
      "伸ばす先が決まっていないと腕の向きが曖昧になりやすい。視線の先にある物（looking_at_object）と合わせると意図が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-reaching.webp",
      },
    ],
  },
  {
    id: "reaching_towards_viewer",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "viewer方向へ手を伸ばす",
    prompt: "reaching towards viewer",
    memo: [
      "viewer方向へ手を伸ばす",
      "視聴者へ手を差し伸べる構図で、誘いや助けを求める場面に使いやすい",
      "手が大きく描かれやすく、指の形が崩れることがある。視点構図（pov）と合わせると臨場感が出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-reaching-towards-viewer.webp",
      },
    ],
  },
  {
    id: "waving",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "手を振る",
    prompt: "waving",
    memo: [
      "手を振る",
      "別れや再会の挨拶など、親しみのある場面で使いやすく、明るいキャラの基本ポーズになる",
      "手の動きが伝わりにくく、ただ腕を上げた形になることがある。笑顔（smile）やにっこり笑う（grin）と合わせると挨拶らしくなりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-waving.webp",
      },
    ],
  },
  {
    id: "beckoning",
    category: "raised_extended_arms",
    categoryLabel: "上げる・伸ばす腕",
    nameJa: "手招き",
    prompt: "beckoning",
    memo: [
      "手招きする",
      "誰かを呼び寄せる場面で使いやすく、秘密めいた誘いや内緒話の前触れにも合う",
      "手の向きが相手側か自分側かで意味が変わりやすい。いたずらっぽい笑み（smirk）と合わせると誘う雰囲気が出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-beckoning.webp",
      },
    ],
  },
  {
    id: "crossed_arms",
    category: "bent_crossed_arms",
    categoryLabel: "曲げる・組む腕",
    nameJa: "腕を組む",
    prompt: "crossed arms",
    memo: [
      "腕を組む",
      "自信や不満、考え込む場面で使いやすく、堂々としたキャラや強気なキャラに合う",
      "腕の重なりが崩れやすく、肘の位置が曖昧になることがある。真剣な表情（serious）と合わせると威厳が出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-crossed-arms.webp",
      },
    ],
  },
  {
    id: "one_arm_across_chest",
    category: "bent_crossed_arms",
    categoryLabel: "曲げる・組む腕",
    nameJa: "片腕を胸の前へ",
    prompt: "one arm across chest",
    memo: [
      "片腕を胸の前に置く",
      "考え込む場面や、もう片方の腕を添える仕草として使いやすく、落ち着いた印象になる",
      "腕を組む（crossed_arms）と近いが、こちらは片腕だけの控えめな形になりやすい。困った表情（worried）と合わせると悩む様子が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-one-arm-across-chest.webp",
      },
    ],
  },
  {
    id: "arm_behind_back",
    category: "bent_crossed_arms",
    categoryLabel: "曲げる・組む腕",
    nameJa: "片腕を背中側へ",
    prompt: "arm behind back",
    memo: [
      "片腕を背中側へ回す",
      "礼儀正しい立ち姿や、後ろ手を組む場面で使いやすく、落ち着いたキャラに合う",
      "背中側の腕が正面からは見えにくく、腕が消えた形になることがある。後ろ姿（from_behind）と合わせると腕の位置が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-arm-behind-back.webp",
      },
    ],
  },
  {
    id: "arms_behind_back",
    category: "bent_crossed_arms",
    categoryLabel: "曲げる・組む腕",
    nameJa: "両腕を背中側へ",
    prompt: "arms behind back",
    memo: [
      "両腕を背中側へ回す",
      "後ろ手を組む立ち姿で、慇懃な執事風やお嬢様風のキャラに使いやすい",
      "片腕を背中側へ（arm_behind_back）と近いが、こちらは両腕を揃える分だけ格式ばった印象になりやすい。全身（full_body）と合わせると立ち姿が整いやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-arms-behind-back.webp",
      },
    ],
  },
  {
    id: "hand_on_own_head",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "頭に片手",
    prompt: "hand on own head",
    memo: [
      "頭に片手を置く",
      "困ったときや照れたときの仕草として使いやすく、頭を抱えるほどではない軽い戸惑いに合う",
      "手が頭にめり込む形になりやすい。困った表情（worried）や照れ（embarrassed）と合わせると戸惑いが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-head.webp",
      },
    ],
  },
  {
    id: "hands_on_own_head",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "頭に両手",
    prompt: "hands on own head",
    memo: [
      "頭に両手を置く",
      "驚きや動揺の場面で使いやすく、頭を抱える強い戸惑いや慌てた様子を表せる",
      "頭に片手（hand_on_own_head）と近いが、こちらは両手分の戸惑いの強さが出やすい。驚いた表情（surprised）と合わせると動揺が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-on-own-head.webp",
      },
    ],
  },
  {
    id: "arm_behind_head",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "腕を頭の後ろへ",
    prompt: "arm behind head",
    memo: [
      "腕を頭の後ろへ回す",
      "照れ笑いや気楽な立ち姿で使いやすく、明るくおおらかなキャラに合う",
      "腕が頭の後ろに回りにくく、ただ腕を上げた形になることがある。照れた笑顔（embarrassed_smile）と合わせると照れが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-arm-behind-head.webp",
      },
    ],
  },
  {
    id: "arms_behind_head",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "両腕を頭の後ろへ",
    prompt: "arms behind head",
    memo: [
      "両腕を頭の後ろへ回す",
      "くつろいだ姿勢や余裕のある立ち姿で使いやすく、のんきなキャラの決めポーズになる",
      "腕を頭の後ろへ（arm_behind_head）と近いが、こちらは両腕分のゆったりした印象になりやすい。眠そうな表情（sleepy）と合わせるとくつろいだ雰囲気が出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-arms-behind-head.webp",
      },
    ],
  },
  {
    id: "scratching_head",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "頭をかく",
    prompt: "scratching head",
    memo: [
      "頭をかく",
      "照れや困惑の場面で使いやすく、軽い戸惑いを表す定番の仕草になる",
      "手が髪に埋もれて見えにくくなることがある。照れた表情（embarrassed）や困った表情（confused）と合わせると戸惑いが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-scratching-head.webp",
      },
    ],
  },
  {
    id: "hand_in_own_hair",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "髪に片手",
    prompt: "hand in own hair",
    memo: [
      "髪に手を入れる",
      "髪をかき上げる仕草や、色気のある場面で使いやすく、大人っぽいキャラに合う",
      "手が髪に埋もれて指が見えにくくなることがある。ロングヘア（long_hair）と合わせると髪の流れが見せやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-in-own-hair.webp",
      },
    ],
  },
  {
    id: "hands_in_own_hair",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "髪に両手",
    prompt: "hands in own hair",
    memo: [
      "両手を髪に入れる",
      "髪を両手でかき上げる仕草で、悩みや動揺を表す場面にも使いやすい",
      "髪に片手（hand_in_own_hair）と近いが、こちらは両手分の強い感情が出やすい。長い髪（long_hair）では手が髪に埋もれやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-in-own-hair.webp",
      },
    ],
  },
  {
    id: "playing_with_own_hair",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "髪をいじる",
    prompt: "playing with own hair",
    memo: [
      "髪をいじる",
      "毛先をいじる仕草で、照れや退屈、考え事の場面に使いやすく、女性らしい印象になる",
      "指と毛束の絡みが崩れやすく、髪を触っているか分かりにくいことがある。照れた表情（shy）と合わせると初々しさが出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-playing-with-own-hair.webp",
      },
    ],
  },
  {
    id: "twirling_hair",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "髪を指で巻く",
    prompt: "twirling hair",
    memo: [
      "髪を指で巻く",
      "毛先を指に巻きつける仕草で、照れや甘えた雰囲気を出したい場面に使いやすい",
      "指に巻いた毛束の形が崩れやすく、ただ髪に触れた形になることがある。髪をいじる（playing_with_own_hair）と近いが、こちらは指先の動きが中心になる",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-twirling-hair.webp",
      },
    ],
  },
  {
    id: "tying_hair",
    category: "hair_head_hands",
    categoryLabel: "髪・頭まわりの手",
    nameJa: "髪を結ぶ",
    prompt: "tying hair",
    memo: [
      "髪を結ぶ",
      "髪を結ぶ途中の仕草で、準備や身支度をする場面に使いやすく、日常の一コマになる",
      "結ぶ途中の髪の形が崩れやすく、すでに結んだ髪型になることがある。ポニーテール（ponytail）と合わせると結ぶ動作が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-tying-hair.webp",
      },
    ],
  },
  {
    id: "hand_on_own_cheek",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "頬に片手",
    prompt: "hand on own cheek",
    memo: [
      "片手を頬に当てる",
      "考え込む場面や、頬杖に近い仕草で使いやすく、落ち着いた印象のキャラに合う",
      "手が頬にめり込む形になりやすい。バストアップ（bust_up_shot）では手と頬の位置が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-cheek.webp",
      },
    ],
  },
  {
    id: "hands_on_own_cheeks",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "頬に両手",
    prompt: "hands on own cheeks",
    memo: [
      "両手を頬に当てる",
      "驚きや喜びで頬を包む仕草で、かわいらしい反応を出したい場面に使いやすい",
      "頬に片手（hand_on_own_cheek）と近いが、こちらは両手分の感情の強さが出やすい。驚いた表情（surprised）と合わせると反応が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-on-own-cheeks.webp",
      },
    ],
  },
  {
    id: "hand_on_own_chin",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "顎に片手",
    prompt: "hand on own chin",
    memo: [
      "片手を顎に当てる",
      "考え込む場面の定番で、思案するキャラや知的なキャラに使いやすい",
      "手が顎にめり込む形になりやすい。真剣な表情（serious）と合わせると考え込む様子が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-chin.webp",
      },
    ],
  },
  {
    id: "hands_on_own_chin",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "顎に両手",
    prompt: "hands on own chin",
    memo: [
      "両手を顎に添える",
      "両手で顎を支える仕草で、深く考え込む場面や、うっとりした様子に使いやすい",
      "顎に片手（hand_on_own_chin）と近いが、こちらは両手分の支える形が強調されやすい。うっとりした目（sparkling_eyes）と合わせると憧れが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-on-own-chin.webp",
      },
    ],
  },
  {
    id: "resting_chin_on_hand",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "顎を手に乗せる",
    prompt: "resting chin on hand",
    memo: [
      "顎を手に乗せる",
      "頬杖の仕草で、退屈や考え事の場面に使いやすく、くつろいだ印象になる",
      "顎に片手（hand_on_own_chin）と近いが、こちらは手の上に顎を乗せて支える形になりやすい。眠そうな表情（sleepy）と合わせると退屈な様子が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-resting-chin-on-hand.webp",
      },
    ],
  },
  {
    id: "hand_on_own_face",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "顔に片手",
    prompt: "hand on own face",
    memo: [
      "顔に手を添える",
      "顔を覆いきらない軽い仕草で、照れや戸惑いを表す場面に使いやすい",
      "手が顔にめり込む形になりやすい。照れた表情（embarrassed）と合わせると戸惑いが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-face.webp",
      },
    ],
  },
  {
    id: "hands_on_own_face",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "顔に両手",
    prompt: "hands on own face",
    memo: [
      "両手を顔に添える",
      "両手で顔を包む仕草で、驚きや喜び、照れの強い反応に使いやすい",
      "顔に片手（hand_on_own_face）と近いが、こちらは両手分の感情の強さが出やすい。驚いた表情（surprised）と合わせると反応が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-on-own-face.webp",
      },
    ],
  },
  {
    id: "hand_on_own_forehead",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "額に手",
    prompt: "hand on own forehead",
    memo: [
      "額に手を当てる",
      "困ったときや頭を抱える場面で使いやすく、悩みや疲れを表す仕草になる",
      "手が額にめり込む形になりやすい。困った表情（worried）やため息（sigh）と合わせると悩む様子が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-forehead.webp",
      },
    ],
  },
  {
    id: "covering_own_mouth",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "口を覆う",
    prompt: "covering own mouth",
    memo: [
      "口を覆う",
      "驚きや秘密を漏らさない仕草で、言い間違いや動揺の場面に使いやすい",
      "手が口を覆いきれず、口元が見えた形になることがある。驚いた表情（surprised）と合わせると動揺が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-covering-own-mouth.webp",
      },
    ],
  },
  {
    id: "hand_over_mouth",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "口に手を重ねる",
    prompt: "hand over mouth",
    memo: [
      "手を口に重ねる",
      "口を覆う（covering_own_mouth）と近いが、こちらは手のひらを口に重ねる形になりやすい",
      "上品な驚きや、笑いをこらえる場面に使いやすい。やわらかい笑顔（soft_smile）と合わせると笑いをこらえる様子が出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-over-mouth.webp",
      },
    ],
  },
  {
    id: "finger_to_mouth",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "指を口元へ",
    prompt: "finger to mouth",
    memo: [
      "指を口元へ添える",
      "秘密を守る仕草や、考え込む場面で使いやすく、静かな印象のキャラに合う",
      "指が口に触れているか分かりにくい形になることがある。複数の指を口元へ（fingers_to_mouth）と近いが、こちらは1本指の控えめな形になりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-finger-to-mouth.webp",
      },
    ],
  },
  {
    id: "fingers_to_mouth",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "複数の指を口元へ",
    prompt: "fingers to mouth",
    memo: [
      "複数の指を口元へ添える",
      "指を口元へ（finger_to_mouth）と近いが、こちらは複数指で口元を押さえる形になりやすい",
      "驚きや不安の場面に使いやすく、指の本数が増える分だけ動揺の強さが出やすい。困った表情（worried）と合わせると不安が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-fingers-to-mouth.webp",
      },
    ],
  },
  {
    id: "touching_lips",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "唇に触れる",
    prompt: "touching lips",
    memo: [
      "唇に触れる",
      "唇に指を当てる仕草で、考え込む場面や、色気のある場面に使いやすい",
      "指が唇に触れているか分かりにくい形になることがある。指を口元へ（finger_to_mouth）と近いが、こちらは唇そのものに触れる形になりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-touching-lips.webp",
      },
    ],
  },
  {
    id: "biting_finger",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "指を噛む",
    prompt: "biting finger",
    memo: [
      "指を噛む",
      "不安や緊張の場面で使いやすく、幼い仕草や甘えた印象を出したいときにも合う",
      "指が口に入りすぎて形が崩れることがある。困った表情（worried）や照れた表情（shy）と合わせると不安や照れが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-biting-finger.webp",
      },
    ],
  },
  {
    id: "licking_finger",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "指を舐める",
    prompt: "licking finger",
    memo: [
      "指を舐める",
      "指先を舐める仕草で、色気や誘惑を出したい場面に使いやすい",
      "舌や指の形が崩れやすく、意図が伝わりにくい形になることがある。視線を向ける構図（looking_at_viewer）と合わせると誘う雰囲気が出やすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-licking-finger.webp",
      },
    ],
  },
  {
    id: "covering_one_eye",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "片目を覆う",
    prompt: "covering one eye",
    memo: [
      "片目を覆う",
      "片目だけを手で隠す仕草で、照れや秘密めいた雰囲気を出したい場面に使いやすい",
      "どちらの目を覆うかがぶれやすく、髪で片目を隠す形になることがある。片目を隠す髪型（hair_over_one_eye）と重ねると手と髪の役割がぶれやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-covering-one-eye.webp",
      },
    ],
  },
  {
    id: "covering_own_eyes",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "目を覆う",
    prompt: "covering own eyes",
    memo: [
      "目を覆う",
      "両目を手で覆う仕草で、恥ずかしさや見たくない場面に使いやすい。顔を覆う（covering_own_face）と近いが、こちらは目元だけを隠す形になりやすい",
      "照れた表情（embarrassed）や泣く表情（crying）と合わせると恥ずかしさや悲しみが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-covering-own-eyes.webp",
      },
    ],
  },
  {
    id: "rubbing_eyes",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "目をこする",
    prompt: "rubbing eyes",
    memo: [
      "目をこする",
      "眠気や泣いた後の仕草で使いやすく、起きたばかりや疲れた場面に合う",
      "手が目にめり込む形になりやすく、目を覆う形になることがある。眠そうな表情（sleepy）と合わせると眠気が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-rubbing-eyes.webp",
      },
    ],
  },
  {
    id: "wiping_tears",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "涙を拭う",
    prompt: "wiping tears",
    memo: [
      "涙を拭う",
      "泣いた後に涙を拭く仕草で、悲しみの余韻や立ち直る場面に使いやすい",
      "涙そのものが出にくく、手だけが顔に触れた形になることがある。涙（tears）や泣く表情（crying）と合わせると悲しみが伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-wiping-tears.webp",
      },
    ],
  },
  {
    id: "covering_own_face",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "顔を覆う",
    prompt: "covering own face",
    memo: [
      "顔全体を覆う",
      "顔を両手で覆う仕草で、恥ずかしさや落ち込みの強い反応に使いやすい",
      "手が顔を覆いきれず、顔が見えた形になることがある。照れた表情（embarrassed）や悲しい表情（sad）と合わせると感情が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-covering-own-face.webp",
      },
    ],
  },
  {
    id: "facepalm",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "顔を手で覆う",
    prompt: "facepalm",
    memo: [
      "顔を手で覆う",
      "顔を覆う（covering_own_face）と近いが、こちらは片手で顔を覆う呆れた仕草になりやすい",
      "呆れや落胆の場面に使いやすく、ため息（sigh）と合わせるとがっかりした様子が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-facepalm.webp",
      },
    ],
  },
  {
    id: "blowing_kiss",
    category: "face_hands",
    categoryLabel: "顔まわりの手",
    nameJa: "投げキッス",
    prompt: "blowing kiss",
    memo: [
      "投げキッス",
      "手にキスをして相手へ送る仕草で、別れ際の挨拶やアイドル的な場面に使いやすい",
      "手と口の位置関係が崩れやすく、ただ手を口に当てた形になることがある。ハート目（heart_eyes）やウィンク（wink）と合わせると好意が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-blowing-kiss.webp",
      },
    ],
  },
  {
    id: "hand_on_own_chest",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "胸元に片手",
    prompt: "hand on own chest",
    memo: [
      "胸元に片手を置く",
      "感動や驚き、誓いの場面で使いやすく、胸に手を当てる仕草が感情の中心になりやすい",
      "笑顔（smile）や驚いた顔（surprised）と合わせると、感情の方向がはっきりしやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-chest.webp",
      },
    ],
  },
  {
    id: "hands_on_own_chest",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "胸元に両手",
    prompt: "hands on own chest",
    memo: [
      "胸元に両手を置く",
      "喜びや感動を両手で受け止める形で、片手より感情の大きさが伝わりやすい",
      "手の重なりや指の形が崩れやすいので、バストアップ（bust_up_shot）など寄りの構図で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-on-own-chest.webp",
      },
    ],
  },
  {
    id: "clutching_chest",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "胸元を押さえる",
    prompt: "clutching chest",
    memo: [
      "胸元を押さえる",
      "苦しさや切なさ、驚きの場面で使いやすく、胸を押さえる仕草が感情の強さを示しやすい",
      "悲しい顔（sad）や泣き（crying）と合わせると、胸の痛みを伴う感情に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-clutching-chest.webp",
      },
    ],
  },
  {
    id: "hand_between_breasts",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "胸の間に手",
    prompt: "hand between breasts",
    memo: [
      "胸の間に手を置く",
      "胸元に手を添える仕草で、控えめな色気や落ち着いた印象を出したい場面に使いやすい",
      "手の位置がずれると印象が変わりやすいので、全身（full_body）など引いた構図で確かめやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-between-breasts.webp",
      },
    ],
  },
  {
    id: "hand_on_own_stomach",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "お腹に片手",
    prompt: "hand on own stomach",
    memo: [
      "お腹に片手を置く",
      "満腹感や体調の悪さ、安心感など、お腹に意識を向ける場面で使いやすい",
      "笑顔（smile）と合わせると満足感に、心配（worried）と合わせると体調不良寄りになりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-stomach.webp",
      },
    ],
  },
  {
    id: "hands_on_own_stomach",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "お腹に両手",
    prompt: "hands on own stomach",
    memo: [
      "お腹に両手を置く",
      "両手でお腹を包む形で、安心感や満たされた印象を出したい場面に使いやすい",
      "片手より手の面積が広くなるため、指の形や重なりが崩れやすいことがあり、寄りの構図で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-on-own-stomach.webp",
      },
    ],
  },
  {
    id: "hand_on_own_shoulder",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "自分の肩に手",
    prompt: "hand on own shoulder",
    memo: [
      "自分の肩に手を置く",
      "自分を励ます仕草や、肩の痛み・疲れを示す場面で使いやすく、控えめな感情表現になる",
      "手と肩の位置関係がずれると腕の形が崩れやすいので、全身（full_body）で確かめやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-shoulder.webp",
      },
    ],
  },
  {
    id: "hand_on_own_arm",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "自分の腕に手",
    prompt: "hand on own arm",
    memo: [
      "自分の腕に手を置く",
      "腕を押さえる仕草で、不安や寒さ、照れなど、身体を守るような印象を出したい場面に使いやすい",
      "恥ずかしそう（embarrassed）や控えめな表情（shy）と合わせると、内気な印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-arm.webp",
      },
    ],
  },
  {
    id: "hugging_own_arms",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "自分の腕を抱く",
    prompt: "hugging own arms",
    memo: [
      "自分の腕を抱く",
      "自分を抱きしめる仕草で、不安や寒さ、寂しさなど心細さを出したい場面に使いやすい",
      "腕の重なりが複雑になるため、手や指の形が崩れやすいことがあり、引いた構図で全体を確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hugging-own-arms.webp",
      },
    ],
  },
  {
    id: "own_hands_clasped",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "手を組む",
    prompt: "own hands clasped",
    memo: [
      "手を組む",
      "丁寧な立ち姿や、祈り・緊張など落ち着いた印象を出したい場面で使いやすい",
      "指の絡み方が崩れやすいので、バストアップ（bust_up_shot）など手元が見える構図で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-own-hands-clasped.webp",
      },
    ],
  },
  {
    id: "interlocked_fingers",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "指を絡める",
    prompt: "interlocked fingers",
    memo: [
      "指を絡める",
      "手を組む（own_hands_clasped）より指の絡みが主役で、緊張や祈り、期待の場面で使いやすい",
      "指の本数や絡み方が崩れやすいことがあるので、手元を大きく見せる構図で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-interlocked-fingers.webp",
      },
    ],
  },
  {
    id: "palms_together",
    category: "front_body_hands",
    categoryLabel: "胸・体の前の手",
    nameJa: "手のひらを合わせる",
    prompt: "palms together",
    memo: [
      "手のひらを合わせる",
      "合掌の形で、祈りやお願い、感謝の場面で使いやすく、落ち着いた丁寧な印象になりやすい",
      "指の向きや手のひらの重なりが崩れやすいので、手元が見える構図で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-palms-together.webp",
      },
    ],
  },
  {
    id: "arms_at_sides",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "両腕を体の横へ",
    prompt: "arms at sides",
    memo: [
      "両腕を体の横に下ろす",
      "自然な立ち姿の基本形で、キャラ紹介や立ち絵の土台として使いやすい",
      "腕の位置が身体から離れすぎると不自然になりやすいので、全身（full_body）で確かめやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-arms-at-sides.webp",
      },
    ],
  },
  {
    id: "hand_on_own_hip",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "腰に片手",
    prompt: "hand on own hip",
    memo: [
      "片手を腰に置く",
      "自信や余裕、少し偉そうな印象を出したい場面で使いやすく、立ち姿の定番になる",
      "得意げ（smug）や笑顔（smile）と合わせると、堂々とした印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-hip.webp",
      },
    ],
  },
  {
    id: "hands_on_own_hips",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "腰に両手",
    prompt: "hands on own hips",
    memo: [
      "両手を腰に置く",
      "両手で腰を押さえる形で、片手より堂々とした印象や、呆れた・叱る場面の強さが出やすい",
      "怒り顔（angry）やイラッとした表情（annoyed）と合わせると、叱るような印象に寄りやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-on-own-hips.webp",
      },
    ],
  },
  {
    id: "hand_on_own_waist",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "ウエストに片手",
    prompt: "hand on own waist",
    memo: [
      "片手をウエストに置く",
      "腰に片手（hand_on_own_hip）より細い位置に手を置く形で、すらりとした立ち姿に見せやすい",
      "腰に片手と混同されやすいことがあるので、手の位置を意識して選ぶと狙いが定まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-waist.webp",
      },
    ],
  },
  {
    id: "hands_on_own_waist",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "ウエストに両手",
    prompt: "hands on own waist",
    memo: [
      "両手をウエストに置く",
      "両手でウエストを押さえる形で、腰に両手（hands_on_own_hips）より細身で上品な印象に寄りやすい",
      "手の位置がずれると腰に両手との差が出にくいので、全身（full_body）で確かめやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-on-own-waist.webp",
      },
    ],
  },
  {
    id: "hand_in_pocket",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "片手をポケットに入れる",
    prompt: "hand in pocket",
    memo: [
      "片手をポケットに入れる",
      "気だるさや余裕、照れ隠しなど、片手を隠すことでこなれた印象を出したい場面に使いやすい",
      "服にポケットがないと手の行き場がなくなりやすいので、ポケットのある服装と合わせやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-in-pocket.webp",
      },
    ],
  },
  {
    id: "hands_in_pockets",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "両手をポケットに入れる",
    prompt: "hands in pockets",
    memo: [
      "両手をポケットに入れる",
      "両手を隠す形で、片手をポケットに入れる（hand_in_pocket）より気だるさや無関心さが強く出やすい",
      "両腕の形が単調になりやすいので、表情や視線の指定で印象に変化を付けやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-in-pockets.webp",
      },
    ],
  },
  {
    id: "hand_on_own_thigh",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "太ももに片手",
    prompt: "hand on own thigh",
    memo: [
      "片手を太ももに置く",
      "立ち姿やくつろいだ場面で太ももに手を添える形で、落ち着いた印象を出したいときに使いやすい",
      "手の位置が太ももの内側に寄ると意図が変わることがあるので、脚の開き具合に注意しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-thigh.webp",
      },
    ],
  },
  {
    id: "hands_on_own_thighs",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "太ももに両手",
    prompt: "hands on own thighs",
    memo: [
      "両手を太ももに置く",
      "両手で太ももを押さえる形で、片手より身体を支えるような落ち着いた印象に寄りやすい",
      "膝を開く（knees_apart）と合わせると、脚の開きが強調されやすいので、構図の意図を確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hands-on-own-thighs.webp",
      },
    ],
  },
  {
    id: "hand_on_own_ass",
    category: "waist_side_hands",
    categoryLabel: "腰・横まわりの手",
    nameJa: "お尻に手",
    prompt: "hand on own ass",
    memo: [
      "お尻に手を置く",
      "お尻に手を当てる仕草で、挑発的・色気のある印象を出したい場面に使いやすい",
      "手の位置や身体の向きで印象が大きく変わりやすいので、全身（full_body）で全体のバランスを確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-hand-on-own-ass.webp",
      },
    ],
  },
  {
    id: "legs_apart",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "足を離して立つ",
    prompt: "legs apart",
    memo: [
      "足を離して立つ",
      "堂々とした立ち姿の基本形で、自信のあるキャラや、安定感を出したい場面に使いやすい",
      "足の開き具合はモデルでぶれやすいので、全身（full_body）で脚全体のバランスを確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-legs-apart.webp",
      },
    ],
  },
  {
    id: "pigeon_toed",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "内股",
    prompt: "pigeon-toed",
    memo: [
      "内股",
      "つま先を内側に向ける形で、照れや幼さ、可愛さを出したい場面で使いやすい",
      "恥ずかしそう（embarrassed）や赤面（blush）と合わせると、照れた印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-pigeon-toed.webp",
      },
    ],
  },
  {
    id: "bent_knees",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "膝を曲げる",
    prompt: "bent knees",
    memo: [
      "膝を曲げる",
      "膝を軽く曲げる形で、動きの途中や、身をかがめるような場面で使いやすい",
      "膝の曲げ具合が分かりにくいことがあるので、全身（full_body）で脚の形を確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-bent-knees.webp",
      },
    ],
  },
  {
    id: "knees_apart",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "膝を開く",
    prompt: "knees apart",
    memo: [
      "膝を開く",
      "膝を開いた形で、くつろいだ姿勢や、脚の開き自体を見せたい場面で使いやすい",
      "脚の開きが大きいと座り姿にも見えやすいので、全身の構図で姿勢の意図を確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-knees-apart.webp",
      },
    ],
  },
  {
    id: "knee_up",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "膝を上げる",
    prompt: "knee up",
    memo: [
      "膝を上げる",
      "片膝を上げる形で、動きのある場面や元気な印象を出したいときに使いやすい",
      "片脚を上げる（one_leg_up）より膝を曲げた形になりやすく、脚のバランスが崩れやすいことがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-knee-up.webp",
      },
    ],
  },
  {
    id: "one_leg_bent",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "片脚を曲げる",
    prompt: "one leg bent",
    memo: [
      "片脚を曲げる",
      "片脚だけを曲げる形で、くつろいだ立ち姿や、動きの途中の姿勢に使いやすい",
      "曲げる脚と軸足の区別がつきにくいことがあるので、全身（full_body）で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-one-leg-bent.webp",
      },
    ],
  },
  {
    id: "one_leg_up",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "片脚を上げる",
    prompt: "one leg up",
    memo: [
      "片脚を上げる",
      "片脚を上げる形で、踊りや運動など動きの大きい場面で使いやすく、脚の動き自体が見せ場になりやすい",
      "膝を上げる（knee_up）より脚全体が上がりやすく、バランスが崩れやすいことがある",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-one-leg-up.webp",
      },
    ],
  },
  {
    id: "leg_lift",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "脚を持ち上げる",
    prompt: "leg lift",
    memo: [
      "脚を持ち上げる",
      "脚を持ち上げる動きで、運動やダンスなど、脚の動き自体を見せたい場面に使いやすい",
      "片脚を上げる（one_leg_up）と近いが、こちらは持ち上げる動作の印象が強くなりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-leg-lift.webp",
      },
    ],
  },
  {
    id: "standing_on_one_leg",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "片脚立ち",
    prompt: "standing on one leg",
    memo: [
      "片脚で立つ",
      "片脚で立つ形で、バランスを取る姿勢や、軽やかな印象を出したい場面に使いやすい",
      "軸足と浮かせた脚の区別がつきにくいことがあるので、全身（full_body）で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-standing-on-one-leg.webp",
      },
    ],
  },
  {
    id: "standing_on_tiptoes",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "つま先立ち",
    prompt: "standing on tiptoes",
    memo: [
      "つま先立ち",
      "つま先で立つ形で、背伸びや、つま先立ちの軽やかさを出したい場面に使いやすい",
      "足元の描写が崩れやすいことがあるので、全身（full_body）で足先まで確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-standing-on-tiptoes.webp",
      },
    ],
  },
  {
    id: "kneeling",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "膝をつく",
    prompt: "kneeling",
    memo: [
      "膝をつく",
      "両膝をつく形で、祈りや謝罪、床に近い姿勢を出したい場面に使いやすい",
      "膝の位置や脚の重なりが崩れやすいことがあるので、全身（full_body）で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-kneeling.webp",
      },
    ],
  },
  {
    id: "on_one_knee",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "片膝をつく",
    prompt: "on one knee",
    memo: [
      "片膝をつく",
      "片膝だけをつく形で、プロポーズや忠誠を示す場面など、片膝の姿勢が主役の場面に使いやすい",
      "膝をつく（kneeling）との違いはつく膝の数で、こちらは片膝だけが地面につく形になりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-on-one-knee.webp",
      },
    ],
  },
  {
    id: "kicking",
    category: "legs_feet_pose",
    categoryLabel: "脚・足のポーズ",
    nameJa: "蹴る",
    prompt: "kicking",
    memo: [
      "蹴る動き",
      "脚を振り上げる動きで、攻撃や運動など、脚の動きの勢いを見せたい場面に使いやすい",
      "振り上げた脚の形が崩れやすいことがあるので、全身（full_body）で脚の流れを確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-kicking.webp",
      },
    ],
  },
  {
    id: "peace_sign",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "ピースサイン",
    prompt: "peace sign",
    memo: [
      "ピースサイン",
      "写真や挨拶の定番で、明るく元気な印象を出したい場面で使いやすく、笑顔との相性も良い",
      "指の本数や形が崩れやすいことがあるので、顔の近くで見せる構図で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-peace-sign.webp",
      },
    ],
  },
  {
    id: "thumbs_up",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "サムズアップ",
    prompt: "thumbs up",
    memo: [
      "親指を立てる",
      "肯定や応援の合図で、明るく前向きな印象を出したい場面で使いやすい",
      "笑顔（smile）やにっこり笑う（grin）と合わせると、褒める・応援する印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-thumbs-up.webp",
      },
    ],
  },
  {
    id: "ok_sign",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "OKサイン",
    prompt: "ok sign",
    memo: [
      "OKサイン",
      "了解や完璧の合図で、軽い肯定の印象を出したい場面で使いやすく、日常のやり取りにも合う",
      "指の輪の形が崩れやすいことがあるので、手元が見える構図で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-ok-sign.webp",
      },
    ],
  },
  {
    id: "pointing",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "指差し",
    prompt: "pointing",
    memo: [
      "指差し",
      "何かを指し示す基本の仕草で、方向や対象を示したい場面で使いやすく、説明の場面にも合いやすい",
      "指す方向が分かりにくいことがあるので、指す先の指定や視線と合わせると意図が伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-pointing.webp",
      },
    ],
  },
  {
    id: "pointing_at_viewer",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "viewerを指す",
    prompt: "pointing at viewer",
    memo: [
      "viewer方向を指す",
      "画面の外の相手を指す形で、呼びかけや挑発など、viewerとのやり取りを出したい場面に使いやすい",
      "viewerを向く視線（looking_at_viewer）と合わせると、指す相手がはっきりしやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-pointing-at-viewer.webp",
      },
    ],
  },
  {
    id: "pointing_to_self",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "自分を指す",
    prompt: "pointing to self",
    memo: [
      "自分を指す",
      "自分を示す仕草で、自己紹介や「自分がやる」といった場面で使いやすい",
      "決意した表情（determined）や笑顔（smile）と合わせると、意思表示の印象が強まりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-pointing-to-self.webp",
      },
    ],
  },
  {
    id: "pointing_up",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "上を指す",
    prompt: "pointing up",
    memo: [
      "上を指す",
      "上方向を指す形で、ひらめきや上のものを示したい場面で使いやすく、思いつきの表現にも合いやすい",
      "上を向く視線（looking_up）と合わせると、指す方向がはっきりしやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-pointing-up.webp",
      },
    ],
  },
  {
    id: "finger_gun",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "指鉄砲",
    prompt: "finger gun",
    memo: [
      "指鉄砲",
      "指で銃の形を作る仕草で、軽いノリや決めポーズとして使いやすく、遊び心のあるキャラにも合いやすい",
      "指の形が崩れやすいことがあるので、手元が見える構図で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-finger-gun.webp",
      },
    ],
  },
  {
    id: "finger_heart",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "指ハート",
    prompt: "finger heart",
    memo: [
      "指ハート",
      "指で小さなハートを作る仕草で、可愛さや好意をさりげなく出したい場面に使いやすい",
      "指の形が崩れやすく、ハートの形が分かりにくいことがあるので、手元を寄せて確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-finger-heart.webp",
      },
    ],
  },
  {
    id: "heart_hands",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "両手ハート",
    prompt: "heart hands",
    memo: [
      "両手ハート",
      "両手でハートを作る形で、好意や感謝を大きく出したい場面で使いやすい",
      "指ハート（finger_heart）より両手を使う分、ハートの形が大きく伝わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-heart-hands.webp",
      },
    ],
  },
  {
    id: "praying",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "祈る",
    prompt: "praying",
    memo: [
      "祈る仕草",
      "手を合わせて祈る形で、願いや感謝、祈りの場面で使いやすい",
      "手のひらを合わせる（palms_together）と近いが、こちらは祈る動作の印象が強くなりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-praying.webp",
      },
    ],
  },
  {
    id: "fist",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "拳",
    prompt: "fist",
    memo: [
      "拳",
      "握った拳の形で、決意や怒り、力を込める場面の土台として使いやすい",
      "決意した表情（determined）や怒り顔（angry）と合わせると、感情の方向がはっきりしやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-fist.webp",
      },
    ],
  },
  {
    id: "raised_fist",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "拳を上げる",
    prompt: "raised fist",
    memo: [
      "拳を上げる",
      "拳を高く上げる形で、勝利や気合、抗議など、拳を掲げる場面で使いやすく、感情の高まりを表しやすい",
      "拳（fist）より動きの印象が強く、腕の角度で勢いが変わりやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-raised-fist.webp",
      },
    ],
  },
  {
    id: "salute",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "敬礼",
    prompt: "salute",
    memo: [
      "敬礼",
      "敬礼の仕草で、軍人や制服のキャラの挨拶・忠誠を示す場面で使いやすく、きちんとした印象を出したいときにも合う",
      "手と額の位置関係がずれると形が崩れやすいので、顔が見える構図で確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-salute.webp",
      },
    ],
  },
  {
    id: "shushing",
    category: "hand_sign",
    categoryLabel: "手のサイン",
    nameJa: "静かにの仕草",
    prompt: "shushing",
    memo: [
      "静かに、の仕草",
      "口元に指を当てる仕草で、静かにするよう促す場面で使いやすく、秘密を守るような印象にもなりやすい",
      "指と口元の位置関係がずれやすいので、顔が見える構図で手元を確認しやすい",
    ],
    samples: [
      {
        variant: "female",
        label: "女性",
        image: "/assets/dictionary/pose/female/pose-shushing.webp",
      },
    ],
  },
];
