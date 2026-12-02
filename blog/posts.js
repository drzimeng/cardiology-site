/* ============================================================
   博客文章数据（唯一内容源 · 内容与展示分离）
   - 新增文章：在 md/ 目录按 front-matter 格式新建 .md 后
     运行 tools/build_posts.py 重新生成本文件；
     或直接在本数组末尾按同样结构追加一条（body 为 Markdown）。
   - 排序规则：按 date 倒序，同日按数组中顺序。
   ============================================================ */
window.POSTS = [
  {
    slug: "hypertension-grading",
    title: "高血压分级管理：从诊断标准到目标值",
    date: "2026-10-16",
    tags: ["高血压", "诊疗规范"],
    author: "孟自力",
    summary: "血压高到什么程度算几级？光看数字不够，还要看危险分层。一文讲清高血压的分级标准、危险分层、治疗目标与随访要点。",
    body: `## 一、高血压的诊断标准

在未使用降压药物的情况下，非同日 3 次测量诊室血压，收缩压 ≥140 mmHg 和（或）舒张压 ≥90 mmHg，即可诊断为高血压。家庭自测血压的诊断阈值为 ≥135/85 mmHg。

> <strong>提示：</strong> 一次测量升高不能确诊，也无需过度紧张——情绪、运动、咖啡因都会造成暂时性升高。

## 二、血压分级（诊室标准）

| 分级       | 收缩压（mmHg） | 舒张压（mmHg）   |
| -------- | --------- | ----------- |
| 正常血压     | <120      | 且 <80       |
| 正常高值     | 120–139   | 和（或）80–89   |
| 1 级（轻度）  | 140–159   | 和（或）90–99   |
| 2 级（中度）  | 160–179   | 和（或）100–109 |
| 3 级（重度）  | ≥180      | 和（或）≥110    |
| 单纯收缩期高血压 | ≥140      | 且 <90       |

分级由较高的那一侧定级——例如 150/105 mmHg 属于 2 级。

## 三、危险分层：比"数字"更重要

同样的血压，风险可以完全不同。临床分层综合三方面：

- <strong>心血管危险因素</strong>：年龄、吸烟、血脂异常、糖尿病、肥胖、早发心血管病家族史等；
- <strong>靶器官损害</strong>：左心室肥厚、颈动脉斑块、eGFR 降低、蛋白尿等；
- <strong>临床合并症</strong>：冠心病、卒中/短暂性脑缺血、心力衰竭、慢性肾病、糖尿病、外周动脉疾病等。

| 危险分层 | 含义                              |
| ---- | ------------------------------- |
| 低危   | 1 级高血压，无其他危险因素                  |
| 中危   | 1 级伴 1–2 个危险因素，或 2 级伴少数危险因素     |
| 高危   | 3 级，或 1–2 级伴 ≥3 个危险因素/靶器官损害/糖尿病 |
| 很高危  | 任一级别合并临床合并症，或 3 级伴 ≥1 个危险因素     |

## 四、治疗目标与手段

- <strong>一般人群</strong>：<140/90 mmHg，能耐受者可进一步降低；
- <strong>合并糖尿病、慢性肾病、冠心病等高危人群</strong>：多数建议 <130/80 mmHg（需个体化，由医生把握）；
- <strong>老年患者</strong>：目标适当放宽、降压宜缓，避免过快过低。

治疗采用"生活方式 + 药物"双轨：

1. <strong>生活方式是地基</strong>：限盐（<5 克/天）、控制体重、规律运动、戒烟限酒、均衡饮食、管理情绪与睡眠；
2. <strong>药物治疗</strong>：常用五类——CCB、ACEI、ARB、噻嗪类利尿剂、β 受体阻滞剂，可单药起始或小剂量联合；
3. <strong>优先联合治疗</strong>：多数 2 级及以上患者，起始即小剂量联合用药，降压效果更好、副作用更少；
4. <strong>长效制剂优先</strong>：优先选择 24 小时平稳降压的长效药物，提高依从性、减少晨峰血压波动。

## 五、随访与记录

确诊后应规律随访，评估血压达标、药物副作用与靶器官变化。一份简明的随访记录可以这样维护：

\`\`\`
日期：2026-10-16
诊室血压：146/92 mmHg（右上肢，坐位，休息 5 分钟后）
用药：氨氯地平 5 mg qd
心率：72 次/分
评估：1 级高血压，未达标（目标 <140/90）
计划：4 周后复查；已嘱限盐、减重，家庭自测血压每日 2 次并记录
\`\`\`

## 六、常见误区

- <strong>没症状就不用管</strong>：高血压大多无症状，损害却在持续；
- <strong>血压正常就停药</strong>：降压药是"控制"不是"治愈"，擅自停药容易反弹；
- <strong>越降越快越好</strong>：除高血压急症外，应平稳、缓慢降压；
- <strong>只信偏方不信药</strong>：任何"降压食物/保健品"都不能替代规范治疗。

> <strong>医学提示：</strong> 本文为健康科普，血压分级与用药需由医生结合完整评估确定。若血压 ≥180/120 mmHg 并伴头痛、胸闷、视物模糊等症状，请立即就医。`
  },

  {
    slug: "cad-clinical-pathway",
    title: "冠心病诊疗路径：从胸痛到血运重建",
    date: "2026-10-16",
    tags: ["冠心病", "临床路径"],
    author: "孟自力",
    summary: "胸痛之后医生脑子里想什么？沿着\"识别—评估—分型—治疗—二级预防\"五步，看清冠心病的完整诊疗路径与关键时间节点。",
    body: `## 一、从"胸痛"开始

冠心病的典型表现是胸骨后压迫感、憋闷或疼痛，可放射至左肩、下颌、背部，活动或情绪激动时诱发，休息可缓解。但表现常常不典型——女性、老年和糖尿病患者可能仅表现为气短、上腹不适、乏力，甚至无症状（无症状心肌缺血）。

## 二、诊断路径：先排"致命"，再看"冠心病"

![急性胸痛评估路径示意图](img/cad-pathway.svg)

急性胸痛的第一课不是"是不是冠心病"，而是"有没有致命性疾病"。除急性冠脉综合征外，主动脉夹层、肺栓塞、张力性气胸同样可以在几分钟内危及生命，需优先甄别。

## 三、常用检查及用途

| 检查 | 主要用途 | 备注 |
| --- | --- | --- |
| 心电图 | 捕捉心肌缺血/梗死图形 | 发作时做意义更大，正常不能排除 |
| 心肌损伤标志物（肌钙蛋白） | 判断心肌坏死 | 需动态观察（如 0–1–3 小时） |
| 冠脉 CTA | 无创显示冠脉狭窄 | 适合中低危、钙化不重者的筛查 |
| 运动负荷试验 | 评估负荷下心肌缺血 | 心率能达到目标者适用 |
| 冠脉造影 | 诊断"金标准"，可同期介入 | 有创检查，用于高危或拟血运重建者 |
| 心脏超声 | 评估室壁运动与心功能 | 看"缺血造成的后果" |

## 四、两种临床分型

- <strong>慢性冠脉综合征（CCS）</strong>：稳定劳力性心绞痛、缺血性心肌病、血运重建后等，以优化药物 + 危险因素管理为主；
- <strong>急性冠脉综合征（ACS）</strong>：包括不稳定型心绞痛、非 ST 段抬高型心肌梗死（NSTEMI）与 ST 段抬高型心肌梗死（STEMI），需要紧急评估与血运重建决策。

## 五、治疗的三条主线

1. <strong>药物治疗（基石）</strong>：抗血小板（阿司匹林 ± P2Y12 受体拮抗剂）、调脂稳定斑块（他汀，必要时联合依折麦布或 PCSK9 抑制剂）、抗缺血（β 阻滞剂、硝酸酯类、CCB）及危险因素控制（血压、血糖、戒烟）；
2. <strong>经皮冠状动脉介入治疗（PCI）</strong>：即支架植入，ACS 高危、大面积缺血、药物难以控制者优先考虑；
3. <strong>冠状动脉旁路移植术（CABG）</strong>：复杂多支病变、左主干病变、合并糖尿病的多支病变者的重要选择。

STEMI 的处理强调"时间就是心肌"，关键时间节点大致如下：

\`\`\`
发病至首次医疗接触（FMC）：越短越好，立即拨打 120
FMC 至心电图（ECG）：≤10 分钟
FMC 至球囊扩张（具备 PCI 条件）：目标 ≤90 分钟
溶栓（不具备 PCI 条件）：FMC 至给药 ≤30 分钟，溶栓后 24 小时内建议转运造影
\`\`\`

## 六、二级预防：支架不是终点

血运重建解决的是"管道"问题，产生斑块的体质仍在。术后需长期坚持：

- 规范用药——抗血小板疗程由支架类型与病情决定，不可自行停药；
- 血脂、血压、血糖达标；
- 心脏康复——运动处方 + 饮食 + 心理 + 戒烟；
- 定期复查，与主治医生保持固定随访。

> <strong>医学提示：</strong> 突发持续胸痛超过 15–20 分钟不缓解，尤其伴大汗、濒死感、放射痛时，立即停止活动、拨打 120，切勿自行驾车就医。`
  },

  {
    slug: "arrhythmia-classification",
    title: "心律失常分类与处理：心率快慢与\"从哪来\"",
    date: "2026-10-16",
    tags: ["心律失常", "诊疗规范"],
    author: "孟自力",
    summary: "看心律失常，先问两个问题：心率快还是慢？激动从哪来？一篇讲清分类框架、处理阶梯与必须立即就医的危险信号。",
    body: `## 一、先弄清两个问题

面对心律失常，医生先问两个问题：<strong>心率快还是慢？激动从哪来？</strong> 前者决定紧急程度，后者提示病灶位置与治疗策略。

## 二、按心率快慢分类

| 大类 | 常见类型 | 简要说明 |
| --- | --- | --- |
| 心动过速 | 窦性心动过速 | 多为生理或代偿反应 |
| | 房性早搏、房性心动过速 | 起源于心房 |
| | 心房颤动（房颤） | 最常见，脑卒中风险的重要来源 |
| | 心房扑动 | 常与房颤并存 |
| | 阵发性室上速 | 突发突止，多位于房室交界区 |
| | 室性早搏、室性心动过速 | 起源于心室，风险相对更高 |
| | 心室颤动 | 心脏骤停的主要原因，需立即除颤 |
| 心动过缓 | 窦性心动过缓、窦性停搏 | 可为生理性（运动员）或病理性 |
| | 房室传导阻滞 | 分 Ⅰ/Ⅱ/Ⅲ 度，Ⅲ 度常需起搏 |
| | 病态窦房结综合征 | 快慢交替，常需起搏治疗 |

## 三、按激动起源分类

- <strong>窦性心律失常</strong>：起源正常（窦房结），仅频率或节律变化；
- <strong>房性心律失常</strong>：起源心房，包括房早、房速、房颤、房扑；
- <strong>室性心律失常</strong>：起源心室，包括室早、室速、室颤；
- <strong>房室交界区相关</strong>：交界性心律、阵发性室上速。

## 四、处理原则：从"观察"到"干预"

并非所有心律失常都需要治疗。策略按风险分层：

1. <strong>无需治疗、观察随访</strong>：无症状的窦性心律不齐、偶发房早/室早、无器质性心脏病的良性早搏——定期复查即可；
2. <strong>去除诱因 + 对症</strong>：纠正缺氧、电解质紊乱（尤其低钾、低镁）、甲状腺功能亢进、贫血，停用刺激性物质（如过量咖啡因）；
3. <strong>药物治疗</strong>：控制心室率（β 阻滞剂、非二氢吡啶类 CCB、地高辛）、抗心律失常药（普罗帕酮、胺碘酮等，需权衡获益与副作用）以及抗凝（房颤者按 CHA₂DS₂-VASc 评分决策）；
4. <strong>导管消融</strong>：阵发性室上速、典型房扑、症状性房颤、部分室早/室速的首选根治手段；
5. <strong>器械治疗</strong>：起搏器用于有症状的心动过缓；ICD 用于高危室性心律失常的一级/二级预防。

## 五、出现这些情况，立即急诊

- 意识丧失、抽搐（晕厥或阿斯发作）；
- 持续胸痛伴心悸、大汗；
- 心率持续 >150 次/分或 <40 次/分且伴症状；
- 黑朦、明显气短、血压下降。

## 六、一份心电图初判清单

\`\`\`
1. 看心率：数 6 秒内的 R 波 ×10，是否 <60 或 >100
2. 看节律：RR 间期是否匀齐，有无早搏或长间歇
3. 看 P 波：形态是否正常，与 QRS 是否相关
4. 看 QRS：宽（≥0.12 秒，提示室性来源）还是窄（室上性来源）
5. 看 ST-T：有无缺血或梗死图形

结论示例：RR 绝对不齐 + 无 P 波 + 窄 QRS → 提示心房颤动
\`\`\`

> <strong>医学提示：</strong> 心电图只是"快照"，阵发性心律失常常需动态心电图（Holter）、事件记录仪甚至电生理检查才能捕获。诊断与治疗方案请由医生确定。`
  },

  {
    slug: "hf-pharmacotherapy",
    title: "心力衰竭药物治疗：认识\"新四联\"",
    date: "2026-10-16",
    tags: ["心力衰竭", "药物治疗"],
    author: "孟自力",
    summary: "心衰用药的\"新四联\"是哪四类？为什么血压不高也要用？讲清分类、用药阶梯、滴定原则与需要监测的指标。",
    body: `## 一、心衰不是"一个病"，先看射血分数

心力衰竭（心衰）是各种心脏疾病的终末共同通路。现代分类以左室射血分数（LVEF）为轴：

| 类型 | LVEF | 常见病因/特点 |
| --- | --- | --- |
| HFrEF（射血分数降低） | ≤40% | 缺血性心肌病、扩张型心肌病等，药物获益证据最充分 |
| HFmrEF（轻度降低） | 41%–49% | 介于两者之间 |
| HFpEF（保留） | ≥50% | 高血压、老年、肥胖、房颤相关居多 |

## 二、HFrEF 的"新四联"基石治疗

循证证据最充分的是以下四类药物，原则是尽早启用、联合使用、滴定至目标剂量：

| 药物 | 代表药物 | 主要作用 | 注意事项 |
| --- | --- | --- | --- |
| ARNI / ACEI / ARB | 沙库巴曲缬沙坦、培哚普利、缬沙坦 | 抑制神经内分泌过度激活，改善预后 | 监测血压、肾功能与血钾；ARNI 不可与 ACEI 合用 |
| β 受体阻滞剂 | 美托洛尔缓释片、比索洛尔、卡维地洛 | 降低心率与猝死风险 | 急性失代偿期暂缓加量，需逐步滴定 |
| MRA（醛固酮受体拮抗剂） | 螺内酯 | 抗心肌纤维化，降低死亡率 | 监测血钾与肌酐，eGFR 过低者慎用 |
| SGLT2 抑制剂 | 达格列净、恩格列净 | 利尿、改善代谢与预后 | 注意泌尿生殖道感染风险 |

## 三、利尿与对症处理

- <strong>利尿剂</strong>（呋塞米、托拉塞米等）：缓解液体潴留与呼吸困难，是"排水"的对症手段；
- 不改善长期预后，病情稳定后应以最小有效剂量维持；
- 每日监测体重——短期内快速增重常提示液体潴留复发。

## 四、用药启动与滴定原则

1. <strong>小剂量起始</strong>：尤其是 β 受体阻滞剂，从最小有效剂量开始；
2. <strong>每 1–2 周上调一次</strong>：依据心率、血压、肾功能与症状调整；
3. <strong>一个台阶一个台阶来</strong>：优先加用改善生存的药物，而非一味增大单药剂量；
4. <strong>达标即维持</strong>：达到目标剂量或最大耐受剂量后长期维持，不因症状缓解而自行停药。

一份简明的滴定记录示例：

\`\`\`
日期：2026-10-16
诊断：HFrEF（LVEF 32%），NYHA Ⅱ 级
用药：沙库巴曲缬沙坦 50 mg bid；美托洛尔缓释片 47.5 mg qd；
      达格列净 10 mg qd；螺内酯 20 mg qd
体征：BP 118/72 mmHg，HR 68 次/分，体重较 2 周前 +0.8 kg
检验：eGFR 68 mL/min/1.73m²，K+ 4.3 mmol/L
计划：β 阻滞剂 2 周后上调至 95 mg qd；继续每日称重；4 周后复查超声与生化
\`\`\`

## 五、需要监测的指标

- <strong>血压与心率</strong>：滴定 β 阻滞剂与 ARNI 的"安全带"；
- <strong>肾功能与电解质</strong>：开始或加量 RAAS 抑制剂/MRA 后 1–2 周复查；
- <strong>体重与尿量</strong>：液体潴留的晴雨表；
- <strong>症状与活动耐量</strong>：以 NYHA 分级记录变化。

## 六、患者最常问的三个问题

- <strong>药能不能停？</strong> 四类药物改善的是生存与预后，除医生调整外，不建议自行停用；
- <strong>血压不高为什么用"降压药"？</strong> 心衰中使用的是改善预后的药理剂量，目标与普通降压治疗不同；
- <strong>心衰能运动吗？</strong> 稳定期鼓励在心脏康复指导下规律运动，反而改善预后。

> <strong>医学提示：</strong> 心衰用药方案高度个体化，合并肾功能不全、低血压、高钾血症时需医生严密监测调整。突发明显气短、端坐呼吸、尿少、体重骤增，应及时就诊。`
  },

  {
    slug: "dyslipidemia-management",
    title: "血脂异常干预：看懂化验单，盯住 LDL-C",
    date: "2026-10-16",
    tags: ["血脂异常", "药物治疗"],
    author: "孟自力",
    summary: "血脂化验单先看哪几项？为什么瘦人也会血脂高？LDL-C 没有统一\"正常值\"，目标由危险分层决定——一篇讲清干预全流程。",
    body: `## 一、血脂化验单，先看哪几项

| 指标 | 理想方向 | 意义 |
| --- | --- | --- |
| LDL-C（低密度脂蛋白胆固醇） | 按分层目标，越低越好 | 致动脉粥样硬化的"主力"，首要干预靶点 |
| TC（总胆固醇） | <5.2 mmol/L | 总体水平参考 |
| TG（甘油三酯） | <1.7 mmol/L | 显著升高（≥5.6）需防急性胰腺炎 |
| HDL-C（高密度脂蛋白胆固醇） | 较高为佳 | "逆向转运"胆固醇，但升高 HDL 的药物获益未获证实 |
| 非 HDL-C | 越低越好 | 涵盖全部致粥样硬化颗粒 |

## 二、干预目标由"危险分层"决定

LDL-C 没有统一的"正常值"，目标因人而异：

| 危险分层 | 人群举例 | LDL-C 目标 |
| --- | --- | --- |
| 低危 | 无危险因素，10 年风险低 | <3.4 mmol/L |
| 中危 | 高血压或多项危险因素 | <2.6 mmol/L |
| 高危 | 糖尿病、慢性肾病、LDL-C ≥4.9 mmol/L | <1.8 mmol/L，且较基线降幅 ≥50% |
| 极高危 | 已确诊冠心病、卒中或外周动脉疾病 | <1.4 mmol/L，且降幅 ≥50% |

> 以上为常用科普口径，具体目标值与起始治疗阈值由医生结合总体心血管风险评估确定。

## 三、生活方式：第一块基石

1. <strong>饮食</strong>：减少饱和脂肪（动物油脂、肥肉、棕榈油）与反式脂肪摄入，增加膳食纤维、全谷物、蔬菜、豆类与鱼类；
2. <strong>运动</strong>：每周 ≥150 分钟中等强度有氧运动，辅以抗阻训练；
3. <strong>体重</strong>：超重/肥胖者减重 5%–10% 即可显著改善血脂；
4. <strong>戒烟限酒</strong>：吸烟降低 HDL-C 并损伤血管；酒精升高 TG；
5. <strong>限糖</strong>：精制糖与含糖饮料显著升高 TG。

## 四、药物治疗的阶梯

- <strong>他汀类（首选）</strong>：辛伐他汀、阿托伐他汀、瑞舒伐他汀等，剂量倍增可使 LDL-C 进一步下降约 6%；
- <strong>胆固醇吸收抑制剂</strong>：依折麦布，与他汀联用实现"双通道"阻断；
- <strong>PCSK9 抑制剂</strong>：依洛尤单抗等注射制剂，用于他汀/依折麦布仍不达标的极高危患者；
- <strong>贝特类 / 高纯度 ω-3</strong>：以 TG 显著升高为主要问题时选用；
- <strong>随访与安全</strong>：开始他汀后 4–6 周复查血脂、肝酶与肌酶；多数人耐受良好，出现肌肉酸痛等症状应及时与医生沟通，而非直接停药。

一段模拟的危险分层决策逻辑：

\`\`\`
输入：男，58 岁，吸烟，BP 132/80 mmHg（未治疗），HDL-C 1.0 mmol/L
标记：年龄 ≥45 岁（+1），吸烟（+1），HDL-C 偏低（+1）
合并症：陈旧性心肌梗死 → 判定为"极高危"
LDL-C 目标：<1.4 mmol/L 且较基线下降 ≥50%
策略：高强度他汀起始；4–6 周复查；未达标者联合依折麦布
\`\`\`

## 五、常见误区

- <strong>瘦人不会血脂高</strong>：遗传与代谢因素同样致病，体型不是保护伞；
- <strong>血脂正常就停药</strong>：达标是"管"出来的，停药后多会回升；
- <strong>只靠食疗拒绝用药</strong>：显著升高或高危/极高危者，必须药物干预；
- <strong>忽视甘油三酯</strong>：重度升高有急性胰腺炎风险，且常伴代谢综合征。

> <strong>医学提示：</strong> 调脂治疗是长期过程，目标值与用药强度由医生根据危险分层制定。首次用药或调整剂量后，请按医嘱复查血脂、肝酶与肌酶。`
  },

  {
    slug: "aortic-dissection-aftercare-2026-11-27",
    title: "主动脉夹层做完手术，日子怎么过？——复查、运动、生育三件事",
    date: "2026-11-27",
    tags: ["主动脉夹层", "术后随访", "心脏康复", "妊娠", "血压管理", "心血管科普"],
    author: "孟自力",
    summary: "手术修好的是最危险的那一段，没修的那一段还在。出院时的血压与心率、第一年的复查表、能承受的运动量，以及想怀孕的人必须先做的孕前评估——这四件事决定了后面很多年。本文依据 2024 ESC 指南、2025 年 839 例术后分析与 2025 年 ROPAC III 登记研究，给出可执行的清单。科普参考，个体差异大，请遵医嘱就诊。",
    body: `出院那天，很多病人会长出一口气：不疼了，能下地了，这关算是过了。

可在心内科待久了会知道，真正难的日子，恰恰是从这一天开始的。

手术换掉的，是最危险的那一段；没换的那一段，还在身上。它不会因为一次成功的手术就变成一根新管子。所以接下来要回答的，不是"手术成不成功"，而是三个更具体的问题：

<strong>今天回家，血压和心率管到什么程度？</strong>
<strong>以后还能不能运动，能动多少？</strong>
<strong>想生孩子的人，孕前要先做什么？</strong>

这三件事，分别对应一天、一周和一生。下面一件一件说。

## 一、出院那天的三个数，会管后面好几年

2025 年《The Annals of Thoracic Surgery》发表了一项回顾性分析，纳入 2003—2018 年间 839 位 A 型夹层术后出院存活的病人。研究者回头去看他们出院那天的血压和心率，再对照长期结局，发现：

- 出院时<strong>收缩压超过 150 mmHg</strong> 的人，长期全因死亡风险明显更高；
- 出院时<strong>心率在 81—100 次/分</strong>的人，全因死亡风险也更高；心率超过 100 次/分者，主动脉相关手术事件更多；
- 术后 3 个月随访时心率仍超过 100 次/分的人，死亡风险同样更高。

需要说清楚：这是<strong>观察性研究</strong>，说明的是"相关"，不是"你某天血压 151 就一定会怎样"。它真正提示的是一件事——<strong>你带着什么水平的血压和心率回家，后面几年往往就沿着这条线走。</strong>

所以出院前，建议把三个数问清楚，写下来：

1. <strong>我的目标血压是多少。</strong> 国内随访建议多在 120/80 mmHg 上下，也有科普材料给出收缩压 100—120 mmHg 的区间。具体目标由医生根据年龄、肾功能、有没有残余夹层来定。<strong>不要自己往下压得太狠</strong>，老年人、肾功能不全者血压过低同样有风险。
2. <strong>我的目标心率是多少。</strong> 常见范围是 60—80 次/分。控制心率不是为了"心跳好看"，而是为了减少血流对主动脉壁的冲击。
3. <strong>下一次复查是哪一天、查什么。</strong> 这一点最容易被忽略，也最容易被"我感觉挺好"替代。

## 二、复查不是"没事才去"，而是一张排好的表

国内随访建议是：<strong>术后 3 个月、6 个月、12 个月各复诊一次，此后每年一次</strong>。复查以 CTA 为主，看主动脉直径、支架位置与形态、假腔有没有血栓化，并和上一次的片子做对比。

2024 年欧洲心脏病学会（ESC）指南对不同术式给了更细的安排：胸主动脉瘤开放修复后，术后 1 个月内先做一次基线 CT，前 2 年每年一次，稳定后每 5 年一次；TEVAR（腔内修复）后则是术后 1 个月与 12 个月，此后每年至第 5 年。

两套节奏不完全一样，因为<strong>术式不同、残余病变不同</strong>。所以最可靠的做法不是背一个通用时间表，而是：

> 以自己出院小结上写的那张随访表为准；到点就去，不因为"没感觉"而跳过。

复查要带的东西也有讲究：<strong>原始影像（光盘或云影像）</strong>比报告纸更重要。医生要对比的是两次片子上的同一段血管，而不是两行数字。

## 三、能动，但别"猛"着动

"我是不是不能动了？"——这是术后门诊最高频的问题之一。

答案不是"能"或"不能"，而是"怎么动"。

2022 年 ACC/AHA 主动脉疾病指南把话说得很明确：

- <strong>要避开的</strong>：剧烈等长运动（大重量举重、需要屏气用力的动作）、爆发性用力、对抗性／碰撞性运动（如拳击、橄榄球）。这一条是 Ⅰ 类推荐。
- <strong>可以做的</strong>：血压控制良好的胸／腹主动脉瘤患者，<strong>每周至少 3—4 天、每次 30—60 分钟轻至中等强度有氧活动</strong>是合理的（Ⅱa 类）。
- <strong>术后</strong>：推荐参加心脏康复。

2024 年 ESC 指南同样强调"个体化"：主动脉疾病患者应根据动脉瘤范围、夹层风险和血压控制情况安排体育活动；马凡综合征患者大多建议规律的中等强度有氧，强度由主动脉直径决定。

落到日常，可以记三句话：

<strong>第一，用"说话"判断强度。</strong> 运动时还能说完整一句话，大概就是中等强度；说不动了，就是过了。
<strong>第二，不憋气。</strong> 用力时呼气，不要屏住呼吸使劲。这一条比"做多少组"重要得多。
<strong>第三，术后三个月内、或血压还没达标，先让医生看过再开始。</strong> 力量训练不是绝对不能做，但要从很轻的重量起步，具体由医生或康复师定。

国内科普材料给过一个分阶段的说法，可以参考：术后前 3 个月以散步为主，从每次 5—10 分钟逐渐延长到 20 分钟；3—6 个月可慢走、打太极基础招式、做温和拉伸，避免弯腰屏气与过度扭转；6 个月后经医生评估，可骑车、游泳，每次 20—30 分钟，每日累计 30—60 分钟，每周 3—5 次。

一句话：<strong>怕的不是动，是猛。</strong>

## 四、想怀孕的人，请先量一量主动脉

这是最容易被推迟、也最不该推迟的一件事。

2024 年 ESC 指南对马凡综合征这类<strong>遗传性主动脉病</strong>的女性写得很具体：

- 打算怀孕，先做孕前评估，并在具备妊娠心脏与血管团队的中心随访；
- 孕前要做一次<strong>全主动脉</strong>的心脏磁共振或 CT，而不是只做一次心脏彩超；
- 孕期随访频率取决于主动脉直径和扩张速度；
- <strong>主动脉直径超过 45 mm、又希望妊娠者，建议孕前做预防性主动脉根部手术</strong>（Ⅰ 类推荐）；<strong>40—45 mm 之间可考虑</strong>（Ⅱa 类）。

要注意两个限定：第一，这套阈值针对的是马凡综合征等遗传性主动脉病，<strong>二叶式主动脉瓣的人群阈值不同，通常更高，必须单独评估</strong>；第二，指南说的是"建议先手术"，不是"绝对不能怀孕"。这是一个可以讨论、可以准备的问题，不是一个判决。

2025 年发表的 ROPAC III 国际登记研究，给了我们一组更近的数据：2018—2023 年间，176 次妊娠、170 位<strong>孕前已知主动脉疾病、在专科随访</strong>的女性，没有孕产妇死亡；主动脉夹层发生 6 例，约 3.5%，比过去认为的低；但这 6 例里，<strong>有 3 例发生在生完孩子之后</strong>。

所以有两句话要同时记住：

> 在准备充分、专科随访的人群里，风险比想象中低；
> 但产后不是安全线，随访要接着做。

想当妈妈的人，先把三件事排好：<strong>一次全主动脉影像、一个妊娠心脏团队、一份孕前就定好的随访表。</strong> 能不能怀、什么时候怀，让团队和你一起定。

## 五、今天就能做的三件事

1. <strong>找出出院小结</strong>，把目标血压、目标心率、下次复查日期抄在一张纸上，贴在冰箱或药盒上。
2. <strong>把原始影像收好</strong>（光盘、云影像都算），下次复诊一起带上，别只带报告纸。
3. <strong>给自己定一条运动底线</strong>：能说话、不憋气、不拼重量；术后三个月内先问医生。

## 写在最后

主动脉像一座修过的桥。桥面补好了，不等于可以随便跑重车——要限速、要限重、要定期检修；哪一天想加宽车道，得先请人重新算承重。

手术修的是那一段，日子要管的是整根。

---

<strong>参考资料</strong>

1. Ho CH, Lin CP, Chang FC, et al. Blood Pressure and Heart Rate Management in Patients After Repair of Type A Aortic Dissection. <em>The Annals of Thoracic Surgery</em>. 2025. doi:10.1016/j.athoracsur.2025.02.012
2. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. <em>Eur Heart J</em>. 2024;45(36):3538-3700. doi:10.1093/eurheartj/ehae179
3. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. <em>Circulation</em>. 2022;146(24):e334-e482. doi:10.1161/CIR.0000000000001106
4. Peters PNJ, van der Zande JA, De Backer J, et al. Pregnancy outcomes in women with heritable thoracic aortic disease: data from the EORP ESC Registry of Pregnancy and Cardiac disease (ROPAC) III. <em>Eur Heart J Qual Care Clin Outcomes</em>. 2025;11(7):1091-1107. doi:10.1093/ehjcco/qcaf038
5. 王利新, 李仕毅. 重视主动脉夹层术后的复诊. 健康报, 2024-03-14；光明网《文摘报》2024-03-30 转载.
6. 李欣（深圳市龙岗区第三人民医院）. 我命由我不由天，康复由我掌全局——主动脉夹层术后康复. 科普中国, 2025-09-17.

> 本文为健康科普，不能替代诊疗。个体差异很大，药物、运动与生育相关决策请与自己的专科医生共同制定。`
  },

  {
    slug: "weibo-5-2026-11-26",
    title: "心血管科普五则（2026-11-26）｜\"血稠\"该不该查、超声\"舒张功能减低\"、胺碘酮监测、颈动脉狭窄指征、带状疱疹与心脑血管",
    date: "2026-11-26",
    tags: ["微博日更", "心血管科普", "体检解读", "用药安全", "脑卒中预防"],
    author: "孟自力",
    summary: "体检\"血稠\"查不出心梗风险、心脏超声说\"舒张功能减低\"要不要紧、长期吃胺碘酮必须监测哪四类项目、颈动脉狭窄到什么程度才需手术、得过带状疱疹为何要留意心脑血管——5 条微博科普合集。",
    body: `> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。涉及用药、手术与检查方案，请遵医嘱由心内科或相关专科医生评估。

## 一、别再查"血稠"了，该查出的是这几项

"血液流变学"查不出心梗风险，指标会随喝水、情绪、抽血时间大幅波动，指南并不推荐用它评估心血管风险。真正该查的是：血脂四项（含低密度脂蛋白胆固醇）、空腹血糖与糖化血红蛋白、血压、同型半胱氨酸、尿酸，吸烟者可加做颈动脉超声。

<strong>提醒：</strong> 结果异常时的处理是控盐控油、运动减重和必要的药物，而不是"输液稀释血液"。

## 二、心脏超声说"舒张功能减低"要紧吗

它指心脏放松、充盈血液的能力下降，常见于长期高血压、肥胖、糖尿病和老年人。这本身不等于心衰，但提示心脏已受累：若同时有活动后气短、乏力、夜间憋醒，要警惕射血分数保留的心衰，需结合症状、BNP 和 E/e' 等指标综合判断。

<strong>提醒：</strong> 关键是把血压稳定在目标范围、控制体重与血糖，并按医嘱定期复查超声。

## 三、吃胺碘酮，别只查心电图

胺碘酮是常用抗心律失常药，半衰期长、易在体内蓄积，长期服用要定期监测四类项目：甲状腺功能（可致甲亢或甲减）、胸部影像与肺功能（警惕肺纤维化）、眼科检查（角膜色素沉着、视神经病变）、肝功能；同时留意怕光、皮肤色素沉着和手脚麻木。

<strong>提醒：</strong> 出现新发干咳、气短、视力下降或明显乏力，尽快就诊并说明正在服此药，不要自行停药。

## 四、颈动脉狭窄到什么程度要手术

无症状者狭窄超过 70%、有短暂性脑缺血或小卒中者超过 50%，通常需要评估手术；方式包括颈动脉内膜剥脱和支架置入，要结合年龄、斑块性质和全身状况由团队判断。狭窄较轻者以药物治疗为主：他汀强化降脂、抗血小板、控压控糖并戒烟。

<strong>提醒：</strong> 单眼一过性发黑、一侧肢体无力或说话含糊，即使几分钟就缓解，也要立刻就医。

## 五、得过带状疱疹，心脑血管风险会升高

带状疱疹是水痘病毒再激活，研究提示发病后数周到数月内，心梗与卒中风险阶段性升高，眼部受累者更明显；原本有高血压、糖尿病、冠心病的人尤其要留意。50 岁以上或免疫力低下者，可咨询医生是否接种重组带状疱疹疫苗。

<strong>提醒：</strong> 皮疹期若出现胸闷胸痛、言语不清、肢体无力，别当成"疱疹痛"忍过去，应立即就医。

---

<strong>作者：</strong> 孟自力　河北医科大学第一医院 心血管内科　主任医师

<strong>出诊时间：</strong> 每周二、周五全天（心脏中心 C 区 6 诊室）`
  },

  {
    slug: "prosthetic-valve-thrombosis-guide",
    title: "换了心脏瓣膜，为什么还会\"堵\"：读懂人工瓣膜血栓",
    date: "2026-11-26",
    tags: ["瓣膜病", "术后管理"],
    author: "孟自力",
    summary: "换瓣不是\"一劳永逸\"。人工瓣膜血栓是术后最需要警惕的并发症之一：机械瓣每年发生率约 0.3%~1.3%，二尖瓣位是主动脉位的 2~3 倍，术后头三个月风险最高。本文讲清三种血栓的区别、瓣音与压差这两个预警信号、溶栓与手术的决策逻辑，以及机械瓣患者\"华法林不可替代\"的硬道理。",
    body: `"瓣膜都换了，怎么还会堵？"这是换瓣患者和家属最常问的问题之一。答案在于：人工瓣膜是一个"外来户"，血液流经异物表面时，天生容易凝结。人工瓣膜血栓（Prosthetic Valve Thrombosis, PVT）因此成为术后最凶险的并发症之一——它可以是几个小时内的急症，也可以是 CT 片上一个安静的影子。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。抗凝方案的任何调整（包括为拔牙、胃肠镜等操作停药），都必须先与心脏团队确认。

## 一、三种血栓，三种处境

同样是"瓣膜上有血栓"，临床含义完全不同：

| 类型 | 典型表现 | 首选处理 |
|---|---|---|
| 梗阻性机械瓣血栓 | 急性心衰、瓣音消失、压差骤升 | 手术为首选；高危或禁忌者溶栓 |
| 非梗阻性机械瓣血栓 | 多无症状，压差轻度升高 | 静脉肝素＋提高 INR 目标＋阿司匹林 |
| 生物瓣血栓 | 进行性狭窄或反流，可有栓塞 | 维生素 K 拮抗剂 3 个月后复查 |
| TAVI 后亚临床瓣叶血栓（HALT） | CT 见瓣叶增厚、活动受限 | 有压差升高者抗凝，无症状者随访 |

## 二、四个数字

- <strong>0.3%~1.3%/患者年</strong>：机械瓣血栓发生率（生物瓣 0.03%~0.2%）；
- <strong>2~3 倍</strong>：二尖瓣位风险高于主动脉瓣位；
- <strong>术后 3~6 个月</strong>：风险最高的窗口，尤其第 10~30 天；
- <strong>10%~30%</strong>：TAVI 术后 CT 检出低衰减瓣叶增厚（HALT）的比例——多数无症状，意义仍有争议。

## 三、四个条件凑齐，血栓就长出来

血流淤滞（二尖瓣位、房颤、左房扩大）、表面不光滑（缝合环、内皮化不全的术后早期）、血液高凝（妊娠、肿瘤、脱水）、<strong>抗凝失败</strong>（INR 不达标、漏服、擅自停药）。四个条件里，只有"抗凝质量"是患者自己能牢牢抓住的。

## 四、怎么发现：先听瓣音，再看压差，最后靠影像

- <strong>临床线索</strong>：气促加重、"咔哒"的瓣膜音变弱或消失、活动耐量下降；
- <strong>经胸超声</strong>：平均跨瓣压差较<strong>自己的基线</strong>升高超过 50%，就应进一步影像；
- <strong>确诊</strong>：经食道超声和／或四维 CT——2025 年 ESC/EACTS 指南Ⅰ类推荐；机械瓣还可以用透视观察瓣叶开放角；
- <strong>鉴别</strong>：结构性瓣膜衰败、瓣周漏、感染性心内膜炎。

## 五、怎么治：先分"有没有梗阻"

<strong>梗阻性血栓要抢时间。</strong> 手术是首选；手术风险极高或有禁忌者，可选择溶栓。HATTUSHA 研究（JACC 2022，158 例观察性）显示：低剂量、缓慢输注 tPA 的策略成功率 90.4%，3 个月死亡率 2.4%，优于手术组的 18.7%——但这是观察性研究、患者经过心脏团队筛选，不能简单外推到所有人。

<strong>非梗阻性血栓是另一条路</strong>：静脉肝素＋提高 INR 目标＋阿司匹林，每 1~2 周复查超声。

<strong>三条红线</strong>：
1. 机械瓣<strong>禁用</strong>直接口服抗凝药（DOAC）——华法林目前不可替代；
2. 活动性出血、近期大手术、左房血栓者不能贸然溶栓；
3. 不过度：无症状 HALT 不常规抗凝；TAVI 术后无其他指征不常规口服抗凝；不常规 CT 筛查。

## 六、终身随访：把抗凝变成可监测的数字

TTR（INR 达标时间比例）是预测血栓与出血的核心指标，目标通常大于 70%。固定时间服药、定期查 INR、饮食与合并用药变化主动告知医生；条件允许者可学习 INR 自我监测。术后 10~30 天是复查最密集的时段，此后每年超声评估瓣膜功能。

<strong>必须立刻就医的五个信号</strong>：气促突然加重、瓣音消失、晕厥、新发肢体无力或言语不清、不明原因发热。

<strong>一句话总结：机械瓣的抗凝没有"假期"，瓣膜血栓的识别没有"小事"。</strong>

<em>主要参考：2020 ACC/AHA 瓣膜病指南；2021/2025 ESC/EACTS 瓣膜病指南；HATTUSHA 研究（JACC 2022）；RE-ALIGN 研究；NOTION-4 与 ATLANTIS 试验。</em>`
  },

  {
    slug: "cardio-8-2026-11-06",
    title: "心血管健康八讲（2026-11-06）｜冬季护心：血压波动、感冒药误区与颈动脉斑块",
    date: "2026-11-06",
    tags: ["每日八讲", "心血管科普", "冬季护心", "高血压", "短视频口播", "B站日更"],
    author: "孟自力",
    summary: "冬季血压为什么飙升、晨峰高血压、降压药早上吃还是睡前吃、感冒药伪麻黄碱误区、病毒性心肌炎、酒精与心血管、颈动脉斑块分层、晨起三个1分钟——8条60-90秒短视频口播稿，附时间节点、画面字幕建议与权威出处。",
    body: `<h2 style="font-weight:bold;text-align:center;line-height:1.5;">心血管健康科普·每日八讲（2026年11月6日）</h2>
<p style="text-align:center;color:#1F4E79;line-height:1.5;">今日小系列：冬季护心8讲</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">以下8条为今日哔哩哔哩口播稿，每条60-90秒，结构统一为：开场痛点引入（15秒内）→核心讲解→行动建议→结论提醒。涉及诊疗均提示遵医嘱，不作诊断与疗效承诺；急症请立即拨打120。</p>
<h3 style="font-weight:bold;color:#1F4E79;line-height:1.5;">1. 第1讲·冬季血压：天一冷血压就飙升？这不是错觉</h3>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>主题定位：</b>冬季血压升高的生理机制与季节管理策略</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;"><b>完整口播文案（含时间节点）：</b></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:00-0:15·痛点引入】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">“药没换、饭没改，怎么一入秋血压就高了？”很多老高血压患者都有这个感觉。今天告诉你，这不是错觉。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:15-0:50·核心讲解】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">天气转凉，体表血管收缩、外周阻力增加，血压自然上升；寒冷还会激活交感神经和肾素-血管紧张素系统。流行病学数据：室外气温高于5℃时，气温每下降10℃，收缩压平均上升约6.2mmHg。国家卫健委明确提醒：冬天是高血压好发和加重的季节。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:50-1:18·行动建议】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">季节交替时加强家庭血压监测；如果连续3天早上高压≥140或低压≥90，别自己加药，带着血压记录去门诊让医生调整方案；外出注意头颈保暖，别骤然接触冷空气。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【1:18-1:28·结论提醒】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">冬季血压升高是生理反应，管得住。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">调药请遵医嘱。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>画面与字幕建议：</b>画面：温度计下降→血管收缩动画；字幕高亮“每降10℃收缩压升6.2mmHg”“连续3天≥140/90要复诊”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>参考资料清单：</b><br/>· 国家卫健委2024年11月21日新闻发布会文字实录：nhc.gov.cn/xcs/c100122/202411/81a60171b43d43ff98cc6110d65a4136.shtml；<br/>· 光明网《药没换、饭没改 血压却“莫名”升高了？》，2026-10：politics.gmw.cn/2026-10/09/content_39035917.htm；<br/>· 《环境因素对血压的影响及高血压患者血压季节性变化的临床管理策略》，中华高血压杂志，2025。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><span style="color:#C00000;"><b>合规提示：</b>合规提示：科普参考，调药方案请遵医嘱。</span></p>
<h3 style="font-weight:bold;color:#1F4E79;line-height:1.5;">2. 第2讲·晨峰高血压：清晨6到10点，为什么是心脑血管事件高峰？</h3>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>主题定位：</b>晨峰高血压的机制、风险与清晨不宜晨练的原因</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;"><b>完整口播文案（含时间节点）：</b></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:00-0:15·痛点引入】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">“我天天早起去公园快走，怎么反而查出心梗？”作为心外科医生要提醒你：清晨这段时间，是心脑血管事件最高发的时段。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:15-0:50·核心讲解】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">人从睡眠转清醒，交感神经兴奋、心率加快、血压冲高，这就是“晨峰”。再加上一夜没喝水、血液黏稠、血小板容易聚集，清晨6点到上午10点，心梗、卒中的发生率比其他时段高出不少。冬天更甚——冷空气一刺激，血管猛地收缩。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:50-1:18·行动建议】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">高血压、冠心病患者冬天别太早出门晨练，等太阳出来、气温回升再动；起床别猛起，先在床上躺1分钟、坐1分钟、床边坐1分钟；降压药按医嘱规律吃，把晨峰压下去。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【1:18-1:28·结论提醒】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">清晨三件事：慢起、保暖、延后晨练。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">有胸痛立即就医、拨打120。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>画面与字幕建议：</b>画面：日出时段血压曲线+心梗高发时段标注；字幕高亮“6:00-10:00”“三个1分钟”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>参考资料清单：</b><br/>· 新华网《慢病人群严冬如何保养》，2026-01：news.cn/politics/20260112/5a38c69aa2064cadaf4a03af990ae111/c.html；<br/>· 《中国高血压防治指南（2024年修订版）》晨峰血压管理推荐。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><span style="color:#C00000;"><b>合规提示：</b>合规提示：科普参考；出现胸痛、持续不缓解立即拨打120。</span></p>
<h3 style="font-weight:bold;color:#1F4E79;line-height:1.5;">3. 第3讲·降压药时机：早上吃还是睡前吃？最新研究这样说</h3>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>主题定位：</b>降压药服药时间的循证证据：TIME研究与夜间高血压</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;"><b>完整口播文案（含时间节点）：</b></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:00-0:15·痛点引入】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">“我听说降压药睡前吃效果更好，还能护心，要不要改？”这个问题这两年吵得很凶，今天给你一个靠谱答案。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:15-0:55·核心讲解】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">英国TIME研究（21104名高血压患者，随访5年）发表在《柳叶刀》：常规降压药早上吃还是晚上吃，主要心血管事件没有差别。也就是说，不是所有人都要改到睡前。但近年OMAN随机试验发现，睡前服药对夜间血压控制更好。夜间高血压、糖尿病、慢性肾病、睡眠呼吸暂停的患者，可以在医生指导下考虑睡前服用。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:55-1:18·行动建议】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">别自己刷到一个视频就改服药时间；如果你血压控制平稳，按原来的时间规律吃就行；如果夜间血压高或吃了药早上血压还是飙，做个24小时动态血压，让医生根据结果决定。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【1:18-1:28·结论提醒】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">规律服药比纠结时间更重要。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">调整时间请遵医嘱。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>画面与字幕建议：</b>画面：闹钟早上vs夜晚对比+TIME研究人数；字幕高亮“21104人随访5年”“无显著差异”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>参考资料清单：</b><br/>· TIME Study Group, Evening versus morning dosing of usual antihypertensives (TIME), Lancet 2022：pmc.ncbi.nlm.nih.gov/articles/PMC9631239/；<br/>· OMAN Randomized Clinical Trial, Morning vs Bedtime Dosing，2025：pmc.ncbi.nlm.nih.gov/articles/PMC12242701/；<br/>· 韩国高血压学会高血压时间治疗共识声明。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><span style="color:#C00000;"><b>合规提示：</b>合规提示：科普参考；服药时间调整请遵医嘱。</span></p>
<h3 style="font-weight:bold;color:#1F4E79;line-height:1.5;">4. 第4讲·感冒药误区：感冒灵、白加黑，高血压患者为什么要慎选？</h3>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>主题定位：</b>复方感冒药中伪麻黄碱/麻黄碱对血压心率的影响</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;"><b>完整口播文案（含时间节点）：</b></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:00-0:15·痛点引入】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">“我就是个小感冒，吃了两天感冒药，血压怎么从130飙到160？”问题可能出在你吃的感冒药里。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:15-0:55·核心讲解】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">很多复方感冒药（如含伪麻黄碱、麻黄碱的制剂）是用来通鼻子的，但它会收缩血管、加快心率、升高血压，对高血压、冠心病、心律失常患者是“火上浇油”。药盒上成分表写着“伪麻黄碱”“麻黄碱”的，就要当心。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:55-1:18·行动建议】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">高血压、冠心病患者感冒了，先看说明书成分；发烧超过38.5℃用对乙酰氨基酚退热（按说明书剂量），多喝温水、多休息；鼻塞用生理盐水洗鼻；血压突然明显升高或胸闷心慌，及时就医。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【1:18-1:28·结论提醒】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">感冒药不是人人能吃，看成分再下手。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">具体用药请咨询医生或药师。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>画面与字幕建议：</b>画面：感冒药盒成分表特写，伪麻黄碱高亮；字幕高亮“伪麻黄碱=升血压”“看成分表”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>参考资料清单：</b><br/>· 国家药监局“公众十大用药提示”（2024年全国药品安全宣传周）：news.cn/20240902/47f73d40af204b6585dd52e6e7781987/c.html；<br/>· 《中国高血压防治指南（2024年修订版）》药物相互作用相关章节。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><span style="color:#C00000;"><b>合规提示：</b>合规提示：科普参考；具体用药请咨询医生或药师。</span></p>
<h3 style="font-weight:bold;color:#1F4E79;line-height:1.5;">5. 第5讲·病毒性心肌炎：感冒后胸闷心慌，别当成“感冒没好透”</h3>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>主题定位：</b>病毒性心肌炎的识别与就医时机</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;"><b>完整口播文案（含时间节点）：</b></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:00-0:15·痛点引入】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">感冒拖了一周，还在发烧，突然觉得胸闷、心慌、上不来气——你以为是感冒没好，其实可能是心肌在发炎。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:15-0:55·核心讲解】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">病毒感染后，少数人会得病毒性心肌炎，年轻人尤其多见。警惕信号：感冒后1-3周出现明显乏力、胸闷、心悸、心跳忽快忽慢、活动后气短、下肢水肿，甚至晕倒。这时千万别硬扛着“再歇两天”。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:55-1:18·行动建议】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">感冒期间充分休息，别剧烈运动；出现上述信号，尽快去医院查心电图、心肌酶、心脏彩超；急性期要严格卧床休息，配合医生治疗。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【1:18-1:28·结论提醒】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">感冒后胸闷心慌，查个心电图不亏。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">疑似重症立即拨打120。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>画面与字幕建议：</b>画面：病毒侵犯心肌动画+警示症状清单；字幕高亮“感冒后1-3周”“胸闷心慌气短”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>参考资料清单：</b><br/>· 国家卫健委及中华医学会心血管病学分会病毒性心肌炎诊疗相关科普与指南；<br/>· 《中国成人心肌炎诊断和治疗指南》相关推荐。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><span style="color:#C00000;"><b>合规提示：</b>合规提示：科普参考；疑似心肌炎请立即就医，重症拨打120。</span></p>
<h3 style="font-weight:bold;color:#1F4E79;line-height:1.5;">6. 第6讲·酒精真相：喝酒能“活血暖身”？其实在伤心血管</h3>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>主题定位：</b>酒精与心血管健康的循证关系</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;"><b>完整口播文案（含时间节点）：</b></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:00-0:15·痛点引入】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">“冬天喝点小酒暖暖身子、活活血”——这是很多中老年朋友的执念。但作为心外科医生，我必须说句实话。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:15-0:55·核心讲解】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">酒精会直接损害心肌、升高血压、诱发心律失常（最典型的就是“假日心脏综合征”——大量饮酒后房颤）。世界心脏联盟和多项大型研究明确：不存在“安全的饮酒量”，喝得越少越好；所谓“红酒护心”是被夸大的说法。冬天喝高度酒“暖身”只是皮肤血管扩张带来的错觉，核心体温反而下降。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:55-1:18·行动建议】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">高血压、冠心病、房颤、心肌病患者最好戒酒；朋友聚会以茶代酒；喝酒后出现心慌、胸痛、持续不缓解，及时就医。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【1:18-1:28·结论提醒】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">暖身靠衣物和运动，不靠酒杯。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">具体健康管理请遵医嘱。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>画面与字幕建议：</b>画面：酒杯+心电图紊乱动画；字幕高亮“没有安全饮酒量”“假日心脏综合征”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>参考资料清单：</b><br/>· World Heart Association 关于酒精与心血管健康的公开声明；<br/>· GBD 2019 Alcohol Collaborators, Lancet 相关研究；<br/>· 《中国心血管健康与疾病报告2023》饮酒与心血管病章节。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><span style="color:#C00000;"><b>合规提示：</b>合规提示：科普参考；戒酒相关健康咨询请遵医嘱。</span></p>
<h3 style="font-weight:bold;color:#1F4E79;line-height:1.5;">7. 第7讲·颈动脉斑块：体检发现斑块，要不要吃药、要不要放支架？</h3>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>主题定位：</b>颈动脉斑块的分层管理：硬斑vs易损斑、狭窄50%阈值</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;"><b>完整口播文案（含时间节点）：</b></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:00-0:15·痛点引入】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">“体检查出颈动脉斑块，我是不是马上要脑梗了？要不要放支架？”先别吓自己，斑块和斑块不一样。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:15-0:55·核心讲解】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">人民日报和新华网的科普都讲得很清楚：小的、稳定的“硬斑”，没有狭窄，一般不需要特殊手术；但如果斑块造成血管狭窄超过50%，或者超声提示是“易损斑块”（薄纤维帽、大脂质核），就要认真用药稳定斑块；已经得过脑梗或短暂性脑缺血的，无论血脂高不高，都要规范吃他汀。60岁以上或有高血压、糖尿病、高血脂、肥胖的高危人群，建议每年查一次颈动脉超声。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:55-1:18·行动建议】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">拿到报告别自己百度对号入座；把报告带去找神经内科或心内科医生，看狭窄率和斑块性质；控制血压、血脂、血糖，戒烟，比纠结斑块本身更重要。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【1:18-1:28·结论提醒】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">斑块不可怕，不管才可怕。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">具体治疗方案请遵医嘱。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>画面与字幕建议：</b>画面：颈动脉斑块超声示意，硬斑vs易损斑对比；字幕高亮“狭窄≥50%或易损斑要用药”“60岁以上每年查”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>参考资料清单：</b><br/>· 人民日报《斑块逆转关键在控制胆固醇（名医讲堂）》，2024-08：paper.people.com.cn/rmrb/html/2024-08/02/nw.D110000renmrb_20240802_4-19.htm；<br/>· 新华网《颈动脉斑块，一定要吃药吗？》，2024-08：news.cn/science/20240806/47e4570b2fc34a88955b76bf228085b3/c.html；<br/>· 光明网《高风险人群建议每年做一次颈动脉超声》，2024-02。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><span style="color:#C00000;"><b>合规提示：</b>合规提示：科普参考；是否用药或手术由医生综合判断。</span></p>
<h3 style="font-weight:bold;color:#1F4E79;line-height:1.5;">8. 第8讲·晨起三部曲：冬天起床太猛，真的会出事</h3>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>主题定位：</b>体位性血压波动与冬季晨起安全行为</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;"><b>完整口播文案（含时间节点）：</b></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:00-0:15·痛点引入】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">“早上闹钟一响，‘啪’一下弹起来穿衣服”——这个动作对高血压、老年人来说，可能就是一次危险的血压过山车。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:15-0:55·核心讲解】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">人在睡眠时血压偏低，突然从卧位站起来，血液瞬间往下半身流，脑部短暂供血不足，就是体位性低血压；冬天血管收缩、晨峰血压又高，一低一高之间，头晕、黑蒙、跌倒、甚至诱发心脑血管事件都可能发生。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【0:55-1:18·行动建议】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">记住“三个1分钟”：醒来后在床上躺1分钟，再坐起来靠1分钟，再把腿垂在床边坐1分钟，然后才慢慢站起来。冬天起床后先喝一杯温水稀释血液；早上不要立刻出门冷空气里锻炼。<br/></p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#0070C0;">【1:18-1:28·结论提醒】</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">慢一点起身，是最省钱的护心动作。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;">有反复头晕、黑蒙请就医。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>画面与字幕建议：</b>画面：三个1分钟步骤分解动画；字幕高亮“躺1分钟→坐1分钟→垂腿1分钟”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><b>参考资料清单：</b><br/>· 国家卫健委2024年11月21日新闻发布会（冬季高血压管理）：nhc.gov.cn/xcs/c100122/202411/81a60171b43d43ff98cc6110d65a4136.shtml；<br/>· 新华网《冬季血压“过山车”？做好这几点》，2026-01：news.cn/sci-tech/20260127/3616c3174e59416d850b3c3518cec3e3/c.html。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;"><span style="color:#C00000;"><b>合规提示：</b>合规提示：科普参考；反复头晕黑蒙请神经内科/心内科就诊。</span></p>
<h3 style="font-weight:bold;color:#1F4E79;line-height:1.5;">发布前合规总提示</h3>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">全部内容为健康科普，不作疾病诊断与疗效承诺，不替代医生面诊。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">涉及用药、治疗、手术的具体决策，均须提示“个体差异、遵医嘱就诊”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">每条视频末尾固定口播“以上内容为科普参考，具体情况请咨询专业医生；急症请立即拨打120”。</p>
<p style="line-height:1.5;letter-spacing:1px;text-indent:2em;font-weight:bold;color:#C00000;">数据与结论已按近3年权威指南、核心期刊与官方发布核实并标注来源。</p>`
  },

  {
    slug: "quit-smoking-chd",
    title: "得了冠心病，戒烟只能硬扛吗？",
    date: "2026-10-17",
    tags: ["冠心病", "心脏康复"],
    author: "孟自力",
    summary: "门诊常听患者说\"我知道该戒，可就是忍不住\"。戒烟是冠心病规范预防的一环，2026 ESC 心脏康复指南已把它列入治疗计划（Ⅰ类推荐）。靠意志力硬扛往往不够，寻求专业帮助不丢人。",
    body: `"大夫，我知道该戒，可总是忍不住。"门诊里说这句话的冠心病患者，太多了。烟草依赖不是一句"意志力不够"就能打发的，它本就该被认真处理。戒烟是心血管病规范预防的重要环节，能获得专业帮助，并不丢人；只靠几次劝说，也未必能解决烟瘾、情绪和生活场景里的那些困难。

## 一、戒烟不是"靠毅力硬扛"

不少人把复吸当成"自控力差"，于是越戒越挫败。其实烟草依赖是一种慢性状态，单靠自觉很难稳住。2026 年 8 月 28 日发布的 ESC 心脏康复指南，把戒烟干预列为心脏康复的组成部分，用以改善健康状态、降低心血管风险，推荐等级 <strong>Ⅰ类、证据等级 A 级</strong>；对需要戒烟且参加心脏康复的患者，指南推荐使用合适的戒烟药物来提高成功率，同样为 <strong>Ⅰ类、A 级</strong>。

这里要把对象说清：这是对"需要戒烟的人"进行医疗干预，不是让所有心脏病患者自行服药。药物不能保证一次成功，也不能替代原有的血脂、血压治疗和心脏病管理。

> <strong>提示：</strong> 戒烟不是一道道德考题，而是一项值得获得专业支持的治疗任务。

## 二、指南支持的帮助方式

指南强调的是"行为咨询 + 药物 + 持续支持"三件套，而不是只开一盒药。行为咨询能帮你识别饭后、应酬、焦虑这些吸烟触发点，安排替代行为、应对戒断时的渴求；随访则用来解决不适、困难和复吸。药物方面，常见包括尼古丁替代治疗、伐尼克兰、安非他酮等，具体怎么选，要结合病情、正在用的其他药和当地能不能开到。

两句话要记牢："我有心脏病，所以所有戒烟药都绝对不能用"——这不对；"指南推荐了，那我照网上剂量吃就行"——这也不对。个体差异很大，请遵医嘱就诊，近期心脏病情还不稳定的人，更该由医生评估安排。

## 三、复诊时带上一份具体计划

下次就诊前，先记好这几样：每天大概吸多少支、起床后多久吸第一支、过去戒烟的经历和复吸原因。到了诊室，直接问医生三句话："我适合哪种帮助？怎样处理戒断不适？什么时候随访？"也和家人商量建个无烟家庭，减少二手烟。万一复吸了，尽快重新联系团队，别把一次失误当成永远失败。

## 四、常见问题

- <strong>"先把药吃好，烟以后再戒，行吗？"</strong> 戒烟和规范用药应一起推进，别长期拖延。
- <strong>"少抽几支，是不是就够了？"</strong> 减量不等于完全戒烟的目标，该戒还是要戒。
- 若出现<strong>持续胸痛、严重呼吸困难或晕厥</strong>，立即呼叫当地急救电话；在中国大陆请拨打 <strong>120</strong>，别把症状归咎于戒烟不适而干等。

> <strong>医学提示：</strong> 本文为健康科普，不能替代面诊与个体化诊疗，具体用药请遵医嘱。若近期心脏病情不稳，戒烟方案应由医生评估安排。

<strong>参考资料</strong>
2026 ESC Guidelines on Cardiac Rehabilitation（DOI: 10.1093/eurheartj/ehag099，推荐表 19）；2021 ESC 心血管疾病预防指南（DOI: 10.1093/eurheartj/ehab484）。

---

> <strong>📱 本文同步发布于微信公众号「心血管前沿」</strong>
>
> 关注公众号可第一时间收到更新；本文的公众号版本当前位于草稿箱、待群发，群发后原文链接将在此处更新。您也可在微信中搜索「心血管前沿」关注孟自力医生的公众号，获取更多心血管科普。

关于心脏康复与生活方式的更多内容，可回到科普主页 [「预防保健」](../index.html#prevent) 与 [「科学运动」](../index.html#sport) 板块查阅。`
  },

  {
    slug: "ami-golden-window-reperfusion-2026-12-01",
    title: "胸口痛别硬扛——急性心梗的\"黄金 90 分钟\"到底指什么",
    date: "2026-12-01",
    tags: ["冠心病", "急性心肌梗死", "急救", "再灌注治疗", "时间就是心肌"],
    author: "孟自力",
    summary: "胸口痛忍一忍、以为是胃病，是急性心梗救治中最常见的误区。为什么说\"时间就是心肌\"？打通血管的两条路是什么？胸痛中心和院前心电图这几年带来了哪些变化？一文讲清心梗救治的\"黄金窗\"。",
    body: `门诊里最让人着急的一类情况，是病人胸口痛了很久，先忍着、先当成胃病，实在扛不住了才来。急性心肌梗死最怕的，恰恰就是这两个字——<strong>等等</strong>。

## 一、为什么"时间就是心肌"

急性心肌梗死，简单说就是给心脏供血的一根冠状动脉突然堵死了。血管一堵，下游心肌立刻缺血，若不及时开通，心肌细胞会逐渐坏死，而且坏死是不可逆的。

医学界有句话：<strong>时间就是心肌，时间就是生命</strong>。这不是口号——有研究量化过代价：就诊每延迟 10 分钟，急诊介入相比溶栓能带来的死亡获益，在高危、中危、低危人群中分别减少约 0.75%、0.45%、0%（Am J Emerg Med, 2009）。延误越久，后面发生心衰、恶性心律失常的风险也越高。

> 这是群体研究统计，用来建立"该立刻就医"的意识，不代表某一个人延误后的具体结局。是否心梗，须由医生判断。

### 哪些信号要警惕

- 最典型：胸骨后压榨样疼痛，持续十几分钟不缓解；
- 可放射到左肩、左臂、下颌、后背；
- 伴大汗、恶心、喘不上气、濒死感；
- <strong>不典型信号更要留意</strong>：上腹痛、牙痛、气短、乏力——女性、糖尿病人和老年人尤其容易不典型，常被当成"小毛病"（女性冠心病中国专家共识, 2023）。

一旦胸痛持续不缓解，正确做法是：<strong>就地坐下或半躺休息，立刻拨打 120</strong>，不自己开车、不骑车去医院，别因为"怕麻烦别人"而拖着。

## 二、打通血管的两条路

心梗最关键的治疗，是尽快把堵住的血管重新打通，医学上叫<strong>再灌注治疗</strong>。主要有两条路：

<strong>第一条：直接 PCI（急诊支架）。</strong> 发病 <strong>12 小时内</strong>，只要条件允许，这是首选。到医院后有个重要指标叫"进门到球囊时间"，目标是 <strong>90 分钟以内</strong>——从进医院大门到球囊把血管开通，越短越好。

<strong>第二条：溶栓。</strong> 如果所在医院没有条件及时做急诊介入，发病 12 小时内可以先药物溶栓，再尽快转到能做介入的医院。

还有一点很多人不知道：<strong>超过 12 小时也不是一律没机会</strong>。如果仍有持续缺血的证据或情况不稳定，医生仍可能评估紧急介入的必要性。时间窗不是"一刀切"。

而放了支架也不等于"治愈"——术后抗血小板等药物、控制血压血脂血糖、戒烟，都是长期功课。以上口径综合自《2023 ESC 急性冠脉综合征管理指南》（Eur Heart J, DOI: 10.1093/eurheartj/ehad191）等国内外指南。

## 三、这几年，救治在"往前提、往快赶"

心梗救治的进步，更多来自体系，而非某一种"神药"。

- <strong>指南更看重时间</strong>：2023 年 ESC 急性冠脉综合征指南进一步强调院前识别与再灌注时效。
- <strong>胸痛中心越建越多</strong>：据 2024 年公开报道，全国胸痛中心已达约 <strong>5947 家</strong>，急性心梗患者从进门到球囊开通的时间中位数约 <strong>71 分钟</strong>。急救和导管室之间不再各管各的。
- <strong>关口前移</strong>：救护车上就能做 12 导联心电图、远程传送到医院，符合条件可以"绕行急诊、直达导管室"；部分地区还开展院前溶栓加早期转运。原本进医院后才开始的一步，被提前到了救护车上、路上。

> 胸痛中心数量与时间数据为机构/人群统计，源自新华网 2024-11-20 报道口径。

## 四、给您两条实用的

1. <strong>了解自己所在城市哪家医院有胸痛中心</strong>，关键时刻能少走弯路；
2. 发病打 120 时<strong>主动把症状讲清楚、配合做院前心电图</strong>，把既往病历带上。

---

<strong>提醒</strong>：本文为健康科普，不提供在线诊断、不开处方、不作疗效承诺。疑似急性胸痛请立即拨打 120。<strong>个体差异，遵医嘱就诊</strong>——用什么治疗、时间窗如何把握，都需由医生结合病情判断。`
  },

  {
    slug: "carotid-plaque-chd-guide",
    title: "脖子上的「窗口」：颈动脉斑块与冠心病，为什么是同一种病",
    date: "2026-11-30",
    tags: ["动脉粥样硬化", "颈动脉斑块", "冠心病", "降脂", "健康科普"],
    author: "孟自力",
    summary: "我国约 2 亿人有颈动脉斑块，40 岁以上检出率超 40%。颈动脉是全身动脉粥样硬化的「窗口」——它与冠心病同根同源，共用 LDL-C 这个燃料。本文讲清斑块的机制、超声报告怎么读、药物与手术（CEA/CAS）的边界，以及按分级随访的节奏。",
    body: `体检报告上出现「颈动脉斑块」，很多人第一反应是焦虑。但先建立一个基本认知：2020 年《柳叶刀》子刊一项覆盖全球 21 个国家和地区的估算显示，我国约 <strong>2.7 亿人</strong>有颈动脉粥样硬化、约 <strong>2 亿人</strong>有斑块；40 岁以上人群检出率<strong>超过 40%</strong>，70~89 岁达 63%。

斑块是「年龄的常态」。问题从来不是「有没有」，而是——<strong>稳不稳、堵了多少、有没有连累心脏和大脑</strong>。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。斑块的危险分层与手术决策请以专科医师评估为准。

## 一、为什么说它与冠心病是「同一种病」

颈动脉与冠状动脉共享同一个病因链：<strong>LDL-C（坏胆固醇）穿透损伤的血管内膜 → 巨噬细胞吞噬形成泡沫细胞 → 脂质条纹 → 动脉粥样硬化斑块</strong>。

颈动脉分叉处承受湍流与不均匀切应力，因此成为斑块好发部位；而它位置浅表、超声无创可重复，使它成为观察全身动脉硬化的「窗口」——<strong>脖子上查到的斑块，冠状动脉里多半也在长</strong>。有转述口径显示：颈动脉狭窄 ≥40% 者几乎全部同时存在冠状动脉中度以上狭窄（发布前复核项）。

反过来也一样：确诊冠心病的人，值得做一次颈动脉超声——它提示的是「多血管疾病」。

## 二、超声报告怎么读：三个关键词

拿到颈动脉超声报告，重点看三样：

1. <strong>斑块性质</strong>：低回声「软斑」与强弱不等的「混合斑」属<strong>易损斑块</strong>，容易破裂形成血栓——比大小更值得警惕；强回声「硬斑」相对稳定。
2. <strong>狭窄程度</strong>：通常以血流速度（PSV）分级——<50%、50%~69%、70%~99%、闭塞。「狭窄 >50%」即认为缺血性卒中风险显著升高。
3. <strong>有无症状</strong>：一侧肢体无力麻木、单眼一过性黑矇、言语不清——出现过任何一条，性质就完全不同了。

CTA/MRA 用于术前精确评估，DSA（数字减影血管造影）是金标准——它们都不是筛查工具，不应对低危无症状人群反复加码。

## 三、治疗：药物打底，重度狭窄才谈手术

<strong>所有人的底座</strong>：戒烟限酒、控体重、管好血压血糖，以及<strong>强化降脂</strong>——他汀为基础，不达标联合依折麦布或 PCSK9 抑制剂。目标：易损斑块 LDL-C <strong><1.8 mmol/L</strong>，极高危（如已发生脑梗）<strong><1.4 mmol/L</strong>（《中国血脂管理指南 2023》口径，遵医嘱）。

<strong>斑块能稳也能退</strong>：ASTEROID 研究显示，LDL-C 降低 53% 后 <strong>78%</strong> 的患者斑块实现逆转；斑块稳定始于强化降脂 <strong>30 天内</strong>，缩小/逆转通常需要 <strong>1~2 年</strong>（《动脉粥样硬化斑块的筛查与临床管理专家共识》2022）。降脂不是「降一个数字」，是以年为单位让斑块变稳——半年就停药等于白打。

<strong>手术的边界（CEA 与 CAS）</strong>：

- <strong>症状性狭窄 50%~99%</strong>（近期 TIA 或非致残性脑梗）：首选<strong>颈动脉内膜剥脱术（CEA）</strong>，且两周内手术获益最大——Lancet 汇总显示 5 年同侧卒中绝对风险降低约 8.3%；
- <strong>无症状狭窄 70%~99%</strong>：围术期卒中/死亡风险 <3%、预期寿命较长者才考虑干预——不搞「一刀切」；
- <strong>颈动脉支架（CAS）</strong> 适合：CEA 后再狭窄、放射性狭窄、高位分叉等外科显露困难、高龄或严重心肺疾病者——由血管外科/神经介入/心内科多学科决策；
- <strong>狭窄 <50% 没有 CEA 指征</strong>——过度手术与放任不管同样有害。

## 四、没有「溶斑块」的药：三个误区

1. <strong>「斑块大才危险」</strong>——错。软斑、混合斑即使不大也可能破裂，性质比大小重要；
2. <strong>「保健品软化血管」</strong>——目前没有任何药物能「溶掉斑块」，治疗目标是稳定斑块、控制进展、降低事件；
3. <strong>「没症状就不用管」</strong>——50%~75% 的缺血性脑卒中由颈动脉病变所致（《中国脑卒中防治报告》），管理不等症状。

## 五、随访：按分级走，不加码也不躺平

| 情形 | 建议复查频率 |
|---|---|
| 无斑块（仅 IMT 增厚） | 每 2~3 年一次超声 |
| 有斑块、狭窄 <50% | 每 6~12 个月一次 |
| 狭窄 ≥50% | 每 3~6 个月一次 |
| CEA/CAS 术后 | 1 个月、6 个月及每年复查 |

<strong>立即就医的信号</strong>：单侧肢体突然无力或麻木、单眼一过性黑矇（数分钟自行恢复）、言语不清、口角歪斜、头晕伴行走不稳——任一出现，不要等「自己缓过来」，那可能是卒中预警（TIA）。

<strong>一句话总结</strong>：颈动脉超声不只「看脖子」——它是冠心病的天气预报。降一次胆固醇，脑袋和心脏同时获益。

## 主要参考口径

- 柳叶刀子刊 2020（北大/帝国理工/哈佛）全球与我国颈动脉粥样硬化患病估算；
- 《中国脑卒中防治报告》（50%~75% 缺血性卒中由颈动脉病变所致）；
- 《中国血脂管理指南 2023》、2022《动脉粥样硬化斑块的筛查与临床管理专家共识》；
- ASTEROID 研究（斑块逆转）、ESVS 2023 与 AHA 口径（CEA/CAS 指征、围术期 <3%）；
- 「狭窄≥40% 联动冠脉」等为科普转述口径，已在文中标注，发布前复核。`
  },

  {
    slug: "diabetes-lipid-co-management-2026-12-02",
    title: "血糖控好了就万事大吉？糖尿病人真正的\"血管暗线\"是血脂",
    date: "2026-12-02",
    tags: ["血脂异常", "糖尿病", "三高共管", "低密度脂蛋白", "规范治疗", "新进展"],
    author: "孟自力",
    summary: "很多糖友盯着血糖，却忽略了血脂——而对糖尿病人来说，真正推动动脉粥样硬化的，往往不是血糖，而是血脂异常。低密度脂蛋白每升高 1 mmol/L，2 型糖尿病患者的冠心病事件风险增加约 57%。本文讲清楚：为什么糖尿病人的血脂要管、目标是多少、药该怎么用，以及 2025 年指南带来的新选择。",
    body: `门诊里最常听到的一句话之一是："大夫，我血糖控制得挺好，血脂那箭头高一点点，不要紧吧？"这其实是糖尿病管理里最常见、也最危险的误会。

## 一、血糖是"明面上的指标"，血脂才是"暗线"

对糖尿病人来说，真正把血管一点点堵起来的，往往不是血糖，而是血脂。

《国家基层糖尿病患者血脂管理指南（2025 版）》给出了一个扎心的数字：<strong>低密度脂蛋白胆固醇（LDL-C）每升高 1 mmol/L，2 型糖尿病患者发生冠心病事件的风险增加约 57%</strong>。指南还明确指出，动脉粥样硬化性心血管疾病（ASCVD）是 2 型糖尿病的首位死亡原因。

医学界有句话叫"糖尿病是冠心病的等危症"——意思是得过心梗的人和糖尿病人，心血管风险处在同一量级。所以血糖只是明面上的数字，血脂那条悄悄铺垫的"血管暗线"，才更该盯紧。

> 数字来自人群研究，用来建立"该重视"的意识，不等于某个人一定如此。是否需要用药、目标定多少，请遵医嘱。

## 二、先分层，后定标：糖尿病人的血脂目标不是一个数

同样是糖尿病，风险高低并不一样，目标值自然也不同：

- <strong>高危</strong>：确诊糖尿病但无 ASCVD， LDL-C 一般要求低于 <strong>2.6 mmol/L</strong>；
- <strong>极高危</strong>：病程≥10 年，或合并高血压、肾脏靶器官损害，LDL-C 低于 <strong>1.8 mmol/L</strong> 且较基线下降超过 50%；
- <strong>超高危</strong>：已得过脑梗、冠心病等 ASCVD，LDL-C 低于 <strong>1.4 mmol/L</strong> 且降幅超过 50%。

（依据《国家基层糖尿病患者血脂管理指南（2025 版）》与《中国血脂管理指南（2023 年）》）

所以拿到化验单，别只看有没有"箭头"。更该问医生一句："按我的危险分层，这个数达标了吗？"

## 三、降脂不是"吃一种药"就够，而是阶梯联合

指南的思路很清楚——<strong>生活方式打底、他汀为基石、按分层定目标、阶梯联合</strong>：

1. <strong>基石</strong>：中等强度他汀作为起始治疗；
2. <strong>不够就联合</strong>：未达标时，在医生指导下加用胆固醇吸收抑制剂（如依折麦布，可让 LDL-C 在原有基础上再降约 18%~20%）；
3. <strong>仍不够</strong>：由上级医院评估加用 PCSK9 抑制剂。

两个特别提醒：

- <strong>用药后要复查</strong>。开始或调整降脂治疗后，一般 4~12 周复查血脂，同时看肝酶、肌酶；出现肌肉酸痛、乏力、恶心厌油，别硬扛，及时就诊。
- <strong>降到"正常"也别擅自停药</strong>。糖尿病人的降脂是长期的，一停，血管保护也就没了。指南还特别说明，即便血糖偏难控制，也不推荐糖友因此停掉他汀——它对心血管的保护，远大于那点血糖波动。

## 四、2025 年的新进展：给"他汀吃不了"的人多一条路

"一吃他汀就浑身疼，是不是就没药能降血脂了？"门诊里这类"他汀不耐受"的人不少。近两年的指南更新，给这条路开了新出口：

- <strong>更早联合</strong>：2025 年欧洲心脏病学会（ESC）血脂指南更新强调，对高危以上人群，主张起始阶段就考虑联合降脂，而不是等单药失败再加；但他汀仍是基石，新药更多是补位、强化，而非取代。
- <strong>新的选择</strong>：指南提到一类叫<strong>贝派地酸</strong>的药物，通过肝脏特异代谢，避开他汀常见的肌肉不适；在不能耐受他汀的人群中，有研究观察到主要心血管事件风险下降约 13%。"胆固醇吸收抑制剂 + 贝派地酸"这种不含他汀的组合，可使 LDL-C 下降约 38%，且对血糖影响较小。

需要说清楚的是：这些属于前沿进展，<strong>贝派地酸在国内的获批状态与适应证，以我国药品监管部门的批准为准</strong>，别自行托人买药、更别照着科普自己配药。真的因为他汀不舒服，正确做法是到心内科或血脂门诊，让医生评估后再决定换药还是联合。

## 五、记住这五件事

血糖、血脂、血压要"三高共管"。落到行动上，就五件事：

1. 每年至少查一次血脂四项；
2. 按危险分层确定目标，别只盯"箭头"；
3. 规范用药，他汀打底、必要时联合；
4. 定期复查血脂、肝酶、肌酶；
5. 生活方式永远打底——少吃饱和与反式脂肪、每周 150 分钟中等强度运动、把体重管住。

每个人的年龄、病程、并发症都不同，目标值和用药方案也不一样。本文为健康科普，属一般性原则，<strong>个体差异大，不能替代面诊，具体请遵医嘱就诊</strong>；不作诊断结论与疗效承诺，急症请拨打 120。

---

### 参考资料（出处 + 年份）

1. 《国家基层糖尿病患者血脂管理指南（2025 版）》，中华内科杂志，2026，65(01):9-17，DOI:10.3760/cma.j.cn112138-20250905-00523。
2. 《糖尿病患者血脂管理中国专家共识（2024 版）》。
3. 《中国血脂管理指南（2023 年）》，中华心血管病杂志/中华医学杂志，2023。
4. 2025 ESC 血脂异常管理指南重点更新（据严道医声网 2025 报道）。
5. 《在更广泛人群中及早启动联合降血脂药治疗》，中华高血压杂志，2025。
6. 环球时报健康客户端，2024-12-20（ADA《2025 糖尿病管理标准》"三高共管"解读）。`
  },

  {
    slug: "aortic-dissection-2026-11-25",
    title: "血压高了十几年，血管会从哪里\"裂开\"？——认识主动脉夹层",
    date: "2026-11-25",
    tags: ["高血压", "主动脉夹层", "胸痛", "急救", "心血管科普"],
    author: "孟自力",
    summary: "血压长期偏高，最凶险的结局之一不是\"血管爆掉\"，而是主动脉从内壁裂开、形成假腔。本文讲清它为什么会裂、痛法和心梗差在哪、\"两臂血压差\"为什么不能用来排查，以及从发病到进医院那十个半小时该做什么。科普参考，个体差异大，请遵医嘱就诊。",
    body: `## 开场：门诊里最难回答的一个问题

「大夫，我这血压高了十几年，也没啥感觉。就算天天量、天天记，它最后到底会把我怎么样？」

这句话不好回答。说「会中风、会心梗」，大家都听腻了；可在这两个熟面孔之外，还有一个更快、更狠、也最容易被耽误的结局——<strong>主动脉夹层</strong>。

它不像心梗那样家喻户晓，却在临床上一次次把人推到生死线上。更麻烦的是，它最典型的求救信号，常常被当成「累着了」「胃不舒服」「颈椎不好」。

这篇文章，把三件事讲清楚：<strong>它为什么会裂、它的痛和心梗差在哪、那十个半小时该做什么。</strong>

---

## 一、不是"爆开"，是先"裂开"

很多人以为血压高的尽头，是血管「啪」一下爆掉。其实更常见的一幕，是它<strong>先从里面裂开</strong>：血不往外流，而是冲进血管壁里头，把一根管子劈成了两条道。

主动脉是身上最粗的一根血管，管壁分三层：<strong>内膜、中膜、外膜</strong>。中膜里全是有弹性的纤维，像一根橡皮筋，替你缓冲每一次心跳。

血压常年偏高，这层橡皮筋就被一点点拉松、拉断。某一天，内膜出现一个小破口，高压的血钻进去，沿着管壁一路撕开，撑出一条新的通道——医学上叫「<strong>假腔</strong>」。

假腔越撑越大，会把原来的真腔压扁。心、脑、肾、腿的血都从真腔走；压扁了，就缺血。要是再往外层破，就是大出血。

所以它不是被「撑爆」的，是被十几年的压力<strong>磨薄了，再从里面裂开</strong>的。

---

## 二、三个数字，看清它离我们有多近

| 数字 | 含义 | 出处 |
| --- | --- | --- |
| 约 <strong>2.8/10 万</strong> | 我国急性主动脉夹层年发病率（男性 3.96、女性 1.59） | 《中国心血管健康与疾病报告 2022》，基于 2015—2016 年超 3 亿人群医保数据 |
| <strong>51.8 岁</strong> | 我国夹层患者平均年龄，比欧美年轻约 10 岁 | Sino-RAD 注册研究 |
| <strong>76%—79%</strong> | 我国夹层患者合并高血压的比例 | Sino-RAD；中国心血管外科 20 年数据解读 |

这三条放在一起，说的是同一件事：<strong>这是一个主要落在中青年男性身上、和高血压高度绑定的病。</strong>

还有一个容易被忽略的触发因素——<strong>冷</strong>。一项覆盖 11 个城市、14 家医院、8182 例患者的病例交叉研究发现：与 28℃ 相比，<strong>−10℃ 时发病的 OR 为 2.84</strong>；<strong>气温降低 7℃ 后 6 天内，累积 OR 为 2.66</strong>。

> 请注意：这是<strong>群体层面的观察性数据，不是个人风险倍数</strong>。它的意思是「冷天这类事件会更多」，不是「降温 7 度你就会得」。

---

## 三、痛法：心梗是"压"，夹层是"撕"

胸痛、背痛，多数人第一反应是心梗。但有一种痛，起病那一秒就到顶，之后一直撕着——这时候要先想到另一个病。

记住三个词：<strong>突然、到顶、会走</strong>。

| | 心梗 | 主动脉夹层 |
| --- | --- | --- |
| 性质 | 压榨、发闷，像石头压在胸口 | 撕裂、刀割 |
| 起病 | 常逐渐加重 | 毫无预兆，<strong>一秒到最痛</strong> |
| 走向 | 多在胸骨后、可放射至左肩臂 | <strong>会"走"</strong>：前胸→后背→腰→腿 |
| 伴随 | 大汗、恶心、气短 | 大汗、晕厥、偏瘫、下肢无力、腹痛 |

国内 1812 例急性夹层的资料里，<strong>88.1% 有疼痛，70.3% 为突发疼痛</strong>；A 型患者中前胸痛 76.3%、背痛 66.8%，<strong>迁移痛（"会走"的痛）占 12.3%</strong>——每八个人里大约有一个。

还有两种最容易漏：

- <strong>只有背痛或肚子痛</strong>，被当成胃病、腰肌劳损、泌尿系结石；
- <strong>根本不痛</strong>，直接晕倒、偏瘫、说不出话（无痛性夹层在亚洲人群并不罕见，不同队列报告 4.5%—17%）。

---

## 四、三个流传很广的"自查法"，都靠不住

### 误区一：量两臂血压，差 20 就是夹层

这个说法流传极广，但它<strong>既不能定，也不能排</strong>。

- 真得了夹层的人里，<strong>只有约 30%</strong> 出现两臂收缩压差 >20 mmHg（敏感度约 30%，特异度约 87%）；
- 而<strong>普通人群里也有约 14%</strong> 存在 ≥20 mmHg 的差值。

也就是说：<strong>差，不能定；不差，也不能排除。</strong> 它只有在医生已经高度怀疑时，才是一个"加分项"。

### 误区二：心电图正常，就不是大事

夹层患者中约 <strong>30% 心电图完全正常</strong>，19% 有 ST-T 改变，7% 合并心肌梗死——因为夹层可以累及冠状动脉开口，伪装成心梗。

<strong>一张正常的心电图，排除不了夹层。</strong>

### 误区三：先躺一躺、揉一揉、贴张膏药

这是最贵的一句话。夹层不会「自己过去」，而每拖一小时，风险都在上升：未经手术治疗的急性 A 型夹层，<strong>发病 24 小时内病死率每小时增加 1%—2%，发病 1 周病死率超过 70%</strong>（2017 中国专家共识）。

---

## 五、那十个半小时，丢在哪

中国首个急性 A 型夹层多中心注册研究（10 家中心、1058 例，JACC: Asia 2022）显示：患者<strong>从发病到到达医院，平均 10.6 小时</strong>；而从进急诊到开始手术，平均 13 小时。作为对照，国际注册研究中「诊断到手术」平均 4.3 小时。

这十个半小时，多半不是丢在路上，而是丢在三个「等」上：

1. <strong>等它自己好</strong>——先躺一躺、含片药、贴张膏药看看；
2. <strong>等家里人</strong>——自己开车，或者打车，路上疼得更厉害、血压掉下去，车里没有人能救；
3. <strong>等错科室</strong>——当成颈椎病去按摩，当成胃病去消化科，当成心梗在那儿等心电图。

### 该做的是三件

- <strong>停</strong>：立刻停下手里的事，别用力、别走动、别爬楼；
- <strong>打</strong>：呼叫急救，说清「<strong>突然的、撕裂样的胸背痛，我有高血压</strong>」；
- <strong>说清去处</strong>：去能做<strong>主动脉 CTA</strong> 的医院——这句话，急救人员听得懂。

关于用药，只有一句：平时吃的阿司匹林、华法林这类药，<strong>别自己加，也别自己停</strong>，把药盒一起带上，交给医生判断。

---

## 六、平时怎么防：四件不花钱的事

1. <strong>药别断</strong>。血压控制是夹层预防里最实在的一环，冬天尤其别自行减量、停药。
2. <strong>别猛地起身、别在寒风里搬重物</strong>。屏气用力那一下，血压会陡升（这一点在《血压的三次"陡坡"》里详细讲过）。
3. <strong>把家族史说给医生听</strong>。马凡综合征、主动脉瓣二叶畸形、既往主动脉手术史、家族里有人年轻时猝死——这些都要主动讲。
4. <strong>已知主动脉增宽的人，按医生定的节奏复查</strong>。2024 ESC 指南建议急性主动脉综合征后于 1、3、6、12 个月复查影像，稳定后每年一次。

---

## 写在最后

这篇文章不想让你害怕——<strong>绝大多数胸背痛都不是夹层</strong>，它的年发病率只有约 2.8/10 万。

它想让你记住的是：<strong>当那种"突然、到顶、会走"的痛出现时，别替它打折扣。</strong>

血压这件事，怕的从来不是某一次的高，是十几年没人管的那条「平均线」。

> <strong>免责声明</strong>：本文为健康科普，不能替代诊疗，不构成诊断结论与用药建议。个体差异很大，具体请遵医嘱就诊。如出现突发撕裂样胸背痛、大汗、晕厥、肢体无力，请立即呼叫急救，不要自行前往医院。

---

### 主要参考出处

1. 国家心血管病中心.《中国心血管健康与疾病报告 2022》4.10 主动脉疾病（发病率、年龄、寒冷与发病风险）.
2. 中国医师协会心血管外科分会大血管外科专业委员会.《主动脉夹层诊断与治疗规范中国专家共识》. 中华胸心血管外科杂志, 2017, 33(11): 641-654.
3. 中国首个急性 A 型主动脉夹层多中心注册研究. JACC: Asia, 2022（1058 例；院前延误 10.6 小时）.
4. 《2024 年 ESC 外周动脉和主动脉疾病管理指南》解读. 中国循证医学杂志, 2024.
5. 《主动脉夹层围术期药学监护专家共识》. 广东省药学会, 2025-01.
6. Um SW, Ohle R, Perry JJ. Bilateral blood pressure differential as a clinical marker for acute aortic dissection. Emerg Med J, 2018, 35(9): 556-558.`
  },

  {
    slug: "weibo-5-2026-11-27",
    title: "心血管科普五则（2026-11-27）｜\"洛尔\"类药不能骤停、他汀服药时间、血压正常高值怎么处理、造影后手腕针眼、6分钟步行试验",
    date: "2026-11-27",
    tags: ["微博日更", "心血管科普", "用药安全", "血压管理", "心脏康复"],
    author: "孟自力",
    summary: "长期吃\"洛尔\"类药为什么不能突然停、他汀该早上吃还是晚上吃、血压 130-139/85-89 要不要治、造影后手腕穿刺点该观察什么、6 分钟步行试验能看出多少心脏储备——5 条微博科普合集。",
    body: `> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。涉及用药、手术与检查方案，请遵医嘱由心内科或相关专科医生评估。

## 一、吃"洛尔"类药，千万别突然停

美托洛尔、比索洛尔这类 β 受体阻滞剂，长期服用后心脏已适应被"减速"的状态，突然停药可能出现反跳：心率骤快、血压升高、心绞痛加重，甚至诱发心梗。需要停药或减量时，应由医生指导用数天到数周逐步递减。

<strong>提醒：</strong> 出差旅游前先备足药量；若出现明显乏力、静息心率低于 50 次/分或气喘加重，及时就诊调整，而不是自行停掉。

## 二、他汀到底早上吃还是晚上吃

关键看品种：辛伐他汀、洛伐他汀、氟伐他汀半衰期短，而人体夜间合成胆固醇最旺，建议晚上服；阿托伐他汀、瑞舒伐他汀作用时间长，每天固定任一时间服即可。比时间更重要的是坚持服药，漏服一次不必补双倍，想起来时按原计划继续。

<strong>提醒：</strong> 无论哪种他汀，都要定期查肝功能与血脂，出现不明原因的肌肉酸痛、乏力要主动告知医生。

## 三、血压 130-139/85-89 要不要治

这一区间叫"正常高值"，多数人首选生活方式干预：限盐到每天 5 克以内、减重、每周 150 分钟中等强度运动、限制饮酒、保证睡眠，坚持 3 至 6 个月再复评。若同时有糖尿病、慢性肾病、冠心病或靶器官损害，属高危，需更早用药。

<strong>提醒：</strong> 别把"还没到 140"当成放心信号，建议用臂式血压计每周测几天并记录，复诊带给医生看。

## 四、做完造影手腕那个针眼，要当心这几件事

经手腕桡动脉做造影或支架，术后加压包扎通常需数小时，期间手指可活动但别用力；24 小时内穿刺侧手臂避免提重物、拧毛巾和测血压。若出现手指发凉发紫、明显肿胀麻木，或穿刺点渗血鼓起，需立即告知医护。

<strong>提醒：</strong> 手腕处的小硬结多为局部血肿，大多能自行吸收，但若持续增大或疼痛加重，仍要复诊评估，别自行热敷按摩。

## 五、走 6 分钟，就能看出心脏储备够不够

6 分钟步行试验是评估心衰与心肺功能的常用方法：在平直走廊按自己能承受的最快速度走 6 分钟，记录距离，并留意是否气短、心慌、血氧下降。走得越短提示储备越差，临床常用于判断病情程度与疗效。

<strong>提醒：</strong> 这项测试要在病情稳定时做，近期胸闷加重、静息心率过快或血压很高时暂缓；把它当作随访对比指标，比单次结果更有意义。

---

<strong>作者：</strong> 孟自力　河北医科大学第一医院 心血管内科　主任医师

<strong>出诊时间：</strong> 每周二、周五全天（心脏中心 C 区 6 诊室）`
  },

  {
    slug: "silent-myocardial-ischemia-2026-11-29",
    title: "心肌缺血却不疼？读懂「无症状心肌缺血」这张哑巴警报",
    date: "2026-11-29",
    tags: ["无症状心肌缺血", "SMI", "冠心病", "糖尿病", "负荷试验", "ACIP", "心血管科普"],
    author: "孟自力",
    summary: "心肌缺血可以完全不痛——糖尿病患者与老年人最容易中招。本文讲清 SMI 的三种类型、为什么\"不疼\"、该怎么检查才不跑偏、ACIP 研究给出的治疗方向，以及哪些人需要通血管。科普参考，个体差异大，请遵医嘱就诊。",
    body: `## 门诊里最常见的两个极端

第一种人，拿着体检心电图"ST-T 改变"的报告，焦虑得整夜睡不着。

第二种人，确诊冠心病，却因为"从来不疼"而自行停药。

这两种反应背后，是同一个被误解的概念——<strong>无症状心肌缺血</strong>（SMI）：心肌缺血的客观证据躺在报告上，人却没有任何胸痛胸闷。

## 一、它是冠心病的另一副面孔

SMI 分三种类型：

- <strong>Ⅰ 型：完全无症状</strong>——无心绞痛、无心梗病史，多为体检偶然发现，约占 SMI 的 3%~5%，最容易被漏诊；
- <strong>Ⅱ 型：心梗后仍缺血</strong>——心肌梗死恢复期出现的无痛缺血，约占三分之一，预后最差；
- <strong>Ⅲ 型：心绞痛合并无痛发作</strong>——最多见。研究发现，有心绞痛的人，"无痛发作"的次数往往比"有痛发作"还多。

普通人群中 SMI 检出率约 2.5%~10%；COURAGE 试验中，13% 的冠心病入组患者在基线时完全无症状。

## 二、明明缺血，为什么不疼？

三个原因：

1. <strong>警报器失灵</strong>。糖尿病自主神经病变最典型——痛觉信号到了大脑，却"没人接听"。文献报道糖尿病患者无痛性心梗比例可达 20%~30%。高龄者痛阈也偏高。
2. <strong>缺血"不够痛"</strong>。血管狭窄是缓慢进展的，身体周围会修"侧支循环"当便道，缺血强度没达到痛觉阈值。
3. <strong>发作有生物钟</strong>。晨起 6~10 时是发作高峰——交感兴奋、血压心率同步冲高。

这些"哑巴发作"并不无害：反复缺血累积成"总缺血负荷"，可演变为心绞痛、心肌梗死、心力衰竭，严重者以猝死为首发表现。<strong>不疼，不等于没险。</strong>

## 三、怎么查：先算概率，再选工具

2024 年《中国慢性冠脉综合征患者诊断及管理指南》的思路很明确：

- 中低验前概率者首选<strong>负荷心电图</strong>；
- <strong>冠脉 CTA</strong> 敏感度 95%~99%，阴性预测价值高，适合排除诊断；
- 负荷超声、核素显像可定量缺血负荷；
- 必要时冠脉造影联合 FFR 明确功能学意义。

两条边界同样重要：

- <strong>动态心电图不推荐用于疑似冠心病的常规筛查</strong>（Ⅲ C 推荐）——它是已确诊患者评估缺血负荷的工具；
- <strong>无症状人群不常规做 CTA</strong>——辐射、造影剂与假阳性带来的焦虑，都是代价。

另外要记住：心电图"ST-T 改变"在中青年女性与老年人中很常见，多数不是冠心病。先找医生算验前概率，别自己吓自己，也别不当回事。

## 四、怎么治：从"止痛"升级为"消缺血"

里程碑式的 <strong>ACIP 研究</strong>（Circulation 1997）把 558 例有动态缺血证据的患者随机分为三组：只管症状的心绞痛导向药物、盯着缺血的缺血导向药物、血运重建。随访两年：

- 全因死亡率：6.6%、4.4%、<strong>1.1%</strong>（血运重建组最低，P<.02）；
- 死亡或心梗：12.1%、8.8%、<strong>4.7%</strong>。

但要讲清证据的边界：ACIP 是支架前时代、他汀尚未普及的小型研究。在现代强化药物治疗时代，血运重建的获益人群更聚焦于——

- <strong>高危解剖</strong>：左主干、三支病变、前降支近段；
- <strong>大缺血负荷</strong>或 LVEF 降低伴明确缺血证据；
- 规范药物仍反复缺血者。

低危解剖、缺血负荷小者，强化药物治疗同样能达标。

## 五、给普通读者的三句话

1. 有糖尿病、心梗史或多重危险因素的人，即使没有胸痛，也值得做一次规范的缺血评估。
2. 体检心电图异常，先请医生分层判断——过度检查与漏诊同样有害。
3. 确诊后的管理核心是<strong>药物＋危险因素＋按需复查</strong>——症状消失，从来不是停药的理由。

---

<em>本文为健康科普，不作诊断结论；个体差异大，具体方案请遵心内科医生面诊。</em>`
  },

  {
    slug: "weibo-5-2026-12-02",
    title: "心血管科普五则（2026-12-02）｜步速预警、握力自测、加工肉腊味、不吃早餐、腹式呼吸降压",
    date: "2026-12-02",
    tags: ["微博日更", "心血管科普", "健康自测", "健康饮食", "生活方式"],
    author: "孟自力",
    summary: "走路变慢可能是心脏在报警、握力藏着心血管的秘密、冬季腊味浅尝辄止、不吃早餐心脏也在买单、腹式慢呼吸可辅助降压——5 条微博科普合集。",
    body: `> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。涉及用药、手术与检查方案，请遵医嘱由心内科或相关专科医生评估。

## 一、走路变慢，可能是心脏在报警

步速被称为"第六生命体征"，它综合反映心肺耐力、肌肉力量与整体健康状态。研究提示步速明显变慢者心血管事件风险升高，而保持较快步速者长期获益更明显。

<strong>提醒：</strong> 可在熟悉的平路段自测，若比同龄人明显变慢、走快就喘、稍走就累，别只当"年纪到了"，应做心肺与血管评估；每天快走约 30 分钟，强度以能说话、不能唱歌为宜。

## 二、握力大小，藏着心血管的秘密

握力不只是手劲，它是全身肌肉量与营养状态的"体检窗口"。研究提示握力下降与心血管事件、全因死亡风险升高相关，也常被用于肌少症筛查。

<strong>提醒：</strong> 可用握力计自测，亚洲常用参考线为男性低于约 28 公斤、女性低于约 18 公斤需关注；握力明显下降时，留意体重下降、胃口变差；规律抗阻训练加足量蛋白质可改善。练力量，同样是在护心。

## 三、香肠腊肉好吃，血管却不爱

香肠、腊肉、培根、火腿等加工肉制品通常高盐、高饱和脂肪，并含亚硝酸盐类添加剂。研究提示常吃加工肉与冠心病、高血压风险升高相关，权威机构也建议限制摄入。

<strong>提醒：</strong> 眼下正是腊味季，尝味即可，别当日常主菜；一周不超过一两次，每次别贪多；搭配新鲜蔬菜、多喝水；高血压、心衰患者更要警惕这口"隐形盐"，浅尝辄止为好。

## 四、不吃早餐，心脏也在买单

长期不吃早餐，上午常出现血糖波动、交感神经兴奋，研究提示不吃早餐的人群高血压、肥胖与心血管风险偏高，血脂代谢也更易紊乱。

<strong>提醒：</strong> 早餐尽量规律，安排在起床后一两个小时以内；主食加蛋白质（鸡蛋、牛奶、豆制品）再加蔬果是较合理的搭配；高血压患者晨峰血压本就偏高，更不宜空腹硬扛；前一晚吃太晚时，早餐可清淡少量，但别长期省略。

## 五、慢呼吸，能帮着降压吗

长期精神紧张会让交感神经持续兴奋，推动血压升高。研究提示每天坚持慢而深的腹式呼吸，对血压有轻度辅助改善作用，可作为生活方式干预的一部分，但不能替代降压药。

<strong>提醒：</strong> 每天练 1-2 次、每次约 10 分钟；鼻吸气 4 秒腹部鼓起，缓慢呼气 6 秒；安静环境练习，避免过度憋气；血压仍高者务必按医嘱规律服药，呼吸练习是"帮手"，不是"替身"。

---

<strong>作者：</strong> 孟自力　河北医科大学第一医院 心血管内科　主任医师

<strong>出诊时间：</strong> 每周二、周五全天（心脏中心 C 区 6 诊室）`
  },

  {
    slug: "cmd-inoca-guide",
    title: "造影「正常」，为什么还胸痛？——认识冠状动脉微血管疾病",
    date: "2026-11-25",
    tags: ["冠心病", "诊疗规范"],
    author: "孟自力",
    summary: "因胸痛做冠脉造影的人里，约一半没有阻塞性狭窄——其中相当一部分是\"冠脉微血管功能障碍\"（CMD）。它不是\"心脏神经症\"，是有客观检查、有事件风险的正经病。本文按 2024 ESC 指南讲清诊断三层楼、四个表型与按型用药，并解读 2025 年 WARRIOR 研究该怎么读。",
    body: `"大夫，我做了造影说血管没事，可胸痛还是老样子——是不是我精神作用？"门诊上，这个问题几乎每周都会遇到。答案通常相反：<strong>造影有盲区，问题可能出在造影看不见的那一层</strong>。

冠脉像一棵树：造影看到的是"树干"（心外膜大血管，直径 ≥0.5 mm），真正给心肌供血的是无数"枝叶"——微血管。它们比 0.5 mm 更细，再高清的造影也看不见。2024 年 ESC 慢性冠脉综合征指南正式把这类"缺血伴非阻塞性冠脉疾病"（INOCA/ANOCA）写入诊断路径，核心机制就是<strong>冠脉微血管功能障碍（CMD）</strong>。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。反复胸痛请遵医嘱就诊，由具备功能学评估经验的心内科团队评估。

## 一、它有多常见：约一半造影者"没有阻塞"

因心绞痛接受冠脉造影的人中，约一半没有阻塞性狭窄，女性占比约一半。这不是小众问题。更重要的是它<strong>并不"良性"</strong>：随访研究显示这类患者 5 年内心梗、卒中、再住院的风险真实存在（WARRIOR 研究中约 16%~18%），反复的检查与急诊也带来沉重负担。

临床上常见的三种坏结局：被告知"没病"而停药失访；在没有狭窄的地方反复放支架；被简单归为"焦虑"。三种都源于对这一层疾病的陌生。

## 二、为什么会"供不上血"：四个表型

CMD 不是一个病，而是一组机制，常混合存在：

| 表型 | 机制 | 检查线索 |
| --- | --- | --- |
| 结构型 | 小动脉壁增厚、毛细血管稀疏，最大充血血流上不去 | IMR≥25 |
| 功能型 | 内皮一氧化氮减少、静息血流代偿性升高、储备不足 | CFR<2.0 |
| 血管痉挛型 | 血管平滑肌高反应，静息或夜间发作 | 乙酰胆碱激发阳性 |
| 后果 | 反复缺血→心肌顿抑、舒张功能下降 | 可进展为 HFpEF |

一句话：大血管决定"能不能通"，微血管决定"通得够不够"。

## 三、怎么查：三层楼，顺序不能反

1. <strong>先排除大血管</strong>：冠脉 CTA 或造影＋FFR/iFR——这一步是地基，跳过它直接谈"微血管"容易误诊。
2. <strong>再证明缺血</strong>：负荷超声（可测前降支 CFR）、PET 心肌血流、心脏磁共振灌注——都比单纯运动心电图可靠。
3. <strong>最后分型（金标准）</strong>：导管内导丝测 CFR、IMR＋乙酰胆碱激发试验。2024 ESC 对"持续症状＋非阻塞＋优化治疗后仍有症状"的患者给出 Ⅱa 类推荐。

<strong>三个阈值记牢</strong>：CFR<2.0＝血流储备下降；IMR≥25＝微血管阻力升高；低剂量乙酰胆碱诱发胸痛伴心电图改变＝微血管痉挛。

<strong>2025 年国内新工具</strong>：《心磁图诊断冠状动脉微血管疾病临床应用专家共识（2025 版）》发布——无辐射、可重复，适合筛查与随访；共识同时明确其定位是辅助筛查，不能替代造影与有创生理学检测。

## 四、怎么治：为什么放不了支架，药物怎么按型选

<strong>支架与搭桥的作用范围是 ≥0.5 mm 的大血管。</strong> 微血管病变既不是支架的适应证，硬放还可能损伤分支——"放一个试试"不是理由。治疗主力是按表型用药：

| 表型 | 首选方向 | 注意 |
| --- | --- | --- |
| 结构型 | 他汀＋ACEI/ARB 改善重构，可加尼可地尔 | 长期坚持 |
| 功能型 | β 受体阻滞剂降低静息血流 | 可考虑伊伐布雷定 |
| 痉挛型 | 钙拮抗剂一线，必要时硝酸酯 | β 阻滞剂慎用（可能加重痉挛） |
| 症状残留 | 尼可地尔、雷诺嗪等 | 处方药，遵医嘱 |

所有表型的共同底座：他汀＋ACEI/ARB＋戒烟控压控糖。CorMicA 研究（151 例）证实，按生理学分型给药能实实在在改善心绞痛评分与生活质量。

<strong>2025 年关键证据怎么读</strong>：WARRIOR 研究（ACC 2025，2476 例女性、随访 5 年）显示，"高强度他汀＋最大耐受剂量 ACEI/ARB＋阿司匹林"的强化方案未显著降低主要心血管事件（HR 1.13）。正确解读：这是一个"中性但不否定"的试验——入组不足、约半数常规组实际接受了类似治疗；研究作者明确强调<strong>不能据此停用他汀或 ACEI/ARB</strong>。它真正的启示是：按"人口学"给强化治疗不够，要按"表型"给精准治疗。

## 五、禁忌与误区清单

- ✘ 无狭窄放支架——解决不了微血管问题；
- ✘ 乙酰胆碱激发的禁忌：严重左主干/三支病变、急性心梗不稳定期、严重哮喘、未控制的室性心律失常；
- ✘ 痉挛型误用 β 阻滞剂——方向错了越吃越痛；
- ✘ 把"造影正常"当作停药与失访的理由——长期可进展为 HFpEF；
- ✘ 运动不个体化——过度剧烈运动可能加重微血管缺血。

## 六、随访：目标是拦住 HFpEF

- <strong>症状日记</strong>：发作时间、诱因、硝酸甘油使用次数——比"最近还行"有用得多；
- <strong>三个达标</strong>：血压 <130/80 mmHg、LDL-C 按危险分层达标、彻底戒烟控体重；
- <strong>复查节奏</strong>：3 个月评估症状与耐受，6~12 个月复查负荷影像或心磁图，每年全面评估；
- <strong>预警信号</strong>：活动耐量进行性下降、夜间憋醒、下肢水肿——提示可能从"微血管缺血"走向"舒张性心衰"，需提前评估。

胸痛查不出狭窄，不是没有病，而是还没查到该查的层。带着造影报告，找对医生，把分型搞清楚——这就是这一步最重要的事。

## 参考资料

1. 2024 ESC Guidelines for the management of chronic coronary syndromes——INOCA/ANOCA 诊断路径与 Ⅱa 推荐。
2. CorMicA 试验（Circulation 2020）——分型分层治疗改善心绞痛与生活质量。
3. WARRIOR 试验（ACC.25 Late-Breaking Clinical Trials, 2025）——2476 例女性、5 年 MACE 与作者解读。
4. 《心磁图诊断冠状动脉微血管疾病临床应用专家共识（2025 版）》——无创筛查与随访定位。
5. 2024—2025 年 ANOCA/INOCA 相关综述（JCM/JCDD 等）——CFR、IMR 阈值与分型用药。`
  },

  {
    slug: "fish-oil-triglycerides",
    title: "甘油三酯高，普通鱼油能替处方药？",
    date: "2026-10-18",
    tags: ["血脂异常", "药物治疗"],
    author: "孟自力",
    summary: "看到甘油三酯升高就买鱼油，希望既降血脂又防心梗。但\"都含 Omega-3\"，不代表成分、剂量和临床效果一样。讨论预防心血管事件，必须把普通补充剂、特定处方制剂和本人风险分开看。",
    body: `拿到血脂报告，看到甘油三酯升高，有些人便去买鱼油，希望既降血脂又预防心梗。但"都含 Omega-3"，不代表成分、剂量和临床效果一样。讨论预防心血管事件时，必须把<strong>普通补充剂、特定处方制剂和患者本人的风险</strong>分开看。

## 一、先看整体风险，不是见高就加药

甘油三酯只是血脂管理的一部分。医生还要看是否已有冠心病等疾病、LDL-C 控制得如何，以及饮酒、体重、血糖和其他可能影响指标的因素。基础治疗和生活方式要持续管理，不能买了鱼油就停掉他汀，或认为饮食、运动从此无关紧要。

一次化验偏高，也不自动构成使用某种药物的理由。复诊时带上空腹血脂结果、原有处方和正在服用的补充剂清单。

## 二、指南支持的是特定制剂与特定人群

2025 年 ESC/EAS 血脂异常指南重点更新提出：对于心血管高危或极高危、使用他汀后空腹甘油三酯仍为 <strong>135—499 mg/dL（约 1.52—5.63 mmol/L）</strong> 的人，可考虑联合高剂量二十碳五烯酸乙酯（即 icosapent ethyl，处方纯 EPA 制剂），以降低心血管事件风险，推荐类别 <strong>Ⅱa 类、证据等级 B 级</strong>。

Ⅱa 类的意思是"应考虑"，不是人人必须服用。指南研究方案为每日两次、每次 2 克，但这不是大众自行照抄的处方；实际用药需结合适应证、风险和当地获批说明书。上述范围也不能替代严重高甘油三酯血症的专门诊疗。

> <strong>提示：</strong> 降血脂管理的是长期风险，不只是化验单上的一个箭头。

## 三、为什么不能换算成"多吃几粒鱼油"

REDUCE-IT 随机试验支持特定纯 EPA 处方制剂用于相应人群；STRENGTH 试验使用的 EPA 与 DHA 复合制剂，则没有显示降低主要心血管事件。两项研究不是直接头对头比较，但足以提醒我们：不能把一种制剂的结果，推广为"所有鱼油都有相同作用"。

2019 版指南已讨论高剂量处方 EPA；2025 年属于重点更新，并非首次证明"鱼油护心"。新证据更要求区分制剂，而不是按包装上"深海""高纯度"等字样判断疗效。

## 四、保健品没有风险？

不能这样想。是否需要处方 EPA，应同时评估获益、房颤及出血等安全问题，尤其要说明是否正在使用抗凝或抗血小板药。不要自行加量，也不要以补充剂代替医生开具的降脂药。

请让医生解释："我的治疗目标是什么，为什么选择这项治疗"。出现<strong>持续胸痛、严重呼吸困难、晕厥或疑似卒中</strong>，立即呼叫 <strong>120</strong>，不能用鱼油等产品替代急救。

> <strong>医学提示：</strong> 本文为健康科普，不能替代面诊与个体化诊疗。降脂治疗方案请由医生结合风险分层与适应证制定。

<strong>参考资料</strong>
2025 Focused Update of the 2019 ESC/EAS Guidelines for the management of dyslipidaemias（DOI: 10.1093/eurheartj/ehaf190）；REDUCE-IT（NEJM, 2019, DOI: 10.1056/NEJMoa1812792）；STRENGTH（JAMA, 2020, DOI: 10.1001/jama.2020.22258）。

---

> <strong>📱 本文同步发布于微信公众号「心血管前沿」</strong>
>
> 关注公众号可第一时间收到更新；本文的公众号版本当前位于草稿箱、待群发，群发后原文链接将在此处更新。您也可在微信中搜索「心血管前沿」关注孟自力医生的公众号，获取更多心血管科普。

关于血脂异常与药物治疗的更多内容，可回到科普主页 [「预防保健」](../index.html#prevent) 与 [「常见问答」](../index.html#faq) 板块查阅。`
  },

  {
    slug: "weibo-5-2026-11-28",
    title: "心血管科普五则（2026-11-28）｜地高辛中毒信号、肺动脉高压早筛、心包积液解读、声音嘶哑查心脏、养宠物与心血管",
    date: "2026-11-28",
    tags: ["微博日更", "心血管科普", "用药安全", "体检报告", "健康生活方式"],
    author: "孟自力",
    summary: "服地高辛的人要警惕哪些中毒信号、反复气短晕厥为何要筛查肺动脉高压、心脏超声报\"心包积液\"先别慌、声音嘶哑久不愈可能提示心脏问题、养猫养狗对心血管的利与弊——5 条微博科普合集。",
    body: `> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。涉及用药、手术与检查方案，请遵医嘱由心内科或相关专科医生评估。

## 一、服地高辛，警惕"黄视"这些信号

地高辛常用于心衰与房颤，治疗窗窄，过量易中毒。早期信号是食欲减退、恶心呕吐；特征性表现是看东西发黄发绿、有闪光感；还可出现新发心慌、脉搏明显变慢或忽快忽慢。老年人、肾功能减退、腹泻脱水或新加某些抗生素时更易发生。

<strong>提醒：</strong> 出现任一信号应先停药并尽快就诊，查血药浓度与心电图；剂量调整须听医生的，切勿自行加量。

## 二、反复气短晕厥，别漏了肺动脉高压

肺动脉高压是肺血管压力持续升高的疾病，早期症状不特异：活动后气短、乏力，逐渐出现胸痛、头晕甚至晕厥，晚期可见口唇发绀、下肢浮肿。它可独立发生，也可继发于先心病、结缔组织病等。

<strong>提醒：</strong> 年轻人反复不明原因气短、晕厥，除查心肺外，应做心脏超声估测肺动脉压力，确诊金标准是右心导管检查；早诊断、规范治疗，预后可明显改善。

## 三、心脏超声报"心包积液"，先别慌

心包是包在心脏外的双层膜，正常含少量润滑液体。心脏超声报"少量积液"且无症状者，多为生理性或病毒感染后遗留，定期复查即可。若为中大量积液，或伴胸闷气短、心率快、血压偏低、颈静脉充盈，要警惕心包填塞，尽快就诊查因：感染、甲减、免疫病、肿瘤等均可引起。

<strong>提醒：</strong> 看报告先关注积液量与有无症状，不必恐慌也不可放任不管。

## 四、嘶哑久不愈，别忘了查查心脏

声音嘶哑多见于感冒、用嗓过度，但若持续超过两周、喉镜未见病变，要想到心脏原因：明显扩大的左心房或升主动脉瘤可压迫喉返神经引起嘶哑。这类情况常伴心慌、活动后气短，或有瓣膜病、多年高血压病史。

<strong>提醒：</strong> 瓣膜病、高血压患者出现不明原因嘶哑，建议加做心脏超声与胸部 CT；嘶哑是"信号"而非病因，找到背后的压迫来源才是关键。

## 五、养猫养狗，对心脏也有好处

多项观察研究提示，养宠物与更多体力活动、更低心理压力相关：养狗者日常步行量普遍更高，孤独感更低，而这些均与心血管健康正相关。养宠物不是"药"，不能替代药物与体检；同时要防过敏、抓咬伤和弓形虫等感染，老人、孕妇与免疫力低下者接触需谨慎。

<strong>提醒：</strong> 不妨把遛狗固定为每天的"处方运动"，把陪伴当减压，但规律体检才是护心根本。

---

<strong>作者：</strong> 孟自力　河北医科大学第一医院 心血管内科　主任医师

<strong>出诊时间：</strong> 每周二、周五全天（心脏中心 C 区 6 诊室）`
  },

  {
    slug: "pfo-diagnosis-treatment-2024",
    title: "卵圆孔未闭（PFO）：诊断与治疗，2024年指南怎么说",
    date: "2026-10-24",
    tags: ["医学科普", "PFO", "卒中"],
    author: "孟自力",
    summary: "每4个成年人就有1个心脏\"没长严实\"。卵圆孔未闭绝大多数终身无症状，但可能与不明原因脑梗相关。一文讲清：谁要警惕、怎么查、哪些情况指南推荐封堵、哪些仍在研究。",
    body: `## 一、先回答一个扎心的问题

先问个问题：你或者家里人，有没有反复头痛、晕倒，查了半天却没查出毛病？

如果有，今天这个话题值得您花五分钟看完——<strong>卵圆孔未闭</strong>，简称 <strong>PFO</strong>（Patent Foramen Ovale）。

流行病学数据显示：<strong>约每 4 个成年人中，就有 1 个存在未闭的卵圆孔</strong>。它平时不声不响，绝大多数人终身无症状；但在特定情况下，它可能成为<strong>不明原因脑梗死</strong>的"隐形通道"。

## 二、什么是卵圆孔未闭？

卵圆孔是胎儿期心脏左右心房之间的生理性通道。胎儿通过它实现特殊的血液循环，出生后这个通道大多会自然闭合，<strong>多数人在 3 岁以内完成</strong>。

但有约四分之一的人，这个通道没有长严实，留下一条"缝"——这就是卵圆孔未闭。

<strong>关键点：PFO 不是先天性心脏病里那种"心脏破了"的洞。</strong> 它是胚胎结构退化的"残留"，不是后天裂伤，也不会自己恶化成别的心脏病。

## 三、为什么心脏上的"小缝"能引发脑梗？

机制上称为「<strong>反常栓塞</strong>」（paradoxical embolism）：

当咳嗽、用力、憋气等动作导致右心房压力短暂升高时，静脉系统里的小栓子（本应被肺"过滤"掉）可能<strong>抄近道</strong>从未闭的卵圆孔进入左心，随动脉血流直达脑部，引起缺血性卒中。

![PFO 与反常栓塞示意图](img/PFO-cover-2026-10-24.jpg)

因此，PFO 主要与以下情况相关：

- <strong>不明原因（隐源性）缺血性卒中</strong>，尤其是中青年患者；
- <strong>先兆偏头痛</strong>（关联性存在，但因果关系仍有争议）；
- <strong>神经减压病</strong>（潜水员）；
- 少见的<strong>斜卧呼吸-直立性低氧血症</strong>。

## 四、哪些人要警惕？

如果您或家人属于以下情况，建议到心内科就诊评估：

1. 年纪较轻（尤其 60 岁以下）发生过脑梗，查了常见原因（房颤、斑块、凝血异常等）却没找到明确解释；
2. 反复发作的先兆偏头痛，常规治疗效果不佳；
3. 有不明原因的晕厥或低氧表现；
4. 潜水爱好者出现过减压病相关症状。

## 五、怎么查？三种常用手段

| 检查 | 定位 | 特点 |
|---|---|---|
| 经颅多普勒发泡试验（cTCD） | <strong>筛查</strong> | 胳膊静脉注射激活盐水，超声监测脑部微泡信号；无创、快捷 |
| 经胸超声右心声学造影（cTTE） | 筛查/辅助 | 经胸超声观察右向左分流 |
| 经食道超声（cTEE） | <strong>金标准</strong> | 探头经食管紧贴心脏后方，显示最清晰，可测 PFO 大小、长度，指导治疗决策 |

临床通常从无创的 cTCD 或 cTTE 起步，需要精确评估时再做 cTEE。

## 六、治疗：分清"成熟方案"与"研究中"

这是本文最重要的一节。PFO 的治疗<strong>必须严格区分证据等级</strong>，不能一概而论。

### ✅ 成熟方案（指南强推荐）

<strong>18–60 岁、不明原因（隐源性）缺血性卒中且确诊 PFO 相关的患者：经导管封堵术联合抗血小板治疗，可降低卒中复发风险。</strong>

- 证据：RESPECT、CLOSE、REDUCE、DEFENSE-PFO 等多项随机对照试验（RCT）；
- 指南：2024 年欧洲卒中组织（ESO）指南、2024 年《卵圆孔未闭规范化诊疗中国专家共识》均作强推荐；
- 方式：经导管介入，用封堵器把"缝"堵上，创伤小、恢复快，不用开胸。

### ⚠️ 研究中 / 非标准适应证（勿夸大）

- <strong>以偏头痛为主要诉求的 PFO 封堵</strong>：MIST、PRIMA、PREMIUM 三项 RCT 的主要终点均未证实获益，仅汇总分析见有限阳性信号，目前属探索性领域；
- <strong>>60 岁人群的封堵</strong>：证据不足，需个体化评估；
- <strong>新型封堵器的长期预后</strong>：仍在随访研究中。

<strong>对那些宣称"封堵包治偏头痛""包好"的宣传，请保持警惕。</strong> 医学上没有"包好"的承诺，只有证据等级。

## 七、正确的就诊姿势

PFO 要不要处理、怎么处理，<strong>不是看一个报告就能定的</strong>。规范流程强调：

1. 先由神经内科明确卒中病因筛查是否完整；
2. 心内科结合影像学评估 PFO 的大小、分流程度与症状的因果关联；
3. <strong>心内科 + 神经内科多学科共同决策</strong>，排除其他干预方式后，再谈封堵。

## 八、小结

- 约 <strong>1/4</strong> 成年人存在 PFO，多数终身无症状，不必恐慌；
- 真正需要重视的是<strong>不明原因脑梗、先兆偏头痛、潜水减压病</strong>人群的筛查；
- 检查从 cTCD 发泡试验起步，<strong>金标准是经食道超声</strong>；
- 治疗分清两级：<strong>隐源性卒中 + PFO 是成熟方案（指南强推荐）；偏头痛封堵仍在研究</strong>；
- 一切决策交给心内科与神经内科的多学科评估。

---

<em>免责声明：本文为医学科普，仅供参考，不构成诊疗建议。具体检查与治疗方案请前往正规医疗机构，由心内科、神经内科医师评估后遵医嘱执行。</em>

<em>资料依据：2024 European Stroke Organisation (ESO) Guidelines on PFO after stroke；2024 ESC/EACVI/EHRA 共识（ESUS）；《卵圆孔未闭规范化诊疗中国专家共识》（中华心血管病杂志，2024）；RESPECT / CLOSE / REDUCE / DEFENSE-PFO 及 MIST / PRIMA / PREMIUM 等随机对照试验。</em>`
  },

  {
    slug: "bifurcation-lesion-pci-guide",
    title: "岔路口的「搭桥艺术」：冠状动脉分叉病变介入治疗一讲清",
    date: "2026-12-01",
    tags: ["冠心病", "介入治疗", "分叉病变", "心脏支架", "健康科普"],
    author: "孟自力",
    summary: "分叉病变是心脏支架手术里最考验策略的一类——约占全部 PCI 的 15%~20%。支架撑开主支时可能压住边支开口，因此要先看 Medina 三位分型，用造影和腔内影像评估边支是否值得保护，再决定「必要时双支架」还是「计划双支架」。本文讲清分型、诊断、治疗策略、适应证、禁忌与随访。",
    body: `心脏的冠状动脉像一棵大树，主干会分出枝杈。当狭窄恰好长在<strong>分叉的岔路口</strong>，介入医生就遇到了最考验策略的一类病变——<strong>分叉病变</strong>。

它常见（约占全部经皮冠状动脉介入治疗〔PCI〕的 15%~20%，转述口径），也棘手：支架把主支撑开的同时，可能把旁边那条<strong>边支</strong>的开口「压扁」，导致那部分心肌缺血甚至心梗。这篇文章把「放一个支架还是两个」这件事讲清楚。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。是否介入、放几个支架、用什么术式，须由心内科介入团队结合造影与影像个体化决定。

## 一、什么是分叉病变：难在「两难兼顾」

分叉病变指主支血管发出边支的岔口发生狭窄，或狭窄累及边支开口。<strong>左主干分叉</strong>尤其重要，因为它供血范围大，处理不当后果严重。

难点集中在边支：

- 支架贴壁时可能<strong>挤压或封闭边支开口</strong>；
- 边支被挤闭可引起心肌缺血、心肌梗死；
- 主支要通畅、边支也要保住，「两者兼顾」远比普通病变复杂。

## 二、Medina 分型：给岔路口编个「三位号码」

医生用 <strong>Medina 分型</strong>把岔口的复杂度标准化。它看三段血管：

1. 主支近段（分叉之前）；
2. 主支远段（分叉之后）；
3. 边支（分支）。

三段按「是否有 ≥50% 狭窄」分别记为 <strong>1</strong>（有病变）或 <strong>0</strong>（无病变），组成一个三位号码（如 1-1-1、1-0-1）。

其中<strong>第三位代表边支开口</strong>。第三位是 1 的（如 1-1-1、1-0-1、0-1-1）属于「<strong>真分叉病变</strong>」——边支开口也受累，才真正谈得上「保护边支」。分型不是自动驾驶，只是把复杂解剖变成可沟通的语言。

## 三、诊断路径：造影 + 腔内影像 + 功能学

| 步骤 | 做什么 | 解决什么问题 |
|---|---|---|
| ① 造影 | 多体位投照 | 看清分叉角度、斑块分布 |
| ② 分型 | Medina 分型 | 判断真/假分叉、复杂度 |
| ③ 腔内影像 | IVUS / OCT | 看清斑块、边支开口是否被压扁，指导支架尺寸 |
| ④ 定策略 | 单支架或双支架 | 决定保护边支的方式 |
| ⑤ 功能学 | 必要时 FFR | 判断边支是否真正缺血 |

判断边支「值不值得保」，主要看三点：<strong>边支直径</strong>（≥2.5 mm 是常用参考）、<strong>边支病变长度</strong>（≥5 mm）、<strong>分叉角度与钙化</strong>。对「看着窄」的边支，如果 FFR 阴性，往往不需要强行干预——避免为做而做。

## 四、治疗策略：必要时双支架是默认起点

<strong>主流原则是「必要时双支架」（provisional）</strong>：先处理主支，只有当边支出现闭塞或明显残余狭窄时，再补放边支支架。多数分叉适用这一策略，操作相对简单。

对于<strong>复杂分叉</strong>（边支粗大、病变较长），多项随机研究提示<strong>计划双支架</strong>策略可能获益。DEFINITION II 研究（转述口径，发布前请复核原文）中，计划双支架（多为 DK Crush 术式）组的 12 个月主要不良心血管事件（MACE）低于必要时双支架组。DK Crush、TAP、Culotte 等都是可选的双支架术式。

需要强调：<strong>各项研究结论并不完全一致</strong>。简单分叉中单支架不劣于常规双支架；「简单者单支架、复杂者计划双支架」是主流共识，但具体术式必须由介入团队结合解剖、器械与经验个体化决定。

| 策略 | 做法 | 关键点 |
|---|---|---|
| 必要时双支架 | 先通主支，边支有问题再补 | 多数分叉的默认起点 |
| 计划双支架 | DK Crush / TAP / Culotte 等 | 复杂分叉、边支粗大且病变长 |
| 腔内影像指导 | IVUS / OCT 定量优化 | 减少支架相关并发症 |
| 规范抗栓 | 双联抗血小板按疗程 | 双支架者更需依从 |

## 五、介入适应证：什么时候该「动手」

介入的对象是「有缺血、有风险的解剖」，主要包括：

- 急性冠脉综合征的<strong>责任分叉病变</strong>；
- <strong>左主干分叉病变</strong>；
- 边支粗大（≥2.5 mm）且供血范围大；
- 边支开口严重狭窄或闭塞风险高；
- 规范药物治疗后仍有反复心肌缺血。

左主干或严重三支病变、Syntax 评分高、合并糖尿病多支病变、心功能差者，应交由<strong>心脏团队</strong>在 PCI 与搭桥之间权衡，兼顾患者意愿与依从性。

一句话：边支「看着窄」不等于要放支架，FFR 阴性时强行保护反而增加创伤。

## 六、禁忌与边界：不该硬做的三类

分叉病变本身不是禁忌，禁忌的是「无意义的复杂化」：

- <strong>边支细小（<2.5 mm）不强求保护</strong>；边支无病变、无缺血，不做预防性支架；
- <strong>谨慎评估高危情形</strong>：严重钙化、成角等不利解剖，出血高危不能耐受双抗，对比剂肾病高风险，血流动力学不稳定者；
- <strong>三条红线</strong>：「为做而做」不是适应证；双支架不等于「更彻底」；擅自停双抗可致支架血栓。

多放支架 ≠ 更安全——双支架延长手术时间、增加造影剂用量与对比剂肾病风险，还带来支架血栓与再狭窄隐患。只有「复杂分叉 + 边支值得保」时，额外代价才划算。

## 七、预后与随访：规范双抗是命门

术后管理的核心是<strong>双联抗血小板按疗程服用</strong>（疗程随术式与支架类型而定，由医生评估停药时机）、他汀强化降脂稳定斑块、控制血压血糖、戒烟限酒。双支架者的随访更需要影像复查。

| 时间 | 关注重点 |
|---|---|
| 术后 1 个月 | 伤口愈合、双抗依从性 |
| 3~6 个月 | 症状评估，必要时复查超声/造影 |
| 12 个月 | 评估停药时机，按术式定双抗疗程 |
| 长期 | 控制危险因素，症状变化随时就诊 |

<strong>出现这些信号立即就医</strong>：静息胸痛再发或加重、活动后胸闷气促明显加重、胸痛伴大汗与濒死感（呼叫 120）、心悸伴头晕黑矇、不明原因乏力或运动耐量骤降。

---

<em>数据来源说明：本文比例、分型与研究结果依据欧洲分叉俱乐部（EBC）口径、Medina 分型经典文献、2023 ESC 慢性冠脉综合征指南、中国 PCI 指南及 DEFINITION II 等研究的转述口径撰写。本批次联网检索通道故障，数据未能逐条现场复核，发布前请核对指南与原始研究原文。个体差异，遵医嘱就诊。</em>`
  },

  {
    slug: "weibo-5-2026-11-29",
    title: "心血管科普五则（2026-11-29）｜围产期心肌病、化疗心脏毒性、糖皮质激素与血压、胸片心影增大、TAVI微创换瓣",
    date: "2026-11-29",
    tags: ["微博日更", "心血管科普", "用药安全", "体检报告", "心脏瓣膜病"],
    author: "孟自力",
    summary: "产后气短躺不平要警惕围产期心肌病、化疗药为何会伤心脏、长期服糖皮质激素要盯紧血压血糖、胸片报\"心影增大\"先别慌、高龄主动脉瓣重度狭窄可选择TAVI微创换瓣——5 条微博科普合集。",
    body: `> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。涉及用药、手术与检查方案，请遵医嘱由心内科或相关专科医生评估。

## 一、产后气短不能平卧，警惕围产期心肌病

围产期心肌病指孕晚期至产后数月内出现的心肌病变，表现为活动后气短、不能平卧、下肢浮肿，易被当成"孕期正常负担"而漏诊。高龄、多胎、妊娠高血压、肥胖及贫血者风险更高。

<strong>提醒：</strong> 产后静息状态下仍气短、躺不平，或浮肿持续加重，应尽早做心脏超声查 EF 值；确诊后须规范抗心衰治疗，并遵医嘱决定能否哺乳及再次妊娠。

## 二、化疗伤心脏？肿瘤治疗也要护心

部分抗肿瘤药有心脏毒性，最典型是蒽环类化疗药，累积剂量越大，心肌损伤风险越高，可表现为心衰、心律失常；部分靶向药和胸部放疗也会影响心脏。损伤可早可晚，治疗中或结束多年后均可显现。

<strong>提醒：</strong> 肿瘤患者治疗前应做心脏超声留"基线"，治疗中定期复查 EF 值；出现气短、浮肿、心慌要及时告知医生，多数损伤早发现可干预。

## 三、长期服激素，血压血糖要盯紧

泼尼松、甲泼尼龙等糖皮质激素用于哮喘、风湿免疫病等，疗效确切，但长期使用会带来心血管隐患：水钠潴留致血压升高、血糖升高、体重增加，还可引起低血钾。原有高血压者用药后血压可能更难控制。

<strong>提醒：</strong> 长期服激素者应定期监测血压、血糖和电解质，按时服药、切勿骤停，减量须听医生的；血压持续升高者请医生调整降压方案，不要自行加药。

## 四、胸片报"心影增大"，先弄清含义

胸片上心脏投影变大称"心影增大"，可能与心脏扩大（心衰、瓣膜病、先心病）、心包积液有关，也受体型、拍片姿势影响。它只是提示信号，不能定病因：胸片判断有误差，肥胖者、孕妇也易"显大"。

<strong>提醒：</strong> 建议补做心脏超声，明确哪个腔扩大、瓣膜有无问题、有无积液；若同时有气短、浮肿、心慌，应尽快就诊，别只盯着胸片焦虑。

## 五、瓣膜重度狭窄，高龄也能微创换瓣

主动脉瓣重度狭窄的传统治疗是开胸换瓣，但高龄体弱或合并多种疾病者可能难以耐受手术。经导管主动脉瓣置换（TAVI）是微创选择：从大腿血管送入人工瓣膜到位释放，不开胸、恢复快，主要用于高龄及外科高危患者，部分人群可作替代方案。

<strong>提醒：</strong> 是否适合 TAVI 须由心内、外科团队综合评估瓣膜条件与血管通路，切勿自行对号入座。

---

<strong>作者：</strong> 孟自力　河北医科大学第一医院 心血管内科　主任医师

<strong>出诊时间：</strong> 每周二、周五全天（心脏中心 C 区 6 诊室）`
  },

  {
    slug: "premature-beats-palpitations-2026-11-28",
    title: "心慌、心跳\"漏一拍\"？——把早搏这件事一次讲清楚",
    date: "2026-11-28",
    tags: ["早搏", "室性早搏", "房性早搏", "心悸", "动态心电图", "射频消融", "心血管科普"],
    author: "孟自力",
    summary: "早搏很常见，多数良性；判断要不要紧不看\"跳了几下\"，而看\"长在什么样的心脏上\"；先查负荷与心脏结构，再谈治疗。高负荷早搏可能伤心脏，新技术仍在证据积累中。科普参考，个体差异大，请遵医嘱就诊。",
    body: `## 门诊里最常见的三种人

"医生，体检查出早搏，是不是心脏要停？"——当场就慌了。

"我查出早搏，坚决不吃药。"——一句话把门关死。

"吃保健品能把早搏'消掉'吗？"——把希望寄托在保健品上。

这三种反应，我天天见到。其实早搏这件事，既不用过度恐慌，也不能完全不当回事。<strong>关键不是"跳了几下"，而是"长在什么样的心脏上"。</strong>

## 一、早搏是什么？为什么会有"咯噔"一下的感觉

早搏，就是心脏提前跳了一下。按起源部位，分为房性早搏、室性早搏等。

很多人会有心脏"咯噔"一下、停一拍、或者像电梯升降那样失重的感觉，这常常就是早搏在作怪——提前跳一下之后，紧接着有个"歇息"，人就更明显地感到那一下停顿。

早搏有多常见？健康人做 24 小时动态心电图，大约四成到七成都能记录到早搏。它就像鼓队里有人偶尔抢了一拍——<strong>偶尔抢拍没关系，关键是队伍的底子好不好。</strong>

常见的诱因包括：情绪紧张、疲劳、熬夜、浓茶、咖啡、饮酒、吸烟；也可能与甲状腺功能异常、电解质紊乱有关。有些人则可能合并冠心病、心肌病、心肌炎、心衰等基础心脏病。

## 二、怎么判断早搏要不要紧？看四个维度

不要只看报告上"偶发"两个字就腿软，也别因为"就一两个"就彻底躺平。医生判断早搏，主要看四点：

1. <strong>看数量</strong>：做 24 小时动态心电图时，早搏占全天总心搏的比例叫"负荷"。少于 1% 通常算偶发；一天超过 1 万次，就值得认真对待。
2. <strong>看症状</strong>：只是偶尔咯噔一下、不影响吃饭睡觉，问题不大；如果伴随头晕、眼前发黑甚至晕倒，要立即就医。
3. <strong>看心脏底子</strong>（最关键）：心脏本身干不干净，比早搏本身重要得多。没有基础心脏病的人，早搏大多良性；已经确诊冠心病、心肌病、心衰的人，任何早搏都要谨慎对待。
4. <strong>看"长相"</strong>：早搏在心电图上的形态、来源、有没有成对或连成串，都关系到风险高低。

一句话概括：<strong>早搏可不可怕，不看它跳了几下，看它长在什么样的心脏上。</strong>

## 三、先查清，再谈治：规范诊疗路径

判断早搏，先做两项基础检查：

- <strong>24 小时动态心电图（Holter）</strong>：数清楚一天里早搏有多少次、占全天心搏的百分之几（负荷）。
- <strong>心脏超声</strong>：看心脏结构、大小、射血分数，判断有没有基础心脏病。

有了这两项，就能分层处理：

| 情况 | 一般处理方向 |
| --- | --- |
| 偶发、无症状、心脏结构正常 | 以改善生活方式为主，定期复查 |
| 症状明显，或负荷偏高 | 医生可能用β受体阻滞剂等药物缓解症状 |
| 药物效果不好，或负荷很高、心功能受影响 | 由电生理团队评估射频消融 |

看报告时，不妨问医生三个问题：<strong>我的早搏负荷是多少？心脏结构、射血分数正常吗？我属于观察、用药还是进一步评估？</strong>

已经用药的朋友，别自己加减或停药——抗心律失常药有适应证，也有副作用，需要定期复查心电图。所谓"保健品能消早搏"，没有可靠依据，不要轻信。

## 四、新进展：高负荷早搏可能"伤心"，但也有新解法

近年有一个重要认识，叫<strong>室早相关性心肌病（PIC）</strong>：长期、高负荷的室性早搏，可能让心脏扩大、射血分数下降。研究提示，早搏负荷超过总心搏一成、尤其长期存在时风险上升，但并不是达到某个数字就一定发生，还要看 QRS 波宽不宽、早搏起源、有没有症状等。这是一项排除性诊断，需要医生排查其他原因。

好消息是，对这类心功能下降，在排除其他病因后，通过射频消融把早搏的"源头"关掉，相当一部分患者的心功能可以恢复。2024 年的相关专家共识，也把负荷明显偏高、症状重或心功能受影响，列为考虑消融的情形。

近两年还有一个新方向叫<strong>脉冲电场消融（PFA）</strong>，用非热量的电场作用于心肌，在一些难治部位显示出潜力。但要如实说明：这些研究样本还小、多为单中心观察，缺少和传统射频的大规模随机对照，长期安全性和国内可及性都还需要积累。<strong>不要因为期待新技术而拖延规范评估。</strong>

## 五、给你的行动清单

1. 偶发、没症状的早搏，别自己吓自己：规律作息、少喝浓茶咖啡酒、别熬夜，定期复查。
2. 心慌频繁，或出现头晕、眼前发黑、晕倒，别扛着，尽快去心内科。
3. 想搞清楚要不要治，先把 24 小时动态心电图和心脏超声做了。
4. 高负荷早搏、心慌明显或心脏超声有问题，去电生理专科评估。
5. 已有基础心脏病（冠心病、心肌病、心衰）的人，任何早搏都更应重视原发病的规范治疗。

## 一句话总结

> 早搏可不可怕，不看跳了几下，看它长在什么样的心脏上；先查清负荷与心脏底子，再谈治疗。<strong>个体差异很大，具体诊断治疗一定要遵医嘱、到正规医院就诊。</strong>

---

<em>科普参考，不构成医疗建议；不提供在线诊断与开方，不推荐具体药品或器械品牌。出现晕厥、持续胸痛、呼吸困难等急症，请立即拨打 120。</em>

<strong>参考来源</strong>：2024 JACC 综述《Mapping and Ablation of Premature Ventricular Complexes》；《室性心律失常中国专家共识（2020）》及基层版；2024 HRS 相关专家共识口径；科普中国、人民网、腾讯医典相关科普（2020–2025）；ACC 2026 摘要、Europace 2025、JICE 2025 PFA 研究（早期证据）。`
  },

  {
    slug: "marfan-syndrome-aortic-valve-guide",
    title: "基因写好的「扩张」与守门：马凡综合征与主动脉瓣一讲清",
    date: "2026-12-01",
    tags: ["马凡综合征", "主动脉瓣", "主动脉夹层", "遗传性心血管病", "健康科普"],
    author: "孟自力",
    summary: "马凡综合征是一种常染色体显性遗传的结缔组织病，患病率常用估计约 1/5000。它最要命的表现是主动脉根部扩张与主动脉瓣反流，最终风险是主动脉夹层。本文用 Ghent 标准讲清诊断，用「药物打底、到阈值就手术」讲清治疗，并说明手术时机、边界、终身随访与家族筛查。",
    body: `身材高瘦、手指细长、关节松弛——马凡综合征（Marfan syndrome）患者常有这些「一眼认出」的骨骼特征。但真正决定预后的，不是身高，而是<strong>心脏上方那根最大的血管——主动脉</strong>。

这是一种常染色体显性遗传的结缔组织病，患病率常用估计约为 <strong>1/5000</strong>（区间 1/5000~1/10000，转述口径）。它的核心风险是：<strong>主动脉根部被慢慢撑大、变薄，最终可能发生主动脉夹层</strong>。这篇文章讲清它怎么诊断、怎么治疗、什么时候必须手术。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。手术阈值、用药与妊娠管理须由主动脉疾病团队按最新指南个体化评估。

## 一、发病机制：一根「弹簧」坏了

致病基因是 <strong>FBN1</strong>（位于 15 号染色体长臂 15q21.1），编码<strong>原纤维蛋白-1</strong>。这个基因出了问题，细胞外基质的「微纤维」结构异常，就像主动脉壁里的一根根「弹簧」失效：

1. <strong>血管壁变脆</strong>：主动脉中层弹力纤维断裂、囊性中层坏死，血管壁变薄；
2. <strong>逐渐扩张</strong>：在血流长期冲击下，主动脉根部（以及瓣环）慢慢扩张；
3. <strong>瓣膜关不严</strong>：根部与瓣环扩大使主动脉瓣叶对合不良，产生<strong>主动脉瓣反流</strong>；二尖瓣脱垂也较常见；
4. <strong>最坏结局</strong>：扩张到一定程度可发生<strong>主动脉夹层</strong>——血管内层撕裂，危及生命。

约 <strong>1/4~1/3</strong> 的患者没有家族史，属于新发突变；约 <strong>60%~80%</strong> 的患者存在主动脉根部扩张或瘤样改变（转述口径）。

## 二、诊断：Ghent 标准 + 影像 + 基因

国际上采用 <strong>Ghent 标准（2010 修订）</strong> 诊断，综合以下要素判读：

- <strong>主动脉根部 Z 值</strong>（按体表面积校正的直径)；
- <strong>FBN1 基因检测</strong>；
- <strong>系统评分</strong>（骨骼、眼、心血管、硬脊膜、皮肤与家族史等）；
- <strong>家族史</strong>。

典型判读思路：主动脉根部 Z 值 ≥2 且检出 FBN1 突变可确诊；无基因突变者需系统评分达到阈值——由专科判读。

| 检查 | 作用 |
|---|---|
| 超声心动图 | 测量主动脉根部、评估瓣膜与反流，一线工具 |
| CT / MRI | 评估<strong>全主动脉</strong>，排查其他节段病变与夹层 |
| 基因检测 | 检出 FBN1 突变，协助确诊与遗传咨询 |

确诊后，<strong>一级亲属应接受临床评估</strong>，必要时做基因检测——早发现才能早保护主动脉。

## 三、治疗策略：药物打底，到阈值就手术

<strong>药物是「减速带」，不是「终点站」。</strong> 目标是降低主动脉壁应力、减慢心率与扩张速度：

- <strong>β 受体阻滞剂</strong>为一线；
- 必要时联合 <strong>ARB（如氯沙坦）</strong>。

<strong>手术是「终点站」前的换乘：</strong> 当主动脉达到手术阈值或快速扩张时，药物挡不住夹层，需要<strong>择期主动脉根部置换</strong>。常见术式：

- <strong>David 手术</strong>：保留患者自身主动脉瓣的根部置换；
- <strong>Bentall 手术</strong>：带瓣管道的主动脉根部置换。

是否保留主动脉瓣，取决于瓣膜质量、根部解剖与手术中心经验。核心思想是——<strong>把手术做在夹层发生之前</strong>。

## 四、手术适应证：什么时候必须「提前换管」

<strong>择期手术</strong>的常见考虑：

- 主动脉根部直径达到手术阈值；
- 扩张速度过快（如 >0.5 cm/年，转述口径）；
- 有主动脉夹层家族史；
- 计划妊娠且根部已明显扩张；
- 严重主动脉瓣反流伴症状。

关于<strong>手术阈值</strong>（转述口径，不同指南版本与个体体表面积存在差异，发布前请复核原文）：无高危因素一般 ≥5.0 cm；有高危因素（快速扩张、夹层家族史、妊娠计划、严重反流等）时可下调至 ≥4.5 cm。

<strong>急诊手术</strong>：急性 A 型主动脉夹层一旦确诊，需立即手术，分秒必争。

## 五、边界与误区：守好三道线

- <strong>没到阈值不盲目「预防性」手术</strong>，也不把药物当成手术的替代品；
- <strong>别只查心脏、不管全主动脉</strong>，也别忽略家族筛查——夹层可能发生在其他节段；
- <strong>三条红线</strong>：突发撕裂样胸背痛＝急诊；勿擅自停降压药；避免举重与剧烈对抗运动。

最要命的误区是把「没有症状」当作「安全」。主动脉夹层可在毫无预兆时发生，<strong>规律影像随访比「我感觉良好」可靠得多</strong>——直径与扩张速度才是硬指标。

## 六、预后与随访：给主动脉「定期量尺」

| 时间 | 关注重点 |
|---|---|
| 确诊／术后基线 | 全主动脉影像，建立直径档案 |
| 6~12 个月 | 复查超声/CT，看扩张速度 |
| 每年 | 稳定者定期复查、调整药物 |
| 终身 | 监测其他节段，家族级联筛查 |

<strong>生活管理</strong>：规律服用降压药、控制血压并避免剧烈波动、避免举重与剧烈对抗运动。女性计划妊娠前必须与高危产科和心脏团队共同评估。

<strong>必须立即急诊的信号</strong>：突发撕裂样胸痛或背痛、疼痛向腹部或下肢转移、双侧血压或脉搏不对称、晕厥出汗与濒死感、新出现的神经功能障碍。

---

<em>数据来源说明：本文患病率、手术阈值、扩张速度等依据马凡综合征诊疗指南、Ghent 标准与 2020 ACC/AHA 主动脉疾病指南的转述口径撰写。本批次联网检索通道故障，数据未能逐条现场复核，发布前请核对指南原文。个体差异，遵医嘱就诊。</em>`
  },

  {
    slug: "pulmonary-hypertension-2026-11-29",
    title: "爬楼就喘、嘴唇发紫？把肺动脉高压的\"查\"与\"治\"一次讲清",
    date: "2026-11-29",
    tags: ["肺动脉高压", "蓝嘴唇", "右心导管", "心脏超声", "靶向治疗", "心肺健康", "心血管科普"],
    author: "孟自力",
    summary: "肺动脉高压的早期信号常被误当衰老或气管炎；它与普通高血压不是一回事。先分型找病因、右心导管确诊，再谈药物与介入治疗。近两年的\"抗重构\"新药带来方向性进步，但须专科评估。科普参考，个体差异大，请遵医嘱就诊。",
    body: `## 门诊里最常见的两句话

"上楼就喘，人老了嘛。"

"腿肿，是不是肾不好？"

这两句话，我在门诊里听得最多。可有些气短和水肿，问题既不在肺，也不在肾，而是出在肺部的血管上——它叫<strong>肺动脉高压</strong>。

还有一类误会同样常见："名字里都有高压，给我开点降压药不就行了？"普通高血压和肺动脉高压，虽然都叫"高压"，治法却完全不同。

## 一、它和普通高血压不是一回事

打个比方：普通的<strong>高血压</strong>，是身体"主干道"压力高，胳膊上绑个血压计就能测出来；<strong>肺动脉高压</strong>，是肺里那些"小支路"变窄、变硬、阻力升高，血压计测不到。

肺血管阻力越来越高，右心室要把血泵进肺里，只能拼命用力。时间久了，右心被累垮，人就出现：

- 活动后气短、乏力、头晕、胸闷；
- 嘴唇和指尖发紫（俗称"蓝嘴唇"）；
- 脚踝水肿、腹胀、食欲变差；
- 声音嘶哑、干咳；
- 严重时胸痛、晕厥。

国家心血管病中心肺动脉高压专科联盟的科普提醒过：早期症状很容易被当成"心脏不好"或普通呼吸道疾病，很多人因此被误诊多年。科普中给出一个便于理解的比喻：高血压像主干道堵车，肺动脉高压像小区支路被堵——规模小，但进出效率严重受影响。

## 二、哪些人更该警惕

肺动脉高压是一组病，不是一个病。国际上把它分成五大类：肺血管本身的问题、左心疾病引起、肺部疾病或缺氧引起、慢性血栓栓塞引起、以及原因不明或多因素所致。

光明网刊发的国家心血管病中心专家科普提到，<strong>95% 以上患者能找到明确病因</strong>。以下人群尤其应当留意：

- 先天性心脏病（房缺、室缺、动脉导管未闭）患者；
- 红斑狼疮、硬皮病、干燥综合征等结缔组织病患者；
- 慢阻肺、肺纤维化、睡眠呼吸暂停等慢性肺病或长期缺氧者；
- 肺栓塞病史者；
- 肝硬化、HIV 感染、有用过食欲抑制剂类减肥药史者；
- 家族中有人得过特发性或遗传性肺动脉高压者。

<strong>筛查的第一步很简单：做一次心脏超声。</strong> 它无创、快速，能捕捉心脏结构和血流的预警信号。而真正确诊的"金标准"是<strong>右心导管检查</strong>——直接测肺动脉压力、算肺血管阻力，帮助医生分型和指导用药。按最新国际口径，静息状态下经右心导管测得肺动脉平均压 <strong>>20 mmHg</strong> 考虑肺动脉高压。需要说明的是，2021 版中国指南沿用旧阈值（≥25 mmHg），不同文件的数值口径存在差异，具体判读交给专科医生。

## 三、治疗是三层，不是一张药方

<strong>第一层：基础治疗。</strong> 有水肿用利尿剂，缺氧吸氧，纠正贫血，预防感染并按医嘱接种流感和肺炎疫苗，在专业人员指导下做适度康复。合并右心功能不全者需监测体重和尿量。

<strong>第二层：靶向药物。</strong> 主要针对肺血管本身的问题，常用类别包括内皮素受体拮抗剂、5 型磷酸二酯酶抑制剂、鸟苷酸环化酶激动剂、前列环素类及其受体激动剂。医生会按危险分层选择单药或联合治疗。这类药多数需要长期规律使用——<strong>症状缓解了也不能自己减停</strong>，每次随访把药盒带上，核对规格与剂量。

如果是别的病引起的肺动脉高压，重点是治原发病：先心病尽早封堵、睡眠呼吸暂停用呼吸机、心衰与慢阻肺规范治疗。慢性血栓栓塞性肺动脉高压的部分患者，可做外科肺动脉内膜剥脱术或介入球囊扩张术；终末期患者可由团队评估肺移植。

<strong>第三层：介入与外科。</strong> 包括球囊房间隔造口、肺移植等，各有严格适应证，需多学科团队评估。

还要提醒两点：肺动脉高压患者妊娠风险很高，育龄女性如有生育计划必须先做专科评估；出现晕厥、大量咯血、严重呼吸困难，不要等门诊，直接急诊或拨打 120。

## 四、两年的新进展：从"扩血管"到"抗重构"

过去三十年，靶向药主要做一件事——把血管扩开。但肺血管壁变厚、变硬（医学上叫"血管重构"）这件事，扩血管药管不了。

近两年出现的<strong>激活素信号抑制剂索特西普</strong>，是全球首个获批的这一类药物。它像一个"信号拦截器"，把促进血管细胞异常增生的信号拦下来，帮助恢复促增殖与抗增殖的平衡，治疗思路从"缓解症状"转向"针对病理机制"。

关键证据有两项：

- <strong>STELLAR Ⅲ期研究（NEJM，2023）</strong>：在原有治疗基础上加用，24 周时 6 分钟步行距离比安慰剂组多走约 40.8 米，临床恶化风险明显下降。
- <strong>ZENITH Ⅲ期研究（NEJM，2025）</strong>：172 例已用最大耐受背景治疗、仍属高危的患者，加用后死亡、肺移植或病情恶化住院的复合终点为 17.4%，安慰剂组为 54.7%（HR 0.24，相对下降约 76%），因疗效显著提前终止。需要客观说明：单独的全因死亡终点未达预设统计显著性，研究也不能外推到所有患者。

美国于 2024 年批准该药，国内已通过罕见病临床急需路径落地。但请务必记住三点：<strong>它是在原有治疗基础上"加用"，不是替代；鼻出血、毛细血管扩张、血红蛋白升高等需要监测；是否适合须由肺血管专科评估。</strong> 国内适应证与可及性以我国监管部门批准和医院实际为准。

## 最后三句

1. 不明原因的活动后气短、乏力，别只当亚健康，先做一次心脏超声。
2. 确诊后先分型、再评估、后治疗，长期规律用药，别自行减停。
3. 有基础心肺病或家族史的人，出现气短加水肿，尽早到心内科或呼吸科。

<strong>本文为科普参考，不构成诊断或治疗建议。疾病与用药个体差异很大，请遵医嘱就诊；急症请拨打 120。</strong>

### 资料来源

- 光明网／国家心血管病中心肺动脉高压专科联盟科普直播十问十答，2025-05-09。
- 光明网科普慕课《确诊肺动脉高压后，该如何治疗？》，2025-11-04。
- 《中国肺动脉高压诊断与治疗指南（2021 版）》及解读。
- Kovacs G 等，Eur Respir J 2024;64(4):2401324（第七届世界肺高压研讨会定义与分类）。
- Humbert M 等，ZENITH，NEJM 2025;392(20):1987-2000，DOI:10.1056/NEJMoa2415160。
- 国家心血管病中心《肺动脉高压靶向药物治疗三十年》，2026；北京大学第一医院首例报道，2026-04-14。`
  },

  {
    slug: "weibo-5-2026-12-03",
    title: "心血管科普五则（2026-12-03）｜肺栓塞、GLP-1减重药、黑巧克力、束支传导阻滞、间歇性禁食",
    date: "2026-12-03",
    tags: ["微博日更", "心血管科普", "用药安全", "健康饮食", "报告解读"],
    author: "孟自力",
    summary: "突发胸痛气短警惕肺栓塞、司美格鲁肽类减肥针不能随便打、黑巧克力要挑对才护心、心电图束支阻滞多为良性、16:8轻断食对心脏是好事吗——5 条微博科普合集。",
    body: `> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。涉及用药、手术与检查方案，请遵医嘱由心内科或相关专科医生评估。

## 一、突发胸痛又气短，警惕肺栓塞

肺栓塞是血栓堵住肺动脉引起的急症，典型表现为突发胸痛、气短、心跳快，重者可出现咯血、晕厥甚至猝死。久坐久卧、大手术后、肿瘤及既往血栓者是高危人群。

<strong>提醒：</strong> 单侧小腿肿痛又突然喘不上气，要立刻就医别硬扛；长途旅行定时起身活动、多喝水；术后按医嘱尽早下床活动。它和心绞痛不同，"喘"往往是更关键的识别信号。

## 二、司美格鲁肽这类减肥针，能随便打吗

司美格鲁肽等 GLP-1 药物在肥胖或糖尿病患者中显示出减重与心血管获益，但它们是处方药，需由医生评估适应症与禁忌，并非人人适用的"美容针"。常见恶心、腹泻等胃肠道反应，甲状腺髓样癌病史等人群禁用。

<strong>提醒：</strong> 别网购代打、自行加量；停药后体重易反弹，仍需饮食运动打底。想减重护心，先找医生评估。

## 三、黑巧克力护心？挑对才是关键

可可中的黄烷醇对血管内皮有一定益处，研究提示适量摄入与心血管风险较低相关，但市售巧克力糖和脂肪都不低，热量很高。

<strong>提醒：</strong> 想尝就选可可含量 70% 以上、低糖的，每天一小块（约 10-20 克）即可；糖尿病、肥胖者更要控制量，别把"护心"当成多吃甜食的理由；真正护心靠的是整体均衡饮食与规律运动。

## 四、心电图写着束支阻滞，要紧吗

体检报告常见"完全性右束支传导阻滞"，它只是心电传导路径的一处改变，不少健康人也会出现，单凭这一项不等于心脏病，关键看有无症状和基础病。

<strong>提醒：</strong> 若伴胸闷、晕厥、活动耐量下降，或本身有高血压、冠心病，应带着报告做心脏超声进一步评估；毫无不适、其他检查也正常者，定期复查即可，不必过度紧张。

## 五、16:8 轻断食，对心脏是好事吗

限时进食等间歇性禁食在部分研究中显示有助减重、改善血糖血脂，但证据仍在积累，且更适合能长期坚持的人。它并不适合所有人：低血糖、胃病、孕妇及有进食障碍者不宜尝试。

<strong>提醒：</strong> 与其纠结进食窗口，不如先保证吃的内容健康、总热量合理；高血压、糖尿病患者想尝试，先咨询医生，切勿自行断药或长时间硬饿。

---

<strong>作者：</strong> 孟自力　河北医科大学第一医院 心血管内科　主任医师

<strong>出诊时间：</strong> 每周二、周五全天（心脏中心 C 区 6 诊室）`
  },

  {
    slug: "vsd-guide",
    title: "心脏上有个洞：室间隔缺损，什么情况能等，什么情况不能等",
    date: "2026-11-27",
    tags: ["先心病", "儿童健康", "介入治疗"],
    author: "孟自力",
    summary: "室间隔缺损约占先天性心脏病的四分之一，是最常见的先心病之一。好消息是：小型缺损四分之三以上能在 3 岁前自然闭合。坏消息是：大洞、肺高压、位置不好的洞不能等——肺血管病变一旦不可逆，就永远失去关闭的机会。本文讲清分型、自然史、介入封堵与外科修补的选择逻辑。",
    body: `孩子体检听到心脏杂音，超声报告写着"室间隔缺损"，很多家长的第一反应是慌。其实，这是最常见的先天性心脏病之一，也是"最会自己长好"的一种——但"等"和"治"的分寸，必须由医生把握。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。孩子是否需要干预、何时干预，请以先心病专科团队的评估为准。

## 一、什么是室间隔缺损

心脏的左心室和右心室之间隔着一堵"墙"（室间隔）。墙上有个洞，左心室的血就会漏到右心室——这就是室间隔缺损（VSD）。

按位置分三型：

| 类型 | 占比 | 特点 |
|---|---|---|
| 膜周部 | 约 70%~80% | 最常见，紧邻主动脉瓣与传导束 |
| 肌部 | 约 1%~5% | 位于肌性间隔，常可自然闭合 |
| 双动脉下／嵴内 | 少见 | 紧贴主动脉瓣，易致瓣叶脱垂，<strong>不适合封堵</strong> |

关键流行病学数字：活产新生儿中约 3‰；占全部先心病的 25%~30%；成人先心病中约 10%。

## 二、自然史：小洞真的能自己长好

小型膜周部缺损，<strong>四分之三以上能在 3 岁前自然闭合</strong>——闭合后只是留下一个小疤痕，不影响孩子一辈子。所以对"小洞、无症状、分流量小"的孩子，第一选择常常是定期复查、耐心等待（每 3~6 个月复查一次超声）。

但"等等看"有三个前提：孩子吃奶顺畅、体重正常增长、没有反复肺炎。<strong>"等"必须是医生的判断，不是家长的侥幸。</strong>

## 三、为什么要强调"时机"

VSD 的病理生理有两条线：

- <strong>容量线</strong>：左向右分流 → 肺血多、左心负荷重 → 婴儿期喂养困难、多汗、反复肺炎、生长迟缓；
- <strong>压力线</strong>：长期分流 → 肺血管从痉挛走向不可逆的重构 → 阻力性肺动脉高压 → 一旦出现双向甚至右向左分流（艾森曼格综合征），就<strong>永远失去了关闭缺损的机会</strong>。

处理时机的本质，是在压力线不可逆之前消除容量线。这就是"小洞可以等，大洞不能等"的医学含义。

<strong>这些信号提示洞不小，别拖</strong>：吃奶费劲、一吃满头汗、体重不涨、三天两头肺炎。

另外，<strong>双动脉下型不能等</strong>：它几乎不自然闭合，且因缺损上方缺乏支撑，主动脉瓣叶可能被"吸"下去形成脱垂，造成进行性反流——发现后应尽早外科处理。

## 四、诊断：三个必须量出来的数字

1. <strong>缺损上缘距主动脉右冠瓣的距离</strong>——指南口径是至少 2 毫米才考虑封堵，这是解剖上的"硬门槛"；
2. <strong>缺损大小与出口</strong>——注意：超声量的是"入口"，封堵器要盖住的是"出口"，膜部瘤多孔型尤其要分口测量；
3. <strong>肺动脉压与肺血管阻力</strong>——怀疑肺高压时需右心导管直接测定并做可逆性评估。

杂音的响亮程度与洞的大小不成正比——大缺损两侧压差小，杂音反而轻。别被"杂音不大"安慰。

## 五、治疗三条路

<strong>① 观察随访</strong>——小缺损、无分流意义、无肺高压：每 1~2 年复查超声与心电图。

<strong>② 介入封堵</strong>——从大腿根血管把一枚"双面伞"送进心脏，夹住缺损。适合位置合适的膜周部、肌部缺损；封堵器直径一般比缺损大 1~2 mm。

<strong>③ 外科修补</strong>——体外循环下补片修补。双动脉下型、巨大缺损、合并其他畸形的首选。

<strong>一组中国随机对照数据</strong>（229 例、3~12 岁膜周部缺损）：介入与外科技术成功率均为 100%，均无死亡、无完全性房室传导阻滞；介入组次要并发症 7.9%，外科组 34.3%；手术时间 38 分钟对 180 分钟，住院 3.3 天对 7.2 天。但要记住边界：这项研究说明的是"<strong>合适的病例，介入更轻</strong>"，不等于所有 VSD 都该封堵。

<strong>药物的作用</strong>：利尿剂等只能控制心衰症状，不能关闭缺损，更不能替代手术。

## 六、介入的适应证分层（指南口径）

- <strong>Ⅰ类（明确可做）</strong>：膜周部，年龄 3 岁以上（或体重达标），有血流动力学意义，缺损 3~14 mm，上缘距主动脉右冠瓣 ≥2 mm，无主动脉瓣脱垂及反流；
- <strong>Ⅱa类（相对可做）</strong>：部分边缘不足或低龄病例、肌部缺损、外科术后残余分流等；
- <strong>Ⅲ类（不做）</strong>：双动脉下型；伴轻度以上主动脉瓣反流；合并梗阻性肺动脉高压；无分流意义的小缺损。

<strong>绝对禁忌</strong>：活动性感染性心内膜炎、心内血栓、重度肺高压伴双向分流（艾森曼格）、缺损巨大解剖不良。

<strong>术中"立即停手"信号</strong>：新发完全性左束支阻滞、Ⅱ~Ⅲ度房室传导阻滞、新发主动脉瓣反流——须立即回收封堵器。

## 七、封堵之后：随访没有"毕业典礼"

膜周部缺损紧邻传导束，封堵术后<strong>任何类型</strong>的传导阻滞在大样本中约占两成——其中绝大多数是无症状的不完全性右束支阻滞，会自行恢复；但迟发的高度房室传导阻滞有晚至<strong>术后 4 年</strong>的报道。所以：

- 术后 1、3、6、12 个月规律复查<strong>心电图＋超声</strong>，此后每年一次；
- 按医嘱服阿司匹林约 6 个月；
- <strong>五个报警信号</strong>：晕厥黑矇、心悸脉慢、酱油色尿（警惕溶血）、发热超 3 天、活动耐量下降。

<strong>技术前沿</strong>：中国原创的全降解封堵器已获批上市——封堵完成后 2 年内降解约 99.8%，孩子不需要带着金属长大；配合单纯超声引导技术，还可以实现"无射线"封堵。这两项我国均处于国际前列。

---

<strong>核心小结</strong>：室间隔缺损的决策核心是时机——小洞可以等，大洞不能等，位置不好的洞也不能等。杂音要查、超声要定期做、时机听医生的；封堵成功只是长期随访的开始。`
  },

  {
    slug: "tavi-aortic-stenosis",
    title: "70岁以上主动脉瓣狭窄必做TAVI？",
    date: "2026-10-18",
    tags: ["心脏瓣膜病", "诊疗规范"],
    author: "孟自力",
    summary: "\"我都70多了，是不是不用开胸、直接做介入换瓣？\"新指南里的年龄界限，容易被读成一张自动生成的治疗通知。实际要不要换瓣、用哪种方式，是两个不同的问题。",
    body: `"大夫，我都过了 70 岁，是不是不用开胸，直接做介入换瓣就行？"新指南里的年龄界限，很容易被读成一张自动生成的治疗通知。实际上，是否需要换瓣，和采用哪种换瓣方式，是两个不同的问题；先明确病情和干预指征，才谈得上选择路径。

## 一、先判断"要不要治"，再讨论"怎么治"

主动脉瓣狭窄，是心脏向主动脉射血的出口变窄了。医生要结合超声指标、症状、心功能及病程变化，判断病变程度和是否达到干预条件。不是所有写进体检报告的狭窄，都需要立即置换瓣膜；也不能因为自己还能走路，就拒绝进一步评估。

TAVI 指经导管主动脉瓣植入术，它提供了不同于外科换瓣的治疗路径，但"切口小"不等于没有风险。

## 二、新版"70 岁"建议，带着适用条件

2025 年 ESC/EACTS 瓣膜病指南推荐，对年龄 <strong>≥70 岁、三叶式主动脉瓣狭窄且解剖条件适合</strong>的患者采用 TAVI，推荐类别 <strong>Ⅰ类、证据等级 A 级</strong>。这一条要放在"需要瓣膜干预"的诊疗框架里理解，不能单凭年龄就决定操作。

与 2021 版相比，2025 版把相关年龄界限由 75 岁调整为 70 岁，同时明确了三叶式瓣膜及解剖适宜等条件。它不是说所有 70 岁以上患者都必须做 TAVI，更不能直接推广到二叶式主动脉瓣患者。

> <strong>提示：</strong> 70 岁是决策里的一项信息，不是治疗的全部。

## 三、为什么还要外科与介入医生共同讨论

心脏团队不只看年龄，还要评估瓣膜和主动脉形态、血管入路是否可行、合并疾病，以及有无同时进行冠脉搭桥或其他外科处理的需要；还要考虑预期寿命、瓣膜长期管理、未来再次干预以及冠脉检查治疗的可能性。

TAVI 也有血管并发症、卒中或传导异常等风险；外科手术同样有自身负担。哪条路径更适合，不能靠邻居"恢复很快"的经历决定，应把检查结果、个人目标和不同方案的利弊一起讨论。

## 四、带齐资料，问清四件事

历次超声及影像资料，问清："已经达到换瓣条件了吗？我是三叶式还是二叶式瓣膜？哪些因素影响 TAVI 可行性？选定方案后的长期随访怎么安排？"

"既然可以介入，能不能不再看外科？"不宜。共同评估有助于发现单一视角容易忽略的问题，并不代表一定要开胸。最终选择需要个体化，请在有经验的瓣膜中心遵医嘱就诊。

等待评估期间，如出现<strong>持续胸痛、严重呼吸困难或晕厥</strong>，立即呼叫 <strong>120</strong>，别把危险症状当作"年纪大了正常"。

> <strong>医学提示：</strong> 本文为健康科普，不能替代面诊。主动脉瓣狭窄的干预指征与方式，须由心脏团队综合评估后决定。

<strong>参考资料</strong>
2025 ESC/EACTS Guidelines for the management of valvular heart disease（DOI: 10.1093/eurheartj/ehaf194，2025-08-29 发布）。

---

> <strong>📱 本文同步发布于微信公众号「心血管前沿」</strong>（2026年10月22日群发）
>
> 关注公众号可第一时间收到更新；您也可在微信中搜索「心血管前沿」，查看孟自力医生的历史文章，获取更多心血管科普。

关于心脏瓣膜病与疾病科普的更多内容，可回到科普主页 [「疾病科普」](../index.html#diseases) 板块查阅。`
  },

  {
    slug: "pfo-fetal-origin-guide",
    title: "人人都曾有过这个「洞」：卵圆孔未闭的胚胎起源与胎儿循环",
    date: "2026-11-28",
    tags: ["卵圆孔未闭", "先心病", "脑卒中", "健康科普"],
    author: "孟自力",
    summary: "卵圆孔不是病，而是胎儿期的生命通道——胎盘含氧血靠它直接送进左心、供养大脑。出生后多数人在 3 岁前自然关闭，约四分之一的成年人终身保留一道裂缝。本文从胚胎发育讲到胎儿循环，再讲清「什么情况才需要处理」的决策边界。",
    body: `体检报告上出现「卵圆孔未闭」六个字，很多人的第一反应是慌：先天性心脏病？会不会中风？要不要手术？

先给结论：<strong>卵圆孔未闭（PFO）本身不是病，约四分之一的成年人带着它活一辈子，什么感觉都没有。</strong> 只有它「惹祸」——最典型的是年轻人的不明原因脑卒中——才需要评估处理。要理解这句话，得从这个洞的来历讲起。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。是否需要进一步检查或封堵，请以心内科医生的评估为准。

## 一、胚胎里的两条隔，一个单向阀门

心脏的房间隔不是一块完整的「墙」，而是由两片隔膜错位叠加而成：

- <strong>胚胎第 4 周末</strong>：第一房间隔（原发隔）从心房上方开始向下生长；
- <strong>胚胎第 5 周末</strong>：第二房间隔（继发隔）从右侧长出，弧形边缘盖住原发隔；
- <strong>胚胎第 6 周前后</strong>：两片隔错位覆盖、中间各留一个孔——继发隔的弧缘围成「卵圆窝」，薄软的原发隔从左侧盖住它，成为「卵圆孔瓣」。

这个结构的精妙之处在于：<strong>它是一个只能右向左单向开放的活瓣</strong>。右心房压力高时，血把活瓣推开流向左心房；压力反转时，活瓣被压紧，通道关闭。

## 二、胎儿期：这个洞是「生命线」

胎儿在子宫里不用肺呼吸，肺循环几乎不工作。来自胎盘的含氧血经脐静脉、下腔静脉进入右心房后，正是穿过卵圆孔直接进入左心房、左心室，再由升主动脉<strong>优先供给大脑和冠状动脉</strong>。

换句话说，在出生之前，卵圆孔不是缺陷，而是每个正常胎儿都必备的生命通道。

## 三、出生那一刻：压差反转，阀门关闭

出生的第一声啼哭，改变了整个循环格局：

1. 肺张开，肺循环阻力骤降；
2. 肺回流血增多，<strong>左心房压力反超右心房</strong>；
3. 原发隔被「压」向继发隔——卵圆孔功能性关闭；
4. 生后 5~7 个月左右，两片隔完成粘连融合，约 <strong>70%~75% 的儿童在 2 岁内解剖闭合</strong>。

超过 3 岁仍未闭合者，诊断「卵圆孔未闭」。残留的是一道宽 1~6 毫米、长约 7 毫米的<strong>裂隙样通道</strong>——平时左房压高于右房压，通道贴紧不开；只在咳嗽、屏气、用力等右房压短暂升高的时刻，可能短暂开放。

## 四、四分之一的成年人携带它

Mayo 诊所的尸检研究给出了人群画像：PFO 总检出率 <strong>27.3%</strong>，其中 30 岁以下 34.3%、30~79 岁 25.4%、90 岁以上仍有 20.2%。经食道超声研究为 25.6%，与尸检一致。

| 年龄段 | PFO 检出率 |
|---|---|
| <30 岁 | 约 30%~34% |
| 30~79 岁 | 约 25% |
| ≥80 岁 | 约 20% |

年龄越大检出率越低——<strong>不是发病在减少，而是小通道随年龄自然粘连</strong>。PFO 平均直径 4.9 毫米（1~19 毫米）；房间隔膨出瘤患者 70% 以上合并 PFO，两者在风险评估时必须一起看。

## 五、查出之后怎么办：四种处境，四条路

| 处境 | 典型情形 | 推荐路径 |
|---|---|---|
| 无症状 | 体检偶然发现 | 不筛查、不预防性封堵，定期随诊 |
| 相关卒中 | <60 岁隐源性卒中、高危特征 | 封堵＋抗血小板，循证获益明确 |
| 偏头痛 | 先兆偏头痛、药物控制不佳 | 个体化评估，非一线指征 |
| 低氧综合征 | 斜卧呼吸-直立性低氧、减压病 | 封堵获益率高，优先评估 |

循证证据的边界要讲清楚：六项随机对照试验汇总显示，封堵使<strong>相关</strong>卒中复发风险比降至 0.41（约降六成）；2025 年更新荟萃进一步确证。但获益只属于「PFO 相关」的患者——老年、有明确动脉粥样硬化或房颤病因的卒中，PFO 多半只是「旁观者」，封堵不获益。

## 六、记住三句话

1. <strong>胎儿必需、成人多余</strong>——同一个结构，换了环境，性质就变了；
2. <strong>无事件不封堵</strong>——封堵治的是「惹过祸的洞」，不是「体检报告上的洞」；
3. <strong>查了不等于要治</strong>——无症状者每 6~12 个月随诊即可，把资源留给真正需要的人。

<strong>主要参考</strong>：Mayo 尸检队列；2025《卵圆孔未闭右心声学造影中国专家共识》；2025《生物可降解卵圆孔未闭封堵器临床应用路径中国专家共识》；JAMA 2025 六试验汇总；Cureus 2025 更新荟萃。`
  },

  {
    slug: "bilibili-hypertension-day1",
    title: "B站日更·高血压入门8讲（2026-10-20）｜8条60-90秒短视频口播稿",
    date: "2026-10-20",
    tags: ["高血压", "短视频口播", "B站日更", "诊疗规范"],
    author: "孟自力",
    summary: "主任医师视角的高血压入门系列8条短视频口播稿：诊断标准、无症状危害、家庭自测、生活方式、用药误区、达标目标、急症识别与肾去神经消融前沿。每条60-90秒，含时间节点、画面字幕建议与权威出处。",
    body: `<div style="background:var(--crimson-soft);border-left:4px solid var(--crimson);padding:16px 20px;border-radius:0 12px 12px 0;margin:18px 0">
<p style="margin:0;text-indent:0;letter-spacing:.12em;line-height:1.9"><strong>系列说明：</strong>本系列为哔哩哔哩日更短视频口播稿，每日8条、每条只讲一个知识点，结构为「15秒内误区引入 → 核心讲解 → 可操作建议 → 结论提醒」。全部内容为健康科普，<span style="color:#b3382e;font-weight:600">不构成诊断结论与用药建议，个体差异大，具体诊疗请遵面诊医生意见，急症请立即拨打120</span>。</p>
</div>

## 今日8讲选题脉络（从"认识"到"前沿"）

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9">第1讲先讲<strong>怎么算高血压</strong>，第2讲回答<strong>没症状为什么还要治</strong>，第3讲教<strong>在家怎么测准</strong>，第4讲讲<strong>生活方式怎么干预</strong>，第5讲破除<strong>用药误区</strong>，第6讲明确<strong>降到多少算达标</strong>，第7讲学会<strong>识别急症、何时打120</strong>，第8讲介绍近两年<strong>器械治疗前沿（肾去神经消融）</strong>。8条互不重复，由浅入深。</p>

---

## 第1讲｜血压多高才算高血压？三个标准别搞混

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9"><strong>时长：</strong>约80秒　<strong>标签：</strong>#高血压 #诊断标准 #科普</p>

### 口播文案（标注时间节点）

| 时间 | 口播内容 |
| --- | --- |
| 0:00–0:15（误区引入） | "体检138/88，医生说没事；邻居142/92就被诊断高血压了，凭什么？今天一次讲清三个血压标准。" |
| 0:15–0:50（核心讲解） | "按《中国高血压防治指南（2024年修订版）》，三个口径：第一，<strong>诊室血压</strong>，没吃降压药、非同日3次测量，≥<span style="color:#b3382e;font-weight:600">140/90 mmHg</span> 可诊断；第二，<strong>家庭血压</strong>，连续5到7天规范测量，平均值≥<span style="color:#b3382e;font-weight:600">135/85 mmHg</span>；第三，24小时动态血压≥<span style="color:#b3382e;font-weight:600">130/80 mmHg</span>。注意，一次量高不算数——紧张、刚喝咖啡、刚运动、熬夜，都会让血压临时冲高。" |
| 0:50–1:10（行动建议） | "如果你偶尔测出偏高，别自己吓自己，也别不当回事：连续7天早晚规范测量、记下来，拿给医生判断；确诊需要医生结合多次测量和评估。" |
| 1:10–1:20（结论提醒） | "记住：诊断标准有三个，确诊交给医生。个体差异大，具体请遵医嘱。" |

### 画面与字幕建议

- 0:00 分屏对比两个体检报告数字（138/88 vs 142/92），花字"凭什么？"。
- 0:15 起用三张卡片依次弹出：诊室140/90、家庭135/85、动态130/80，关键数字用红色大字。
- 0:50 出现血压计+记录本特写；结尾定格"诊断交给医生"。
- 配图素材可用国家卫健委、国家心血管病中心官网公开科普图（见参考资料链接）。

### 参考资料

1. 中国高血压防治指南修订委员会等. 中国高血压防治指南（2024年修订版）[J]. 中华高血压杂志（中英文）, 2024, 32(7):603-700.
2. 新华网《〈中国高血压防治指南（2024年修订版）〉正式发布》, 2024-08-12: http://www.news.cn/health/20240812/32ac2d4a596d4efa91f468040022103d/c.html
3. 北京市卫健委科普《血压到底要控制在什么范围最好？》, 2024-10-09: https://wjw.beijing.gov.cn/bmfw_20143/jkzs/jksh/202410/t20241009_3915367.html

### 合规提示

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9">本条仅解释诊断阈值，不对观众个人下诊断结论；是否服药、用何种药物须由医生面诊决定。</p>

---

## 第2讲｜没头晕没头痛，高血压为什么还必须治？

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9"><strong>时长：</strong>约85秒　<strong>标签：</strong>#沉默的杀手 #靶器官损害 #预防</p>

### 口播文案（标注时间节点）

| 时间 | 口播内容 |
| --- | --- |
| 0:00–0:15（误区引入） | "我一点不头晕、不头痛，血压高一点，怕什么？这是门诊最常听到的话，也是最危险的想法。" |
| 0:15–0:55（核心讲解） | "高血压被称为<strong>沉默的杀手</strong>，多数人早期没有任何感觉。《中国心血管健康与疾病报告2024》显示，2020—2022年我国18岁以上居民高血压患病率<span style="color:#b3382e;font-weight:600">31.6%</span>，知晓率43.3%、治疗率38.7%，而<strong>控制率只有12.9%</strong>。没有症状，不等于没有损害：长年高压冲击血管壁，心脏肥厚、脑卒中、心力衰竭、肾功能下降、眼底病变都在悄悄发生。在我国，脑卒中是高血压人群最主要的并发症。" |
| 0:55–1:15（行动建议） | "35岁以上建议每年至少测一次血压；有家族史、超重、吃得咸、长期饮酒的人，每半年测一次；已经确诊的，哪怕没症状也要规范管理，不能凭感觉。" |
| 1:15–1:25（结论提醒） | "没症状，是高血压最擅长的伪装。早知道、早管理，才是对自己负责。具体方案请遵医嘱。" |

### 画面与字幕建议

- 0:00 人物摸头说"我没事"，背景血管动画悄悄出现裂纹。
- 0:15 数据条依次弹出：患病率31.6% / 知晓43.3% / 治疗38.7% / 控制12.9%，控制率用红色突出。
- 0:35 用示意图标出心、脑、肾、眼四个受累器官。
- 参考素材：国家心血管病中心《中国心血管健康与疾病报告2024》公开PDF。

### 参考资料

1. 国家心血管病中心. 中国心血管健康与疾病报告2024[M]. 中国协和医科大学出版社, 2025: https://www.nccd.org.cn/Sites/Uploaded/File/2025/12/中国心血管健康与疾病报告2024.pdf
2. 《中国心血管健康与疾病报告2024》高血压章节要点解读[J]. 中华高血压杂志, 2025.
3. 新华网《年轻人请注意，小心高血压"盯上"你！》（引WHO 2025全球高血压报告）, 2025-10-07: http://www.news.cn/politics/20251007/e3522c8529084770ba217b78541d013a/c.html

### 合规提示

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9">流行学数据用于公众风险提示，不针对个人下诊断；已有不适请及时就诊。</p>

---

## 第3讲｜在家量血压，为什么总和医院不一样？

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9"><strong>时长：</strong>约90秒　<strong>标签：</strong>#家庭血压监测 #测量方法 #自测</p>

### 口播文案（标注时间节点）

| 时间 | 口播内容 |
| --- | --- |
| 0:00–0:15（误区引入） | "家里量130，到医院变150，是血压计坏了？多半不是，是方法没对。" |
| 0:15–1:00（核心讲解） | "按国家卫健委2025年全国高血压日宣传要点和基层管理标准：第一，选<strong>经过认证的上臂式电子血压计</strong>，不推荐水银血压计和腕式血压计。第二，测前静坐5分钟、排空膀胱，30分钟内不运动、不吸烟、不喝咖啡浓茶。第三，坐靠背椅、双脚平放、别跷二郎腿，裸露上臂，袖带和心脏同一水平。第四，<strong>早晚各测2到3次，间隔约1分钟取平均</strong>：早上排尿后、吃早饭前、吃降压药前；晚上临睡前。初诊或血压不稳，连续测5到7天；血压稳定后每周至少测1天。" |
| 1:00–1:18（行动建议） | "把每次的日期、时间、收缩压、舒张压、心率记在本子或手机里，复诊时带给医生，比单次数字有用得多。" |
| 1:18–1:28（结论提醒） | "测对了，数字才作数。拿不准怎么测，下次复诊让医生或护士教一遍。" |

### 画面与字幕建议

- 0:00 两个场景：家里平静测量 vs 医院排队紧张，血压数字跳动对比。
- 0:15 起做成"五步法"清单动画：选设备→静坐准备→姿势→时间频次→记录。
- 重点花字："早晚各2-3次·间隔1分钟取平均""晨起：排尿后·服药前·早饭前"。
- 参考素材：中疾控家庭自测血压提示（人民网2025-10-10转载）。

### 参考资料

1. 国家卫生健康委办公厅. 2025年全国高血压日宣传要点（国卫办医急函〔2025〕385号）, 2025-09-28: http://www.nhc.gov.cn/ylyjs/gzdt/202509/2db90f506b274a95a25ac4ec701c3416.shtml
2. WS/T 872—2025《基层医疗卫生机构高血压防治管理标准》, 国家卫生健康委, 2025-09-19发布, 2026-03-01实施: https://www.nhc.gov.cn/fzs/c100048/202509/2f3f7cce449145f8b361e70b3ed4ae9a/files/WS%20T%20872%E2%80%942025-20250930105429913.pdf
3. 人民网/中疾控《在家量血压，最容易忽略哪些细节？》, 2025-10-10: http://health.people.com.cn/n1/2025/1010/c14739-40578883.html

### 合规提示

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9">测量方法为通用规范；孕妇、儿童、心律失常等特殊人群测量方式遵医嘱。</p>

---

## 第4讲｜以为不吃咸菜就够了？护心生活方式五件事

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9"><strong>时长：</strong>约90秒　<strong>标签：</strong>#减盐 #低钠盐 #生活方式 #DASH</p>

### 口播文案（标注时间节点）

| 时间 | 口播内容 |
| --- | --- |
| 0:00–0:15（误区引入） | "我又不吃咸菜，盐总够少了吧？酱油、鸡精、挂面、加工肉里的隐形盐，才是大头。" |
| 0:15–1:02（核心讲解） | "国家卫健委宣传要点建议：每天食盐不超过<span style="color:#b3382e;font-weight:600">5克</span>，研究显示每少摄入1克盐，血压约降1.2mmHg。家里可以换<strong>富钾低钠盐</strong>——中国SSaSS研究发表在《新英格兰医学杂志》2021年，近2.1万人、随访近5年，改用低钠盐后卒中风险降14%、主要心血管事件降13%、全因死亡降12%。<span style="color:#b3382e;font-weight:600">但严重肾病、服用保钾药物的人，换盐前必须先问医生</span>。再讲四件事：减重10公斤，血压可降5到20mmHg；中等强度有氧每周150分钟，比如快走慢跑游泳，每次30分钟、每周5到7次；戒烟、尽量不饮酒；每晚睡够7到9小时，情绪别长期紧绷。" |
| 1:02–1:20（行动建议） | "今天只做一件事：买一把2克限盐勺，或者在没有肾病禁忌的前提下把普通盐换成低钠盐。" |
| 1:20–1:30（结论提醒） | "生活方式是降压的地基，但它不能替代药物，该吃药还得听医生的。" |

### 画面与字幕建议

- 0:00 镜头扫过酱油瓶、鸡精、火腿肠、挂面，逐个弹出"隐形盐"标签。
- 0:25 低钠盐包装特写，打出SSaSS三个数字：卒中↓14%、心血管事件↓13%、死亡↓12%。
- 0:45 五件事做成图标清单：限盐、减重、运动、戒烟限酒、睡眠。
- 参考素材：SSaSS原文（NEJM）、国家卫健委宣传要点。

### 参考资料

1. Neal B, et al. Effect of Salt Substitution on Cardiovascular Events and Death (SSaSS). N Engl J Med, 2021, 385:1206-1216: https://www.nejm.org/doi/full/10.1056/NEJMoa2105675
2. 国家卫生健康委. 2025年全国高血压日宣传要点, 2025: http://www.nhc.gov.cn/ylyjs/gzdt/202509/2db90f506b274a95a25ac4ec701c3416.shtml
3. 北京大学临床研究所. SSaSS与DECIDE-Salt证据及2025 ACC/AHA低钠盐推荐述评, 2025: http://pucri.bjmu.edu.cn/cn/info-12-12-2123.html

### 合规提示

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9">低钠盐并非人人适用，慢性肾病、高钾血症风险及相关用药者须先咨询医生；运动方案需结合自身心肺状况。</p>

---

## 第5讲｜血压一正常就停药？降压药五大误区一次说清

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9"><strong>时长：</strong>约90秒　<strong>标签：</strong>#用药误区 #依从性 #长效降压药</p>

### 口播文案（标注时间节点）

| 时间 | 口播内容 |
| --- | --- |
| 0:00–0:15（误区引入） | "血压降到120/80了，药是不是可以停了？先停手，这一停可能出大事。" |
| 0:15–1:05（核心讲解） | "误区一，<strong>血压正常就停药</strong>：降压药是控制不是治愈，擅自停药血压会反弹，忽高忽低比持续偏高更伤血管。误区二，怕副作用硬扛：规范用药的获益远大于已知副作用，医生会监测和调整。误区三，用降压食物、保健品代替药物：没有任何食物或保健品能替代规范降压治疗。误区四，凭感觉吃药：没感觉也要按时服。误区五，追求快速降压、自行加量或舌下含服短效硝苯地平：血压骤降可能诱发脑供血不足甚至心梗脑梗。指南优先推荐每天一次的长效药物，24小时平稳降压。" |
| 1:05–1:22（行动建议） | "要不要减药、换药、停药，带上你的家庭血压记录，复诊让医生决定，别自己当医生。" |
| 1:22–1:32（结论提醒） | "降压药不是'上瘾'，而是帮你把血压长期按住。遵医嘱，别擅自停。" |

### 画面与字幕建议

- 0:00 手伸向药盒被"停"字拦下。
- 0:15 五个误区逐条翻牌，正确做法用绿色标出，错误做法打红叉。
- 1:05 家庭血压记录本+挂号画面；结尾定格"调药找医生"。
- 参考素材：2024中国高血压防治指南药物治疗章节、国家卫健委宣传要点"规律服药"部分。

### 参考资料

1. 中国高血压防治指南（2024年修订版）药物治疗与联合治疗部分, 中华高血压杂志, 2024, 32(7).
2. 国家卫生健康委. 2025年全国高血压日宣传要点·规律服药平稳降压, 2025: http://www.nhc.gov.cn/ylyjs/gzdt/202509/2db90f506b274a95a25ac4ec701c3416.shtml
3. 沈阳市卫健委《中老年控压指南：看懂血压值，吃对降压药》（误区梳理）, 2026-10-15: https://wjw.shenyang.gov.cn/ztzl/xsxxjkdjt/202610/t20261015_5103610.html

### 合规提示

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9">本条不推荐具体药物品种与剂量；任何停药、换药、调量均须经开药医生评估。</p>

---

## 第6讲｜血压降到多少算达标？越低越好吗？

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9"><strong>时长：</strong>约85秒　<strong>标签：</strong>#降压目标 #STEP研究 #个体化</p>

### 口播文案（标注时间节点）

| 时间 | 口播内容 |
| --- | --- |
| 0:00–0:15（误区引入） | "血压是不是越低越好？降到110才安全？不是，目标要因人而异。" |
| 0:15–1:00（核心讲解） | "2024版中国指南：一般高血压患者诊室血压先降到<span style="color:#b3382e;font-weight:600">140/90以下</span>，能耐受的进一步降到<span style="color:#b3382e;font-weight:600">130/80以下</span>；合并糖尿病、冠心病、慢性肾病等高危人群，可耐受时目标130/80以下。中国STEP研究发表在《新英格兰医学杂志》2021年，8511名60到80岁中国老人，强化组目标110到130，主要心血管事件降26%、卒中降33%、急性心衰降73%。但注意，这项研究对象是相对健康的老人，<strong>体弱、多病、80岁以上不能照搬，目标要放宽、降压要慢</strong>。" |
| 1:00–1:18（行动建议） | "你的目标值由医生按年龄、合并症、耐受度定，别自己追着低值跑，出现头晕、乏力要及时反馈。" |
| 1:18–1:28（结论提醒） | "达标、平稳、个体化，六个字。具体目标，请以你的主治医生意见为准。" |

### 画面与字幕建议

- 0:00 血压计数字一路往下掉到110，配问号"越低越好？"。
- 0:20 目标值分层卡片：一般<140/90→耐受<130/80；高危<130/80；高龄放宽。
- 0:35 STEP研究数字大字：事件↓26%、卒中↓33%、心衰↓73%，旁边标注"相对健康老人，勿照搬"。
- 参考素材：STEP研究NEJM原文与新华社报道。

### 参考资料

1. Zhang W, et al. Trial of Intensive Blood-Pressure Control in Older Patients with Hypertension (STEP). N Engl J Med, 2021, 385:1282-1292. DOI:10.1056/NEJMoa2111437
2. 新华网《专家：最新研究显示老年人血压控制在130毫米汞柱以内更佳》, 2021-09-12: http://www.news.cn/politics/2021-09/12/c_1127853323.htm
3. 中国高血压防治指南（2024年修订版）降压目标部分, 2024.

### 合规提示

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9">STEP结论不适用于所有老年人；个体目标值必须由医生结合衰弱程度、合并症与耐受度制定。</p>

---

## 第7讲｜血压冲到180/120，什么时候必须打120？

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9"><strong>时长：</strong>约90秒　<strong>标签：</strong>#高血压急症 #急救 #120 #主动脉夹层 #卒中</p>

### 口播文案（标注时间节点）

| 时间 | 口播内容 |
| --- | --- |
| 0:00–0:15（误区引入） | "一量血压180/120，赶紧舌下含片硝苯地平压下去？这个动作可能帮倒忙。" |
| 0:15–1:05（核心讲解） | "区分急症，<strong>看的是有没有新发器官损害，不只看数字</strong>。出现以下任何一种，立刻拨打120：剧烈头痛、呕吐、意识模糊、视力骤降；胸痛胸闷、大汗、喘不上气；突发撕裂样胸背痛，警惕主动脉夹层；一侧肢体无力、口角歪斜、说话不清，警惕脑卒中；呼吸困难、躺不平，警惕急性心衰。如果只是数值高、没有这些症状，安静休息、间隔复测，门诊调药即可，不必涌进急诊。" |
| 1:05–1:22（行动建议） | "等待急救时让患者安静平卧、别用力；<strong>不要自行含服短效降压药</strong>，除非120调度员电话指导；记下症状出现时间和血压数值。" |
| 1:22–1:32（结论提醒） | "急症看症状，不只看数字。拿不准时，打120让专业人员判断。" |

### 画面与字幕建议

- 0:00 含药动作打红叉，配"可能帮倒忙"。
- 0:20 做成"红旗信号"清单：头痛呕吐/胸痛大汗/撕裂背痛/口角歪斜/呼吸困难，逐项配示意图。
- 1:05 120电话画面+记录时间字幕；结尾"有症状，打120"。
- 参考素材：《高血压急症的问题中国专家共识》、济南市急救中心2026全国高血压日科普。

### 参考资料

1. 中国医师协会急诊医师分会等. 高血压急症的问题中国专家共识[J]. 中华高血压杂志, 2021-12: http://zhgxyzz.xml-journal.net/cn/article/pdf/preview/10.16439/j.issn.1673-7245.2022.03.003.pdf
2. 中国高血压急症诊治规范[J]. 中华急诊医学杂志: https://seleguide.yiigle.com/uploads/guide_html/中国高血压急症诊治规范.html
3. 济南市急救中心《携手同行 控制血压》（急症识别与院前处理）, 2026-10-08: http://qsy.jinan.gov.cn/col/col11691/art/2026/art_cfcae6e26a514990806005a630286404.html

### 合规提示

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9">急救判断不能替代120调度与急诊评估；出现红旗症状务必立即呼叫急救，不要自行驾车就医。</p>

---

## 第8讲｜药吃了三种还压不住？聊聊新选择：肾去神经消融（RDN）

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9"><strong>时长：</strong>约85秒　<strong>标签：</strong>#难治性高血压 #RDN #器械治疗 #前沿进展</p>

### 口播文案（标注时间节点）

| 时间 | 口播内容 |
| --- | --- |
| 0:00–0:15（误区引入） | "药吃了好几种，血压还是压不住，能不能做个手术一劳永逸？先了解，别神化。" |
| 0:15–1:02（核心讲解） | "肾去神经消融，简称RDN：导管从大腿动脉送到肾动脉，用射频或超声打断过度活跃的交感神经信号。2023年11月美国FDA批准了射频和超声两套系统；关键随机对照试验包括SPYRAL HTN-OFF MED（《柳叶刀》2020）、RADIANCE-HTN TRIO（《柳叶刀》2021，三种药仍控制不佳的人群）和RADIANCE II（《JAMA》2023）；2024 ESC指南、2025 ACC/AHA指南已把它作为<strong>难治性或未控制高血压的辅助选项</strong>。" |
| 1:02–1:20（行动建议） | "它不是首选、不能停药、也不是人人能做：要先排除继发性高血压，用动态血压确认确实难治，再由有经验的中心评估。规范三药足量仍不达标，再去高血压专科或介入中心咨询。" |
| 1:20–1:30（结论提醒） | "新武器是药物和生活方式的补充，不是替代。是否适合，交给专科医生判断。" |

### 画面与字幕建议

- 0:00 三种药盒堆叠+血压仍高，配问号"手术一劳永逸？"。
- 0:20 动画演示导管经肾动脉、射频/超声消融神经（医学示意，避免惊悚）。
- 0:35 时间线：2020 Lancet → 2021 Lancet → 2023 JAMA/FDA批准 → 2024 ESC / 2025 ACC-AHA推荐。
- 参考素材：ACC 2026 RDN封面综述、各 pivotal 试验原文。

### 参考资料

1. Mahfoud F, et al. SPYRAL HTN-ON MED long-term, Lancet, 2022, 399:1401-1410；SPYRAL HTN-OFF MED pivotal, Lancet, 2020, 395:1444-1451.
2. Azizi M, et al. RADIANCE-HTN TRIO, Lancet, 2021, 397:2476-2486；RADIANCE II, JAMA, 2023, 329(8):651-661.
3. American College of Cardiology. Renal Denervation: From Controversy to Comeback in Hypertension Care, 2026-04: https://www.acc.org/Latest-in-Cardiology/Articles/2026/04/01/01/Cover-Story-Renal-Denervation
4. ESC Council on Hypertension/EAPCI临床共识（RDN适应证与患者筛选）, 2023.

### 合规提示

<p style="text-indent:2em;letter-spacing:.12em;line-height:1.9">RDN为侵入性介入治疗，本条仅作科普介绍，不构成手术建议；是否适合须由高血压专科与介入团队完整评估。</p>

---

<div style="background:var(--crimson-soft);border-left:4px solid var(--crimson);padding:16px 20px;border-radius:0 12px 12px 0;margin:24px 0">
<p style="margin:0 0 8px;text-indent:0;letter-spacing:.12em;line-height:1.9"><strong>统一合规声明：</strong>本系列全部内容为健康科普，不构成诊断、处方或疗效承诺。每个人的血压水平、合并疾病、耐受度不同，具体检查、用药与治疗方案请以面诊医生意见为准；出现急症信号请立即拨打120。</p>
<p style="margin:0;text-indent:0;letter-spacing:.12em;line-height:1.9">数据来源：中国高血压防治指南（2024修订版）、中国心血管健康与疾病报告2024、国家卫生健康委历年全国高血压日宣传要点、NEJM/Lancet/JAMA 等同行评议研究，出处见各讲参考资料。</p>
</div>`
  },

  {
    slug: "af-hf-tachycardia-cardiomyopathy-2026-11-26",
    title: "心跳乱，心脏也会\"累弱\"——房颤与心衰这对难兄难弟",
    date: "2026-11-26",
    tags: ["房颤", "心力衰竭", "心动过速性心肌病", "抗凝治疗", "导管消融", "心血管科普"],
    author: "孟自力",
    summary: "房颤和心衰不是两个互不相关的病，它们互为因果。本文讲清三个误区、规范治疗的三条腿，以及近年把\"心动过速性心肌病\"变成可识别、部分可逆病因的循证进展。科普参考，个体差异大，请遵医嘱就诊。",
    body: `## 门诊里最常见的三个误会

<strong>误会一</strong>："心慌是房颤，喘是心衰，两个病分开治就行。"
<strong>误会二</strong>："吃了利尿药不喘了，抗凝药怕出血，就自己停了。"
<strong>误会三</strong>："射血分数只剩三十，这辈子只能靠药维持。"

这三句话，几乎每周都能在门诊听到。它们背后指向同一个问题：<strong>房颤和心衰，比大多数人以为的要紧密得多。</strong>

## 一、为什么要放在一起看：二者互为因果

房颤发作时，心房不再有规律地收缩，只是在快速颤动，泵血效率下降；心室率又快又乱，心脏来不及充盈，泵出去的血就更少。长期处于这种状态，心脏可能被"累大、累弱"，医学上称为<strong>心动过速性心肌病</strong>。

反过来，心衰时心房压力升高、心房结构发生改变，又更容易发生房颤。两者还共享高血压、糖尿病、冠心病、肥胖、睡眠呼吸暂停等危险因素，容易形成恶性循环。

《中国心力衰竭诊断和治疗指南 2024》指出：新发心衰患者中超过一半合并房颤，新发房颤患者中超过三分之一合并心衰。《中国心房颤动管理指南 2025》显示，我国 35 岁及以上人群房颤患病率约 1.8%，估算超过 2000 万人。

<strong>别把"喘"都当成"老了"或"老慢支"。</strong> 若出现活动后气短、夜间躺不平或憋醒、下肢水肿，同时脉搏跳得又快又乱，建议到医院做两项基础检查：<strong>心电图</strong>（看节律）和<strong>心脏超声</strong>（看射血分数与心脏结构）。脉搏自测只是线索，确诊必须依靠心电图。

## 二、规范治疗"三条腿"，缺一条都不稳

### 1. 防血栓：抗凝不能自己停

房颤时血液容易在心房内淤滞形成血栓，合并心衰风险更高。指南明确：有抗凝指征者应长期口服抗凝药；非机械瓣的多数患者首选新型口服抗凝药（DOAC）。确实不能长期抗凝的人，可由医生评估左心耳封堵。

<strong>关键提醒</strong>：怕出血、要拔牙或做手术，都应先问开药医生，不能自行停药。

### 2. 治心衰：利尿药只是"缓解"，基础用药才是"治本"

利尿药主要缓解水肿和憋喘；真正改善预后的，是医生按血压、肾功能和电解质情况逐步加上的基础药物，通常包括肾素-血管紧张素系统抑制剂、β 受体阻滞剂、醛固酮受体拮抗剂、SGLT2 抑制剂等几类。<strong>不能只靠"消水肿"就以为治好了。</strong>

### 3. 管心跳：控室率与节律控制并行

心室率太快可用药物控制；症状明显、心功能下降者，需由心衰与电生理团队评估导管消融。房颤相关心动过缓或"快慢综合征"，消融也可改善症状、减少起搏器依赖。

<strong>日常自我管理三件小事</strong>：每天固定时间称体重、记尿量与气短变化；把心电图、心脏超声、肾功能、电解质报告按日期排好带去复诊；若出现一侧肢体无力、说话不清或喘憋明显加重，立即拨打 120。

## 三、新进展：有些心衰，是被"快心跳"累出来的

这几年最重要的观念变化是：<strong>心衰是一种综合征，要找病因；部分房颤相关心衰存在可逆空间。</strong>

- <strong>CASTLE-AF 研究</strong>：纳入 363 例合并心衰的房颤患者，导管消融组心血管死亡或心衰住院的相对风险下降约 38%，全因死亡风险下降约 47%。
- <strong>CASTLE-HTx 研究</strong>：2023 年欧洲心脏病学会年会公布、《新英格兰医学杂志》同期发表，纳入 194 例终末期心衰合并症状性房颤患者，消融在死亡、紧急心脏移植或紧急植入左心室辅助装置的复合终点上优于单纯药物治疗；2024 年公布的两年随访提示获益持续。
- <strong>指南更新</strong>：2023 年 ACC/AHA/ACCP/HRS 房颤指南、2024 年 ESC/EACTS 房颤指南，以及《中国心力衰竭诊断和治疗指南 2024》，均把高度怀疑房颤相关心动过速性心肌病患者的导管消融列为Ⅰ类推荐。

<strong>边界必须讲清</strong>：

1. CASTLE-HTx 是开放标签、单中心研究并因疗效优势提前终止，不能理解为"人人适合、一次根治"；
2. 是否为心动过速性心肌病，需要结合房颤病程、心脏超声，必要时心脏磁共振评估心房心室瘢痕与重构程度；
3. 存在抗凝禁忌，或左心房／左心耳已有血栓的患者，指南明确<strong>不推荐</strong>消融；
4. 消融后不能因为"心跳正常了"就自行停抗凝，是否继续由卒中风险决定。

新进展真正的价值，是提醒医患<strong>更早识别可逆病因</strong>，而不是用新技术替代规范治疗。

## 今天就能做的三件事

1. 把最近一次心电图和心脏超声报告找出来，看清楚"心律"和"射血分数"两项；
2. 如果有房颤，核对一下抗凝药是不是按医嘱在吃，有没有自行停过；
3. 若"喘"和"心跳乱"同时存在，带上所有检查资料到心内科或房颤／心衰专病门诊评估。

> <strong>免责声明</strong>：本文为健康科普，不能替代面诊，不作诊断结论与疗效承诺。所有检查、药物与介入治疗选择均存在个体差异，请遵医嘱就诊。急症请拨打 120。

## 参考资料

1. 《中国心力衰竭诊断和治疗指南 2024》，中华医学会心血管病学分会，《中华心血管病杂志》2024：https://csc.cma.org.cn/art/2024/4/18/art_619_56221.html
2. 《中国心房颤动管理指南 2025》，中华医学会心电生理和起搏分会等；数据见中青在线报道：https://wap.cyol.com/commonDetail/1388002
3. 科普中国《中国房颤日｜关注房颤，警惕并发症危机》2025：https://www.kepuchina.cn/article/articleinfo?business_type=100&ar_id=606735
4. CASTLE-AF，<em>Circulation</em> 2018；汇总见心血管网《2024 年心衰合并房颤年终盘点》：https://jsp.365heart.com/detail/article/049832DB-4E71-4CDB-93C2-5BBFE0AA01BC
5. Sohns C, et al. CASTLE-HTx. <em>N Engl J Med</em> 2023：https://med.wanfangdata.com.cn/Paper/Detail/PeriodicalPaper_zgxzxxgyxzz202308029
6. Mewton N, et al. <em>JACC</em> 2024;84(9)（CASTLE-HTx 局限性评论）：https://www.jacc.org/doi/10.1016/j.jacc.2024.06.020
7. 《2024 ESC/EACTS 心房颤动管理指南》中文解读：https://www.whuhzzs.com/data/article/lcxxg/preview/pdf/lcxxgbzz-40-10-790.pdf`
  },

  {
    slug: "minoca-guide",
    title: "心梗了，血管却是通的：读懂 MINOCA（非阻塞性心肌梗死）",
    date: "2026-11-26",
    tags: ["冠心病", "心肌梗死"],
    author: "孟自力",
    summary: "胸痛、肌钙蛋白升高、心电图改变，造影却显示血管通畅——这不是误诊，而是一个正式诊断：MINOCA，占急性心梗的 5%~15%。本文讲清它的六大病因、五步诊断路径、\"药物主线、介入例外\"的治疗原则，以及为什么心脏磁共振能改写约三分之一患者的诊断。",
    body: `"医生，造影说血管是通的，那我心梗是不是搞错了？"诊室里，这样的疑问很常见。答案是：没搞错。心肌梗死确实发生了，只是堵住心肌血流的，不是那根"看得见"的大血管。这类情况有一个正式名字——<strong>MINOCA</strong>（非阻塞性心肌梗死，Myocardial Infarction with Non-Obstructive Coronary Arteries）。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。相关检查与用药请以心内科医师的个体化评估为准。

## 一、它不是"轻微心梗"，而是一组综合征

MINOCA 的诊断需要<strong>三个条件同时满足</strong>：符合心肌梗死的全球定义（肌钙蛋白升降＋缺血证据）；造影显示主要心外膜血管狭窄小于 50%；排除心肌炎、应激性心肌病等"模仿者"。

它占全部急性心梗的 <strong>5%~15%</strong>，患者约 <strong>40% 是女性</strong>，中位年龄约 55 岁。它也不是"良性"诊断：12 个月全因死亡率约 3.4%，约 25% 的患者一年内仍有心绞痛。

## 二、六大病因，六种不同的病

| 病因 | 关键检查 | 治疗主线 |
|---|---|---|
| 斑块破裂／侵蚀 | IVUS／OCT、CMR | 双抗＋高强度他汀＋ACEI/ARB |
| 冠脉痉挛 | 乙酰胆碱激发、动态心电图 | 钙拮抗剂＋硝酸酯，慎用β阻滞剂 |
| 自发性夹层（SCAD） | OCT、CCTA | 保守为主，左主干或持续缺血才干预 |
| 冠脉栓塞 | 房颤筛查、超声、凝血 | 抗凝为主，按栓子来源治疗 |
| 微血管障碍 | CFR／IMR、CMR | 抗心绞痛药＋危险因素控制 |
| 非缺血性"模仿者" | CMR（LGE）、心肌损伤标志 | 治心肌炎／应激性心肌病，不用双抗 |

请特别注意最后一行：心肌炎和应激性心肌病<strong>根本不是心梗</strong>，把它们当成心梗上双抗，是 MINOCA 最常见的错误之一。

## 三、诊断路径：五步锁定病因

1. <strong>确认心梗</strong>：肌钙蛋白升降＋缺血证据；
2. <strong>造影评估</strong>：主要血管狭窄<50%，回放影像找夹层、血栓、慢血流；
3. <strong>排除他因</strong>：超声与磁共振剔除"模仿者"；
4. <strong>腔内影像</strong>：IVUS／OCT 发现造影漏掉的斑块破裂与夹层；
5. <strong>病因分型</strong>：功能学检查与激发试验（激发试验不在急性期做）。

其中<strong>心脏磁共振（CMR）地位很高</strong>：研究显示约三分之一的患者会因 CMR 改写诊断。病因不明的 MINOCA，应完善 CMR。

## 四、治疗：药物是主线，介入是例外

MINOCA 的治疗跟着"病因"走，不跟着"心梗"两个字走：

- 有粥样硬化证据者，按冠心病治：双抗＋高强度他汀＋ACEI/ARB——这是证据最充分的一支；
- 痉挛者用钙拮抗剂，<strong>慎用β阻滞剂</strong>；
- 栓塞者抗凝，并处理栓子来源（如房颤）；
- SCAD 以保守为主；
- 微血管障碍靠抗心绞痛药物与危险因素控制。

<strong>支架只解决"限流的狭窄"。</strong> 血运重建只用于：功能学证实的显著狭窄（FFR≤0.80）、斑块破裂伴大血栓且持续缺血、夹层累及左主干或血流动力学不稳、机械并发症。对痉挛、微血管障碍、心肌炎放支架，属于方向性错误。

## 五、随访：出院只是"查病因"的起点

前 12 个月是关键窗口。二级预防按"病因版"执行：戒烟、血压<130/80 mmHg、LDL-C<1.4 mmol/L；痉挛者优选钙拮抗剂。出现静息胸痛再发、活动耐量下降、晕厥心悸、水肿气促，或擅自停药后不适，应立即回院。

<strong>一句话总结：造影正常的心梗，更要查病因。</strong> 把"病因"两个字放在 MINOCA 的正中间——它决定查什么、治什么、防什么。

<em>主要参考：AHA 2019 MINOCA 科学声明；第四版心肌梗死全球定义；2023 ESC ACS 指南；MINOCA 多模态影像诊断综述（2025~2026）。</em>`
  },

  {
    slug: "aortic-dilation-2026-11-26",
    title: "体检报告写\"主动脉增宽\"，要紧吗？三个问题把它看明白",
    date: "2026-11-26",
    tags: ["主动脉增宽", "主动脉瘤", "家族筛查", "高血压", "心血管科普"],
    author: "孟自力",
    summary: "体检报告上的\"主动脉增宽\"是描述，不是诊断。要不要紧，取决于宽在哪一段、宽了多少、还在不在长，以及家里有没有人发生过主动脉夹层。本文用三个问题讲清读报告、手术阈值与家族筛查，并给出今天就能做的三件事。科普参考，个体差异大，请遵医嘱就诊。",
    body: `门诊里常有人拿着一张体检报告进来，坐下第一句话是：

> "大夫，报告上写'主动脉增宽'，是不是哪天就要裂开了？"

问这话的人，大多不痛、不闷、能上班，只是被这四个字吓了一晚上。今天把这件事拆成三个问题，讲清楚。

## 一、先弄明白："增宽"是描述，不是诊断

主动脉不是一根从头到尾一样粗的管子。从心脏出来，它先经过瓣环、窦部、窦管交界，再到升主动脉的管部。体检报告上的"升主动脉内径"，通常只是其中一段，<strong>不等于"主动脉根部"</strong>。拿不同段的数字互相比较，本身就不准确。

这个数还跟年龄、性别、身高体重有关。同样 40 毫米，放在一米六的人和一米八的人身上，意义并不一样。所以现在的指南更强调<strong>按体型校正之后再判断</strong>，而不是拿一个固定数字去套所有人。

还有一个容易踩的坑：心脏超声是"前缘到前缘"量，CT 和核磁是"内壁到内壁"量。换一种机器，数字可能差一点，<strong>不等于病情变了</strong>。

所以，"增宽"只说明它比参照值宽了一点。它是不是"瘤"、要不要处理，得看下面两件事。

## 二、多宽才要考虑手术？不是一条人人通用的线

国际上两套主要指南给的都是<strong>分层线</strong>，不是一条人人通用的线：

| 情况 | 需要考虑手术的直径 | 指南口径 |
|---|---|---|
| 三叶瓣，主动脉根部或升主动脉 | 55 毫米 | 2024 ESC Ⅰ/B；2022 ACC/AHA 强烈推荐 |
| 二叶瓣，根部型扩张 | 50 毫米 | 2024 ESC Ⅰ/B |
| 手术风险低、在经验丰富的中心 | 可考虑 52 毫米 | 2024 ESC Ⅱa/B |

除了大小，还要看<strong>长得多快</strong>：一年长 5 毫米，或连续两年每年长 3 毫米，也要考虑干预；遗传性主动脉病和二叶瓣的人，一年长 3 毫米就要警惕。

还有一条最容易被忽略：<strong>新出现胸背痛、气短、声音嘶哑、吞咽不顺，不管量出来多少，都要尽快就诊</strong>。症状有时比数字更早报警。

没到手术线，不等于没事。血压要管住，多数指南把目标放在 130/80 以下，能耐受的还可以更低，具体由医生定；心率偏快的人，医生可能会用 β 受体阻滞剂这一类药，让血流对管壁的冲击小一点。复查按医生定的间隔，别三年不来，也别一个月做一次 CT。

## 三、家里有人出事，我要不要查？

如果父母、子女、亲兄弟姐妹做过主动脉手术，或发生过主动脉夹层，<strong>你自己也值得查一次主动脉</strong>。

2022 年 ACC/AHA 指南把"一级亲属做主动脉影像筛查"列为最高等级推荐。国内 2019 年的专家共识写得更细：

- 家族性的，从 <strong>25 岁</strong>开始查，或比家里发病最早的人<strong>提前 10 年</strong>，哪个早按哪个；
- 第一次做 CT 或核磁，以后可以用心脏超声；
- 结果正常，<strong>每 5 年</strong>一次；65 岁以后可以不再查（首次筛查超过 60 岁者需再筛查一次）。

有些人还要考虑基因检测：45 毫米以上的主动脉瘤或夹层、发病不到 50 岁；或 50—60 岁又没有高血压；或家里有类似情况、本人有马凡那样的体型特征。

去查的时候，挂心内科、心外科或血管外科，说清三件事：<strong>家里谁、什么病、几岁发病</strong>。别上网对症状，也别因为"我没感觉"就不查——这个病，早期大多数人真的没有感觉。

## 四、今天就能做的三件事

1. <strong>把片子或光盘找出来</strong>，别只带一张报告纸；
2. <strong>问清三件事</strong>：量的是哪一段、用的什么机器、跟上次比变了多少；
3. <strong>有高血压的，把最近的血压记录带上</strong>，和报告一起给医生看。

"增宽"只是说它比参照值宽了一点。要不要紧，得看宽在哪、宽了多少、还在不在长。别自己吓自己，也别把它当成没事。

---

<strong>参考资料</strong>

1. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. <em>Circulation</em>. 2022;146(24):e334-e482. https://www.ahajournals.org/doi/10.1161/CIR.0000000000001106
2. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. <em>Eur Heart J</em>. 2024;45(36):3538-3700. https://doi.org/10.1093/eurheartj/ehae179
3. 《2024年ESC外周动脉和主动脉疾病管理指南》解读. 中华心脏与心律电子杂志. 2024. https://zhxzyxldzzz.cma-cmc.com.cn/CN/abstract/abstract42141.shtml
4. 《遗传性胸主动脉瘤/夹层基因检测及临床诊疗专家共识》. 中国循环杂志. 2019;34(4):319-325. http://www.chinacirculation.org/Admin/UploadFile/Issue/20190611_201607080003.pdf
5. 《"医"说就懂丨拆解"生命主干道"上的隐形炸弹——主动脉瘤》. 科普中国资源服务. 2025. https://cloud.kepuchina.cn/newSearch/imgText?id=7413340274533466112

> 本文为健康科普，不能替代诊疗。主动脉直径的判断需结合影像原始资料、瓣膜类型、体型与家族史，具体请遵医嘱就诊。`
  },

  {
    slug: "infant-flu-cough-medication-safety-2026-12-03",
    title: "6月龄宝宝甲流第3天只剩咳嗽、不发热，要不要吃药？一份儿科用药安全清单",
    date: "2026-12-03",
    tags: ["儿科用药", "甲型流感", "儿童咳嗽", "家庭健康", "用药安全"],
    author: "孟自力",
    summary: "6月龄属于重症流感高危人群，但\"只剩咳嗽、不发热\"又像是轻症。抗病毒药要不要上？超过48小时还有用吗？哪些止咳药绝对不能给婴儿？本文按儿科用药安全角度，把适用条件、年龄体重限制、禁忌症、不良反应和就医信号一次讲清。",
    body: `> <strong>家长速读版</strong>：本文文字较详，若只想快速看懂"要不要吃药、哪些药不能用、何时就医"，可看配图卡片版 → [《宝宝甲流咳嗽用药安全 · 家长图文指南》](baby-flu-guide.html)

> <strong>重要提示</strong>：本文为健康科普，不构成诊疗建议，不能替代医生当面诊治。婴儿（尤其 6 月龄）用药须由儿科医生面诊后决定，切勿自行购药喂服。急症请立即就医或拨打 120。

## 一、先说结论

- <strong>"仅咳嗽、无发热、精神吃奶好"通常属于轻症</strong>，多数不需要口服药，以护理观察为主。
- <strong>抗病毒药（奥司他韦）不是必选项</strong>：最佳启动时机是发病 48 小时内；已到第 3 天（超过 48 小时）才开始，对普通轻症获益有限。但因 6 月龄属于重症高危人群，是否使用需医生个体化评估。
- <strong>不要自行使用任何止咳药、复方感冒药、抗生素或阿司匹林</strong>；1 岁以下禁用蜂蜜。

## 二、抗病毒药：能不能用、怎么用

### 奥司他韦（神经氨酸酶抑制剂）

- <strong>适用条件</strong>：确诊或高度疑似甲流；发病 48 小时内启动获益最大。超过 48 小时者，若为重症、住院或有高危因素（6 月龄即属高危），经医生评估仍可考虑使用。
- <strong>年龄/体重限制</strong>：我国说明书适应证为"1 岁及以上儿童及成人治疗甲/乙流"，<strong>1 岁以下属超说明书用药</strong>，安全性有效性数据有限。但 CDC、WHO 及我国儿童流感指南支持 <strong>2 周龄以上</strong>婴儿在医生指导下使用，需按体重精确计算剂量（治疗剂量一般按 mg/kg 换算，疗程 5 天）。6 月龄具体剂量必须由儿科医生处方，家长不可自行推算。
- <strong>禁忌症</strong>：对奥司他韦或制剂成分过敏者禁用；严重肾功能不全需调整剂量；未透析的终末期肾病、严重肝功能不全不建议使用。
- <strong>常见不良反应</strong>：恶心、呕吐、腹痛（儿童以呕吐最常见），多为一过性；罕见皮疹、过敏反应，以及谵妄、异常行为等神经精神事件（多为境外儿科报告，因果关系尚未确定）。服药期间家长应观察孩子精神与行为变化。

### 玛巴洛沙韦（RNA 聚合酶抑制剂）

- <strong>本例不适用</strong>。该药在我国获批用于 1 岁及以上儿童和成人，6 月龄超出适用年龄；单次口服虽方便，但低龄婴儿缺乏数据，不可使用。

## 三、对症止咳：能用什么，不能用什么

咳嗽是呼吸道清除分泌物的保护性反射，轻度咳嗽不必强行止咳。

<strong>相对安全的护理措施（首选）</strong>：

- 生理盐水滴鼻/喷鼻，配合吸鼻器清理鼻涕（鼻后滴漏是婴儿咳嗽常见诱因）；
- 保持室内湿度 50%~60%，避免干燥、油烟、二手烟；
- 适当抬高上半身，少量多次喂奶/喂水，保证液体摄入。

<strong>药物需医生评估</strong>：痰多黏稠时，医生可能考虑氨溴索等祛痰药；6 月龄使用任何祛痰、镇咳药都须面诊后决定，不作为家庭常备自用。

## 四、就诊时医生需要确认的信息

1. 是否有病原学依据（流感抗原/核酸检测），还是仅临床推断；
2. 精确体重（用药按体重计算，不能按"月龄"估量）；
3. 起病时间是否准确（判断是否已超过 48 小时窗口）；
4. 有无高危因素：早产、先天性心脏病、哮喘/喘息史、免疫低下、神经肌肉疾病等；
5. 咳嗽性质（干咳还是有痰）、有无喘息、声音嘶哑或犬吠样咳嗽；
6. 精神状态、吃奶量与尿量；
7. 药物过敏史、基础疾病与近期用药史。

## 五、年龄/体重限制速查

| 药物 | 类别 | 适用年龄（治疗） | 关键点 |
| --- | --- | --- | --- |
| 奥司他韦 | 神经氨酸酶抑制剂 | 说明书≥1 岁；指南支持≥2 周龄 | 1 岁以下超说明书，须医生处方、按体重给量 |
| 玛巴洛沙韦 | RNA 聚合酶抑制剂 | ≥1 岁 | 6 月龄不适用 |
| 对乙酰氨基酚 | 退热镇痛 | ≥3 月龄 | 10~15 mg/kg/次；本例无发热不需用 |
| 布洛芬 | 退热镇痛 | ≥6 月龄 | 5~10 mg/kg/次；脱水时慎用 |
| 蜂蜜 | 缓解咳嗽 | ≥1 岁 | 1 岁以下禁用（肉毒杆菌中毒风险） |

## 六、这些药物不要自行给婴儿使用

- <strong>阿司匹林</strong>：儿童流感人群禁用，与 Reye 综合征（急性脑病伴肝脂肪变性）相关，可致命。
- <strong>复方感冒药</strong>：多含伪麻黄碱、氯苯那敏、右美沙芬、对乙酰氨基酚等多种成分，FDA 不建议 4 岁以下、AAP 不建议 6 岁以下使用，易致成分叠加过量。
- <strong>可待因及阿片类镇咳药</strong>：18 岁以下禁用于咳嗽，2 岁以下绝对禁用，可抑制呼吸中枢。
- <strong>右美沙芬等中枢镇咳药</strong>：2 岁以下不推荐使用。
- <strong>抗生素</strong>：甲流是病毒感染，无细菌感染证据不需使用；滥用有害。
- <strong>金刚烷胺/金刚乙胺</strong>：流感病毒普遍耐药，已不推荐使用。
- <strong>利巴韦林</strong>：不常规用于流感，疗效不确切且有不良反应。
- <strong>蜂蜜及止咳类中成药</strong>：1 岁以下禁蜂蜜；中成药须辨证，不建议家长自行给 6 月龄婴儿服用。

## 七、出现以下情况，立即就医

- <strong>呼吸</strong>：呼吸明显加快、气促、喘息、吸气时胸壁凹陷（三凹征）、口唇发绀、呼吸暂停；
- <strong>喉部</strong>：犬吠样咳嗽、声音嘶哑、吸气性喉鸣（警惕急性喉炎，可迅速堵塞气道）；
- <strong>精神</strong>：嗜睡、反应迟钝、极度烦躁、惊厥、意识改变；
- <strong>体温</strong>：后续出现持续高热（≥39℃）超过 3 天，伴剧烈咳嗽；
- <strong>消化/脱水</strong>：严重呕吐腹泻、尿量明显减少、哭时泪少、口唇干燥、尿布长时间不湿；
- <strong>喂养</strong>：婴儿拒奶、吃奶无力；
- <strong>基础病</strong>：原有哮喘、先心病等明显加重；
- <strong>病程</strong>：咳嗽持续超过 2 周仍无好转。

> 再次强调：6 月龄婴儿病情变化快、表述能力弱，家长"感觉不对劲"本身就是就医信号。本文用于建立安全意识，具体用药请务必由儿科医生面诊决定。`
  },

  {
    slug: "fh-genetic-cholesterol-2026-11-25",
    title: "血脂高不一定都是吃出来的——认识家族性高胆固醇血症",
    date: "2026-11-25",
    tags: ["血脂异常", "家族性高胆固醇血症", "遗传性高血脂", "心血管科普", "新药进展"],
    author: "孟自力",
    summary: "吃得很清淡，低密度脂蛋白胆固醇（LDL-C）还是高？可能是家族性高胆固醇血症。本文讲清三个警示信号、规范治疗三件事、家族筛查怎么做，以及 2026 年 11 月刚获批的国产 ANGPTL3 单抗适合谁。科普参考，个体差异大，请遵医嘱就诊。",
    body: `## 开场：一个被误解很久的问题

门诊里经常有人说：「我不胖，也不吃肥肉，血脂怎么还是高？」很多人以为高血脂都是吃出来的，其实有一类高血脂是<strong>遗传性疾病</strong>——家族性高胆固醇血症（familial hypercholesterolemia，FH）。它与「嘴馋」关系不大，与基因关系很大。

## 一、三个警示信号：别只盯着化验单上的「箭头」

FH 的常见原因是肝脏清除「坏胆固醇」（低密度脂蛋白胆固醇，LDL-C）的受体先天出了问题，胆固醇从出生起就不容易被清除。

- <strong>家族史</strong>：家里有男性 55 岁前、女性 65 岁前发生心梗、放支架或脑梗的人；
- <strong>体征</strong>：肘部、膝盖、跟腱等部位出现黄色瘤（皮肤或肌腱上的黄色隆起），眼周出现脂性角膜弓；
- <strong>化验单</strong>：从小体检 LDL-C 就明显升高，且饮食控制后下降有限。

2024 年《纯合子家族性高胆固醇血症早期筛查与管理中国专家共识》指出：未经治疗的纯合子 FH 患者，通常 18 岁前就发生动脉粥样硬化性心血管病，30 岁前可能死于冠心病；全球发病率约 1/30 万～1/16 万，但诊断率不足 5%，我国估计有 4001～5757 例潜在患者。更常见的杂合子 FH，则常常被误认为「体质问题」而漏诊。

> <strong>提醒</strong>：看到这些信号只是就医提示，不等于自我诊断。需要由专科结合血脂、体征、家族史，必要时基因检测来判断。

我国《中国血脂管理指南（2023 年）》建议把血脂检测列入小学、初中、高中体检常规项目；有早发心血管病家族史的儿童，可更早接受筛查。

## 二、规范治疗三件事：生活打底、药物达标、全家筛查

### 1. 生活方式是「打底」，不是替代药

低饱和脂肪饮食、规律运动、戒烟限酒、控制体重都有帮助。但对遗传性高血脂而言，生活方式通常是配角，不能替代药物。

### 2. 药物按危险分层走

- 多数杂合子 FH 以<strong>他汀</strong>为基石，不够时联合<strong>依折麦布</strong>、<strong>PCSK9 抑制剂</strong>；
- <strong>纯合子 FH（HoFH）</strong>患者因 LDL 受体功能严重缺失，常规降脂药效果有限，需要在专科多学科管理下治疗，必要时做<strong>脂蛋白血浆置换</strong>（类似把血里的坏胆固醇过滤出来）；
- 目标由医生按危险分层确定：一般 FH 患者至少让 LDL-C 较基线下降 50% 以上；已合并动脉粥样硬化性心血管病者属极高危，目标更严格（如低于 1.4 mmol/L）。

用药后并非「一劳永逸」：2024 年中国 HoFH 共识建议首次服药 1 个月后复查血脂、肝功能和肌酸激酶，之后可按医嘱每 3～6 个月复查。出现明显肌肉酸痛、乏力、尿色加深等症状，应及时就医，不要自行加药、减药或停药。

### 3. 确诊一人，筛查一家

FH 是显性遗传病。确诊后，父母、子女、兄弟姐妹等一级亲属都应做血脂检测（级联筛查）。这不是多管闲事，而是可能提前发现尚未出现症状的家人。

## 三、2026 年 11 月新进展：一条不依赖 LDL 受体的新通路

<strong>2026 年 11 月 12 日</strong>，国家药品监督管理局通过优先审评审批程序，批准国产 1 类创新药<strong>芮弗西拜单抗注射液（皮下注射，商品名：艾轻达）</strong>上市，可与低脂饮食和其他降脂药物合用，用于治疗<strong>成人和 12 岁及以上青少年的纯合子型家族性高胆固醇血症（HoFH）</strong>，以降低 LDL-C 水平。这是国内首个自主研发获批的 ANGPTL3 单抗。

<strong>为什么值得关注？</strong> 他汀、PCSK9 抑制剂主要靠上调 LDL 受体起效，而 HoFH 患者的这条通路几乎失效。ANGPTL3 单抗抑制肝脏分泌的 ANGPTL3，激活血脂分解通路，<strong>不依赖 LDL 受体</strong>，相当于另开一条路。

<strong>证据是什么？</strong> Ⅲ期研究 SHR-1918-301（结果在 2026 年欧洲心脏病学会年会最新突破性科学报告专场公布）显示：在规范低脂饮食、沿用原有降脂方案基础上，用药 12 周时，芮弗西拜单抗组较安慰剂组的 LDL-C 降幅达 64.2%；治疗 24 周时，较基线下降≥50% 的达标率为 88.9%。给药方案为固定 600 mg、每 4 周一次皮下注射。国际上，2025 年 ESC/EAS 血脂指南聚焦更新已将同靶点药物依维苏单抗（evinacumab）纳入 5 岁及以上、最大剂量降脂治疗仍未达标的 HoFH 患者的推荐（Ⅱa 类、B 级）；其关键Ⅲ期 ELIPSE HoFH 研究发表于《新英格兰医学杂志》（2020）。

<strong>边界要看清：</strong> 本次获批适应证仅覆盖 <strong>12 岁及以上 HoFH</strong>，不是普通高血脂的常规药；它是处方药，需由专科医生评估。混合型高脂血症、高甘油三酯血症等其他适应证仍处于临床研究阶段。<strong>不要因为期待新药而自行停掉正在服用的降脂药。</strong>

## 四、今天就能做的三件小事

1. 翻出最近一次体检单，把 <strong>LDL-C 的具体数值</strong>记下来（不只是看有没有箭头）；
2. 问问父母、兄弟姐妹：家里有没有人较早发生心梗、脑梗或放支架；
3. 若上面任一条符合，带上化验单去<strong>心内科或血脂专病门诊</strong>咨询；已经在服药者按医嘱规律服用并按时复查。

> <strong>结语</strong>：FH 是一种可识别、可治疗的遗传性高血脂。早发现、早规范治疗、全家一起管，预后会不一样。本文为科普参考，不构成诊断或治疗承诺；任何检查、用药与剂量调整均存在个体差异，请遵医嘱就诊。出现持续胸痛、呼吸困难、肢体无力等急症，请立即拨打 120。

## 主要参考资料

1. 中华医学会检验医学分会等：《纯合子家族性高胆固醇血症早期筛查与管理中国专家共识（2024 年）》，中华检验医学杂志，2024;47(10):1126-1138。
2. 《中国血脂管理指南（2023 年）》，中华心血管病杂志/中华医学杂志，2023。
3. 国家药品监督管理局：《国家药监局批准芮弗西拜单抗注射液（皮下注射）上市》，2026-11-12。
4. 国际科技创新中心：《国内首个！北京盛迪 1 类新药芮弗西拜单抗获批上市》，2026-11-16。
5. 恒瑞医药：《中国首个自主研发的 ANGPTL3 单抗艾轻达®获批》，2026-11。
6. 2025 Focused Update of the 2019 ESC/EAS Guidelines for the management of dyslipidaemias，Eur Heart J，2025，DOI:10.1093/eurheartj/ehaf190。
7. Raal FJ, et al. Evinacumab for Homozygous Familial Hypercholesterolemia，N Engl J Med. 2020;383(8):711-720。`
  },

  {
    slug: "renal-denervation-rdn-2026-12-02",
    title: "三种降压药都吃了，血压还是高？聊聊从神经入手的新路",
    date: "2026-12-02",
    tags: ["高血压", "难治性高血压", "RDN", "肾神经消融", "介入治疗", "心血管科普"],
    author: "孟自力",
    summary: "三种降压药足量吃了血压仍不达标，除了继续加药还有别的办法吗？本文从一位心内科医生视角讲清三件事：先分清真性与假性难治、肾神经消融（RDN）这条从神经入手的新路是什么、以及它必须说清的三个边界——不是根治、没有预防心梗卒中的证据、不是人人适合。数据来自《中国高血压防治指南（2024年修订版）》、FDA 2023年批准、2024 ESC指南与中国专家科学声明。科普参考，个体差异大，请遵医嘱就诊。",
    body: `在心内科门诊待了三十多年，我几乎每周都会遇到这样的患者：三种降压药都足量吃了，血压还是下不来，第一反应是"是不是没救了，或者药不行"。其实，很多"降不下来"，问题未必在药上。

## 一、先别急着加药：分清真性还是假性

医学上有个词叫<strong>难治性高血压</strong>：用上三种不同机制的药、其中一种是利尿剂，足量吃了，血压还是没达标。我国高血压患者约 2.45 亿，其中大约 15% 属于这一类（深圳市卫生健康委员会引《中国高血压防治指南（2024 年修订版）》）。

但在下这个结论之前，医生会先做一件事——排除"假性难治"：

- <strong>血压是不是真的高？</strong> 测量姿势不对、白大衣效应，都会让数字虚高，需要用家庭血压或 24 小时动态血压确认；
- <strong>是不是规律吃药？</strong> 漏服、自行减量很常见；
- <strong>是不是继发性高血压？</strong> 比如打鼾憋醒的睡眠呼吸暂停、肾脏或内分泌问题——把病因解决，血压可能就下来了。

这三步没走完就加药，往往越加越多、越吃越乱。下次复诊，带上完整的药单、一到两周的家庭血压记录、以及有没有打鼾憋醒、腿肿这些情况，请医生帮你判断到底是真性还是假性。

## 二、一条从神经入手的新路：RDN

如果确认是真性难治，除了加药，这几年确实多了一条路——<strong>肾神经消融</strong>（renal denervation，RDN）。

原理并不复杂：肾脏动脉周围布满交感神经，过度兴奋时会让血管收缩、身体潴留水分，血压居高不下。医生从大腿根穿刺一根细导管送到肾动脉，用射频或超声把过度活跃的交感神经"点掉"，相当于给失控的升压信号按下暂停键。一次微创介入，体表没有切口，目标是全天候平稳降压。

这不是实验室概念：

| 时间 | 里程碑 |
|---|---|
| 2023 年 11 月 | 美国 FDA 批准 Paradise（超声）与 Symplicity Spyral（射频）两套 RDN 系统，作为生活方式与降压药后血压仍控制不佳者的辅助治疗 |
| 2023 年末 | 《经皮去肾神经术治疗高血压中国专家科学声明》发表 |
| 2024 年 | 《中国高血压防治指南（2024 年修订版）》正式写入 RDN（Ⅱb, B）：排除继发性高血压后，药物难以控制或依从性差者可考虑；须在有经验的科室有序开展 |
| 2024 年 | 欧洲 ESC 高血压指南首次给出 IIb 级推荐，用于真性难治性高血压 |

降压幅度有多大？汇总 12 项假手术对照试验、2222 人的分析显示：24 小时动态收缩压平均下降约 2.81 mmHg，诊室收缩压平均下降约 4.95 mmHg；临床常见 5 到 10 mmHg 的下降。这是<strong>群体统计的平均值</strong>，不是每个人都能达到的数字。

## 三、三个边界，做之前一定问清楚

网上有人把 RDN 说成"根治高血压""再也不用吃药"——这话得打个问号。权威共识和指南说得很明白：

<strong>第一，它不是根治。</strong> RDN 是辅助治疗，多数人术后仍需药物和生活方式管理。目前还没有能预测"谁一定有效"的指标，大约三分之二的人有反应，不是人人有效。

<strong>第二，它能降压，但"防心梗、防卒中"目前没有证据。</strong> 2023 年中国专家科学声明明确指出：尚无证据表明 RDN 能直接降低心血管事件风险、提高生活质量；缺乏术后降压疗效与肾动脉解剖变化的长期随访结果。2024 年欧洲指南给它的是 IIb 级推荐，意思是"可考虑"，不是一线。

<strong>第三，不是人人能做。</strong> 中重度肾功能不全、继发性高血压，指南不推荐；它要在有经验的中心，经多学科评估和医患共同决策后决定。2026 年《去肾神经术医患共同决策中国专家建议》强调的原则是：知情充分、平等参与、循证精准、个体化、期望管理、长程管理。

所以，与其问"我能不能做"，不如带上药单和血压记录，问医生三句话：<strong>我是真性难治吗？我适不适合做？长期证据说到哪一步了？</strong> 把预期问清楚，再决定。

## 小结

RDN 是药物和生活方式之外的第三条路，给真性难治性高血压患者多一个选择。但它是第三条路，不是终点站——降压幅度有限、不能替代长期管理、预防心梗卒中的证据尚不明确。

> 本文为健康科普，不构成诊断或治疗建议。是否适合 RDN、术后如何调整用药，须由医生评估。个体差异大，请遵医嘱就诊。

## 参考资料

1. 中国高血压防治指南修订委员会.《中国高血压防治指南（2024 年修订版）》更新要点解读. 中华高血压杂志。http://zhgxyzz.xml-journal.net/cn/article/pdf/preview/10.16439/j.issn.1673-7245.2025.01.004.pdf
2. 苏晓凤, 刘健.《共识指南更新关于 RDN 的推荐｜2023 年度 RDN 领域的研究进展》. 中国医学论坛报·壹生, 2024-02-07。https://www.cmtopdr.com/post/detail/66535410-7e8b-4226-9ff3-01161a1d09e1
3. U.S. FDA. Premarket Approval P220026 — Symplicity Spyral Renal Denervation System, 2023-11-17。https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P220026
4. Catheter-Based Renal Denervation Ready for the Management of Hypertension: Evidence, Challenges, and Perspectives. JAHA / PMC, 2025。https://pmc.ncbi.nlm.nih.gov/articles/PMC11963923/
5. European Society of Cardiology. What is new in resistant hypertension? CardioPractice。https://www.escardio.org/communities/councils/cardiology-practice/education/cardiopractice/what-is-new-in-resistant-hypertension
6. 《去肾神经术医患共同决策中国专家建议》. 中华高血压杂志, 2026。http://zhgxyzz.xml-journal.net/article/doi/10.16439/j.issn.1673-7245.2026-0329?viewType=HTML`
  },

  {
    slug: "coronary-stenosis-ffr",
    title: "冠脉中度狭窄，为何不马上放支架？",
    date: "2026-10-17",
    tags: ["冠心病", "诊疗规范"],
    author: "孟自力",
    summary: "造影看到一处狭窄，患者常问\"既然看见了，为啥不顺手放个支架\"。稳定状态下，狭窄看起来多窄，和它是否明显限制供血，并不总是一回事。中间病变往往需要功能评估再决定。",
    body: `"大夫，造影都看见血管窄了，为啥不顺手给我放个支架？"在门诊，这话我听过很多遍。在慢性冠脉综合征的稳定诊疗里，狭窄"看起来有多窄"，和它"是否明显限制供血"，并不总是一回事。中间程度的病变，往往需要更多信息，才能决定怎么治疗。

## 一、看形态，也要判断供血影响

冠脉造影主要展示血管腔的形态。医生还要结合症状、病变位置、有没有心肌缺血的证据、心功能和整体风险来判断。有些狭窄需要进一步处理，有些可以先接受规范药物和生活方式管理。不是"没放支架就没治疗"，也不是"只要有狭窄就必须放"。

这里讨论的是稳定患者的决策，不能用来解释所有急性心梗、危重病变或血流不稳定的处理，更不该成为急性胸痛时在家等待的理由。

## 二、FFR 和 iFR 在回答什么

2024 年 ESC 慢性冠脉综合征指南推荐，在有创冠脉造影中，对中间程度狭窄<strong>选择性评估其功能严重程度</strong>，以指导是否进行血运重建；其中 FFR 或 iFR 评估为 <strong>Ⅰ类、A 级推荐</strong>。

这两类检查通常借助压力导丝，帮助判断病变对供血的影响。指南常用的界值是 <strong>FFR 不高于 0.80、iFR 不高于 0.89</strong> 作为功能显著的标志。但它们不是"狭窄百分比"，也不是患者可以自己套用的"支架开关"，结果仍要结合症状、其他检查和你的意愿。

> <strong>提示：</strong> 形态上的狭窄，不等于功能上的缺血；治不治，要看"供血"够不够。

## 三、暂不放支架后怎么办

如果决定暂缓血运重建，仍要管理动脉粥样硬化风险并随访：降脂、控血压、戒烟，以及按需安排其他治疗，各有各的价值。也不能因为一个功能结果不显著，就认为以后不可能出事，或把所有胸痛都归为"心理问题"。

左主干病变、复杂多支病变等，有各自的评估与决策路径，必要时还需血管内影像或心脏团队讨论，不能从网上一个数字直接得出手术结论。

## 四、复诊时建议问清三件事

"这处病变是否造成缺血？检查会怎样改变方案？暂不放支架后怎么治疗和随访？"带上完整报告，别只截"狭窄"两个字。不要自行停药，也别为追求一次处理干净而要求把所有病变都放支架。

若出现<strong>持续或加重的胸痛</strong>，尤其伴大汗、严重气促或晕厥，立即呼叫当地急救电话；在中国大陆请拨打 <strong>120</strong>，别等所谓功能检查预约。治疗的目标是改善结局和症状，而不只是让影像看起来更通畅。

> <strong>医学提示：</strong> 本文为健康科普，具体治疗决策请由心脏团队结合造影、功能检查与整体风险制定。

<strong>参考资料</strong>
2024 ESC Guidelines for the management of chronic coronary syndromes（DOI: 10.1093/eurheartj/ehae177）；2019 ESC 慢性冠脉综合征指南（DOI: 10.1093/eurheartj/ehz425，用于旧版比较）。

---

> <strong>📱 本文同步发布于微信公众号「心血管前沿」</strong>
>
> 关注公众号可第一时间收到更新；本文的公众号版本当前位于草稿箱、待群发，群发后原文链接将在此处更新。您也可在微信中搜索「心血管前沿」关注孟自力医生的公众号，获取更多心血管科普。

关于冠心病诊疗路径与二级预防的更多内容，可回到科普主页 [「疾病科普」](../index.html#diseases) 与 [「预防保健」](../index.html#prevent) 板块查阅。`
  },

  {
    slug: "left-main-coronary-intervention-2026-12-02",
    title: "心脏的\"总闸门\"堵了，放支架还是搭桥？一次讲清左主干病变",
    date: "2026-12-02",
    tags: ["冠心病", "左主干病变", "支架", "搭桥", "介入治疗", "科普"],
    author: "孟自力",
    summary: "左主干是给左心室大部分心肌供血的\"总闸门\"，它一旦出问题，后果往往很严重。本文用通俗语言讲清楚：左主干病变为何凶险、如何用 IVUS/FFR 精确评估、放支架还是搭桥怎么选、什么情况需要谨慎，以及术后如何长期管理。",
    body: `冠状动脉里有一段血管特别关键，它就是<strong>左主干</strong>。有人把它比作心脏的"总闸门"——因为它一旦堵了，受影响的是大片心肌。今天我们把这个"总闸门"的问题讲清楚。

> 先说明：本文是健康科普，讲的是一般性原则，不能替代面诊。具体治疗选择，一定要由心脏团队结合你的检查判断。

## 一、为什么左主干这么重要

左主干是左冠状动脉的起始段，很短的一段，却承担着大任：在大多数人的血管分布（右优势型）中，左心室约 <strong>75%</strong> 的血供来自左主干；如果是左优势型，几乎全部左心室血供都靠它。

正因为供血范围大，它的狭窄意义远超一般血管：<strong>别的血管窄 70% 才算显著狭窄，左主干窄 50% 就要高度重视。</strong>

更麻烦的是，多数左主干病变属于"无保护左主干"——缺乏有效的侧支循环代偿。一旦急性闭塞，可能导致大面积心肌缺血、恶性心律失常，甚至猝死。文献报道，未经治疗的无保护左主干病变，一年死亡率可达 <strong>30%~50%</strong>（转述口径，以原文为准）。

## 二、它有多常见？

在显著的冠状动脉狭窄中，左主干病变约占 <strong>5%</strong>，其中约 <strong>80%</strong> 是分叉病变（也就是累及分支）。占比不算高，但因为凶险，一直是冠心病介入领域最受关注的病变之一，被归为"复杂高危病变"。

## 三、诊断：不能只看"窄了几成"

你可能会想：做个冠脉造影，看看窄多少不就行了？

问题恰恰在这里。左主干<strong>短、粗、还分叉</strong>，在造影下常有重叠投影，容易高估或低估狭窄程度。所以医生会加做两类检查：

- <strong>血管内超声（IVUS）</strong>：把一个小超声探头送进血管，直接测量"最小管腔面积（MLA）"。一般 MLA 大于 6.0 mm² 多认为不缺血，小于 4.5 mm² 提示缺血，中间值需要进一步评估；
- <strong>血流储备分数（FFR）</strong>：用压力导丝测量狭窄是否真的引起缺血，判断值一般以 0.80 为界。

2025 中国 PCI 指南对左主干干预阈值更谨慎，就是为了避免漏掉那些"看着不重、实际缺血"的患者（具体阈值以指南原文为准）。

一句话：<strong>左主干的决策，靠的是造影＋腔内影像＋功能学的综合判断，而不是一眼看百分比。</strong>

## 四、治疗：放支架还是搭桥

一旦确认左主干显著狭窄（≥50%）且有缺血证据，通常需要进行血运重建——也就是"疏通"。指南明确，左主干显著狭窄的血运重建是 <strong>Ⅰ类推荐</strong>。

有两条路：

- <strong>PCI 支架介入</strong>：通过血管把支架送到狭窄处撑开，创伤小、恢复快；
- <strong>CABG 冠状动脉搭桥</strong>：开胸手术，从其他血管"接一根管子"绕过狭窄段，建立新的供血通道。

怎么选？临床上常用 <strong>SYNTAX 评分</strong>（根据冠脉解剖复杂度打分）来辅助决策。根据 2025 中国 PCI 指南：

- <strong>SYNTAX ≤22 分（低危）</strong>：支架与搭桥都是Ⅰ类推荐；
- <strong>23~32 分（中危）</strong>：需要心脏团队权衡、共同决策；
- <strong>≥33 分（高危）</strong>：更倾向搭桥。

此外，合并糖尿病、多支血管病变、左心室功能受损的患者，搭桥的长期获益通常更明确。

## 五、证据怎么说：一场"世纪之争"

PCI 能不能替代搭桥，是介入心脏病学争论多年的话题。大型研究（SYNTAX、NOBLE、EXCEL 等）及其荟萃分析给出的结论方向大致一致：

- <strong>全因死亡</strong>：两者没有显著差异；
- <strong>再次血运重建</strong>：PCI 高于 CABG（也就是说，支架后再堵、需要处理的机会更多）；
- <strong>卒中</strong>：部分研究中 CABG 更高。

所以"哪个更好"没有简单答案——<strong>关键是选对患者、选对策略</strong>，由心内、心外科医生组成的心脏团队共同决定。

## 六、什么情况要慎重

- <strong>临界病变</strong>：左主干 50%~70% 的狭窄，一般没有直接的支架指征，需要负荷试验或 FFR/IVUS 证实缺血后再决定；
- <strong>出血高危</strong>：有消化道出血史、脑动脉瘤，或不能耐受双联抗血小板治疗者，放支架要慎重；
- <strong>搭桥的禁忌</strong>：脑卒中、脑出血病史，肺功能差（COPD）、心功能极差者，可能不适合开胸手术；
- <strong>三条红线</strong>：无缺血证据不急于放支架；擅自停双抗可能导致支架内血栓，危及生命；出现急症信号要立即就医。

## 七、术后如何长期管理

- <strong>规范双抗</strong>：按医嘱、按疗程服用双联抗血小板药物，绝不自行停药；
- <strong>强化降脂</strong>：他汀类药物稳定斑块，把低密度脂蛋白降到目标值；
- <strong>控制危险因素</strong>：血压、血糖达标，戒烟限酒，规律运动；
- <strong>搭桥患者</strong>：更需监测桥血管情况，定期复查。

如果出现这些信号，请立即就医，必要时拨打 <strong>120</strong>：静息状态下胸痛再发或加重、胸痛伴大汗和濒死感、活动耐量明显下降、心悸伴头晕黑矇。

## 写在最后

左主干病变的治疗，是解剖、功能、循证证据和患者意愿的综合决策。查出这个问题，不要只盯着报告上的"窄了几成"，不妨带着造影结果问医生三个问题：<strong>我的 MLA 和 FFR 是多少？SYNTAX 评分多少？为什么推荐支架或搭桥？</strong>

> 本文为健康科普，数据与诊疗口径为文献/指南转述，发布前请复核原文；个体差异大，具体诊治请遵医嘱。`
  },

  {
    slug: "tmvr-mitral-valve-replacement-2026-12-02",
    title: "心脏瓣膜\"修不好\"又\"开不了刀\"？经导管二尖瓣置换给你讲清楚",
    date: "2026-12-02",
    tags: ["二尖瓣反流", "瓣膜病", "TMVR", "介入治疗", "结构性心脏病", "科普"],
    author: "孟自力",
    summary: "二尖瓣反流是最常见的心脏瓣膜病，很多高龄患者却因身体条件无法开胸手术。经导管二尖瓣置换（TMVR）为这部分患者提供了一条新路径。本文用通俗语言讲清楚：什么是二尖瓣反流、TMVR 怎么\"换瓣\"、\"什么人适合、什么人不适合\"，以及术后如何长期管理。",
    body: `门诊里常有患者或家属问我："大夫，心脏瓣膜关不严，听说能修也能换，到底怎么回事？"

心脏里其实有四扇"门"（瓣膜），二尖瓣是其中很重要的一扇，位于左心房和左心室之间。今天我们专门聊聊它"关不严"这件事，以及近几年发展很快的一项技术——<strong>经导管二尖瓣置换术（TMVR）</strong>。

> 先说明：本文是健康科普，讲的是一般性原则，不能替代面诊。你或家人是否适合某种治疗，一定要由心脏团队结合具体情况判断。

## 一、二尖瓣反流：一扇关不严的"单向门"

正常情况下，二尖瓣像一扇单向门：血液从左心房流向左心室时打开，心室收缩时关闭，防止血液倒流。

如果这扇门<strong>关不严</strong>，血液就会在心脏收缩时倒流回左心房，这就是<strong>二尖瓣反流</strong>。轻度的很多人都有，往往只需定期复查；但<strong>重度反流</strong>会引起活动后气短、平躺憋气、下肢水肿，长期还会让心脏扩大、心功能下降。

它有多常见？文献报道，我国重度二尖瓣反流患者约 <strong>550 万</strong>，需要干预者约 <strong>750 万</strong>；65 岁以上人群中重度反流的比例约 <strong>19.1%</strong>，其发病率是主动脉瓣狭窄的 5 倍以上（以上均为文献转述口径，以原文为准）。

## 二、传统治疗的难题：很多人"开不了刀"

有症状的重度原发性二尖瓣反流，首选是<strong>外科手术</strong>——要么修复，要么置换，疗效确切。

但现实问题是：不少患者年龄大、合并症多，外科手术风险很高。有资料显示，重度 MR 患者中能耐受外科手术的比例并不高，相当一部分人因为"手术风险过高"而失去了手术机会。

过去还能选择<strong>经导管缘对缘修复（TEER）</strong>——用夹子把瓣叶夹合起来，减少反流。它创伤小、安全性好，但对一部分复杂解剖（比如瓣叶拴系严重、对合高度不足的患者），夹合后仍可能残留反流。

于是，<strong>能不能不开胸，直接换一个新瓣膜？</strong> 这就是 TMVR 要解决的问题。

## 三、TMVR 是怎么"换瓣"的

TMVR 全称是经导管二尖瓣置换术：通过导管路径，把人工瓣膜送到病变的二尖瓣位置并固定，让它替代原来的瓣膜工作，目标是尽量消除反流。

按"靠什么支撑"可分为四类：

- <strong>瓣中瓣（ViV）</strong>：以前做过生物瓣置换，瓣膜衰败后再放一个新瓣；
- <strong>环中瓣（ViR）</strong>：以前做过瓣环成形，在成形环里再置换；
- <strong>钙化环中瓣（ViMAC）</strong>：借患者自身严重钙化的二尖瓣环作支撑；
- <strong>自体瓣中瓣</strong>：把瓣膜直接锚定在病变的原生二尖瓣处——这才是真正意义上的 TMVR。

路径主要有两条：<strong>经心尖</strong>（从心尖穿刺进入，同轴性好但创伤较大）和<strong>经股静脉房间隔</strong>（从腿部血管进入、穿过房间隔，恢复快但操作更难）。目前经心尖仍占多数。

## 四、为什么它不是"想做就能做"

二尖瓣比主动脉瓣复杂得多：它呈动态的"马鞍形"，瓣环柔软、随心动周期变化，周围还有腱索、冠状动脉和左室流出道。这些特点带来了四大技术难点：

1. <strong>瓣周漏</strong>：马鞍形瓣环不好贴合，新瓣膜边缘容易漏血；
2. <strong>瓣膜锚定</strong>：瓣环软、压力高，瓣膜要放得准、稳，还不损伤心脏；
3. <strong>左室流出道梗阻（LVOTO）</strong>：新瓣膜可能挡住血液流出左室的通道，这是<strong>第一大排除因素</strong>——临床上常用 neo-LVOT 面积评估，≤1.9 cm² 时风险高；
4. <strong>瓣膜耐久性</strong>：二尖瓣生物瓣比主动脉瓣更容易早期退化，长期效果还需观察。

正因如此，TMVR 的<strong>解剖筛查失败率高达 60%~89%</strong>（不同研究口径，转述数据），绝大多数患者因解剖条件不匹配而不适合。

## 五、效果如何？指南怎么说

从已有数据看（均为转述口径，以原文为准）：

- CHOICE-MI 登记中，TMVR 手术死亡率约 <strong>1.8%</strong>（TEER 为 0%）；
- Intrepid 器械一年随访显示，达到无/微量反流的患者约 <strong>96%</strong>，一年全因死亡率约 <strong>6.7%</strong>。

指南层面，2025 ESC/EACTS 瓣膜病指南对<strong>广泛二尖瓣环钙化、有症状</strong>的患者，给出经导管二尖瓣置入（TMVI）<strong>Ⅱb C</strong> 的谨慎推荐。

需要如实说明的是：TMVR 目前整体仍处早期阶段，多数器械在临床试验中，长期耐久性和抗栓策略仍在积累，适应证也在不断调整。

## 六、什么人适合?什么人要慎重?

<strong>更适合考虑 TMVR 的情况：</strong>

- 有症状的重度二尖瓣反流；
- 经心脏团队评估<strong>不适合外科手术</strong>；
- 也不适合 TEER 的复杂解剖；
- 生物瓣衰败的"瓣中瓣"、严重二尖瓣环钙化等场景。

<strong>需要慎重或不适合的情况：</strong>

- neo-LVOT ≤1.9 cm²，左室流出道梗阻风险高；
- 左心室尺寸过小或过大、瓣环超出可用瓣膜范围；
- 严重右心功能不全、肺血管阻力过高；
- 不能耐受抗凝或抗血小板治疗；
- 活动性感染、心内血栓，或中心经验不足。

一句话总结：<strong>TMVR 不是 TEER 的"升级版"，而是补充路径</strong>，解决的是"修不好、又开不了刀"的那部分患者。选择权在心脏团队。

## 七、换瓣之后怎么长期管理

- <strong>规范抗栓</strong>：按医嘱抗凝或抗血小板，切勿自行停药；
- <strong>管理心衰</strong>：限盐、利尿、控制血压和心率，定期随访；
- <strong>定期复查超声</strong>：看反流量、瓣膜功能，监测瓣膜衰败与血栓迹象；
- <strong>警惕感染</strong>：牙科或手术操作前咨询医生，预防感染性心内膜炎。

出现这些信号要及时就医：活动后气促明显加重、夜间不能平卧、下肢水肿或体重快速增加、心悸头晕、发热寒战。

## 写在最后

二尖瓣反流的治疗已经进入"个体化、微创化"的时代。对开不了刀的患者，TMVR 提供了一条新路，但它不是人人都适合，也不是一劳永逸。带上你的检查资料，请心脏团队评估"能不能修、要不要换"，才是最稳妥的做法。

> 本文为健康科普，数据与诊疗口径为文献/指南转述，发布前请复核原文；个体差异大，具体诊治请遵医嘱。`
  },

  {
    slug: "cardio-8-2026-10-20",
    title: "心血管健康八讲（第2期）｜八个“没想到”：心血管病最容易被忽略的八件事",
    date: "2026-10-20",
    tags: ["每日八讲", "心血管科普", "高血压", "心梗", "房颤"],
    author: "孟自力",
    summary: "打鼾、女性心梗、撕裂样背痛、走一段就腿疼、阿司匹林、术后康复、手表房颤、冬季血压——8条短视频口播稿，每条只讲一个知识点，附时间节点、画面字幕建议与权威参考资料。",
    body: `> 本文是 B 站「心血管健康八讲」第 2 期的完整口播稿，配套视频将陆续发布在 [孟自力的 B 站空间](https://space.bilibili.com/670033772)。每条 60—90 秒，只讲一个知识点；文末附全部参考资料与合规说明。

上一期，我们讲了8个门诊最常被问到的问题。这一期，把镜头转向更容易被忽略的角落：夜里的鼾声、女性不典型的胸闷、突然撕裂的背痛、走一段就酸的腿，还有术后“静养”的误区、手表的提示、冬天的血压。

心血管病最会“伪装”。它不一定以剧烈胸痛开场，有时只是一句“最近有点累”、一次“走快了腿酸”、一条手表提示。看见这些信号，比记住多少术语都重要。

8条仍然按一条完整的路线展开：识别信号（第1—2讲）→ 不能等的急症（第3—4讲）→ 用药与康复的边界（第5—6讲）→ 新技术与季节管理（第7—8讲）。每条只讲一个知识点，60到90秒。

说明：以下为健康科普文案，不构成诊断、处方或疗效承诺；个体差异，具体诊疗请遵医嘱就诊。

## 这一期，先看一张地图

这8条不是简单拼盘，而是一条完整的“识别—急救—治疗—管理”路线：<strong>识别被忽略的信号（第1–2讲）→ 处理不能等的急症（第3–4讲）→ 守住用药与康复的边界（第5–6讲）→ 用好新技术、管好季节波动（第7–8讲）</strong>。建议按顺序发布，让观众从“知道”走到“做到”。

| 讲次 | 标题 | 只讲一件事 | 时长 |
|---|---|---|---|
| 第一讲 | <strong>打鼾不是睡得香：夜里“憋气”，白天血压高</strong> | 打鼾伴憋气，是夜间反复缺氧，不只是“吵”。 | 约71秒 |
| 第二讲 | <strong>女性心梗不一定是“捂胸口”：这些表现更常见</strong> | 女性心梗症状常不典型，别用“像不像”来判断。 | 约72秒 |
| 第三讲 | <strong>突然撕裂样背痛：别当胃病，这可能是主动脉夹层</strong> | 突发撕裂样胸背痛，先打120，别忍、别自己开车。 | 约72秒 |
| 第四讲 | <strong>走几百米腿就疼：不是缺钙，可能是下肢血管堵了</strong> | 间歇性跛行查ABI；戒烟是最有效的第一步。 | 约75秒 |
| 第五讲 | <strong>阿司匹林能防心梗？先算风险，再决定吃不吃</strong> | 一级预防要个体化，60岁以上不推荐新开始。 | 约71秒 |
| 第六讲 | <strong>支架、搭桥术后“静养”？越躺越没劲</strong> | 心脏康复是一套处方，不是“多躺着”。 | 约72秒 |
| 第七讲 | <strong>手表提示“疑似房颤”，要不要马上吃药？</strong> | 手表只负责提醒，确诊靠心电图，用药听医生的。 | 约72秒 |
| 第八讲 | <strong>一到冬天血压就高：起床后先做对这3件事</strong> | 冬天血压会升高：测到位、慢起床、别自行加药。 | 约72秒 |

> 时长为按 1.0 倍语速估算的成片长度，实际剪辑可有 3—5 秒浮动；时间节点是剪辑参考，不是硬性台词停顿。

## 第一讲｜打鼾不是睡得香：夜里“憋气”，白天血压高

> <strong>只讲一件事：</strong> 打鼾伴憋气，是夜间反复缺氧，不只是“吵”。

<strong>时长：</strong> 约71秒　|　<strong>画幅：</strong> 竖屏 9:16　|　<strong>结构：</strong> 痛点/误区 → 核心讲解 → 行动建议 → 结论提醒

### 口播文案

<strong>0:00–0:08</strong>　家里人说你打鼾像打雷，中间还会突然停几秒，再猛吸一口气。别笑，这不叫睡得香，这是夜里在反复憋气。

<strong>0:08–0:36</strong>　医学上叫阻塞性睡眠呼吸暂停。睡着以后，咽喉肌肉松弛，气道反复塌陷，一夜可能憋醒几十次，血氧一阵阵往下掉。身体以为自己在窒息，交感神经整夜兴奋，血压和心率都降不下来。我国约有1.76亿成人存在睡眠呼吸暂停，中重度大约6600万；2023年心血管病住院患者里合并睡眠呼吸暂停的，78.6%同时有高血压。它还会增加房颤、心衰和脑卒中的风险。

<strong>0:36–1:01</strong>　怎么判断？记住三个信号：鼾声大而且不规律、白天困到开会都能睡着、早上起来头痛口干。如果还合并血压难控制、房颤或者心衰，建议去睡眠门诊做一次夜间监测。在家可以先做两件事：侧卧睡，睡前3小时不喝酒；超重的人，减重是证据最充分的非器械治疗之一，哪怕只减掉体重的5%到10%，打鼾和憋气也可能明显减轻。

<strong>1:01–1:11</strong>　记住：打鼾不是睡得香，是气道在报警。要不要用呼吸机，让睡眠专科医生看监测结果决定，别自己买一台就用。个体差异，遵医嘱就诊。

### 画面与字幕建议

- 0–8秒　医生半身出镜，背景是卧室；画面右侧出现“鼾声波形”，中间几次“停顿—猛吸气”。
- 8–36秒　动画：气道塌陷→血氧曲线下坠→交感神经兴奋→血压上升；叠加“1.76亿”“6600万”“78.6%”三个数字。
- 36–61秒　实拍：侧卧睡姿、床头不放酒；手机备忘录列“三个信号”；睡眠监测电极示意图。
- 61–71秒　定格字幕“打鼾不是睡得香”，右下角小字“个体差异，遵医嘱”。

- 主字幕每屏不超过14字；“憋气”“血氧”用黄色描边。
- 三个数字依次放大停留1.5秒，注明“中国心血管健康与疾病报告2024”。
- “减重5%—10%”加粗；不要出现“根治”“包好”等绝对化表述。
- 常驻角标“健康科普·不替代面诊”。

### 参考资料

- <strong>R3</strong> 国家心血管病中心. 中国心血管健康与疾病报告2024[R]. 北京: 国家心血管病中心, 2025. [链接](https://www.nccd.org.cn/Sites/Uploaded/File/2025/12/%E4%B8%AD%E5%9B%BD%E5%BF%83%E8%A1%80%E7%AE%A1%E5%81%A5%E5%BA%B7%E4%B8%8E%E7%96%BE%E7%97%85%E6%8A%A5%E5%91%8A2024.pdf)
- <strong>R4</strong> Benjafield AV, Ayas NT, Eastwood PR, et al. Estimation of the global prevalence and burden of obstructive sleep apnoea: a literature-based analysis[J]. Lancet Respir Med, 2019, 7(8): 687-698. DOI: [10.1016/S2213-2600(19)30198-5](https://doi.org/10.1016/S2213-2600(19)30198-5)
- <strong>R1</strong> 中国高血压防治指南修订委员会, 高血压联盟(中国), 中国医疗保健国际交流促进会高血压病学分会, 等. 中国高血压防治指南（2024年修订版）[J]. 中华高血压杂志（中英文）, 2024, 32(7): 603-700. DOI: [10.16439/j.issn.1673-7245.2024.07.002](https://doi.org/10.16439/j.issn.1673-7245.2024.07.002)
- <strong>R2</strong> Jones DW, Ferdinand KC, Taler SJ, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults[J]. J Am Coll Cardiol, 2025, 86(18): 1567-1678. DOI: [10.1016/j.jacc.2025.05.007](https://doi.org/10.1016/j.jacc.2025.05.007)
- <strong>R23</strong> National Heart, Lung, and Blood Institute. Sleep Apnea[EB/OL]. Bethesda: NIH, 2025. [链接](https://www.nhlbi.nih.gov/health/sleep-apnea)

> <strong>合规提示：</strong> 睡眠呼吸暂停的诊断需夜间睡眠监测，呼吸机（CPAP）压力须由医生滴定，不建议自行购买使用。打鼾合并白天嗜睡、血压难控者，请到睡眠专科或心内科就诊。

---

## 第二讲｜女性心梗不一定是“捂胸口”：这些表现更常见

> <strong>只讲一件事：</strong> 女性心梗症状常不典型，别用“像不像”来判断。

<strong>时长：</strong> 约72秒　|　<strong>画幅：</strong> 竖屏 9:16　|　<strong>结构：</strong> 痛点/误区 → 核心讲解 → 行动建议 → 结论提醒

### 口播文案

<strong>0:00–0:09</strong>　很多女性心梗，不是捂着胸口倒下，而是胃不舒服、后背发酸、莫名乏力，忍了两天才去，结果错过了最佳抢救时间。

<strong>0:09–0:40</strong>　2023年我国急性心梗住院患者里，女性占28.9%；但女性住院死亡率是5.5%，明显高于男性的3.3%。这不是因为女性更脆弱，而是症状常常不典型、就医更晚、合并高血压和糖尿病的比例更高。女性心梗可以表现为胸闷气短、恶心呕吐、上腹或后背痛、出冷汗、极度疲劳，甚至只是一种说不出的难受。有研究提示，这些“非典型”表现更容易被误认为焦虑或者胃病。绝经以后，风险还会明显上升。

<strong>0:40–1:06</strong>　记住三个关键词：新出现、活动相关、休息不缓解。以前没有的胸部不适，一走路、一上楼就出现，休息十几分钟还不缓解，别等，立刻拨打120。不要自己开车，也不要先吃一堆药观察。如果身边人出现这些情况，让他坐下、松开衣领，别让他自己走动。到了医院，主动告诉医生三件事：什么时候开始、和活动有没有关系、有没有出汗恶心。

<strong>1:06–1:12</strong>　女性护心，别把累和更年期，当成所有不舒服的解释。个体差异，遵医嘱就诊。

### 画面与字幕建议

- 0–9秒　分屏：左边“捂胸口”的刻板印象，右边女性真实场景（办公桌前捂上腹、扶着楼梯喘）。
- 9–40秒　大数字“28.9%”“5.5%”“3.3%”对比动画；旁边列出4种非典型表现图标。
- 40–66秒　实拍：拨120、坐下松衣领、给医生描述“三件事”的字卡。
- 66–72秒　定格“女性心梗，不一定胸痛”；加“个体差异，遵医嘱”。

- “28.9%”“5.5% vs 3.3%”红色加粗，注明来源年份。
- 四种表现用图标+短词，避免恐吓式配乐。
- “立刻拨打120”单独全屏1.5秒。
- 常驻角标“健康科普·不替代面诊”。

### 参考资料

- <strong>R3</strong> 国家心血管病中心. 中国心血管健康与疾病报告2024[R]. 北京: 国家心血管病中心, 2025. [链接](https://www.nccd.org.cn/Sites/Uploaded/File/2025/12/%E4%B8%AD%E5%9B%BD%E5%BF%83%E8%A1%80%E7%AE%A1%E5%81%A5%E5%BA%B7%E4%B8%8E%E7%96%BE%E7%97%85%E6%8A%A5%E5%91%8A2024.pdf)
- <strong>R17</strong> Vogel B, Acevedo M, Appelman Y, et al. The Lancet women and cardiovascular disease Commission: reducing the global burden by 2030[J]. Lancet, 2021, 397(10292): 2385-2438. DOI: [10.1016/S0140-6736(21)00684-X](https://doi.org/10.1016/S0140-6736(21)00684-X)
- <strong>R14</strong> Rao SV, O'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes[J]. Circulation, 2025, 151(13): e771-e862. DOI: [10.1161/CIR.0000000000001309](https://doi.org/10.1161/CIR.0000000000001309)

> <strong>合规提示：</strong> 胸痛/胸闷的病因很多，本条不提供自我诊断。出现持续胸痛、呼吸困难、晕厥、大汗，请立即拨打120；女性更年期症状与心脏症状可能重叠，需由医生结合心电图、肌钙蛋白等检查判断。

---

## 第三讲｜突然撕裂样背痛：别当胃病，这可能是主动脉夹层

> <strong>只讲一件事：</strong> 突发撕裂样胸背痛，先打120，别忍、别自己开车。

<strong>时长：</strong> 约72秒　|　<strong>画幅：</strong> 竖屏 9:16　|　<strong>结构：</strong> 痛点/误区 → 核心讲解 → 行动建议 → 结论提醒

### 口播文案

<strong>0:00–0:10</strong>　突然一阵撕裂样的胸背痛，像被刀从后背劈开。很多人第一反应是胃病、岔气，想忍一忍。这一忍，可能就错过了黄金抢救时间。

<strong>0:10–0:42</strong>　这可能是主动脉夹层。主动脉是身体最大的血管，内膜撕开一个口子，高压血流冲进血管壁，把血管劈成两层。它每年每百万人中大约有5到30例，看似少见，但一旦发生，进展非常快。A型夹层最凶险，未经手术，发病后每过一小时，死亡率大约增加1%。它和心梗很像，但疼痛常是撕裂样、刀割样，可以从胸口串到后背、腰腹，还可能两侧血压不对称、晕厥。高血压是最重要的可控危险因素，冬天和清晨尤其要当心。

<strong>0:42–1:05</strong>　怀疑夹层，做三件事：第一，立刻拨打120，说清楚“突发撕裂样胸背痛”；第二，别自己开车、别热敷按摩，用不用药听急救人员安排；第三，到医院配合做主动脉CTA，这是确诊的关键。如果医生建议手术，别因为怕开刀一拖再拖。还要记住：夹层术后不是一劳永逸，血压要长期管好，复查要按时。

<strong>1:05–1:12</strong>　记住：突发的、撕裂样的胸背痛，是要命的信号，不是忍一忍就过去的。个体差异，遵医嘱就诊。

### 画面与字幕建议

- 0–10秒　医生神情严肃，背景出现“刀劈样”动画；字幕“撕裂样？刀割样？”
- 10–42秒　主动脉三维动画：内膜撕裂→真假腔；标注“A型”“每1小时+1%”。
- 42–65秒　三件事字卡：打120／别开车／配合CTA；加“术后长期控压”。
- 65–72秒　定格“撕裂样背痛，别忍”；加“立即拨打120”。

- “撕裂样”“刀割样”用红色大字；避免展示真实血腥画面。
- “5—30例/百万人”“每小时约1%”注明来源。
- “不要自行服用阿司匹林等药物”作为小字提示。
- 常驻角标“健康科普·不替代面诊”。

### 参考资料

- <strong>R7</strong> Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases[J]. Eur Heart J, 2024, 45(36): 3538-3700. DOI: [10.1093/eurheartj/ehae179](https://doi.org/10.1093/eurheartj/ehae179)
- <strong>R8</strong> Isselbacher EM, Preventza O, Hamilton Black J 3rd, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease[J]. Circulation, 2023, 146(24): e334-e482. DOI: [10.1161/CIR.0000000000001106](https://doi.org/10.1161/CIR.0000000000001106)
- <strong>R1</strong> 中国高血压防治指南修订委员会, 高血压联盟(中国), 中国医疗保健国际交流促进会高血压病学分会, 等. 中国高血压防治指南（2024年修订版）[J]. 中华高血压杂志（中英文）, 2024, 32(7): 603-700. DOI: [10.16439/j.issn.1673-7245.2024.07.002](https://doi.org/10.16439/j.issn.1673-7245.2024.07.002)
- <strong>R22</strong> 中国胸痛中心联盟. 中国胸痛中心官方网站[EB/OL]. [链接](https://www.cpccn.org/)

> <strong>合规提示：</strong> 突发剧烈胸背痛需立即急诊，不能通过网络判断。疑似夹层时不要自行服用抗凝、抗血小板药物；是否手术、何时手术由心脏大血管外科团队根据分型、并发症和全身情况决定。

---

## 第四讲｜走几百米腿就疼：不是缺钙，可能是下肢血管堵了

> <strong>只讲一件事：</strong> 间歇性跛行查ABI；戒烟是最有效的第一步。

<strong>时长：</strong> 约75秒　|　<strong>画幅：</strong> 竖屏 9:16　|　<strong>结构：</strong> 痛点/误区 → 核心讲解 → 行动建议 → 结论提醒

### 口播文案

<strong>0:00–0:11</strong>　走两三百米，小腿就酸胀、发沉、疼，站一会儿又能走。很多老人说是缺钙、是腰椎病，其实可能是腿上的血管堵了。尤其是吸烟和糖尿病的人。

<strong>0:11–0:40</strong>　这叫下肢动脉硬化闭塞症，和冠心病是同一个病、不同部位。斑块长在供应腿部的动脉里，走路时肌肉需要更多血，供不上就疼，医学上叫间歇性跛行。它常和高血压、糖尿病、高血脂、吸烟绑在一起，吸烟的人风险会成倍增加。2023年我国收治下肢动脉硬化闭塞症住院患者4.8万例，其中83.3%做了腔内介入治疗。别拖到脚趾发黑、伤口不愈合，那时候可能面临截肢。

<strong>0:40–1:06</strong>　两个自查：摸脚背正中的足背动脉，两侧对比；看脚趾的颜色、温度、汗毛和指甲。到医院做一个ABI，也就是踝肱指数，低于0.90要警惕。已经确诊的，第一，戒烟，这是最有效的；第二，在医生指导下做步行锻炼，走到疼、休息、再走；第三，控制血压、血糖、血脂。冬天注意脚部保暖，但不要用热水袋直接烫脚，感觉迟钝容易烫伤。

<strong>1:06–1:15</strong>　记住：走一段就腿疼，不是老了，是血管在喊饿。出现静息痛、脚趾发黑，尽快去血管外科。个体差异，遵医嘱就诊。

### 画面与字幕建议

- 0–11秒　实拍：老人走一段路停下揉小腿；字幕“走—疼—歇—再走”。
- 11–40秒　下肢动脉动画：斑块→狭窄→肌肉缺血；叠加“4.8万例”“83.3%”。
- 40–66秒　足背动脉触诊特写；ABI 测量示意；戒烟、步行、控三高三个图标。
- 66–75秒　定格“腿疼，可能是血管堵了”；加“静息痛/发黑→血管外科”。

- “间歇性跛行”首次出现时加注音/解释。
- “ABI≤0.90”红色加粗；注明“需在医院测量”。
- “不要热水袋直接烫脚”单独提示条。
- 常驻角标“健康科普·不替代面诊”。

### 参考资料

- <strong>R3</strong> 国家心血管病中心. 中国心血管健康与疾病报告2024[R]. 北京: 国家心血管病中心, 2025. [链接](https://www.nccd.org.cn/Sites/Uploaded/File/2025/12/%E4%B8%AD%E5%9B%BD%E5%BF%83%E8%A1%80%E7%AE%A1%E5%81%A5%E5%BA%B7%E4%B8%8E%E7%96%BE%E7%97%85%E6%8A%A5%E5%91%8A2024.pdf)
- <strong>R9</strong> Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease[J]. Circulation, 2024, 149(24): e1313-e1389. DOI: [10.1161/CIR.0000000000001251](https://doi.org/10.1161/CIR.0000000000001251)
- <strong>R7</strong> Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases[J]. Eur Heart J, 2024, 45(36): 3538-3700. DOI: [10.1093/eurheartj/ehae179](https://doi.org/10.1093/eurheartj/ehae179)

> <strong>合规提示：</strong> 腿痛原因很多（腰椎、关节、静脉等），ABI 需在医疗机构规范测量。出现静息痛、溃疡、坏疽、突然发凉发白，请尽快到血管外科急诊，不要热敷或自行处理伤口。

---

## 第五讲｜阿司匹林能防心梗？先算风险，再决定吃不吃

> <strong>只讲一件事：</strong> 一级预防要个体化，60岁以上不推荐新开始。

<strong>时长：</strong> 约71秒　|　<strong>画幅：</strong> 竖屏 9:16　|　<strong>结构：</strong> 痛点/误区 → 核心讲解 → 行动建议 → 结论提醒

### 口播文案

<strong>0:00–0:09</strong>　五十多岁，体检没查出大毛病，听说每天一片阿司匹林能防心梗，就自己买来吃。这个习惯，可能让你白冒出血的风险。

<strong>0:09–0:43</strong>　阿司匹林分两种用法。已经得过心梗、脑梗，或者做过支架、搭桥的人，叫二级预防，通常需要长期吃，不能自己停。还没得过这些病的，叫一级预防。2022年美国预防服务工作组明确：40到59岁、10年心血管风险达到10%以上的人，要不要吃，要个体化决定，净获益很小；60岁以上，不推荐新开始吃。因为阿司匹林会增加消化道出血和脑出血的风险。两项大型随机研究也发现，在低风险人群里，它并没有带来明显获益，出血却增加了。

<strong>0:43–1:04</strong>　三个提醒：第一，别自行开始，带上体检报告，让医生帮你算10年风险；第二，有胃溃疡、消化道出血史，或者在吃抗凝药、止痛药，一定要主动告诉医生；第三，已经在吃、而且是二级预防的人，别因为看了科普就停药。如果出现黑便、呕血、皮肤大片瘀斑，及时就医。

<strong>1:04–1:11</strong>　阿司匹林不是保健品，是一把有代价的刀。吃不吃、吃多久，听医生的。个体差异，遵医嘱就诊。

### 画面与字幕建议

- 0–9秒　药盒与“每天一片”的便签，医生伸手按住；字幕“先算风险，再决定”。
- 9–43秒　两条路径动画：二级预防（已患病）vs 一级预防（未患病）；出现USPSTF年龄/风险阈值。
- 43–64秒　三张提醒卡：别自行开始／主动说出血史／二级预防别停药。
- 64–71秒　定格“阿司匹林，不是保健品”；加“个体差异，遵医嘱”。

- “二级预防”“一级预防”用不同颜色区分。
- “40—59岁”“≥10%”“60岁以上”依次出现。
- “黑便、呕血”用红色警示条。
- 常驻角标“健康科普·不替代面诊”。

### 参考资料

- <strong>R10</strong> US Preventive Services Task Force. Aspirin Use to Prevent Cardiovascular Disease: US Preventive Services Task Force Recommendation Statement[J]. JAMA, 2022, 327(16): 1577-1584. DOI: [10.1001/jama.2022.4983](https://doi.org/10.1001/jama.2022.4983)
- <strong>R11</strong> McNeil JJ, Woods RL, Nelson MR, et al. Effect of Aspirin on Disability-free Survival in the Healthy Elderly[J]. N Engl J Med, 2018, 379(16): 1499-1508. DOI: [10.1056/NEJMoa1800722](https://doi.org/10.1056/NEJMoa1800722)
- <strong>R12</strong> Gaziano JM, Brotons C, Coppolecchia R, et al. Use of aspirin to reduce risk of initial vascular events in patients at moderate risk of cardiovascular disease (ARRIVE): a randomised, double-blind, placebo-controlled trial[J]. Lancet, 2018, 392(10152): 1036-1046. DOI: [10.1016/S0140-6736(18)31924-X](https://doi.org/10.1016/S0140-6736(18)31924-X)
- <strong>R14</strong> Rao SV, O'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes[J]. Circulation, 2025, 151(13): e771-e862. DOI: [10.1161/CIR.0000000000001309](https://doi.org/10.1161/CIR.0000000000001309)

> <strong>合规提示：</strong> 是否使用阿司匹林须由医生结合ASCVD风险、出血风险、合并用药决定。既往有消化道出血、颅内出血、严重肝病、血小板减少者尤需评估；不要自行加量、停药或与止痛药同服。

---

## 第六讲｜支架、搭桥术后“静养”？越躺越没劲

> <strong>只讲一件事：</strong> 心脏康复是一套处方，不是“多躺着”。

<strong>时长：</strong> 约72秒　|　<strong>画幅：</strong> 竖屏 9:16　|　<strong>结构：</strong> 痛点/误区 → 核心讲解 → 行动建议 → 结论提醒

### 口播文案

<strong>0:00–0:12</strong>　支架做完、搭桥术后，家里人说多躺着养，结果越躺越没劲，走两步就喘，晚上还睡不好。很多人以为这是“伤元气”，其实肌肉和心肺功能正在悄悄退化。

<strong>0:12–0:40</strong>　术后真正该做的，是心脏康复。它不是随便走走，而是一套处方：运动训练、营养、心理、用药和危险因素管理，一般分住院期、门诊期和居家期三个阶段。研究显示，规范的心脏康复能降低再入院和死亡风险，改善生活质量，还能帮助控制血压、血脂、血糖，减少焦虑和抑郁。但在我国，2023年冠状动脉搭桥术后接受康复治疗的患者只占14.6%，绝大多数人错过了。

<strong>0:40–1:05</strong>　怎么开始？出院前就问一句：我能不能进心脏康复？医生会用6分钟步行或者心肺运动试验评估，给出运动强度。在家可以先从每天5到10分钟慢走开始，以能说话、不喘为度，每周3到5次，慢慢加量。如果家附近没有康复中心，可以问医生要一份居家方案，定期回医院评估。出现胸痛、明显气短、头晕、心慌，立即停下。

<strong>1:05–1:12</strong>　记住：术后养不是躺着，是科学地动起来。别把静养当成康复。个体差异，运动方案请遵医嘱。

### 画面与字幕建议

- 0–12秒　对比镜头：一直躺着 vs 在康复师指导下踩功率车。
- 12–40秒　康复处方四要素图示；叠加“14.6%”数据条。
- 40–65秒　实拍：6分钟步行试验、居家慢走、心率/自觉疲劳评分。
- 65–72秒　定格“术后别只躺着”；加“先评估，再运动”。

- “心脏康复”首次出现加一句解释。
- “14.6%”红色加粗，注明“2023年CABG术后”。
- “能说话、不喘”作为运动强度口诀。
- 常驻角标“健康科普·不替代面诊”。

### 参考资料

- <strong>R13</strong> Vrints C, Andreotti F, Koskinas KC, et al. 2024 ESC Guidelines for the management of chronic coronary syndromes[J]. Eur Heart J, 2024, 45(36): 3415-3537. DOI: [10.1093/eurheartj/ehae177](https://doi.org/10.1093/eurheartj/ehae177)
- <strong>R3</strong> 国家心血管病中心. 中国心血管健康与疾病报告2024[R]. 北京: 国家心血管病中心, 2025. [链接](https://www.nccd.org.cn/Sites/Uploaded/File/2025/12/%E4%B8%AD%E5%9B%BD%E5%BF%83%E8%A1%80%E7%AE%A1%E5%81%A5%E5%BA%B7%E4%B8%8E%E7%96%BE%E7%97%85%E6%8A%A5%E5%91%8A2024.pdf)
- <strong>R18</strong> World Health Organization. WHO guidelines on physical activity and sedentary behaviour[R]. Geneva: WHO, 2020. [链接](https://www.who.int/publications/i/item/9789240015128)

> <strong>合规提示：</strong> 运动处方须经医生评估，尤其是术后早期、心功能不全、心律失常或运动试验阳性者。出现胸痛、明显气促、头晕、心悸、冷汗应立即停止并就医；不要照搬他人的运动强度。

---

## 第七讲｜手表提示“疑似房颤”，要不要马上吃药？

> <strong>只讲一件事：</strong> 手表只负责提醒，确诊靠心电图，用药听医生的。

<strong>时长：</strong> 约72秒　|　<strong>画幅：</strong> 竖屏 9:16　|　<strong>结构：</strong> 痛点/误区 → 核心讲解 → 行动建议 → 结论提醒

### 口播文案

<strong>0:00–0:11</strong>　手表突然弹出一条提示：疑似房颤。有人当晚就睡不着，第二天自己买了抗凝药。先别急，这条提示，可能是救命的线索，也可能是一场虚惊。

<strong>0:11–0:44</strong>　手表靠光电传感器或者单导联心电，捕捉脉搏不规则，确实能发现一部分房颤。比如房颤时，脉搏会忽快忽慢、强弱不等。但它不是诊断工具：早搏、运动干扰、佩戴不当，都会造成假阳性。2024年欧洲心脏病学会房颤指南提出，75岁以上，或者65岁以上合并至少一个危险因素的人，可以考虑延长监测来筛查房颤；但同期研究也提示，单纯筛查能不能真正减少中风，证据还不算充分。确诊要靠12导联心电图或者动态心电图。

<strong>0:44–1:05</strong>　收到提示，做三件事：截图保存提示时间和当时症状；照常记录脉搏；尽快去心内科，把数据给医生看。不要自行买抗凝药。房颤防中风靠的是抗凝，不是阿司匹林，用不用、用哪种，要按卒中风险和出血风险来定。如果同时有晕厥、胸痛、明显气促，别等门诊，直接去急诊。

<strong>1:05–1:12</strong>　记住：手表负责提醒，医生负责确诊。别让一块表，替你做医疗决定。个体差异，遵医嘱就诊。

### 画面与字幕建议

- 0–11秒　手表弹窗特写“疑似房颤”；医生按住手腕说“先别急”。
- 11–44秒　PPG波形 vs 心电图波形对比；标注“假阳性来源”。
- 44–65秒　三件事字卡：截图／记录脉搏／看心内科；抗凝决策流程图简化版。
- 65–72秒　定格“手表提醒，医生确诊”；加“不要自行抗凝”。

- “疑似”二字保留，不要写成“确诊房颤”。
- “IIa类推荐”可用小字标注，避免堆术语。
- “不要自行买抗凝药”红色提示条。
- 常驻角标“健康科普·不替代面诊”。

### 参考资料

- <strong>R5</strong> Van Gelder IC, Rienstra M, Bunting KV, et al. 2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with EACTS[J]. Eur Heart J, 2024, 45(36): 3314-3414. DOI: [10.1093/eurheartj/ehae176](https://doi.org/10.1093/eurheartj/ehae176)
- <strong>R6</strong> Joglar JA, Chung MK, Armbruster AL, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation[J]. Circulation, 2024, 149(1): e1-e156. DOI: [10.1161/CIR.0000000000001193](https://doi.org/10.1161/CIR.0000000000001193)
- <strong>R15</strong> Guo Y, Wang H, Zhang H, et al. Mobile Photoplethysmographic Technology to Detect Atrial Fibrillation[J]. J Am Coll Cardiol, 2019, 74(19): 2365-2375. DOI: [10.1016/j.jacc.2019.08.019](https://doi.org/10.1016/j.jacc.2019.08.019)
- <strong>R16</strong> Perez MV, Mahaffey KW, Hedlin H, et al. Large-Scale Assessment of a Smartwatch to Identify Atrial Fibrillation[J]. N Engl J Med, 2019, 381(20): 1909-1917. DOI: [10.1056/NEJMoa1901183](https://doi.org/10.1056/NEJMoa1901183)

> <strong>合规提示：</strong> 消费级设备的提示不能作为诊断依据，也不能据此自行开始抗凝。抗凝药有出血风险，须由医生结合心电图/动态心电图、CHA2DS2-VA评分、肾功能和出血风险决定；植入器械、瓣膜病等特殊情况另有方案。

---

## 第八讲｜一到冬天血压就高：起床后先做对这3件事

> <strong>只讲一件事：</strong> 冬天血压会升高：测到位、慢起床、别自行加药。

<strong>时长：</strong> 约72秒　|　<strong>画幅：</strong> 竖屏 9:16　|　<strong>结构：</strong> 痛点/误区 → 核心讲解 → 行动建议 → 结论提醒

### 口播文案

<strong>0:00–0:08</strong>　一到冬天，血压从130/80涨到150/95，是不是药不管用了？先别急着加药，这件事得说清楚。

<strong>0:08–0:34</strong>　不是药失效，是天气在加压。寒冷让外周血管收缩、交感神经兴奋，血压随之升高；清晨本来就是血压高峰，也是心脑血管事件的高发时段。有高血压的人，冬天平均血压会比夏天高一些，老年人更明显。2021年，我国归因于非适宜温度的心血管病超额死亡超过40万人。冬天血压波动大，最怕两件事：一是凭感觉自行加药，二是好几天不测一次。

<strong>0:34–0:57</strong>　记住三个动作：第一，慢起床，醒后躺一会儿、坐一会儿再站，避免猛起；第二，测到位，起床后1小时内、排尿后、服药前、早饭前测，晚上睡前再测，连续7天记录；第三，护好头颈和手脚，室内保持18到22度，清晨别做剧烈运动。洗澡水温别太高、时间别太长；从暖气房出门，先在门口缓一缓。

<strong>0:57–1:12</strong>　如果血压超过180/110，还伴有胸痛、气促、剧烈头痛、视物模糊、说话不清或者肢体无力，别等，立即就医或者拨打120。调药要带着记录找医生，不要自己加半片。个体差异，遵医嘱就诊。

### 画面与字幕建议

- 0–8秒　温度计下降+血压计数字上升的对比动画。
- 8–34秒　季节血压曲线；标注“40万人”与“清晨高峰”。
- 34–57秒　三个动作示范：慢起床、标准测量、护头颈；配7天记录表模板。
- 57–72秒　定格“冬天血压，别乱加药”；加“≥180/110伴症状→急诊”。

- “130/80”→“150/95”做数字滚动，避免绝对化。
- “40万人”注明“2021年、非适宜温度相关”。
- 测量四要点做成四格卡片。
- 常驻角标“健康科普·不替代面诊”。

### 参考资料

- <strong>R1</strong> 中国高血压防治指南修订委员会, 高血压联盟(中国), 中国医疗保健国际交流促进会高血压病学分会, 等. 中国高血压防治指南（2024年修订版）[J]. 中华高血压杂志（中英文）, 2024, 32(7): 603-700. DOI: [10.16439/j.issn.1673-7245.2024.07.002](https://doi.org/10.16439/j.issn.1673-7245.2024.07.002)
- <strong>R2</strong> Jones DW, Ferdinand KC, Taler SJ, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults[J]. J Am Coll Cardiol, 2025, 86(18): 1567-1678. DOI: [10.1016/j.jacc.2025.05.007](https://doi.org/10.1016/j.jacc.2025.05.007)
- <strong>R3</strong> 国家心血管病中心. 中国心血管健康与疾病报告2024[R]. 北京: 国家心血管病中心, 2025. [链接](https://www.nccd.org.cn/Sites/Uploaded/File/2025/12/%E4%B8%AD%E5%9B%BD%E5%BF%83%E8%A1%80%E7%AE%A1%E5%81%A5%E5%BA%B7%E4%B8%8E%E7%96%BE%E7%97%85%E6%8A%A5%E5%91%8A2024.pdf)

> <strong>合规提示：</strong> 冬季血压升高不等于需要自行加药。调整降压方案须由医生根据家庭血压记录、心率、肾功能和合并症决定；出现≥180/110 mmHg并伴胸痛、气促、神经症状，按高血压急症处理，立即就医。

---

## 总参考资料

- <strong>R1</strong> 中国高血压防治指南修订委员会, 高血压联盟(中国), 中国医疗保健国际交流促进会高血压病学分会, 等. 中国高血压防治指南（2024年修订版）[J]. 中华高血压杂志（中英文）, 2024, 32(7): 603-700. DOI: [10.16439/j.issn.1673-7245.2024.07.002](https://doi.org/10.16439/j.issn.1673-7245.2024.07.002)
- <strong>R2</strong> Jones DW, Ferdinand KC, Taler SJ, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults[J]. J Am Coll Cardiol, 2025, 86(18): 1567-1678. DOI: [10.1016/j.jacc.2025.05.007](https://doi.org/10.1016/j.jacc.2025.05.007)
- <strong>R3</strong> 国家心血管病中心. 中国心血管健康与疾病报告2024[R]. 北京: 国家心血管病中心, 2025. [链接](https://www.nccd.org.cn/Sites/Uploaded/File/2025/12/%E4%B8%AD%E5%9B%BD%E5%BF%83%E8%A1%80%E7%AE%A1%E5%81%A5%E5%BA%B7%E4%B8%8E%E7%96%BE%E7%97%85%E6%8A%A5%E5%91%8A2024.pdf)
- <strong>R4</strong> Benjafield AV, Ayas NT, Eastwood PR, et al. Estimation of the global prevalence and burden of obstructive sleep apnoea: a literature-based analysis[J]. Lancet Respir Med, 2019, 7(8): 687-698. DOI: [10.1016/S2213-2600(19)30198-5](https://doi.org/10.1016/S2213-2600(19)30198-5)
- <strong>R5</strong> Van Gelder IC, Rienstra M, Bunting KV, et al. 2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with EACTS[J]. Eur Heart J, 2024, 45(36): 3314-3414. DOI: [10.1093/eurheartj/ehae176](https://doi.org/10.1093/eurheartj/ehae176)
- <strong>R6</strong> Joglar JA, Chung MK, Armbruster AL, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation[J]. Circulation, 2024, 149(1): e1-e156. DOI: [10.1161/CIR.0000000000001193](https://doi.org/10.1161/CIR.0000000000001193)
- <strong>R7</strong> Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases[J]. Eur Heart J, 2024, 45(36): 3538-3700. DOI: [10.1093/eurheartj/ehae179](https://doi.org/10.1093/eurheartj/ehae179)
- <strong>R8</strong> Isselbacher EM, Preventza O, Hamilton Black J 3rd, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease[J]. Circulation, 2023, 146(24): e334-e482. DOI: [10.1161/CIR.0000000000001106](https://doi.org/10.1161/CIR.0000000000001106)
- <strong>R9</strong> Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease[J]. Circulation, 2024, 149(24): e1313-e1389. DOI: [10.1161/CIR.0000000000001251](https://doi.org/10.1161/CIR.0000000000001251)
- <strong>R10</strong> US Preventive Services Task Force. Aspirin Use to Prevent Cardiovascular Disease: US Preventive Services Task Force Recommendation Statement[J]. JAMA, 2022, 327(16): 1577-1584. DOI: [10.1001/jama.2022.4983](https://doi.org/10.1001/jama.2022.4983)
- <strong>R11</strong> McNeil JJ, Woods RL, Nelson MR, et al. Effect of Aspirin on Disability-free Survival in the Healthy Elderly[J]. N Engl J Med, 2018, 379(16): 1499-1508. DOI: [10.1056/NEJMoa1800722](https://doi.org/10.1056/NEJMoa1800722)
- <strong>R12</strong> Gaziano JM, Brotons C, Coppolecchia R, et al. Use of aspirin to reduce risk of initial vascular events in patients at moderate risk of cardiovascular disease (ARRIVE): a randomised, double-blind, placebo-controlled trial[J]. Lancet, 2018, 392(10152): 1036-1046. DOI: [10.1016/S0140-6736(18)31924-X](https://doi.org/10.1016/S0140-6736(18)31924-X)
- <strong>R13</strong> Vrints C, Andreotti F, Koskinas KC, et al. 2024 ESC Guidelines for the management of chronic coronary syndromes[J]. Eur Heart J, 2024, 45(36): 3415-3537. DOI: [10.1093/eurheartj/ehae177](https://doi.org/10.1093/eurheartj/ehae177)
- <strong>R14</strong> Rao SV, O'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes[J]. Circulation, 2025, 151(13): e771-e862. DOI: [10.1161/CIR.0000000000001309](https://doi.org/10.1161/CIR.0000000000001309)
- <strong>R15</strong> Guo Y, Wang H, Zhang H, et al. Mobile Photoplethysmographic Technology to Detect Atrial Fibrillation[J]. J Am Coll Cardiol, 2019, 74(19): 2365-2375. DOI: [10.1016/j.jacc.2019.08.019](https://doi.org/10.1016/j.jacc.2019.08.019)
- <strong>R16</strong> Perez MV, Mahaffey KW, Hedlin H, et al. Large-Scale Assessment of a Smartwatch to Identify Atrial Fibrillation[J]. N Engl J Med, 2019, 381(20): 1909-1917. DOI: [10.1056/NEJMoa1901183](https://doi.org/10.1056/NEJMoa1901183)
- <strong>R17</strong> Vogel B, Acevedo M, Appelman Y, et al. The Lancet women and cardiovascular disease Commission: reducing the global burden by 2030[J]. Lancet, 2021, 397(10292): 2385-2438. DOI: [10.1016/S0140-6736(21)00684-X](https://doi.org/10.1016/S0140-6736(21)00684-X)
- <strong>R18</strong> World Health Organization. WHO guidelines on physical activity and sedentary behaviour[R]. Geneva: WHO, 2020. [链接](https://www.who.int/publications/i/item/9789240015128)
- <strong>R19</strong> World Health Organization. Sodium reduction: fact sheet[R/OL]. Geneva: WHO, 2025. [链接](https://www.who.int/news-room/fact-sheets/detail/salt-reduction)
- <strong>R20</strong> 中国营养学会. 中国居民膳食指南（2022）[M]. 北京: 人民卫生出版社, 2022. [链接](http://dg.cnsoc.org/)
- <strong>R21</strong> 健康中国行动推进委员会. 健康中国行动（2019—2030年）[Z]. 2019. [链接](http://www.nhc.gov.cn/guihuaxxs/s3585u/201907/e9275fb95d5b4295be8308415d4cd1b2.shtml)
- <strong>R22</strong> 中国胸痛中心联盟. 中国胸痛中心官方网站[EB/OL]. [链接](https://www.cpccn.org/)
- <strong>R23</strong> National Heart, Lung, and Blood Institute. Sleep Apnea[EB/OL]. Bethesda: NIH, 2025. [链接](https://www.nhlbi.nih.gov/health/sleep-apnea)
- <strong>R24</strong> American Heart Association. Life's Essential 8[EB/OL]. 2022. [链接](https://www.heart.org/en/healthy-living/healthy-lifestyle/lifes-essential-8)

## 合规声明

本文为健康科普与视频拍摄文案，不构成诊断、处方、手术建议或疗效承诺。个体差异大，具体诊疗请到正规医疗机构、遵医嘱就诊；出现胸痛、呼吸困难、晕厥等急症，请立即拨打 120。

文中所引数据均标注来源与年份；如需配图、配视频，请优先使用文末所列机构公开素材，并注明出处，不篡改、不裁剪原意。

视频版：[孟自力的 B 站空间](https://space.bilibili.com/670033772)　|　本文永久链接：https://drzimeng.cn/blog/index.html#/post/cardio-8-2026-10-20`
  },

  {
    slug: "valve-disease-exercise-2026-11-29",
    title: "瓣膜病患者的运动处方：剂量对了是药，剂量错了是毒",
    date: "2026-11-29",
    tags: ["心脏瓣膜病", "运动处方", "主动脉瓣狭窄", "二尖瓣反流", "2020 ESC 运动指南", "心脏康复", "心血管科普"],
    author: "孟自力",
    summary: "查出心脏瓣膜病，\"一动不动\"和\"照常猛练\"都是错的。运动是处方药——有适应证、禁忌证和剂量。本文讲清运动时瓣膜在承受什么、运动前评估五步、轻中重度的分级处方，以及抗凝患者必须避开的运动类型。科普参考，个体差异大，请遵医嘱评估。",
    body: `## 家人最容易劝错的一句话

"查出瓣膜病了，少动为妙。"

这句话一半是对的，一半是错的。错的那一半是：不动会"失健"——肌肉流失、运动耐量下降、血压血糖更难控，越不动越气短。对的那一半是：重度瓣膜病确实不能猛动。

运动对瓣膜病患者来说是<strong>处方药</strong>：剂量对了是药，剂量错了是毒。它有适应证、有禁忌证、有剂量，需要先评估再"开方"。

## 一、运动时，瓣膜在承受什么

运动时心输出量可升至静息的 4~5 倍。

- 对<strong>狭窄</strong>的瓣膜，这是"瓶颈效应"：大量血流冲过狭窄瓣口，跨瓣压差骤然升高。重度主动脉瓣狭窄者运动中可能出现脑供血不足——头晕、眼前发黑，甚至晕厥。静息"稳定"，不等于运动时安全。
- 对<strong>反流</strong>的瓣膜，这是"漏水的水泵"：运动时回心血量增加，前负荷进一步加大，可能加速心室扩大与功能下降。

但另一面，规律运动本身在"修心"：改善内皮功能、血压、体重与血糖，提高肌肉摄氧能力与运动耐量。问题从来不是"该不该动"，而是"动多少"。

## 二、运动前评估：五步走

1. <strong>病史与症状</strong>：胸痛、晕厥、心悸、家族猝死史；
2. <strong>静息超声</strong>：确定病变部位与严重程度——分级的基石；
3. <strong>运动负荷试验</strong>：让隐匿症状、异常血压反应、运动诱发的心律失常"现出原形"；
4. <strong>心肺运动试验</strong>：客观测出耐量，确定强度上限；
5. <strong>共同决策</strong>：把频率、强度、时间、类型写成运动处方。

想参加竞技或高强度运动的人，这五步一步都不能省——"自我感觉良好"不是评估。

## 三、分级处方：从"全项开放"到"有限开放"

参照 2020 年 ESC《运动心脏病学和心血管疾病患者体育锻炼指南》——全球首部心血管疾病患者运动指南：

| 程度 | 运动建议 | 复查节奏 |
|---|---|---|
| 轻度瓣膜病 | 所有运动均可，含竞技 | 每 3~5 年超声 |
| 中度瓣膜病 | 娱乐性运动自由；竞技须负荷试验＋共同决策 | 每 1~2 年 |
| 重度主动脉瓣狭窄 | 不推荐中高强度竞技与娱乐运动；低中强度日常锻炼可行 | 每 6~12 个月 |
| 重度二尖瓣反流 | LVEF<60% 者不推荐竞技运动 | 每 6~12 个月 |
| 换瓣／介入术后 | 约 3 个月后按评估逐步恢复 | 按康复计划 |

总体基线：每周中等强度运动至少 150 分钟（或高强度 75 分钟），绝大多数瓣膜病患者都应达到。<strong>"重度＝完全不动"是误区</strong>——低中强度的散步、太极、慢骑车，仍然是多数重度患者的选项。

## 四、三道安全闸

1. <strong>不做高强度</strong>：严重瓣膜病、左室功能差、活动性心肌炎者不做高强度运动；竞技训练计划必须先评估。
2. <strong>避免碰撞创伤</strong>：接受抗凝治疗（如换机械瓣服华法林）或植入 ICD 的患者，应避免足球、篮球、滑雪等碰撞易伤项目——一次碰撞引发的出血可能致命。运动项目要"改"，不只是强度要"降"。
3. <strong>警报即停</strong>：运动中晕厥、胸痛立即停止并就医；高强度训练前必须负荷评估；"自我感觉良好"不能替代超声与负荷试验。

## 五、最后一句：处方要"按期续方"

瓣膜病变会进展——去年的处方管不了今年的心脏。随访节奏：轻度 3~5 年、中度 1~2 年、重度 6~12 个月做一次心脏超声；气促加重、耐量下降随时复查；每次复查后更新运动处方。

绝大多数瓣膜病患者都能找到合适的运动方式。确诊不是运动生涯的终点，"未评估就上强度"才是。

---

<em>本文为健康科普，不作诊断结论；运动方案须经心脏专科评估，个体差异大，请遵医嘱。</em>`
  },

  {
    slug: "weibo-5-2026-12-01",
    title: "心血管科普五则（2026-12-01）｜避孕药与心血管、自身免疫病、控压护脑、睡姿辟谣、厨房油烟",
    date: "2026-12-01",
    tags: ["微博日更", "心血管科普", "女性健康", "健康辟谣", "生活方式"],
    author: "孟自力",
    summary: "口服避孕药要留心血压和血栓、类风湿等自身免疫病也要看住心脏、控血压也是保护记忆、\"朝左睡压心脏\"是谣言、厨房油烟的护心防护——5 条微博科普合集。",
    body: `> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。涉及用药、手术与检查方案，请遵医嘱由心内科或相关专科医生评估。

## 一、口服避孕药，血压和血栓要留心

复方口服避孕药含雌激素，可能引起血压升高，并增加血栓形成风险，35 岁以上、吸烟、有高血压或血栓史者风险更明显，停药后多数可恢复。

<strong>提醒：</strong> 服药期间定期测血压；出现头痛加重、单侧腿肿痛、胸痛气短应及时就诊；吸烟女性尤其要留意；有高危因素者可与医生讨论其他避孕方式。科学避孕，也要护好心血管。

## 二、类风湿这类病，也要看住心脏

类风湿关节炎、红斑狼疮等自身免疫病是全身慢性炎症性疾病，长期炎症会加速动脉粥样硬化，这类患者冠心病风险升高，且症状易被关节、皮肤表现掩盖而漏诊。

<strong>提醒：</strong> 自身免疫病友应把血压、血脂、血糖纳入常规随访；控制炎症活动度、戒烟同样是护心措施；出现活动后胸闷胸痛别只归因于原发病，应及时做心血管评估，两科协同管理更稳妥。

## 三、控血压，也是在保护记忆

长期高血压会损伤脑内小血管，引起腔隙性脑梗、脑白质病变，研究提示中年高血压与晚年认知下降、痴呆风险相关。控制血压是少数有循证依据的"护脑"手段之一。

<strong>提醒：</strong> 从中年起规律测血压、规范治疗，别等记性变差才重视；避免血压忽高忽低；同时管好血脂血糖、戒烟限酒、坚持运动与用脑。控住血压，记忆才有底气。

## 四、朝左睡会压坏心脏？放心睡

心脏位于胸腔内，被肋骨、肌肉和肺严密包绕，朝左侧睡并不会压迫或损伤心脏，健康人按自己舒服的姿势睡即可。但两种情况可微调：重度心衰者平卧气短加重，垫高上半身更舒适；睡眠呼吸暂停者侧卧可减轻打鼾和夜间缺氧。

<strong>提醒：</strong> 真正伤心脏的不是睡姿，而是打鼾憋气、血压失控与熬夜；若常夜间憋醒、白天嗜睡，建议做睡眠呼吸监测。

## 五、炒菜的油烟，也在考验心血管

高温爆炒、煎炸产生的厨房油烟含多种刺激物与细颗粒物，长期大量吸入对呼吸道影响明确，研究也在关注其对心血管的慢性影响；煎炸食物本身高油高脂，是双重负担。

<strong>提醒：</strong> 开火前先开油烟机，关火后再多转几分钟排净余烟；多用蒸、煮、炖，少高温爆炒与反复用油；烹调时开窗通风。每天给家人做饭的人，也值得被好好保护。

---

<strong>作者：</strong> 孟自力　河北医科大学第一医院 心血管内科　主任医师

<strong>出诊时间：</strong> 每周二、周五全天（心脏中心 C 区 6 诊室）`
  },

  {
    slug: "ldl-not-at-target-three-cards-2026-12-01",
    title: "坏胆固醇降不达标怎么办？医生手里的三张牌",
    date: "2026-12-01",
    tags: ["胆固醇", "他汀", "依折麦布", "PCSK9抑制剂", "英克司兰", "降脂治疗", "心血管科普"],
    author: "孟自力",
    summary: "化验单上坏胆固醇还是不达标，很多人的第一反应是把药加倍，或者干脆停药——这两步都不对。本文从一位心内科医生的视角讲清：为什么不先加倍而是先\"加一种\"；口服药走不通时的针剂选择（PCSK9 抑制剂）；以及\"一年两针\"的英克司兰是什么、哪些数据是真的、医保落地意味着什么。所有数据均来自《中国血脂管理指南（2023年）》、Lancet 2022、Circulation 2022、NEJM 2020 与 JACC 2025 等已核实来源。科普参考，个体差异大，请遵医嘱就诊。",
    body: `在心内科门诊待了三十多年，化验单不达标却处理错了方向的患者，我几乎每周都能见到。坏胆固醇（低密度脂蛋白胆固醇，LDL-C）没达标，很多人的第一反应是两件事：<strong>把药加倍，或者干脆不吃了。这两步，都不对。</strong>

把降脂方案想象成打牌：生活方式和基础药物是手里打满的基础牌，打满之后，医生牌桌上其实还有三张牌可以依次打——加一张、换打法、省心打。

## 第一张牌：先"加一种"，而不是先"加倍"

《中国血脂管理指南（2023年）》的打法是：中等强度他汀起步，不达标，先考虑联合<strong>胆固醇吸收抑制剂</strong>（依折麦布）——它从肠道再拦一道胆固醇。

为什么不先加倍？他汀剂量往上翻，降幅并不会跟着翻倍，不适反应却更常见。看证据：2022 年《柳叶刀》发表的 RACING 试验纳入 3780 例动脉粥样硬化性心血管疾病患者，一组"中等强度他汀＋依折麦布"，一组高强度他汀单药：

| 指标（3 年） | 他汀＋依折麦布 | 高强度他汀单药 |
|---|---|---|
| 严重心血管事件 | 9.1% | 9.9%（非劣效） |
| LDL-C 降到 70 mg/dL 以下达标率 | 72% | 58% |
| 因不耐受停药或减量 | 4.8% | 8.2% |

少受罪，还更容易达标。所以复查不达标，正确动作是<strong>带上化验单问医生"要不要联合"</strong>，而不是自己加倍或停药。

## 第二张牌：口服药走不通，还有针剂

对口服药效果不佳、或不耐受的患者，还有 PCSK9 抑制剂（依洛尤单抗、阿利西尤单抗，均为处方药）。原理一句话：给肝脏清理坏胆固醇的"回收通道"松绑，通道多了，血里的坏胆固醇能降下去一半以上。

长期数据来自 2022 年《循环》杂志发表的 FOURIER 长期随访（FOURIER-OLE）：6635 例患者、中位随访 5 年、最长累计暴露 8.4 年——63.2% 的人 LDL-C 降到 40 mg/dL 以下；早期启用者复合心血管事件比延迟启用者少 15%，心血管死亡、心梗、卒中合起来少 20%；用药八年多，不良反应发生率没有随时间上升。

三句实话必须说在前面：它是基础治疗之上的"加档"，<strong>不能替代他汀和生活方式</strong>；这些数字是群体统计，不是个人风险倍数；能不能用，要由医生评估适应症和经济负担。<strong>别网购、别代购、别信"降脂神针"的推销。</strong>

## 第三张牌：一年两针的"省心针"

英克司兰（inclisiran）是一种小干扰 RNA：别的药在下游拦截胆固醇，它是给肝脏下指令——少生产 PCSK9。ORION-10/11（NEJM 2020）显示坏胆固醇降幅约一半，给药节奏是第 0 天、第 90 天，之后每半年一针；注射部位不良反应多为轻微。2025 年《美国心脏病学会杂志》的 VICTORION-Mono 进一步证实其单药降幅优于依折麦布（-46.5% 对 -11.2%）。

2023 年 8 月，国家药监局批准英克司兰钠注射液在华上市（适应症：成人原发性高胆固醇血症或混合型血脂异常，作为饮食的辅助疗法）；2025 年 12 月，它进入国家医保目录，经济负担明显减轻。

但两句话同样要如实说：第一，"降得快"不等于"终点全证"，心血管结局硬终点研究仍在进行中；第二，一年两针省的是"忘记"，省不掉的<strong>仍然是管住嘴、迈开腿</strong>。是否适合使用，由医生结合适应症判断，切勿自行购买任何注射剂。

## 写在最后

查出来，只是第一步；降到位，才是目的。方案不是自己加码，而是和医生一起换打法。

<strong>参考资料</strong>
1. 中国血脂管理指南修订联合专家委员会.《中国血脂管理指南（2023年）》. 中华心血管病杂志, 2023.
2. Kim BK, et al. RACING. Lancet, 2022;400(10349):380-390.
3. O'Donoghue ML, et al. FOURIER-OLE. Circulation, 2022;146(15):1109-1119.
4. Ray KK, et al. ORION-10 and ORION-11. N Engl J Med, 2020.
5. Nissen SE, et al. VICTORION-Mono. J Am Coll Cardiol, 2025;86(3):196-208.
6. 国家药监局批准英克司兰钠注射液在华上市（中工网，2023-08-23）；进入国家医保目录（人民政协网，2025-12-08）。

> 本文为健康科普，不构成诊断或治疗建议；具体用药请遵医嘱、咨询药师。`
  },

  {
    slug: "post-mi-psychology",
    title: "心梗后总怕再犯，心理支持算康复吗？",
    date: "2026-10-18",
    tags: ["冠心病", "心脏康复"],
    author: "孟自力",
    summary: "治疗结束准备回归生活，有些心梗患者却不敢独处、不敢活动，稍有不适就怀疑\"又犯了\"。心脏康复不只关乎体力，也包括帮患者识别危险信号、逐步恢复安全感。",
    body: `治疗结束、准备回归生活，有些心梗患者却变得不敢独处、不敢活动，反复关注心跳，稍有不适便想到"是不是又犯了"。家属一句"别想太多"，往往解决不了问题。心脏康复不仅关乎体力，也包括帮助患者理解疾病、识别危险信号，以及逐步恢复安全感。

## 一、焦虑值得重视，但不能靠猜

心梗后的担忧，不等于患了焦虑症；同样，能正常聊天，也不代表没有心理困扰。复诊时，应主动告诉医生：最近是否经常紧张、睡不好，是否因害怕发病而回避原本允许的活动，情绪是否影响了按时吃药和日常生活。

这些信息能帮团队决定是否需要进一步筛查和专业评估。量表是用来发现线索的，不是一张分数表就能确诊，更不能只凭网络测试自行去买精神类药物。

## 二、2026 指南把心理支持列入康复

2026 年 ESC《心脏康复指南》推荐，为冠心病或心衰患者提供心理干预，以改善心理功能、减轻焦虑和抑郁、提高健康相关生活质量，推荐类别 <strong>Ⅰ类、证据等级 B1</strong>。指南同时推荐在综合心脏病风险评估中进行抑郁与焦虑筛查，并按需转诊，为 <strong>Ⅰ类、C 级</strong>建议。

今年首次有了独立的 ESC 心脏康复指南，但心理支持并非今年才被认为重要。不能把"纳入专门指南"写成"现在才发现心梗后要管情绪"，也不能承诺一次心理咨询就能避免再次心梗。

> <strong>提示：</strong> 向医生说出害怕，并不代表脆弱，而是康复评估的重要信息。

## 三、把担心变成可讨论的问题

复诊前，可记录最担心的三件事，比如夜间独处、恢复工作、开始运动。请医生说明：哪些活动可以做、哪些症状需要暂停、何时复查。需要时，接受康复团队或心理专业人员的支持；认知行为治疗等方法，可以帮助部分患者调整过度警觉和回避。

家属的帮助，是陪同沟通、支持治疗，而不是不断催促"必须开心"。运动进度也应按评估安排，不宜用突然加大运动量来证明自己"已经没事"。

## 四、检查过了，胸痛都是焦虑？

绝不能如此。心理困扰和心脏问题可以同时存在，既往检查正常，也不能解释此后所有新症状。新的、持续或加重的胸痛，尤其伴大汗、严重气促或晕厥，应立即呼叫 <strong>120</strong>，不能先在家用"放松训练"观察。

心理支持不能替代规范用药、危险因素管理和必要检查；它的价值，是帮患者更稳妥地参与治疗、重新建立生活节奏。是否需要心理治疗或药物，应由专业人员个体化评估。

> <strong>医学提示：</strong> 本文为健康科普，不能替代面诊。情绪困扰的评估与干预，请由医生或心理专业人员完成。

<strong>参考资料</strong>
2026 ESC Guidelines on Cardiac Rehabilitation（DOI: 10.1093/eurheartj/ehag099，心理健康章节及推荐表 20）。

---

> <strong>📱 本文同步发布于微信公众号「心血管前沿」</strong>
>
> 关注公众号可第一时间收到更新；本文的公众号版本当前位于草稿箱、待群发，群发后原文链接将在此处更新。您也可在微信中搜索「心血管前沿」关注孟自力医生的公众号，获取更多心血管科普。

关于心脏康复与科学运动的更多内容，可回到科普主页 [「科学运动」](../index.html#sport) 与 [「预防保健」](../index.html#prevent) 板块查阅。`
  },

  {
    slug: "weibo-5-2026-11-30",
    title: "心血管科普五则（2026-11-30）｜原醛查因、川崎病、心脏粘液瘤、CTA与造影怎么选、倒班护心",
    date: "2026-11-30",
    tags: ["微博日更", "心血管科普", "继发性高血压", "儿童健康", "检查决策"],
    author: "孟自力",
    summary: "血压难控还低钾要查原发性醛固酮增多症、孩子高烧不退别漏掉川崎病、反复\"中风\"可能是心脏粘液瘤、冠脉CTA与造影如何选、常年倒班夜班如何护心——5 条微博科普合集。",
    body: `> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。涉及用药、手术与检查方案，请遵医嘱由心内科或相关专科医生评估。

## 一、血压难控还低钾？查查"原醛"

原发性醛固酮增多症是肾上腺分泌过多醛固酮导致的继发性高血压，典型线索是血压顽固难控、常伴低血钾（乏力、麻木、夜尿多）。醛固酮过高对心脏血管的伤害比普通高血压更大，单纯加药难以治本。

<strong>提醒：</strong> 多种降压药联用仍不达标、不明原因低钾者，建议到高血压专科筛查醛固酮与肾素比值；确诊后部分可手术根治，多数用特定药物可良好控制。

## 二、孩子高烧不退，别漏掉川崎病

川崎病好发于 5 岁以下儿童，表现为发热 5 天以上、皮疹、双眼发红、口唇干红、草莓舌、淋巴结肿大，若不治疗可累及冠状动脉、形成冠脉瘤，是儿童获得性心脏病的重要病因，成年后仍可能有冠脉问题。

<strong>提醒：</strong> 孩子高烧伴上述表现应尽快儿科就诊，确诊后静脉丙种球蛋白治疗效果好；有川崎病史者应遵医嘱定期复查心脏超声，随访到成年。

## 三、反复"中风"，可能是心脏长了瘤

心脏粘液瘤是最常见的心脏原发肿瘤，多长在左心房，瘤体碎片或表面血栓脱落可造成脑梗、肢体动脉栓塞，也可能在体位改变时堵塞房室口引起晕厥。它不常见，却是"年轻中风、反复栓塞"查因时不能漏的病因。

<strong>提醒：</strong> 不明原因栓塞或晕厥者，别只查脑和血管，应加做心脏超声；确诊后手术切除效果良好，术后需定期复查防复发。

## 四、查冠心病，CTA 和造影怎么选

冠脉 CTA 是无创检查：静脉注射造影剂、门诊即可完成，适合中低风险人群初步排查，结果正常基本可排除严重狭窄。冠脉造影是有创"金标准"：能精确判断狭窄程度，必要时可同期完成介入治疗。

<strong>提醒：</strong> 如何选取决于风险分层与病情，胸痛典型、无创检查提示重度狭窄者多需造影；具体方案请听心内科医生安排，不必盲目要求"查个贵的"。

## 五、常年倒班夜班，心脏负担别忽视

长期夜班倒班打乱生物钟，研究提示此类人群高血压、冠心病、房颤风险有所升高，睡眠不足与代谢紊乱是重要环节。倒班难以避免，风险可以管理。

<strong>提醒：</strong> 夜班后尽量保证固定、黑暗、安静的补觉环境，避免连续多日夜班；少用浓咖啡和能量饮料硬扛；定期测血压、查血脂血糖，出现心慌胸闷及时就诊；有基础心脏病者可主动与单位沟通调整班次。

---

<strong>作者：</strong> 孟自力　河北医科大学第一医院 心血管内科　主任医师

<strong>出诊时间：</strong> 每周二、周五全天（心脏中心 C 区 6 诊室）`
  },

  {
    slug: "ebstein-anomaly-guide",
    title: "「长错位置」的三尖瓣：Ebstein 畸形，从杂音到手术的完整路线图",
    date: "2026-11-28",
    tags: ["瓣膜病", "先心病", "三尖瓣", "健康科普"],
    author: "孟自力",
    summary: "Ebstein 畸形（三尖瓣下移畸形）占先天性心脏病的 0.5%~1%，瓣叶向右心室内下移，把一段右心室「收编」成右心房的一部分。轻者体检偶然发现，重者新生儿即发绀心衰。本文讲清解剖机制、诊断路径、Cone 手术进展与随访要点。",
    body: `有一种心脏病，瓣膜本身没坏，而是「长错了位置」——它叫<strong>三尖瓣下移畸形</strong>，医学文献里称 <strong>Ebstein 畸形</strong>。

它很罕见：占先天性心脏病的 0.5%~1%。但它又很典型：心脏彩超上有三个「指纹词」——<strong>三尖瓣下移、房化右心室、隔叶下移</strong>——看到任何一个，都值得认真对待。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。Ebstein 畸形个体差异极大，请以先心病专科团队的评估为准。

## 一、瓣叶长低了一截，右心室被「收编」

正常的三尖瓣位于右心房与右心室之间的「门槛」（瓣环）上开合。Ebstein 畸形的<strong>隔叶和后叶附着点向右心室心尖方向下移</strong>，前叶往往增大如「风帆」。

结果有两个：

1. <strong>瓣环与下移瓣叶之间的一段右心室壁变薄、失效</strong>，称为「房化右心室」——它属于心房的一部分，却占了心室的位置；
2. <strong>真正干活的右心室被挤小</strong>，泵血能力下降。

## 二、房化右心室：理解这个病的钥匙

房化右心室最要命的特点是<strong>「矛盾运动」</strong>：右心房收缩时它扩张储血；右心室收缩时它反而向外鼓出——血在里面进退两难，无效往返。

由此产生三层后果：

- <strong>发绀与反常栓塞</strong>：右房压升高，血经合并存在的房间隔缺损或卵圆孔（Ebstein 合并房缺/PFO 达 80%~95%）右向左分流，静脉血「抄近道」进入体循环——口唇发紫、杵状指，甚至反常栓塞；
- <strong>心律失常</strong>：扩大的右心房加上合并的预激综合征（成人约 10%~23%），构成心动过速的「温床」，22%~42% 的患者合并心律失常——很多人的第一个症状就是「心跳乱了」；
- <strong>右心衰竭</strong>：长期反流与无效循环，晚期出现肝大、下肢水肿、活动明显受限。

自然史差距极大：历史数据显示，未治疗的重度发绀者约 80% 在 10 岁左右死亡；而轻症者可以长期存活、甚至一辈子只被体检发现。<strong>同病不同命，所以「分级」是这个病的核心功课。</strong>

## 三、诊断五步走

| 步骤 | 检查 | 看什么 |
|---|---|---|
| ① | 症状体征 | 发绀、气促、心悸、肝大、下肢水肿 |
| ② | 心电图 | 高尖 P 波（右房大）、右束支阻滞、预激波形 |
| ③ | 胸片 | 心影巨大（右房为主）、肺血偏少 |
| ④ | 超声心动图 | 下移距离、房化右室、反流程度、合并畸形（主角） |
| ⑤ | 心脏磁共振 | 右室容积与功能的「金标准」，手术规划必查 |

超声判读严重程度有两个抓手：<strong>隔叶下移距离与房化右室大小</strong>；以及 <strong>GOSE 比值</strong>——（右房＋房化右室）÷（功能右室＋左心）的面积比。比值 >1 提示自然预后差，>1.5 风险极高。

特别值得一提的是：<strong>产前就能查</strong>。胎儿超声在孕 18~28 周可以发现 85% 以上的 Ebstein 病例，严重者心脏可占胸腔三分之二以上。

## 四、治疗策略：随访、修瓣、换瓣各归其位

| 策略 | 适合谁 | 关键点 |
|---|---|---|
| 定期随访 | 轻中度反流、无症状、右室功能好 | 每 1~2 年超声＋心肺运动试验 |
| 三尖瓣修复 | 瓣叶结构可用——首选 <strong>Cone 重建</strong> | 2025 共识 Ⅰ 类推荐（B 级） |
| 三尖瓣置换 | 瓣叶发育太差、修复无法实现 | 年长者（>60 岁）倾向生物瓣 |
| 单心室路线 | 新生儿危重型、右室发育极差 | Starnes＋分期手术 |

Cone 手术是近年最重要的进展：用自体瓣叶「缝成一顶完整的锥形帐篷」，重新对合瓣环、恢复生理性瓣口——长期效果理想，这也是专家共识倾向于<strong>早期干预以保护右心室功能储备</strong>的理由。右室功能良好、无症状的孩子，甚至可以把手术推迟到 4 岁以后进行。

## 五、手术指征与三条边界

<strong>该评估手术的信号</strong>：症状或运动耐量下降；静息血氧饱和度低于 90%；发生过反常栓塞；右心室进行性扩张或功能下降。

<strong>围术期高危的三个数字</strong>：右室舒张末容积指数 >200 mL/m²、右室射血分数 <40%、年龄 >50 岁——三项俱全者风险显著升高，这也是「该修趁早修」的依据之一。

<strong>三条边界</strong>：

1. <strong>双心室功能都衰竭不做</strong>——LVEF、RVEF 均 <25% 者不推荐手术；
2. <strong>先消融旁道再上手术台</strong>——合并预激者术中可能诱发致命性心动过速；
3. <strong>发绀严重不是禁忌</strong>——恰恰相反，手术正是逆转重度发绀那条死亡曲线的主要手段；而病情稳定的新生儿反而不急做，先用前列腺素维持动脉导管、等待肺阻力下降。

## 六、随访三件事

修完瓣不等于结束。随访三条主线：<strong>反流程度、右室容积与功能、心律</strong>。轻中度无症状者每 1~2 年超声＋心肺运动试验；术前重度反流者缩短到每 6~12 个月。出现发绀加重、心悸突发突止、气促加重、下肢水肿或晕厥，应及时回院。

一句话总结：<strong>瓣叶可以修，房化右室要「养」，心律要盯一辈子。</strong>

<strong>主要参考</strong>：中华心脏与心律电子杂志 2024《Ebstein 畸形》综述；2025《儿童和成人 Ebstein 畸形外科治疗中国专家共识》（中国循证医学杂志）；2008 ACC/AHA 成人先心病指南；腾讯医典三尖瓣下移畸形词条。`
  },

  {
    slug: "women-blood-pressure-three-turns-2026-11-28",
    title: "女人的血压，会走三个弯——育龄、孕期、绝经后各有一道坎",
    date: "2026-11-28",
    tags: ["女性健康", "高血压", "妊娠期高血压疾病", "更年期", "口服避孕药", "血压监测", "心血管科普"],
    author: "孟自力",
    summary: "血压在女性一生中不是一条直线：育龄期雌激素护着、普遍偏低，但服含雌激素避孕药的人要监测血压；孕期 20 周后新发的血压升高是身体提前做的一次\"心血管体检\"，产后一周内就要复查；绝经前后雌激素退场，血压会在五十岁后反超男性。三个弯的监测要点与行动清单，本文逐一讲清。科普参考，个体差异大，请遵医嘱就诊。",
    body: `在心内科门诊待了三十多年，我经常遇到三类女性患者：年轻的说"我这么年轻，不可能高血压"；孕妈说"产检查的是宝宝，血压跟我有什么关系"；更年期的说"血压忽高忽低，是不是更年期的脾气"。

这三句话背后，其实是同一件事：<strong>很多女性不知道，血压在自己的一生中，会拐三个弯。</strong>这三个弯各有各的风险，也各有各的应对办法。今天一次说清。

## 弯一：育龄期——顺风，但不等于免检

五十岁以前，女性高血压患病率确实比男性低，这是雌激素带来的保护。但保护不是免检金牌。

一个容易被漏掉的监测点：<strong>含雌激素的复方口服避孕药，可能让一部分使用者血压升高</strong>——机制是雌激素促进肝脏合成血管紧张素原，带来水钠潴留。多数人升幅不大，少数人升得明显；三十五岁以上又吸烟的人，风险更高。世界卫生组织的避孕用药标准里，血压控制不好的人本来就不建议使用含雌激素制剂。

正在服用这类药物的女士，记住三件事：

1. <strong>吃药前先测一次血压</strong>，记下来当底数；
2. <strong>用药后头三个月至少测一次，往后至少每半年一次</strong>，放进体检同一个日程；
3. 血压持续升高，或出现头痛、看东西模糊，去医院让医生评估要不要换避孕方式——<strong>别自己停药，也别硬扛</strong>。

## 弯二：孕期——怀孕，是一场血压的考试

怀孕二十周以后，如果血压新升高到 140/90 mmHg 以上，就要警惕<strong>妊娠期高血压疾病</strong>，我国发生率约 5%—12%。多数人生完就恢复；但有一种叫<strong>子痫前期</strong>，会累及肝、肾、脑——出现头痛、视物模糊、右上腹持续疼痛、尿明显变少，别等下次产检，尽快就医。

还有一句更要紧的：得过妊娠期高血压疾病的女性，将来得高血压、冠心病、糖尿病的风险会升高 2—4 倍（群体统计，非个人风险倍数）。<strong>这次怀孕，相当于身体提前给你做了一次心血管体检。</strong>

行动清单：

- <strong>按时产检</strong>；水肿不能单独当信号，要结合血压和尿蛋白看；
- 初产、三十五岁以上、孕前肥胖、双胎、有家族史或慢性病的是高危，遵医嘱筛查、补钙、用药，不自行吃药；
- <strong>生完别松懈</strong>：产后 3—6 天是血压波动高峰，出院一周内复查血压，产后 6—8 周查血压、尿蛋白、血糖血脂，产后半年、一年再各评估一次——具体以出院指导为准。

分娩不是这场考试的终点。血压管理的终点，在产后很多年。

## 弯三：绝经前后——五十岁后，血压会反超男性

中国慢性病及危险因素监测（2018）显示：50 岁前女性高血压患病率低于男性，50 岁后逐渐反超。转折点就在绝经前后——雌激素退场，血管舒张能力下降、弹性变差，交感神经更兴奋，内脏脂肪更容易堆积，血压就这样被抬起来。

更年期血压的特点是<strong>波动大</strong>，常和潮热、失眠同时出现，最容易让人掉以轻心。但请记住：<strong>波动，不等于没事</strong>——绝经后高血压患病率明显升高，控制率反而偏低。

三个动作：

1. 潮热、心慌发作时顺手量个血压，<strong>把症状和数值记在一起交给医生</strong>——这是最有价值的记录；
2. 家庭自测超过 135/85 mmHg，就上医院评估；
3. 限盐每天不超过 5 克，每周 150 分钟中等强度运动，管好体重和睡眠；要不要用药、要不要激素治疗，交给妇科和心内科医生一起判断，自己别停药也别加药。

## 写在最后

雌激素护过的血压，要自己接着守。年轻不是免检金牌，孕期的产检单上妈妈的血压和宝宝的心跳同样重要，更年期的波动不能全归结为"脾气"。

<strong>个体差异大，本文为科普参考，不作诊断结论；具体诊疗请遵医嘱就诊。</strong>

<em>主要参考：《中国心血管健康与疾病报告 2024》（国家心血管病中心）；《中国高血压防治指南（2024 年修订版）》相关条目（经医生审核科普平台转述）；《子痫前期预测与预防指南（2025）》（中华妇产科杂志 2025;60(5)）与《妊娠期高血压疾病心血管风险综合管理专家共识》（中华心血管病杂志 2025;53(3)），经科普中国转述；国家卫生健康委《中国公民健康素养——基本知识与技能（2024 年版）》释义。</em>`
  },

  {
    slug: "pericardial-effusion-tamponade-guide",
    title: "心脏外的「小水库」：心包积液要不要紧，什么时候会「填塞」",
    date: "2026-11-30",
    tags: ["心包疾病", "急症", "超声心动图", "健康科普"],
    author: "孟自力",
    summary: "心包积液是体检报告上的「常客」——超声时代住院患者检出率有报道达 8% 以上。它多数不危险，但快速积聚时 150~200 毫升即可引发心包填塞这一急症。本文讲清积液的病因、超声分级（10/20 mm 两道线）、填塞的识别信号、心包穿刺的适应证与禁忌，以及随访节奏。",
    body: `心脏不是「裸奔」的——它外面有一个双层囊袋叫<strong>心包</strong>，里面正常只含 <strong>10~50 毫升</strong>润滑液，让心脏跳动时不与周围组织摩擦。

体检报告上的「心包积液」，说的就是这个「小水库」涨水了。它很常见：超声成为常规检查之后，住院患者中的检出率有报道达 <strong>8% 以上</strong>（转述口径）。但「常见」不等于「都危险」——真正需要认识的是它最危险的形态：<strong>心包填塞</strong>。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。心包积液的评估与处理请以心内科医师的判断为准。

## 一、涨水的三种原因：进得多、出得少、来得快

心包积液的病因有几十种，归成三类逻辑：

1. <strong>进得多（渗出）</strong>：感染（病毒、结核）、自身免疫病、肿瘤转移、尿毒症、心肌梗死后综合征等，让液体渗入心包腔；
2. <strong>出得少（漏出）</strong>：心力衰竭、肺动脉高压等使静脉压力升高，液体吸收减少；
3. <strong>出血</strong>：外伤、心梗后心脏破裂、主动脉夹层破裂入心包——这类「血性积液」性质完全不同，见下文。

<strong>关键认知：量不是唯一标准，速度更要命。</strong> 心包囊急性扩张能力很差——快速积聚 <strong>150~200 毫升</strong>就足以压迫心脏；而慢性积液因心包逐渐伸展适应，可达上千毫升仍暂无症状。

## 二、怎么分级：超声下的两道线

按照 ESC 2015 心包疾病指南，<strong>经胸超声心动图是所有疑似心包积液的第一检查</strong>（Ⅰ C）。以舒张期无回声区宽度做半定量分级：

| 分级 | 无回声区宽度 | 一般处理 |
|---|---|---|
| 少量 | <10 mm | 观察随访、查病因 |
| 中量 | 10~20 mm | 缩短复查间隔，评估病因 |
| 大量 | >20 mm | 建议住院评估（属高危标准之一） |

心电图（低电压、电交替）、胸片（「烧瓶心」）、炎症指标（CRP）是辅助；CT/CMR 用于包裹性积液与心包增厚的进一步评估（Ⅱa C）。

## 三、心包填塞：数小时计的急症

液体快速积聚压迫心脏，使舒张期充盈受阻——回心血量与心排血量同时下降。经典体征是 <strong>Beck 三联征</strong>：血压低＋颈静脉怒张＋心音遥远，常伴奇脉（吸气时收缩压明显下降）。

超声上的「报警征象」包括：

- <strong>右心房舒张晚期塌陷</strong>（最早出现）；
- <strong>右心室舒张早期游离壁塌陷</strong>（特异性更高）；
- <strong>下腔静脉扩张（>2.1 cm）且吸气塌陷率 <50%</strong>；
- 二尖瓣/三尖瓣血流随呼吸明显摆动。

特别提醒一种容易被漏诊的情形：<strong>低压填塞</strong>——血容量不足或正在使用利尿剂的患者，血压可能不高但已有填塞生理，同样需要紧急处理。

## 四、什么时候穿刺，什么时候「不用管」

ESC 2015 给出的处理框架很清晰：

- <strong>病因治疗永远是 Ⅰ 类推荐</strong>：结核、肿瘤、尿毒症、甲减——治本才能治水；
- <strong>伴心包炎症者</strong>：阿司匹林/NSAID 联合秋水仙碱（Ⅰ 类）；激素只用于特定病因；
- <strong>心包穿刺指征</strong>：填塞；中大量积液药物治疗无效；细菌性或癌性积液（Ⅰ 类）。抽出 30~50 毫升即可显著改善血流动力学——穿刺既是诊断也是救命治疗。

<strong>穿刺的禁忌与红线</strong>：

- 未纠正的凝血功能障碍、血小板 <50×10⁹/L——先纠正再穿刺（救命时权衡利弊）；
- 少量、后位、分隔包裹积液，解剖困难者多选外科或介入替代；
- <strong>主动脉夹层伴心包积血：不穿刺、直奔手术</strong>——穿刺可能诱发再度出血，这是最重要的例外铁律。

超声引导下穿刺并发症约 1%~2%（心肌/冠脉损伤、气胸、心律失常），操作相关死亡率 0.1%~0.5%；盲穿的并发症率可高达约 20%——<strong>穿刺必须在影像引导下进行</strong>。

## 五、随访：给「水库」装上水位计

- 急性期住院评估病因与血流动力学；出院后按病因复查超声（通常 2~6 周起步）；
- 小量稳定积液者约 <strong>3~6 个月</strong>复查一次；
- 病因未除者延长随访、不松懈；复查盯三件事——积液量趋势、有无受压征象、原发病控制情况。

<strong>必须就医的信号</strong>：气促突然加重、平卧困难；血压较基线下降、心跳快；颈静脉明显充盈；胸闷持续不缓解；晕厥或眼前发黑（呼叫 120）。

<strong>一句话总结</strong>：心包积液的危险由「量、速度、病因」共同决定——小量稳定者观察随访，填塞是必须秒懂的急症。

## 主要参考口径

- 2015 ESC 心包疾病诊断与治疗指南（分级、推荐级别、穿刺指征与并发症口径）；
- 人卫临床助手《心包积液及心脏压塞》（病理生理与 150~200 mL 填塞阈值）；
- WikEM：Pericardial effusion and tamponade（超声引导 vs 盲穿并发症对比）；
- 检出率 8.4%、慢性特发性占比等来自转述口径，发布前已标注，个体数据以就诊医院为准。`
  },

  {
    slug: "revman-5.4-guide",
    title: "RevMan 5.4 建库操作指引（非 Cochrane 模式）",
    date: "2026-11-24",
    tags: ["科研工具", "Meta分析", "系统评价"],
    author: "孟自力",
    summary: "做 Meta 分析不会用 RevMan？这份图文指引按软件真实界面逐步讲解：从首次启动、录入研究、构建比较与结局，到数据录入、森林图导出与偏倚风险图，含工作流图与常见问题排查。",
    body: `> <strong>致同道：</strong> 这篇是面向医学科研工作者的<strong>软件操作工具指引</strong>，与本站以大众健康科普为主的其他文章读者对象不同。全文含 12 章、工作流图与大量界面截图式说明，排版较长，已单独制作成完整图文页——点击下方按钮进入。

## 为什么要写这份指引

RevMan（Review Manager）是 Cochrane 协作网出品的经典 Meta 分析软件，免费、图形界面、适合绝大多数常规的系统评价与成对 Meta 分析。但有两个现实问题常让初学者卡住：

- <strong>官方下载渠道几经变动</strong>：Cochrane 旧下载页已下线，文件服务器在部分网络环境下不可达；
- <strong>默认 Cochrane 模式需要联网账号</strong>：对没有加入协作网、只想本地做分析的研究者，首次启动的登录与连接提示容易让人误以为"没账号就用不了"。

其实只要在首次启动时选择 <strong>non-Cochrane mode（非 Cochrane 模式）</strong>，全部功能——建库、录数、森林图、漏斗图、偏倚风险图——都能离线正常使用。这份指引就是围绕这一点，把从零建库到出图的完整流程逐步拆解。

## 这份指引包含什么

1. <strong>首次启动设置</strong>：三个弹窗怎么处理、如何切换中文界面、Mac 右键操作提示
2. <strong>工作流总览</strong>：一张图看懂建库主线
3. <strong>新建综述</strong>：选对类型（Intervention review）与阶段（Full review，别选 Protocol）
4. <strong>录入纳入研究</strong>：Study ID 命名规则、批量导入
5. <strong>构建比较与结局</strong>：5 种数据类型对照、效应量与模型设置、<strong>有利事件需对调横轴标签</strong>等高频错误
6. <strong>数据录入</strong>：Excel 列序、整块粘贴、从文献提取数据的规范
7. <strong>生成与导出森林图</strong>：刻度调整、I² 判读、矢量格式导出
8. <strong>偏倚风险图与漏斗图</strong>、敏感性分析
9. <strong>保存备份、统计要点速查、8 条常见问题排查</strong>

指引中特别强调了<strong>数据完整性红线</strong>：所有数值必须来自原文，估算须标注，探索性结果须如实说明——这是科研诚信与投稿审稿的底线。

## 进入完整图文指引

完整版为独立页面，保留了工作流 SVG 图、步骤卡片、对照表格与折叠式问答，阅读体验更佳，也可直接打印或另存为 PDF：

<strong>[👉 打开《RevMan 5.4 非 Cochrane 模式建库操作指引》完整图文版](guides/revman-5.4.html)</strong>

---

<em>说明：本指引依据 RevMan 5.4.1 官方用户手册与公开实操教程交叉核对编写，仅供软件操作与方法学参考，不构成统计咨询。具体统计方案请以研究方案（protocol）及 Cochrane Handbook 为准。</em>`
  },

  {
    slug: "bioprosthetic-valve-failure-viv-guide",
    title: "换了生物瓣，十年后怎么办：读懂瓣膜衰败与\"瓣中瓣\"",
    date: "2026-11-27",
    tags: ["瓣膜病", "术后管理", "介入治疗"],
    author: "孟自力",
    summary: "生物瓣不用终身抗凝，但它有\"保质期\"：平均 12~20 年，越年轻老化越快。压差升高不一定是\"瓣膜老了\"——血栓、感染、瓣周漏都会让指标变差，处理方向完全相反。本文讲清结构性衰败的识别方法、瓣中瓣与再次开胸的循证对比，以及换瓣人群的终身随访要点。",
    body: `"医生，我这个瓣能管一辈子吗？"这是换瓣门诊里被问得最多的问题之一。如果你换的是<strong>生物瓣</strong>（用牛心包或猪主动脉瓣组织制成），诚实的回答是：不能。它最大的优点——不需要终身抗凝——和最大的代价——会慢慢老化——其实是同一枚硬币的两面。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。任何治疗决策（观察、瓣中瓣、再次手术）都应由心脏团队结合你的具体解剖与全身状况评估决定。

## 一、先认识：什么是"结构性瓣膜衰败"

生物瓣衰败在医学上叫<strong>结构性瓣膜衰败（SVD）</strong>：瓣膜本身不可逆的退行性改变——瓣叶钙化变硬（表现为狭窄）、瓣叶撕裂（表现为反流）——导致瓣膜功能下降。

几个关键数字：

| 数字 | 含义 |
|---|---|
| 12~20 年 | 生物瓣的平均使用寿命（群体口径） |
| 约 6% | 二尖瓣生物瓣 10 年内因衰败再干预的比例 |
| 26% vs 2% | 40 岁以下与 70~79 岁人群 10 年再干预率——<strong>年龄是最强的决定因素</strong> |
| 2%~7% | 择期二次开胸换瓣的死亡率，高危者更高 |

一句话：<strong>越年轻、瓣环越小、透析或钙磷代谢紊乱的人，衰败来得越早</strong>。如果你是 50 岁以下换的生物瓣，从手术那天起就该想好"第二次干预"的预案。

## 二、压差升高≠瓣膜老了：先排除三件"假衰败"

复查超声发现压差升高，很多患者第一反应是"瓣膜坏了"。但以下三种情况的压差也会升高，处理方向完全相反：

- <strong>瓣膜血栓</strong>：抗凝不足引起，治法是强化抗凝或溶栓——不是换瓣；
- <strong>感染性心内膜炎</strong>：发热＋赘生物，需要抗感染＋外科评估——禁忌做瓣中瓣；
- <strong>瓣周漏或血管翳</strong>：机械性问题，处理路径不同。

另外还有一类"不是衰败的压差升高"：<strong>患者-瓣膜不匹配（PPM）</strong>——瓣口相对你的体格偏小，压差基线就偏高。它不代表瓣膜在恶化。

<strong>判定的金标准是"与自己的基线比"</strong>：平均压差达到 20 mmHg 以上提示中度血流动力学障碍，40 以上为重度；新出现中度以上反流同样提示衰败。单次数值、不看趋势，都不能定论。

## 三、诊断五步走

1. <strong>症状与杂音</strong>：气促、活动耐量下降，杂音新出现或性质变化；
2. <strong>经胸超声</strong>：压差、有效瓣口面积、反流程度——与术后基线对比；
3. <strong>经食道超声</strong>：看清瓣叶形态与活动度，排除血栓、赘生物；
4. <strong>心脏 CT</strong>：瓣中瓣的"导航图"——确认外科瓣品牌型号、真实内径、冠脉高度、虚拟瓣膜至冠脉的距离（VTC），二尖瓣位还要评估流出道；
5. <strong>心导管</strong>（必要时）：合并冠心病或肺高压的评估。

## 四、治疗：三条路怎么选

<strong>① 继续观察</strong>——轻度衰败、无症状、指标稳定者，每 6~12 个月复查超声。这本身就是一种正式选择，不是"拖延"。

<strong>② 经导管瓣中瓣（ViV）</strong>——把一枚新的介入瓣膜装进旧的外科瓣架里，不开胸、不体外循环。国际注册数据（459 例主动脉位）：植入成功率 93.1%，30 天死亡率 7.6%，一年 16.8%；15 项研究、8881 例的荟萃分析显示短期死亡低于再次开胸（RR 0.55）。

但瓣中瓣不是"免费"的：约三成患者术后残余压差仍高于 20 mmHg（小号瓣更明显）；冠脉阻塞风险约为常规介入的 4~6 倍，一旦发生死亡率接近一半；新瓣自身同样存在远期耐久性问题。

<strong>③ 再次外科换瓣</strong>——年轻、预期寿命 10~15 年以上者，远期血流动力学更好，且可同时处理其他问题（搭桥、其他瓣膜）。

<strong>决策三问</strong>：这枚瓣还能用多久？不开胸风险多大？开了胸还能活多久？三个答案指向同一方向时，选择就清楚了。

## 五、这些情况不做瓣中瓣

- 活动性感染性心内膜炎；
- 瓣膜内血栓尚未处理；
- 冠脉阻塞高危且无法保护；
- 二尖瓣位流出道梗阻高危；
- 外科瓣型号无法识别、无合适尺寸。

## 六、终身随访要点

- <strong>每年一次心脏超声</strong>，把每次的压差、瓣口面积、反流程度记成曲线——趋势比单次数值有意义；
- <strong>抗凝按医嘱</strong>：术后通常 3~6 个月，合并房颤者长期；不自行停药换药；
- <strong>发热超过 3 天必须就医</strong>：换瓣人群要警惕感染性心内膜炎；
- <strong>五个报警信号立即回院</strong>：气促骤重、晕厥、新发杂音、发热、肢体无力或言语不清。

---

<strong>核心小结</strong>：生物瓣的管理是终身的。选瓣那天就要想到第二次干预；换瓣之后每年超声、记录压差趋势；压差升高先定性（血栓？感染？真的老化？），再谈治疗；瓣中瓣为高风险患者换来了时间，但它换的是时间，不是"一劳永逸"。`
  },

  {
    slug: "secondary-hypertension-2025-aldosteronism",
    title: "血压高，别只顾降压——2025 年原醛症筛查的新变化",
    date: "2026-11-30",
    tags: ["高血压", "继发性高血压", "原醛症", "诊疗规范", "新进展"],
    author: "孟自力",
    summary: "约 5%~10% 的高血压能找到明确病因，原醛症是最常见的可治愈类型之一。2025 年 7 月美国内分泌学会新指南建议对所有高血压成人筛查原醛，而多数患者血钾正常、并不\"典型\"。哪些线索提示要查病因？规范筛查和分型又该怎么做？",
    body: `门诊里常见两种情景：一种人一查出高血压就认定"盐吃多了"，少吃盐、吃上药就算完事；另一种是药从一种吃到三四种，血压依旧居高不下，于是自己加量、换药。这两种，都可能在同一个地方走弯路——<strong>没有先问一句：会不会是继发性高血压？</strong>

## 一、高血压分两类，有一类能找到病因

约九成高血压属于<strong>原发性高血压</strong>，是遗传、年龄、高盐、肥胖等多因素叠加，找不到单一原因，需要长期管理。另外<strong>约 5%~10% 是继发性高血压</strong>（《中国高血压防治指南(2024年修订版)》口径），能找到明确病因：肾脏疾病、肾动脉狭窄、阻塞性睡眠呼吸暂停、嗜铬细胞瘤，以及常被漏掉的原发性醛固酮增多症（原醛症）。

继发性高血压的意义在于：一部分人<strong>去除病因后血压可明显改善，甚至有机会减停药物</strong>。所以找病因不是多贴一个病名，而是为了让治疗更有针对性。

> 数字是人群概率，用来建立"该想一想"的意识，不等于某一个人就是继发性。是否筛查，请遵医嘱。

## 二、原醛症：最常见的可治愈类型，却常常"不典型"

原醛症是肾上腺分泌过多醛固酮所致。醛固酮"保钠排钾"，钠和水留住、钾排出增多，血压随之升高。危害不只在血压数字——在同等血压水平下，原醛症患者发生心肌肥厚、房颤、心衰、卒中和肾损伤的风险高于普通高血压。

过去把"高血压 + 低血钾"当作典型画像。但现在知道，<strong>只有约 9%~37% 的患者出现低钾血症</strong>，多数人血钾完全正常。所以"血钾正常"既不能确诊、更不能排除原醛症。让原醛症长期被漏诊的，正是这种"不典型"。

## 三、2025 新指南：筛查范围在扩大

- <strong>2025 年 7 月 14 日</strong>，美国内分泌学会联合多家国际机构发布新版原醛症临床实践指南，建议<strong>对所有高血压成人进行筛查</strong>——不再局限于高危人群。需要注意，这是<strong>条件性建议、证据确定性较低</strong>，并非"人人必须立刻做全套检查"。
- <strong>2024 年 ESC 高血压指南</strong>也提出，对所有确诊高血压成人"应考虑"筛查原醛。
- 放宽筛查范围的理由之一：过去依赖传统高危线索会漏诊。瑞典一项基层研究（1181 人）中约四成确诊患者并不属于任何已知高危组。
- 我国情况：据受访专家披露，原醛症在我国整体高血压人群中约占 <strong>4%~14%</strong>，而诊断率<strong>不到 1%</strong>，大量患者尚未被识别（人民日报健康客户端，2025-07）。

## 四、规范的"查病因三步走"

遇到血压较难控制的人，规范思路不是急着加药，而是三步：

1. <strong>先确认真高</strong>。有相当一部分"难治性高血压"其实是白大衣效应、袖带尺寸不合适或测量姿势不对。靠 24 小时动态血压或规范家庭自测核实。
2. <strong>再查继发原因</strong>。重点线索：不到 40 岁起病、血压突然升高或骤然恶化、用了含利尿剂在内的三种足量降压药仍不达标、伴低钾、睡觉打鼾憋气、体检发现肾上腺结节。筛查原醛常先抽血测<strong>醛固酮/肾素比值（ARR）</strong>；阳性再进一步做肾上腺 CT 与分型检查（必要时肾上腺静脉采血）。
3. <strong>评估靶器官</strong>。心脏超声、尿微量白蛋白、眼底等，看心、脑、肾有没有受损。治疗方向取决于"病因 + 受损程度"，不是只看一个血压数字。

分型之所以重要：单侧病变（如醛固酮瘤，约占 35%）可评估手术，双侧增生（约占 60%）多以药物为主，方向完全不同。

## 五、普通人能做的两件小事

- <strong>规范家庭自测</strong>：连续 7 天，早晚各测一次，静坐 5 分钟后测，每次测两遍取平均，把记录带给医生。
- <strong>带齐信息就诊</strong>：完整用药清单（含保健品），因为甘草制剂、部分止痛药、口服避孕药等会干扰血压与化验结果；把判断"要不要查、查什么"交给医生。

新指南是理念更新，不是自我诊断的依据。是否筛查、结果如何解读，<strong>个体差异很大，请遵医嘱就诊</strong>；若出现血压显著升高伴头痛、胸痛、视物模糊、肢体无力，属高血压急症，请立即拨打 120。

---

### 参考资料

1. 《中国高血压防治指南(2024年修订版)》，中华医学会心血管病学分会等，2024。
2. Endocrine Society, Primary Aldosteronism Clinical Practice Guideline, 2025-07-14。
3. 人民日报健康客户端《美国内分泌学会建议：所有高血压患者筛查原醛》，2025-07。
4. 科普中国《血压总降不下来？别忽略肾上腺里的"盐开关"——认识原发性醛固酮增多症》，2025。
5. 河北大学附属医院《高血压背后的"隐形推手"——原发性醛固酮增多症》，2025。
6. ESC 2024 高血压指南，2024。
7. 《中国心血管健康与疾病报告2023》，国家心血管病中心，载《中国循环杂志》2024。

> 本文为科普，不替代专业医疗意见，不含诊断与疗效承诺。`
  },

  {
    slug: "heart-failure-nsaids",
    title: "有心衰，关节痛能自吃布洛芬吗？",
    date: "2026-10-18",
    tags: ["心力衰竭", "药物治疗"],
    author: "孟自力",
    summary: "膝盖痛、腰痛，家里正好有止痛药，不少人会随手吃一片。对心衰患者，选药不能只看\"以前吃过有没有胃痛\"。某些常用消炎止痛药可能影响肾脏和水盐平衡，让稳定的心衰出现波动。",
    body: `膝盖痛、腰痛，家里正好有止痛药，不少人会随手吃一片。可对心衰患者，选药不能只看"以前吃过有没有胃痛"。有些常用的消炎止痛药，可能影响肾脏和水盐平衡，让原本稳定的心衰出现波动。关节疼痛需要处理，但不能忽略心脏这头的风险。

## 一、"消炎止痛药"不是抗生素

布洛芬、双氯芬酸等属于<strong>非甾体抗炎药</strong>（简称 NSAIDs）；选择性 COX-2 抑制剂也在需要警惕的范围内。这些药能缓解某些疼痛和炎症，却不是治疗细菌感染的抗生素。对心衰患者，它们可能促使水钠潴留、影响肾功能，增加心衰恶化的风险。所以"药店能买到"，并不等于"适合长期自己吃"。

## 二、最新指南说得很明确

2026 年 ESC《心力衰竭指南》建议：心衰患者<strong>不推荐</strong>使用 NSAIDs 及 COX-2 抑制剂，因为它们增加心衰恶化及心衰住院风险，推荐类别为 <strong>Ⅲ类、证据等级 B2</strong>。这里的 Ⅲ类，表示"不推荐"，不是"第三顺位的可选药"。

这一警示也不是今年才出现——2021 版指南已经提醒，NSAIDs 可使肾功能恶化，并诱发急性心衰失代偿。新版延续了这个安全方向，不能据此渲染成"新发现的致命毒性"。风险大小，仍和病情、合并用药以及使用情境有关。

> <strong>提示：</strong> 心衰患者管理疼痛，关键是先核对药物，再选方案。

## 三、痛起来，先把三件事告诉医生

第一，哪里痛、持续多久，有没有红肿发热或外伤；第二，是否出现体重上升、脚肿或气短加重；第三，正在用哪些心衰药、抗栓药和非处方药。最好带上药盒或清单，包括感冒复方制剂，避免同一成分重复使用。

医生要先判断疼痛原因，再结合心衰稳定程度、肾功能和其他疾病选处理方式。不要自行把一种止痛药换成另一种，也不要为了"护心"长期忍痛、不再就诊。

## 四、阿司匹林也得马上停？

不能这样理解。医生因冠心病等原因开的小剂量阿司匹林，主要用于抗血小板治疗，不能套用"关节痛自行吃消炎药"的场景而擅自停用。是否调整，必须由医生结合出血与缺血风险决定；利尿药等心衰药同样不能自行加减。

若出现水肿、气短明显加重，应及时就诊。<strong>持续胸痛、严重呼吸困难或晕厥</strong>，立即呼叫 <strong>120</strong>，别靠止痛药压住症状干等。

> <strong>医学提示：</strong> 本文为健康科普，不能替代面诊与个体化诊疗。止痛药的选择与调整，请由医生结合心功能、肾功能与合并用药决定。

<strong>参考资料</strong>
2026 ESC Guidelines for the management of heart failure（DOI: 10.1093/eurheartj/ehag100，推荐表 22：NSAIDs Ⅲ类、B2 级）；2021 ESC 急慢性心衰指南（DOI: 10.1093/eurheartj/ehab368）。

---

> <strong>📱 本文同步发布于微信公众号「心血管前沿」</strong>
>
> 关注公众号可第一时间收到更新；本文的公众号版本当前位于草稿箱、待群发，群发后原文链接将在此处更新。您也可在微信中搜索「心血管前沿」关注孟自力医生的公众号，获取更多心血管科普。

关于心衰用药与长期管理的更多内容，可回到科普主页 [「疾病科普」](../index.html#diseases) 与 [「预防保健」](../index.html#prevent) 板块查阅。`
  },

  {
    slug: "ejection-fraction-heart-failure-2026-11-27",
    title: "射血分数正常，就不是心衰吗？——从误区、分型到 2026 新指南",
    date: "2026-11-27",
    tags: ["心力衰竭", "射血分数", "HFpEF", "心脏超声", "BNP", "2026ESC指南", "心血管科普"],
    author: "孟自力",
    summary: "射血分数正常也可能心衰；诊断要靠心脏超声加 BNP/NT-proBNP 分型；2026 ESC 新指南把管理关口前移到\"分期\"与早发现。科普参考，个体差异大，请遵医嘱就诊。",
    body: `## 一个常见的门诊误会

"医生，我射血分数 60，正常啊，怎么可能心衰？"

这句话，我在门诊几乎天天听到。它背后是一个很普遍的误会：<strong>把射血分数当成判断心衰的唯一标准。</strong>

## 一、射血分数正常，为什么还会心衰？

射血分数（EF），简单说就是心脏每收缩一次，把心室里的血泵出去多少比例。它主要反映心脏"收缩有没有力气"。

但有一类心衰，心脏收缩挺好、分数也不低，问题出在"舒张"——心肌变硬、舒张不开、血液难以充分进入心室，结果一样憋喘、一样水肿。这类叫做<strong>射血分数保留的心衰（HFpEF）</strong>。

所以，射血分数只是看心脏的一个窗口，不是全部。<strong>看心衰不能只盯这一个数字。</strong>

如果你或家人出现这些情况，即使体检报告上射血分数正常，也应进一步检查：

- 活动后气短、上楼比以前吃力；
- 夜间躺不平或憋醒，需要垫高枕头；
- 脚踝、小腿水肿；
- 不明原因的乏力、体重增加。

## 二、规范诊断：两项检查把"类型"分清楚

怀疑心衰，规范检查主要看两类：

1. <strong>心脏超声（超声心动图）</strong>：直接测射血分数，看心脏结构和泵血功能；
2. <strong>抽血查 BNP 或 NT-proBNP</strong>：这是反映心脏"压力负荷"的指标。

两项结合，通常把心衰分为射血分数降低、轻度降低和保留几类。《中国心力衰竭诊断和治疗指南 2024》强调，分型不同，治疗重点也不同：射血分数降低者以改善预后的基础药物为核心，射血分数保留者更强调控制血压、体重与病因。

<strong>给你一个行动清单：</strong>

- 有气短、水肿、乏力，先去心内科，而不是自己买利尿药吃；
- 把超声和抽血检查做了，拿到报告别自行对号入座；
- 问医生三句话：我是哪一型？该用哪类药？多久复查？
- 已经确诊的，药不能自己停、也不能自己加；每天固定时间称体重，记录症状变化，按医生要求随访。

## 三、2026 年新指南：不只看分数，还按"阶段"管

2026 年 8 月 28 日，欧洲心脏病学会（ESC）发布了新版《心力衰竭管理指南》（European Heart Journal，DOI:10.1093/eurheartj/ehag100）。根据 ESC 官网介绍，新版主要做了三件事：

1. <strong>细化按射血分数的分类</strong>，让临床使用更方便；
2. <strong>引入"分期（stage-based）"框架</strong>，把高血压、糖尿病、肥胖等高危人群也纳入管理视野，强调疾病预防、早期识别和及时干预；
3. <strong>重新梳理心衰治疗的命名</strong>，方便医生与患者沟通。

核心变化是一句话：<strong>管理关口前移，不等到喘得厉害才治。</strong> 这也意味着，控制好血压、血糖、体重这些基础病，本身就是预防心衰的重要一环。

需要说明：指南里具体的分期名称、你属于哪一期、该用什么治疗，都要由医生结合指南和你的具体情况判读。ESC 同时发布了 2026 版心衰患者指南，可作为患者教育参考。

## 小结

- 射血分数正常 ≠ 没有心衰；
- 怀疑心衰，靠心脏超声 + BNP/NT-proBNP 分型，再定治疗方向；
- 2026 新指南把管理前移到高危人群和早期阶段；
- 任何诊断与治疗，都请到正规医院、遵医嘱进行。

---

<em>本文为健康科普，不构成诊断或治疗建议，不作疗效承诺。个体差异大，具体诊疗请以面诊医生意见为准。素材参考：ESC 2026 心衰指南官网介绍页与患者版指南、《中国心力衰竭诊断和治疗指南 2024》、《中国心血管健康与疾病报告 2024》。</em>`
  },

  {
    slug: "primary-aldosteronism",
    title: "血压高又低血钾，为何查醛固酮？",
    date: "2026-10-17",
    tags: ["高血压", "诊疗规范"],
    author: "孟自力",
    summary: "血压高、血钾却偏低，不能总理解为\"吃得不够\"。利尿剂、呕吐腹泻都可能影响血钾，但有时还需排查原发性醛固酮增多症。2024 ESC 高血压指南建议对确诊高血压成人可考虑筛查原醛，推荐 Ⅱa 类。",
    body: `"血压一直降不下来，血钾还偏低，是不是我吃得太少？"门诊里遇到血压高又低钾的患者，我常会多问一句：有没有查过醛固酮？血压高、血钾低，不能总理解为"吃得不够"。利尿剂、呕吐腹泻等都可能影响血钾，但有时还需要排查<strong>原发性醛固酮增多症</strong>（简称原醛症）——它是继发性高血压的一种。查原因的目的，是争取更有针对性的治疗，而不是多给患者贴一个病名。

## 一、醛固酮和血压、血钾的关系

醛固酮参与体内钠、钾和容量的调节。当它分泌异常增多时，可能促进钠潴留、血压升高以及钾丢失。但要说清：不是所有原醛症都有低钾，也不是所有低钾都由原醛症造成。仅凭一个血钾结果，既不能确诊，也不能排除。

如果血压较难控制、反复低钾，或有其他提示继发性高血压的线索，应主动跟医生说明，别把补钾当成全部处理。

## 二、指南为什么支持筛查

2024 年 ESC 高血压指南提出，对所有<strong>确诊高血压</strong>的成人，可考虑测定肾素和醛固酮来筛查原醛症，推荐等级 <strong>Ⅱa 类、证据等级 B 级</strong>。这里说的"确诊高血压"，是指血压达到 <strong>140/90 毫米汞柱</strong>及以上的人群，不是一次紧张时测高就直接进全套检查。

高血压合并低钾的人，更有理由和医生讨论病因评估。常用筛查信息包括醛固酮、肾素以及两者的比值（ARR）。比值升高仍不是一张"最终诊断证明"，医生可能还需要进一步确认和分型。

> <strong>提示：</strong> 血压管理，不只要看降到多少，也要在合适的人群里问清"为什么高"。

## 三、检查准备不能照网上清单做

多种药物、血钾状态以及采血条件都会影响结果；低钾本身也可能影响醛固酮测定，造成误判。医生会安排先纠正相关问题，并判断是否需要调整影响检测的药物。部分病情不允许简单停药时，还要在现有治疗背景下解读。

不要为了"查得准"擅停所有降压药，也不要自行大量补钾、增盐或改服螺内酯。带齐药物名称、剂量、既往血钾和血压记录，让团队安排更安全的检查路径。

## 四、复诊先问这三件事

"我的低钾可能和哪些因素有关？是否需要筛查原醛？检查前药物和补钾怎么安排？"血钾正常也不能自行排除原醛，补回正常也不一定代表病因消失。

若出现<strong>明显肌无力伴心悸</strong>应及时就医；出现晕厥、持续胸痛、严重呼吸困难或疑似卒中，立即呼叫当地急救电话，在中国大陆请拨打 <strong>120</strong>。

> <strong>医学提示：</strong> 本文为健康科普，不能替代面诊。原醛的筛查、确诊与分型须由内分泌与心血管专科医生规范完成。

<strong>参考资料</strong>
2024 ESC Guidelines for the management of elevated blood pressure and hypertension（DOI: 10.1093/eurheartj/ehae178）；2018 ESC/ESH 高血压指南（DOI: 10.1093/eurheartj/ehy339，用于旧版比较）。

---

> <strong>📱 本文同步发布于微信公众号「心血管前沿」</strong>
>
> 关注公众号可第一时间收到更新；本文的公众号版本当前位于草稿箱、待群发，群发后原文链接将在此处更新。您也可在微信中搜索「心血管前沿」关注孟自力医生的公众号，获取更多心血管科普。

关于高血压分级与管理的更多内容，可回到科普主页 [「预防保健」](../index.html#prevent) 与 [「常见问答」](../index.html#faq) 板块查阅。`
  },

  {
    slug: "infective-endocarditis-guide",
    title: "感染性心内膜炎：瓣膜上的「菌团」，如何诊断、何时动刀",
    date: "2026-11-25",
    tags: ["瓣膜病", "感染性疾病"],
    author: "孟自力",
    summary: "反复发烧当感冒治、越治越重？有一种病起病像感冒、进展像山火——细菌在心脏瓣膜上长成「赘生物」。本文按 2023 ESC 指南讲清：怎么查出来、什么时候吃药、什么时候必须手术，以及装过人工瓣膜的人如何终身预防。",
    body: `"大夫，我就是反复发烧，怎么就成了心脏的病？"诊室里，这样的困惑很多。感染性心内膜炎（IE）是少数"起病像感冒、进展像山火"的心脏感染：2019 年全球估算年发病率 13.8/10 万，每年约 6.63 万人因此失去生命；住院病死率最高可达 22%，五年病死率约 40%。早一天识别，就少一分代价。

> <strong>提示：</strong> 本文为健康科普，不构成个体化诊疗建议。发热伴可疑症状请尽早就医，由感染科、心内科与心外科共同评估。

## 一、它是什么：一团"杀不进去、甩得出去"的赘生物

细菌（少数是真菌）顺着血流到达心脏瓣膜，在内皮破损处定植、繁殖，被血小板和纤维蛋白包裹，长成一团"赘生物"。这层包裹既是它的"保护罩"，也是它危险的原因：

- <strong>杀不进去</strong>：抗生素很难穿透这层结构，所以必须静脉足量、足疗程（通常 4~6 周），不能"退烧就停药"；
- <strong>甩得出去</strong>：赘生物一脱落，随血流栓塞脑、脾、肾、肢体——IE 相关的脑卒中，指南明确<strong>不建议溶栓</strong>。

它的破坏分三条路径：<strong>局部破坏</strong>（瓣膜穿孔、腱索断裂、瓣周脓肿→急性心衰，是最主要死因）、<strong>栓塞扩散</strong>、<strong>免疫损伤</strong>（肾小球肾炎等）。这三条路径也对应了后面要讲的三大手术指征。

## 二、谁的风险高：高危人群要终身警惕

普通人年发病率不算高，但以下人群的风险成倍上升，需要终身留意：

- 既往得过感染性心内膜炎（风险最高）；
- 人工心脏瓣膜、瓣膜修复使用过人工材料；
- 先天性心脏病（成人先心病患者的发病率是一般人群的 27~44 倍）；
- 植入起搏器/除颤器等心脏器械、心室辅助装置。

<strong>口腔是细菌入血的重要入口</strong>。高危人群要做到：每天刷牙两次＋牙线，每 6 个月洁牙；拔牙、洗牙、部分胃肠镜操作前，主动告知病史，由医生判断是否需要预防性抗生素（多为术前单剂阿莫西林）。

## 三、怎么查：血培养打头，超声定结构，影像补盲区

诊断靠"两大基石"，顺序不能乱：

1. <strong>血培养要在用抗生素之前抽</strong>：3 套、不同部位、间隔至少 1 小时。自己先买消炎药吃，等于亲手毁掉最关键的证据。
2. <strong>超声心动图看结构</strong>：经胸超声初筛；怀疑 IE 或拟手术时做经食道超声（即使经胸已看到赘生物，这也是 2023 ESC 指南的 Ⅰ 类推荐）——测量赘生物大小、穿孔、脓肿、瘘。
3. <strong>进阶影像补盲区</strong>：2023 年新版诊断标准把心脏 CT 与 18F-FDG PET-CT 提升为影像学主要标准，对人工瓣膜和起搏器相关感染特别有用；血培养阴性（约占 5%~20%）者，2025 年 AHA 科学声明推荐 PCR、宏基因组测序等分子检测补位。

确诊依据 Duke 标准：2 项主要标准，或 1 项主要＋3 项次要，或 5 项次要。

## 四、怎么治：药物、手术与口服序贯，各司其职

<strong>抗生素是基础，但修不了瓣膜。</strong> 三层治疗逻辑：

1. <strong>规范抗菌</strong>：静脉 4~6 周、按药敏选药；疗程不足是复发（6 个月内同株细菌）的头号原因。
2. <strong>口服序贯不是"降级"</strong>：POET 随机对照研究（400 例左心 IE）证实——病情稳定、静脉用药至少 10 天、退热 48 小时以上、经食道超声没有手术指征的患者，转口服完成疗程，效果不劣于持续输液，平均还能提前 16 天出院。但入选门槛严格，需由心内膜炎团队把握。
3. <strong>手术是唯一能"拔掉感染灶"的手段</strong>：清创＋瓣膜修复或置换。多数重症患者是"抗生素＋手术"的组合，而不是二选一。

## 五、什么时候必须动刀：三大指征，三个时机

| 指征 | 典型情形 | 时机 |
| --- | --- | --- |
| 心力衰竭 | 急性重度反流致难治性肺水肿、心源性休克 | 急诊（<24 小时） |
| 感染失控 | 瓣周脓肿、心内瘘、规范抗菌 7~10 天仍菌血症 | 紧急（3~5 天） |
| 栓塞预防 | 赘生物≥10 mm 且已发生栓塞（ⅠC）；孤立大赘生物个体化（Ⅱb） | 紧急（3~5 天） |

合并卒中时：缺血性卒中不必一律推迟手术；出血性卒中通常延后约 4 周，若心衰或感染失控仍可急诊，需多学科权衡神经预后。

<strong>边界与禁忌</strong>：深昏迷、广泛脑损伤等神经预后极差者，手术目标变为姑息；IE 相关卒中不溶栓（Ⅲ类）；急性期不常规加用抗凝；抗生素预防只给高危人群，中低危不推荐常规预防。

## 六、出院之后：随访三件事

1. <strong>分清复发与再感染</strong>：同种细菌、6 个月内＝复发（提示疗程不足或病灶未清，需延长疗程并考虑手术）；否则为再感染（新事件）。
2. <strong>口腔卫生是终身功课</strong>：每日两次刷牙＋牙线；高危者定期洁牙；文身、穿孔要慎重。
3. <strong>复诊信号别拖</strong>：再次发热、新出现杂音或气促、不明原因栓塞、疗程结束时炎症指标未降——出现任一条，提前复诊。

人工瓣膜患者记住一句话：<strong>终身随访、终身预防；发热先抽血培养，再考虑用药。</strong>

## 参考资料

1. 2023 ESC Guidelines for the management of endocarditis（Eur Heart J, ehad193）——发病率、诊断标准、手术时机与推荐级别。
2. 2023 Duke-ISCVID 诊断标准（Rev Esp Cardiol 2024 对比综述）——CT/PET-CT 主要标准、分子诊断。
3. POET 随机对照试验（NEJM 2019）及 Can J Cardiol 2025 综述——口服序贯疗法。
4. 2025 AHA 血培养阴性心内膜炎科学声明（转述）——分子检测补位。
5. Clinical Ultrasound 2024;9(1):31-37 综述——住院病死率与 5 年病死率。`
  },

  {
    slug: "low-sodium-salt-ckd",
    title: "肾不好，家里的盐能换成低钠盐吗？",
    date: "2026-10-17",
    tags: ["慢性肾病", "饮食营养"],
    author: "孟自力",
    summary: "低钠盐常被当成\"更健康的选择\"，但慢性肾病患者不能只看\"低钠\"两个字。部分产品用氯化钾替代氯化钠，减钠的同时增加了钾。2026 ESC 心肾指南建议个体化低钠，但含钾代盐的安全性仍需评估。",
    body: `"大夫，我肾不好，是不是把家里的盐换成低钠盐就更安全？"门诊里这类问题不少。低钠盐确实常被宣传得更健康，可对慢性肾病患者来说，不能只看包装上"低钠"两个字——有些产品是用氯化钾替换了部分氯化钠，减了钠，却加了钾。需要少钠，不代表就适合自己多补钾，这是两件事，得分开判断。

## 一、"低钠"不等于"可以加钾"

2026 年 8 月 28 日发布的 ESC 心血管疾病与慢性肾病指南，推荐慢性肾病患者采用<strong>个体化低钠饮食</strong>，每天钠少于 <strong>2 克</strong>（约等于氯化钠少于 <strong>5 克</strong>），并结合蔬菜摄入等安排，以改善心肾相关风险，推荐等级 <strong>Ⅰ类、证据等级 B1</strong>。

要强调：这是全天的"总钠"，不是"还能再额外撒 5 克盐"。酱油、腌菜、加工肉、方便食品里的钠也要算进去。不能只少了炒菜的盐，却把咸汤、酱料和零食当成"不算数"。

## 二、为什么含钾盐要另作评估

肾脏参与排钾，部分慢性肾病患者本就可能出现血钾升高；一些心血管用药，比如 ACEI、ARB、盐皮质激素受体拮抗剂，也会影响血钾。能不能用含钾盐，要把肾功能、近期血钾、其他用药和饮食一起看，不能凭"最近没不舒服"就决定。

2026 指南正文特别指出，含钾代盐在慢性肾病人群里的安全性还需要更好的随机试验数据，因为有高钾风险。这是证据边界，不该被擅自改写成一条针对所有肾病患者、带固定等级的"绝对禁用"推荐。

> <strong>提示：</strong> 选盐的关键不是追标签，而是兼顾钠、钾和你的具体病情。

## 三、换盐前先做这几件事

第一，看清配料表，留意是否含"氯化钾"；第二，把产品包装、近期肾功能和血钾结果带去复诊，同时告诉医生你在吃的补钾剂、保健品和全部处方药；第三，问清"我能不能用这款盐、要怎么复查"。没评估之前，别因为广告就给全家统一换盐。

减钠可以从少用酱料、少碰腌制和加工食品、逐步适应清淡口味做起。也别因为怕高钾，就自行停掉保护心肾的药——药物调整，交给医疗团队。

## 四、常见问题

- <strong>"用低钠盐，是不是就能多放一点？"</strong> 不能，总量仍要控制。
- <strong>"高钾一定有症状吗？"</strong> 不一定，判断不能只靠感觉。
- 若出现<strong>明显心悸伴晕厥、严重呼吸困难或持续胸痛</strong>，立即呼叫当地急救电话；在中国大陆请拨打 <strong>120</strong>。

> <strong>医学提示：</strong> 本文为健康科普，不能替代面诊与个体化诊疗。是否使用含钾盐，需由医生结合肾功能、血钾与用药综合判断。

<strong>参考资料</strong>
2026 ESC Guidelines for the management of cardiovascular disease and chronic kidney disease（DOI: 10.1093/eurheartj/ehag098，推荐表 8）。

---

> <strong>📱 本文同步发布于微信公众号「心血管前沿」</strong>
>
> 关注公众号可第一时间收到更新；本文的公众号版本当前位于草稿箱、待群发，群发后原文链接将在此处更新。您也可在微信中搜索「心血管前沿」关注孟自力医生的公众号，获取更多心血管科普。

关于饮食与慢病管理的更多内容，可回到科普主页 [「饮食营养」](../index.html#diet) 与 [「护心厨房」](../index.html#kitchen) 板块查阅。`
  },

  {
    slug: "h-type-hypertension-homocysteine-2026-11-29",
    title: "血压单上看不见的那一栏——说清 H 型高血压",
    date: "2026-11-29",
    tags: ["H型高血压", "同型半胱氨酸", "叶酸", "脑卒中预防", "高血压", "MTHFR", "心血管科普"],
    author: "孟自力",
    summary: "血压差不多，为什么中国人更容易中风？相当一部分答案不在血压计上，而在抽血化验单上一个名字拗口的项目——同型半胱氨酸（Hcy）。高血压遇上 Hcy 升高就是\"H 型高血压\"，我国高血压患者中约占四分之三。本文用三步讲清：它是什么、化验单上的\"10\"怎么看、叶酸该不该补，并附上中国本土研究与近两年的最新证据。科普参考，个体差异大，请遵医嘱就诊。",
    body: `在心内科门诊待了三十多年，我常遇到两种病人：血压差不多，药也都在吃，可一个没事，一个偏偏中风了。差别，往往不在血压计上，而藏在一项很多人压根没查过的血指标里。

血压是打印在最上面、人人盯着的那一行；今天要说的，是藏在下面、很少有人翻到的那一栏——<strong>同型半胱氨酸</strong>。找到它、读懂它、用好它，这篇文章分三步讲清楚。

## 第一步：它是什么——高血压背后的"那把油"

同型半胱氨酸，缩写 Hcy，是身体代谢蛋白质时产生的一种含硫氨基酸。它本身没用，正常情况会被叶酸、维生素 B12 等"清运"掉；一旦原料不够或基因效率偏低，它就在血里堆积起来。

它升高又碰上高血压，医学上有个专门的名字——<strong>H 型高血压</strong>。关键在"H型"不只是个标签：高血压伤血管，Hcy 又添一层损伤（内皮损伤、氧化应激、促进血栓），两者不是简单相加，而是互相放大，脑梗、脑出血的风险明显往上走。

而这一条，对中国人尤其要紧。<strong>我国高血压患者里，约四分之三属于 H 型</strong>（不同研究口径 75%—80.3%），远高于欧美。原因主要有两个：

- <strong>叶酸吃得少</strong>：叶酸是维生素 B9，深绿叶菜、豆类里丰富，但久炒久煮容易流失，国人摄入普遍偏低；
- <strong>MTHFR 基因变异比例高</strong>：这是处理 Hcy 的关键酶，中国人带变异的比例高于欧美，清除效率就低一些（中国人群 TT 基因型约 21%）。

## 第二步：怎么读——化验单上的"10"和它的伙伴们

体检报告上"同型半胱氨酸"这行字，很多人看一眼就跳过去。它其实有讲究。

先看单位是<strong>微摩尔每升（μmol/L）</strong>。记住一个数字：<strong>10</strong>。

| Hcy 水平（μmol/L） | 含义 | 应对 |
|---|---|---|
| <10 | 通常视为正常范围 | 保持绿叶菜摄入，常规体检 |
| ≥10 | 高同型半胱氨酸血症；合并高血压即 H 型高血压 | 结合血压综合判读，找医生评估 |
| 10—15 | 轻度升高 | 优化饮食，遵医嘱 |
| 15—30 | 中度升高 | 查叶酸、B12、肾功能，规范处理 |
| >30 | 重度升高 | 专科排查肾功能、甲功、维生素缺乏等 |

（分层依据《高同型半胱氨酸血症诊疗专家共识》。）

它有两个特点，决定了不能孤立看：

1. <strong>平时几乎没症状</strong>，不抽血根本不知道；
2. <strong>会"看人下菜碟"</strong>：叶酸、维生素 B12 不够，肾功能下降、喝酒、年龄增长，都会让它升高。

所以，拿到化验单请做三件事：

- <strong>配着看</strong>——是不是和高血压一起出现？"高血压＋这项高"才是最该认真对待的组合；
- <strong>找原因</strong>——请医生结合叶酸、B12、肾功能一起看，判断是"原料不够"还是"排出不畅"；
- <strong>定节奏</strong>——单次轻度升高别急着下结论，也别自己反复查，多久复查听医生的。

一句话：<strong>数字是线索，不是判决书。</strong>孤立地看一个数字，既容易白花钱，也容易漏掉真正的风险。

## 第三步：怎么办——一片叶酸，到底该不该吃

"门诊最常被问：吃叶酸防中风，我该吃吗？"先给结论——<strong>不是人人都要</strong>，先看你是哪类人。

叶酸防中风，最有分量的中国证据是一项叫 <strong>CSPPT（中国脑卒中一级预防研究）</strong> 的随机对照试验：两万多位成年高血压患者，随访四年多，在降压治疗基础上补充叶酸，与单纯降压相比，首发脑卒中又多降了约 21%（缺血性卒中减少 24%），结果 2015 年发表于《美国医学会杂志》(JAMA)。

<strong>请注意前提</strong>：对象是高血压患者，方案是"在降压基础上补充"。这两条缺一不可。该不该补，记住三句话：

1. <strong>先查再补</strong>——没查过同型半胱氨酸、也没有高血压的人，不建议自己买叶酸片当保健品长期吃；
2. <strong>食补优先</strong>——深绿叶菜、豆类、柑橘、动物肝脏都富含叶酸；叶酸怕热，能快炒就别久煮；
3. <strong>剂量疗程听医生的</strong>——别拿备孕那片叶酸自己换算。

另外要提醒：一旦出现<strong>口角歪斜、一侧手脚没劲、说话含糊</strong>，别等复查，立刻拨打 120——这是中风的预警信号，抢救分秒必争。

## 近两年的研究进展（证据在往前走）

- <strong>2023 年</strong>：一项覆盖 15.6 万人的中国队列（China Kadoorie Biobank）发现，MTHFR C677T 的 TT 基因型人群卒中风险更高（约高 13%，其中脑出血约高 24%），但与缺血性心脏病未见关联——提示基因、叶酸与卒中的关系比想象中复杂。
- <strong>2025 年</strong>：一篇汇总 33 项孟德尔随机化研究的系统综述（发表在 Nutrition & Metabolism）提示，遗传层面升高的 Hcy 与小血管卒中、缺血性卒中等几种卒中相关——为因果关系提供了新线索，但仍属群体与遗传层面证据，不等于个人必然。

这些研究都在说明同一件事：Hcy 是可测量、可干预的风险靶点，但怎么干预，要结合你的血压、肾功能、叶酸水平和医生判断。

## 小结

- 血压是"看得见的那一栏"，Hcy 是"看不见的那一栏"；
- 高血压 + Hcy 升高（≥10 μmol/L）= H 型高血压，国人不少见，卒中风险互相放大；
- 化验单要配着血压看、找原因、定节奏；
- 叶酸不是人人必备的保健品，该不该补先看是不是这一人群，剂量听医生的。

<strong>血压是看得见的那一栏，看不见的那一栏，才决定能不能真正防住中风。</strong>

---

> 本文为健康科普，不构成诊断或治疗建议。所有数据均标注出处，涉及个体差异，具体检查、用药与随访请遵医嘱就诊。

### 参考资料

1. 《H 型高血压诊断与治疗专家共识》（2016），中国医师杂志相关期刊：H 型高血压定义、Hcy≥10 μmol/L 切点、0.8 mg/d 叶酸、中国人群约 75%。
2. 《中国高血压防治指南（2024 年修订版）》，中国循环杂志 2024;39(1):1-40：血同型半胱氨酸升高列为脑卒中独立危险因素。
3. 中国脑卒中一级预防研究（CSPPT），JAMA 2015：20702 例、随访约 4.5 年、首发卒中降低 21%。
4. 人民日报客户端《中国人高血压"与众不同"：补叶酸降低脑卒中》：https://www.peopleapp.com/rmharticle/30028625957
5. 人民网健康《霍勇探踪"中国式高血压"》（2017）：https://health.people.com.cn/n1/2017/0301/c14739-29115147.html
6. 腾讯医典"H 型高血压""同型半胱氨酸"词条（医生审核科普平台）：https://h5.baike.qq.com/mobile/overview_detail.html?name=H%E5%9E%8B%E9%AB%98%E8%A1%80%E5%8E%8B
7. Chen Y, et al. MTHFR 与卒中/心脏病风险（China Kadoorie Biobank，156253 人，2023），布里斯托大学研究门户：https://research-information.bris.ac.uk/en/publications/mthfr-and-risk-of-stroke-and-heart-disease-in-a-low-folate-popula/
8. Zhu X, et al. 同型半胱氨酸与多种疾病因果关系的孟德尔随机化系统综述，Nutrition & Metabolism 2025;22(1)：https://pmc.ncbi.nlm.nih.gov/articles/PMC12093736
9. 腾讯新闻《药师说药丨叶酸片，真是老年人的"必备保健品"吗？》（2026-11-23，引《中国临床合理补充叶酸多学科专家共识》）：https://news.qq.com/rain/a/20261123A0BRKE00`
  },

  {
    slug: "afib-explained",
    title: "房颤：心脏\"乱跳\"要不要紧？",
    date: "2026-10-16",
    tags: ["诊室答疑"],
    author: "孟自力",
    summary: "\"心脏突然砰砰乱跳，一会儿又好了\"——很多人以为是累着了，没当回事。但阵发性心悸背后，可能藏着一种叫\"房颤\"的常见心律失常，它与中风风险密切相关。",
    body: `## 一、房颤是什么？

正常心跳由心房规律"发号施令"。房颤（心房颤动）时，心房不再规律收缩，而是快速、杂乱地颤动——心跳变得又快又乱、强弱不一。可以是阵发性的（发作后自行恢复），也可以持续存在。

## 二、为什么医生会特别重视它？

关键风险在"<strong>中风</strong>"。心房乱颤时，血液容易在心房（尤其左心耳）淤滞形成血栓，血栓一旦脱落随血流打进脑动脉，就可能导致脑梗。房颤相关的中风往往更重、后果更差。此外，长期快心室率还会拖累心功能，诱发或加重心衰。

## 三、身体会给你这些信号

- 突然的心悸、心慌、胸口"怦怦"跳动或"漏跳"感；
- 脉搏摸起来快慢强弱不齐、数不清；
- 可伴乏力、头晕、气短、活动耐量下降；
- 也有不少人<strong>毫无症状</strong>，体检或测脉搏时才发现——所以定期测脉搏、做心电图很有价值。

## 四、怎么治疗？

### 1. 防血栓（最要紧）

医生会根据您的卒中风险评分，决定是否、以及如何抗凝。抗凝能大幅降低中风风险——这通常是房颤管理的核心，请务必遵医嘱规律服用，不要自行停用。

### 2. 控制心率 / 恢复并维持窦律

用药物控制过快的心室率，或在合适人群中尝试复律（药物或射频消融）。方案因人而异。

### 3. 管理诱因与基础病

控制血压、限酒、减重、治疗甲亢等，能减少房颤发作。

> <strong>何时必须就医：</strong>心悸持续不缓解、伴胸痛/头晕/黑朦/气短，或自测脉搏明显不齐且反复出现，请尽快到心内科就诊，做心电图（必要时动态心电图）明确诊断。本文为科普，不能替代面诊与个体化抗凝决策。

关于心率、血压与常用检查的更多内容，可回到科普主页 [「预防保健」](../index.html#prevent) 与即将上线的「心脏常用检查」板块查阅。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "cad-stent-rehab",
    title: "冠心病支架术后，怎么动才安全？",
    date: "2026-10-16",
    tags: ["诊室答疑"],
    author: "孟自力",
    summary: "\"支架都放完了，是不是以后就得静养、不能运动了？\"——这是支架术后患者最常问的问题之一。答案恰恰相反：按时吃药是地基，科学运动才是让血管\"长治久安\"的钥匙。",
    body: `## 一、先说清楚：支架不是"免死金牌"

支架解决的，只是冠状动脉里"最狭窄的那一段"。它并没有消除动脉粥样硬化的"土壤"——全身的血管、尤其是没放支架的血管，依然可能继续长斑块。所以支架术后，真正决定长期预后的，是后面这五件事：按时服药、戒烟、控好三高、规律运动、定期复查。

## 二、术后运动，分阶段来

多数患者术后 1–2 天即可在床上活动、逐步下床；出院后的运动要"循序渐进、处方化"。一个通俗的参考分法：

## 三、比"动不动"更重要的是"怎么动"

- <strong>首选有氧</strong>：快走、慢跑、骑车、游泳、太极拳——对心血管最友好。
- <strong>强度自测</strong>：用"说话试验"——运动时还能成句说话、但不轻松唱歌，强度就合适；若一句话都说不完整，说明过量。
- <strong>时间地点</strong>：避开清晨低温与空气污染重时段；随身携带急救药（如硝酸甘油，遵医嘱）。
- <strong>热身与放松</strong>：运动前后各 5–10 分钟，避免骤起骤停。

## 四、这些信号，立刻停下并就医

- 运动中或运动后胸痛、胸闷、压迫感；
- 莫名心悸、头晕、眼前发黑、出冷汗；
- 呼吸困难明显加重。

出现上述任何一项，停止活动、原地休息，若不缓解立即拨打 120。

> <strong>关键建议：</strong>最稳妥的做法是参加正规的<strong>心脏康复计划</strong>——在医生指导下，通过运动负荷评估制定个体化方案，并在监护下训练。这比"自己瞎练"安全得多，获益也明确。本文为科普，具体运动处方请结合您的造影结果、心功能与合并病，由心脏康复团队或主诊医生制定。

关于支架术后用药、复查与生活方式的更多说明，可回到科普主页 [「常见问答」](../index.html#faq) 与 [「科学运动」](../index.html#sport) 板块查阅。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "case-carotid-plaque",
    title: "体检发现颈动脉斑块，要紧吗？",
    date: "2026-10-16",
    tags: ["病例专栏"],
    author: "孟自力",
    summary: "\"医生，我颈动脉有斑块，是不是快中风了？\"——这是体检季最常被问到的问题之一。答案，往往没有您想的那么可怕，但也不能完全不管。",
    body: `### 病例（已匿名化处理）

一位 50 多岁的男士，平时应酬多、少运动，体检做颈动脉超声提示"右侧颈动脉内中膜增厚伴小斑块"，狭窄程度不足 50%，本人没有任何不适。他拿着报告很紧张，担心随时会堵住、中风。

## 斑块，到底意味着什么？

颈动脉斑块本质上是动脉粥样硬化在颈部血管的表现，和冠心病是"同源"的——提示全身血管可能都在悄悄老化。但它<strong>不等于马上中风</strong>。是否需要紧张，主要看两点：一是<strong>狭窄程度</strong>（轻度 70% 风险递增）；二是<strong>斑块性质与危险因素</strong>（是否伴有高血压、糖尿病、高血脂、吸烟等）。

## 发现了，怎么办？

- <strong>评估整体风险</strong>：查血脂、血糖、血压，必要时做心脑血管进一步评估；
- <strong>稳定斑块、防进展</strong>：多数患者需长期服用他汀，把"坏胆固醇"降到目标值，让斑块"稳住"；
- <strong>管住危险因素</strong>：戒烟限酒、控盐控油、规律运动、控制体重；
- <strong>定期随访</strong>：一般 6–12 个月复查超声，看斑块与狭窄有无变化。

> <strong>医生提醒：</strong>无症状的轻度斑块，重点在"长期管理与稳定"，而非恐慌；但若出现一过性黑朦、单侧肢体无力、说话不清等"小中风"信号，务必立即就医。本文为科普，具体方案请由医生结合您的超声报告与化验结果制定。

关于斑块、血脂与用药的更多讲解，可回到科普主页 [「预防保健」](../index.html#prevent) 与 [「常见问答」](../index.html#faq) 板块查阅。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "case-htn-lipid",
    title: "高血压合并高血脂，怎么管？",
    date: "2026-10-16",
    tags: ["病例专栏"],
    author: "孟自力",
    summary: "\"医生，我血压高、血脂也高，要不要吃两种药？没感觉，能不能先不管？\"——高血压和高血脂，常常手拉手出现，也最容易被一起忽略。",
    body: `### 病例（已匿名化处理）

一位 50 岁左右的女士，体检发现血压 150/95 mmHg、低密度脂蛋白胆固醇（LDL-C）明显偏高，但平时"没什么不舒服"。她犹豫：要不要吃药？吃一种还是两种？能不能先靠"少吃油"扛一扛？

## 为什么两者要"一起管"？

高血压让血管壁受压、受损；高血脂把胆固醇"塞"进受损处形成斑块。两者并存，对血管是<strong>叠加伤害</strong>，心血管事件风险远高于单一问题。所以管理上，通常不是"二选一"，而是生活方式 + 必要时两类药（降压药与他汀）协同。

## 管理要点

- <strong>先改生活方式</strong>：限盐（<5 克/天）、控油控糖、增加蔬果全谷、规律运动、减重、戒烟限酒——这是地基；
- <strong>该用药就用药</strong>：血压持续 ≥140/90、或 LDL-C 超标且有危险因素者，医生会处方降压药与他汀，把指标压到目标值；
- <strong>盯住目标值</strong>：血压一般目标 <140/90（部分人群更低），LDL-C 目标因人而异，越高危要求越低；
- <strong>定期复查</strong>：监测血压、血脂、肝功能，评估用药安全性与达标情况。

> <strong>医生提醒：</strong>"没感觉"正是高血压、高血脂的危险之处——它们悄悄伤血管，等出现心梗、脑梗就晚了。千万不要因为无症状就自行停药或拒绝用药。本文为科普，具体用药种类、剂量与目标值请由医生结合您的风险分层制定。

关于血压、血脂与用药的更多讲解，可回到科普主页 [「预防保健」](../index.html#prevent) 与 [「饮食营养」](../index.html#diet) 板块查阅。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "hypertension-diet-myths",
    title: "高血压饮食的 5 个常见误区",
    date: "2026-10-16",
    tags: ["诊室答疑"],
    author: "孟自力",
    summary: "\"我把盐罐子收起来了，怎么血压还是高？\"——关于高血压饮食，很多人第一步就走偏了。下面这 5 个误区，看看您中了几个。",
    body: `## 那到底该怎么吃？

其实原则很清晰——这正是科普主页反复讲的 <strong>DASH/地中海式饮食</strong>：多蔬菜、多全谷、适量优质蛋白（鱼、豆制品、禽肉）、少盐少油少糖、少加工食品。简单记一句："多吃新鲜天然的，少吃深加工的。"

> <strong>重要提醒：</strong>饮食是高血压管理的基石，但已确诊高血压、医生开了降压药的患者，请继续规律服药、监测血压，切勿因"吃对了"就自行停药。本文为饮食科普，具体膳食方案请结合个人健康状况。

更系统的控盐技巧、食材红黄绿灯与护心食谱，欢迎回到科普主页 [「饮食营养」](../index.html#diet) 与 [「护心厨房」](../index.html#kitchen) 板块查阅。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "pfo-clinic-story",
    title: "一次体检发现的\"卵圆孔未闭\"",
    date: "2026-10-16",
    tags: ["门诊故事"],
    author: "孟自力",
    summary: "\"我又不胖、不抽烟、还经常跑步，怎么就脑梗了？\"——这是很多年轻卒中患者走进诊室的第一句话。答案，有时藏在心脏上那个本该闭合的小孔里。",
    body: `## 一、一个让人困惑的年轻人

记得有位 30 岁出头的男患者，平时身体很好，体检却在一次常规筛查中发现了问题：没有明显高血压、糖尿病、高血脂，也没有吸烟史，却突发了一次小中风（脑梗死）。做了全套血管检查，大血管干干净净。最后，是经食管心脏超声（TEE）揭开了谜底——他的心脏上，卵圆孔没有闭合。

## 二、卵圆孔，是什么？

卵圆孔是胎儿时期心脏左右心房之间的一扇"临时小门"，目的是让母体的含氧血绕过尚未工作的肺。出生后随着肺脏开始呼吸，这扇门大多会在 1 岁内自然闭合。但约有 <strong>四分之一的成年人</strong>，这扇门始终留着一条缝隙——这就是"卵圆孔未闭（PFO）"。绝大多数人一辈子毫无症状，所以很多人直到做了检查才知道自己有。

## 三、它和脑梗有什么关系？

正常情况下，左心房压力高于右心房，缝隙是"单向"的，问题不大。但在用力屏气、剧烈运动、咳嗽等情况下，右心房压力一过性升高，静脉系统里的小血栓或微小气泡就可能"逆行"穿过未闭的卵圆孔，直接进入左心、打向脑动脉，造成"矛盾栓塞"——这正是部分<strong>隐源性卒中（原因不明的中风）</strong>的元凶，尤其常见于没有传统危险因素的年轻人。

![PFO 反常栓塞机制示意图：静脉血栓经卵圆孔进入脑循环](img/PFO-img09-反常栓塞-PFO通道.jpg)

<em>图 1｜反常栓塞机制示意：静脉血栓（黄色）经 PFO 这道"后门"直接进入脑循环。（3D 示意图，非真实解剖照片）</em>

下面这段竖版动画演示了血栓从静脉系统出发、经心脏的 PFO 通道抵达脑部的完整路径——封堵术的原理，就是把这扇"后门"关掉：

<video src="img/PFO-v04V-竖版-反常栓塞机制.mp4" controls playsinline preload="metadata"></video>

<em>视频｜血栓经 PFO 进入脑部的动态演示（约 9 秒，点击播放）</em>

## 四、发现了，一定治吗？

不一定。是否干预，取决于：是否为隐源性卒中、有无其他右向左分流证据、以及个体风险。对于明确由 PFO 引起、且复发风险较高的卒中患者，指南推荐在充分评估后行<strong>经导管卵圆孔封堵术</strong>，并配合抗血小板/抗凝治疗；而无症状、无栓塞事件的人群，通常只需观察、定期随访即可。

- 有不明原因卒中/短暂性脑缺血（TIA）史 → 建议心内科+神经科联合评估；
- 反复偏头痛且合并 PFO → 可讨论，但封堵对偏头痛的获益证据尚不充分；
- 体检偶然发现、无任何症状 → 多数无需处理，不必过度焦虑。

> <strong>关键提醒：</strong>本文是门诊科普，不能替代面诊。若您或家人有"年轻却突发卒中""反复不明原因脑梗"等情况，请带齐检查资料到心内科或神经科就诊，由医生结合经食管超声、发泡试验等结果综合判断。

关于 PFO 更系统、更完整的讲解（含诊断流程、治疗指征与大众须知），可以回到我的科普主页查看 [「疾病科普 · 卵圆孔未闭」](../index.html#diseases) 词条。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "statin-longterm",
    title: "他汀，到底要不要吃一辈子？",
    date: "2026-10-16",
    tags: ["诊室答疑"],
    author: "孟自力",
    summary: "在诊室里，关于他汀的提问几乎天天都有：\"伤肝吗？\"\"血脂正常了能停吗？\"\"是不是得吃一辈子？\"——今天把最常见的几个顾虑，一次说清楚。",
    body: `## 一句话总结

- 他汀是目前证据最充分的心血管保护药之一；
- "能不能停、吃多久"取决于您的整体风险，不是看一次化验单；
- 任何调整都请在医生指导下进行，不要自行停药。

> <strong>重要提醒：</strong>本文为科普，不替代医嘱。他汀的种类、剂量与疗程需由医生结合您的血脂、肝肾功能、合并疾病等个体化制定。用药期间按医嘱定期复查。

关于他汀与动脉粥样硬化防治更系统的说明，可回到科普主页 [「预防保健」](../index.html#prevent) 与 [「常见问答」](../index.html#faq) 板块查阅。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "weekly-black-fungus",
    title: "凉拌黑木耳",
    date: "2026-10-16",
    tags: ["每周一菜"],
    author: "孟自力",
    summary: "一道几毛钱成本、却对血脂友好的凉菜。关键是：怎么泡、怎么拌，都有讲究。",
    body: `## 为什么推荐它？

黑木耳热量低、富含膳食纤维与"木耳多糖"，传统上被认为有助于血脂管理、改善血液黏稠度。作为蔬菜搭配，它能让一餐更丰富、更"刮油"。不过要记住：它再好，也只是健康饮食的一部分，不能替代药物。

### 食材（2 人份）

- 干黑木耳 10–15 克（泡发后约一小碗）
- 胡萝卜丝、黄瓜丝少许（增色增纤维）
- 蒜末、香醋、少许生抽、一滴香油

### 做法

1. 木耳用<strong>冷水泡发 1–2 小时</strong>（切勿久泡、更忌过夜），洗净撕小朵；
2. 沸水焯 2–3 分钟熟透，过凉沥干；
3. 加蔬菜丝与蒜末，淋香醋、少许生抽、一滴香油拌匀即可——全程控盐控油。

## 护心点评

低油、低盐、高纤维，几乎不增加心血管负担，还能帮着"换换口味"少吃肉。把它作为日常凉菜，性价比极高。

> <strong>安全提醒（重要）：</strong>木耳泡发时间过长（尤其夏季室温过夜）可能滋生"椰毒假单胞菌"，产生米酵菌酸毒素，可致严重食物中毒。请<strong>现泡现吃、冷水短时泡发、泡后及时烹调</strong>，泡发后若有黏腻、异味请丢弃。本文为饮食科普，特殊疾病请遵医嘱。

更多护心食谱与烹饪方式对比，欢迎回到科普主页 [「护心厨房」](../index.html#kitchen) 板块查阅。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "weekly-dish-tofu-tomato",
    title: "番茄炖豆腐：护心又下饭",
    date: "2026-10-16",
    tags: ["每周一菜"],
    author: "孟自力",
    summary: "护心饮食不等于\"清汤寡水\"。这道菜低脂、高钙、富含番茄红素，连小朋友都爱吃——是我常推荐给心血管患者家庭的\"入门护心菜\"。",
    body: `## 为什么说它"护心"？

这道菜的好处，藏在三种食材里：

- <strong>番茄</strong>：富含番茄红素，是一种抗氧化物质，有助于保护血管内皮；熟番茄（加油烹调）里番茄红素反而更易吸收。
- <strong>豆腐</strong>：植物蛋白 + 钙 + 大豆异黄酮，替代部分红肉，能帮着控制血胆固醇。
- <strong>少油少盐的炖法</strong>：没有油炸、没有重盐，正好契合"每日盐 < 5 克、油 25–30 克"的护心原则。

### 食材（2–3 人份）

- 老豆腐 1 块（约 400 克，切小块）
- 熟透的番茄 2 个（约 300 克，去皮切丁）
- 鸡蛋 1 个（可选，增加蛋白质）
- 葱姜少许、番茄酱 1 勺（无添加糖更佳）
- 食用油 1 汤匙、盐约 2 克（全程控盐）

### 做法

1. 热锅放 1 汤匙油，下葱姜爆香，倒入番茄丁中小火炒出红色汤汁（可加 1 勺无糖番茄酱提味）。
2. 加半碗水，放入豆腐块，轻轻推匀，盖盖小火炖 8–10 分钟入味。
3. 淋入打散的蛋液成蛋花，加盐调味，撒葱花出锅。

## 护心点评

整道菜几乎无额外脂肪负担，豆腐提供优质蛋白，番茄带来抗氧化物，口感酸甜开胃、特别适合夏天没胃口或需要控盐控脂的人群。把它当作"红肉替代"的一餐，长期坚持比偶尔吃一顿"护心保健品"实在得多。

> <strong>小提醒：</strong>豆腐含嘌呤中等，痛风急性发作期请遵医嘱适量；肾功能异常者注意蛋白质总量。本文为饮食科普，具体膳食方案请结合个人健康状况。

更多护心食材选择、烹饪方式红黑榜与 20 道家常食谱，欢迎回到科普主页 [「护心厨房」](../index.html#kitchen) 板块系统查看。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "weekly-oats-porridge",
    title: "燕麦杂粮早餐粥",
    date: "2026-10-16",
    tags: ["每周一菜"],
    author: "孟自力",
    summary: "一天之计在于晨。把早餐换成这碗燕麦杂粮粥，是用最便宜的方式，给血管\"减减负\"。",
    body: `## 为什么推荐它？

燕麦里含有一种叫 <strong>β-葡聚糖</strong> 的可溶性膳食纤维，它能在肠道里"绑住"一部分胆固醇、帮助降低"坏胆固醇"（LDL-C）。再搭配糙米、小米等杂粮，替代精白米面，升糖更平稳、饱腹更持久——对血脂、血糖、体重都友好。

### 食材（2 人份）

- 燕麦片（优选原味 rolled oats，非速溶含糖款）50 克
- 糙米 / 小米 / 藜麦 各 20–30 克（提前泡 30 分钟更好煮）
- 牛奶或无糖豆浆 200 毫升（也可用清水）
- 核桃碎 1 小把、蓝莓或苹果丁少许（可选）

### 做法

1. 杂粮先加水煮 15–20 分钟至软烂；
2. 加入燕麦片再煮 3–5 分钟，倒入牛奶/豆浆煮沸即关火；
3. 盛出后撒核桃碎与水果，无需额外加糖。

## 护心点评

整碗几乎无添加糖、低油、富含膳食纤维与不饱和脂肪酸，是替代"油条+白粥+咸菜"这种高油高盐早餐的理想选择。坚持比偶尔吃一次更重要——把它变成家庭的固定早餐，长期收益肉眼可见。

> <strong>小提醒：</strong>燕麦虽好，也不能替代主食的全部；合并糖尿病者注意总量与血糖监测。本文为饮食科普，具体膳食方案请结合个人健康状况。

更多护心食材与烹饪方式红黑榜，欢迎回到科普主页 [「护心厨房」](../index.html#kitchen) 板块查阅。

延伸阅读 · 权威信息来源`
  },

  {
    slug: "weekly-steamed-bass",
    title: "清蒸鲈鱼",
    date: "2026-10-16",
    tags: ["每周一菜"],
    author: "孟自力",
    summary: "想吃肉又怕血脂高？鱼，尤其是深海鱼，是心血管患者更优的蛋白选择。清蒸，则把\"护心\"和\"好吃\"都留下了。",
    body: `## 为什么推荐它？

鱼类（特别是三文鱼、鲭鱼、鲈鱼等）富含 <strong>ω-3 多不饱和脂肪酸（DHA/EPA）</strong>，有助降低甘油三酯、轻度抗炎，对心血管有益。相比红肉与油炸，鱼肉饱和脂肪更低。清蒸的做法几乎不额外加油加盐，把健康价值最大化。

### 食材（2 人份）

- 鲈鱼 1 条（约 400–500 克，也可用其他鲜鱼）
- 姜丝、葱段、蒸鱼豉油（少量）、料酒几滴

### 做法

1. 鱼洗净，两面划几刀，铺姜丝葱段，淋少许料酒去腥；
2. 水开后上锅<strong>大火蒸 8–10 分钟</strong>（按鱼大小调整）；
3. 出锅倒掉盘中水，铺新葱丝，淋少量蒸鱼豉油即可（盐已足够，不必再加）。

## 护心点评

优质蛋白 + ω-3 + 极低额外油脂，是替代红烧肉、油炸鱼的理想一餐。建议每周吃 2 次鱼，其中一次优选富含 ω-3 的鱼种。

> <strong>小提醒：</strong>痛风急性发作期、肾功能不全者请遵医嘱控制蛋白质总量与鱼的种类；蒸鱼豉油含盐，需计入每日盐预算（<5 克/天）。本文为饮食科普，具体请结合个人健康状况。

更多护心食谱，欢迎回到科普主页 [「护心厨房」](../index.html#kitchen) 板块查阅。

延伸阅读 · 权威信息来源`
  }
];
