import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { Arrow, SectionHead } from '../components/ui'
import { BRAND, values, waLink } from '../data/content'
import { useParallax } from '../lib/hooks'
import { asset } from '../lib/asset'
import { tx, useLang } from '../lib/i18n'

export default function Story() {
  const { t, say } = useLang()
  const portraitRef = useParallax<HTMLImageElement>(0.04)
  const foodRef = useParallax<HTMLImageElement>(-0.06)

  const press: { src: string; label: string; alt: string; wide?: boolean }[] = [
    {
      src: asset('/images/reviews-facebook.jpg'),
      label: say(tx('Facebook reviews · 2020–2021', 'Ulasan Facebook · 2020–2021', 'Facebook 评价 · 2020–2021')),
      alt: say(
        tx(
          'Facebook recommendations for MyGliderStories from Xi Yue, Sann Gew and Wendy Gilders',
          'Saranan Facebook untuk MyGliderStories daripada Xi Yue, Sann Gew dan Wendy Gilders',
          'Xi Yue、Sann Gew 和 Wendy Gilders 给 MyGliderStories 的 Facebook 推荐',
        ),
      ),
    },
    {
      src: asset('/images/why-gliderstories.jpg'),
      label: say(tx('Why our food · the post we share', 'Mengapa makanan kami · postingan kami', '为什么选我们的鲜食 · 我们分享的帖')),
      alt: say(
        tx(
          'Infographic explaining that the food is made by an experienced sugar glider specialist, balanced at a 2:1 calcium to phosphorus ratio and frozen fresh',
          'Infografik yang menerangkan makanan dibuat oleh pakar sugar glider berpengalaman, seimbang pada nisbah kalsium-fosforus 2:1 dan dibekukan segar',
          '图文说明鲜食由经验丰富的蜜袋鼯专家制作，钙磷比例 2:1，新鲜冷冻',
        ),
      ),
      wide: true,
    },
    {
      src: asset('/images/nails-hold.jpg'),
      label: say(tx('Nail trim · one paw at a time', 'Potong kuku · satu tapak demi satu', '修甲 · 一只脚一只脚来')),
      alt: say(
        tx(
          'A keeper trimming a sugar glider’s nails with a black clipper while it rests in a leopard-print pouch',
          'Penjaga memotong kuku sugar glider dengan penyepit hitam sambil ia berehat dalam pouch corak harimau bintang',
          '照顾者用黑色指甲钳为蜜袋鼯修甲，它安静地待在豹纹睡袋里',
        ),
      ),
    },
  ]

  const milestones = [
    {
      year: '2019',
      title: say(tx('One glider, one spare room', 'Seekor glider, satu bilik kosong', '一只蜜袋鼯，一间空房')),
      body: say(
        tx(
          'A pair of rescues arrived with overgrown nails and no idea how to trim them safely. The first soft file was bought that week.',
          'Sepasang glider penyelamat tiba dengan kuku terlalu panjang dan kami tidak tahu cara memotongnya dengan selamat. Fail lembut pertama dibeli minggu itu.',
          '一对被救助的蜜袋鼯来时指甲过长，我们也不知道怎样安全修剪。那一周买了第一把软磨甲锉。',
        ),
      ),
    },
    {
      year: '2021',
      title: say(tx('The pantry starts', 'Pantri bermula', '粮仓开始')),
      body: say(
        tx(
          'Friends kept asking what to feed. We began blending main food, rolling meatballs and freezing both in the kitchen, labelled by hand.',
          'Rakan-rakan terus bertanya apa yang perlu diberi makan. Kami mula memblend makanan utama, menggulung bebola dan membekukan semuanya di dapur, berlabel tangan.',
          '朋友不断问该喂什么。我们开始在厨房搅拌主食、搓鸡肉丸、冷冻，再用手写标签。',
        ),
      ),
    },
    {
      year: '2023',
      title: say(tx('A room of their own', 'Bilik mereka sendiri', '自己的房间')),
      body: say(
        tx(
          'The studio moved out of the house: a dim grooming table, two hotel enclosures, and a door that stays closed to walk-ins.',
          'Studio berpindah keluar dari rumah: meja dandanan malap, dua kandang hotel, dan pintu yang tertutup kepada pelawat tanpa janji.',
          '工作室搬出家门：昏暗的美容台、两个寄宿笼位，以及一扇不接待临时上门的门。',
        ),
      ),
    },
    {
      year: say(tx('Today', 'Hari ini', '今天')),
      title: say(tx('A small community', 'Komuniti kecil', '一个小小的社群')),
      body: say(
        tx(
          `${BRAND.followers} glider parents follow the stories. We still answer every WhatsApp ourselves.`,
          `${BRAND.followers} ibu bapa glider mengikuti kisah ini. Kami masih menjawab setiap WhatsApp sendiri.`,
          `${BRAND.followers} 位蜜袋鼯家长追踪这些故事。每一条 WhatsApp 仍然由我们亲自回复。`,
        ),
      ),
    },
  ]

  return (
    <>
      <section className="story-hero">
        <div className="shell story-hero__inner">
          <Reveal as="p" className="eyebrow eyebrow--light" variant="fade">
            <span className="eyebrow__dot" />
            {t.nav.story}
          </Reveal>
          <Reveal delay={60}>
            <h1>
              {say(tx('It began with', 'Ia bermula dengan', '一切从一只'))}
              <br />
              {say(tx('one nervous', 'seekor glider', '紧张的'))} <em>{say(tx('glider.', 'yang gementar.', '蜜袋鼯开始。'))}</em>
            </h1>
          </Reveal>
          <Reveal as="p" className="story-hero__lede" delay={140}>
            {say(
              tx(
                'MyGliderStories is a care studio in Malaysia — not a breeder, not a chain. We keep gliders ourselves, and everything here exists because we needed it first.',
                'MyGliderStories ialah studio penjagaan di Malaysia — bukan pembiak, bukan rangkaian. Kami sendiri memelihara glider, dan semua di sini wujud kerana kami memerlukannya dahulu.',
                'MyGliderStories 是马来西亚的一间护理工作室——不是繁殖场，也不是连锁店。我们自己也养蜜袋鼯，这里的每一件事都是因为我们先需要它。',
              ),
            )}
          </Reveal>
        </div>
        <Sparkles />
        <div className="story-hero__collage">
          <div className="story-hero__img story-hero__img--a">
            <img
              ref={portraitRef}
              src={asset('/images/glider-pouch.jpg')}
              alt={say(
                tx(
                  'A sugar glider peeking out of a fleece sleeping pouch hanging in its cage',
                  'Sugar glider mengintai dari pouch tidur fleece yang tergantung dalam kandang',
                  '蜜袋鼯从挂在笼里的绒布睡袋探出头',
                ),
              )}
            />
          </div>
          <div className="story-hero__img story-hero__img--b">
            <img
              ref={foodRef}
              src={asset('/images/glider-portrait.jpg')}
              alt={say(
                tx(
                  "Close-up of a sugar glider's face, dark eye mask and pink nose in focus",
                  'Gambar dekat muka sugar glider, topeng mata gelap dan hidung merah jambu dalam fokus',
                  '蜜袋鼯脸部特写，深色眼罩与粉色鼻子清晰可见',
                ),
              )}
            />
          </div>
          <span className="story-hero__caption">
            {say(tx('The studio, after hours', 'Studio, selepas waktu operasi', '打烊后的工作室'))}
          </span>
        </div>
      </section>

      <section className="section story-intro">
        <div className="shell story-intro__grid">
          <Reveal as="p" className="story-intro__big" variant="up">
            {say(
              tx(
                '“A sugar glider is not a pocket pet. It is a small, social, nocturnal animal that notices',
                '“Sugar glider bukan haiwan poket. Ia haiwan kecil, sosial dan nokturnal yang menyedari',
                '“蜜袋鼯不是口袋宠物。它是一种小巧、社交、夜行的小动物，会注意到',
              ),
            )}
            <em> {say(tx('everything', 'segala-galanya', '一切'))}</em>
            {say(
              tx(
                ' — including how you hold it.”',
                ' — termasuk cara anda memegangnya.”',
                '——包括你怎么抱它。”',
              ),
            )}
          </Reveal>
          <div className="story-intro__side">
            <p>
              {say(
                tx(
                  'We have kept sugar gliders for more than fourteen years, and seven of them live here. Everything on this site was tried on them first: the frozen food, the trims, the hotel nights.',
                  'Kami memelihara sugar glider lebih empat belas tahun, dan tujuh daripadanya tinggal di sini. Semua di laman ini dicuba pada mereka dahulu: makanan beku, potongan kuku, malam di hotel.',
                  '我们养蜜袋鼯超过十四年，其中七只就住在这里。网站上的每一样东西都先用在它们身上：冷冻鲜食、修甲、寄宿。',
                ),
              )}
            </p>
            <p>
              {say(
                tx(
                  'We started because a trim felt impossible to get right: the wrong light, the wrong grip, a queue of strangers. Gliders remember that. So we built a place where the appointment is the only thing on the schedule, and the animal sets the pace.',
                  'Kami bermula kerana potong kuku terasa mustahil dilakukan dengan betul: cahaya salah, pegangan salah, barisan orang asing. Glider ingat semua itu. Jadi kami bina tempat di mana temu janji satu-satunya jadual, dan haiwan menentukan rentak.',
                  '我们开始，是因为修甲似乎总是做不对：灯光不对、手势不对、还要排在一群陌生人后面。蜜袋鼯会记得。所以我们建了一个地方，预约是日程上唯一的事，节奏由动物决定。',
                ),
              )}
            </p>
            <p>
              {say(
                tx(
                  'The food came next, then the hotel — each one a thing our own gliders needed. Nothing here was designed to scale quickly. It was designed so one small animal could arrive, settle, and leave a little calmer than it came.',
                  'Makanan menyusul, kemudian hotel — setiap satu keperluan glider kami sendiri. Tiada apa di sini direka untuk berkembang cepat. Ia direka supaya seekor haiwan kecil boleh tiba, tenang, dan pulang lebih tenang daripada datang.',
                  '接着是鲜食，然后是寄宿——每一项都是我们自己蜜袋鼯的需要。这里没有一样东西是为了快速扩张而设计的，而是为了一只小动物能来、安定下来，离开时比来时更平静。',
                ),
              )}
            </p>
            <a
              className="text-link"
              href={waLink('Hi MyGliderStories! I read your story and have a question.')}
              target="_blank"
              rel="noreferrer"
            >
              {say(tx('Say hello', 'Sapa kami', '打个招呼'))} <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="section story-values">
        <div className="shell">
          <SectionHead
            eyebrow={say(tx('What we hold to', 'Pegangan kami', '我们坚持的'))}
            title={
              <>
                {say(tx('Three rules we', 'Tiga peraturan yang', '三条我们'))}
                <br />
                {say(tx('do not', 'tidak', '绝不'))} <em>{say(tx('break.', 'langgar.', '打破的规则。'))}</em>
              </>
            }
          />
          <div className="story-values__grid">
            {values.map((value, index) => (
              <Reveal className="value-card" key={say(value.title)} delay={index * 80}>
                <span className="value-card__num">0{index + 1}</span>
                <h3>{say(value.title)}</h3>
                <p>{say(value.body)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section timeline">
        <div className="shell timeline__grid">
          <div className="timeline__intro">
            <p className="eyebrow">
              <span className="eyebrow__dot" />
              {say(tx('How we got here', 'Bagaimana kami sampai ke sini', '我们怎么走到这里'))}
            </p>
            <h2>
              {say(tx('Slow, on', 'Perlahan, dengan', '慢慢地，'))}
              <br />
              <em>{say(tx('purpose.', 'tujuan.', '刻意地。'))}</em>
            </h2>
            <p>
              {say(
                tx(
                  'No franchise plan. Just a series of small problems we wanted to solve well.',
                  'Tiada rancangan francais. Hanya satu siri masalah kecil yang ingin kami selesaikan dengan baik.',
                  '没有加盟计划，只有一连串我们想认真解决的小问题。',
                ),
              )}
            </p>
          </div>
          <div className="timeline__list">
            {milestones.map((milestone, index) => (
              <Reveal className="timeline__item" key={milestone.year} delay={index * 60}>
                <span className="timeline__year">{milestone.year}</span>
                <div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section story-gallery">
        <div className="shell">
          <div className="story-gallery__grid">
            <Reveal variant="scale">
              <img
                src={asset('/images/hero-glider-wide.jpg')}
                alt={say(
                  tx(
                    'A sugar glider lying along a branch, dark dorsal stripe and eye mask clear',
                    'Sugar glider berbaring di dahan, jalur belakang gelap dan topeng mata jelas',
                    '蜜袋鼯趴在树枝上，深色背纹与眼罩清晰可见',
                  ),
                )}
                loading="lazy"
              />
            </Reveal>
            <Reveal variant="scale" delay={70}>
              <img
                src={asset('/images/glider-hand.jpg')}
                alt={say(
                  tx(
                    'A sugar glider sitting on an open hand, tail curled around the palm',
                    'Sugar glider duduk di tapak tangan terbuka, ekor bergulung di telapak',
                    '蜜袋鼯坐在张开的手上，尾巴卷着手心',
                  ),
                )}
                loading="lazy"
              />
            </Reveal>
            <Reveal variant="scale" delay={140}>
              <img
                src={asset('/images/glider-feeding-home.jpg')}
                alt={say(
                  tx(
                    'A sugar glider reaching for a bowl of chicken meatballs on a table at home',
                    'Sugar glider mencapai mangkuk bebola ayam di atas meja di rumah',
                    '蜜袋鼯在家里桌上伸爪够向一碗鸡肉丸',
                  ),
                )}
                loading="lazy"
              />
            </Reveal>
          </div>
          <div className="story-gallery__foot">
            <p>
              {say(
                tx(
                  'Follow the small things — trims, first nights, new pouches.',
                  'Ikuti perkara kecil — potongan kuku, malam pertama, pouch baru.',
                  '跟着这些小事情——修甲、第一个晚上、新睡袋。',
                ),
              )}
            </p>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="btn btn--outline-dark">
              {BRAND.instagramHandle} <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="section press-wall">
        <div className="shell">
          <SectionHead
            eyebrow={say(tx('From the Facebook page', 'Dari halaman Facebook', '来自 Facebook 专页'))}
            title={
              <>
                {say(tx('The real posts,', 'Postingan sebenar,', '真实的帖子，'))}
                <br />
                {say(tx('not a', 'bukan', '不是'))} <em>{say(tx('mock-up.', 'mock-up.', '样板。'))}</em>
              </>
            }
            lede={say(
              tx(
                'Reviews, the food we actually pack, and a trim in progress — the same pictures that go out on the page.',
                'Ulasan, makanan yang kami pek sebenar, dan proses potong kuku — gambar yang sama disiarkan di halaman.',
                '评价、我们实际包装的鲜食，以及修甲过程——和专页上发出的同一批照片。',
              ),
            )}
          />
          <div className="press-wall__grid">
            {press.map((item, index) => (
              <Reveal
                key={item.src}
                delay={index * 70}
                className={`press-card ${item.wide ? 'press-card--wide' : ''}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span>{item.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta final-cta--story">
        <div className="final-cta__glow" aria-hidden="true" />
        <Sparkles tone="white" count={7} />
        <div className="shell final-cta__inner">
          <Reveal>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" />
              {say(tx('Come and see', 'Datang dan lihat', '来看看'))}
            </p>
            <h2>
              {say(tx('We would love', 'Kami ingin', '我们很想'))}
              <br />
              {say(tx('to meet', 'berjumpa', '见见'))} <em>{say(tx('them.', 'mereka.', '它们。'))}</em>
            </h2>
            <p className="final-cta__lede">
              {say(
                tx(
                  'Book a grooming slot, a night at the hotel, or just send a message with a photo. We answer every one ourselves.',
                  'Tempah slot dandanan, semalaman di hotel, atau hantar mesej dengan gambar. Kami jawab semuanya sendiri.',
                  '预约护理时段、订一晚寄宿，或只是传张照片和留言。每一条都由我们亲自回复。',
                ),
              )}
            </p>
            <div className="final-cta__actions">
              <Link to="/book" className="btn btn--amber">
                {t.common.bookAppointment} <Arrow />
              </Link>
              <a className="btn btn--ghost" href={BRAND.instagram} target="_blank" rel="noreferrer">
                {say(tx('See the stories', 'Lihat kisahnya', '看看故事'))}
              </a>
            </div>
          </Reveal>
          <div className="final-cta__orbit" aria-hidden="true">
            <span className="final-cta__moon" />
            <span className="final-cta__ring final-cta__ring--1" />
            <span className="final-cta__ring final-cta__ring--2" />
          </div>
        </div>
      </section>
    </>
  )
}
