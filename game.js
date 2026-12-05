const script = [
    // 場景 1：全黑畫面 + 鐘聲與碎裂聲
    {   
        label: "GAME_START",
        speaker: "旁白", 
        text: "這座名為『星墜之塔』的高塔，是孤島上唯一的庇護所。", 
        bg: "", char: "", 
        se: "game/audio/sfx_bell.wav" 
    },
    { 
        speaker: "旁白", 
        text: "然而在今晚，午夜十二點的鐘聲響起時——星辰墜落了。", 
        bg: "", char: "", 
        se: "game/audio/sfx_crack.wav" 
    },

    // 場景 2：中央結界大廳 + 音樂響起 + 角色立繪登場
    { 
        speaker: "星宮 芽依", 
        text: "嗚……怎麼會這樣……星辰魔石裂開了……黑霧很快就會滲進來的吧……", 
        bg: "game/images/bg_hall_crack1.jpeg", 
        char: "game/images/mei_scare.png",
        pos: "left",
        bgm: "game/audio/bgm_daily.wav" 
    },
    { 
        speaker: "黑澤 朔夜", 
        text: "別鬼叫了，吵得我頭疼。不到半小時這座塔就會被黑霧吞沒。", 
        bg: "game/images/bg_hall_crack1.jpeg", 
        char: "game/images/sakuya_normal.png",
        pos: "left"
    },
    { 
        speaker: "白鳥 凛音", 
        text: "大家冷靜點！大廳的鐵門從昨晚十一點就由我親自反鎖了，魔石不可能無緣無故裂開——", 
        bg: "game/images/bg_hall_crack1.jpeg", 
        char: "game/images/rinne_sweat.png",
        pos: "right"
    },
    { 
        speaker: "裁判人偶", 
        text: "檢測到核心魔石遭受高階禁術破壞。根據《星墜契約》，『背叛之魔女』就潛伏在在場的四名適格者之中。圓桌裁決將於十五分鐘後正式啟動。", 
        bg: "game/images/bg_hall_crack1.jpeg", 
        char: "game/images/judge_doll.png", 
        pos: "center" 
    },
    { 
        speaker: "星宮 芽依", 
        text: "背、背叛者就在我們四個人裡面？！怎麼可能……大家平常不是相處得很好嗎……", 
        bg: "game/images/bg_hall_crack1.jpeg", 
        char: "game/images/mei_scare.png",
        pos: "center" 
    },
    { 
        speaker: "黑澤 朔夜", 
        text: "在生死關頭，誰知道誰心裡藏著什麼鬼胎？尤其是某些表面上看起來人畜無害的傢伙。", 
        bg: "game/images/bg_hall_crack1.jpeg", 
        char: "game/images/sakuya_smirk.png",
        pos: "left" 
    },
    { 
        speaker: "白鳥 凛音", 
        text: "現在互相猜忌只會浪費時間。神代同學，你擁有能察覺話語與邏輯細微違和感的『殘響之瞳』，現在我們需要你冷靜的觀察力。", 
        bg: "game/images/bg_hall_crack1.jpeg", 
        char: "game/images/rinne_normal.png",
        pos: "right" 
    },
    { 
        speaker: "神代 凪（內心獨白）", 
        text: "（殘響之瞳……能從交談的邏輯縫隙中聽見不和諧的雜音。眼前的三人看似都在思考對策，但其中一定有人在隱瞞真相。）", 
        bg: "game/images/bg_hall_crack1.jpeg", 
        char: "" 
    },

    // 互動 0：開局態度選擇
    {
        speaker: "神代 凪",
        text: "（現在該怎麼回應大家……）",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "",
        choices: [
            { label: "「我明白了，大家先把各自發現的線索集中起來吧。」" },
            { label: "「門既然是反鎖的，犯人究竟是怎麼動手的？我們分頭確認線索。」" }
        ]
    },
    {
        speaker: "旁白",
        text: "眾人點頭同意，凛音留在原地整理照片，朔夜前往地下溫室，芽依前往占星塔樓。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: ""
    },
    {
        speaker: "系統提示",
        text: "【第一幕結束 —— 第二幕：線索匯聚】",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: ""
    },

    // ========== 第二幕：線索匯聚 ==========
    // 片段 2-1：中央結界大廳（白鳥 凛音）
    {
        speaker: "白鳥 凛音",
        text: "神代同學，這是我在裁判人偶啟動前，第一時間拍下的現場照片。門從昨晚十一點由我反鎖，備用鑰匙也一直貼身放在我身上。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/rinne_normal.png",
        pos: "right",
        bgm: "game/audio/bgm_suspense.wav"
    },
    {
        speaker: "系統提示",
        text: "【獲得證物：① 大廳現場照片】",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/rinne_normal.png",
        pos: "left",
        inspect: {
            hint: "提示：點擊照片中引起你在意的細節",
            img: "game/images/item_photo.png",
            correctArea: { top: "38%", left: "36%", width: "26%", height: "26%" },
            wrongArea: { top: "68%", left: "52%", width: "32%", height: "16%" },
            wrongSpeaker: "白鳥 凛音",
            wrongText: "窗台上有昨晚暴雨留下的水漬和一根燒焦的黑羽……但只有羽毛的話，還不足以說明犯人是怎麼動手的。"
        }
    },
    {
        speaker: "白鳥 凛音",
        text: "窗台上有雨水和燒焦黑羽，防鳥網也被熔出一個洞。我原本以為犯人是從這裡潛入的，但這洞只有拳頭大小，人根本鑽不進來……",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/rinne_normal.png",
        pos: "left"
    },
    {
        speaker: "神代 凪（內心獨白）",
        text: "（人鑽不進來的熔洞……先看看黑澤和星宮那邊整理出了什麼線索吧。）",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: ""
    },
    {
        speaker: "旁白",
        text: "記下這道朝外翻捲的熔痕後，你暫時離開中央結界大廳，沿著螺旋石階往下，來到潮濕而瀰漫著草藥氣息的地下溫室。",
        bg: "",
        char: ""
    },

    // 片段 2-2：地下溫室（黑澤 朔夜）
    {
        speaker: "黑澤 朔夜",
        text: "拿去吧，這是我剛才在祭壇石階縫隙裡撿到的。省得等一下有人把黑鍋扣在我頭上。",
        bg: "game/images/bg_greenhouse_normal.jpeg",
        char: "game/images/sakuya_normal.png",
        pos: "right"
    },
    {
        speaker: "系統提示",
        text: "【獲得證物：② 半融化的銀色懷錶】",
        bg: "game/images/bg_greenhouse_normal.jpeg",
        char: "game/images/sakuya_normal.png",
        pos: "right",
        inspect: {
            hint: "提示：點擊懷錶上能證明時間或身分的痕跡",
            img: "game/images/item_pocketwatch.png",
            correctArea: { top: "20%", left: "25%", width: "50%", height: "55%" }
        }
    },
    {
        speaker: "黑澤 朔夜",
        text: "錶殼上帶暗綠色氣泡的腐蝕痕跡，正是我調配的『煉金溶劑』。但我昨晚一整晚都待在地下溫室，藥水瓶根本沒有少過——犯人一定是更早之前就偷走了溶劑。",
        bg: "game/images/bg_greenhouse_normal.jpeg",
        char: "game/images/sakuya_normal.png",
        pos: "left"
    },
    {
        speaker: "神代 凪（內心獨白）",
        text: "（……奇怪。黑澤剛剛只急著撇清『煉金溶劑』的嫌疑，卻對懷錶背面那道『十二宮星象圖』刻紋隻字未提。他是沒注意到，還是故意略過不想讓大家往星象的方向聯想？……現在只剩塔頂的占星塔樓還沒確認了。）",
        bg: "game/images/bg_greenhouse_normal.jpeg",
        char: ""
    },
    {
        speaker: "旁白",
        text: "將半融化的懷錶小心收好後，你離開陰冷的地下溫室，沿著長長的階梯一路登上高塔頂端，推開了滿是古老星圖與典籍的占星塔樓木門。",
        bg: "",
        char: ""
    },

    // 片段 2-3：占星塔樓（星宮 芽依）
    {
        speaker: "星宮 芽依",
        text: "神代同學，昨晚外面全是黑霧，沒有觀星紀錄……不過我剛才整理書架時，從古籍裡翻出了一張夾在裡面的殘頁！",
        bg: "game/images/bg_tower_normal.jpeg",
        char: "game/images/mei_normal.png",
        pos: "left",
        se: "game/audio/sfx_paper.wav"
    },
    {
        speaker: "系統提示",
        text: "【獲得證物：③ 禁書殘頁《黑霧侵蝕術》】",
        bg: "game/images/bg_tower_normal.jpeg",
        char: "game/images/mei_normal.png",
        pos: "left",
        inspect: {
            hint: "提示：選擇殘頁上的一處圖紋，請星宮芽依幫忙解讀",
            img: "game/images/item_grimoire.png",
            correctArea: { top: "30%", left: "30%", width: "40%", height: "40%" },
            wrongArea: { top: "12%", left: "65%", width: "25%", height: "25%" },
            wrongSpeaker: "星宮 芽依",
            wrongText: "這邊的星象符號指的是『午夜十二點的星辰方位』，也就是術式發動的時間……"
        }
    },
    {
        speaker: "星宮 芽依",
        text: "你看上面寫著『須借無阻之夜風為引……術成之時，銀器化為灰燼』……如果作為媒介的銀器會被魔法自動粉碎……",
        bg: "game/images/bg_tower_normal.jpeg",
        char: "game/images/mei_normal.png",
        pos: "left"
    },

    // ========== 第三幕：圓桌裁決 —— 言靈與邏輯悖論 ==========
    {
        speaker: "裁判人偶",
        text: "全員已就位。現在公布昨晚大廳結界中樞自動記錄的魔力數據，作為本次裁決的客觀基準。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/judge_doll.png",
        pos: "center",
        bgm: "game/audio/bgm_suspense.wav",
        showPanel: true,
        unlockEv4: true
    },
    {
        speaker: "系統提示",
        text: "【獲得證物：④ 大廳結界魔力紀錄表】",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/judge_doll.png",
        pos: "center",
        inspect: {
            hint: "提示：點擊紀錄表上的異常魔力時間點進行確認",
            img: "game/images/item_magic_log.png",
            correctArea: { top: "20%", left: "20%", width: "60%", height: "60%" }
        }
    },
    {
        speaker: "白鳥 凛音",
        text: "鐵門反鎖，但紀錄表顯示 23:55 大廳內有一陣微弱的空間波動，緊接著 00:00 魔石就碎裂了。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/rinne_sweat.png",
        pos: "right"
    },
    {
        label: "ACT3_START",
        speaker: "黑澤 朔夜",
        text: "看來在 23:55 到 00:00 這五分鐘內，一定發生了某種關鍵變化。神代，你打算從哪個方向切入分析？",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/sakuya_normal.png",
        pos: "left",
        bgm: "game/audio/bgm_suspense.wav",
        showPanel: true,
        unlockEv4: true
    },

    // 【互動 4：主角觀點選擇（藍色邊框‧決定眾人解讀方向，零懲罰）】
    {
        speaker: "神代 凪（內心獨白）",
        text: "（現在大家的焦點還很分散……該從哪個線索切入，才能理清現場的真相？）",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "",
        choices: [
            {
                type: "blue",
                label: "「先釐清物理結構——聚焦照片上防鳥網那個『拳頭大的熔洞』。」",
                nextLabel: "ROUTE_A"
            },
            {
                type: "blue",
                label: "「先釐清時間差——聚焦紀錄表上 23:55 那道持續三秒的『空間波動』。」",
                nextLabel: "ROUTE_B"
            }
        ]
    },

    // ========== 分支路線甲：聚焦「防鳥網熔洞」（遠距信標論） ==========
    {
        label: "ROUTE_A",
        speaker: "神代 凪",
        text: "在猜測魔法之前，我們應該先釐清大廳的物理結構。既然門是反鎖的，那扇開了一條縫、防鳥網又熔出拳頭大圓洞的彩繪玻璃窗，才是現場唯一的變數。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: ""
    },
    {
        speaker: "白鳥 凛音",
        text: "有道理……防鳥網只熔出拳頭大的洞，人根本鑽不進來。這代表 23:55 的空間波動，其實是犯人在窗外強行撕開結界縫隙的魔力反應！",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/rinne_normal.png",
        pos: "right"
    },
    {
        speaker: "黑澤 朔夜",
        text: "等等，如果犯人根本沒進來，那這塊掉在祭壇旁的懷錶就更奇怪了。難道犯人在窗外施法時，故意把這塊懷錶從拳頭大的洞裡『丟』進大廳，當作遠距離引爆魔石的『魔法信標』嗎？",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/sakuya_normal.png",
        pos: "left"
    },
    {
        speaker: "星宮 芽依",
        text: "對、對呀！說不定這塊懷錶就是遠距離施法的媒介！犯人把它丟進來引導黑霧，所以它才會被魔力燒得半融化……",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/mei_scare.png",
        pos: "left"
    },

    // 【路線甲‧互動 5 步驟 1：選證物（橘紅色邊框）】
    {
        speaker: "神代 凪（內心獨白）",
        text: "（大家把懷錶當成了『從窗洞丟進來的遠距施法媒介』……不對，這個說法明明有破綻！該拿出哪一項證物來反駁？）",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "",
        choices: [
            {
                type: "orange",
                label: "出示【① 大廳現場照片】",
                isWrong: true
            },
            {
                type: "orange",
                label: "出示【② 半融化的銀色懷錶】",
                isWrong: true
            },
            {
                type: "orange",
                label: "出示【③ 禁書殘頁《黑霧侵蝕術》】",
                nextLabel: "ROUTE_A_STEP2"
            },
            {
                type: "orange",
                label: "出示【④ 大廳結界魔力紀錄表】",
                isWrong: true
            }
        ]
    },
    // 【路線甲‧互動 5 步驟 2：選邏輯（橘紅色邊框）】
    {
        label: "ROUTE_A_STEP2",
        speaker: "神代 凪（內心獨白）",
        text: "（沒錯，就是這張《③ 禁書殘頁》！上面記載的術式條件，直接推翻了『遠距施法媒介』的說法——）",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "",
        choices: [
            {
                type: "orange",
                label: "「禁書明確記載『術成之時，銀器化為灰燼』！如果懷錶是施法媒介，它早就碎成粉末了，絕不可能完整留在祭壇上還需要用溶劑融化！」",
                nextLabel: "MERGE_CLIMAX"
            },
            {
                type: "orange",
                label: "「禁書上說這個禁術必須在無風的室內才能發動，所以犯人不可能站在窗外施法！」",
                isWrong: true
            }
        ]
    },

    // ========== 分支路線乙：聚焦「23:55 空間波動」（定時炸彈論） ==========
    {
        label: "ROUTE_B",
        speaker: "神代 凪",
        text: "窗戶的防鳥網只是被高溫熔出一個小洞，未必能說明全部。我們更應該關注 23:55 那道持續了三秒的『空間波動』——為什麼波動和魔石碎裂之間隔了整整五分鐘？",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: ""
    },
    {
        speaker: "黑澤 朔夜",
        text: "五分鐘的空白……我懂了！犯人根本不需要人進來，他在 23:55 利用短距離空間傳送，只把這塊施加了黑霧詛咒的懷錶『單獨傳送』進祭壇裡！",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/sakuya_smirk.png",
        pos: "left"
    },
    {
        speaker: "白鳥 凛音",
        text: "傳送單一物品確實不需要很大的空間波動！而且你看，懷錶指針剛好停在 11:55——這證明它在 23:55 被傳送進來的瞬間就啟動了五分鐘倒數，直到 00:00 準時釋放黑霧震碎魔石！",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/rinne_normal.png",
        pos: "right"
    },
    {
        speaker: "星宮 芽依",
        text: "原來如此！所以這塊懷錶其實是一個『定時魔法炸彈』，犯人根本不用親自待在現場……",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/mei_scare.png",
        pos: "left"
    },

    // 【路線乙‧互動 5 步驟 1：選證物（橘紅色邊框，③ 或 ① 皆可）】
    {
        speaker: "神代 凪（內心獨白）",
        text: "（『23:55 空間傳送進來的定時魔法炸彈』……聽起來好像很合理，但只要對照現場證據，就能看出這根本不可能！要先指出哪一項證物的矛盾？）",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "",
        choices: [
            {
                type: "orange",
                label: "出示【① 大廳現場照片】",
                nextLabel: "ROUTE_B_STEP2"
            },
            {
                type: "orange",
                label: "出示【② 半融化的銀色懷錶】",
                isWrong: true
            },
            {
                type: "orange",
                label: "出示【③ 禁書殘頁《黑霧侵蝕術》】",
                nextLabel: "ROUTE_B_STEP2"
            },
            {
                type: "orange",
                label: "出示【④ 大廳結界魔力紀錄表】",
                isWrong: true
            }
        ]
    },
    // 【路線乙‧互動 5 步驟 2：選邏輯（橘紅色邊框）】
    {
        label: "ROUTE_B_STEP2",
        speaker: "神代 凪（內心獨白）",
        text: "（只要把《③ 禁書殘頁》的獻祭代價，和《① 大廳現場照片》的防鳥網結合起來，『定時炸彈論』就會不攻自破——）",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "",
        choices: [
            {
                type: "orange",
                label: "「如果是定時炸彈，它『本身』就是獻祭銀器，00:00 引爆時就該化為灰燼！而且若能用空間傳送把東西送進大廳，犯人根本不需要大費周章去熔穿窗外的防鳥網！」",
                nextLabel: "MERGE_CLIMAX"
            },
            {
                type: "orange",
                label: "「魔力紀錄表上寫著 23:00 鐵門反鎖，代表犯人早在十一點前就已經把定時炸彈藏在祭壇底下了！」",
                isWrong: true
            }
        ]
    },

    // ========== 兩條路線合流：第二輪辯論與最終鎖定 ==========
    {
        label: "MERGE_CLIMAX",
        speaker: "旁白",
        text: "湛藍的星光自魔石中綻放，暫時逼退了從窗縫滲入的黑煙，眾人原本陷入死胡同的錯誤共識被徹底瓦解。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "",
        bgm: "game/audio/bgm_debate.wav",
        se: "game/audio/sfx_bell.wav"
    },
    {
        speaker: "神代 凪",
        text: "結論只有一個——這塊懷錶既不是遠距信標，也不是定時炸彈。它根本不是禁術的獻祭品，而是犯人自己的貼身私物！",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: ""
    },
    {
        speaker: "神代 凪",
        text: "昨晚 23:55，犯人站在塔樓外的窗台上熔穿防鳥網、開啟黑霧通道時，魔力衝擊震壞了懷錶讓指針停在 11:55，懷錶也從口袋滑落，穿過拳頭大的窗洞掉進了祭壇上！",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: ""
    },
    {
        speaker: "黑澤 朔夜",
        text: "原來如此……因為鐵門是反鎖的，犯人昨晚站在窗外根本進不去大廳把懷錶撿回來！",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/sakuya_smirk.png",
        pos: "left"
    },
    {
        speaker: "黑澤 朔夜",
        text: "所以他只能等到今天早上、我們全員一起打開大廳鐵門衝進來的時候，趁著大家都在看裂開的魔石，偷偷把隨身攜帶的煉金溶劑滴在懷錶上，企圖當場融化掉懷錶背面的刻紋！",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/sakuya_smirk.png",
        pos: "left"
    },
    {
        speaker: "白鳥 凛音",
        text: "但是，懷錶背面的『十二宮星象圖』已經被溶劑腐蝕得非常模糊了……單憑這一點，我們要怎麼確定誰才是真正的持有者？",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/rinne_sweat.png",
        pos: "right"
    },

    // 【互動 6：最終觀點整合（藍色邊框‧鎖定真兇的特徵）】
    {
        speaker: "神代 凪（內心獨白）",
        text: "（單憑模糊的星象圖還不夠……該怎麼把所有線索串在一起，鎖定真正的持有者？）",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "",
        choices: [
            {
                type: "blue",
                label: "「指出懷錶沾染的氣味與時間點——只有占星塔樓才點著肉桂薰香，且犯人昨晚必須在塔樓外牆高處才能夠到窗戶。」"
            },
            {
                type: "blue",
                label: "「指出懷錶上遺留的物理痕跡與今早的站位——今早開門後第一個衝向祭壇、且隨身帶著『黑色合成纖維』物品的人。」"
            }
        ]
    },
    {
        speaker: "神代 凪",
        text: "不需要看清全部的星象圖。昨晚 23:55 站在高處窗台施法、今早開門後又第一個撲到祭壇邊哭泣、趁機滴下溶劑的人——就在我們眼前。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: ""
    },
    {
        speaker: "神代 凪",
        text: "星宮同學，妳懷裡那隻破舊黑貓玩偶掉下來的黑色纖維，還卡在懷錶的錶蓋縫隙裡呢。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: ""
    },
    {
        speaker: "星宮 芽依",
        text: "……神代同學的眼睛，果然什麼都看得見呢。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/mei_smile.png",
        pos: "left"
    },
    {
        speaker: "裁判人偶",
        text: "邏輯悖論已全部解除。現在進入最終階段——請指定『背叛之魔女』。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/judge_doll.png",
        pos: "center"
    },

    // 【互動 7：最終裁決投票】
    {
        speaker: "神代 凪（內心獨白）",
        text: "（一切真相都已水落石出，請指定真正的『背叛之魔女』——）",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "",
        choices: [
            {
                type: "orange",
                label: "白鳥 凛音",
                nextLabel: "END_B"
            },
            {
                type: "orange",
                label: "黑澤 朔夜",
                nextLabel: "END_B"
            },
            {
                type: "orange",
                label: "星宮 芽依",
                nextLabel: "END_A"
            }
        ]
    },

    // ========== 第四幕：終章 —— 星墜的代價與雙結局 ==========
    // 分支一：真相結局 ——【結局 A：孤獨的倖存者】
    {
        label: "END_A",
        speaker: "旁白",
        text: "清脆的鎖鏈扣合聲響起，湛藍的星光結界從地板升起，將星宮 芽依籠罩其中。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/mei_smile.png",
        pos: "center",
        showPanel: false,
        bgm: "game/audio/bgm_daily.wav"
    },
    {
        speaker: "裁判人偶",
        text: "裁決成立。已鎖定『背叛之魔女』——星宮 芽依。開始執行魔力抽取與結界修復程序。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/judge_doll.png",
        pos: "center"
    },
    {
        speaker: "白鳥 凛音",
        text: "為什麼……星宮同學？妳平時比任何人都害怕黑霧，為什麼要親手毀掉保護我們的星辰魔石？",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/rinne_sweat.png",
        pos: "right"
    },
    {
        speaker: "星宮 芽依",
        text: "……果然瞞不過神代同學的『殘響之瞳』呢。本來以為只要把禁書殘頁拿出來，你們就會一直糾結在『密室』和『溶劑』裡面互相猜忌的。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/mei_smile.png",
        pos: "left"
    },
    {
        speaker: "黑澤 朔夜",
        text: "少在那邊裝神弄鬼了。把結界毀了，對妳自己有什麼好處？",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/sakuya_normal.png",
        pos: "left"
    },
    {
        speaker: "星宮 芽依",
        text: "前幾天我在占星塔的最深處，找到了初代院長留下的觀星日誌……這顆星辰魔石根本不是什麼永恆的奇蹟。它每天都在無聲無息地抽取我們這些『適格者』的生命力與記憶，作為維持結界的燃料。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/mei_smile.png",
        pos: "left"
    },
    {
        speaker: "星宮 芽依",
        text: "每過一年，就會有一批學生『畢業』離開高塔——其實他們根本沒有離開，而是魔力被抽乾、變成了維持高塔運作的空殼！",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/mei_smile.png",
        pos: "left"
    },
    {
        speaker: "白鳥 凛音",
        text: "不、不可能……初代院長明明說過，只要守護好高塔，總有一天黑霧會散去……",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/rinne_sweat.png",
        pos: "right"
    },
    {
        speaker: "星宮 芽依",
        text: "黑霧永遠不會散去，我們只是被關在鳥籠裡的電池而已。我只是想在大家被慢慢抽乾之前，親手打破這個虛偽的牢籠，讓黑霧帶走一切……這樣就再也不用害怕明天了。",
        bg: "game/images/bg_hall_crack1.jpeg",
        char: "game/images/mei_smile.png",
        pos: "left"
    },
    {
        speaker: "裁判人偶",
        text: "背叛者魔力已轉移完畢。星辰魔石裂痕修復完成，庇護所結界恢復正常運作。",
        bg: "game/images/bg_hall_normal.jpeg",
        char: "game/images/judge_doll.png",
        pos: "center",
        se: "game/audio/sfx_bell.wav"
    },
    {
        speaker: "旁白",
        text: "中央魔石裂痕在藍光中癒合，窗外黑霧被逼退。星宮 芽依在藍光中閉上雙眼陷入沉睡，手中的黑貓玩偶滑落在地。",
        bg: "game/images/bg_hall_normal.jpeg",
        char: ""
    },
    {
        speaker: "黑澤 朔夜",
        text: "……真是個瘋子。就算她說的是真的，我也沒打算在這裡坐以待斃。",
        bg: "game/images/bg_hall_normal.jpeg",
        char: "game/images/sakuya_normal.png",
        pos: "left"
    },
    {
        speaker: "白鳥 凛音",
        text: "神代同學……謝謝你救了大家。但是，關於星宮同學說的『高塔的真相』……我們必須親自去查清楚。",
        bg: "game/images/bg_hall_normal.jpeg",
        char: "game/images/rinne_normal.png",
        pos: "right"
    },
    {
        speaker: "神代 凪（內心獨白）",
        text: "（星辰重新亮起，黑霧退去，高塔恢復了往日的寧靜。我們贏得了生存的權利，但有些東西已經像那顆魔石一樣，留下了永遠無法抹去的裂痕。在這座名為庇護所的鳥籠裡，我們成為了孤獨的倖存者。）",
        bg: "",
        char: ""
    },
    {
        speaker: "系統提示",
        text: "【孤獨的倖存者】感謝遊玩《星墜裁決》",
        bg: "",
        char: "",
        choices: [
            {
                type: "blue",
                label: "返回標題畫面",
                nextLabel: "GAME_START",
                resetWrong: true
            }
        ]
    },

    // 分支二：黑霧結局 ——【結局 B：黑霧的搖籃曲】
    {
        label: "END_B",
        speaker: "旁白",
        text: "中央星辰魔石徹底碎成光點消散，彩繪玻璃窗全數碎裂，濃稠暗紫色黑霧如潮水般湧入大廳吞沒祭壇。",
        bg: "",
        char: "",
        showPanel: false,
        se: "game/audio/sfx_crack.wav"
    },
    {
        speaker: "裁判人偶",
        text: "警……警告……裁決失誤……背叛者未被……清除……《星墜契約》……解除……",
        bg: "",
        char: "game/images/judge_doll.png",
        pos: "center"
    },
    {
        speaker: "白鳥 凛音",
        text: "結界……消失了……對不起，大家……我沒能守住這裡……",
        bg: "",
        char: "game/images/rinne_sweat.png",
        pos: "right"
    },
    {
        speaker: "黑澤 朔夜",
        text: "呵……結果到最後，還是沒看穿這場把戲嗎……",
        bg: "",
        char: "game/images/sakuya_smirk.png",
        pos: "left"
    },
    {
        speaker: "星宮 芽依",
        text: "沒關係的，已經不用再思考、也不用再害怕了。",
        bg: "",
        char: ""
    },
    {
        speaker: "星宮 芽依",
        text: "黑霧會帶走所有的痛苦與記憶……晚安，大家。願我們在沒有高塔的夢裡再見。",
        bg: "",
        char: ""
    },
    {
        speaker: "神代 凪（內心獨白）",
        text: "（耳邊的雜訊與心跳聲漸漸平息，取而代之是一片溫暖而寂靜的黑暗。殘響之瞳闔上了，星墜之塔在今晚迎來了永恆的安眠。）",
        bg: "",
        char: ""
    },
    {
        speaker: "系統提示",
        text: "【黑霧的搖籃曲】",
        bg: "",
        char: "",
        choices: [
            {
                type: "orange",
                label: "從圓桌裁決重新開始",
                nextLabel: "ACT3_START",
                resetWrong: true
            },
            {
                type: "blue",
                label: "返回標題畫面",
                nextLabel: "GAME_START",
                resetWrong: true
            }
        ]
    }
];

