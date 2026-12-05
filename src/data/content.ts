import { tx, type Localized } from '../lib/i18n'
import { asset } from '../lib/asset'

export const BRAND = {
  name: 'MyGliderStories',
  short: 'GliderStories',
  whatsapp: '60189158422',
  whatsappDisplay: '018-915 8422',
  instagram: 'https://www.instagram.com/mygliderstories',
  instagramHandle: '@mygliderstories',
  followers: '2,029',
  hours: tx(
    'Daily · 10am – 9pm, by appointment',
    'Setiap hari · 10 pagi – 9 malam, dengan temu janji',
    '每天 · 上午 10 点至晚上 9 点，仅限预约',
  ),
  location: tx('Taman Klang Utama, Klang', 'Taman Klang Utama, Klang', 'Taman Klang Utama, 巴生'),
  address: '48, Jalan Sungai Keramat 40, Taman Klang Utama, 42100 Klang, Selangor',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mygliderstories+Klang',
} as const

export const waLink = (message: string) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`

export type Service = {
  id: string
  name: Localized
  tagline: Localized
  description: Localized
  price: string
  unit: Localized
  duration: Localized
  includes: Localized[]
  image: string
  imageAlt: Localized
  tone: 'amber' | 'mint' | 'rose'
}

export const services: Service[] = [
  {
    id: 'grooming',
    name: tx('Nail cutting & grooming', 'Potong kuku & dandanan', '修甲与护理'),
    tagline: tx('Tiny nails, gentle hands', 'Kuku kecil, tangan lembut', '小小的指甲，温柔的双手'),
    description: tx(
      'Gliders grow sharp little nails that snag on fleece and scratch skin. Choose nail cutting only, or full grooming — nails, ear cleaning and a body wipe. We work in a calm, low-light setup: no sedation, no scruffing, no rush.',
      'Glider tumbuh kuku kecil yang tajam, mudah tersangkut pada fleece dan mencalarkan kulit. Pilih potong kuku sahaja, atau dandanan penuh — kuku, cuci telinga dan lap badan. Kami bekerja dalam suasana tenang dan cahaya malap: tanpa sedatif, tanpa dicekak, tanpa tergesa.',
      '蜜袋鼯会长出会勾住绒布、刮伤皮肤的小尖指甲。你可以只修甲，或做全套护理——修甲、清耳和擦身。我们在安静、昏暗的环境里进行：不麻醉、不强抓、不催赶。',
    ),
    price: 'RM 12',
    unit: tx('nail cutting · RM 20 full grooming', 'potong kuku · RM 20 dandanan penuh', '修甲 · 全套 RM 20'),
    duration: tx('10 – 20 min', '10 – 20 minit', '10 – 20 分钟'),
    includes: [
      tx('Nail cutting only — RM 12 per glider', 'Potong kuku sahaja — RM 12 seekor', '仅修甲 — 每只 RM 12'),
      tx(
        'Full grooming: nails, ear cleaning + body wipe — RM 20',
        'Dandanan penuh: kuku, cuci telinga + lap badan — RM 20',
        '全套护理：修甲、清耳 + 擦身 — RM 20',
      ),
      tx('Paw, skin and fur check on every visit', 'Pemeriksaan tapak, kulit dan bulu setiap lawatan', '每次到访检查脚掌、皮肤与毛发'),
      tx('A written care note after the session', 'Nota penjagaan bertulis selepas sesi', '护理后留下书面记录'),
    ],
    image: asset('/images/nails-trim.jpg'),
    imageAlt: tx(
      'A keeper holding a sugar glider steady while trimming the nails on its front paw with small clippers',
      'Penjaga memegang sugar glider dengan tenang sambil memotong kuku kaki hadapannya dengan penyepit kecil',
      '照顾者稳稳托着蜜袋鼯，用小剪刀修剪前爪指甲',
    ),
    tone: 'rose',
  },
  {
    id: 'main-food',
    name: tx('Frozen main food', 'Makanan utama beku', '冷冻主食'),
    tagline: tx('Two series, one balanced base', 'Dua siri, satu asas seimbang', '两个系列，同一个均衡基底'),
    description: tx(
      'Our everyday food: fruit and vegetables blended to the calcium-to-phosphorus ratio a glider needs, set into cubes and frozen. The basic series is fruit and veg; the chicken series is the same base with a chicken blend stirred in — same cubes, same look, only the ingredients differ. Pick a series, then add calcium, multivitamin or Ensure if the diet you feed calls for it.',
      'Makanan harian kami: buah dan sayur diblend mengikut nisbah kalsium-fosforus yang diperlukan glider, dibekukan dalam kiub. Siri basic ialah buah dan sayur; siri ayam ialah asas yang sama dengan campuran ayam — kiub sama, rupa sama, hanya bahan berbeza. Pilih siri, kemudian tambah calcium, multivitamin atau Ensure jika diet anda memerlukannya.',
      '我们的日常主食：水果与蔬菜按蜜袋鼯需要的钙磷比例调配，做成方块冷冻。基本系列是水果加蔬菜；鸡肉系列是同样的基底拌入鸡肉——方块一样、外观一样，只是成分不同。先选系列，再按你目前的饮食加入钙粉、综合维他命或 Ensure。',
    ),
    price: 'RM 10',
    unit: tx('small tub · RM 25 chicken', 'tab kecil · RM 25 ayam', '小盒 · 鸡肉 RM 25'),
    duration: tx('Frozen, ready today', 'Beku, sedia hari ini', '冷冻，当天可取'),
    includes: [
      tx('Basic series (fruit + veg): RM 10 small / RM 18 large', 'Siri basic (buah + sayur): RM 10 kecil / RM 18 besar', '基本系列（水果 + 蔬菜）：小 RM 10 / 大 RM 18'),
      tx('Chicken series (same base + chicken): RM 25 / RM 38', 'Siri ayam (asas sama + ayam): RM 25 / RM 38', '鸡肉系列（同基底 + 鸡肉）：RM 25 / RM 38'),
      tx('Calcium, multivitamin or Ensure mixed in — RM 5 each', 'Calcium, multivitamin atau Ensure dicampur — RM 5 setiap satu', '可拌入钙粉、综合维他命或 Ensure — 每份 RM 5'),
      tx('Portioned around their calcium-to-phosphorus ratio', 'Disukat mengikut nisbah kalsium-fosforus mereka', '按它们的钙磷比例配制'),
    ],
    image: asset('/images/food-cubes-label.jpg'),
    imageAlt: tx(
      'Illustrated tub of frozen main-food cubes with the MyGliderStories label listing food, meatballs, nail cutting and pet hotel',
      'Ilustrasi tab kiub makanan utama beku dengan label MyGliderStories yang menyenaraikan makanan, bebola, potong kuku dan hotel haiwan',
      '插画风格的冷冻主食方块盒，贴着 MyGliderStories 标签，列明鲜食、鸡肉丸、修甲与寄宿服务',
    ),
    tone: 'amber',
  },
  {
    id: 'meatballs',
    name: tx('Chicken meatballs', 'Bebola ayam', '鸡肉丸'),
    tagline: tx('Three flavours, boiled in plain water', 'Tiga perisa, direbus dalam air biasa', '三种口味，清水煮熟'),
    description: tx(
      'Chicken mince rolled by hand and boiled in plain water, then frozen. ORI is a mix of vegetables, RED is beetroot, PURPLE is purple cabbage. The favourite for fussy eaters — serve one or two alongside their cubes at dusk.',
      'Daging ayam dicincang, digulung dengan tangan dan direbus dalam air biasa, kemudian dibekukan. ORI ialah campuran sayur, RED ialah beetroot, PURPLE ialah kubis ungu. Kegemaran si pemilih — beri satu atau dua bersama kiub waktu senja.',
      '鸡肉碎手工搓成丸，清水煮熟后冷冻。ORI 是混合蔬菜，RED 是红菜头，PURPLE 是紫甘蓝。挑食小家伙的最爱——黄昏时配着主食方块给一两颗。',
    ),
    price: 'RM 8',
    unit: tx('50 g · RM 13 for 100 g', '50 g · RM 13 untuk 100 g', '50 g · 100 g RM 13'),
    duration: tx('Frozen, ready today', 'Beku, sedia hari ini', '冷冻，当天可取'),
    includes: [
      tx('Hand-rolled chicken mince, nothing added', 'Daging ayam digulung tangan, tanpa tambahan', '手工搓制鸡肉碎，无添加'),
      tx('ORI (mixed vegetables)', 'ORI (campuran sayur)', 'ORI（混合蔬菜）'),
      tx('RED (beetroot) · PURPLE (purple cabbage)', 'RED (beetroot) · PURPLE (kubis ungu)', 'RED（红菜头）· PURPLE（紫甘蓝）'),
      tx('50 g RM 8 · 100 g RM 13', '50 g RM 8 · 100 g RM 13', '50 g RM 8 · 100 g RM 13'),
    ],
    image: asset('/images/meatballs-pot.jpg'),
    imageAlt: tx(
      'A bowl of pale chicken meatballs beside the pot of water they were just boiled in',
      'Semangkuk bebola ayam pucat di sebelah periuk air tempat ia baru direbus',
      '一碗刚煮好的浅色鸡肉丸，旁边是煮过它们的清水锅',
    ),
    tone: 'mint',
  },
  {
    id: 'hotel',
    name: tx('Hotel & boarding', 'Hotel & penginapan', '寄宿服务'),
    tagline: tx('A soft landing while you travel', 'Pendaratan lembut ketika anda melancong', '你出门时，给它们一个安稳的落脚处'),
    description: tx(
      'A quiet, air-conditioned room with two meals a day, nightly playtime and a photo update every evening. They stay in their own cage with their own pouch, so the routine — and the smell of home — stays intact. RM 15 a night if you bring their food. Stays are arranged first come, first served.',
      'Bilik berhawa dingin yang tenang, dua hidangan sehari, masa bermain setiap malam dan gambar kemas kini setiap petang. Mereka tinggal dalam kandang dan pouch sendiri, jadi rutin dan bau rumah kekal. RM 15 semalam jika anda bawa makanan mereka. Penginapan mengikut siapa cepat, dia dapat.',
      '安静、有空调的房间，每天两餐、每晚玩耍时间，傍晚传照片给你。它们住在自己的笼子和睡袋里，作息与家的味道都不变。自备食物每晚 RM 15。寄宿以先到先得安排。',
    ),
    price: 'RM 18',
    unit: tx('per glider / night', 'seekor glider / malam', '每只 / 每晚'),
    duration: tx('2-night minimum', 'minimum 2 malam', '最少两晚'),
    includes: [
      tx('First come, first served — dates held once confirmed', 'Siapa cepat, dia dapat — tarikh dipegang setelah disahkan', '先到先得——确认后保留日期'),
      tx('Their own cage in a private, air-conditioned room', 'Kandang sendiri dalam bilik berhawa dingin persendirian', '独立空调房间里的自有笼子'),
      tx('Two meals a day and a photo every evening', 'Dua hidangan sehari dan gambar setiap petang', '每天两餐、每晚一张照片'),
      tx('RM 15 a night if you provide their food', 'RM 15 semalam jika anda sediakan makanan mereka', '自备食物每晚 RM 15'),
    ],
    image: asset('/images/glider-pouch.jpg'),
    imageAlt: tx(
      'A sugar glider curled in its yellow fleece pouch inside its own cage',
      'Sugar glider bergulung dalam pouch fleece kuning di dalam kandangnya sendiri',
      '蜜袋鼯蜷在自己的黄色绒布睡袋里',
    ),
    tone: 'rose',
  },
]

export type MenuRow = { label: Localized; small: string; large: string; hint?: Localized }

export type MenuGroup = {
  id: string
  title: Localized
  note: Localized
  columns: [string, string]
  rows: MenuRow[]
}

export const foodMenu: MenuGroup[] = [
  {
    id: 'basic',
    title: tx('Basic series', 'Siri basic', '基本系列'),
    note: tx('Fruits + veg', 'Buah + sayur', '水果 + 蔬菜'),
    columns: ['Small', 'Large'],
    rows: [
      {
        label: tx('Basic only', 'Basic sahaja', '只有基本'),
        small: 'RM 10',
        large: 'RM 18',
      },
      {
        label: tx('Basic + calcium', 'Basic + calcium', '基本 + 钙粉'),
        small: 'RM 15',
        large: 'RM 28',
      },
      {
        label: tx('Basic + multivitamin', 'Basic + multivitamin', '基本 + 综合维他命'),
        small: 'RM 15',
        large: 'RM 28',
      },
      {
        label: tx('Basic + Ensure', 'Basic + Ensure', '基本 + Ensure'),
        small: 'RM 15',
        large: 'RM 28',
      },
    ],
  },
  {
    id: 'chicken',
    title: tx('Chicken series', 'Siri ayam', '鸡肉系列'),
    note: tx('Same base + chicken', 'Asas sama + ayam', '同基底 + 鸡肉'),
    columns: ['Small', 'Large'],
    rows: [
      {
        label: tx('Chicken only', 'Ayam sahaja', '只有鸡肉'),
        small: 'RM 25',
        large: 'RM 38',
      },
      {
        label: tx('Chicken + calcium', 'Ayam + calcium', '鸡肉 + 钙粉'),
        small: 'RM 30',
        large: 'RM 48',
      },
      {
        label: tx('Chicken + multivitamin', 'Ayam + multivitamin', '鸡肉 + 综合维他命'),
        small: 'RM 30',
        large: 'RM 48',
      },
      {
        label: tx('Chicken + Ensure', 'Ayam + Ensure', '鸡肉 + Ensure'),
        small: 'RM 30',
        large: 'RM 48',
      },
    ],
  },
]

export const meatballMenu = [
  {
    flavour: 'ORI',
    detail: tx('Mix of veg', 'Campuran sayur', '混合蔬菜'),
    small: 'RM 8',
    large: 'RM 13',
  },
  {
    flavour: 'RED',
    detail: tx('Beetroot', 'Beetroot', '红菜头'),
    small: 'RM 8',
    large: 'RM 13',
  },
  {
    flavour: 'PURPLE',
    detail: tx('Purple cabbage', 'Kubis ungu', '紫甘蓝'),
    small: 'RM 8',
    large: 'RM 13',
  },
]

export const careMenu: { label: Localized; detail: Localized; price: Localized; unit: Localized }[] = [
  {
    label: tx('Nail cutting only', 'Potong kuku sahaja', '仅修甲'),
    detail: tx('Every paw, filed after', 'Setiap tapak, difail selepas', '每只脚都修，之后磨平'),
    price: tx('RM 12', 'RM 12', 'RM 12'),
    unit: tx('per glider', 'seekor glider', '每只'),
  },
  {
    label: tx('Full grooming', 'Dandanan penuh', '全套护理'),
    detail: tx('Nails + ear cleaning + body wipe', 'Kuku + cuci telinga + lap badan', '修甲 + 清耳 + 擦身'),
    price: tx('RM 20', 'RM 20', 'RM 20'),
    unit: tx('per glider', 'seekor glider', '每只'),
  },
  {
    label: tx('Pet hotel · food provided', 'Hotel haiwan · makanan disediakan', '宠物寄宿 · 提供食物'),
    detail: tx(
      '2 meals a day, air-conditioned, daily updates',
      '2 hidangan sehari, berhawa dingin, kemas kini harian',
      '每天两餐、空调、每日更新',
    ),
    price: tx('RM 18', 'RM 18', 'RM 18'),
    unit: tx('per glider / night', 'seekor glider / malam', '每只 / 每晚'),
  },
  {
    label: tx('Pet hotel · you bring their food', 'Hotel haiwan · anda bawa makanan', '宠物寄宿 · 自备食物'),
    detail: tx(
      'Same stay, their usual food and supplements',
      'Penginapan sama, makanan dan suplemen biasa',
      '同样的寄宿，用它们习惯的食物与补充品',
    ),
    price: tx('RM 15', 'RM 15', 'RM 15'),
    unit: tx('per glider / night', 'seekor glider / malam', '每只 / 每晚'),
  },
  {
    label: tx('Special care', 'Penjagaan khas', '特别护理'),
    detail: tx('Pregnancy, medication or a special diet', 'Bunting, ubat atau diet khas', '怀孕、服药或特别饮食'),
    price: tx('Quoted', 'Sebutharga', '另报价'),
    unit: tx('after we chat', 'selepas berbincang', '详谈后'),
  },
]

export type VariantChoice = { id: string; label: Localized; note?: Localized }

export type VariantGroup = { key: string; label: Localized; choices: VariantChoice[] }

export type ProductVariant = {
  id: string
  label: Localized
  detail: Localized
  price: number
  /** Choice id per group key — how the card works out which variant is selected. */
  options: Record<string, string>
}

/** Optional extras the customer can stack on one item (e.g. supplements in a batch). */
export type ProductAddons = {
  key: string
  label: Localized
  price: number
  choices: VariantChoice[]
}

/** A product photo that applies when the chosen options (and add-ons) match. */
export type ProductImageRule = {
  /** Every key must match the current selection. */
  options?: Record<string, string>
  /** Only applies when this add-on is in the batch; omit for "no add-ons". */
  addon?: string
  src: string
  alt: Localized
}

export type Product = {
  id: string
  name: Localized
  category: 'main' | 'meatballs'
  blurb: Localized
  note?: Localized
  image: string
  imageAlt: Localized
  /** Swaps the card photo to match the base, flavour or add-on the customer picked. */
  images?: ProductImageRule[]
  badge?: Localized
  groups: VariantGroup[]
  variants: ProductVariant[]
  addons?: ProductAddons
}

/** The first photo rule that matches a selection, if any. */
export const productImageRule = (
  product: Product,
  options: Record<string, string>,
  addons: string[] = [],
): ProductImageRule | undefined =>
  product.images?.find(
    (rule) =>
      (!rule.options ||
        Object.entries(rule.options).every(([key, value]) => options[key] === value)) &&
      (rule.addon ? addons.includes(rule.addon) : addons.length === 0),
  )

/** The photo to show for a given selection — the first matching rule, else the default. */
export const productImage = (
  product: Product,
  options: Record<string, string>,
  addons: string[] = [],
): { src: string; alt: Localized } => {
  const match = productImageRule(product, options, addons)
  return { src: match?.src ?? product.image, alt: match?.alt ?? product.imageAlt }
}

const foodSizes = [
  { id: 'small', label: tx('Small', 'Kecil', '小份') },
  { id: 'large', label: tx('Large', 'Besar', '大份') },
] as const

/** One product, two bases: the cubes look the same, the recipe inside differs. */
const foodSeries = [
  {
    id: 'basic',
    label: tx('Basic', 'Basic', '基本'),
    note: tx('Fruits + vegetables', 'Buah + sayur', '水果 + 蔬菜'),
    prices: { small: 10, large: 18 },
  },
  {
    id: 'chicken',
    label: tx('Chicken', 'Ayam', '鸡肉'),
    note: tx('Same base + chicken', 'Asas sama + ayam', '同基底 + 鸡肉'),
    prices: { small: 25, large: 38 },
  },
] as const

const supplementChoices: VariantChoice[] = [
  {
    id: 'calcium',
    label: tx('Calcium', 'Calcium', '钙粉'),
    note: tx('Mixed into the batch', 'Dicampur ke dalam batch', '拌入这一批'),
  },
  {
    id: 'multivitamin',
    label: tx('Multivitamin', 'Multivitamin', '综合维他命'),
    note: tx('Mixed into the batch', 'Dicampur ke dalam batch', '拌入这一批'),
  },
  {
    id: 'ensure',
    label: tx('Ensure', 'Ensure', 'Ensure'),
    note: tx('Mixed into the batch', 'Dicampur ke dalam batch', '拌入这一批'),
  },
]

const foodVariants: ProductVariant[] = foodSeries.flatMap((series) =>
  foodSizes.map((size) => ({
    id: `${series.id}-${size.id}`,
    label: tx(
      `${series.label.en} · ${size.label.en}`,
      `${series.label.ms} · ${size.label.ms}`,
      `${series.label.zh} · ${size.label.zh}`,
    ),
    detail: series.note,
    price: series.prices[size.id],
    options: { series: series.id, size: size.id },
  })),
)

const foodGroups: VariantGroup[] = [
  {
    key: 'series',
    label: tx('Base', 'Asas', '基底'),
    choices: foodSeries.map((series) => ({
      id: series.id,
      label: series.label,
      note: series.note,
    })),
  },
  {
    key: 'size',
    label: tx('Size', 'Saiz', '份量'),
    choices: foodSizes.map((size) => ({ id: size.id, label: size.label })),
  },
]

const foodAddons: ProductAddons = {
  key: 'supplements',
  label: tx('Add-ons', 'Tambahan', '加料'),
  price: 5,
  choices: supplementChoices,
}

const meatballFlavours = [
  { id: 'ori', label: tx('ORI', 'ORI', 'ORI'), note: tx('Mix of veg', 'Campuran sayur', '混合蔬菜') },
  { id: 'red', label: tx('RED', 'RED', 'RED'), note: tx('Beetroot', 'Beetroot', '红菜头') },
  {
    id: 'purple',
    label: tx('PURPLE', 'PURPLE', 'PURPLE'),
    note: tx('Purple cabbage', 'Kubis ungu', '紫甘蓝'),
  },
] as const

const meatballSizes = [
  { id: '50g', label: tx('50 g', '50 g', '50 g'), price: 8, note: tx('Trial pack', 'Pek cubaan', '试吃包') },
  { id: '100g', label: tx('100 g', '100 g', '100 g'), price: 13, note: tx('Regular pack', 'Pek biasa', '常规包装') },
] as const

const meatballVariants: ProductVariant[] = meatballFlavours.flatMap((flavour) =>
  meatballSizes.map((size) => ({
    id: `${flavour.id}-${size.id}`,
    label: tx(
      `${flavour.label.en} · ${size.label.en}`,
      `${flavour.label.ms} · ${size.label.ms}`,
      `${flavour.label.zh} · ${size.label.zh}`,
    ),
    detail: tx(
      `${flavour.note.en} · ${size.note.en}`,
      `${flavour.note.ms} · ${size.note.ms}`,
      `${flavour.note.zh} · ${size.note.zh}`,
    ),
    price: size.price,
    options: { flavour: flavour.id, size: size.id },
  })),
)

export const products: Product[] = [
  {
    id: 'frozen-main-food',
    name: tx('Frozen Main Food', 'Makanan Utama Beku', '冷冻主食'),
    category: 'main',
    blurb: tx(
      'One food, two bases: basic (fruit and vegetables) or chicken (the same base with a chicken blend). Same cubes, same look in the tub — only the recipe inside differs. Pick the base, the size, then any add-on the diet you feed calls for; the photo follows your choice.',
      'Satu makanan, dua asas: basic (buah dan sayur) atau ayam (asas sama dengan campuran ayam). Kiub sama, rupa sama dalam tab — hanya resipi di dalamnya berbeza. Pilih asas, saiz, kemudian apa-apa tambahan mengikut diet anda; gambar ikut pilihan anda.',
      '只有一种主食，两种基底：基本（水果与蔬菜）或鸡肉（同基底加入鸡肉）。方块一样、盒里看起来一样，只有里面的配方不同。先选基底、份量，再按目前的饮食加料；图片会跟着你的选择更换。',
    ),
    note: tx(
      'Extra fruit or veg can be added for RM 5 — tell us in the remarks.',
      'Tambahan buah atau sayur boleh ditambah RM 5 — beritahu dalam catatan.',
      '可加 RM 5 增添水果或蔬菜——在备注里告诉我们。',
    ),
    image: asset('/images/food-tub-label.jpg'),
    imageAlt: tx(
      'A tub of orange main-food cubes with the round MyGliderStories label on the lid',
      'Tab kiub makanan utama oren dengan label bulat MyGliderStories pada penutup',
      '一盒橙色主食方块，盒盖上贴着圆形 MyGliderStories 标签',
    ),
    images: [
      {
        options: { series: 'chicken' },
        addon: 'ensure',
        src: asset('/images/chicken-ensure.jpg'),
        alt: tx(
          'Chicken main-food cubes beside two tins of Ensure Gold, labelled Chicken with Ensure',
          'Kiub makanan utama ayam di sebelah dua tin Ensure Gold, berlabel Chicken with Ensure',
          '鸡肉主食方块与两罐 Ensure Gold，标示 Chicken with Ensure',
        ),
      },
      {
        options: { series: 'chicken' },
        addon: 'multivitamin',
        src: asset('/images/chicken-multivitamin.jpg'),
        alt: tx(
          'Chicken main-food cubes beside a bowl of multivitamin powder, labelled with vitamins A, D3, D, K and B12',
          'Kiub makanan utama ayam di sebelah semangkuk serbuk multivitamin, berlabel vitamin A, D3, D, K dan B12',
          '鸡肉主食方块与一碗综合维他命粉，标示维生素 A、D3、D、K 与 B12',
        ),
      },
      {
        options: { series: 'chicken' },
        addon: 'calcium',
        src: asset('/images/chicken-calcium.jpg'),
        alt: tx(
          'Chicken main-food cubes beside a bowl of white calcium powder, labelled Chicken with Calcium Powder',
          'Kiub makanan utama ayam di sebelah semangkuk serbuk kalsium putih, berlabel Chicken with Calcium Powder',
          '鸡肉主食方块与一碗白色钙粉，标示 Chicken with Calcium Powder',
        ),
      },
      {
        options: { series: 'basic' },
        addon: 'multivitamin',
        src: asset('/images/basic-multivitamin.jpg'),
        alt: tx(
          'Basic main-food cubes beside a bowl of multivitamin powder, labelled with vitamins A, D3, D, K and B12',
          'Kiub makanan utama basic di sebelah semangkuk serbuk multivitamin, berlabel vitamin A, D3, D, K dan B12',
          '基本主食方块与一碗综合维他命粉，标示维生素 A、D3、D、K 与 B12',
        ),
      },
      {
        options: { series: 'basic' },
        addon: 'ensure',
        src: asset('/images/basic-ensure.jpg'),
        alt: tx(
          'Basic main-food cubes beside two tins of Ensure Gold, labelled Basic with Ensure',
          'Kiub makanan utama basic di sebelah dua tin Ensure Gold, berlabel Basic with Ensure',
          '基本主食方块与两罐 Ensure Gold，标示 Basic with Ensure',
        ),
      },
    ],
    badge: tx('Best seller', 'Paling laris', '最受欢迎'),
    groups: foodGroups,
    variants: foodVariants,
    addons: foodAddons,
  },
  {
    id: 'chicken-meatballs',
    name: tx('Chicken Meatballs', 'Bebola Ayam', '鸡肉丸'),
    category: 'meatballs',
    blurb: tx(
      'Chicken mince rolled by hand, boiled in plain water, then frozen. ORI is a mix of vegetables, RED is beetroot, PURPLE is purple cabbage. Choose a flavour and a pack size.',
      'Daging ayam dicincang, digulung tangan, direbus dalam air biasa kemudian dibekukan. ORI campuran sayur, RED beetroot, PURPLE kubis ungu. Pilih perisa dan saiz pek.',
      '鸡肉碎手工搓成丸，清水煮熟后冷冻。ORI 是混合蔬菜，RED 是红菜头，PURPLE 是紫甘蓝。选口味与包装大小。',
    ),
    note: tx(
      'One or two meatballs alongside their cubes at dusk.',
      'Satu atau dua bebola bersama kiub waktu senja.',
      '黄昏时配着主食方块给一两颗。',
    ),
    image: asset('/images/food-meatballs-bag.jpg'),
    imageAlt: tx(
      'A clear bag of chicken meatballs sealed with the round MyGliderStories label',
      'Pek jelas berisi bebola ayam dengan label bulat MyGliderStories',
      '一袋鸡肉丸，封口贴着圆形 MyGliderStories 标签',
    ),
    images: [
      {
        options: { flavour: 'ori' },
        src: asset('/images/meatball-original.jpg'),
        alt: tx(
          'Chicken meatballs with flecks of mixed vegetables on a wooden tray, labelled original',
          'Bebola ayam dengan campuran sayur di atas dulang kayu, berlabel original',
          '混合蔬菜鸡肉丸放在木托盘上，标示 original',
        ),
      },
      {
        options: { flavour: 'purple' },
        src: asset('/images/meatball-purple.jpg'),
        alt: tx(
          'Chicken meatballs with purple cabbage on a wooden tray, labelled purple',
          'Bebola ayam dengan kubis ungu di atas dulang kayu, berlabel purple',
          '紫甘蓝鸡肉丸放在木托盘上，标示 purple',
        ),
      },
    ],
    groups: [
      {
        key: 'flavour',
        label: tx('Flavour', 'Perisa', '口味'),
        choices: meatballFlavours.map((flavour) => ({
          id: flavour.id,
          label: flavour.label,
          note: flavour.note,
        })),
      },
      {
        key: 'size',
        label: tx('Pack size', 'Saiz pek', '包装'),
        choices: meatballSizes.map((size) => ({ id: size.id, label: size.label })),
      },
    ],
    variants: meatballVariants,
  },
]

export const boardingPerks = [
  {
    title: tx('Their own room', 'Bilik mereka sendiri', '自己的房间'),
    body: tx(
      'Each family gets a separate enclosure in a quiet, air-conditioned room away from the grooming table.',
      'Setiap keluarga mendapat kandang berasingan dalam bilik berhawa dingin yang tenang, jauh dari meja dandanan.',
      '每个家庭都有独立笼位，安静、有空调，远离美容台。',
    ),
  },
  {
    title: tx('First come, first served', 'Siapa cepat, dia dapat', '先到先得'),
    body: tx(
      'Dates are held once we confirm on WhatsApp. School holidays and long weekends fill up first, so book early.',
      'Tarikh dipegang setelah kami sahkan di WhatsApp. Cuti sekolah dan hujung minggu panjang cepat penuh, jadi tempah awal.',
      '我们在 WhatsApp 确认后才会保留日期。学校假期和长周末最快满位，请早预订。',
    ),
  },
  {
    title: tx('Two meals a day', 'Dua hidangan sehari', '每天两餐'),
    body: tx(
      'Food goes in when they actually wake up, and again before we close — never one big morning bowl.',
      'Makanan diberi ketika mereka benar-benar bangun, dan sekali lagi sebelum kami tutup — bukan satu mangkuk besar pagi.',
      '在它们真正醒来时喂食，关门前再喂一次——不是早上放一大碗。',
    ),
  },
  {
    title: tx('Daily proof of life', 'Bukti harian', '每日报平安'),
    body: tx(
      'A photo or short video on WhatsApp each evening — eating, playing or curled in a pouch.',
      'Gambar atau video pendek di WhatsApp setiap petang — makan, bermain atau bergulung dalam pouch.',
      '每晚在 WhatsApp 传照片或短视频——吃东西、玩耍，或蜷在睡袋里。',
    ),
  },
]

export const boardingChecklist = [
  tx(
    'Their own cage — they stay in it, so the room smells like home',
    'Kandang sendiri — mereka tinggal di dalamnya, jadi bilik berbau seperti rumah',
    '它们自己的笼子——住在里面，房间就有家的味道',
  ),
  tx(
    'Their favourite sleeping pouch, unwashed',
    'Pouch tidur kegemaran, tidak dibasuh',
    '它们最喜欢的睡袋，不用洗',
  ),
  tx(
    'Any medication or special food, with written instructions',
    'Sebarang ubat atau makanan khas, dengan arahan bertulis',
    '任何药物或特别食物，附书面指示',
  ),
  tx(
    'A recent health note if they have seen a vet in the last month',
    'Nota kesihatan terkini jika mereka jumpa vet dalam sebulan terakhir',
    '一个月内看过兽医的话，带上健康记录',
  ),
  tx(
    'Emergency contact and your travel dates',
    'Kenalan kecemasan dan tarikh perjalanan anda',
    '紧急联络人与你的旅行日期',
  ),
]

export const careSteps = [
  {
    numeral: '01',
    title: tx('A quiet handover', 'Serahan yang tenang', '安静地交接'),
    body: tx(
      'You arrive to a dim room and a warm towel. We weigh them, check their paws and let them settle into a pouch before we begin — no bright lights, no loud dryer.',
      'Anda tiba di bilik malap dengan tuala hangat. Kami timbang, periksa tapak kaki dan biarkan mereka tenang dalam pouch sebelum mula — tiada lampu terang, tiada pengering bising.',
      '迎接你的是昏暗房间和温热毛巾。我们先称重、检查脚掌，让它们在睡袋里安定下来才开始——没有强光，没有吵杂的吹风机。',
    ),
  },
  {
    numeral: '02',
    title: tx('The trim itself', 'Proses memotong', '修剪过程'),
    body: tx(
      'One paw at a time, with a soft file after. Nail cutting is RM 12; full grooming adds ear cleaning and a body wipe for RM 20. We never rush a nervous glider — if they need a break, we take one.',
      'Satu tapak demi satu, difail lembut selepasnya. Potong kuku RM 12; dandanan penuh tambah cuci telinga dan lap badan pada RM 20. Kami tidak tergesa dengan glider yang gementar — jika perlu berehat, kami berehat.',
      '一只脚一只脚来，之后轻轻磨平。修甲 RM 12；全套护理加上清耳与擦身 RM 20。我们不会催紧张的蜜袋鼯——需要休息就休息。',
    ),
  },
  {
    numeral: '03',
    title: tx('A note home', 'Nota untuk dibawa pulang', '带回家的记录'),
    body: tx(
      'You get a photo, their weight and anything worth watching — a small cut, a dry patch, a nail that needs attention sooner. Care that continues after you leave.',
      'Anda terima gambar, berat dan apa sahaja yang perlu diperhatikan — luka kecil, kulit kering, kuku yang perlu perhatian awal. Penjagaan yang berterusan selepas anda pulang.',
      '你会收到照片、体重，以及任何值得注意的事——小伤口、干燥的皮肤、需要早点处理的指甲。你离开后，护理仍在继续。',
    ),
  },
]

export const testimonials = [
  {
    quote:
      'After trying the cubes my babies are getting more and more healthy. Will continue to repeat order in the future.',
    name: 'Xi Yue',
    detail: tx('Facebook review · Sep 2021', 'Ulasan Facebook · Sep 2021', 'Facebook 评价 · 2021 年 9 月'),
  },
  {
    quote:
      'My glider was a picky eater. After buying their meatballs, no more pickiness — I will be ordering again.',
    name: 'Sann Gew',
    detail: tx(
      'Facebook review · Aug 2021 · translated',
      'Ulasan Facebook · Ogos 2021 · diterjemah',
      'Facebook 评价 · 2021 年 8 月 · 翻译',
    ),
  },
  {
    quote: 'Great services! My gliders like the food so much! Will order again.',
    name: 'Wendy Gilders',
    detail: tx('Facebook review · Mar 2020', 'Ulasan Facebook · Mac 2020', 'Facebook 评价 · 2020 年 3 月'),
  },
]

export type Faq = { id: string; q: Localized; a: Localized }

export const faqs: Faq[] = [
  {
    id: 'appointment',
    q: tx('Do I need an appointment?', 'Perlukah temu janji?', '需要预约吗？'),
    a: tx(
      'Yes — the studio is appointment-only so the room stays quiet for the gliders. Message us on WhatsApp and we will confirm a slot, usually within a few hours during opening hours.',
      'Ya — studio ini hanya dengan temu janji supaya bilik kekal tenang untuk glider. Hubungi kami di WhatsApp dan kami sahkan slot, biasanya dalam beberapa jam pada waktu operasi.',
      '需要——工作室只接受预约，让房间保持安静。在 WhatsApp 传信息给我们，营业时间内通常几小时就会确认时段。',
    ),
  },
  {
    id: 'price',
    q: tx('How much does grooming cost?', 'Berapa kos dandanan?', '护理多少钱？'),
    a: tx(
      'Nail cutting only is RM 12 per glider. Full grooming — nail cutting, ear cleaning and a body wipe — is RM 20 per glider. Hotel stays are RM 18 a night with food provided, or RM 15 if you bring their food.',
      'Potong kuku sahaja RM 12 seekor. Dandanan penuh — potong kuku, cuci telinga dan lap badan — RM 20 seekor. Penginapan hotel RM 18 semalam dengan makanan disediakan, atau RM 15 jika anda bawa makanan mereka.',
      '仅修甲每只 RM 12。全套护理——修甲、清耳、擦身——每只 RM 20。寄宿含食物每晚 RM 18，自备食物每晚 RM 15。',
    ),
  },
  {
    id: 'frequency',
    q: tx('How often should nails be trimmed?', 'Berapa kerap kuku perlu dipotong?', '多久需要修一次指甲？'),
    a: tx(
      'Most gliders need it every 3 to 4 weeks. If you notice nails catching on fleece, scratching skin or curling, it is time. We will note the date of your last trim so the next one is easy to plan.',
      'Kebanyakan glider perlu setiap 3 hingga 4 minggu. Jika kuku tersangkut pada fleece, mencalar kulit atau melengkung, sudah tiba masanya. Kami catat tarikh potongan terakhir supaya yang seterusnya mudah dirancang.',
      '大多数蜜袋鼯每 3 到 4 周需要一次。如果指甲勾住绒布、刮伤皮肤或开始弯曲，就是时候了。我们会记下上次修甲的日期，方便安排下一次。',
    ),
  },
  {
    id: 'customise',
    q: tx('Can I choose what goes into the food?', 'Bolehkah saya pilih isi makanan?', '可以自选食物成分吗？'),
    a: tx(
      'Yes. Start from the basic series (fruit and veg) or the chicken series (the same base with chicken), pick small or large, and add calcium, multivitamin or Ensure if the diet you feed needs it. Extra fruit or veg is RM 5 — we mix it in, we do not sell the powders separately.',
      'Boleh. Mulakan dengan siri basic (buah dan sayur) atau siri ayam (asas sama dengan ayam), pilih kecil atau besar, dan tambah calcium, multivitamin atau Ensure jika diet anda memerlukannya. Tambahan buah atau sayur RM 5 — kami campurkan, kami tidak menjual serbuk secara berasingan.',
      '可以。从基本系列（水果蔬菜）或鸡肉系列（同基底加鸡肉）开始，选小份或大份，再按你目前的饮食加入钙粉、综合维他命或 Ensure。额外水果或蔬菜 RM 5——我们拌进去，不单独卖粉末。',
    ),
  },
  {
    id: 'birds',
    q: tx('Do you board birds too?', 'Adakah anda menginapkan burung?', '也接受鸟类寄宿吗？'),
    a: tx(
      'Yes. Our bird room is separate from the glider room, with its own air handling and lighting schedule. Message us with your bird species and cage size for a quote.',
      'Ya. Bilik burung kami berasingan dari bilik glider, dengan pengudaraan dan jadual cahaya sendiri. Hubungi kami dengan spesies burung dan saiz kandang untuk sebut harga.',
      '接受。鸟房与蜜袋鼯房分开，有独立的通风与光照时间。传信息告诉我们鸟种和笼子大小，我们会报价。',
    ),
  },
  {
    id: 'cage',
    q: tx('Do I need to bring my cage?', 'Perlukah bawa kandang sendiri?', '需要带自己的笼子吗？'),
    a: tx(
      'Please do. Gliders settle fastest in their own cage with their own pouch, so the stay happens at our place but in their setup. Bring the cage, the pouch and their usual food; we will show you where it goes at drop-off.',
      'Sila bawa. Glider paling cepat tenang dalam kandang dan pouch sendiri, jadi penginapan berlaku di tempat kami tetapi dalam persekitaran mereka. Bawa kandang, pouch dan makanan biasa; kami tunjukkan tempatnya semasa menghantar.',
      '请带上。蜜袋鼯在自己的笼子和睡袋里最快安定，所以住宿在我们这里、环境是它们的。带笼子、睡袋和平时吃的食物，送达时我们会告诉你怎么放。',
    ),
  },
  {
    id: 'sell',
    q: tx('Do you sell gliders?', 'Adakah anda menjual glider?', '你们卖蜜袋鼯吗？'),
    a: tx(
      'No. We are a care studio, not a breeder. We focus on nail cutting, grooming, food and boarding, and we are happy to help you care for the glider you already have.',
      'Tidak. Kami studio penjagaan, bukan pembiak. Kami fokus pada potong kuku, dandanan, makanan dan penginapan, dan gembira membantu anda menjaga glider yang sedia ada.',
      '不卖。我们是护理工作室，不是繁殖者。我们专注修甲、护理、鲜食与寄宿，也乐意帮你照顾好已有的蜜袋鼯。',
    ),
  },
  {
    id: 'unwell',
    q: tx('What if my glider is unwell?', 'Bagaimana jika glider saya sakit?', '蜜袋鼯生病了怎么办？'),
    a: tx(
      'We do not treat illness. If your glider is showing symptoms, please see an exotic vet first. We can board a recovering glider only with clear instructions from your vet, and we will follow them exactly.',
      'Kami tidak merawat penyakit. Jika glider anda menunjukkan simptom, sila jumpa vet eksotik dahulu. Kami boleh menginapkan glider yang sedang pulih hanya dengan arahan jelas dari vet anda, dan kami akan mematuhinya.',
      '我们不治疗疾病。如果出现症状，请先看异宠兽医。只有在兽医有明确指示时我们才接受康复中的蜜袋鼯寄宿，并会完全照做。',
    ),
  },
  {
    id: 'pay',
    q: tx('How many gliders can stay at once?', 'Berapa glider boleh menginap sekali?', '一次可以寄宿几只？'),
    a: tx(
      'Hotel places are limited and given first come, first served. Message us with your dates early; school holidays and long weekends are usually booked first. One family is cared for at a time so the room stays quiet.',
      'Tempat hotel terhad dan diberi mengikut siapa cepat, dia dapat. Hubungi kami awal dengan tarikh anda; cuti sekolah dan hujung minggu panjang biasanya ditempah dahulu. Satu keluarga dijaga pada satu masa supaya bilik kekal tenang.',
      '寄宿名额有限，先到先得。请尽早把日期传给我们；学校假期和长周末通常最先订满。一次只照顾一个家庭，房间才能保持安静。',
    ),
  },
  {
    id: 'trade',
    q: tx('Can you host a nail-cutting day for my shop?', 'Bolehkah anda adakan hari potong kuku untuk kedai saya?', '可以为我的店办修甲日吗？'),
    a: tx(
      'Yes — we run nail-cutting days and supply our frozen food at trade rates to pet shops and breeders. Message us with your location and expected number of gliders.',
      'Ya — kami adakan hari potong kuku dan membekalkan makanan beku pada kadar borong kepada kedai haiwan dan pembiak. Hubungi kami dengan lokasi dan anggaran bilangan glider.',
      '可以——我们办修甲日，也以批发价供应冷冻鲜食给宠物店和繁殖者。传信息告诉我们地点和预计蜜袋鼯数量。',
    ),
  },
]

export const values = [
  {
    title: tx('Low light, low stress', 'Cahaya malap, tekanan rendah', '低光，低压力'),
    body: tx(
      'Gliders are prey animals. Our studio is dim, quiet and closed to walk-ins, so they never meet a crowd.',
      'Glider ialah haiwan mangsa. Studio kami malap, tenang dan tertutup kepada pelawat tanpa janji, jadi mereka tidak bertemu orang ramai.',
      '蜜袋鼯是猎物型动物。我们的工作室昏暗、安静、不接待临时上门，它们不会面对人群。',
    ),
  },
  {
    title: tx('Small, honest batches', 'Batch kecil, jujur', '小批量，老实做'),
    body: tx(
      'Food is made weekly in small batches. If something is out of stock, we will tell you when it is back — not sell you an old tub.',
      'Makanan dibuat setiap minggu dalam batch kecil. Jika kehabisan, kami beritahu bila stok kembali — bukan menjual tab lama.',
      '鲜食每周小批量制作。缺货时会告诉你什么时候补货——不会把旧货卖给你。',
    ),
  },
  {
    title: tx('Notes, not guesses', 'Nota, bukan tekaan', '记录，不靠猜'),
    body: tx(
      'Every visit is logged: weight, nails, appetite, mood. It is how we notice a small change before it becomes a problem.',
      'Setiap lawatan dicatat: berat, kuku, selera, mood. Begitulah kami perasan perubahan kecil sebelum menjadi masalah.',
      '每次到访都记录：体重、指甲、食欲、精神。这样能在小变化变成问题前发现它。',
    ),
  },
]
