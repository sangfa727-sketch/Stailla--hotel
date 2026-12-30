# Stailla Hotel — အခန်းဖွဲ့ပုံ Spec (Frontend အိမ်ခွံ)

နေ့စွဲ: 2026-12-30
Repo: sangfa727-sketch/Stailla--hotel (private, လောလောဆယ် အလွတ်)
ပုံစံ: အိမ်အချောကိုင်ကို အရင်ဆောက်၊ အခန်း (module) တစ်ခန်းချင်းစီကို backend နဲ့ နောက်မှ ဖြည့်

---

## ၁။ အခြေခံစည်းကမ်း — No Fake

1. **No fake data** — demo guest၊ demo အခန်း၊ အတုဝင်ငွေဂဏန်း လုံးဝမထည့်။ Data မရှိသေးရင် empty state အစစ်ပဲ ပြမယ် ("အခန်း မထည့်ရသေးပါ")။ Dashboard ဂဏန်းက 0 အတု မဟုတ်ဘဲ "—" ပြမယ်။
2. **No fake button action** — save မဖြစ်ဘဲ "အောင်မြင်ပါတယ်" ပြတဲ့ ခလုတ် မရှိ။ Backend မချိတ်ရသေးတဲ့ action ကို ဖျောက်ထားမယ်။ နှိပ်လို့ရပြီး ဘာမှမဖြစ်တဲ့ ခလုတ် မထား။
3. **No pretend database** — localStorage ကို DB အတုအဖြစ် မသုံး။
4. **တကယ်အလုပ်လုပ်တဲ့ frontend action ပဲ ပြ** — page ရွှေ့ခြင်း၊ search/filter (data ရှိလာမှ)၊ theme၊ ဘာသာစကား။
5. **ခလုတ်တစ်ခု = လုပ်ဆောင်ချက်တစ်ခု** — card နှိပ်ရင် တခြား card/action မထိရ (tap isolation)။ Overlay/sheet က အောက်က ခလုတ်တွေ မဖုံးရ။

## ၂။ အုတ်မြစ် + ပိုက်လိုင်း (အချောကိုင်မလုပ်ခင် အရင်ချ)

Frontend အလှမဆင်ခင် ဒါတွေ အရင် သတ်မှတ်ထားရမယ်။ မဟုတ်ရင် backend ချိတ်တဲ့အခါ UI ပြန်ခွဲရမယ်။

- **Data contract (type ပုံစံများ)**: Property, RoomType, Room, Guest, Reservation, Stay, Folio, FolioItem, Payment, HousekeepingTask, StaffUser, Role
- **API interface**: module တစ်ခုချင်းစီအတွက် frontend က ခေါ်မယ့် function စာရင်း (ဥပမာ `rooms.list()`, `reservations.create()`) — backend မရှိသေးခင် ဒီ interface က "မချိတ်ရသေး" အခြေအနေကိုပဲ ပြန်ပေးမယ်၊ အတု�data မပြန်ဘူး
- **Feature flag**: module တစ်ခုချင်းစီ `wired: true/false` — false ဆိုရင် အဲ့ဒီ module ရဲ့ action ခလုတ်တွေ အကုန်ဖျောက်၊ empty state ပဲ ပြ
- **Auth/role structure**: login page ပုံစံ၊ role အလိုက် menu မြင်ရပုံ (Owner / Manager / Front Desk / Housekeeping) — backend auth ချိတ်မှ login ခလုတ် အစစ်ဖြစ်
- **Design system**: erp2 ရဲ့ Stailla premium design language (အရောင်၊ card၊ ခလုတ်၊ animation) ကို ပြန်သုံး — brand တစ်ခုတည်း ဖြစ်အောင်။ Phone/tablet/desktop responsive၊ မြန်မာ/EN၊ light/dark

## ၃။ အခန်းဖွဲ့ပုံ (Module များ)

### ၃.၁ Dashboard — `/`
- ရည်ရွယ်ချက်: ဒီနေ့ အခြေအနေ တစ်ချက်ကြည့်
- အိမ်ခွံအဆင့်: card အကွက်များ (ဝင်ရောက်မည့် guest၊ ထွက်ခွာမည့် guest၊ အခန်းလွတ်၊ occupancy၊ ဒီနေ့ဝင်ငွေ) — ဂဏန်းနေရာမှာ "—"
- ဖျောက်ထားမယ့် action: မရှိ (ကြည့်ရုံပဲ)
- Backend ဖြည့်ချိန်: Slice ၄ (report) နဲ့အတူ ဂဏန်းအစစ် ပေါ်လာ

### ၃.၂ Room Board — `/rooms`
- ရည်ရွယ်ချက်: အခန်းတိုင်းရဲ့ လက်ရှိအခြေအနေ (လွတ် / တည်းခိုနေ / သန့်ရှင်းရန်လို / ပြင်ဆင်နေ)
- အိမ်ခွံအဆင့်: board layout + status အရောင် legend + filter ခလုတ်ပုံစံ၊ အလယ်မှာ "အခန်း မထည့်ရသေးပါ" empty state
- ဖျောက်ထားမယ့် action: အခန်းထည့်ရန်၊ status ပြောင်းရန်
- Backend ဖြည့်ချိန်: **Slice ၁** — Property/RoomType/Room schema + API ချိတ်ပြီး အခန်းအစစ်ထည့်၊ status ပြောင်းလို့ရ

