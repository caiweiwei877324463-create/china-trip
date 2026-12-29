window.TRIP_DATA = {
  vehicles: [
    { id: "train", name: "复兴号小高铁", emoji: "🚄", desc: "呜呜咔嚓，贴地飞驰！", moveText: "呜呜咔嚓！小高铁亮起流光轨道，飞快驶向" },
    { id: "sleigh", name: "冰雪魔法雪橇", emoji: "🛷", desc: "叮叮当当，撒一路雪花！", moveText: "叮叮当当！魔法雪橇撒着漫天冰晶雪花，滑向" },
    { id: "balloon", name: "彩虹热气球", emoji: "🎈", desc: "飘在云朵上看风景！", moveText: "呼呼升空！彩虹热气球穿过软绵绵的云朵，飘向" }
  ],
  items: [
    { id: "camera", name: "魔法小相机", emoji: "📷", desc: "实景卡里咔嚓拍拍立得" },
    { id: "lunchbox", name: "馋嘴小餐盒", emoji: "🍱", desc: "把各地美食装进餐盒带走" },
    { id: "magnifier", name: "历史放大镜", emoji: "🔍", desc: "照出每幅画里隐藏的第5个彩蛋" }
  ],
  guides: {
    elsa: {
      id: "elsa",
      name: "❄️ 冰雪姐姐",
      shortName: "冰雪姐姐",
      img: "images/guide_elsa.jpg",
      audio: "audio_trip/char_elsa.mp3",
      greeting: "你好呀小探险家！我是冰雪姐姐，今天由我挥舞冰雪魔法棒，带你发现世界各地的神奇故事！"
    },
    olaf: {
      id: "olaf",
      name: "⛄ 开心小雪人",
      shortName: "开心小雪人",
      img: "images/guide_olaf.jpg",
      audio: "audio_trip/char_olaf.mp3",
      greeting: "嘻嘻，选我选我！我是最爱吃美食和拥抱的开心小雪人，快帮我收拾书包出发去探险吧！"
    },
    anna: {
      id: "anna",
      name: "🧭 元气妹妹",
      shortName: "元气妹妹",
      img: "images/guide_anna.jpg",
      audio: "audio_trip/char_anna.mp3",
      greeting: "耶！我是元气满满的安娜妹妹，指南针已经转起来啦，我们一起去寻找最好玩的宝藏吧！"
    }
  },
  chapters: [
    {
      id: "gd",
      name: "广东岭南线",
      badge: "第一篇章",
      emoji: "🦁",
      subtitle: "第一篇章 · 岭南奇遇线（广州 → 东莞 → 深圳 → 珠海 → 佛山）",
      routeMap: "images/map_lingnan.jpg",
      crownName: "广东探险王冠",
      dialectBtn: "🗣️ 学说广东话",
      dialectLabel: "广东话小课堂",
      dialectTip: {
        phrase: "早晨！唔该！好靓呀！",
        pronunciation: "zou2 san4（早上好）· m4 goi1（谢谢）· hou2 leng3 aa3（好漂亮呀）",
        audio: "audio_trip/dialect_gd.mp3"
      },
      cities: [
        {
          id: "guangzhou",
          name: "广州",
          title: "羊城广州 · 千年花城",
          badge: "第 1 站",
          emoji: "🦁",
          x: 42,
          y: 31,
          scene: "images/scene_guangzhou.jpg",
          souvenir: {
            id: "sv_dimsum",
            type: "food",
            name: "晶莹广式虾饺",
            emoji: "🥟",
            audio: "audio_trip/sv_dimsum.mp3",
            reaction: "哇啊！热腾腾的广州水晶虾饺，皮薄薄的，咬一口里面有弹牙的大鲜虾，太好吃啦！"
          },
          postcardTitle: "在珠江边喝早茶、看彩虹广州塔和威风醒狮！",
          hiddenEgg: {
            id: "gz_egg",
            title: "隐藏彩蛋 · 珠江夜游游船",
            category: "🔍 放大镜秘密",
            emoji: "🛳️",
            x: 70,
            y: 50,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real/gz_tower_2.jpg"],
            realFact: "珠江是我国南方很长的大河，晚上亮起彩灯的游船从广州塔下面慢慢开过，水面上就像撒了一把彩虹星星！",
            text: "哇！你的历史放大镜发现了藏在江面上的彩灯游船！两千多年前，广州就是古代海上丝绸之路的大港口，大帆船从这里把丝绸和瓷器送到世界各地呢！"
          },
          hotspots: [
            {
              id: "gz_rams",
              title: "越秀山五羊传说",
              category: "📜 历史传说",
              emoji: "🐏",
              x: 24,
              y: 23,
              guide: "elsa",
              audio: "audio_trip/gz_rams.mp3",
              realPhotos: ["images/real/gz_rams_1.jpg", "images/real/gz_rams_2.jpg"],
              realFact: "真实的五羊石像用 130 多块花岗岩拼成，有 11 米高，站在绿树环绕的越秀公园山顶，已经守护广州 60 多年啦！",
              text: "快看越秀山上的五只小石羊！很久很久以前，五位仙人骑着五只彩色的羊来到这里，把金灿灿的稻穗送给大家，所以广州又叫“羊城”哦！"
            },
            {
              id: "gz_tower",
              title: "彩虹广州塔（小蛮腰）",
              category: "🗼 标志地标",
              emoji: "🗼",
              x: 79,
              y: 28,
              guide: "anna",
              audio: "audio_trip/gz_tower.mp3",
              realPhotos: ["images/real/gz_tower_1.jpg", "images/real/gz_tower_2.jpg"],
              realFact: "真实的广州塔足足有 600 米高，差不多等于把 200 头大象叠罗汉！塔顶还有世界超高的高空横向摩天轮哦！",
              text: "哇，这就是高高的广州塔，大家叫它“小蛮腰”！一到晚上，它就会像魔法棒一样变成彩虹颜色，在珠江边闪闪发光！"
            },
            {
              id: "gz_dimsum",
              title: "广式早茶点心铺",
              category: "🍡 特色美食",
              emoji: "🥟",
              isFood: true,
              x: 20,
              y: 74,
              guide: "olaf",
              audio: "audio_trip/gz_dimsum.mp3",
              realPhotos: ["images/real/gz_dimsum_1.jpg"],
              realFact: "广东人喝早茶时，大人倒茶小朋友要用两根手指轻轻敲桌面三下，这叫“叩茶礼”，代表谢谢你！",
              text: "好香呀！广州人最喜欢早上一起喝早茶啦！一笼笼白白胖胖的晶莹虾饺、甜甜软软的叉烧包，小雪人一口就能吃掉三个！"
            },
            {
              id: "gz_lion",
              title: "热闹的广东醒狮",
              category: "🏮 传统文化",
              emoji: "🦁",
              x: 78,
              y: 76,
              guide: "anna",
              audio: "audio_trip/gz_lion.mp3",
              realPhotos: ["images/real/gz_lion_1.jpg", "images/real/gz_lion_2.jpg"],
              realFact: "每头醒狮其实是由两位厉害的武术叔叔钻在里面配合表演的：前面的人举狮头眨眼睛，后面的人摇尾巴跳高高！",
              text: "咚咚锵，咚咚锵！快看威风又可爱的广东醒狮！小狮子眨着大眼睛、摇着毛茸茸的尾巴，给大家带来好运和快乐哦！"
            }
          ]
        },
        {
          id: "dongguan",
          name: "东莞",
          title: "活力东莞 · 历史与荔枝之乡",
          badge: "第 2 站",
          emoji: "🍒",
          x: 56,
          y: 45,
          scene: "images/scene_dongguan.jpg",
          souvenir: {
            id: "sv_lychee",
            type: "food",
            name: "红彤彤东莞大荔枝",
            emoji: "🍒",
            audio: "audio_trip/sv_lychee.mp3",
            reaction: "嗯～剥开红红的果壳，东莞大荔枝晶莹剔透像白玉一样，甜滋滋的汁水在嘴巴里爆开啦！"
          },
          postcardTitle: "在东莞摘大荔枝、逛可园、看热闹划龙舟！",
          hiddenEgg: {
            id: "dg_egg",
            title: "隐藏彩蛋 · 古老的龙舟鼓",
            category: "🔍 放大镜秘密",
            emoji: "🥁",
            x: 50,
            y: 55,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real/dg_dragonboat_1.jpg"],
            realFact: "东莞的龙舟节长达整整一个月，叫做“龙舟月”！船头敲大鼓的鼓手就是总指挥，鼓声越快，船就划得越像飞一样！",
            text: "放大镜立大功啦！原来东莞的每条龙舟上都有一位鼓手，咚咚咚的鼓点就像魔法节拍器，让几十位划桨手齐心协力冲向终点！"
          },
          hotspots: [
            {
              id: "dg_humen",
              title: "虎门古炮台与林则徐",
              category: "📜 历史故事",
              emoji: "🛡️",
              x: 25,
              y: 29,
              guide: "elsa",
              audio: "audio_trip/dg_humen.mp3",
              realPhotos: ["images/real/dg_humen_1.jpg"],
              realFact: "真实的海战博物馆就在东莞虎门海边，里面保存着古老的大铁炮，提醒着大家要像林则徐爷爷一样勇敢守护家园！",
              text: "这里是东莞海边威风的虎门古炮台！很久以前，勇敢的林则徐爷爷就在这里赶走了危害大家的坏烟草，保护了好多小朋友和大人，真是个大英雄！"
            },
            {
              id: "dg_keyuan",
              title: "岭南名园 · 东莞可园",
              category: "🏯 标志地标",
              emoji: "🪷",
              x: 76,
              y: 25,
              guide: "anna",
              audio: "audio_trip/dg_keyuan.mp3",
              realPhotos: ["images/real/dg_keyuan_1.jpg"],
              realFact: "东莞可园和佛山梁园、顺德清晖园、番禺余荫山房并称“岭南四大名园”，窗户上还镶嵌着彩色的玻璃片呢！",
              text: "好漂亮的小亭子和荷花池呀！这里是东莞的可园，小桥、假山和绿树藏在一起，就像一座可以玩捉迷藏的岭南魔法小花园！"
            },
            {
              id: "dg_food",
              title: "东莞荔枝与金黄烧鹅",
              category: "🍡 特色美食",
              emoji: "🍗",
              isFood: true,
              x: 25,
              y: 76,
              guide: "olaf",
              audio: "audio_trip/dg_food.mp3",
              realPhotos: ["images/real/dg_food_1.jpg"],
              realFact: "东莞人很爱吃“荔枝柴烧鹅”，用荔枝树的木头烤出来的烧鹅外皮脆脆的，还带着淡淡的果木清香！",
              text: "哇哦，流口水啦！树上挂满红彤彤、甜丝丝的东莞大荔枝，旁边还有烤得金黄酥脆的东莞烧鹅，真想全部装进我的旅行小餐盒！"
            },
            {
              id: "dg_dragonboat",
              title: "热血沸腾划龙舟",
              category: "🛶 民俗风情",
              emoji: "🐉",
              x: 74,
              y: 80,
              guide: "anna",
              audio: "audio_trip/dg_dragonboat.mp3",
              realPhotos: ["images/real/dg_dragonboat_1.jpg"],
              realFact: "真实的传统大龙舟足足有 30 多米长，一艘船可以坐下五六十个壮壮的划手，场面可壮观啦！",
              text: "嘿哟，嘿哟，划起来！东莞的江面上正在举行热闹的划龙舟比赛呢！长长的龙舟像彩色的大水龙一样飞快往前冲，太酷啦！"
            }
          ]
        },
        {
          id: "shenzhen",
          name: "深圳",
          title: "未来深圳 · 科技与海滨乐园",
          badge: "第 3 站",
          emoji: "🚀",
          x: 70,
          y: 63,
          scene: "images/scene_shenzhen.jpg",
          souvenir: {
            id: "sv_drone",
            type: "toy",
            name: "发光科技小无人机",
            emoji: "🛸",
            audio: "audio_trip/sv_drone.mp3",
            reaction: "嗡嗡嗡起飞啦！深圳的发光科技小无人机在小屋里盘旋表演，晚上还能在夜空中变出大熊猫和小雪人图案呢！"
          },
          postcardTitle: "戴墨镜在深圳看发光无人机、逛世界之窗！",
          hiddenEgg: {
            id: "sz_egg",
            title: "隐藏彩蛋 · 小渔村变大都市",
            category: "🔍 放大镜秘密",
            emoji: "🌟",
            x: 50,
            y: 44,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real/sz_tech_2.jpg"],
            realFact: "40 多年前深圳还是一个安静的海边小渔村，如今却变成了拥有 599 米平安金融中心的超级未来科技城！",
            text: "历史放大镜照出了时光魔法！几十年前这里还只有渔船和稻田，人们用勤劳和智慧，把深圳变成了世界上成长最快的奇迹之城！"
          },
          hotspots: [
            {
              id: "sz_world",
              title: "世界之窗迷你环球游",
              category: "🎡 标志地标",
              emoji: "🗼",
              x: 22,
              y: 26,
              guide: "anna",
              audio: "audio_trip/sz_world.mp3",
              realPhotos: ["images/real/sz_world_1.jpg", "images/real/sz_world_2.jpg"],
              realFact: "深圳世界之窗里的埃菲尔铁塔按真实铁塔的 1/3 大小建造，足足有 108 米高，坐电梯还能上去看深圳全城！",
              text: "哇塞，不用坐飞机就能环游世界啦！深圳的世界之窗里藏着迷你埃菲尔铁塔和小金字塔，小火车嘟嘟嘟一圈就能看遍全世界！"
            },
            {
              id: "sz_tech",
              title: "未来科技城与无人机",
              category: "🚀 城市特色",
              emoji: "🤖",
              x: 76,
              y: 24,
              guide: "elsa",
              audio: "audio_trip/sz_tech.mp3",
              realPhotos: ["images/real/sz_tech_1.jpg", "images/real/sz_tech_2.jpg"],
              realFact: "深圳是名副其实的“无人机之都”，公园里真的有无人机外卖空投柜，点一杯奶茶十分钟就从天而降！",
              text: "快抬头看天空！深圳是一座像未来科幻世界一样的科技大都市，高高的摩天大楼直冲云霄，还有聪明的小无人机在天上送包裹呢！"
            },
            {
              id: "sz_beach",
              title: "红树林与金色海滩",
              category: "🌊 自然生态",
              emoji: "🦢",
              x: 23,
              y: 72,
              guide: "anna",
              audio: "audio_trip/sz_beach.mp3",
              realPhotos: ["images/real/sz_beach_1.jpg"],
              realFact: "每年冬天，成千上万只候鸟从北方飞到温暖的深圳湾红树林过冬，站在海边栈道就能近距离看到它们展翅飞翔！",
              text: "海风吹过来好舒服呀！沿着深圳海边的木栈道散步，能看见大片绿油油的红树林，还有长着长长细腿的小白鹭在沙滩上跳舞哦！"
            },
            {
              id: "sz_food",
              title: "沙井生蚝与光明乳鸽",
              category: "🍡 特色美食",
              emoji: "🦪",
              isFood: true,
              x: 78,
              y: 77,
              guide: "olaf",
              audio: "audio_trip/sz_food.mp3",
              realPhotos: ["images/real/sz_food_1.jpg"],
              realFact: "沙井生蚝已经有上千年养殖历史，外皮金黄脆香的光明乳鸽更是深圳小朋友超爱的特色大餐！",
              text: "吹着海风吃大餐最幸福啦！深圳有肥美鲜甜的沙井生蚝，还有烤得香喷喷、金灿灿的光明乳鸽，小雪人戴着墨镜拍了好多照片！"
            }
          ]
        },
        {
          id: "zhuhai",
          name: "珠海",
          title: "浪漫珠海 · 海洋王国与跨海大桥",
          badge: "第 4 站",
          emoji: "🐳",
          x: 46,
          y: 78,
          scene: "images/scene_zhuhai.jpg",
          souvenir: {
            id: "sv_whale",
            type: "toy",
            name: "微笑小白鲸公仔",
            emoji: "🐳",
            audio: "audio_trip/sv_whale.mp3",
            reaction: "噗噜噜～软乎乎的珠海小白鲸公仔跳起舞来，喷出一串晶莹剔透的小水泡，还在对你眨眼睛笑呢！"
          },
          postcardTitle: "穿过港珠澳大桥，和珠海长隆小白鲸打招呼！",
          hiddenEgg: {
            id: "zh_egg",
            title: "隐藏彩蛋 · 大海下的海底隧道",
            category: "🔍 放大镜秘密",
            emoji: "🚇",
            x: 56,
            y: 43,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real/zh_bridge_2.jpg"],
            realFact: "为了不挡住超级大轮船通行，港珠澳大桥中间有 6.7 公里直接潜入 40 多米深的海底，汽车就像在鱼儿肚皮下面穿行！",
            text: "哇！放大镜发现了超级工程的大秘密！港珠澳大桥不只是桥，它中间还藏着一条潜进深海里的海底隧道，太神奇啦！"
          },
          hotspots: [
            {
              id: "zh_fisher",
              title: "珠海渔女与情侣路",
              category: "📜 浪漫传说",
              emoji: "🦪",
              x: 35,
              y: 27,
              guide: "elsa",
              audio: "audio_trip/zh_fisher.mp3",
              realPhotos: ["images/real/zh_fisher_1.jpg"],
              realFact: "珠海情侣路沿着大海蜿蜒 28 公里，骑着亲子自行车吹着海风，一路都能看见蓝蓝的大海和白色的浪花！",
              text: "沿着浪漫的珠海情侣路往前走，就能看见站在海边礁石上的珠海渔女姐姐！她双手高高举起一颗亮晶晶的大珍珠，正守护着大海呢！"
            },
            {
              id: "zh_bridge",
              title: "海上巨龙 · 港珠澳大桥",
              category: "🌉 超级工程",
              emoji: "🌉",
              x: 73,
              y: 30,
              guide: "anna",
              audio: "audio_trip/zh_bridge.mp3",
              realPhotos: ["images/real/zh_bridge_1.jpg", "images/real/zh_bridge_2.jpg"],
              realFact: "港珠澳大桥全长 55 公里，是目前世界上最长的跨海大桥！桥塔的形状还藏着中国结和海豚的漂亮造型哦！",
              text: "哇，快看这条卧在蓝色大海上的银色巨龙！它就是超级雄伟的港珠澳大桥，把珠海、香港和澳门紧紧连在一起，小汽车能在大海上飞驰哦！"
            },
            {
              id: "zh_ocean",
              title: "长隆海洋王国",
              category: "🐧 萌宠乐园",
              emoji: "🐳",
              x: 19,
              y: 72,
              guide: "olaf",
              audio: "audio_trip/zh_ocean.mp3",
              realPhotos: ["images/real/zh_ocean_1.jpg"],
              realFact: "长隆海洋王国的鲸鲨馆拥有世界超大的亚克力玻璃幕墙，站在玻璃前面就像走进了真正的深蓝海底世界！",
              text: "太梦幻啦！这里是珠海长隆海洋王国！大大的水晶圆顶里游着会微笑的小白鲸、胖乎乎的大鲸鲨，还有摇摇摆摆走路的小企鹅！"
            },
            {
              id: "zh_opera",
              title: "日月贝剧院与海鲜大餐",
              category: "🐚 地标与美食",
              emoji: "🦀",
              isFood: true,
              x: 79,
              y: 63,
              guide: "elsa",
              audio: "audio_trip/zh_opera.mp3",
              realPhotos: ["images/real/zh_opera_1.jpg", "images/real/zh_opera_2.jpg"],
              realFact: "珠海大剧院建在海中小岛上，由一大一小两片洁白“贝壳”组成，大贝壳叫“日贝”，小贝壳叫“月贝”！",
              text: "海边这两颗雪白的大贝壳是什么呀？原来是珠海大剧院“日月贝”！听完好听的音乐会，旁边还有满桌鲜甜的螃蟹和大虾等着我们呢！"
            }
          ]
        },
        {
          id: "foshan",
          name: "佛山",
          title: "功夫佛山 · 祖庙与甜蜜双皮奶",
          badge: "第 5 站",
          emoji: "🥋",
          x: 24,
          y: 39,
          scene: "images/scene_foshan.jpg",
          souvenir: {
            id: "sv_milk",
            type: "food",
            name: "香甜顺德双皮奶",
            emoji: "🍮",
            audio: "audio_trip/sv_milk.mp3",
            reaction: "唔～白白嫩嫩的顺德双皮奶入口即化，像吃了一口甜甜的香草云朵，小碗都要舔得干干净净啦！"
          },
          postcardTitle: "在佛山逛祖庙、学咏春功夫、吃顺德双皮奶！",
          hiddenEgg: {
            id: "fs_egg",
            title: "隐藏彩蛋 · 500年南风古灶",
            category: "🔍 放大镜秘密",
            emoji: "🔥",
            x: 50,
            y: 52,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real/fs_pottery_1.jpg"],
            realFact: "佛山石湾的“南风古灶”是一座像长龙一样趴在山坡上的柴火龙窑，它的窑火已经整整燃烧了 500 多年没有熄灭过！",
            text: "放大镜发现了超级神奇的火焰秘密！佛山有一座 500 岁的古老龙窑，软泥巴放进去一烤，就会变成会发光的漂亮瓷器哦！"
          },
          hotspots: [
            {
              id: "fs_zumiao",
              title: "红墙金瓦 · 佛山祖庙",
              category: "🏯 标志地标",
              emoji: "🏯",
              x: 22,
              y: 24,
              guide: "elsa",
              audio: "audio_trip/fs_zumiao.mp3",
              realPhotos: ["images/real/fs_zumiao_1.jpg"],
              realFact: "佛山祖庙最神奇的地方是“屋顶上的连环画”——用彩色石湾陶塑捏出几百个小人物，经历百年风吹雨打依然鲜艳！",
              text: "快看佛山祖庙的屋顶呀！上面站着好多用彩色陶泥捏出来的小神仙和小狮子，红墙金瓦闪闪发光，已经在这里站了好几百年呢！"
            },
            {
              id: "fs_kungfu",
              title: "中国功夫之乡 · 咏春拳",
              category: "📜 历史文化",
              emoji: "🥋",
              x: 74,
              y: 27,
              guide: "anna",
              audio: "audio_trip/fs_kungfu.mp3",
              realPhotos: ["images/real/fs_kungfu_1.jpg"],
              realFact: "佛山走出了黄飞鸿、叶问、李小龙等好多功夫大英雄，练功夫不是为了欺负人，而是为了强身健体、保护弱小！",
              text: "嘿哈！佛山是超级厉害的中国功夫之乡！小朋友们正在院子里对着木人桩练习咏春拳，黄飞鸿和叶问爷爷的故事就是从这里开始的哦！"
            },
            {
              id: "fs_milk",
              title: "顺德双皮奶甜品铺",
              category: "🍡 特色美食",
              emoji: "🍮",
              isFood: true,
              x: 21,
              y: 74,
              guide: "olaf",
              audio: "audio_trip/fs_milk.mp3",
              realPhotos: ["images/real/fs_milk_1.jpg", "images/real/fs_milk_2.jpg"],
              realFact: "为什么叫“双皮奶”呢？因为水牛奶煮开晾凉会结出第一层香香的奶皮，加蛋清再蒸一次又会结出第二层奶皮！",
              text: "哇，白白嫩嫩、滑溜溜的顺德双皮奶来啦！舀一勺放进嘴里，像云朵一样软绵绵、奶香香甜，小雪人吃完还要舔勺子呢！"
            },
            {
              id: "fs_pottery",
              title: "石湾陶艺与剪纸灯笼",
              category: "🏺 非遗手作",
              emoji: "🐱",
              x: 75,
              y: 74,
              guide: "elsa",
              audio: "audio_trip/fs_pottery.mp3",
              realPhotos: ["images/real/fs_pottery_1.jpg"],
              realFact: "“石湾瓦，甲天下”！在佛山不仅能看大师捏陶塑，小朋友还可以自己动手拉坯捏出一只专属的小陶杯！",
              text: "这里藏着会变魔术的石湾陶艺小屋！软软的泥巴放进暖暖的窑火里一烤，就变成了亮晶晶的小瓷猫和红彤彤的佛山剪纸灯笼！"
            }
          ]
        }
      ]
    },
    {
      id: "gx",
      name: "广西山水线",
      badge: "第二篇章",
      emoji: "🏞️",
      subtitle: "第二篇章 · 广西山水线（梧州 → 南宁 → 柳州 → 桂林 → 北海）",
      routeMap: "images/map_guangxi.jpg",
      crownName: "广西山水王冠",
      dialectBtn: "🗣️ 学说广西壮语",
      dialectLabel: "广西壮语小课堂",
      dialectTip: {
        phrase: "闷好（壮语：你好）！桂林山水甲天下！",
        pronunciation: "壮语问候“闷好”（Mwnz ndei）= 你好呀！",
        audio: "audio_trip/dialect_gx.mp3"
      },
      cities: [
        {
          id: "wuzhou",
          name: "梧州",
          title: "岭南古郡梧州 · 百年骑楼与龟苓膏",
          badge: "第 1 站",
          emoji: "🏛️",
          x: 77,
          y: 49,
          scene: "images/scene_wuzhou.jpg",
          souvenir: {
            id: "sv_guilinggao",
            type: "food",
            name: "蜂蜜梧州龟苓膏",
            emoji: "🍮",
            audio: "audio_trip/sv_guilinggao.mp3",
            reaction: "哇啊！黑亮亮、QQ弹弹的梧州龟苓膏，淋上一大勺金灿灿的甜蜂蜜，吃起来凉丝丝的，超级爽口！"
          },
          postcardTitle: "在梧州逛百年骑楼、看鸳鸯江、吃冰甜龟苓膏！",
          hiddenEgg: {
            id: "wz_egg",
            title: "隐藏彩蛋 · 骑楼二楼的秘密水门",
            category: "🔍 放大镜秘密",
            emoji: "🚣",
            x: 43,
            y: 44,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real_gx/wz_qilou_1.jpg"],
            realFact: "梧州骑楼二楼柱子上藏着大铁环和“水门”！以前夏天涨大水淹到一楼时，居民就从二楼直接跳上小木船出门逛街呢！",
            text: "历史放大镜照出了超级有趣的秘密！原来百年骑楼的二楼专门留了水门和拴船铁环，涨水的时候整条街就变成了一座水上威尼斯！"
          },
          hotspots: [
            {
              id: "wz_qilou",
              title: "百年骑楼城长廊",
              category: "🏛️ 标志地标",
              emoji: "🏛️",
              x: 24,
              y: 30,
              guide: "elsa",
              audio: "audio_trip/wz_qilou.mp3",
              realPhotos: ["images/real_gx/wz_qilou_1.jpg"],
              realFact: "梧州骑楼城有 560 多栋连在一起的百年老骑楼，走廊总长超过 7 公里，下雨天走上一小时都不用打伞！",
              text: "快看梧州这片连成一排的百年骑楼！楼下有一条长长的拱形走廊，不管是大太阳还是下大雨，小朋友走在骑楼下面都淋不到雨，就像撑起了一把超级长的保护伞！"
            },
            {
              id: "wz_liubao",
              title: "飘香六堡茶与鸳鸯江",
              category: "🍵 历史奇观",
              emoji: "🍵",
              x: 74,
              y: 28,
              guide: "elsa",
              audio: "audio_trip/wz_liubao.mp3",
              realPhotos: ["images/real_gx/wz_liubao_1.jpg", "images/real_gx/wz_liubao_2.jpg"],
              realFact: "在梧州，碧绿清澈的桂江与金黄浑厚的浔江交汇在一起，泾渭分明像一碗双色鸳鸯奶茶！",
              text: "快看江面上的神奇魔法！清澈翠绿的桂江和金黄色的浔江在梧州拥抱在一起，变成了一条双色鸳鸯江，古时候载满六堡茶的小木船就是从这里出发的哦！"
            },
            {
              id: "wz_hefen",
              title: "滑溜溜梧州河粉与豆浆",
              category: "🍜 特色美食",
              emoji: "🍜",
              isFood: true,
              x: 20,
              y: 74,
              guide: "olaf",
              audio: "audio_trip/wz_hefen.mp3",
              realPhotos: ["images/real_gx/wz_hefen_1.jpg", "images/real_gx/wz_hefen_2.jpg"],
              realFact: "梧州的冰泉豆浆用清甜山泉水磨制，倒在碗里吹吹风就会滴珠结皮，配上薄如蝉翼的河粉超级美味！",
              text: "好香好滑呀！梧州的河粉白白嫩嫩、薄得像丝绸一样，再配上一碗热腾腾、能结出厚厚豆皮的冰泉豆浆，小雪人早上能吃两大碗！"
            },
            {
              id: "wz_guilinggao",
              title: "黑亮亮梧州龟苓膏",
              category: "🍮 非遗甜品",
              emoji: "🍮",
              isFood: true,
              x: 78,
              y: 76,
              guide: "anna",
              audio: "audio_trip/wz_guilinggao.mp3",
              realPhotos: ["images/real_gx/wz_guilinggao_1.jpg"],
              realFact: "梧州是龟苓膏的发源地！它是用好多有益健康的草本植物慢慢熬成的，加上甜甜的蜂蜜或椰奶，小朋友也超爱吃！",
              text: "猜猜这碗黑亮亮、会 duangduang 跳舞的果冻是什么？它就是梧州最有名的龟苓膏！淋上金黄的蜂蜜，凉凉甜甜的，夏天吃最舒服啦！"
            }
          ]
        },
        {
          id: "nanning",
          name: "南宁",
          title: "绿城南宁 · 青秀山与壮族三月三",
          badge: "第 2 站",
          emoji: "🌺",
          x: 37,
          y: 63,
          scene: "images/scene_nanning.jpg",
          souvenir: {
            id: "sv_xiuqiu",
            type: "toy",
            name: "壮族彩色小绣球",
            emoji: "🧶",
            audio: "audio_trip/sv_xiuqiu.mp3",
            reaction: "接住啦！南宁壮族的彩色小绣球在空中画出一道彩虹弧线，飘着长长的彩带，带给你满满的好运和快乐！"
          },
          postcardTitle: "在南宁摘热带大芒果、逛青秀山、抛彩色绣球！",
          hiddenEgg: {
            id: "nn_egg",
            title: "隐藏彩蛋 · 铜鼓上的小青蛙",
            category: "🔍 放大镜秘密",
            emoji: "🐸",
            x: 86,
            y: 62,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real_gx/nn_zhuang_2.jpg"],
            realFact: "壮族古老的青铜大鼓边上常常蹲着四只可爱的小青蛙雕像！古人觉得青蛙呱呱叫能唤来春雨，保护稻谷丰收！",
            text: "哇！放大镜发现了壮族大铜鼓边上蹲着的小青蛙！两千多年前广西的壮族先民就会铸造巨大的青铜鼓，敲起来像雷声一样响亮！"
          },
          hotspots: [
            {
              id: "nn_qingxiu",
              title: "青秀山与龙象塔",
              category: "🗼 标志地标",
              emoji: "🗼",
              x: 22,
              y: 26,
              guide: "elsa",
              audio: "audio_trip/nn_qingxiu.mp3",
              realPhotos: ["images/real_gx/nn_qingxiu_1.jpg"],
              realFact: "南宁有“半城绿树半城楼”的美称！青秀山山顶的龙象塔有九层高，站在塔上能把整个绿油油的南宁城看个遍！",
              text: "南宁是一座一年四季都绿油油、开满鲜花的绿城！爬上青秀山，就能看见高高的龙象塔，周围的荷花池和绿树就像一座超级大的森林乐园！"
            },
            {
              id: "nn_fruit",
              title: "热带水果大王国",
              category: "🥭 特色物产",
              emoji: "🥭",
              isFood: true,
              x: 77,
              y: 26,
              guide: "anna",
              audio: "audio_trip/nn_fruit.mp3",
              realPhotos: ["images/real_gx/nn_fruit_1.jpg"],
              realFact: "广西是中国名副其实的“水果大王”，全国每 3 个火龙果和沃柑里，就有好多是从广西阳光果园运来的哦！",
              text: "太棒啦，欢迎来到热带水果大王国！南宁的果园里挂满了金黄香甜的大芒果、红彤彤的火龙果，还有剥开就爆汁的沃柑，简直像掉进了水果糖果屋！"
            },
            {
              id: "nn_laoyou",
              title: "热乎乎南宁老友粉",
              category: "🍜 特色美食",
              emoji: "🍜",
              isFood: true,
              x: 20,
              y: 72,
              guide: "olaf",
              audio: "audio_trip/nn_laoyou.mp3",
              realPhotos: ["images/real_gx/nn_laoyou_1.jpg"],
              realFact: "南宁老友粉里藏着酸笋、豆豉和鲜嫩肉片，热腾腾端上桌，代表了好朋友之间暖暖的关心！",
              text: "哇，闻到香味啦！南宁的老友粉酸酸香香、热乎乎的！据说很久以前，一位老爷爷专门煮了这碗粉送给生病的好朋友，喝完立刻变精神，所以叫老友粉哦！"
            },
            {
              id: "nn_zhuang",
              title: "壮族三月三抛绣球",
              category: "🧶 民族文化",
              emoji: "🧶",
              x: 77,
              y: 72,
              guide: "anna",
              audio: "audio_trip/nn_zhuang.mp3",
              realPhotos: ["images/real_gx/nn_zhuang_1.jpg", "images/real_gx/nn_zhuang_2.jpg"],
              realFact: "广西壮族的传统大节日“三月三”全区还会放假一起唱歌跳舞、吃五色糯米饭，特别热闹！",
              text: "咚咚锵，对山歌啦！每年壮族三月三，大家都会穿上漂亮的蓝红绣花衣裳，敲响大铜鼓，还会把五颜六色的小绣球抛到天上，接到绣球就会交到好朋友哦！"
            }
          ]
        },
        {
          id: "liuzhou",
          name: "柳州",
          title: "紫荆花城柳州 · 螺蛳粉与迷你小电车",
          badge: "第 3 站",
          emoji: "🌸",
          x: 56,
          y: 42,
          scene: "images/scene_liuzhou.jpg",
          souvenir: {
            id: "sv_minicar",
            type: "toy",
            name: "粉色迷你小电车",
            emoji: "🚗",
            audio: "audio_trip/sv_minicar.mp3",
            reaction: "嘀嘀嘀，闪开闪开！柳州粉嫩嫩的迷你小电车开动啦，伴着紫荆花瓣在小屋里转圈圈，太可爱啦！"
          },
          postcardTitle: "开着粉色迷你小电车逛柳州紫荆花海、闻香吃螺蛳粉！",
          hiddenEgg: {
            id: "lz_egg",
            title: "隐藏彩蛋 · 酸笋宝宝的秘密",
            category: "🔍 放大镜秘密",
            emoji: "🎋",
            x: 50,
            y: 56,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real_gx/lz_luosifen_1.jpg"],
            realFact: "螺蛳粉其实碗里通常看不到螺蛳壳！鲜美的汤是用大骨和螺蛳熬出来的，而那股特别的“臭香”来自坛子里自然发酵的竹笋宝宝！",
            text: "放大镜破解了美食大谜题！原来螺蛳粉神奇的味道不是螺蛳臭，而是爽脆的酸笋宝宝在陶罐里发酵变魔术散发出来的哦！"
          },
          hotspots: [
            {
              id: "lz_bauhinia",
              title: "粉色浪漫紫荆花大道",
              category: "🌸 城市风景",
              emoji: "🌸",
              x: 22,
              y: 28,
              guide: "elsa",
              audio: "audio_trip/lz_bauhinia.mp3",
              realPhotos: ["images/real_gx/lz_bauhinia_1.jpg"],
              realFact: "柳州全城种了近 30 万株洋紫荆！每年 4 月，连公交车和地铁轨道都穿行在粉红色的花海隧道里！",
              text: "哇，快看满街粉红色的花朵云！每到春天，柳州几十万棵紫荆花树同时开放，风一吹就下起浪漫的粉色花瓣雨，整座城市都变成了童话世界！"
            },
            {
              id: "lz_bridge",
              title: "弯弯柳江与音乐喷泉",
              category: "⛲ 标志地标",
              emoji: "⛲",
              x: 72,
              y: 36,
              guide: "elsa",
              audio: "audio_trip/lz_bridge.mp3",
              realPhotos: ["images/real_gx/lz_bridge_1.jpg"],
              realFact: "柳江绕城画出一个大大的“U”字，水超级清澈，常常获得全国城市水质第一名！江上还建了 20 多座造型各异的大桥！",
              text: "柳江就像一条碧绿的丝带，把柳州城温柔地抱在怀里！一到晚上，江心会升起超级高大的音乐喷泉，水柱跟着音乐一跳一跳的，太漂亮啦！"
            },
            {
              id: "lz_car",
              title: "会变身的迷你小汽车",
              category: "🚗 工业科技",
              emoji: "🚗",
              x: 21,
              y: 74,
              guide: "anna",
              audio: "audio_trip/lz_car.mp3",
              realPhotos: ["images/real_gx/lz_car_1.jpg"],
              realFact: "柳州街头到处都是马卡龙色的迷你小电车，一个小停车位甚至能停下两辆，而且全用电跑，非常环保！",
              text: "嘀嘀嘀！看马路上跑着好多像糖果一样可爱的迷你小汽车！它们都是柳州制造的小电车，小小巧巧的，不用喝汽油，还能变成冰淇淋车和移动小花店呢！"
            },
            {
              id: "lz_luosifen",
              title: "闻着神奇吃着香 · 螺蛳粉",
              category: "🍲 特色美食",
              emoji: "🍲",
              isFood: true,
              x: 79,
              y: 76,
              guide: "olaf",
              audio: "audio_trip/lz_luosifen.mp3",
              realPhotos: ["images/real_gx/lz_luosifen_1.jpg"],
              realFact: "柳州螺蛳粉的制作技艺已经被列入国家级非物质文化遗产！小朋友可以选不辣的鲜汤版本哦！",
              text: "咦，这是什么神奇的味道呀？原来是柳州鼎鼎大名的螺蛳粉！闻起来有点臭香臭香的，但加上脆花生、腐竹和酸笋一拌，吃一口香得停不下来！"
            }
          ]
        },
        {
          id: "guilin",
          name: "桂林",
          title: "山水桂林 · 甲天下的童话仙境",
          badge: "第 4 站",
          emoji: "🐘",
          x: 68,
          y: 24,
          scene: "images/scene_guilin.jpg",
          souvenir: {
            id: "sv_guilinmifen",
            type: "food",
            name: "香脆锅烧桂林米粉",
            emoji: "🍜",
            audio: "audio_trip/sv_guilinmifen.mp3",
            reaction: "好香呀！爽滑的桂林米粉拌上香脆的锅烧和脆花生，吸溜吸溜一大口，小雪人吃完还要竖大拇指！"
          },
          postcardTitle: "坐竹筏漂漓江，找到 20 元人民币上的山水和大象山！",
          hiddenEgg: {
            id: "gl_egg",
            title: "隐藏彩蛋 · 20元纸币藏宝图",
            category: "🔍 放大镜秘密",
            emoji: "💵",
            x: 58,
            y: 26,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real_gx/gl_lijiang_1.jpg"],
            realFact: "快找爸爸妈妈借一张 20 元人民币翻到背面看看！山峰倒影、竹筏和渔夫爷爷，就在桂林阳朔兴坪古镇的黄布倒影处哦！",
            text: "哇！放大镜解锁了人民币上的藏宝图！下次拿一张 20 元纸币对照着漓江山峰，你会发现每一座小山头都长得一模一样呢！"
          },
          hotspots: [
            {
              id: "gl_elephant",
              title: "大象喝水 · 象鼻山",
              category: "🐘 标志地标",
              emoji: "🐘",
              x: 28,
              y: 30,
              guide: "elsa",
              audio: "audio_trip/gl_elephant.mp3",
              realPhotos: ["images/real_gx/gl_elephant_1.jpg", "images/real_gx/gl_elephant_2.jpg"],
              realFact: "象鼻山是大自然用亿万年雨水一点点冲刷出来的喀斯特地貌，鼻子和象腿之间的圆洞叫做“水月洞”！",
              text: "快看江边那座绿油油的大山，它像不像一头伸长鼻子正在喝水的大象呀？它就是桂林最有名的小明星象鼻山，鼻子和身子中间的圆洞还能看见弯弯的月亮呢！"
            },
            {
              id: "gl_lijiang",
              title: "20元人民币上的漓江",
              category: "🛶 世界奇观",
              emoji: "🛶",
              x: 75,
              y: 42,
              guide: "anna",
              audio: "audio_trip/gl_lijiang.mp3",
              realPhotos: ["images/real_gx/gl_lijiang_1.jpg"],
              realFact: "漓江两岸奇峰林立，江水清得能直接看见水底的小鱼和鹅卵石，是全世界小朋友都向往的山水画廊！",
              text: "桂林山水甲天下！快坐上竹筏顺着碧绿的漓江漂流吧！偷偷告诉你，爸爸妈妈钱包里二十元人民币背面的仙境风景，就是眼前这座山和江上的老爷爷哦！"
            },
            {
              id: "gl_terrace",
              title: "地球的指纹 · 龙脊梯田",
              category: "🌾 自然奇观",
              emoji: "🌾",
              x: 25,
              y: 76,
              guide: "elsa",
              audio: "audio_trip/gl_terrace.mp3",
              realPhotos: ["images/real_gx/gl_terrace_1.jpg", "images/real_gx/gl_terrace_2.jpg"],
              realFact: "龙脊梯田从山脚一直盘绕到山顶，最高处有 1100 米！已经由壮族和瑶族祖先一代代耕种了 650 多年！",
              text: "哇塞，大山怎么长出了一圈又一圈彩色的指纹呀？原来这是龙脊梯田！勤劳的人们沿着山坡修出层层叠叠的水田，春天像镜子，秋天变成金黄的稻海！"
            },
            {
              id: "gl_ricenoodle",
              title: "香喷喷桂林米粉",
              category: "🍜 特色美食",
              emoji: "🍜",
              isFood: true,
              x: 80,
              y: 74,
              guide: "olaf",
              audio: "audio_trip/gl_ricenoodle.mp3",
              realPhotos: ["images/real_gx/gl_ricenoodle_1.jpg", "images/real_gx/gl_ricenoodle_2.jpg"],
              realFact: "正宗桂林米粉要先“干拌”着吃卤水香，快吃完时再加一勺热乎乎的骨头汤喝个精光，一碗两种吃法！",
              text: "吸溜吸溜！桂林米粉来啦！圆圆滑滑的米粉淋上秘制卤水，盖上咔滋脆的锅烧肉、花生米和酸豆角，小雪人一边吃一边开心得转圈圈！"
            }
          ]
        },
        {
          id: "beihai",
          name: "北海",
          title: "海滨北海 · 银滩海浪与火山岛",
          badge: "第 5 站",
          emoji: "🏖️",
          x: 55,
          y: 81,
          scene: "images/scene_beihai.jpg",
          souvenir: {
            id: "sv_shrimpcake",
            type: "food",
            name: "酥脆北海大虾饼",
            emoji: "🦐",
            audio: "audio_trip/sv_shrimpcake.mp3",
            reaction: "咔滋咔滋！北海老街刚出锅的大虾饼金黄酥脆，上面铺满鲜甜的小海虾，闻起来满屋子都是大海的香味！"
          },
          postcardTitle: "戴墨镜在北海银滩堆沙堡、看涠洲火山岛、吃大虾饼！",
          hiddenEgg: {
            id: "bh_egg",
            title: "隐藏彩蛋 · 会发光的石英白沙",
            category: "🔍 放大镜秘密",
            emoji: "✨",
            x: 35,
            y: 50,
            guide: "elsa",
            audio: "audio_trip/magic_egg.mp3",
            realPhotos: ["images/real_gx/bh_silverbeach_2.jpg"],
            realFact: "北海银滩的沙子 98% 以上是洁白细小的石英砂，就像天然的小水晶粉末，阳光一照整片沙滩都会闪闪发光！",
            text: "放大镜看清了沙子的小秘密！原来北海银滩的每颗沙粒都像迷你小水晶，踩上去软绵绵不硌脚，在太阳下会像银子一样发光哦！"
          },
          hotspots: [
            {
              id: "bh_silverbeach",
              title: "踩上去会唱歌 · 北海银滩",
              category: "🏖️ 自然海滨",
              emoji: "🏖️",
              x: 22,
              y: 34,
              guide: "anna",
              audio: "audio_trip/bh_silverbeach.mp3",
              realPhotos: ["images/real_gx/bh_silverbeach_1.jpg", "images/real_gx/bh_silverbeach_2.jpg"],
              realFact: "北海银滩绵延 24 公里，坡度平缓、海水清澈，有“天下第一滩”的美誉，特别适合小朋友堆沙堡、追小螃蟹！",
              text: "光着小脚丫踩在北海银滩上太舒服啦！这里的沙子又白又细，太阳一照就像银白色的糖粉在闪闪发光，走起路来沙子还会发出沙沙的歌声呢！"
            },
            {
              id: "bh_weizhou",
              title: "火山小岛 · 涠洲岛",
              category: "🌋 地质奇观",
              emoji: "🌋",
              x: 74,
              y: 30,
              guide: "elsa",
              audio: "audio_trip/bh_weizhou.mp3",
              realPhotos: ["images/real_gx/bh_weizhou_1.jpg", "images/real_gx/bh_weizhou_2.jpg"],
              realFact: "涠洲岛是中国地质年龄最年轻的火山岛！海边一层一层的红褐色岩石是古代火山熔岩冷却后留下的天然图案！",
              text: "坐着大轮船驶向大海深处，我们就来到了中国最年轻的火山小岛涠洲岛！红褐色的海边礁石都是很久以前海底火山喷发变出来的，岛上还立着可爱的白色灯塔！"
            },
            {
              id: "bh_oldstreet",
              title: "百年北海老街与大虾饼",
              category: "🦐 历史美食",
              emoji: "🦐",
              isFood: true,
              x: 22,
              y: 76,
              guide: "olaf",
              audio: "audio_trip/bh_oldstreet.mp3",
              realPhotos: ["images/real_gx/bh_oldstreet_1.jpg"],
              realFact: "北海老街的骑楼融合了中西雕花窗棂，街边的现炸大虾饼一只上面能铺满十几只新鲜的小海虾！",
              text: "北海老街已经有两百多岁啦！沿着长长的老骑楼散步，最不能错过的就是刚出锅的金黄大虾饼，上面趴着好多只香脆的小海虾，闻着就流口水！"
            },
            {
              id: "bh_seafood",
              title: "闪亮南珠与海鲜大餐",
              category: "🦪 海洋物产",
              emoji: "🦪",
              isFood: true,
              x: 82,
              y: 76,
              guide: "olaf",
              audio: "audio_trip/bh_seafood.mp3",
              realPhotos: ["images/real_gx/bh_seafood_1.jpg", "images/real_gx/bh_seafood_2.jpg"],
              realFact: "北海合浦自古盛产晶莹圆润的“南珠”，一颗珍珠要在贝壳里经过好几年的温柔包裹才能慢慢长大哦！",
              text: "大海送给我们闪闪发光的礼物啦！北海是著名的南珠之乡，大贝壳里藏着圆滚滚的亮珍珠，餐桌上还有鲜甜的大螃蟹和海虾，快来开海鲜大餐吧！"
            }
          ]
        }
      ]
    }
  ]
};
