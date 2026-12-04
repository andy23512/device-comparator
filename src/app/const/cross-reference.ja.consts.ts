import {
  CrossReferenceContent,
  CrossReferenceKey,
} from '../model/cross-reference.model';

export const CROSS_REFERENCES_JA = {
  m4g_switch_durability: [
    {
      type: 'url',
      url: 'https://eu.mouser.com/ProductDetail/Omron-Electronics/D2LS-2120M?qs=OcgtsXO%2B3gskSBgTf6V7tw%3D%3D',
      content: 'スイッチの詳細ページ',
    },
    'によると 2,000 万回の動作です。',
  ],
  cc2_switch_durability: [
    {
      type: 'url',
      url: 'https://www.charachorder.com/products/cc2#:~:text=CC2%20switches%20are%20built%20tougher%2C%20and%20are%20engineered%20to%20last%205X%20longer%20than%20switches%20from%20the%201st%20generation',
      content: 'CC2 製品ページ',
    },
    'によると、CC2 のスイッチはより頑丈に作られており、第 1 世代のスイッチの 5 倍長持ちするよう設計されています。',
  ],
  cc1_switch_durability: [
    {
      type: 'url',
      url: 'https://discord.com/channels/861730583092658206/938239528454475787/1068002221855363082',
      content: 'この Discord メッセージ',
    },
    'によると、各方向 200,000 回です。',
  ],
  ccx_memory: [
    {
      type: 'url',
      url: 'https://www.kickstarter.com/projects/charachorder/charachorder-x-type-at-the-speed-of-thought/description#:~:text=CharaChorder%20X%20can%20store%20%2B65%2C000%20custom%20chords!',
      content: 'CCX の Kickstarter ページ',
    },
    'によると 65,000 個の和音です。',
  ],
  ccx_dependence: [
    '接続するキーボードのスペックに依存するため、CCX 自体のスペックではないようです。',
  ],
  ccx_size: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder%20X.html#id1:~:text=CharaChorder%20X%20Dimensions',
      content: 'CharaChorder 公式ドキュメント',
    },
    'にある CCX のシェルのサイズを使用しています。',
  ],
  ccx_possible_input: [
    {
      type: 'url',
      url: 'https://www.charachorder.com/products/charachorder-lite#:~:text=Limitless%20Customization-,Over%2017%20Billion',
      content: 'CharaChorder Lite の製品ページ',
    },
    'によると、CharaChorder Lite の入力可能なパターン数は 170 億を超えます。そのため、CCX も通常の 60% キーボードと組み合わせて使う場合は、同程度の数になるのではないかと考えています。',
  ],
  m4g_actuation_force: [
    '55 gF は、',
    {
      type: 'url',
      url: 'https://youtu.be/x2swE9URxeA?feature=shared&t=613',
      content: 'スペック公開動画内の比較表',
    },
    'に基づく値です。57 gF は、',
    {
      type: 'url',
      url: 'https://youtu.be/x2swE9URxeA?feature=shared&t=562',
      content: '同じ動画内の測定結果',
    },
    'です。そのため、表では範囲（55-57 gF）として記載しました。また、押し込み時の作動力については、M4G には 3D 押し込みキーがないため、ここでは N/A としています。',
  ],
  cclite_memory: [
    {
      type: 'url',
      url: 'https://charachorder.notion.site/FAQs-List-Lite-4a08faf376204974adaa57e8d098ad6d',
      content: 'この古い Wiki',
    },
    'によると、最大 247 アクション（例：文字）の長さの和音を 65k 個、メモリに保存できます。',
  ],
  cclite_switch: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder_Lite.html#switches',
      content: 'CCL 公式ドキュメントの Switches セクション',
    },
    'によります。',
  ],
  cc2_size: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/FAQs.html#dimensions-and-weight',
      content: 'CharaChorder 公式ドキュメントの CC2 の寸法と重量',
    },
    'によると、11 ⅝" x 4 ⅜" x 1 ⅛" です。',
  ],
  cc2_weight: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/FAQs.html#dimensions-and-weight',
      content: 'CharaChorder 公式ドキュメントの CC2 の寸法と重量',
    },
    'によると、USB-C ケーブルを除くと 10.7 oz です。',
  ],
  cclite_weight: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/FAQs.html#id1:~:text=or%200.52%20lbs-,CharaChorder%20Lite%20FAQs,Dimensions%20and%20Weight,-%EF%83%81',
      content: 'CharaChorder 公式ドキュメントの CC Lite の寸法と重量',
    },
    'によると、1 lb 0.5 oz です。',
  ],
  cclite_size: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/FAQs.html#id1:~:text=or%200.52%20lbs-,CharaChorder%20Lite%20FAQs,Dimensions%20and%20Weight,-%EF%83%81',
      content: 'CC Lite の寸法と重量',
    },
    'によると、11 ⅝"（長さ）× 4 ⅛"（幅）× 1 5/16"（高さ）です。',
  ],
  cc2_half_material: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder%20Two.html#the-halves',
      content: 'CC2 公式ドキュメント',
    },
    'によります。',
  ],
  cc1_half_material: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder%20One.html#the-halves',
      content: 'CC1 公式ドキュメント',
    },
    'によります。',
  ],
  cclite_base_material: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder_Lite.html#base',
      content: 'CCL 公式ドキュメント',
    },
    'によります。',
  ],
  cclite_shell_material: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder_Lite.html#key-plate',
      content: 'CCL 公式ドキュメント',
    },
    'によります。',
  ],
  ccx_shell_material: [
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder%20X.html#the-body',
      content: 'CCX 公式ドキュメント',
    },
    'によります。',
  ],
  m4g_base_material: [
    {
      type: 'url',
      url: 'https://youtu.be/7wb-JlZ2qP0?feature=shared&t=299',
      content: 'この動画',
    },
    'によると、ベースプレート（エンドスケルトンと呼ばれています）は 3D プリントで作られています。',
  ],
  m4g_shell_material: [
    {
      type: 'url',
      url: 'https://youtu.be/7wb-JlZ2qP0?feature=shared&t=693',
      content: 'この動画',
    },
    'によると、シェル（エクソスケルトンと呼ばれています）は 5052 アルミニウム合金製です。',
  ],
  sval_weight: [
    {
      type: 'url',
      url: 'https://discord.com/channels/1053081626898337902/1124364902811844739/1150412902457692221',
      content: 'Svalboard の Discord サーバーのこのメッセージ',
    },
    'によると、片側 275 g です。',
  ],
  sval_size: [
    {
      type: 'url',
      url: 'https://discord.com/channels/1053081626898337902/1124364902811844739/1224420873663156224',
      content: 'Svalboard の Discord サーバーのこのメッセージ',
    },
    'によります。',
  ],
  sval_input_style: [
    'QMK のコンボ機能を使えば和音入力を実現することは可能ですが、実際に使っているユーザーはあまり多くないようです。',
  ],
  pointing_device: [
    '各デバイスの標準のポインティングデバイスを記載しています。CC デバイス、Master Forge、Svalboard では、カーソル移動キーを再割り当てできます。',
  ],
  m4g_pointing_device: [
    'Master Forge バンドルの予約注文と Kickstarter のプレミアムティアには、トラックボールのボルトオンが含まれていました。',
  ],
  m4g_keys_per_switch: [
    'CC1 や CC2 と異なり、M4G には 3D 押し込みキーがありません。M4G で 3D 押し込みを行うと、そのスイッチの 4 つのキーをすべて押すことになります。',
  ],
  m4g_number_of_3d_switches: [
    'M4G は、CC1 や CC2 よりも親指用スイッチが 2 つ少ないです。CC1 や CC2 にあるデジタルマウススイッチの代わりに、Forge エコシステムでは複数種類のマウス操作用ボルトオンが提供される予定です。M4G では、3 つ目の親指スイッチのキーが、デジタルマウス操作キーのあった位置に移されています。',
  ],
  m4g_key_travel: [
    '4 方向のキーストロークは、エネルギー保存の法則から算出しています。データシートによると、スイッチ部品の作動力は 61 gf、移動距離は 0.3 mm です。そこで、キーキャップ上で測定した作動力である 55 gf を用いると、スイッチを作動させるのと同じエネルギーを生むために必要な指の移動距離は ',
    { type: 'math', content: '$\\frac{61\\times0.3}{55}=0.33\\ mm$' },
    ' と計算されます。',
  ],
  cc2_key_travel: [
    '4 方向のキーストロークは、エネルギー保存の法則から算出しています。データシートによると、スイッチ部品の作動力（4 方向）は 122 gf（1.2 N）、移動距離は 0.25 mm です。そこで、キーキャップ上で測定した作動力である 42 gf を用いると、スイッチを作動させるのと同じエネルギーを生むために必要な指の移動距離は ',
    { type: 'math', content: '$\\frac{122\\times0.25}{42}=0.73\\ mm$' },
    ' と計算されます。押し込みのキーストロークは、データシートに記載されている中央押し込みの移動距離です。',
  ],
  cc1_key_travel: [
    '4 方向のキーストロークは、エネルギー保存の法則から算出しています。データシートによると、スイッチ部品の作動力（4 方向）は 125 gf（1.23 N）、移動距離は 0.25 mm です。そこで、キーキャップ上で測定した作動力である 70 gf を用いると、スイッチを作動させるのと同じエネルギーを生むために必要な指の移動距離は ',
    { type: 'math', content: '$\\frac{125\\times0.25}{70}=0.45\\ mm$' },
    ' と計算されます。押し込みのキーストロークは、データシートに記載されている中央押し込みの移動距離です。',
  ],
  cc2_mounting_hole_depth: [
    'この深さは私が測定しました。長くてまっすぐな 1/4"-20 のネジを CC2 に奥までねじ込み、その位置に印を付けて、ネジの先端から印までの長さを測りました。',
  ],
  ccu_externals_dependence: [
    'CCU は外装をカスタマイズできるため、このスペックは外装に依存します。',
  ],
  ccu_key_cap_dependence: [
    'CCU はキーキャップをカスタマイズできるため、このスペックはキーキャップの形状に依存します。',
  ],
  m4g_key_cap: [
    'M4G のキーキャップは、当初はゴム製 X リングと 3D プリント樹脂で作られていました。最新のものは、成形・テクスチャ加工されたゴムで作られています。',
  ],
  cclite_microprocessor: [
    '製造日によって異なります。2022 年 10 月 1 日より前は SAMD21（48 MHz シングルコア）、それ以降は ESP32-S2（240 MHz シングルコア）です。',
  ],
  price_info: [
    '価格は通常の小売価格であり、予約販売やクラウドファンディングの価格ではありません。米ドル建てで、税、送料、各種割引は含みません。公式の製品ページから自動ジョブで毎週取得しているため、実際の価格変動から少し遅れることがあります。',
  ],
  cc2_price: [
    'CC2 はすでに販売終了しています。これは販売していた当時の最後の価格で、',
    {
      type: 'url',
      url: 'https://web.archive.org/web/20241114003021/https://www.charachorder.com/products/cc2',
      content: '2024 年 11 月 14 日にアーカイブされた公式製品ページ',
    },
    'から取得しました。価格は米ドル建てで、税、送料、各種割引は含みません。',
  ],
  cc1_price: [
    'CC1 はすでに販売終了しています。これは販売していた当時の最後の価格で、',
    {
      type: 'url',
      url: 'https://web.archive.org/web/20241014170644/https://www.charachorder.com/products/charachorder-one',
      content: '2024 年 10 月 14 日にアーカイブされた公式製品ページ',
    },
    'から取得しました。そのページでは売り切れと表示されていました。価格は米ドル建てで、税、送料、各種割引は含みません。',
  ],
} satisfies Record<CrossReferenceKey, CrossReferenceContent>;
