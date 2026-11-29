"use client";

import Link from "next/link";
import { Callout, DataTable, Prose } from "@/components/Prose";
import { DrawdownAsymmetryVisual, LotScaleVisual } from "@/components/GuideVisuals";
import { useLang } from "@/components/LanguageProvider";
import type { FaqItem } from "@/components/Faq";

export default function PositionSizeGuide() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <article className="mt-14 border-t border-[var(--border-subtle)] pt-10">
        <Prose>
          <h2 className="!mt-0">Cách Quản Lý Khối Lượng (Position Sizing) Bảo Vệ Vốn Giao Dịch</h2>
          <p>
            Phần lớn trader dành thời gian tìm điểm vào lệnh hoàn hảo, nhưng yếu tố thực sự quyết định tài khoản sống
            sót hay cháy lại nằm ở: <strong>bạn chấp nhận rủi ro bao nhiêu trên mỗi lệnh</strong>. Tính khối lượng
            (Position Sizing) giúp quy đổi mức rủi ro cố định thành số lot chính xác sao cho nếu chạm Stop Loss, bạn chỉ
            mất đúng một phần nhỏ đã tính trước của tài khoản.
          </p>
          <p>
            Lý do toán học rất rõ ràng: lỗ và lãi không đối xứng. Khi tài khoản bị sụt giảm, phần trăm lợi nhuận cần để
            hòa vốn tăng nhanh hơn nhiều so với phần trăm đã mất. Mất 50% vốn đồng nghĩa bạn phải nhân đôi (+100%) số
            vốn còn lại mới quay về điểm xuất phát.
          </p>
          <DrawdownAsymmetryVisual />
          <DataTable
            head={["Mức sụt giảm (Drawdown)", "Lợi nhuận cần để hòa vốn"]}
            rows={[
              ["10%", "11.1%"],
              ["20%", "25.0%"],
              ["30%", "42.9%"],
              ["50%", "100.0%"],
              ["75%", "300.0%"],
            ]}
          />
          <p>
            Chuỗi thua liên tiếp là quy luật xác suất bình thường của mọi hệ thống, kể cả hệ thống có lợi nhuận. Với
            winrate 50%, xác suất gặp chuỗi ít nhất 6 lệnh thua liên tiếp trong 100 lệnh lên tới ~55%. Ở mức rủi ro 1%
            mỗi lệnh, ngay cả chuỗi 20 lệnh thua liên tiếp vẫn giữ lại hơn 80% tài khoản để bạn có cơ hội phục hồi.
          </p>

          <h2>Công Thức Tính Lot Size Chính Xác (Ví Dụ EUR/USD &amp; Vàng XAU/USD)</h2>
          <Callout title="Công thức chuẩn">
            <p>
              <strong>1. Số tiền rủi ro</strong> = Số dư tài khoản × % Rủi ro
            </p>
            <p className="mt-1">
              <strong>2. Số Lot</strong> = Số tiền rủi ro ÷ (Stop Loss theo pip × Giá trị 1 pip / Standard Lot)
            </p>
          </Callout>
          <h3>Ví dụ 1: EUR/USD</h3>
          <ul>
            <li>Số dư $10,000, rủi ro 1% → $100</li>
            <li>Stop Loss 25 pips, giá trị pip = $10 / standard lot</li>
            <li>
              Khối lượng = $100 ÷ (25 × $10) = <strong>0.40 standard lots</strong>
            </li>
          </ul>
          <h3>Ví dụ 2: Vàng (XAU/USD)</h3>
          <p>
            Với quy chuẩn phổ biến <strong>1 pip Vàng = $0.10 biến động giá (10 points)</strong> và 1 standard lot = 100
            oz, mỗi pip có giá trị $10 / standard lot. Với tài khoản $10,000 rủi ro 1% ($100) và SL cách $5.00 (50
            pips), khối lượng chuẩn là $100 ÷ (50 × $10) = <strong>0.20 standard lots</strong> (20 oz). Xem thêm{" "}
            <Link href="/guides/xauusd-gold-pips-lot-size">hướng dẫn tính pip &amp; lot Vàng chi tiết</Link>.
          </p>

          <h2>Hiểu Rõ Standard, Mini và Micro Lots</h2>
          <LotScaleVisual />
          <DataTable
            head={["Loại Lot", "Khối lượng", "Đơn vị Forex", "Ounce Vàng", "Giá trị 1 pip EUR/USD"]}
            rows={[
              ["Standard", "1.00", "100,000", "100 oz", "$10.00"],
              ["Mini", "0.10", "10,000", "10 oz", "$1.00"],
              ["Micro", "0.01", "1,000", "1 oz", "$0.10"],
            ]}
          />

          <h2>5 Sai Lầm Phổ Biến Khi Tính Lot Trong Kỳ Thi Quỹ Prop Firm</h2>
          <ul>
            <li>
              <strong>Đánh cố định 1 mức lot cho mọi lệnh:</strong> SL 10 pips hay 60 pips đều vào 1.00 lot làm rủi ro
              chênh lệch gấp 6 lần.
            </li>
            <li>
              <strong>Bỏ qua giới hạn lỗ ngày (5%):</strong> Rủi ro 2%/lệnh nghĩa là chỉ 3 lệnh thua trong một phiên đã
              cháy quỹ.
            </li>
            <li>
              <strong>Nhầm giữa Point và Pip trên Vàng (XAU/USD):</strong> Có thể làm rủi ro thực tế phình to gấp 10
              lần.
            </li>
            <li>
              <strong>Gộp lệnh các cặp tương quan cao:</strong> Mua cùng lúc EUR/USD và GBP/USD mỗi lệnh 1% thực chất là
              đặt cược 2% vào đồng USD.
            </li>
            <li>
              <strong>Gồng hoặc gấp thếp (Martingale) để gỡ lỗ:</strong> Đẩy tài khoản vào Drawdown sâu đúng lúc tâm lý
              kém nhất. Xem thêm <Link href="/guides/prop-firm-drawdown-limits">cách quản lý Drawdown quỹ Prop Firm</Link>
              .
            </li>
          </ul>
        </Prose>
      </article>
    );
  }

  return (
    <article className="mt-14 border-t border-[var(--border-subtle)] pt-10">
      <Prose>
        <h2 className="!mt-0">How Position Sizing Protects Your Trading Capital</h2>
        <p>
          Most traders spend their time searching for better entries, yet the variable that decides whether an account
          survives is far less glamorous: <strong>how much you risk on each trade</strong>. Position sizing is the
          process of choosing a trade volume (measured in lots) so that, if your stop loss is hit, you lose a
          predetermined and deliberately small fraction of your account. It converts a vague idea such as &ldquo;I
          will be careful&rdquo; into a precise number you can execute every time.
        </p>
        <p>
          The reason this matters is that losses and gains are not symmetrical. When an account falls, the percentage
          gain required to recover grows faster than the loss itself. A trader who loses half of their capital must
          then double the remaining balance just to get back to where they started.
        </p>
        <DrawdownAsymmetryVisual />
        <DataTable
          head={["Drawdown", "Gain required to recover"]}
          rows={[
            ["10%", "11.1%"],
            ["20%", "25.0%"],
            ["30%", "42.9%"],
            ["50%", "100.0%"],
            ["75%", "300.0%"],
          ]}
        />
        <p>
          Losing streaks are a normal statistical feature of every strategy, even profitable ones. A system that wins
          50% of the time has roughly a 55% chance of producing at least six consecutive losses somewhere within 100
          trades. The table below shows how much of your account a streak would erase at different risk levels, when
          each trade risks a fixed percentage of the current balance.
        </p>
        <DataTable
          head={["Risk per trade", "After 10 losses", "After 20 losses"]}
          rows={[
            ["0.5%", "−4.9%", "−9.5%"],
            ["1%", "−9.6%", "−18.2%"],
            ["2%", "−18.3%", "−33.2%"],
            ["5%", "−40.1%", "−64.2%"],
          ]}
        />
        <p>
          At 1% risk, even an unusually harsh run of 20 losses leaves you with more than 80% of your capital and a
          realistic path back. At 5% risk, the same streak removes nearly two-thirds of the account. Correct position
          sizing does not make a strategy profitable, but it keeps you in the game long enough for a genuine edge to
          play out.
        </p>

        <h2>The Exact Formula Behind Lot Size Calculation (With XAUUSD &amp; EURUSD Examples)</h2>
        <p>Every position size calculation, including the one performed by the calculator above, uses two steps:</p>
        <Callout title="Position size formula">
          <p>
            <strong>1. Risk Amount</strong> = Account Balance × Risk %
          </p>
          <p className="mt-1">
            <strong>2. Lot Size</strong> = Risk Amount ÷ (Stop Loss in pips × Pip Value per standard lot)
          </p>
        </Callout>
        <p>
          The pip value per standard lot is fixed for any pair quoted in US dollars when your account is in USD:
          $10 per pip for EUR/USD, GBP/USD, AUD/USD and NZD/USD. For pairs where USD is the base currency, such as
          USD/JPY, the pip value floats with the exchange rate (approximately $1,000 ÷ the USD/JPY price).
        </p>
        <h3>Example 1: EUR/USD</h3>
        <ul>
          <li>Account balance: $10,000</li>
          <li>Risk: 1% → Risk Amount = $100</li>
          <li>Entry 1.08500, stop loss 1.08250 → 25 pips</li>
          <li>Pip value: $10 per standard lot</li>
        </ul>
        <p>
          Lot Size = $100 ÷ (25 × $10) = <strong>0.40 standard lots</strong>. If the stop is hit, 25 pips × $4 per
          pip = $100, exactly 1% of the account.
        </p>
        <h3>Example 2: XAU/USD (Gold)</h3>
        <p>
          Gold is where most sizing errors happen, because brokers and traders use different vocabulary. With the
          widely used convention that <strong>1 pip = $0.10 price move (10 points)</strong> and one standard lot = 100
          troy ounces, each pip is worth $10 per lot.
        </p>
        <ul>
          <li>Account balance: $10,000</li>
          <li>Risk: 1% → Risk Amount = $100</li>
          <li>Entry 2,350.00, stop loss 2,345.00 → $5.00 move = 50 pips</li>
          <li>Pip value: $10 per standard lot</li>
        </ul>
        <p>
          Lot Size = $100 ÷ (50 × $10) = <strong>0.20 standard lots</strong>. Cross-check: 0.20 lots is 20 ounces,
          and 20 oz × $5.00 = $100. Always confirm the contract size in your platform&rsquo;s symbol specification,
          as a few brokers use non-standard gold contracts. For a deeper walkthrough, read our guide on{" "}
          <Link href="/guides/xauusd-gold-pips-lot-size">calculating gold pips and lot sizes</Link>.
        </p>

        <h2>Understanding Standard, Mini, and Micro Lots</h2>
        <p>
          A &ldquo;lot&rdquo; is a standardised trade volume. Most retail platforms let you trade in increments of 0.01
          lots, so the labels below are simply convenient reference points on a continuous scale.
        </p>
        <LotScaleVisual />
        <DataTable
          head={["Lot type", "Volume", "Forex units", "Gold ounces", "EUR/USD pip value"]}
          rows={[
            ["Standard", "1.00", "100,000", "100 oz", "$10.00"],
            ["Mini", "0.10", "10,000", "10 oz", "$1.00"],
            ["Micro", "0.01", "1,000", "1 oz", "$0.10"],
          ]}
        />
        <p>
          When the calculator returns 0.40 standard lots, that is the same exposure as 4 mini lots or 40 micro lots.
          If the exact result has more decimals than your broker accepts, <strong>round down</strong> to the nearest
          permitted increment so that you never risk more than intended.
        </p>

        <h2>5 Common Position Sizing Mistakes in Prop Firm Challenges</h2>
        <p>
          Proprietary trading firm evaluations commonly enforce a maximum daily loss (often around 5%) and a maximum
          overall loss (often around 10%). These hard limits make sizing errors far more costly than on a personal
          account, because a single breach ends the challenge.
        </p>
        <h3>1. Using a fixed lot size for every trade</h3>
        <p>
          Trading 1.00 lot whether your stop is 10 pips or 60 pips means your risk varies six-fold from trade to trade.
          Size from the stop distance, not the other way round.
        </p>
        <h3>2. Ignoring the daily loss limit</h3>
        <p>
          Risking 2% per trade feels modest, but three consecutive losses in one session equals 6% and breaches a 5%
          daily limit. Work backwards: decide how many losses you can absorb in a day, then divide.
        </p>
        <h3>3. Misreading pip values on gold, indices and JPY pairs</h3>
        <p>
          Confusing points with pips on XAU/USD inflates real risk by a factor of ten. Spreads and commissions also
          widen effective risk, especially on tight stops.
        </p>
        <h3>4. Stacking correlated positions</h3>
        <ul>
          <li>Buying EUR/USD and GBP/USD together at 1% each is close to a single 2% bet on the US dollar.</li>
          <li>Treat highly correlated trades as one position and split the risk between them.</li>
        </ul>
        <h3>5. Increasing size to recover losses</h3>
        <p>
          Doubling volume after a losing trade, sometimes called a martingale approach, accelerates drawdown exactly
          when your decision-making is under the most pressure. Keep the percentage constant; let the balance do the
          adjusting. Our article on{" "}
          <Link href="/guides/prop-firm-drawdown-limits">managing prop firm drawdown limits</Link> covers daily loss
          budgeting in detail.
        </p>
      </Prose>
    </article>
  );
}

