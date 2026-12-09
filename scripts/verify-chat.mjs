import { matchTopic } from "../src/components/legal-knowledge.ts";
import { answerLegalQuestion } from "../src/components/legal-chat.ts";

const cases = [
  ["Tôi bị ngã xe trên đường đi làm, chủ không cho nghỉ phép", "commuting"],
  ["上班途中出車禍算職災嗎？", "commuting"],
  ["Chủ sử dụng lao động giữ hộ chiếu và thẻ cư trú của tôi", "documents"],
  ["雇主扣留我的護照和居留證怎麼辦", "documents"],
  ["Tôi tăng ca quá 20 tiếng mỗi tuần mà bị trừ lương", "overtime"],
  ["這個月加班超過 20 小時，雇主卻扣薪", "overtime"],
  ["Tôi muốn xin việc tại Đài Loan, cần thủ tục gì?", "general"],
  ["Hello, can you help me with my salary contract question about pay dates?", "general"],
];

let pass = 0;
for (const [msg, expected] of cases) {
  const got = matchTopic(msg);
  const ok = got === expected;
  if (ok) pass++;
  console.log(`${ok ? "PASS" : "FAIL"} [${got}] ${msg}`);
}
const ans = answerLegalQuestion("雇主扣留我的護照和居留證怎麼辦", "zh");
console.log("citation:", ans.citation.zh, ans.citation.article.zh);
const ansVi = answerLegalQuestion("Tôi bị ngã xe đi làm", "vi");
console.log("citation vi:", ansVi.citation.vi);
const gen = answerLegalQuestion("Tôi muốn hỏi về thuế thu nhập", "vi");
console.log("general has citation:", gen.citation === null);
console.log(`${pass}/${cases.length} topic matches passed`);
