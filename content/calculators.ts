export type PairCalculatorSpec = {
  slug: string;
  instrumentId: string;
  symbol: string;
  defaultStopLoss: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  titleVi: string;
  subtitle: string;
  subtitleVi: string;
  contractSize: string;
  pipDefinition: string;
  pipValuePerLot: string;
  typicalDailyRange: string;
  bestSession: string;
  bestSessionVi: string;
  workedExample: string;
  workedExampleVi: string;
  faqs: { q: string; a: string; qVi: string; aVi: string }[];
};

export const PAIR_CALCULATORS: PairCalculatorSpec[] = [
  {
    slug: "xauusd",
    instrumentId: "XAUUSD",
    symbol: "XAU/USD",
    defaultStopLoss: "30",
    metaTitle: "XAUUSD Lot Size Calculator — Gold Position Size & Pip Value",
    metaDescription:
      "Free Gold (XAU/USD) lot size and position size calculator. Instant standard, mini, and micro lots using 100 oz/lot ($10/pip) contract specs for forex and prop firm traders.",
    title: "XAU/USD (Gold) Lot Size Calculator",
    titleVi: "Công Cụ Tính Lot Size Vàng (XAU/USD) Chuẩn 100 oz",
    subtitle: "Calculate exact Gold (XAU/USD) standard, mini, and micro lots based on 100 oz contract size ($10 per pip) without confusing pips and points.",
    subtitleVi: "Tính chính xác khối lượng Lot chuẩn, Mini và Micro cho Vàng (XAU/USD) theo chuẩn 100 oz/lot ($10/pip), tránh nhầm lẫn pip và point.",
    contractSize: "100 troy oz per 1.00 lot",
    pipDefinition: "$0.10 move (10 points = 1 pip)",
    pipValuePerLot: "$10.00 / pip",
    typicalDailyRange: "200 – 380 pips",
    bestSession: "London–New York Overlap (12:00–16:00 UTC)",
    bestSessionVi: "Giao thoa London – New York (19:00–23:00 giờ VN)",
    workedExample: "On a $10,000 account risking 1% ($100) with a 30-pip ($3.00) stop loss on XAU/USD: Lot Size = $100 ÷ (30 × $10) = 0.33 standard lots (33 oz of gold).",
    workedExampleVi: "Trên tài khoản $10,000 rủi ro 1% ($100) với Stop Loss 30 pips ($3.00 giá Vàng): Số Lot = $100 ÷ (30 × $10) = 0.33 lot chuẩn (33 oz Vàng).",
    faqs: [
      {
        q: "How much is 1 pip on XAU/USD for 0.10 lot?",
        a: "For 0.10 mini lot (10 oz of gold), a 1-pip ($0.10) price move equals $1.00. A $1.00 move in gold price (10 pips) equals $10.00.",
        qVi: "1 pip Vàng (XAU/USD) với 0.10 lot bằng bao nhiêu tiền?",
        aVi: "Với 0.10 mini lot (10 oz Vàng), mỗi 1 pip ($0.10 biến động giá) tương đương $1.00. Khi giá Vàng chạy 1 giá ($1.00 = 10 pips) tương đương $10.00.",
      },
      {
        q: "What is the difference between a pip and a point on Gold?",
        a: "On 2-decimal gold quotes (e.g., 2650.00 to 2650.10), 1 point is $0.01 ($1/lot) while 1 pip is $0.10 ($10/lot). Confusing points for pips sizes your trade 10x too large.",
        qVi: "Pip và Point trên Vàng XAU/USD khác nhau thế nào?",
        aVi: "Với báo giá 2 số thập phân (VD: 2650.00 lên 2650.10), 1 point là $0.01 ($1/lot), còn 1 pip là $0.10 ($10/lot). Nhầm point thành pip sẽ làm khối lượng lot sai lệch gấp 10 lần.",
      },
    ],
  },
  {
    slug: "eurusd",
    instrumentId: "EURUSD",
    symbol: "EUR/USD",
    defaultStopLoss: "20",
    metaTitle: "EUR/USD Position Size & Lot Size Calculator",
    metaDescription:
      "Free EUR/USD lot size calculator for forex and prop firm traders. Compute exact standard, mini, and micro lots using $10/pip per standard lot.",
    title: "EUR/USD Position Size Calculator",
    titleVi: "Công Cụ Tính Lot Size EUR/USD",
    subtitle: "Size your EUR/USD trades accurately in USD, EUR, GBP, or VND with exact $10/pip standard lot math.",
    subtitleVi: "Tính khối lượng vào lệnh EUR/USD chính xác theo tài khoản USD, EUR, GBP hoặc VND với quy chuẩn $10/pip.",
    contractSize: "100,000 EUR per 1.00 lot",
    pipDefinition: "0.0001 (4th decimal place)",
    pipValuePerLot: "$10.00 / pip",
    typicalDailyRange: "60 – 95 pips",
    bestSession: "London & NY Overlap (12:00–16:00 UTC)",
    bestSessionVi: "Phiên Âu & Giao thoa Âu–Mỹ (14:00–23:00 giờ VN)",
    workedExample: "On a $10,000 account risking 1% ($100) with a 20-pip stop loss on EUR/USD: Lot Size = $100 ÷ (20 × $10) = 0.50 standard lots.",
    workedExampleVi: "Trên tài khoản $10,000 rủi ro 1% ($100) với Stop Loss 20 pips trên EUR/USD: Số Lot = $100 ÷ (20 × $10) = 0.50 lot chuẩn.",
    faqs: [
      {
        q: "Why is EUR/USD pip value always $10 per standard lot?",
        a: "Because USD is the quote currency, 100,000 units × 0.0001 = $10.00 per pip on any USD-denominated account.",
        qVi: "Vì sao 1 pip EUR/USD luôn bằng $10 trên 1 lot chuẩn?",
        aVi: "Vì USD là đồng tiền định giá (đứng sau), nên 100,000 đơn vị × 0.0001 = chính xác $10.00 mỗi pip trên tài khoản USD.",
      },
    ],
  },
  {
    slug: "gbpusd",
    instrumentId: "GBPUSD",
    symbol: "GBP/USD",
    defaultStopLoss: "25",
    metaTitle: "GBP/USD Position Size & Lot Size Calculator",
    metaDescription:
      "Free GBP/USD (Cable) position size calculator. Calculate exact standard, mini, and micro lots for higher-volatility British Pound setups.",
    title: "GBP/USD Position Size Calculator",
    titleVi: "Công Cụ Tính Lot Size GBP/USD",
    subtitle: "Size GBP/USD positions with precision for London open breakouts and US macro volatility.",
    subtitleVi: "Tính khối lượng lệnh GBP/USD chuẩn xác cho các nhịp breakout đầu phiên London và phiên Mỹ.",
    contractSize: "100,000 GBP per 1.00 lot",
    pipDefinition: "0.0001 (4th decimal place)",
    pipValuePerLot: "$10.00 / pip",
    typicalDailyRange: "85 – 125 pips",
    bestSession: "London Open & NY Overlap (07:00–16:00 UTC)",
    bestSessionVi: "Đầu phiên London & Giao thoa Âu–Mỹ (14:00–23:00 giờ VN)",
    workedExample: "On a $10,000 account risking 1% ($100) with a 25-pip stop loss on GBP/USD: Lot Size = $100 ÷ (25 × $10) = 0.40 standard lots.",
    workedExampleVi: "Trên tài khoản $10,000 rủi ro 1% ($100) với Stop Loss 25 pips trên GBP/USD: Số Lot = $100 ÷ (25 × $10) = 0.40 lot chuẩn.",
    faqs: [
      {
        q: "Should I use a wider stop loss on GBP/USD than EUR/USD?",
        a: "Yes. GBP/USD averages 25–35% larger daily pip swings than EUR/USD, so widening your stop and scaling lot size down keeps your dollar risk identical.",
        qVi: "Có nên đặt Stop Loss cho GBP/USD rộng hơn EUR/USD không?",
        aVi: "Có. Biên độ ngày của GBP/USD thường lớn hơn EUR/USD khoảng 25–35%, do đó nên nới rộng SL và giảm lot tương ứng để giữ nguyên mức rủi ro 1%.",
      },
    ],
  },
  {
    slug: "usdjpy",
    instrumentId: "USDJPY",
    symbol: "USD/JPY",
    defaultStopLoss: "25",
    metaTitle: "USD/JPY Lot Size & Pip Value Calculator (Live JPY Rate)",
    metaDescription:
      "Free USD/JPY position size calculator with live USD/JPY pip value conversion. Compute accurate standard, mini, and micro lots instantly.",
    title: "USD/JPY Position Size Calculator",
    titleVi: "Công Cụ Tính Lot Size & Pip USD/JPY (Tỷ Giá Live)",
    subtitle: "Accurate USD/JPY lot sizing with floating JPY pip value automatically synced to live market exchange rates.",
    subtitleVi: "Tính lot USD/JPY chính xác với giá trị pip đồng Yên tự động cập nhật theo tỷ giá thị trường trực tiếp.",
    contractSize: "100,000 USD per 1.00 lot",
    pipDefinition: "0.01 (2nd decimal place)",
    pipValuePerLot: "≈ $6.50 – $7.00 / pip (floats with USD/JPY)",
    typicalDailyRange: "75 – 115 pips",
    bestSession: "Tokyo & New York Sessions",
    bestSessionVi: "Phiên Tokyo (07:00–15:00) & Phiên Mỹ (19:00–23:00 giờ VN)",
    workedExample: "At USD/JPY = 150.00, 1 pip = $1,000 ÷ 150 = $6.67/lot. Risking $100 with a 25-pip stop gives $100 ÷ (25 × $6.67) = 0.60 lots.",
    workedExampleVi: "Tại tỷ giá USD/JPY = 150.00, 1 pip = $1,000 ÷ 150 = $6.67/lot. Rủi ro $100 với SL 25 pips = $100 ÷ (25 × $6.67) = 0.60 lot.",
    faqs: [
      {
        q: "Why is USD/JPY pip value not $10 per lot?",
        a: "Because JPY is the quote currency, 1 pip equals ¥1,000 per standard lot. Converting ¥1,000 back to USD divides by the live USD/JPY exchange rate (≈ $6.67 at 150.00).",
        qVi: "Tại sao 1 pip USD/JPY không phải là $10/lot?",
        aVi: "Vì JPY là đồng tiền định giá, 1 pip của 1 lot chuẩn bằng 1,000 Yên. Quy đổi sang USD sẽ lấy 1,000 ÷ tỷ giá USD/JPY hiện tại (khoảng $6.67 ở vùng giá 150).",
      },
    ],
  },
  {
    slug: "gbpjpy",
    instrumentId: "GBPJPY",
    symbol: "GBP/JPY",
    defaultStopLoss: "35",
    metaTitle: "GBP/JPY Lot Size Calculator — Accurate JPY Cross Sizing",
    metaDescription:
      "Free GBP/JPY position size calculator with live JPY pip value adjustment. Manage high volatility on GBP/JPY with strict 0.5%–1% risk sizing.",
    title: "GBP/JPY Position Size Calculator",
    titleVi: "Công Cụ Tính Lot Size GBP/JPY Chuẩn Xác",
    subtitle: "Control risk on high-volatility GBP/JPY swings with live JPY pip value conversion and instant micro-lot output.",
    subtitleVi: "Kiểm soát rủi ro trên cặp tiền biến động mạnh GBP/JPY với giá trị pip đồng Yên cập nhật trực tiếp.",
    contractSize: "100,000 GBP per 1.00 lot",
    pipDefinition: "0.01 (2nd decimal place)",
    pipValuePerLot: "≈ $6.50 – $7.00 / pip (floats with USD/JPY)",
    typicalDailyRange: "120 – 180 pips",
    bestSession: "London Open & London–NY Overlap",
    bestSessionVi: "Đầu phiên London & Giao thoa Âu–Mỹ (14:00–23:00 giờ VN)",
    workedExample: "At $6.67/pip, risking $100 on a 35-pip GBP/JPY stop equals $100 ÷ (35 × $6.67) = 0.43 standard lots.",
    workedExampleVi: "Với giá trị pip $6.67, rủi ro $100 cho Stop Loss 35 pips trên GBP/JPY tương đương $100 ÷ (35 × $6.67) = 0.43 lot chuẩn.",
    faqs: [
      {
        q: "How much risk % is recommended for GBP/JPY?",
        a: "Because GBP/JPY moves 120–180 pips per day, many funded traders cap risk at 0.5% per trade to avoid breaching daily drawdown limits.",
        qVi: "Nên đặt rủi ro bao nhiêu % cho cặp GBP/JPY?",
        aVi: "Do GBP/JPY chạy rất mạnh (120–180 pips/ngày), nhiều trader thi quỹ thường giới hạn rủi ro 0.5%/lệnh để tránh chạm hạn mức lỗ ngày.",
      },
    ],
  },
  {
    slug: "audusd",
    instrumentId: "AUDUSD",
    symbol: "AUD/USD",
    defaultStopLoss: "20",
    metaTitle: "AUD/USD Position Size & Lot Size Calculator",
    metaDescription:
      "Free AUD/USD position size calculator. Instantly compute standard, mini, and micro lots for Australian Dollar forex setups.",
    title: "AUD/USD Position Size Calculator",
    titleVi: "Công Cụ Tính Lot Size AUD/USD",
    subtitle: "Precision lot sizing for AUD/USD during Asian, London, and New York sessions using $10/pip standard lot math.",
    subtitleVi: "Tính khối lượng lệnh AUD/USD chính xác cho phiên Á, Âu và Mỹ theo chuẩn $10/pip.",
    contractSize: "100,000 AUD per 1.00 lot",
    pipDefinition: "0.0001 (4th decimal place)",
    pipValuePerLot: "$10.00 / pip",
    typicalDailyRange: "45 – 75 pips",
    bestSession: "Sydney/Tokyo & New York Sessions",
    bestSessionVi: "Phiên Á (06:00–14:00) & Phiên Mỹ (19:00–23:00 giờ VN)",
    workedExample: "On a $5,000 account risking 1% ($50) with a 20-pip stop loss on AUD/USD: Lot Size = $50 ÷ (20 × $10) = 0.25 standard lots.",
    workedExampleVi: "Trên tài khoản $5,000 rủi ro 1% ($50) với Stop Loss 20 pips trên AUD/USD: Số Lot = $50 ÷ (20 × $10) = 0.25 lot chuẩn.",
    faqs: [
      {
        q: "Is AUD/USD good for Asian session trading?",
        a: "Yes. AUD/USD receives active liquidity during Sydney and Tokyo hours, especially around Australian CPI, employment, and RBA releases.",
        qVi: "AUD/USD có phù hợp giao dịch phiên Á không?",
        aVi: "Có. AUD/USD có thanh khoản ổn định vào phiên Sydney và Tokyo, đặc biệt khi Úc công bố tin CPI, việc làm và lãi suất RBA.",
      },
    ],
  },
  {
    slug: "usdcad",
    instrumentId: "USDCAD",
    symbol: "USD/CAD",
    defaultStopLoss: "20",
    metaTitle: "USD/CAD Position Size & Lot Size Calculator",
    metaDescription:
      "Free USD/CAD lot size calculator with CAD pip value adjustment. Compute exact standard, mini, and micro lots for Loonie setups.",
    title: "USD/CAD Position Size Calculator",
    titleVi: "Công Cụ Tính Lot Size USD/CAD",
    subtitle: "Calculate USD/CAD position sizes with CAD-adjusted pip value for North American session setups.",
    subtitleVi: "Tính khối lượng vào lệnh USD/CAD chuẩn xác theo giá trị pip đồng Đô la Canada (CAD).",
    contractSize: "100,000 USD per 1.00 lot",
    pipDefinition: "0.0001 (4th decimal place)",
    pipValuePerLot: "≈ $7.20 – $7.50 / pip (floats with USD/CAD)",
    typicalDailyRange: "55 – 85 pips",
    bestSession: "New York Session (12:00–17:00 UTC)",
    bestSessionVi: "Phiên Mỹ (19:00–00:00 giờ VN)",
    workedExample: "At $7.30/pip, risking $100 with a 20-pip stop loss on USD/CAD yields $100 ÷ (20 × $7.30) = 0.68 standard lots.",
    workedExampleVi: "Với giá trị pip $7.30, rủi ro $100 và Stop Loss 20 pips trên USD/CAD cho ra $100 ÷ (20 × $7.30) = 0.68 lot chuẩn.",
    faqs: [
      {
        q: "How is USD/CAD pip value calculated?",
        a: "1 standard lot pip equals 10 CAD, so its USD value is $10 ÷ USD/CAD exchange rate (about $7.30 when USD/CAD trades near 1.37).",
        qVi: "Giá trị 1 pip USD/CAD được tính như thế nào?",
        aVi: "1 pip của 1 lot chuẩn bằng 10 CAD, quy ra USD bằng $10 ÷ tỷ giá USD/CAD hiện tại (khoảng $7.30 khi tỷ giá quanh 1.37).",
      },
    ],
  },
  {
    slug: "btcusd",
    instrumentId: "BTCUSD",
    symbol: "BTC/USD",
    defaultStopLoss: "500",
    metaTitle: "BTC/USD (Bitcoin) Lot Size & Position Size Calculator",
    metaDescription:
      "Free Bitcoin (BTC/USD) CFD lot size calculator. Calculate exact BTC position sizing using 1 BTC per lot ($1 per $1 move) for risk-capped crypto trades.",
    title: "BTC/USD (Bitcoin) Lot Size Calculator",
    titleVi: "Công Cụ Tính Lot Size Bitcoin (BTC/USD)",
    subtitle: "Size Bitcoin (BTC/USD) CFD positions cleanly with 1 BTC/lot ($1 per $1 move) math so high crypto volatility stays inside your 1% cap.",
    subtitleVi: "Tính khối lượng vào lệnh Bitcoin (BTC/USD) theo chuẩn 1 BTC/lot giúp kiểm soát rủi ro chặt chẽ khi crypto biến động mạnh.",
    contractSize: "1 BTC per 1.00 lot (standard CFD)",
    pipDefinition: "$1.00 price move = $1.00 / lot",
    pipValuePerLot: "$1.00 per $1 move",
    typicalDailyRange: "$1,500 – $4,000+",
    bestSession: "24/7 (Peak volume during US equity hours)",
    bestSessionVi: "24/7 (Thanh khoản cao nhất vào giờ phiên Mỹ)",
    workedExample: "On a $10,000 account risking 1% ($100) with a $500 stop distance on BTC/USD: Lot Size = $100 ÷ (500 × $1) = 0.20 lots (0.20 BTC).",
    workedExampleVi: "Trên tài khoản $10,000 rủi ro 1% ($100) với khoảng Stop Loss $500 trên BTC/USD: Số Lot = $100 ÷ (500 × $1) = 0.20 lot (0.20 BTC).",
    faqs: [
      {
        q: "Do all brokers use 1 BTC = 1.00 lot?",
        a: "Most CFD brokers quote 1.00 lot = 1 BTC ($1/point), though some use 0.1 BTC or 10 BTC. Always check your broker's contract specification first.",
        qVi: "Có phải mọi sàn đều quy định 1.00 lot = 1 BTC không?",
        aVi: "Đa số sàn CFD quy định 1.00 lot = 1 BTC ($1 mỗi giá), nhưng một vài sàn dùng quy chuẩn khác. Hãy luôn kiểm tra mục Contract Specification trên MT4/MT5 của sàn bạn dùng.",
      },
    ],
  },
  {
    slug: "nas100",
    instrumentId: "NAS100",
    symbol: "NAS100",
    defaultStopLoss: "40",
    metaTitle: "NAS100 (US100 / NASDAQ) Lot Size & Position Size Calculator",
    metaDescription:
      "Free NAS100 / US100 position size calculator for index and prop firm traders. Compute exact lot sizes using $1/point per standard contract.",
    title: "NAS100 (US100) Lot Size Calculator",
    titleVi: "Công Cụ Tính Lot Size Chỉ Số NAS100 (US100)",
    subtitle: "Size NASDAQ 100 (NAS100 / US100) trades accurately for New York equity open volatility and prop firm rules.",
    subtitleVi: "Tính khối lượng vào lệnh chỉ số NASDAQ 100 (NAS100 / US100) chuẩn xác cho giờ mở cửa phiên chứng khoán Mỹ.",
    contractSize: "1 Index Contract ($1.00 per 1.0 point)",
    pipDefinition: "1.0 index point = $1.00 / lot",
    pipValuePerLot: "$1.00 / point",
    typicalDailyRange: "180 – 350 points",
    bestSession: "New York Equity Open (13:30–16:00 UTC)",
    bestSessionVi: "Mở cửa chứng khoán Mỹ (20:30–23:00 giờ VN)",
    workedExample: "On a $10,000 account risking 1% ($100) with a 40-point stop on NAS100: Lot Size = $100 ÷ (40 × $1) = 2.50 lots.",
    workedExampleVi: "Trên tài khoản $10,000 rủi ro 1% ($100) với Stop Loss 40 điểm trên NAS100: Số Lot = $100 ÷ (40 × $1) = 2.50 lots.",
    faqs: [
      {
        q: "How much is 1 point on NAS100?",
        a: "On standard $1-per-point CFD contracts (common on FTMO and most brokers), 1.00 lot moves $1.00 per 1-point change in NAS100. If your broker uses $10/point, divide the result by 10.",
        qVi: "1 điểm trên NAS100 bằng bao nhiêu tiền?",
        aVi: "Ở hợp đồng chuẩn $1/điểm (phổ biến tại FTMO và nhiều sàn), 1.00 lot tương đương $1 cho mỗi 1 điểm biến động. Nếu sàn bạn dùng hợp đồng $10/điểm, hãy chia kết quả cho 10.",
      },
    ],
  },
  {
    slug: "us30",
    instrumentId: "US30",
    symbol: "US30",
    defaultStopLoss: "50",
    metaTitle: "US30 (Dow Jones) Lot Size & Position Size Calculator",
    metaDescription:
      "Free US30 (Dow Jones / DJ30) lot size calculator. Calculate exact position sizes for NY session index trading and prop firm challenges.",
    title: "US30 (Dow Jones) Lot Size Calculator",
    titleVi: "Công Cụ Tính Lot Size Chỉ Số US30 (Dow Jones)",
    subtitle: "Control position risk on US30 / DJ30 index breakouts using $1/point contract math and instant risk warnings.",
    subtitleVi: "Kiểm soát rủi ro chính xác khi giao dịch chỉ số US30 (Dow Jones) với công thức chuẩn $1/điểm.",
    contractSize: "1 Index Contract ($1.00 per 1.0 point)",
    pipDefinition: "1.0 index point = $1.00 / lot",
    pipValuePerLot: "$1.00 / point",
    typicalDailyRange: "250 – 450 points",
    bestSession: "New York Equity Open (13:30–16:00 UTC)",
    bestSessionVi: "Mở cửa chứng khoán Mỹ (20:30–23:00 giờ VN)",
    workedExample: "On a $10,000 account risking 1% ($100) with a 50-point stop loss on US30: Lot Size = $100 ÷ (50 × $1) = 2.00 lots.",
    workedExampleVi: "Trên tài khoản $10,000 rủi ro 1% ($100) với Stop Loss 50 điểm trên US30: Số Lot = $100 ÷ (50 × $1) = 2.00 lots.",
    faqs: [
      {
        q: "Why does US30 require strict position sizing?",
        a: "US30 regularly spikes 80–150 points during the NY open and macro releases. Sizing strictly to 0.5%–1% risk protects both personal and prop firm accounts.",
        qVi: "Vì sao giao dịch US30 bắt buộc phải tính lot chặt chẽ?",
        aVi: "US30 thường giật 80–150 điểm ngay lúc mở cửa phiên Mỹ hoặc ra tin kinh tế. Tính lot chuẩn 0.5%–1% giúp tránh bị trượt vượt giới hạn lỗ ngày.",
      },
    ],
  },
];

export const getPairCalculator = (slug: string) =>
  PAIR_CALCULATORS.find((p) => p.slug === slug.toLowerCase());