### ၃.၃ Reservation Calendar — `/reservations`
- ရည်ရွယ်ချက်: ရက်အလိုက် အခန်း booking မြင်ကွင်း၊ booking အသစ်တင်
- အိမ်ခွံအဆင့်: calendar grid layout (အခန်း × ရက်)၊ ရက်ရွှေ့ခလုတ် (frontend action အစစ်)၊ empty state
- ဖျောက်ထားမယ့် action: booking တင်ရန်၊ ပြင်ရန်၊ ဖျက်ရန်
- Backend ဖြည့်ချိန်: **Slice ၂** — Reservation schema + **double-booking ကို DB အဆင့်မှာ တားဆီးမှု** (အရေးကြီးဆုံး) + booking form ပေါ်လာ

### ၃.၄ Guests — `/guests`
- ရည်ရွယ်ချက်: guest စာရင်း၊ အချက်အလက်၊ တည်းခိုမှုမှတ်တမ်း
- အိမ်ခွံအဆင့်: list layout + search အကွက် ပုံစံ၊ empty state
- ဖျောက်ထားမယ့် action: guest ထည့်ရန်၊ ပြင်ရန်
- Backend ဖြည့်ချိန်: Slice ၂/၃ နဲ့အတူ (booking/check-in ကနေ guest အစစ် ဝင်)

### ၃.၅ Check-in / Check-out — `/front-desk`
- ရည်ရွယ်ချက်: walk-in check-in၊ booking ကနေ check-in၊ check-out
- အိမ်ခွံအဆင့်: လုပ်ငန်းစဉ် အဆင့်ပြပုံစံ (အခန်းရွေး → guest အချက်အလက် → deposit → အတည်ပြု) ကို layout အနေနဲ့ပဲ၊ ခလုတ်တွေ ဖျောက်
- ဖျောက်ထားမယ့် action: check-in အတည်ပြုရန်၊ check-out လုပ်ရန်
- Backend ဖြည့်ချိန်: **Slice ၃** — Stay + Folio schema ချိတ်ပြီး တကယ် check-in/out လုပ်လို့ရ

### ၃.၆ Folio / ဘေလ် — `/billing`
- ရည်ရွယ်ချက်: guest တစ်ဦးချင်းစီရဲ့ ကျသင့်ငွေ၊ ပေးချေမှု၊ လက်ကျန်
- အိမ်ခွံအဆင့်: folio layout (အခန်းခ၊ အပိုဝန်ဆောင်မှု၊ deposit၊ ပေးချေပြီး၊ လက်ကျန်) — ဂဏန်းနေရာ "—"
- ဖျောက်ထားမယ့် action: charge ထည့်ရန်၊ ငွေလက်ခံရန်၊ ဘေလ်ထုတ်ရန်
- Backend ဖြည့်ချိန်: **Slice ၃** — FolioItem/Payment ledger (ပြင်ရင် မှတ်တမ်းကျန်၊ ဖျက်မရ) ချိတ်ပြီး ငွေအစစ် လှုပ်ရှား

### ၃.၇ Housekeeping — `/housekeeping`
- ရည်ရွယ်ချက်: သန့်ရှင်းရန်လိုအခန်း၊ ပြီးစီးမှု မှတ်တမ်း
- အိမ်ခွံအဆင့်: task list layout၊ empty state
- ဖျောက်ထားမယ့် action: "သန့်ရှင်းပြီး" မှတ်ရန်၊ တာဝန်ပေးရန်
- Backend ဖြည့်ချိန်: **Slice ၄** — check-out ဖြစ်တာနဲ့ task အလိုအလျောက် ပေါ်၊ ပြီးရင် room status လွတ်အဖြစ် ပြောင်း

### ၃.၈ Reports — `/reports`
- ရည်ရွယ်ချက်: နေ့စဉ် occupancy၊ ဝင်ငွေ၊ အခန်းအမျိုးအစားအလိုက်
- အိမ်ခွံအဆင့်: report အကွက်များ၊ ရက်ရွေးပုံစံ၊ "—" ဂဏန်းများ
- Backend ဖြည့်ချိန်: Slice ၄ — data အစစ်ကနေ တွက်ချက်

### ၃.၉ Settings — `/settings`
- ရည်ရွယ်ချက်: ဟိုတယ်အချက်အလက်၊ အခန်းအမျိုးအစား/စျေးနှုန်း၊ အခွန်/service charge၊ check-in/out အချိန်
- အိမ်ခွံအဆင့်: settings အကန့်များ layout၊ form အကွက်များ ပုံစံ (save ခလုတ် ဖျောက်)
- Backend ဖြည့်ချိန်: Slice ၁ နဲ့အတူ တစ်ပိုင်း (အခန်းအမျိုးအစား/စျေး)၊ ကျန်တာ နောက်ပိုင်း