export const positionSizeFaq: FaqItem[] = [
  {
    q: "Is the PipVault position size calculator free to use?",
    a: "Yes. All PipVault calculators are completely free, require no registration and have no usage limits.",
  },
  {
    q: "Does PipVault store my account balance or trading data?",
    a: "No. Every calculation runs locally in your web browser using JavaScript. The balance, risk percentage and stop loss values you enter are never sent to, processed on, or stored on any server. Closing or refreshing the page clears them.",
  },
  {
    q: "How many pips is a $1 move on gold (XAU/USD)?",
    a: "Using the common convention where 1 pip equals a $0.10 price move, a $1.00 move on gold equals 10 pips (100 points). Some brokers define pips differently, so always check your platform's contract specification.",
  },
  {
    q: "Why is the pip value for USD/JPY different from EUR/USD?",
    a: "For pairs quoted in US dollars (like EUR/USD), one pip on a standard lot is always worth $10. For USD/JPY and GBP/JPY, the pip is measured in yen and must be converted to dollars at the current USD/JPY rate, so its dollar value changes. Use the custom pip value field to enter the figure shown by your broker.",
  },
  {
    q: "What risk percentage should I use per trade?",
    a: "PipVault does not provide personal financial advice. As an educational reference, many professional and prop firm traders cap risk at 0.5% to 1% per trade, and rarely above 2%, so that ordinary losing streaks do not cause large drawdowns.",
  },
  {
    q: "Should I round the lot size up or down?",
    a: "Round down to the nearest increment your broker allows (usually 0.01 lots). Rounding up means a stop-out would cost slightly more than your intended risk.",
  },
];