let index = 0;
let wrongCount = 0;
let isChoosing = false;
let mistCleared = false;

// ========== 自動資源預載系統（解決切換畫面與播聲音慢半拍卡頓） ==========
const preloadedImages = [];
const preloadedAudio = {};

function preloadAssets() {
    const imgSet = new Set([
        "game/images/bg_hall_crack2.jpeg",
        "game/images/overlay_corrupt.png"
    ]);
    const audioSet = new Set([
        "game/audio/sfx_crack.wav",
        "game/audio/sfx_bell.wav"
    ]);

    script.forEach(line => {
        if (line.bg) imgSet.add(line.bg);
        if (line.char) imgSet.add(line.char);
        if (line.inspect && line.inspect.img) imgSet.add(line.inspect.img);
        if (line.se) audioSet.add(line.se);
        if (line.bgm) audioSet.add(line.bgm);
    });

    imgSet.forEach(src => {
        const img = new Image();
        img.src = src;
        preloadedImages.push(img);
    });

    audioSet.forEach(src => {
        const audio = new Audio();
        audio.preload = "auto";
        audio.src = src;
        audio.load();
        preloadedAudio[src] = audio;
    });
}

window.addEventListener("DOMContentLoaded", preloadAssets);


// 點擊封面「開始裁決」按鈕啟動遊戲
function startGame() {
    const sePlayer = document.getElementById("se-player");
    const bgmPlayer = document.getElementById("bgm-player");
    if (sePlayer) sePlayer.load();
    if (bgmPlayer) bgmPlayer.load();

    const titleScreen = document.getElementById("title-screen");
    if (titleScreen) {
        titleScreen.style.opacity = "0";
        setTimeout(() => {
            titleScreen.style.display = "none";
            index = 0;
            nextLine();
        }, 600);
    } else {
        index = 0;
        nextLine();
    }
}

