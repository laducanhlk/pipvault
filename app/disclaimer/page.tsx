import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import BilingualBlock from "@/components/BilingualBlock";
import { Callout } from "@/components/Prose";
import { LAST_UPDATED, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Financial & Investment Risk Disclaimer",
  description:
    "PipVault provides mathematical trading calculators and educational content only. It is not financial, investment or trading advice. Read our full risk disclaimer.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Financial & Investment Risk Disclaimer"
      titleVi="Tuyên Bố Miễn Trừ Trách Nhiệm Rủi Ro Tài Chính"
      intro="Please read this disclaimer carefully before using any PipVault calculator or educational content."
      introVi="Vui lòng đọc kỹ tuyên bố miễn trừ trách nhiệm này trước khi sử dụng các công cụ và tài liệu trên PipVault."
      updated={LAST_UPDATED}
    >
      <BilingualBlock
        en={
          <>
            <Callout title="Summary">
              PipVault provides mathematical calculation tools and educational content for{" "}
              <strong>educational and informational purposes only</strong>. Nothing on this website constitutes
              financial, investment, trading, tax or legal advice.
            </Callout>
            <h2>1. No Financial Advice &amp; Non-Brokerage Notice</h2>
            <p>
              PipVault is an independent software utility providing purely mathematical calculation tools and general
              educational briefings. PipVault is <strong>not</strong> a forex broker, trading exchange, introducing
              broker (IB), fund manager, or licensed financial adviser. We do <strong>not</strong> accept trading
              deposits, execute orders, provide buy/sell signals, manage accounts, or solicit foreign exchange trading.
              All instrument examples (EUR/USD, XAU/USD, BTC/USD) and evaluation scenarios are illustrative only.
            </p>
            <h2>2. High Risk Warning</h2>
            <p>
              Trading forex, CFDs, gold and cryptocurrencies on margin carries a{" "}
              <strong>high level of risk and may not be suitable for all investors</strong>. Never trade with money you
              cannot afford to lose.
            </p>
            <h2>3. Accuracy &amp; No Affiliation</h2>
            <p>
              Pip values, contract sizes and spreads vary by broker. Always verify position sizes on your trading
              platform before executing. PipVault is independent and not affiliated with FTMO or any broker. Contact{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or visit <Link href="/contact">Contact</Link>.
            </p>
          </>
        }
        vi={
          <>
            <Callout title="Tóm tắt quan trọng">
              PipVault chỉ cung cấp các công cụ tính toán toán học và nội dung phục vụ{" "}
              <strong>mục đích giáo dục và tham khảo thông tin</strong>. Không có bất kỳ nội dung nào trên website này
              là lời khuyên đầu tư, tư vấn tài chính, tín hiệu giao dịch hay khuyến nghị mua/bán.
            </Callout>
            <h2>1. Không Tư Vấn Tài Chính &amp; Không Môi Giới Ngoại Hối</h2>
            <p>
              PipVault là phần mềm tiện ích độc lập chỉ cung cấp công cụ tính toán toán học và tài liệu giáo dục quản lý
              rủi ro. PipVault <strong>không phải</strong> sàn giao dịch, <strong>không phải</strong> đơn vị môi giới
              ngoại hối (IB), không nhận tiền nạp hay ủy thác đầu tư, không cung cấp tín hiệu mua/bán, không tư vấn đầu
              tư tài chính và không lôi kéo tham gia giao dịch ngoại hối trái quy định pháp luật Việt Nam. Mọi ví dụ về
              EUR/USD, XAU/USD, BTC/USD hay bài toán quản lý vốn chỉ mang tính minh họa học thuật. Người dùng tự chịu
              trách nhiệm tuân thủ đầy đủ quy định pháp luật tại quốc gia cư trú.
            </p>
            <h2>2. Cảnh Báo Rủi Ro Cao</h2>
            <p>
              Giao dịch Forex, Vàng, CFD và tiền mã hóa sử dụng đòn bẩy có{" "}
              <strong>mức độ rủi ro rất cao và không phù hợp với tất cả mọi người</strong>. Bạn có thể mất một phần hoặc
              toàn bộ vốn đầu tư. Không bao giờ giao dịch bằng số tiền bạn không thể chấp nhận mất.
            </p>
            <h2>3. Tính Chính Xác &amp; Không Liên Kết Sàn</h2>
            <p>
              Giá trị pip, kích thước hợp đồng và spread thay đổi tùy từng sàn. Luôn đối chiếu lại khối lượng trên nền
              tảng giao dịch trước khi vào lệnh. PipVault hoạt động độc lập, không liên kết với FTMO hay bất kỳ sàn nào.
              Mọi thắc mắc vui lòng gửi về <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> hoặc trang{" "}
              <Link href="/contact">Liên Hệ</Link>.
            </p>
          </>
        }
      />
    </LegalPage>
  );
}
