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
      tagline: "アンチ・ディシプリナリーなプロダクトリーダー · AIエージェント · 東京 — 「創造性のクレブス・サイクル」上にマッピング",
      navCompass: "コンパス", navSprint: "AIスプリント", navNetwork: "ネットワーク", navResume: "履歴書 ↓", navOlo: "Olo", navIdeology: "思想",
      intro: `楽天ペイメントのシニアプロダクトマネージャーとして、5,000万人以上が使うプラットフォーム向けにAIエージェントを作っています。日本の特許7件、MITのシステム思考修了証を持ち、日本初のAIネイティブな大学院であるSDSで修士課程に在籍中です。私の仕事はずっと一つの分野に収まらないので、SDSで実践している分野横断の地図<a href="https://sds.chibatech.dev/research/" target="_blank" rel="noopener">創造性のクレブス・サイクル</a>の上に並べました。点にカーソルを合わせるか、タップしてください。`,
      selectDot: "プロジェクトの点を選ぶと<br>詳細が表示されます。",
      hExperience: "職歴",
      hCerts: "資格・語学",
      languages: "語学：日本語 — ビジネスレベル（JLPT N2）、2019年から業務で毎日使用 · 英語 — 流暢（IELTS 8.0） · ヒンディー語 / ウルドゥー語 — ネイティブ",
      hVolunteer: "ボランティア・コミュニティ活動",
      footer: "フレームワーク：ネリ・オックスマンの「創造性のクレブス・サイクル」（SDSでの実践） · 千葉工業大学 デザイン・サイエンス研究科（SDS）",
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
    document.title = "Tuba Ali — コンパス";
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