// 返回標題封面並重置畫面與音樂
function returnToTitle() {
    const titleScreen = document.getElementById("title-screen");
    if (titleScreen) {
        document.getElementById("bg").style.display = "none";
        document.getElementById("char").style.display = "none";
        document.getElementById("evidence-panel").style.display = "none";
        
        const bgmPlayer = document.getElementById("bgm-player");
        bgmPlayer.pause();
        bgmPlayer.currentTime = 0;

        titleScreen.style.display = "flex";
        setTimeout(() => { titleScreen.style.opacity = "1"; }, 10);
        index = 0;
    }
}

function nextLine() {
    if (isChoosing) return;

    if (index >= script.length) {
        return;
    }

    const line = script[index];
    renderLine(line);
    index++;

    if (line.choices) {
        showChoices(line.choices);
    }
    if (line.inspect) {
        showInspect(line.inspect);
    }
}

function renderLine(line) {
    const box = document.getElementById("dialogue-box");
    const speakerEl = document.getElementById("speaker");
    const textEl = document.getElementById("text");

    speakerEl.innerText = line.speaker;
    textEl.innerText = line.text;

    if (line.speaker === "旁白" || line.speaker === "系統提示") {
        box.style.minHeight = "280px";
        box.style.bottom = "12%";
        box.style.padding = "45px 55px";
        box.style.background = "rgba(10, 12, 22, 0.92)";
        textEl.style.fontSize = "28px";
        textEl.style.lineHeight = "1.8";
    } else {
        box.style.minHeight = "170px";
        box.style.bottom = "30px";
        box.style.padding = "30px 40px";
        box.style.background = "rgba(10, 12, 22, 0.85)";
        textEl.style.fontSize = "24px";
        textEl.style.lineHeight = "1.7";
    }
    
    if (line.bg !== undefined) {
        let currentBg = line.bg;
        if (!mistCleared && wrongCount >= 1 && currentBg === "game/images/bg_hall_crack1.jpeg") {
            currentBg = "game/images/bg_hall_crack2.jpeg";
        }
        const bgImg = document.getElementById("bg");
        if (currentBg) {
            if (!bgImg.src.endsWith(currentBg)) {
                bgImg.src = currentBg;
            }
            bgImg.style.display = "block";
        } else {
            bgImg.style.display = "none";
        }
    }
    
    const charImg = document.getElementById("char");
    if (line.char) {
        if (!charImg.src.endsWith(line.char)) {
            charImg.src = line.char;
        }
        charImg.style.display = "block";
        charImg.style.left = line.pos === "left" ? "22%" : (line.pos === "right" ? "78%" : "50%");
    } else {
        charImg.style.display = "none";
    }

    if (line.se) {
        if (preloadedAudio[line.se]) {
            const sound = preloadedAudio[line.se].cloneNode();
            sound.play().catch(err => console.log("音效播放失敗：", err));
        } else {
            const sePlayer = document.getElementById("se-player");
            sePlayer.src = line.se;
            sePlayer.play().catch(err => console.log("音效播放失敗：", err));
        }
    }

    if (line.bgm) {
        const bgmPlayer = document.getElementById("bgm-player");
        if (!bgmPlayer.src.endsWith(line.bgm)) {
            bgmPlayer.src = line.bgm;
            bgmPlayer.play().catch(err => console.log("音樂播放失敗：", err));
        }
    }

    if (line.showPanel === true) document.getElementById("evidence-panel").style.display = "flex";
    if (line.showPanel === false) document.getElementById("evidence-panel").style.display = "none";

    if (line.unlockEv4) {
        document.getElementById("ev-btn-4").style.display = "block";
    }

    // 當邏輯破局合流（MERGE_CLIMAX）時，綻放藍光並驅散黑霧濾鏡（保留 wrongCount 繼續累計）
    if (line.label === "MERGE_CLIMAX") {
        mistCleared = true;
        document.getElementById("bg").src = "game/images/bg_hall_crack1.jpeg";

        const stage = document.getElementById("stage");
        stage.classList.remove("mist-stage-1", "mist-stage-2");
        stage.style.backgroundImage = "none";
        
        // 加上短暫的湛藍星光閃爍效果
        stage.style.boxShadow = "inset 0 0 120px rgba(56, 189, 248, 0.9)";
        setTimeout(() => {
            stage.style.boxShadow = "none";
        }, 1200);
    }
}

