import { matchTopic } from "../src/components/legal-knowledge.ts";
import { answerLegalQuestion } from "../src/components/legal-chat.ts";

const cases: [string, string][] = [
  // Work permit + 20-hour student cap
  ["Sinh viên quốc tế đi làm thêm mỗi tuần được bao nhiêu giờ? Cần giấy phép không?", "permit"],
  ["國際學生打工需要申請工作證嗎？", "permit"],
  // Overtime
  ["Tôi tăng ca mỗi tuần 25 tiếng, tiền giờ công tính thế nào?", "overtime"],
  ["這個月加班超過 46 小時，雇主卻不給加班費", "overtime"],
  // Wage deductions / minimum wage / delayed salary
  ["Chủ nợ lương 2 tháng rồi trừ lương tùy tiện", "wage"],
  ["公司欠薪兩個月，可以申請墊償嗎？", "wage"],
  // Leave types
  ["Nghỉ ốm bị trừ lương gấp đôi, có đúng luật không?", "leave"],
  ["工作滿一年可以請幾天特休？", "leave"],
  // Resignation / liquidated damages
  ["Nghỉ việc sớm bị phạt một tháng lương, có hợp lý không?", "resignation"],
  ["老闆說提前離職要賠訓練費十萬，合法嗎？", "resignation"],
  // Accidents
  ["Tôi bị ngã xe trên đường đi làm, chủ không cho nghỉ phép", "accident"],
  ["上班途中出車禍算職災嗎？", "accident"],
  // Document retention
  ["Chủ giữ hộ chiếu và thẻ cư trú của tôi, phải làm sao?", "documents"],
  ["雇主扣留我的護照和居留證怎麼辦", "documents"],
  // ARC / health insurance
  ["Sau tốt nghiệp muốn ở Đài Loan tìm việc, gia hạn cư trú thế nào?", "arc"],
  ["畢業後想留台找工作，居留證怎麼延期？健保怎麼投保？", "arc"],
  // Unmatched → tailored general answer, not passport retention
  ["Tôi muốn hỏi về thuế thu nhập cá nhân", "general"],
  ["Hello, how do I open a bank account in Taiwan?", "general"],
];

let pass = 0;
for (const [msg, expected] of cases) {
  const got = matchTopic(msg);
  const ok = got === expected;
  if (ok) pass++;
  console.log(`${ok ? "PASS" : "FAIL"} [${got}] ${msg}`);
}

// Escalation guidance appears on dispute-prone topics
const escZh = answerLegalQuestion("雇主扣留我的護照和居留證怎麼辦", "zh");
console.log(
  escZh.text.includes("1955") && !escZh.text.includes("1995")
    ? "PASS 1955 escalation zh"
    : "FAIL 1955 escalation zh"
);
const escVi = answerLegalQuestion("Chủ nợ lương 2 tháng rồi trừ lương tùy tiện", "vi");
console.log(
  escVi.text.includes("1955") && !escVi.text.includes("1995")
    ? "PASS 1955 escalation vi"
    : "FAIL 1955 escalation vi"
);

// Matching citations
const doc = answerLegalQuestion("雇主扣留我的護照和居留證怎麼辦", "zh");
console.log(
  doc.citation?.zh === "就業服務法" && doc.citation?.article?.zh === "第 5 條"
    ? "PASS citation documents"
    : `FAIL citation documents (${JSON.stringify(doc.citation)})`
);
const acc = answerLegalQuestion("上班途中出車禍算職災嗎？", "zh");
console.log(
  acc.citation?.zh === "勞工職業災害保險及保護法"
    ? "PASS citation accident"
    : `FAIL citation accident (${JSON.stringify(acc.citation)})`
);
const per = answerLegalQuestion("Sinh viên quốc tế đi làm thêm cần giấy phép không?", "vi");
console.log(
  per.citation?.zh === "就業服務法"
    ? "PASS citation permit"
    : `FAIL citation permit (${JSON.stringify(per.citation)})`
);

// Fallback tailored to topic, never unrelated passport answer
const tax = answerLegalQuestion("Tôi muốn hỏi về thuế thu nhập cá nhân", "vi");
console.log(
  tax.citation === null &&
    !/hộ chiếu|thẻ cư trú|護照/.test(tax.text)
    ? "PASS fallback unrelated question"
    : "FAIL fallback unrelated question"
);
// Fallback with labor wording cites the Labor Standards Act
const fired = answerLegalQuestion("老闆要把我調到別的縣市，我可以拒絕嗎？", "zh");
console.log(
  fired.citation?.zh === "勞動基準法"
    ? "PASS fallback labor act citation"
    : `FAIL fallback labor act citation (${JSON.stringify(fired.citation)})`
);

console.log(`\n${pass}/${cases.length} topic matches passed`);
