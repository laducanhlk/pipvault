"use client";

import Link from "next/link";
import { Callout, DataTable } from "@/components/Prose";
import { GoldPipVisual } from "@/components/GuideVisuals";
import { useLang } from "@/components/LanguageProvider";

export default function GoldPips() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <>
        <p>
          Vàng (XAU/USD) là sản phẩm được giao dịch sôi động nhất nhưng cũng là nơi trader hay tính sai khối lượng nhất
          — không phải vì toán học khó, mà vì nhầm lẫn giữa <strong>Pip</strong> và <strong>Point</strong> khiến rủi ro
          thực tế bị nhân 10 lần.
        </p>

        <h2>Quy Chuẩn Hợp Đồng Vàng Trên MT4 / MT5</h2>
        <ul>
          <li>
            <strong>Kích thước 1 Standard Lot:</strong> 100 troy ounces Vàng.
          </li>
          <li>
            <strong>Bước giá nhỏ nhất (1 Point):</strong> $0.01 (số thập phân thứ 2, ví dụ <code>2,350.45</code>).
          </li>
          <li>
            Vì 1 lot = 100 oz, mỗi biến động <strong>$1.00</strong> làm thay đổi P&amp;L đúng <strong>$100</strong>.
          </li>
        </ul>

        <h2>Phân Biệt Pip và Point Trên Vàng</h2>
        <p>
          Theo quy chuẩn phổ biến trên PipVault: <strong>1 Pip = $0.10 biến động giá = 10 Points</strong>.
        </p>
        <GoldPipVisual />
        <Callout title="Quy tắc nhớ nhanh cho Vàng">
          Với hợp đồng 100 oz: <strong>1 pip ($0.10) = $10 / standard lot</strong>, $1 / mini lot (0.10) và $0.10 /
          micro lot (0.01).
        </Callout>

        <h2>4 Bước Tính Lot Size Vàng Không Bao Giờ Sai</h2>
        <ol>
          <li>
            <strong>Xác định tiền rủi ro:</strong> Số dư × % Rủi ro.
          </li>
          <li>
            <strong>Đo khoảng cách SL theo USD:</strong> |Giá vào − Giá Stop Loss|.
          </li>
          <li>
            <strong>Đổi sang Pip:</strong> Khoảng cách USD ÷ 0.10.
          </li>
          <li>
            <strong>Tính Lot:</strong> Tiền rủi ro ÷ (Số Pip × $10), sau đó làm tròn <em>xuống</em>.
          </li>
        </ol>
        <h3>Ví dụ thực tế: Tài khoản quỹ $25,000</h3>
        <ul>
          <li>Rủi ro 0.5% → $125</li>
          <li>Bán tại 2,361.50, SL 2,364.50 → khoảng cách $3.00 = 30 pips (300 points)</li>
          <li>$125 ÷ (30 × $10) = 0.4167 → làm tròn xuống <strong>0.41 lots</strong> (41 oz × $3 = $123 rủi ro).</li>
        </ul>
        <p>
          Hãy chọn <strong>XAU/USD - Gold</strong> trong <Link href="/">Công cụ tính Lot Size</Link> để tính ngay cho
          lệnh tiếp theo của bạn.
        </p>
      </>
    );
  }

  return (
    <>
      <p>
        Gold is one of the most actively traded instruments among retail traders, yet it is also the source of more
        position sizing errors than almost any other market. The problem is not complicated maths; it is inconsistent
        vocabulary. Brokers, platforms and educators use the words &ldquo;pip&rdquo; and &ldquo;point&rdquo; in
        different ways, and a misunderstanding can make a trade ten times larger than intended. This guide establishes
        clear definitions and shows you how to size XAU/USD positions accurately.
      </p>

      <h2>The Building Blocks: Contract Size and Price Precision</h2>
      <p>
        On most forex and CFD platforms, including MetaTrader 4 and 5, gold is quoted against the US dollar with two
        decimal places, for example <code>2,350.45</code>. Two specifications matter for sizing:
      </p>
      <ul>
        <li>
          <strong>Contract size:</strong> one standard lot of XAU/USD is typically 100 troy ounces.
        </li>
        <li>
          <strong>Minimum price increment:</strong> the smallest quoted change is $0.01, usually called a{" "}
          <em>point</em>.
        </li>
      </ul>
      <p>
        Because the position is 100 ounces, every $1.00 change in the gold price changes the value of one standard lot
        by $100.
      </p>

      <h2>Pips vs. Points on Gold</h2>
      <p>
        The most widely used convention, and the one PipVault uses, defines <strong>1 pip as a $0.10 price move</strong>
        , which equals 10 points. Under this definition:
      </p>
      <GoldPipVisual />
      <DataTable
        head={["Price move", "Points", "Pips", "Value per standard lot"]}
        rows={[
          ["$0.01", "1", "0.1", "$1"],
          ["$0.10", "10", "1", "$10"],
          ["$1.00", "100", "10", "$100"],
          ["$10.00", "1,000", "100", "$1,000"],
        ]}
      />
      <p>
        Some traders and signal providers instead call a full $1.00 move a &ldquo;pip&rdquo;. Neither convention is
        wrong, but mixing them is dangerous. If a signal says &ldquo;stop loss 30 pips&rdquo; and the author means $30,
        while you read it as $3, your real risk is ten times what you calculated. Whenever you see a pip figure for
        gold, convert it into a dollar price distance before doing anything else.
      </p>
      <Callout title="Gold pip value rule">
        With a 100-ounce contract, <strong>1 pip ($0.10) = $10 per standard lot</strong>, $1 per mini lot (0.10) and
        $0.10 per micro lot (0.01).
      </Callout>

      <h2>Step-by-Step: Calculating Gold Lot Size</h2>
      <p>Follow these four steps for every gold trade:</p>
      <ol>
        <li>
          <strong>Define your risk amount:</strong> Account Balance × Risk %.
        </li>
        <li>
          <strong>Measure the stop distance in dollars:</strong> |Entry − Stop Loss|.
        </li>
        <li>
          <strong>Convert to pips:</strong> Dollar distance ÷ 0.10.
        </li>
        <li>
          <strong>Calculate lots:</strong> Risk Amount ÷ (Pips × $10), then round <em>down</em> to your broker&rsquo;s
          lot step.
        </li>
      </ol>

      <h3>Worked Example 1: Small Account</h3>
      <ul>
        <li>Balance $5,000, risk 1% → $50</li>
        <li>Buy at 2,342.00, stop at 2,334.00 → $8.00 distance</li>
        <li>$8.00 ÷ 0.10 = 80 pips</li>
        <li>$50 ÷ (80 × $10) = 0.0625 → round down to <strong>0.06 lots</strong></li>
      </ul>
      <p>
        Verification: 0.06 lots is 6 ounces, and 6 × $8.00 = $48 of risk, just under the $50 limit.
      </p>

      <h3>Worked Example 2: Prop Firm Account</h3>
      <ul>
        <li>Balance $25,000, risk 0.5% → $125</li>
        <li>Sell at 2,361.50, stop at 2,364.50 → $3.00 distance (300 points)</li>
        <li>$3.00 ÷ 0.10 = 30 pips</li>
        <li>$125 ÷ (30 × $10) = 0.4167 → round down to <strong>0.41 lots</strong></li>
      </ul>
      <p>Verification: 41 ounces × $3.00 = $123 at risk.</p>

      <h2>Quick Reference: Value of Gold Moves by Lot Size</h2>
      <DataTable
        head={["Lot size", "Ounces", "Per point ($0.01)", "Per pip ($0.10)", "Per $1.00 move"]}
        rows={[
          ["1.00", "100", "$1.00", "$10.00", "$100"],
          ["0.50", "50", "$0.50", "$5.00", "$50"],
          ["0.10", "10", "$0.10", "$1.00", "$10"],
          ["0.01", "1", "$0.01", "$0.10", "$1"],
        ]}
      />

      <h2>Common Gold Sizing Pitfalls</h2>
      <ul>
        <li>
          <strong>Assuming every broker uses 100 oz:</strong> most do, but always check the &ldquo;contract size&rdquo;
          field in your platform&rsquo;s symbol specification.
        </li>
        <li>
          <strong>Ignoring the spread:</strong> gold spreads can widen sharply around news events and at the daily
          rollover. Add the typical spread to your stop distance when sizing tight trades.
        </li>
        <li>
          <strong>Stops that are too tight for gold&rsquo;s volatility:</strong> a stop of a dollar or two can be hit by
          ordinary noise. A wider stop with a correspondingly smaller lot size keeps risk identical while giving the
          trade room.
        </li>
        <li>
          <strong>Non-USD accounts:</strong> gold P&amp;L is in US dollars. If your account is in EUR or GBP, convert
          your risk amount at the current exchange rate, which PipVault&rsquo;s calculator handles for you.
        </li>
      </ul>

      <h2>Summary</h2>
      <p>
        Accurate gold sizing comes down to one habit: translate every stop into a dollar price distance, then apply the
        $10-per-pip-per-lot rule. Once that is automatic, gold becomes as predictable to size as EUR/USD. Select
        &ldquo;XAU/USD - Gold&rdquo; in the <Link href="/">position size calculator</Link> to check your numbers, and
        read <Link href="/guides/one-percent-risk-rule">The 1% Risk Rule</Link> to choose an appropriate risk level.
      </p>
    </>
  );
}