function showChoices(choices) {
    isChoosing = true;
    const box = document.getElementById("choices-box");
    box.innerHTML = "";
    box.style.display = "flex";
    box.style.zIndex = "50";

    choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.innerText = choice.label;

        let borderColor = "#88c0d0";
        if (choice.type === "blue") borderColor = "#38bdf8";
        if (choice.type === "orange") borderColor = "#f97316";

        btn.style.cssText = `display: block; width: 100%; padding: 22px 32px; font-size: 23px; line-height: 1.5; color: white; background: rgba(15, 25, 45, 0.94); border: 2px solid ${borderColor}; border-radius: 10px; cursor: pointer; text-align: left;`;

        btn.onclick = function(event) {
            event.stopPropagation();

            if (choice.isWrong) {
                const se = document.getElementById("se-player");
                if (se) {
                    se.src = "game/audio/sfx_crack.wav";
                    se.play().catch(err => console.log("音效播放失敗：", err));
                }
                wrongCount++;
                const stage = document.getElementById("stage");

                if (wrongCount === 1) {
                    stage.classList.add("mist-stage-1");
                    document.getElementById("bg").src = "game/images/bg_hall_crack2.jpeg";
                    evidenceDB[1].extra = "<b>【爭執追加證言】</b><br>・白鳥 凛音：「昨晚十一點半巡邏時，我明明看見黑澤同學拿著提燈往大廳走廊走去！」<br>・黑澤 朔夜：「我只是去中庭取夜露。不過路過大廳外牆時，我聞到一股濃烈的『燒焦羽毛與肉桂薰香』味！」";
                    alert("【環境惡化 1/3】高頻耳鳴響起！黑霧貼滿整面彩繪玻璃窗，魔石裂痕擴散成兩道！\n（新證言已更新至右側《① 大廳現場照片》）");
                } else if (wrongCount === 2) {
                    stage.classList.remove("mist-stage-1");
                    stage.classList.add("mist-stage-2");
                    stage.style.backgroundImage = "url('game/images/overlay_corrupt.png')";
                    stage.style.backgroundSize = "cover";
                    evidenceDB[2].extra = "<b>【爭執追加證言】</b><br>・星宮 芽依：「前幾天在學生會室外，我好像看過白鳥會長拿著一塊很像的銀色懷錶在擦拭……」<br>・白鳥 凛音：「那是鐘樓的備用計時器！妳看這塊懷錶的錶蓋內側——沾著一撮『黑色的合成纖維毛絮』，根本不是制服的布料！」";
                    alert("【環境惡化 2/3】視覺閃過刺耳雜訊！黑煙滲入大廳，兩側燭火全數熄滅（最後警告）！\n（新證言已更新至右側《② 半融化的銀色懷錶》）");
                } else {
                    box.style.display = "none";
                    isChoosing = false;
                    stage.style.backgroundImage = "none";
                    jumpToLabel("END_B");
                }
                return;
            }

            box.style.display = "none";
            isChoosing = false;

            if (choice.resetWrong) {
                wrongCount = 0;
                mistCleared = false;
                evidenceDB[1].extra = "";
                evidenceDB[2].extra = "";
                const stage = document.getElementById("stage");
                stage.classList.remove("mist-stage-1", "mist-stage-2");
                stage.style.backgroundImage = "none";
            }

            if (choice.nextLabel) {
                jumpToLabel(choice.nextLabel);
            } else {
                nextLine();
            }
        };
        box.appendChild(btn);
    });
}

