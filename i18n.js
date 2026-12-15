/* ============ EN / 日本語 TOGGLE (compass page) ============
   Loads after data.js and before compass.js. In Japanese mode it swaps
   the data in place, so compass.js renders Japanese with no other change.
   Anything missing here simply stays in English.                       */
(function () {
  let lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "ja") lang = q;
  document.documentElement.lang = lang;

  const JA = {
    page: {
      tagline: "つくる人 · 探求する人 · 橋をかける人 · 東京",
      navCompass: "コンパス", navSprint: "AIスプリント", navNetwork: "ネットワーク", navResume: "履歴書 ↓", navOlo: "Olo", navResearch: "研究", navIdeology: "思想",
      intro: `上のコンパスは、SDSで使っている<a href="https://sds.chibatech.dev/research/" target="_blank" rel="noopener">創造性のクレブス・サイクル</a>です。ここでは同じプロジェクトを分野ごとに並べています。◎ がついたものが、私のコンパスの中心です。`,
      heroH: "つくる。<br>探る。<br><em>つなぐ。</em>",
      heroSub: "Tubaです。何百万人が使うAIエージェントから、踊る6本脚のロボットまで、プロダクトをデザインしてつくっています。人との関係も大切につくり、ちがう文化や伝統をもつ人たちを結びつけています。",
      ctaCompass: "私のコンパス ↓", ctaWalk: "一緒に仕事をする →",
      sunCap: "まんなかは、初めてのロボット Olo をコーディングしている私",
      t1h: "つくる人", t1p: "ファーストリテイリング（ユニクロ）と楽天で7年、決済プラットフォーム、UX、AIエージェントをつくってきました。5,000万人以上が使うプロダクトです。特許10件。今年、初めてロボットをつくりました。",
      t2h: "探求する人", t2p: "一つの分野にとどまりません。日本初のAIネイティブな大学院SDSで、サイエンス、エンジニアリング、デザイン、アートをまたいで活動しています。",
      t3h: "橋をかける人", t3p: "インド出身で、2019年から日本に住んでいます。4つの言語で働き、ちがう国や伝統の人たちを同じテーブルに集めるのが好きです。",
      osKick: "私のコンパス", osH: "いまいる場所と、向かう場所",
      osP: "メンターとのコーチングで、自分の働き方を書き出しました。何がエネルギーをくれて、何が奪うのか、どこへ向かいたいのか。それを<strong>パーソナルOS</strong>と呼んでいます。その中から5ページを紹介します。",
      nH: "向かう場所：プロダクトパーソン", nP: "動くだけでなく、使うのが楽しいプロダクトをつくりたい。つらい日は、雨はやむと思い出して、傘を見上げます。",
      wH: "バランスを取り戻す：The Hold", wP: "家族、同僚、社会、そして自分からの期待に引っぱられたら、胸に手を当てて息を吸い、自分の中心に戻ります。",
      cH: "源：木漏れ日の部屋", cP: "木漏れ日は、葉のあいだからこぼれる光。その部屋には4つのものがあります。このサイトは、その部屋のように感じてもらえるようにつくりました。",
      v1: "サポート", v2: "リラックスと多様性", v3: "楽しさと協働", v4: "やさしさ",
      eH: "いまいる場所：ゼロイチの人", eP: "かたいルールや繰り返しの仕事はエネルギーを奪います。自由、オープンな会話、白紙から始めることがエネルギーをくれます。",
      sH: "考え方：ブロックに分けて、紙に書く", sP: "問題が大きすぎると感じたら、5分だけ時間をとって、小・中・大のブロックに分けます。消せないペンで、手で書きます。",
      roadKick: "これからの道", roadH: "画面から、リアルな世界へ",
      r1t: "いま", r1h: "ソフトウェアとAI", r1p: "楽天ペイメントのシニアプロダクトマネージャーとして、5,000万人以上のユーザー向けのAIエージェントをつくっています。SDSの修士課程に在籍中。",
      r2t: "進行中", r2h: "ソフトウェアからハードウェアへ", r2p: '初めてのロボット <a href="https://tubaali.github.io/olo/">Olo</a>。小さなお店10社を手伝う <a href="sprint.html">AIスプリント</a>。日本とインドをつなぐ Live-Tech Highway。',
      r3t: "次", r3h: "プロダクトパーソン", r3p: "手でふれて、人と一緒に使えるプロダクト。シンプルで、あたたかく、テクノロジーでつくるもの。",
      oloKick: "ソフトウェアからハードウェアへ", oloH: "Olo：踊るのが好きだから、ダンスの相棒をつくった",
      oloP: "ダンスフロアでは、たいてい最後まで踊っています。そこで電子工作を学び、ついてこられるロボットを設計・3Dプリント・配線・プログラミングしました。6本の脚と12個のモーター。なでる、拍手する、持ち上げると顔が反応します。",
      oloBtn: "Olo のストーリー →",
      invKick: "一緒に仕事をしましょう", invH: "私のコンパスへの道を手伝ってください。<br><em>あなたのコンパス探しを手伝います。</em>",
      inv1h: "探していること", inv1a: "アートの視点があって、たくさんの人に届くプロジェクト", inv1b: "ユニクロや楽天で私がデザインしたような、シンプルで役に立つUXを求めるチーム", inv1c: "ちがう文化や伝統をもち、一緒に何かをつくりたい人", inv1d: "公園の散歩と、いい会話",
      inv2h: "私ができること", inv2a: "コンパス・セッション：何がエネルギーをくれて、何が奪い、どこへ向かいたいのかを一緒に描きます", inv2b: "大きな目標を、小・中・大のステップに分けるお手伝い", inv2c: "日本、インド、そのほかの国の知り合いのご紹介", inv2d: "プロダクトへの正直なフィードバック",
      invBtn: "LinkedIn でメッセージ →", invBtn2: "私のネットワークを見る",
      workKick: "すべてのプロジェクト", workH: "コンパスの上のすべて",
      manH: "私のマニフェスト",
      m1: "私はゼロからイチをつくり、使う人にワクワクしてほしい。", m2: "むずかしい問題はブロックに分けて、一つずつ掘り下げる。", m3: "いっぱいになったら、5分止まって整理する。", m4: "つらい日は雨。私は傘を見上げつづける。", m5: "人の期待に迷ったら、胸に手を当てて、光のある場所に戻る。",
      manQ: "「すべてのノートは、まだ書かれていない本。」",
      selectDot: "点の一つひとつが、私が関わったプロジェクトです。<br>タップすると内容が読めます。",
      hExperience: "職歴",
      hCerts: "資格・語学",
      languages: "語学：日本語 — ビジネスレベル（JLPT N2）、2019年から業務で毎日使用 · 英語 — 流暢（IELTS 8.0） · ヒンディー語 / ウルドゥー語 — ネイティブ",
      hVolunteer: "ボランティア・コミュニティ活動",
      footer: "イラストは、メンターとのコーチングでつくった私のパーソナルOSより。色は私のブランド Tekna。コンパスは、ネリ・オックスマンの「創造性のクレブス・サイクル」（SDS・千葉工業大学での実践）をもとにしています。",
    },
    strings: {
      "traversing all four": "4つすべてを横断",
      "View →": "見る →",
    },
    quadrants: {
      science:     { label: "サイエンス",     output: "知識を生む" },
      engineering: { label: "エンジニアリング", output: "実用を生む" },
      design:      { label: "デザイン",       output: "行動を生む" },
      art:         { label: "アート",         output: "知覚を生む" },
    },
    projects: {
      "AI vs Human Care": {
        title: "AIと人間のケア",
        org: "SDS · 千葉工業大学",
        blurb: "オープンソースLLM（Llama 4、Qwen 3、DeepSeek R1）と最先端モデル（Gemini 3.1 Pro、Claude Opus 4.8、GPT-5.5）の道徳判断の一貫性を、人間の判断と比べて評価する研究。Bradley-Terryスコアとブートストラップ信頼区間を使用。" },
      "ICACM 2019 — published research": {
        title: "ICACM 2019 — 論文発表",
        org: "デリー工科大学",
        blurb: "査読付き論文。Springerの書籍「Advances in Computing and Intelligent Systems」に1章として収録。" },
      "Rog Alert — outbreak prediction": {
        title: "Rog Alert — 感染症の流行予測",
        org: "Smart India Hackathon（優勝）",
        blurb: "感染症の流行を報告・追跡・予測する機械学習アプリ。インド最大のハッカソンで優勝。サイエンスとエンジニアリングの境界にあります。" },
      "Documentation RAG chatbot": {
        title: "社内ドキュメントRAGチャットボット",
        org: "楽天ペイメント",
        blurb: "Confluence、Box、Microsoft系のコンテンツを横断する社内向けLLM RAGチャットボット（Onyx、Docker、楽天LLMゲートウェイ）。約300人の社員が利用し、1人あたり週に約8時間を削減。" },
      "Customer-support AI agent (POC → buy-in)": {
        title: "カスタマーサポートAIエージェント（POC → 経営層の承認）",
        org: "楽天ペイメント",
        blurb: "Claude Codeで動くPOCを作り、MCPでBoxとBigQueryに接続。FAQに基づく回答、人への引き継ぎ、プライバシー重視のガードレールを実装。経営層のスポンサーを得て、現在AIチームと開発中。" },
      "Rakuten Pay Web SDK": {
        title: "楽天ペイ Web SDK",
        org: "楽天ペイメント",
        blurb: "外部パートナーのアプリ内でQR決済を可能にする開発者向けB2B SDK。パートナー企業の経営層やエンジニアチームの相談役を務めました。" },
      "Authentication & risk platform": {
        title: "認証・リスク基盤",
        org: "ファーストリテイリング（ユニクロ）",
        blurb: "10以上のマイクロサービスチームにまたがる認証とシステムリスク検知をリード。認証情報の一元監査システムをゼロから構築し、UXの後退はゼロ。" },
      "10 granted Japanese patents": {
        title: "日本の特許10件を取得",
        org: "決済 · ポイント · 広告 · キャンペーン技術",
        blurb: "楽天グループ出願の日本の特許10件。ポイントプログラムや広告表示から、キャンペーン作成、決済の情報処理まで。" },
      "AI Sprint — 10 businesses challenge": {
        title: "AIスプリント — 10社チャレンジ",
        org: "個人のチャレンジ · 東京",
        blurb: "小さなお店や会社10社を無料でAIで手伝うチャレンジ。相談 → 開発 → 実際のフィードバック → 改善 → 満足度95%以上。10社中5社が完了。業界ごとの本当の課題、AIネイティブなサービスのプレイブック、そこから生まれるスタートアップを積み上げています。エンジニアリングとデザインの境界にあります。" },
      "FinTech One App": {
        title: "FinTech One App",
        org: "楽天ペイメント",
        blurb: "5,000万人以上が使うプラットフォームで、6つの金融サービスを1つのUXに統合。4スプリントでベータを出し、経営層と社員400人のベータで本リリースへの投資を確保。" },
      "LINE conversational experience": {
        title: "LINEでの会話型体験",
        org: "ファーストリテイリング（ユニクロ）",
        blurb: "4,000万ユーザーのユニクロLINEチャネルで、チャット内のパーソナライズされたWeb体験を構築。会話型コマースでリーチ、継続率、リピート購入を改善。" },
      "Offline payments — perceived connectivity": {
        title: "オフライン決済 — 「つながっている感覚」",
        org: "楽天ペイメント",
        blurb: "発見：QRコードが見えていると、ユーザーは「つながっている」と感じる。ラボでのベンチマークとプロトタイプインタビューで、電波が弱い・ない環境のUXを作り直しました。" },
      "QR/barcode scannability standardization": {
        title: "QR・バーコード読み取りの標準化",
        org: "楽天ペイメント · パートナー3社",
        blurb: "複数社での標準化プログラムを、日本語で最初から最後まで調整。デザインとエンジニアリングの境界にあります。" },
      "Self-serve widgets platform": {
        title: "セルフサービス型ウィジェット基盤",
        org: "楽天ペイメント",
        blurb: "技術者ではないビジネス担当者向けのノーコード運用ダッシュボード。クリック率+10%、パートナー対応の工数−50%。" },
      "VISTORA — AI sign-language translation": {
        title: "VISTORA — AI手話翻訳",
        org: "JITTN",
        blurb: "6歳未満の子ども向けのAI手話翻訳システムを立ち上げ。知覚、表現、インクルージョンのためのテクノロジー。" },
      "Olo — a dancing robot": {
        title: "Olo — 踊るロボット",
        org: "APS-II · SDS · 千葉工業大学",
        blurb: "自分のダンスのテンションに合わせて踊るために、設計・3Dプリント・配線・プログラミングした6本脚・12サーボのムカデ型ロボット。なでると踊り、持ち上げるとあわて、拍手するとルーティンを披露します。" },
      "Live-Tech Highway": {
        title: "Live-Tech Highway",
        org: "JITTN · Salzburg Global",
        blurb: "日本とインドの投資と価値創造のための、二国間プラットフォームの構想。新しい文化と経済の回廊を描きます。" },
      "Cultivating Japan's AI culture": {
        title: "日本のAI文化を育てる",
        org: "WIT Tokyo · AIハッカソン",
        blurb: "AIハッカソン3件で審査員、2件でメンター。日本の大学4校と東京の企業20社以上で講演し、コミュニティがAIをどう捉え、どう使うかに関わっています。" },
    },
    experience: {
      "Senior Product Manager, Frontend Product Group": {
        role: "シニアプロダクトマネージャー（フロントエンドプロダクトグループ）", org: "楽天ペイメント株式会社", period: "2024年 – 現在",
        note: "5,000万人以上のプラットフォームで6つの金融サービスを統合するFinTech One App。LLMを使ったカスタマーサポートAIエージェントをPOCから経営層の承認まで推進。約300人が使う社内RAGドキュメントチャットボットをリリース。" },
      "Product Manager, Cross-Service Group": {
        role: "プロダクトマネージャー（クロスサービスグループ）", org: "楽天ペイメント株式会社", period: "2023年 – 2024年",
        note: "B2Bウィジェット基盤（クリック率+10%、パートナー工数−50%）。外部パートナーアプリ向けの楽天ペイ Web SDK。" },
      "Product Manager & Social Platform Lead, Core Engineering": {
        role: "プロダクトマネージャー兼ソーシャルプラットフォームリード（コアエンジニアリング）", org: "株式会社ファーストリテイリング（ユニクロ）", period: "2021年 – 2022年",
        note: "4,000万ユーザーのユニクロLINEでの会話型顧客チャネル。リーチ、継続率、リピート購入を改善。" },
      "Associate Product Manager, Core Engineering": {
        role: "アソシエイトプロダクトマネージャー（コアエンジニアリング）", org: "株式会社ファーストリテイリング（ユニクロ）", period: "2020年 – 2021年",
        note: "10以上のマイクロサービスチームにまたがる認証とシステムリスク検知。認証情報の一元監査をゼロから構築。" },
      "Associate IT Strategist, Office of the CTO": {
        role: "アソシエイトITストラテジスト（CTO室）", org: "株式会社ファーストリテイリング（ユニクロ）", period: "2019年 – 2020年",
        note: "日本からユニクロのインド進出を支援、初年度MAU 3万。スタートアップ10社以上とAR・3D店舗の実証実験。" },
    },
    certifications: {
      "System Thinking — Professional Certificate (2.25 CEUs)": { name: "システム思考 — プロフェッショナル修了証（2.25 CEU）", org: "MIT Professional Education" },
      "JLPT N2 — business-level Japanese": { name: "日本語能力試験 N2 — ビジネスレベル", org: "日本語能力試験（JLPT）" },
      "IELTS Academic — Overall Band 8.0": { name: "IELTS アカデミック — オーバーオール 8.0", org: "ブリティッシュ・カウンシル" },
      "Blockchain: Beyond the Basics (2.8 CPE, NASBA)": { name: "Blockchain: Beyond the Basics（2.8 CPE、NASBA）", org: "LinkedIn Learning" },
      "GirlScript Summer of Code — Certificate of Recognition": { name: "GirlScript Summer of Code — 表彰状", org: "GirlScript Foundation" },
      "Virtual Mentorship Program for Women in Technology — Mentee": { name: "女性技術者向けバーチャルメンタリングプログラム — メンティー", org: "WooTech" },
    },
    volunteering: {
      "Technology & Strategy Consultant": {
        role: "テクノロジー・戦略コンサルタント", org: "Women in Technology Japan", period: "2022年 – 現在",
        note: "メンバー900人以上のコミュニティ。日本の大学4校と東京の企業20社以上で講演、メンティー10人以上。" },
      "AI Hackathon Judge & Mentor": {
        role: "AIハッカソン審査員・メンター", org: "日本のAIコミュニティ", period: "2023年 – 現在",
        note: "AIハッカソン3件で審査員、2件でメンター。AIセーフティのワークショップや楽天のAIカンファレンスにも参加。" },
      "Coach": {
        role: "コーチ", org: "Japan Venture Academy", period: "2023年",
        note: "15人の学生に、プロダクトのフレームワーク、デザイン思考、顧客への共感、A/Bテストを指導。" },
      "Initiator, VISTORA · Project Lead, Live-Tech Highway": {
        role: "VISTORA 発起人 · Live-Tech Highway プロジェクトリード", org: "JITTN — 日本財団 · Salzburg Global", period: "2025年 – 現在",
        note: "6歳未満の子ども向けAI手話翻訳。日本とインドの二国間テクノロジープラットフォーム。" },
      "Contributor — The Lace Project (Mesh)": {
        role: "コントリビューター — The Lace Project（Mesh）", org: "AI時代の匿名オープンソース宗教", period: "2026年 – 現在",
        note: "プルリクエストで変わっていく信仰のフォロワー兼コントリビューター。7つの周波数、毎週のサークル、マニフェスト、Webサイト、ポケット版の聖典。誰にでも開かれ、誰も率いず、売り物にもしない。詳しくは「思想」ページへ。" },
      "Volunteer Teacher — 'Teach for India' campaign": {
        role: "ボランティア教師 — 「Teach for India」キャンペーン", org: "NSS-DTU · Youth for Seva", period: "2016年",
        note: "恵まれない環境の生徒への指導で表彰（2016年4月〜8月）。" },
    },
  };

  window.LANG = lang;
  window.t = s => (lang === "ja" && JA.strings[s]) || s;

  if (lang === "ja") {
    const patch = (list, key, map) => (list || []).forEach(it => Object.assign(it, map[it[key]] || {}));
    for (const k in JA.quadrants) Object.assign(QUADRANTS[k], JA.quadrants[k]);
    patch(PROJECTS, "title", JA.projects);
    if (typeof EXPERIENCE !== "undefined") patch(EXPERIENCE, "role", JA.experience);
    if (typeof CERTIFICATIONS !== "undefined") patch(CERTIFICATIONS, "name", JA.certifications);
    if (typeof VOLUNTEERING !== "undefined") patch(VOLUNTEERING, "role", JA.volunteering);
    document.querySelectorAll("[data-i18n]").forEach(n => {
      const v = JA.page[n.dataset.i18n];
      if (v) n.innerHTML = v;
    });
    document.title = "Tuba Ali — つくる · 探る · つなぐ";
  }

  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.classList.toggle("on", b.dataset.lang === lang);
    b.setAttribute("aria-pressed", b.dataset.lang === lang);
    b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      try { localStorage.setItem("lang", b.dataset.lang); } catch (e) {}
      const u = new URL(location.href);
      u.searchParams.delete("lang");
      location.href = u.href;
    });
  });
})();