### ၃.၁၀ Staff / Roles — `/staff`
- ရည်ရွယ်ချက်: ဝန်ထမ်းအကောင့်၊ role permission
- အိမ်ခွံအဆင့်: list layout၊ role အမည်များ၊ empty state
- ဖျောက်ထားမယ့် action: ဝန်ထမ်းဖိတ်ရန်၊ permission ပြောင်းရန်
- Backend ဖြည့်ချိန်: Auth slice နဲ့အတူ

### ၃.၁၁ Login — `/login`
- အိမ်ခွံအဆင့်: premium login ပုံစံ (erp2/scmsv12 ပုံစံ ပြန်သုံး)
- Backend မချိတ်ရသေးခင်: login ခလုတ် ဖျောက် သို့မဟုတ် page ကိုယ်၌ မဖွင့်သေး — ဝင်လို့ရသလို အတုမလုပ်
- Backend ဖြည့်ချိန်: Auth slice

## ၄။ Navigation ပုံစံ

- Desktop/tablet: ဘယ်ဘက် sidebar (Dashboard၊ Room Board၊ Reservations၊ Front Desk၊ Guests၊ Billing၊ Housekeeping၊ Reports၊ Settings၊ Staff)
- Phone: အောက်ဘက် bottom nav — အဓိက ၄ ခု (Dashboard၊ Rooms၊ Reservations၊ Front Desk) + "နောက်ထပ်" ထဲမှာ ကျန်တာ
- Top bar: ဟိုတယ်အမည်၊ ဘာသာစကား၊ theme၊ user menu (login ချိတ်ပြီးမှ)
- Role အလိုက်: Housekeeping က Housekeeping + Room Board ပဲ မြင်၊ Front Desk က Reports/Settings/Staff မမြင် (backend ချိတ်ချိန်မှာ အတည်ပြု)

## ၅။ ဖြည့်သွင်းအစဉ် (Backend Slice များ)

| Slice | ဖြည့်မယ့်အခန်း | ပါဝင်မယ့်အရာ | ပြီးရင် တကယ်လုပ်လို့ရမယ့်အရာ |
|---|---|---|---|
| 0 | အိမ်ခွံတစ်ခုလုံး | Frontend shell + data contract + feature flag | ကြည့်ရုံ၊ page ရွှေ့ရုံ (အတုမပါ) |
| 1 | Room Board + Settings တစ်ပိုင်း | Property/RoomType/Room schema + API | အခန်းအစစ်ထည့်၊ status ပြောင်း |
| 2 | Reservations + Guests | Reservation schema + double-booking DB တားဆီးမှု | Booking တင်/ပြင်/ဖျက် |
| 3 | Front Desk + Billing | Stay/Folio/Payment ledger | Check-in/out၊ ငွေလက်ခံ၊ ဘေလ်ထုတ် |
| 4 | Housekeeping + Reports + Dashboard | Task အလိုအလျောက်၊ နေ့စဉ် report | နေ့စဉ်လည်ပတ်မှု အပြည့်အစုံ |
| 5+ | နောက်ပိုင်း | Online booking page၊ invoice၊ shift/cash drawer၊ maintenance၊ channel manager (Booking/Agoda) | အဆင့်မြှင့်မှုများ |

Slice တစ်ခုပြီးတိုင်း စစ်ဆေးချက်: migration apply → API ချိတ် → ခလုတ်ပေါ် → phone မှာ တကယ်နှိပ်စမ်း → အတည်ပြု။ မစမ်းရသေးရင် "ပြီးပြီ" မပြော။

## ၆။ မဆုံးဖြတ်ရသေးသော အချက်များ (Slice ၁ မစခင် လို)

1. ကိုယ့်ဟိုတယ်တစ်ခုတည်းအတွက်လား၊ ရောင်းမယ့် SaaS လား — schema ပြောင်းစေတယ်။ မဆုံးဖြတ်ရသေးရင် SaaS ပုံစံ (property ခွဲထား) နဲ့ စတာက ပြန်ပြင်ရနည်း
2. အခန်းကို ညအိပ်နဲ့ပဲ ရောင်းမလား၊ နာရီပိုင်းလည်း ပါမလား — Reservation ပုံစံ ပြောင်းစေတယ်
3. Online booking ကိုယ်တိုင် လက်ခံဖို့ အစပိုင်းမှာ လိုလား၊ front desk ပဲ အရင်လား

## ၇။ လက်မခံသော အရာများ

- Demo data ထည့်ပြီး လှအောင်ပြခြင်း
- နှိပ်ရင် toast ပဲပြပြီး save မဖြစ်တဲ့ ခလုတ်
- Backend မရှိဘဲ login ဝင်လို့ရသလို လုပ်ခြင်း
- ဂဏန်း 0 / chart အတု ဖြင့် dashboard ဖြည့်ခြင်း
- Module အသစ်ကို spec မရှိဘဲ ကြားဖြတ်ထည့်ခြင်း
