import {
  CrossReferenceContent,
  CrossReferenceKey,
} from '../model/cross-reference.model';

export const CROSS_REFERENCES_ZH_TW = {
  m4g_switch_durability: [
    '根據',
    {
      type: 'url',
      url: 'https://eu.mouser.com/ProductDetail/Omron-Electronics/D2LS-2120M?qs=OcgtsXO%2B3gskSBgTf6V7tw%3D%3D',
      content: '開關元件的詳細規格頁面',
    },
    '，為 2,000 萬次。',
  ],
  cc2_switch_durability: [
    '根據',
    {
      type: 'url',
      url: 'https://www.charachorder.com/products/cc2#:~:text=CC2%20switches%20are%20built%20tougher%2C%20and%20are%20engineered%20to%20last%205X%20longer%20than%20switches%20from%20the%201st%20generation',
      content: 'CC2 產品頁面',
    },
    '，CC2 的開關結構更堅固，比第一代的耐用 5 倍。',
  ],
  cc1_switch_durability: [
    '根據',
    {
      type: 'url',
      url: 'https://discord.com/channels/861730583092658206/938239528454475787/1068002221855363082',
      content: '這個 Discord 訊息',
    },
    '，每個方向為 20 萬次。',
  ],
  ccx_memory: [
    '根據',
    {
      type: 'url',
      url: 'https://www.kickstarter.com/projects/charachorder/charachorder-x-type-at-the-speed-of-thought/description#:~:text=CharaChorder%20X%20can%20store%20%2B65%2C000%20custom%20chords!',
      content: 'CCX 的 Kickstarter 頁面',
    },
    '，為 65,000 個和弦。',
  ],
  ccx_dependence: [
    '它會依賴所連接的鍵盤的規格，所以似乎不會是 CCX 本身的規格。',
  ],
  ccx_size: [
    '使用',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder%20X.html#id1:~:text=CharaChorder%20X%20Dimensions',
      content: 'CharaChorder 官方文件',
    },
    '中的外殼大小。',
  ],
  ccx_possible_input: [
    '根據',
    {
      type: 'url',
      url: 'https://www.charachorder.com/products/charachorder-lite#:~:text=Limitless%20Customization-,Over%2017%20Billion',
      content: '其產品頁面',
    },
    '，CharaChorder Lite 有超過 170 億種可能輸入，所以我覺得 CCX 跟一般 60% 鍵盤一起用時，可能會有類似的數量。',
  ],
  m4g_actuation_force: [
    '55 gF 是來自',
    {
      type: 'url',
      url: 'https://youtu.be/x2swE9URxeA?feature=shared&t=613',
      content: '規格展示影片中的比較表',
    },
    '。57 gF 是來自',
    {
      type: 'url',
      url: 'https://youtu.be/x2swE9URxeA?feature=shared&t=562',
      content: '同影片的實際測試數值',
    },
    '。因此我在表格中列成範圍 (55-57 gF)。另外，有關下壓的峰值力，因為 M4G 沒有下壓所對應的按鍵，我在這裡將它定為 N/A。',
  ],
  cclite_memory: [
    '根據',
    {
      type: 'url',
      url: 'https://charachorder.notion.site/FAQs-List-Lite-4a08faf376204974adaa57e8d098ad6d',
      content: '這個舊的 Wiki',
    },
    '，記憶體中可以存放 65,000 個和弦，每個和弦最多 247 個動作（例如字元）。',
  ],
  cclite_switch: [
    '這是來自',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder_Lite.html#switches',
      content: '官方 CCL 文件的開關元件章節',
    },
    '的資訊。',
  ],
  cc2_size: [
    '根據',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/FAQs.html#dimensions-and-weight',
      content: 'CharaChorder 官方文件中的 CC2 大小和重量資訊',
    },
    '，11 ⅝" x 4 ⅜" x 1 ⅛"。',
  ],
  cc2_weight: [
    '根據',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/FAQs.html#dimensions-and-weight',
      content: 'CharaChorder 官方文件中的 CC2 大小和重量資訊',
    },
    '，沒有 USB-C 時為 10.7 oz。',
  ],
  cclite_weight: [
    '根據',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/FAQs.html#id1:~:text=or%200.52%20lbs-,CharaChorder%20Lite%20FAQs,Dimensions%20and%20Weight,-%EF%83%81',
      content: 'CharaChorder 官方文件中的 CC Lite 大小和重量資訊',
    },
    '，1 lb 0.5 oz。',
  ],
  cclite_size: [
    '根據',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/FAQs.html#id1:~:text=or%200.52%20lbs-,CharaChorder%20Lite%20FAQs,Dimensions%20and%20Weight,-%EF%83%81',
      content: 'CharaChorder 官方文件中的 CC Lite 大小和重量資訊',
    },
    '，11 ⅝"（長）x 4 ⅛"（寬）x 1 5/16"（高）。',
  ],
  cc2_half_material: [
    '根據',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder%20Two.html#the-halves',
      content: 'CC2 官方文件',
    },
    '。',
  ],
  cc1_half_material: [
    '根據',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder%20One.html#the-halves',
      content: 'CC1 官方文件',
    },
    '。',
  ],
  cclite_base_material: [
    '根據',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder_Lite.html#base',
      content: 'CCL 官方文件',
    },
    '。',
  ],
  cclite_shell_material: [
    '根據',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder_Lite.html#key-plate',
      content: 'CCL 官方文件',
    },
    '。',
  ],
  ccx_shell_material: [
    '根據',
    {
      type: 'url',
      url: 'https://docs.charachorder.com/CharaChorder%20X.html#the-body',
      content: 'CCX 官方文件',
    },
    '。',
  ],
  m4g_base_material: [
    '根據',
    {
      type: 'url',
      url: 'https://youtu.be/7wb-JlZ2qP0?feature=shared&t=299',
      content: '這個影片',
    },
    '，底板（被稱作內骨骼）是用 3D 列印製造。',
  ],
  m4g_shell_material: [
    '根據',
    {
      type: 'url',
      url: 'https://youtu.be/7wb-JlZ2qP0?feature=shared&t=693',
      content: '這個影片',
    },
    '，外殼（被稱為外骨骼）的材料是 5052 鋁合金。',
  ],
  sval_weight: [
    '根據',
    {
      type: 'url',
      url: 'https://discord.com/channels/1053081626898337902/1124364902811844739/1150412902457692221',
      content: 'Svalboard Discord 伺服器上的這個訊息',
    },
    '，一邊重 275 g。',
  ],
  sval_size: [
    '根據',
    {
      type: 'url',
      url: 'https://discord.com/channels/1053081626898337902/1124364902811844739/1224420873663156224',
      content: 'Svalboard Discord 伺服器上的這個訊息',
    },
    '。',
  ],
  sval_input_style: [
    '用 QMK 的 Combo（多鍵並擊）功能是可能達到和弦輸入功能的，但似乎沒有很多使用者使用。',
  ],
  pointing_device: [
    '這邊是列出各裝置上預設的定點裝置。你可以另外在 CC 裝置、Master Forge 和 Svalboard 上設定游標移動鍵。',
  ],
  m4g_pointing_device: [
    '預訂和 Kickstarter Premium 等級的 Master Forge 套組曾經有包含軌跡球 Bolt-on。',
  ],
  m4g_keys_per_switch: [
    '不像 CC1 和 CC2，M4G 沒有獨立的 3D 按鍵。當你在 M4G 上將一個搖桿往下壓時，你會觸發那個搖桿上的所有四個鍵。',
  ],
  m4g_number_of_3d_switches: [
    'M4G 的拇指搖桿比 CC1 和 CC2 少兩個。在 Forge 產品系中，未來有計畫提供多種滑鼠控制的 Bolt-on 來取代 CC1 和 CC2 上的滑鼠搖桿。在 M4G 上，第三拇指搖桿上的鍵會被移到原本的滑鼠搖桿上。',
  ],
  m4g_key_travel: [
    '四方向的鍵程是用能量守恆的概念求得的。根據規格書，開關元件的峰值力是 61 gf，其行程是 0.3 mm。因此，如果我們在鍵帽上施加量到的峰值力，55 gf，那產生足以啟動開關元件的能量所需的手指移動距離可以計算為 ',
    { type: 'math', content: '$\\frac{61\\times0.3}{55}=0.33\\ mm$' },
    '。',
  ],
  cc2_key_travel: [
    '四方向的鍵程是用能量守恆的概念求得的。根據規格書，開關元件的四方向峰值力是 122 gf (1.2 N)，其行程是 0.25 mm。因此，如果我們在鍵帽上施加量到的峰值力，42 gf，那產生足以啟動開關元件的能量所需的手指移動距離可以計算為 ',
    { type: 'math', content: '$\\frac{122\\times0.25}{42}=0.73\\ mm$' },
    '。下壓時的鍵程即為在規格書上中央按壓的行程。',
  ],
  cc1_key_travel: [
    '四方向的鍵程是用能量守恆的概念求得的。根據規格書，開關元件的四方向峰值力是 125 gf (1.23 N)，其行程是 0.25 mm。因此，如果我們在鍵帽上施加量到的峰值力，70 gf，那產生足以啟動開關元件的能量所需的手指移動距離可以計算為 ',
    { type: 'math', content: '$\\frac{125\\times0.25}{70}=0.45\\ mm$' },
    '。下壓時的鍵程即為在規格書上中央按壓的行程。',
  ],
  cc2_mounting_hole_depth: [
    '這個深度是我量的。我在 CC2 鎖進一個長且直的 1/4 20 螺絲直到底，標記位置，再量測螺絲頂端到標記之間的長度。',
  ],
  ccu_externals_dependence: [
    'CCU 的外形是你可以自己客製化的，這個規格會受外形影響。',
  ],
  ccu_key_cap_dependence: [
    'CCU 的鍵帽是你可以自己客製化的，這個規格會受鍵帽形狀影響。',
  ],
  m4g_key_cap: [
    '以前 M4G 的鍵帽是由橡膠 X 型環與 3D 列印塑膠組成。最新的則是用模壓紋理橡膠。',
  ],
  cclite_microprocessor: [
    '這取決於生產日期。2022 年 10 月 1 日之前生產的是 SAMD21（48 MHz 單核心），之後生產的是 ESP32-S2（240 MHz 單核心）。',
  ],
  price_info: [
    '價格是一般的零售價，不是預購或群眾募資的價格。以美元計，不含稅、運費和任何折扣。價格是透過自動化工作每週從官方產品頁面取得，所以可能暫時落後於即時的價格變動。',
  ],
  cc2_price: [
    'CC2 已經不再販售。這是它還在販售時的最後價格，取自',
    {
      type: 'url',
      url: 'https://web.archive.org/web/20241114003021/https://www.charachorder.com/products/cc2',
      content: '2024 年 11 月 14 日存檔的官方產品頁面',
    },
    '。價格以美元計，不含稅、運費和任何折扣。',
  ],
  cc1_price: [
    'CC1 已經不再販售。這是它還在販售時的最後價格，取自',
    {
      type: 'url',
      url: 'https://web.archive.org/web/20241014170644/https://www.charachorder.com/products/charachorder-one',
      content: '2024 年 10 月 14 日存檔的官方產品頁面',
    },
    '，當時頁面顯示已售完。價格以美元計，不含稅、運費和任何折扣。',
  ],
} satisfies Record<CrossReferenceKey, CrossReferenceContent>;