function showInspect(inspectData) {
    isChoosing = true;
    const box = document.getElementById("inspect-box");
    const hint = document.getElementById("inspect-hint");
    const img = document.getElementById("inspect-img");
    const correctSpot = document.getElementById("hotspot-correct");
    const wrongSpot = document.getElementById("hotspot-wrong");

    hint.innerText = inspectData.hint;
    img.src = inspectData.img;
    box.style.display = "block";

    Object.assign(correctSpot.style, inspectData.correctArea);
    correctSpot.onclick = function(event) {
        event.stopPropagation();
        const se = document.getElementById("se-player");
        se.src = "game/audio/sfx_bell.wav";
        se.play().catch(err => console.log("音效播放失敗：", err));

        box.style.display = "none";
        isChoosing = false;
        nextLine();
    };

    if (inspectData.wrongArea) {
        wrongSpot.style.display = "block";
        Object.assign(wrongSpot.style, inspectData.wrongArea);
        wrongSpot.onclick = function(event) {
            event.stopPropagation();
            document.getElementById("speaker").innerText = inspectData.wrongSpeaker;
            document.getElementById("text").innerText = inspectData.wrongText;
        };
    } else {
        wrongSpot.style.display = "none";
    }
}

function jumpToLabel(targetLabel) {
    // 每次跳轉前，強制清理所有彈出視窗與鎖定狀態
    isChoosing = false;
    document.getElementById("choices-box").style.display = "none";
    document.getElementById("inspect-box").style.display = "none";
    document.getElementById("ev-detail-modal").style.display = "none";

    if (targetLabel === "GAME_START") {
        returnToTitle();
        return;
    }

    const targetIdx = script.findIndex(item => item.label === targetLabel);
    
    if (targetIdx !== -1) {
        index = targetIdx;
        nextLine();
    }
}