export const positionSizeFaqVi: FaqItem[] = [
  {
    q: "Công cụ tính Lot Size của PipVault có miễn phí không?",
    a: "Có. Toàn bộ các công cụ tính toán cơ bản trên PipVault đều miễn phí 100%, không cần đăng nhập và không giới hạn số lần sử dụng.",
  },
  {
    q: "PipVault có lưu số dư tài khoản hay dữ liệu giao dịch của tôi không?",
    a: "Không. Mọi phép tính đều chạy trực tiếp trên trình duyệt của bạn. Số dư, % rủi ro và Stop Loss bạn nhập không bao giờ bị gửi lên máy chủ của bên thứ ba.",
  },
  {
    q: "Biến động $1 trên Vàng (XAU/USD) bằng bao nhiêu pip?",
    a: "Theo quy chuẩn phổ biến 1 pip = $0.10, mức biến động $1.00 trên Vàng tương đương 10 pips (100 points). Một số sàn có quy chuẩn hợp đồng khác nên bạn luôn nên kiểm tra thông số Symbol trên MT4/MT5.",
  },
  {
    q: "Tại sao giá trị pip của USD/JPY khác với EUR/USD?",
    a: "Với EUR/USD, 1 pip trên 1 standard lot luôn cố định $10. Với USD/JPY và GBP/JPY, pip tính theo đồng Yên nên phải quy đổi sang USD theo tỷ giá hiện tại. Bạn có thể bấm nút Live FX để tự động lấy giá trị pip mới nhất.",
  },
  {
    q: "Nên đặt rủi ro bao nhiêu % trên mỗi lệnh?",
    a: "PipVault không đưa ra lời khuyên đầu tư cá nhân. Theo kinh nghiệm quản lý vốn phổ biến, nhiều trader chuyên nghiệp và thi quỹ Prop Firm giới hạn rủi ro từ 0.5% đến 1% mỗi lệnh (hiếm khi quá 2%).",
  },
  {
    q: "Nên làm tròn số Lot lên hay xuống?",
    a: "Luôn làm tròn xuống theo bước lot nhỏ nhất của sàn (thường là 0.01 lot) để đảm bảo khi chạm Stop Loss bạn không bao giờ lỗ vượt quá số tiền dự tính.",
  },
];
