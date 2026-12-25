'use strict';

// Curated deck of 110 sharp, non-preachy reframing questions across five categories:
// detachment (22), decision (22), boundary (22), creative (22), time (22).
// Every question pairs with a verifiable psychology, philosophy, or decision-making framework.
// No answers, no lectures, no platitudes — only questions that pivot a stuck mind.
const REFRAME_PROMPTS = [
  // --- 1. 自我抽離 / Self-Detachment (22) ---
  {
    id: 'friend-advice',
    category: 'detachment',
    prompt: {
      zh: '如果完全相同的處境發生在你最信任的朋友身上，你第一句會問對方什麼？',
      en: 'If your most trusted friend described this exact situation to you, what is the first question you would ask them?'
    },
    frame: { zh: '自我抽離 / 所羅門悖論', en: 'Self-Distancing / Solomon’s Paradox' },
    source: { zh: 'Igor Grossmann & Ethan Kross, 2014', en: 'Igor Grossmann & Ethan Kross, 2014' },
    query: '"Solomon\'s paradox" self-distancing Grossmann Kross psychology'
  },
  {
    id: 'third-person-fact',
    category: 'detachment',
    prompt: {
      zh: '把這件事改寫成第三人稱的兩句話，且拿掉所有形容詞，還剩下什麼事實？',
      en: 'Rewrite what happened in two sentences using third-person pronouns and zero adjectives. What facts remain?'
    },
    frame: { zh: '抽離式自我對話', en: 'Distanced Self-Talk' },
    source: { zh: 'Ethan Kross et al., 2014', en: 'Ethan Kross et al., 2014' },
    query: '"distanced self-talk" Ethan Kross psychology'
  },
  {
    id: 'courtroom-evidence',
    category: 'detachment',
    prompt: {
      zh: '你現在最篤定的那個壞結論，能通過法庭的「客觀證據」標準嗎？',
      en: 'Would the worst conclusion you are certain of right now survive as admissible evidence in a courtroom?'
    },
    frame: { zh: '蘇格拉底提問法', en: 'Socratic Questioning' },
    source: { zh: '古希臘哲學／認知行為治療', en: 'Classical philosophy / CBT' },
    query: '"Socratic questioning" cognitive behavioral therapy evidence'
  },
  {
    id: 'thought-vs-event',
    category: 'detachment',
    prompt: {
      zh: '你正在回應眼前真正發生的事，還是在回應腦中剛播完的一段預測影片？',
      en: 'Are you reacting to an event that actually happened, or to a trailer your mind just played?'
    },
    frame: { zh: '認知解離', en: 'Cognitive Defusion' },
    source: { zh: '接納與承諾治療（ACT）, Steven Hayes', en: 'Acceptance & Commitment Therapy (ACT), Steven Hayes' },
    query: '"cognitive defusion" ACT Steven Hayes'
  },
  {
    id: 'label-emotion',
    category: 'detachment',
    prompt: {
      zh: '如果不能用「很煩」或「好累」，此刻最精準的兩個情緒名詞是什麼？',
      en: 'Without using “stressed” or “tired,” which two exact emotion nouns describe right now?'
    },
    frame: { zh: '情緒標記 / 情緒顆粒度', en: 'Affect Labeling / Emotional Granularity' },
    source: { zh: 'Matthew Lieberman, 2007；Lisa Feldman Barrett', en: 'Matthew Lieberman, 2007; Lisa Feldman Barrett' },
    query: '"affect labeling" "emotional granularity" Lieberman Barrett'
  },
  {
    id: 'spotlight-count',
    category: 'detachment',
    prompt: {
      zh: '你以為大家都在記住你的那次失誤——上週別人犯的類似失誤，你還記得幾件？',
      en: 'You assume everyone remembers your slip-up. How many similar slip-ups by other people from last week can you recall?'
    },
    frame: { zh: '聚光燈效應', en: 'Spotlight Effect' },
    source: { zh: 'Thomas Gilovich et al., 2000', en: 'Thomas Gilovich et al., 2000' },
    query: '"spotlight effect" Thomas Gilovich psychology'
  },
  {
    id: 'control-circle',
    category: 'detachment',
    prompt: {
      zh: '此刻消耗你最多力氣的那一塊，究竟落在「你能行動」還是「只能承受」的區域？',
      en: 'The part draining the most energy right now — is it in the column of things you can act on, or things you cannot?'
    },
    frame: { zh: '控制二分法', en: 'Dichotomy of Control' },
    source: { zh: '愛比克泰德（Epictetus），斯多葛學派', en: 'Epictetus, Stoic philosophy' },
    query: '"dichotomy of control" Epictetus Stoicism'
  },
  {
    id: 'middle-ground',
    category: 'detachment',
    prompt: {
      zh: '除了「全對」和「全毀」，還有哪三種平淡無奇的中間結果？',
      en: 'Between total success and total ruin, what are three unremarkable middle outcomes?'
    },
    frame: { zh: '非黑即白思維覺察', en: 'All-or-Nothing Thinking Check' },
    source: { zh: 'Aaron Beck / David Burns, 認知扭曲清單', en: 'Aaron Beck / David Burns, cognitive distortions' },
    query: '"all-or-nothing thinking" cognitive distortion CBT'
  },
  {
    id: 'camera-test',
    category: 'detachment',
    prompt: {
      zh: '如果牆上有台沒有配音的監視器，它剛才到底拍到了什麼，沒拍到什麼？',
      en: 'If a silent security camera recorded that moment, what did it actually capture — and what did it not?'
    },
    frame: { zh: '客觀觀察者視角', en: 'Fly-on-the-Wall / Objective Observer' },
    source: { zh: '正念與認知行為治療技術', en: 'Mindfulness & CBT practice' },
    query: '"cognitive reappraisal" objective observer camera test'
  },
  {
    id: 'double-standard',
    category: 'detachment',
    prompt: {
      zh: '你對自己開出的這張罰單，套用在任何一個同行或家人身上合理嗎？',
      en: 'If you issued this exact penalty to a colleague or sibling for the same mistake, would you call it fair?'
    },
    frame: { zh: '雙重標準檢驗法', en: 'Double-Standard Technique' },
    source: { zh: 'David Burns, 《Feeling Good》', en: 'David Burns, Feeling Good' },
    query: '"double-standard technique" David Burns CBT'
  },
  {
    id: 'body-vs-story',
    category: 'detachment',
    prompt: {
      zh: '拿掉腦中的劇情，只看你的肩膀、呼吸與胃——它們現在在報警，還是只是緊繃？',
      en: 'Strip away the storyline. Checking only your shoulders, breath, and jaw: is there an active emergency, or just tension?'
    },
    frame: { zh: '內感受覺察 / 身體掃描', en: 'Interoceptive Awareness' },
    source: { zh: '神經科學與正念減壓（MBSR）', en: 'Neuroscience & MBSR' },
    query: '"interoceptive awareness" stress regulation psychology'
  },
  {
    id: 'attribution-swap',
    category: 'detachment',
    prompt: {
      zh: '如果對方今天表現糟糕是因為情境壓力而不是針對你，你的整個故事會怎麼改寫？',
      en: 'If their poor reaction came from situational pressure rather than your worth, how does the story change?'
    },
    frame: { zh: '基本歸因謬誤', en: 'Fundamental Attribution Error' },
    source: { zh: 'Lee Ross, 1977', en: 'Lee Ross, 1977' },
    query: '"fundamental attribution error" Lee Ross'
  },
  {
    id: 'reappraisal-angle',
    category: 'detachment',
    prompt: {
      zh: '在同一組客觀事實下，一個不帶惡意的解釋會長什麼樣子？',
      en: 'Keeping every objective fact intact, what does a plausible explanation without malice look like?'
    },
    frame: { zh: '認知重評', en: 'Cognitive Reappraisal' },
    source: { zh: 'James Gross, 情緒調節模型', en: 'James Gross, emotion regulation model' },
    query: '"cognitive reappraisal" James Gross emotion regulation'
  },
  {
    id: 'impostor-ledger',
    category: 'detachment',
    prompt: {
      zh: '你正在害怕別人發現「你沒那麼厲害」，還是你剛踏進一個本來就需要邊學邊做的領域？',
      en: 'Are you hiding incompetence, or simply operating in territory that requires learning as you go?'
    },
    frame: { zh: '冒牌者現象檢驗', en: 'Impostor Phenomenon Check' },
    source: { zh: 'Pauline Clance & Suzanne Imes, 1978', en: 'Pauline Clance & Suzanne Imes, 1978' },
    query: '"impostor phenomenon" Clance Imes 1978'
  },
  {
    id: 'confirmation-flip',
    category: 'detachment',
    prompt: {
      zh: '今天有哪些微小的證據，其實與你當前的焦慮相反，只是被你直接滑掉了？',
      en: 'What small pieces of evidence today actually contradicted your anxious theory, and you scrolled right past them?'
    },
    frame: { zh: '確認偏誤', en: 'Confirmation Bias' },
    source: { zh: 'Peter Wason, 1960', en: 'Peter Wason, 1960' },
    query: '"confirmation bias" Peter Wason psychology'
  },
  {
    id: 'worst-case-concrete',
    category: 'detachment',
    prompt: {
      zh: '如果最糟的情況真的發生，接下來 72 小時你具體要打的兩通電話或做的兩件事是什麼？',
      en: 'If the worst case literally happened tomorrow, what are the two concrete phone calls or actions in the next 72 hours?'
    },
    frame: { zh: '去災難化 / 負面預演', en: 'Decatastrophizing / Premeditatio Malorum' },
    source: { zh: '塞內卡（Seneca）與認知行為治療', en: 'Seneca & CBT' },
    query: '"decatastrophizing" "premeditatio malorum" Stoicism CBT'
  },
  {
    id: 'identity-vs-role',
    category: 'detachment',
    prompt: {
      zh: '這一次搞砸的是一次嘗試、一個角色，還是你整個人生？',
      en: 'Did an attempt fail, did a role stumble, or did your entire identity actually break?'
    },
    frame: { zh: '自我概念複雜度', en: 'Self-Complexity Theory' },
    source: { zh: 'Patricia Linville, 1985', en: 'Patricia Linville, 1985' },
    query: '"self-complexity" Patricia Linville psychology'
  },
  {
    id: 'rumination-output',
    category: 'detachment',
    prompt: {
      zh: '把同一件事再重播半小時，會生出任何新的資訊，還是只會增加熟練的痛苦？',
      en: 'Will replaying this for another 30 minutes produce a single new fact, or just make the hurt better rehearsed?'
    },
    frame: { zh: '反芻思考辨識', en: 'Rumination vs. Problem-Solving' },
    source: { zh: 'Susan Nolen-Hoeksema, 1991', en: 'Susan Nolen-Hoeksema, 1991' },
    query: '"rumination" problem solving Nolen-Hoeksema'
  },
  {
    id: 'metacog-loop',
    category: 'detachment',
    prompt: {
      zh: '「我現在的腦袋覺得這件事無解」——把「無解」改成「目前想不到解」，語氣變了嗎？',
      en: 'Replace “there is no solution” with “I do not see a solution yet.” What changed in the sentence?'
    },
    frame: { zh: '後設認知監控', en: 'Metacognitive Monitoring' },
    source: { zh: 'John Flavell, 1979', en: 'John Flavell, 1979' },
    query: '"metacognition" John Flavell psychology'
  },
  {
    id: 'shame-vs-guilt',
    category: 'detachment',
    prompt: {
      zh: '你此刻在想的是「我做了件糟事」，還是「我就是個糟透的人」？',
      en: 'Is the sentence in your head “I did something wrong,” or “I am something wrong”?'
    },
    frame: { zh: '羞恥與罪惡感的區分', en: 'Guilt vs. Shame Distinction' },
    source: { zh: 'Helen Block Lewis, 1971；June Tangney', en: 'Helen Block Lewis, 1971; June Tangney' },
    query: '"shame vs guilt" Helen Block Lewis June Tangney'
  },
  {
    id: 'hungry-tired-check',
    category: 'detachment',
    prompt: {
      zh: '在得出任何重大結論前，你過去 24 小時睡了多久、喝了多少水、多久沒離開椅子？',
      en: 'Before signing off on any dramatic conclusion: how much sleep, water, and daylight did you get in the last 24 hours?'
    },
    frame: { zh: '決策疲勞 / 生理狀態歸因', en: 'Decision Fatigue / Affect-as-Information' },
    source: { zh: 'Norbert Schwarz & Gerald Clore, 1983', en: 'Norbert Schwarz & Gerald Clore, 1983' },
    query: '"affect as information" Schwarz Clore psychology'
  },
  {
    id: 'outsider-memo',
    category: 'detachment',
    prompt: {
      zh: '假如一位毫不認識你的顧問只看你的行事曆和帳單，他會怎麼描述你正在煩惱的事？',
      en: 'If an outsider who didn’t know you only saw your calendar and receipts, how would they describe this problem?'
    },
    frame: { zh: '心理距離 / 解釋水平理論', en: 'Construal Level Theory' },
    source: { zh: 'Nira Liberman & Yaacov Trope, 1998', en: 'Nira Liberman & Yaacov Trope, 1998' },
    query: '"construal level theory" Trope Liberman'
  },

  // --- 2. 決策焦慮 / Decision Anxiety (22) ---
  {
    id: 'ten-ten-ten',
    category: 'decision',
    prompt: {
      zh: '這個決定在 10 分鐘後、10 個月後、10 年後，分別會怎麼影響你的生活？',
      en: 'How will this decision look 10 minutes from now, 10 months from now, and 10 years from now?'
    },
    frame: { zh: '10-10-10 法則', en: '10-10-10 Rule' },
    source: { zh: 'Suzy Welch, 2009', en: 'Suzy Welch, 2009' },
    query: '"10-10-10 rule" Suzy Welch decision making'
  },
  {
    id: 'inversion-guarantee',
    category: 'decision',
    prompt: {
      zh: '如果你想保證這件事徹底失敗，接下來你只要堅持做哪三件蠢事？',
      en: 'If you wanted to guarantee this project fails completely, which three actions would get you there fastest?'
    },
    frame: { zh: '逆向思考', en: 'Inversion' },
    source: { zh: 'Carl Jacobi / Charlie Munger', en: 'Carl Jacobi / Charlie Munger' },
    query: '"inversion" mental model Charlie Munger Carl Jacobi'
  },
  {
    id: 'pre-mortem',
    category: 'decision',
    prompt: {
      zh: '假設一年後這個決定宣告慘敗——現在回頭寫驗屍報告，最可能寫著哪條死因？',
      en: 'Imagine it is one year later and this choice failed badly. What is the single most likely cause listed in the post-mortem?'
    },
    frame: { zh: '事前驗屍法', en: 'Pre-Mortem' },
    source: { zh: 'Gary Klein, 2007', en: 'Gary Klein, 2007' },
    query: '"premortem" Gary Klein HBR decision making'
  },
  {
    id: 'two-way-door',
    category: 'decision',
    prompt: {
      zh: '這扇門走進去之後真的鎖死回不來，還是其實花兩週就能退回原地？',
      en: 'Is this truly a one-way door you can never reverse, or a two-way door you could exit within two weeks?'
    },
    frame: { zh: '雙向門／單向門決策', en: 'Type 1 vs. Type 2 Decisions' },
    source: { zh: '可逆性決策框架（Two-Way Door）', en: 'Decision reversibility framework' },
    query: '"one-way door" "two-way door" Type 1 Type 2 decisions'
  },
  {
    id: 'zero-sunk-cost',
    category: 'decision',
    prompt: {
      zh: '如果今天才是第一天，你沒有投入過任何錢和時間，你還會選擇開始嗎？',
      en: 'If today were day one and you had already invested zero time or money, would you still choose to start?'
    },
    frame: { zh: '沉沒成本謬誤', en: 'Sunk Cost Fallacy' },
    source: { zh: 'Hal Arkes & Catherine Blumer, 1985', en: 'Hal Arkes & Catherine Blumer, 1985' },
    query: '"sunk cost fallacy" Arkes Blumer 1985'
  },
  {
    id: 'cost-of-no',
    category: 'decision',
    prompt: {
      zh: '如果答應這件事，它悄悄擠掉的「另一件沒時間做的事」是什麼？',
      en: 'If you say yes to this, what is the specific other thing that quietly gets pushed off your calendar?'
    },
    frame: { zh: '機會成本', en: 'Opportunity Cost' },
    source: { zh: '經濟學基礎概念', en: 'Foundational economics' },
    query: '"opportunity cost" decision making psychology'
  },
  {
    id: 'status-quo-cost',
    category: 'decision',
    prompt: {
      zh: '你現在拖著不做決定——「維持現狀」本身其實也是一張選票，它的代價是什麼？',
      en: 'Postponing the choice is still voting for the status quo. What exact bill are you paying to keep things as they are?'
    },
    frame: { zh: '現狀偏誤', en: 'Status Quo Bias' },
    source: { zh: 'William Samuelson & Richard Zeckhauser, 1988', en: 'William Samuelson & Richard Zeckhauser, 1988' },
    query: '"status quo bias" Samuelson Zeckhauser'
  },
  {
    id: 'tiny-experiment',
    category: 'decision',
    prompt: {
      zh: '不必賭上整個計畫——有沒有一個成本極低、三天內能跑完的小實驗先測一次？',
      en: 'Without betting the whole plan, what tiny low-cost experiment could test the riskiest assumption inside three days?'
    },
    frame: { zh: '最小可行實驗', en: 'Minimum Viable Experiment' },
    source: { zh: '精實驗證與探索性決策方法', en: 'Experimental decision-making' },
    query: '"minimum viable experiment" decision testing'
  },
  {
    id: 'satisfice-bar',
    category: 'decision',
    prompt: {
      zh: '你在找「最完美的那一個」，還是「已經足夠好、可以馬上結案」的選項？',
      en: 'Are you hunting for the theoretical maximum, or setting a clear “good enough” bar so you can close the loop?'
    },
    frame: { zh: '滿足原則', en: 'Satisficing vs. Maximizing' },
    source: { zh: 'Herbert Simon, 1956', en: 'Herbert Simon, 1956' },
    query: '"satisficing" Herbert Simon bounded rationality'
  },
  {
    id: 'second-order',
    category: 'decision',
    prompt: {
      zh: '這個選項的第一個效果很吸引人——「然後呢？」第二、第三個連鎖反應是什麼？',
      en: 'The immediate effect looks appealing — and then what? What are the second- and third-order consequences?'
    },
    frame: { zh: '二階思考', en: 'Second-Order Thinking' },
    source: { zh: '系統思考與 Howard Marks', en: 'Systems thinking / Howard Marks' },
    query: '"second-order thinking" mental model Howard Marks'
  },
  {
    id: 'loss-vs-gain',
    category: 'decision',
    prompt: {
      zh: '你拒絕的這個機會，是因為實際勝率不夠，還是「怕失去」的痛感放大了風險？',
      en: 'Are you saying no because the real odds are bad, or because potential loss feels twice as loud as equivalent gain?'
    },
    frame: { zh: '前景理論 / 損失厭惡', en: 'Loss Aversion / Prospect Theory' },
    source: { zh: 'Daniel Kahneman & Amos Tversky, 1979', en: 'Daniel Kahneman & Amos Tversky, 1979' },
    query: '"loss aversion" "prospect theory" Kahneman Tversky'
  },
  {
    id: 'vanishing-option',
    category: 'decision',
    prompt: {
      zh: '如果眼前的 A 和 B 同時在明天消失，你腦中浮現的第三個選項 C 是什麼？',
      en: 'If both Option A and Option B vanished tomorrow morning, what Option C would you invent immediately?'
    },
    frame: { zh: '消失選項測試', en: 'Vanishing Options Test' },
    source: { zh: 'Chip Heath & Dan Heath, 《Decisive》, 2013', en: 'Chip Heath & Dan Heath, Decisive, 2013' },
    query: '"vanishing options test" Heath brothers Decisive'
  },
  {
    id: 'replacement-test',
    category: 'decision',
    prompt: {
      zh: '假設今天剛換上來的繼任者接手你這個位置，他第一週會保留什麼、砍掉什麼？',
      en: 'If a brand-new replacement walked into your exact seat tomorrow, what would they keep and what would they cut in week one?'
    },
    frame: { zh: '旁觀者接手測試', en: 'Outsider Replacement Test' },
    source: { zh: 'Andy Grove / Intel 轉型決策典故', en: 'Andy Grove / decision reframing case' },
    query: '"Andy Grove" replacement test Intel decision'
  },
  {
    id: 'base-rate',
    category: 'decision',
    prompt: {
      zh: '先放下你的特殊感覺：過去跟這件事很像的 10 個案例裡，通常有幾個真正發生？',
      en: 'Set your special case aside: out of ten similar situations in general, how many actually turn out the way you expect?'
    },
    frame: { zh: '基準率 / 外部視角', en: 'Base Rate / Outside View' },
    source: { zh: 'Daniel Kahneman & Amos Tversky', en: 'Daniel Kahneman & Amos Tversky' },
    query: '"base rate neglect" "outside view" Kahneman'
  },
  {
    id: 'info-value',
    category: 'decision',
    prompt: {
      zh: '多查三天資料，具體要出現什麼答案才會真的翻轉你目前的決定？',
      en: 'If you research for three more days, what exact finding would actually reverse your decision?'
    },
    frame: { zh: '資訊價值評估', en: 'Value of Information (VOI)' },
    source: { zh: '決策分析理論（Howard, 1966）', en: 'Decision analysis (Ronald Howard, 1966)' },
    query: '"value of information" decision analysis'
  },
  {
    id: 'margin-safety',
    category: 'decision',
    prompt: {
      zh: '這個計畫如果同時遇到工期多一倍、預算少三成，它會直接斷裂還是還有緩衝？',
      en: 'If the timeline doubles and the margin shrinks by a third, does this plan snap or absorb the shock?'
    },
    frame: { zh: '安全邊際', en: 'Margin of Safety' },
    source: { zh: 'Benjamin Graham, 1949', en: 'Benjamin Graham, 1949' },
    query: '"margin of safety" Benjamin Graham mental model'
  },
  {
    id: 'regret-80',
    category: 'decision',
    prompt: {
      zh: '站在 80 歲回看今天，哪一種後悔比較可能久留：試了但沒成，還是連試都沒試？',
      en: 'Looking back from age 80, which regret stays sharper: trying and failing, or never testing the door?'
    },
    frame: { zh: '後悔最小化框架', en: 'Regret Minimization Framework' },
    source: { zh: '決策心理學 / 時間距離法', en: 'Regret psychology / decision framework' },
    query: '"regret minimization framework" decision making'
  },
  {
    id: 'one-decision-metric',
    category: 'decision',
    prompt: {
      zh: '如果這次只能保住一個指標（錢、時間、自由、關係、學習），你真正排第一的是哪個？',
      en: 'If you can optimize for only one variable this round — money, time, autonomy, trust, or learning — which one actually ranks first?'
    },
    frame: { zh: '權衡取捨排序', en: 'Trade-Off Explicit Ranking' },
    source: { zh: '多準則決策分析（MCDA）', en: 'Multi-Criteria Decision Analysis' },
    query: '"multi-criteria decision analysis" trade-offs'
  },
  {
    id: 'anchor-check',
    category: 'decision',
    prompt: {
      zh: '這個讓你念念不忘的數字或條件，是因為它合理，還是因為它剛好是第一個跳出來的？',
      en: 'Are you anchored on that number or option because it is fair, or simply because it was mentioned first?'
    },
    frame: { zh: '錨定效應', en: 'Anchoring Bias' },
    source: { zh: 'Amos Tversky & Daniel Kahneman, 1974', en: 'Amos Tversky & Daniel Kahneman, 1974' },
    query: '"anchoring bias" Tversky Kahneman 1974'
  },
  {
    id: 'hidden-criteria',
    category: 'decision',
    prompt: {
      zh: '如果你此刻完全不用向任何人交代理由，你的直覺會把哪個選項放到桌上？',
      en: 'If you never had to explain or justify this choice to another person, which option would you quietly put on the table?'
    },
    frame: { zh: '社會期許偏誤檢驗', en: 'Social Desirability Check' },
    source: { zh: '社會心理學概念', en: 'Social psychology concept' },
    query: '"social desirability bias" decision making'
  },
  {
    id: 'asymmetric-bet',
    category: 'decision',
    prompt: {
      zh: '這次失敗最多只損到什麼邊界，成功卻可能打開多大空間？',
      en: 'What is the capped downside if this goes wrong, compared with the open upside if it works?'
    },
    frame: { zh: '不對稱報酬 / 槓鈴策略', en: 'Asymmetric Payoff / Barbell Strategy' },
    source: { zh: 'Nassim Nicholas Taleb', en: 'Nassim Nicholas Taleb' },
    query: '"barbell strategy" asymmetric payoff Taleb'
  },
  {
    id: 'decide-by-noon',
    category: 'decision',
    prompt: {
      zh: '這件事的風險規模，配得上你已經給它的思考時數嗎？',
      en: 'Does the actual size of the risk justify the hours of thinking you have already spent on it?'
    },
    frame: { zh: '貝氏／決策預算比例', en: 'Proportional Decision Effort' },
    source: { zh: '有限理性與決策衛生原則', en: 'Bounded rationality / decision hygiene' },
    query: '"bounded rationality" decision hygiene proportional effort'
  },

  // --- 3. 關係邊界 / Relationship Boundaries (22) ---
  {
    id: 'whose-task',
    category: 'boundary',
    prompt: {
      zh: '這個決定最後的後果由誰承擔？你現在正在煩的，是你的課題還是對方的？',
      en: 'Who ultimately carries the consequence of this choice — and are you worrying about your task or theirs?'
    },
    frame: { zh: '課題分離', en: 'Separation of Tasks' },
    source: { zh: '阿德勒心理學（Adlerian Psychology）', en: 'Adlerian psychology' },
    query: '"separation of tasks" Adlerian psychology'
  },
  {
    id: 'request-vs-demand',
    category: 'boundary',
    prompt: {
      zh: '如果對方說「不」，你會接受他的拒絕，還是認定他不愛或不在乎你？',
      en: 'If the other person says no, can you accept it — or would it immediately turn into proof they don’t care?'
    },
    frame: { zh: '請求與要求的區分', en: 'Request vs. Demand (NVC)' },
    source: { zh: 'Marshall Rosenberg, 非暴力溝通', en: 'Marshall Rosenberg, Nonviolent Communication' },
    query: '"request vs demand" nonviolent communication Rosenberg'
  },
  {
    id: 'observation-vs-eval',
    category: 'boundary',
    prompt: {
      zh: '你準備開口說的那句指控，把「他總是」和形容詞拿掉後，只剩哪一件具體行為？',
      en: 'Strip “always,” “never,” and judgment words from your complaint. What single observable behavior is left?'
    },
    frame: { zh: '觀察與評論分離', en: 'Observation vs. Evaluation' },
    source: { zh: 'Marshall Rosenberg, 非暴力溝通', en: 'Marshall Rosenberg, Nonviolent Communication' },
    query: '"observation vs evaluation" NVC Rosenberg'
  },
  {
    id: 'mind-reading',
    category: 'boundary',
    prompt: {
      zh: '對方真的說過「他對你不滿」，還是他回訊息少兩個字而你幫他寫完了劇本？',
      en: 'Did they actually say they were upset with you, or did you script the rest from a shorter text reply?'
    },
    frame: { zh: '讀心術偏誤', en: 'Mind Reading Distortion' },
    source: { zh: 'Aaron Beck / 認知行為治療', en: 'Aaron Beck / CBT' },
    query: '"mind reading" cognitive distortion CBT'
  },
  {
    id: 'drama-triangle',
    category: 'boundary',
    prompt: {
      zh: '在這場拉扯裡，你剛才扮演的是「拯救者」、「迫害者」，還是「受害者」？',
      en: 'In this recurring conflict, which seat did you just step into: rescuer, persecutor, or victim?'
    },
    frame: { zh: '卡普曼戲劇三角', en: 'Karpman Drama Triangle' },
    source: { zh: 'Stephen Karpman, 1968', en: 'Stephen Karpman, 1968' },
    query: '"Karpman drama triangle" psychology'
  },
  {
    id: 'emotional-contagion',
    category: 'boundary',
    prompt: {
      zh: '房間裡突然變沉的這股情緒，是你自己的，還是你剛替別人扛起來的？',
      en: 'The heavy mood sitting in your chest right now — did it start inside you, or did you absorb it from someone else?'
    },
    frame: { zh: '情緒感染覺察', en: 'Emotional Contagion Check' },
    source: { zh: 'Elaine Hatfield et al., 1993', en: 'Elaine Hatfield et al., 1993' },
    query: '"emotional contagion" Elaine Hatfield psychology'
  },
  {
    id: 'unspoken-contract',
    category: 'boundary',
    prompt: {
      zh: '你生氣是因為對方打破了雙方講好的約定，還是他沒猜中你心裡沒簽過的合約？',
      en: 'Did they break an agreement you both made aloud, or an unspoken contract only you knew about?'
    },
    frame: { zh: '隱性契約檢驗', en: 'Covert Contracts' },
    source: { zh: '人際溝通與界線心理學', en: 'Relational psychology / boundary work' },
    query: '"covert contract" interpersonal boundaries psychology'
  },
  {
    id: 'empathy-vs-absorption',
    category: 'boundary',
    prompt: {
      zh: '陪伴對方走一段路，是否代表你必須把他的天氣搬進自己的屋子裡？',
      en: 'Does standing beside someone require moving their storm indoors as your own weather?'
    },
    frame: { zh: '自我分化', en: 'Differentiation of Self' },
    source: { zh: 'Murray Bowen, 家庭系統理論', en: 'Murray Bowen, Family Systems Theory' },
    query: '"differentiation of self" Murray Bowen'
  },
  {
    id: 'resentment-signal',
    category: 'boundary',
    prompt: {
      zh: '你最近哪一次答應得很痛快，事後卻偷偷冒出一點怨氣？那裡缺了哪條邊界？',
      en: 'Where did you say yes quickly and feel quiet resentment afterward? What missing boundary lived inside that yes?'
    },
    frame: { zh: '怨氣作為邊界訊號', en: 'Resentment as Boundary Signal' },
    source: { zh: '臨床邊界與自我主張訓練', en: 'Assertiveness & boundary practice' },
    query: '"assertiveness training" resentment boundaries psychology'
  },
  {
    id: 'fixing-vs-listening',
    category: 'boundary',
    prompt: {
      zh: '此刻對方要的是你遞一把扳手解決問題，還是只是需要你安靜坐兩分鐘？',
      en: 'Right now, did they ask you for a wrench to fix it, or just two quiet minutes of being heard?'
    },
    frame: { zh: '主動傾聽與問題解決切換', en: 'Active Listening vs. Fixing Reflex' },
    source: { zh: 'Carl Rogers, 當事人中心取向', en: 'Carl Rogers, person-centered approach' },
    query: '"active listening" Carl Rogers person-centered'
  },
  {
    id: 'fawn-check',
    category: 'boundary',
    prompt: {
      zh: '你立刻道歉或妥協，是真的覺得自己有錯，還是只想趕快把現場的緊張按掉？',
      en: 'Did you apologize immediately because you see a real fault, or just to turn off the discomfort in the room?'
    },
    frame: { zh: '討好反應覺察', en: 'Fawn Response Check' },
    source: { zh: '壓力與依附適應反應框架', en: 'Stress & attachment response model' },
    query: '"fawn response" stress psychology'
  },
  {
    id: 'pattern-vs-episode',
    category: 'boundary',
    prompt: {
      zh: '這次衝突是一個偶然的爛日子，還是過去六個月已經反覆上演了第五遍？',
      en: 'Is this conflict one rough afternoon, or the fifth rerun of the exact same script in six months?'
    },
    frame: { zh: '互動模式辨識', en: 'Behavioral Pattern Recognition' },
    source: { zh: 'John Gottman, 伴侶與衝突研究', en: 'John Gottman, conflict research' },
    query: '"perpetual problems" John Gottman conflict'
  },
  {
    id: 'repair-willingness',
    category: 'boundary',
    prompt: {
      zh: '爭執過後，你們兩個人都有意願修補裂痕，還是只有一個人在單方面收拾殘局？',
      en: 'After friction, are both sides making repair attempts, or is only one person sweeping up?'
    },
    frame: { zh: '修復嘗試', en: 'Repair Attempts' },
    source: { zh: 'John Gottman, 1994', en: 'John Gottman, 1994' },
    query: '"repair attempts" John Gottman relationship'
  },
  {
    id: 'projection-mirror',
    category: 'boundary',
    prompt: {
      zh: '他身上最讓你火大的那一點，如果反過來問：它像不像你平常不准自己做的事？',
      en: 'The trait that irritates you most in them — does it resemble something you strictly forbid in yourself?'
    },
    frame: { zh: '心理投射', en: 'Psychological Projection' },
    source: { zh: '精神分析／心理動力學概念', en: 'Psychodynamic psychology' },
    query: '"psychological projection" Freud Jung'
  },
  {
    id: 'curiosity-sentence',
    category: 'boundary',
    prompt: {
      zh: '在反駁對方之前，你能不能先說出「你是擔心⋯⋯」且對方聽完會點頭？',
      en: 'Before rebutting, could you state what they are protecting in one sentence that would make them nod?'
    },
    frame: { zh: '善意詮釋原則', en: 'Principle of Charity / Steelmanning' },
    source: { zh: '哲學與理性辯論方法', en: 'Philosophy / argumentation' },
    query: '"principle of charity" "steelmanning" debate'
  },
  {
    id: 'silence-value',
    category: 'boundary',
    prompt: {
      zh: '這則讓你氣炸的訊息，如果明天早上九點再回，世界真的會少掉什麼嗎？',
      en: 'If you answered that infuriating message at 9 a.m. tomorrow instead of right now, what would actually break?'
    },
    frame: { zh: '反應延遲 / 情緒冷卻期', en: 'Response Latency / Reframing Pause' },
    source: { zh: '情緒調節與溝通心理學', en: 'Emotion regulation psychology' },
    query: '"flooding" conflict pause Gottman psychology'
  },
  {
    id: 'need-behind-no',
    category: 'boundary',
    prompt: {
      zh: '拒絕這個要求時，你其實是在拒絕「這個人」，還是在保護你明天的工作或體力？',
      en: 'When you decline this ask, are you rejecting the person — or simply protecting tomorrow’s capacity?'
    },
    frame: { zh: '肯定式自我主張', en: 'Assertive Communication' },
    source: { zh: '行為心理學／自我主張訓練', en: 'Behavioral psychology / assertiveness' },
    query: '"assertive communication" saying no psychology'
  },
  {
    id: 'need-behind-anger',
    category: 'boundary',
    prompt: {
      zh: '這份憤怒底下藏著的是「被忽略」、「不公平」，還是單純覺得「失控了」？',
      en: 'Sitting one inch underneath this anger: is it unfairness, feeling unseen, or feeling out of control?'
    },
    frame: { zh: '次級情緒覺察', en: 'Primary vs. Secondary Emotions' },
    source: { zh: '情緒焦點治療（EFT）, Leslie Greenberg', en: 'Emotion-Focused Therapy (EFT), Leslie Greenberg' },
    query: '"primary vs secondary emotions" Leslie Greenberg EFT'
  },
  {
    id: 'overfunctioning',
    category: 'boundary',
    prompt: {
      zh: '如果你連續兩週不主動補位，對方真的會跌倒，還是其實會自己長出解法？',
      en: 'If you stopped quietly filling the gap for two weeks, would they truly collapse — or finally learn to handle it?'
    },
    frame: { zh: '過度運作／低度運作循環', en: 'Overfunctioning–Underfunctioning' },
    source: { zh: 'Bowen 系統理論延伸概念', en: 'Bowen systems theory' },
    query: '"overfunctioning underfunctioning" Bowen family systems'
  },
  {
    id: 'clarity-kind',
    category: 'boundary',
    prompt: {
      zh: '為了怕場面尷尬而講得含糊不清，究竟是體貼，還是把更痛的誤會延後到下個月？',
      en: 'Is softening a hard truth until it gets blurry really kindness, or just deferring a sharper conflict until next month?'
    },
    frame: { zh: '直接溝通與清晰回饋', en: 'Radical Clarity / Direct Feedback' },
    source: { zh: '組織心理學與溝通研究', en: 'Organizational & communication psychology' },
    query: '"clear is kind" direct communication feedback psychology'
  },
  {
    id: 'history-vs-today',
    category: 'boundary',
    prompt: {
      zh: '你此刻爆發的力道，有幾成是給眼前的這句話，有幾成是給三年前的另一個人？',
      en: 'Of the intensity you feel right now, how much belongs to this moment — and how much belongs to an old room from years ago?'
    },
    frame: { zh: '移情覺察', en: 'Transference Check' },
    source: { zh: '心理動力學核心概念', en: 'Psychodynamic psychology' },
    query: '"transference" psychodynamic psychology meaning'
  },
  {
    id: 'trust-battery',
    category: 'boundary',
    prompt: {
      zh: '把對方說過的話全部遮起來，只看他過去半年的具體行動，這段關係呈現什麼曲線？',
      en: 'Mute every promise and look only at six months of actions. Is trust quietly rising, flat, or draining?'
    },
    frame: { zh: '行為證據評估', en: 'Behavioral Evidence Evaluation' },
    source: { zh: '人際信任與歸因心理學', en: 'Interpersonal trust research' },
    query: '"interpersonal trust" behavior consistency psychology'
  },

  // --- 4. 創作卡關 / Creative Block (22) ---
  {
    id: 'ugly-draft',
    category: 'creative',
    prompt: {
      zh: '如果接下來這 15 分鐘你的目標就是做出「一版明顯很難看的垃圾草稿」，你會先畫下哪一筆？',
      en: 'If your only goal for the next 15 minutes were to produce an obviously bad draft, what mark would you put down first?'
    },
    frame: { zh: '低門檻初稿原則', en: 'Minimum Viable / Ugly First Draft' },
    source: { zh: '寫作與設計迭代實務', en: 'Iterative writing & design practice' },
    query: '"first draft" perfectionism writer\'s block psychology'
  },
  {
    id: 'add-constraint',
    category: 'creative',
    prompt: {
      zh: '如果強迫自己少掉一半時間、一半篇幅或只用一種材料，這個題目反而會怎麼變清楚？',
      en: 'If you cut the time, length, or tools in half right now, what suddenly becomes sharper?'
    },
    frame: { zh: '限制激發創意', en: 'Creative Constraints' },
    source: { zh: 'Patricia Stokes, 2006', en: 'Patricia Stokes, 2006' },
    query: '"creative constraints" Patricia Stokes psychology'
  },
  {
    id: 'via-negativa',
    category: 'creative',
    prompt: {
      zh: '不要再問「還能加什麼」——如果一定要刪掉三樣東西，最該先砍哪三樣？',
      en: 'Stop asking what to add. If you had to remove three elements today, which three go first?'
    },
    frame: { zh: '減法思維', en: 'Via Negativa / Subtraction Bias' },
    source: { zh: 'Gabrielle Adams et al., Nature, 2021', en: 'Gabrielle Adams et al., Nature, 2021' },
    query: '"subtraction neglect" Nature 2021 Adams'
  },
  {
    id: 'first-principles',
    category: 'creative',
    prompt: {
      zh: '拿掉所有「別人平常都是這樣做的」之後，這個問題真正無法違背的基本事實只剩什麼？',
      en: 'Strip away every “this is how it’s usually done.” What irreducible facts are actually left?'
    },
    frame: { zh: '第一性原理', en: 'First-Principles Thinking' },
    source: { zh: '亞里斯多德（Aristotle）', en: 'Aristotle' },
    query: '"first principles thinking" Aristotle reasoning'
  },
  {
    id: 'feynman-child',
    category: 'creative',
    prompt: {
      zh: '你卡住的那個概念，如果規定不能用任何術語、只能用兩句家常話講清楚，會卡在哪個詞？',
      en: 'Try explaining the stuck idea aloud using zero jargon in two everyday sentences. Where exactly does your voice trip?'
    },
    frame: { zh: '費曼技巧', en: 'Feynman Technique' },
    source: { zh: 'Richard Feynman 學習法', en: 'Richard Feynman learning method' },
    query: '"Feynman technique" learning explanation'
  },
  {
    id: 'scamper-reverse',
    category: 'creative',
    prompt: {
      zh: '如果把這個作品的開頭和結尾對調、或者主角與配角互換，會冒出什麼奇怪的可能？',
      en: 'What appears if you swap the beginning and the ending — or put the background element center stage?'
    },
    frame: { zh: 'SCAMPER 奔馳法（重組／逆轉）', en: 'SCAMPER (Rearrange / Reverse)' },
    source: { zh: 'Bob Eberle, 1971（源自 Alex Osborn）', en: 'Bob Eberle, 1971 (after Alex Osborn)' },
    query: '"SCAMPER" Bob Eberle creative thinking'
  },
  {
    id: 'oblique-center',
    category: 'creative',
    prompt: {
      zh: '你正在拼命避開的那個不完美或漏洞，如果乾脆把它擺到正中央呢？',
      en: 'The flaw you are working hardest to hide — what happens if you place it squarely at the center?'
    },
    frame: { zh: '斜向策略', en: 'Oblique Strategies' },
    source: { zh: 'Brian Eno & Peter Schmidt, 1975', en: 'Brian Eno & Peter Schmidt, 1975' },
    query: '"Oblique Strategies" Brian Eno Peter Schmidt'
  },
  {
    id: 'reverse-brainstorm',
    category: 'creative',
    prompt: {
      zh: '這個作品最讓人看三秒就想關掉的做法是什麼？把每一條反過來讀一遍。',
      en: 'List three ways to make someone close this within three seconds. Now invert every single item on the list.'
    },
    frame: { zh: '反向腦力激盪', en: 'Reverse Brainstorming' },
    source: { zh: '創意思考與問題解決技術', en: 'Creative problem-solving method' },
    query: '"reverse brainstorming" creative problem solving'
  },
  {
    id: 'functional-fixedness',
    category: 'creative',
    prompt: {
      zh: '如果這個工具或頁面完全不是拿來做原本用途的，外星人撿到它會怎麼用？',
      en: 'Forget its label. If someone who had never seen this category picked it up, what would they do with it?'
    },
    frame: { zh: '打破功能固著', en: 'Overcoming Functional Fixedness' },
    source: { zh: 'Karl Duncker, 1945', en: 'Karl Duncker, 1945' },
    query: '"functional fixedness" Karl Duncker 1945'
  },
  {
    id: 'analogical-transfer',
    category: 'creative',
    prompt: {
      zh: '「一個完全不同領域」（比如廚房、建築、交響樂團）遇到同樣的難題時，都怎麼收尾？',
      en: 'How would a completely different field — a kitchen line, a bridge engineer, or a string quartet — solve this exact bottleneck?'
    },
    frame: { zh: '類比遷移', en: 'Analogical Thinking' },
    source: { zh: '認知科學類比推理（Dedre Gentner）', en: 'Cognitive science (Dedre Gentner)' },
    query: '"analogical reasoning" creativity Dedre Gentner'
  },
  {
    id: 'small-unit',
    category: 'creative',
    prompt: {
      zh: '先別管整部作品：明天中午前，哪一個「能獨立成立的最小切片」是你做得完的？',
      en: 'Forget the whole piece. What is the smallest self-contained slice that works on its own and fits before noon?'
    },
    frame: { zh: '問題拆解 / 子目標法', en: 'Subgoal Decomposition' },
    source: { zh: '問題解決心理學（Newell & Simon）', en: 'Problem-solving theory (Newell & Simon)' },
    query: '"subgoal decomposition" problem solving psychology'
  },
  {
    id: 'reader-one',
    category: 'creative',
    prompt: {
      zh: '拿掉「大眾」這個模糊集合，只想像唯一一個具體的人——他此刻正為什麼卡住？',
      en: 'Erase “the audience.” Picture one specific real person — what exact snag are they staring at right now?'
    },
    frame: { zh: '具體對象視角（視角轉換）', en: 'Perspective-Taking / Specific Audience' },
    source: { zh: '設計思考與傳播心理學', en: 'Design thinking & communication' },
    query: '"perspective taking" creativity design empathy'
  },
  {
    id: 'incubation-walk',
    category: 'creative',
    prompt: {
      zh: '你已經盯著同一個空白螢幕超過 40 分鐘了——換個環境走 10 分鐘，讓背景運算接手嗎？',
      en: 'You have stared at the same blank canvas for 40 minutes. What happens if you leave it alone for a 10-minute walk?'
    },
    frame: { zh: '醞釀效應', en: 'Incubation Effect' },
    source: { zh: 'Graham Wallas, 1926（創造力四階段）', en: 'Graham Wallas, 1926' },
    query: '"incubation effect" creativity Graham Wallas'
  },
  {
    id: 'lateral-entry',
    category: 'creative',
    prompt: {
      zh: '假如你必須從第 7 個步驟而不是第 1 個步驟開始動工，那一步會是什麼？',
      en: 'If you were banned from starting at step one and had to begin at step seven, what would step seven be?'
    },
    frame: { zh: '水平思考', en: 'Lateral Thinking' },
    source: { zh: 'Edward de Bono, 1967', en: 'Edward de Bono, 1967' },
    query: '"lateral thinking" Edward de Bono'
  },
  {
    id: 'random-stimulus',
    category: 'creative',
    prompt: {
      zh: '隨機挑桌上距離你最近的一件器物，它的哪一個結構原則能借給現在卡住的設計？',
      en: 'Pick the nearest ordinary object on your desk. Which single structural trait could you borrow for this problem?'
    },
    frame: { zh: '隨機刺激輸入法', en: 'Random Entry / Provocation' },
    source: { zh: 'Edward de Bono, 水平思考工具', en: 'Edward de Bono, lateral thinking' },
    query: '"random entry" lateral thinking de Bono'
  },
  {
    id: 'taste-gap',
    category: 'creative',
    prompt: {
      zh: '你覺得這版做得很爛，是因為你沒能力，還是你的「審美眼光」剛好已經跑在手速前面？',
      en: 'Is this draft genuinely hopeless, or is your taste simply outrunning your current hands?'
    },
    frame: { zh: '創作落差（能力與鑑賞非同步）', en: 'Taste–Skill Gap' },
    source: { zh: '創作心理學與精熟曲線觀察', en: 'Mastery & creative psychology' },
    query: '"taste gap" creative process mastery'
  },
  {
    id: 'what-stays-quiet',
    category: 'creative',
    prompt: {
      zh: '這個頁面或段落裡，有多少東西是因為「不放好像怪怪的」才留在那裡的？',
      en: 'How many elements on this page exist solely because it felt nervous to leave the space blank?'
    },
    frame: { zh: '負空間 / 留白原則', en: 'Negative Space / Cognitive Load' },
    source: { zh: 'John Sweller, 認知負荷理論, 1988', en: 'John Sweller, Cognitive Load Theory, 1988' },
    query: '"cognitive load theory" John Sweller minimalism'
  },
  {
    id: 'question-behind-brief',
    category: 'creative',
    prompt: {
      zh: '你解不出這個題目，有沒有可能因為一開始就問錯了問題？重新寫出真正的題目。',
      en: 'Could you be stuck simply because the brief framed the wrong problem? Rewrite the problem in one sharper line.'
    },
    frame: { zh: '問題重構', en: 'Problem Reframing' },
    source: { zh: 'Donald Schön, 反思實踐, 1983', en: 'Donald Schön, The Reflective Practitioner, 1983' },
    query: '"problem framing" Donald Schon reflective practitioner'
  },
  {
    id: 'separate-modes',
    category: 'creative',
    prompt: {
      zh: '你是在同一分鐘裡同時踩油門（創作）又踩煞車（評審）嗎？',
      en: 'Are you pressing the gas pedal (generating) and the brake pedal (judging) during the exact same minute?'
    },
    frame: { zh: '發散與收斂分離', en: 'Divergent vs. Convergent Thinking' },
    source: { zh: 'J. P. Guilford, 1956', en: 'J. P. Guilford, 1956' },
    query: '"divergent and convergent thinking" Guilford'
  },
  {
    id: 'prototype-question',
    category: 'creative',
    prompt: {
      zh: '你做的這份草稿，究竟想回答哪一個「只有拿去測才知道」的問題？',
      en: 'Which exact question can this prototype answer that thinking alone never will?'
    },
    frame: { zh: '原型思考', en: 'Prototyping to Think' },
    source: { zh: '設計思考與工程原型法', en: 'Design thinking & iterative prototyping' },
    query: '"rapid prototyping" design thinking learn'
  },
  {
    id: 'opposite-emotion',
    category: 'creative',
    prompt: {
      zh: '如果你此刻不打算把這件作品做得「宏大或深沉」，改成做得「俐落又好笑」，長什麼樣？',
      en: 'Instead of trying to make it profound, what would it look like if it only had to be crisp and slightly playful?'
    },
    frame: { zh: '預設假設翻轉', en: 'Assumption Reversal' },
    source: { zh: '創意思考與戲劇重構技術', en: 'Creative assumption reversal' },
    query: '"assumption reversal" creative problem solving'
  },
  {
    id: 'ship-at-80',
    category: 'creative',
    prompt: {
      zh: '你還在打磨的那最後 5%，使用者或讀者真的看得出來，還是只是你在拖延公開？',
      en: 'Will the person on the other side actually notice the final 5% you are polishing — or is polishing delaying release?'
    },
    frame: { zh: '帕累托法則 / 收益遞減', en: 'Diminishing Returns / Pareto Principle' },
    source: { zh: 'Vilfredo Pareto / 經濟學邊際效益', en: 'Economics / marginal utility' },
    query: '"diminishing returns" "Pareto principle" perfectionism'
  },

  // --- 5. 時間視角 / Time Perspective (22) ---
  {
    id: 'five-year-echo',
    category: 'time',
    prompt: {
      zh: '五年後的某個平常週二下午，你還會記得今天讓你睡不著的這個細節嗎？',
      en: 'On an ordinary Tuesday afternoon five years from now, will you even remember the detail keeping you awake tonight?'
    },
    frame: { zh: '時間距離 / 時間視角理論', en: 'Temporal Distancing / Time Perspective' },
    source: { zh: 'Philip Zimbardo & John Boyd, 1999', en: 'Philip Zimbardo & John Boyd, 1999' },
    query: '"time perspective theory" Zimbardo Boyd'
  },
  {
    id: 'eisenhower-grid',
    category: 'time',
    prompt: {
      zh: '此刻催你最急的這件事，如果拿掉紅點與提示音，它還算「重要」嗎？',
      en: 'Remove the red badge and notification chime from what feels urgent right now. Is it still important?'
    },
    frame: { zh: '艾森豪矩陣', en: 'Eisenhower Matrix' },
    source: { zh: 'Dwight D. Eisenhower / 優先排序框架', en: 'Eisenhower prioritization principle' },
    query: '"Eisenhower matrix" urgent vs important'
  },
  {
    id: 'parkinson-box',
    category: 'time',
    prompt: {
      zh: '這件事真的需要一整週，還是因為你給了它一整週它才膨脹成一整週？',
      en: 'Does this task honestly require a full week, or did it expand to fill the week you handed it?'
    },
    frame: { zh: '帕金森定律', en: 'Parkinson’s Law' },
    source: { zh: 'C. Northcote Parkinson, 1955', en: 'C. Northcote Parkinson, 1955' },
    query: '"Parkinson\'s law" 1955 time management'
  },
  {
    id: 'planning-fallacy',
    category: 'time',
    prompt: {
      zh: '撇開理想劇本，上三次做類似規模的事，你實際花了原本預估時間的幾倍？',
      en: 'Forget the best-case estimate. On the last three tasks of this size, how many times longer did it actually take?'
    },
    frame: { zh: '規劃謬誤', en: 'Planning Fallacy' },
    source: { zh: 'Daniel Kahneman & Amos Tversky, 1979', en: 'Daniel Kahneman & Amos Tversky, 1979' },
    query: '"planning fallacy" Kahneman Tversky'
  },
  {
    id: 'future-self-bill',
    category: 'time',
    prompt: {
      zh: '你現在省下來的那 10 分鐘舒適，是叫誰來替你付帳？三個月後的自己嗎？',
      en: 'Who gets billed for the ten minutes of comfort you are borrowing right now — the you three months from today?'
    },
    frame: { zh: '未來自我連續性', en: 'Future Self-Continuity' },
    source: { zh: 'Hal Hershfield, 2011', en: 'Hal Hershfield, 2011' },
    query: '"future self-continuity" Hal Hershfield psychology'
  },
  {
    id: 'present-bias-swap',
    category: 'time',
    prompt: {
      zh: '把你今天拖延的事直接排進「明年今天」——如果明年也不想做，幹嘛假裝它還在清單上？',
      en: 'If you wouldn’t want to do this postponed task a year from today either, why keep renting space to it on your list?'
    },
    frame: { zh: '現在偏誤檢驗', en: 'Present Bias / Hyperbolic Discounting' },
    source: { zh: '行為經濟學（George Ainslie / David Laibson）', en: 'Behavioral economics (Ainslie / Laibson)' },
    query: '"hyperbolic discounting" "present bias" behavioral economics'
  },
  {
    id: 'hedonic-fade',
    category: 'time',
    prompt: {
      zh: '你現在非常害怕失去（或渴望買到）的那樣東西，三個月後會變成空氣一樣的日常背景嗎？',
      en: 'The thing you crave winning or dread losing — in 90 days, will it still dominate your mood or fade into background?'
    },
    frame: { zh: '享樂適應 / 衝擊偏誤', en: 'Impact Bias / Hedonic Adaptation' },
    source: { zh: 'Daniel Gilbert & Timothy Wilson', en: 'Daniel Gilbert & Timothy Wilson' },
    query: '"impact bias" affective forecasting Gilbert Wilson'
  },
  {
    id: 'memento-cut',
    category: 'time',
    prompt: {
      zh: '假如今年只剩下最後 90 天能投入創作與見人，清單上哪些「禮貌性忙碌」會立刻劃掉？',
      en: 'If only 90 days remained in this year, which “polite obligations” would drop off your calendar tonight?'
    },
    frame: { zh: '終點視角 / 向死而生', en: 'Memento Mori' },
    source: { zh: '斯多葛哲學（Seneca / Marcus Aurelius）', en: 'Stoic philosophy (Seneca / Marcus Aurelius)' },
    query: '"memento mori" Stoicism Seneca time'
  },
  {
    id: 'peak-end-hour',
    category: 'time',
    prompt: {
      zh: '今天不用 100 分完美；哪一個 15 分鐘的小結尾，能讓你在回想今天時覺得「有收斂」？',
      en: 'Today doesn’t need to be spotless. What single 15-minute ending would make this day feel cleanly closed?'
    },
    frame: { zh: '峰終定律', en: 'Peak–End Rule' },
    source: { zh: 'Daniel Kahneman et al., 1993', en: 'Daniel Kahneman et al., 1993' },
    query: '"peak-end rule" Kahneman psychology'
  },
  {
    id: 'compound-daily',
    category: 'time',
    prompt: {
      zh: '你現在每天重複的那個不起眼小習慣，如果連續自動乘上 365 次，會把你送到哪裡？',
      en: 'Multiply today’s unremarkable little habit by 365 quiet repetitions. Where exactly does it drop you off?'
    },
    frame: { zh: '複利效應 / 習慣軌跡', en: 'Compounding Effect' },
    source: { zh: '行為習慣與數學指數增長原理', en: 'Habit research & compounding principle' },
    query: '"compounding" habits behavioral psychology'
  },
  {
    id: 'lindy-filter',
    category: 'time',
    prompt: {
      zh: '你今天花兩小時追蹤的這則消息，十年前有人在乎嗎？十年後還有人記得嗎？',
      en: 'Did the news absorbing two hours of your attention matter ten years ago — and will anyone care ten years from now?'
    },
    frame: { zh: '林迪效應', en: 'Lindy Effect' },
    source: { zh: 'Albert Goldman / Benoit Mandelbrot / Nassim Taleb', en: 'Mandelbrot / Taleb' },
    query: '"Lindy effect" time filter attention'
  },
  {
    id: 'season-label',
    category: 'time',
    prompt: {
      zh: '此刻是人生該「衝刺播種」的季節，還是本來就該「修剪休耕」的季節？',
      en: 'Are you trying to force harvest output in what is structurally a winter season of pruning and rest?'
    },
    frame: { zh: '週期與階段思考', en: 'Cyclical / Seasonal Thinking' },
    source: { zh: '生態週期與節奏心理學', en: 'Ultradian & seasonal pacing concepts' },
    query: '"seasonal thinking" burnout pacing psychology'
  },
  {
    id: 'zeigarnik-close',
    category: 'time',
    prompt: {
      zh: '腦袋一直轉不停，是因為事情真的龐大，還是有兩件五分鐘的「未關閉分頁」還沒寫下來？',
      en: 'Is the mental noise truly huge, or are three five-minute open loops just hogging your working memory?'
    },
    frame: { zh: '蔡加尼克效應', en: 'Zeigarnik Effect' },
    source: { zh: 'Bluma Zeigarnik, 1927', en: 'Bluma Zeigarnik, 1927' },
    query: '"Zeigarnik effect" open loops working memory'
  },
  {
    id: 'attention-rent',
    category: 'time',
    prompt: {
      zh: '這件事到底值得佔用你未來兩週腦海裡的「多少坪」？',
      en: 'How many square feet of mental rent inside your head does this problem actually deserve over the next two weeks?'
    },
    frame: { zh: '注意力預算 / 有限理性', en: 'Attention Economy / Cognitive Budget' },
    source: { zh: 'Herbert Simon, 1971（注意力稀缺）', en: 'Herbert Simon, 1971' },
    query: '"Herbert Simon" attention economy scarcity'
  },
  {
    id: 'retro-past-self',
    category: 'time',
    prompt: {
      zh: '回頭看一年前的自己，那時以為會徹底垮台的那件事，最後實際是怎麼收場的？',
      en: 'Think back one year to the crisis you swore would ruin everything. How did it actually end?'
    },
    frame: { zh: '後設記憶校準 / 經驗回溯', en: 'Calibration via Past Forecast' },
    source: { zh: '判斷校準與認知行為記錄法', en: 'Forecast calibration / CBT log' },
    query: '"forecast calibration" worry journal psychology'
  },
  {
    id: 'one-lever-today',
    category: 'time',
    prompt: {
      zh: '今天如果只准做成一件事，做了它能讓剩下五件事自然變簡單或不再必要，那是哪件？',
      en: 'If you could finish only one domino today that makes five other tasks smaller or obsolete, which one is it?'
    },
    frame: { zh: '槓桿點 / 系統焦點', en: 'Leverage Points' },
    source: { zh: 'Donella Meadows, 系統思考, 1999', en: 'Donella Meadows, 1999' },
    query: '"leverage points" Donella Meadows systems thinking'
  },
  {
    id: 'cooling-window',
    category: 'time',
    prompt: {
      zh: '把「必須今天解決」改成「明天上午十點審理」——它真的有急到不允許一個晚上嗎？',
      en: 'Move the verdict from “right now” to “10 a.m. tomorrow.” Is it truly urgent enough to refuse one night of sleep?'
    },
    frame: { zh: '延遲判斷窗口', en: 'Deliberate Delay / Cooling-Off Window' },
    source: { zh: '行為經濟學與衝動調節', en: 'Behavioral economics / impulse regulation' },
    query: '"cooling-off period" behavioral economics decision'
  },
  {
    id: 'window-open',
    category: 'time',
    prompt: {
      zh: '你現在拖延的是一份枯燥的工作，還是一扇其實明年就關掉的時間窗口？',
      en: 'Are you stalling on an ordinary chore, or on a brief window that quietly shuts next year?'
    },
    frame: { zh: '不可逆時間窗口 / 記憶紅利', en: 'Time-Window Opportunity / Memory Dividends' },
    source: { zh: '生命週期決策與跨期選擇研究', en: 'Intertemporal choice & life-stage framing' },
    query: '"intertemporal choice" behavioral economics time'
  },
  {
    id: 'done-list',
    category: 'time',
    prompt: {
      zh: '別只看還沒劃掉的清單——把過去 30 天已經完成的事攤開，你其實推進了哪幾條線？',
      en: 'Put down the undone list. Looking only at what actually shipped in the last 30 days, which threads moved forward?'
    },
    frame: { zh: '回溯盤點 / 進步原則', en: 'The Progress Principle' },
    source: { zh: 'Teresa Amabile & Steven Kramer, 2011', en: 'Teresa Amabile & Steven Kramer, 2011' },
    query: '"The Progress Principle" Teresa Amabile'
  },
  {
    id: 'fast-vs-slow-time',
    category: 'time',
    prompt: {
      zh: '這個決定需要「一分鐘的直覺」立刻拍板，還是「三週的觀察」慢慢顯影？',
      en: 'Does this problem actually need a one-minute gut call, or three weeks of slow observation to reveal itself?'
    },
    frame: { zh: '雙系統思考（快思／慢想）', en: 'Dual-Process Theory (System 1 & 2)' },
    source: { zh: 'Daniel Kahneman, 2011', en: 'Daniel Kahneman, 2011' },
    query: '"dual process theory" System 1 System 2 Kahneman'
  },
  {
    id: 'energy-vs-clock',
    category: 'time',
    prompt: {
      zh: '你現在缺的真的是「兩小時的空檔」，還是「清醒的兩小時注意力」？',
      en: 'Are you actually missing two empty hours on your calendar, or two unfragmented hours of energy?'
    },
    frame: { zh: '注意力殘留', en: 'Attention Residue' },
    source: { zh: 'Sophie Leroy, 2009', en: 'Sophie Leroy, 2009' },
    query: '"attention residue" Sophie Leroy 2009'
  },
  {
    id: 'ten-year-anchor',
    category: 'time',
    prompt: {
      zh: '如果把「明年」換成「十年」，你今天正在緊張的那個小分岔，還看得見嗎？',
      en: 'Zoom the map out from one year to ten. Is the fork making you tense today even visible at that altitude?'
    },
    frame: { zh: '時間遠景縮放', en: 'Zoom-Out Perspective' },
    source: { zh: '時間心理學與決策宏觀視角', en: 'Temporal construal & perspective framing' },
    query: '"temporal construal" Trope Liberman psychology'
  }
];

if (typeof module !== 'undefined') module.exports = { REFRAME_PROMPTS };