// ========== 第三幕：核心物證資料庫 ==========
const evidenceDB = {
    1: {
        title: "① 大廳現場照片",
        desc: "大廳厚重鐵門從內部反鎖；右側彩繪玻璃窗微開，窗外防鳥銀絲網正中央被高溫熔出拳頭大小的圓洞，且金屬絲朝室外翻捲，窗台留有未乾雨水與燒焦黑羽。",
        extra: ""
    },
    2: {
        title: "② 半融化的銀色懷錶",
        desc: "撿自祭壇石階縫隙，指針停在 11:55。錶殼有帶暗綠色氣泡的腐蝕凹陷（煉金溶劑）；背面殘留「十二宮星象圖」刻紋；錶蓋內側沾有一撮黑色合成纖維毛絮。",
        extra: ""
    },
    3: {
        title: "③ 禁書殘頁《黑霧侵蝕術》",
        desc: "記載震碎結界魔石的禁術。古符文寫著：中央術式須借無阻之夜風為引，且以貼身銀器為祭，「術成之時，銀器將徹底化為灰燼」。",
        extra: ""
    },
    4: {
        title: "④ 大廳結界魔力紀錄表",
        desc: "記錄昨晚大廳的客觀魔力數據——23:00 鐵門反鎖；23:55 大廳內部偵測到持續 3 秒的微弱『空間扭曲波動』；00:00 星辰魔石遭受強烈暗屬性衝擊碎裂。",
        extra: ""
    }
};

function showEvidenceDetail(id) {
    const ev = evidenceDB[id];
    if (!ev) return;
    
    document.getElementById("ev-detail-title").innerText = ev.title;
    document.getElementById("ev-detail-desc").innerText = ev.desc;
    
    const extraBox = document.getElementById("ev-detail-extra");
    if (ev.extra) {
        extraBox.style.display = "block";
        extraBox.innerHTML = ev.extra;
    } else {
        extraBox.style.display = "none";
    }
    
    document.getElementById("ev-detail-modal").style.display = "block";
}

function closeEvidenceDetail() {
    document.getElementById("ev-detail-modal").style.display = "none";
}
