export const contentTranslations = {
  ar: {
    'I care less about how a demo looks on day one and more about whether it still works six months later. These are the rules I keep coming back to.':
      'لا أهتم بمظهر العرض التجريبي في يومه الأول بقدر اهتمامي بأن يظل يعمل بعد ستة أشهر. هذه هي المبادئ التي أعود إليها في كل مرة.',
    'Some of them cost extra effort upfront. All of them make the next change cheaper.':
      'قد يتطلب بعضها جهدًا إضافيًا في البداية، لكنها جميعًا تجعل التغييرات اللاحقة أسهل وأقل تكلفة.',
    'Six principles · no shortcuts': 'ستة مبادئ · بلا اختصارات',
    'Tests without a test framework': 'اختبارات دون إطار عمل',
    'The Solo Life rules engine is covered by 76 test cases written directly on node:assert/strict — no Jest, no Vitest. The runner executes TypeScript in Node through a custom resolver hook, so the full suite finishes in under a second and adds nothing to the shipped bundle.':
      'يغطي محرك قواعد Solo Life عدد 76 اختبارًا باستخدام node:assert/strict مباشرةً، دون Jest أو Vitest. يشغّل الاختبار TypeScript في Node عبر أداة حل مخصّصة، وينهي المجموعة كاملةً في أقل من ثانية دون إضافة أي اعتماد إلى الحزمة المنشورة.',
    'Fault injection over happy paths': 'اختبار الأعطال، لا المسارات المثالية فقط',
    'The persistence tests inject a storage driver that fails on demand, then assert that a write error surfaces in the UI and leaves the previous save intact. Recovery is a tested behaviour, not an assumption.':
      'تستخدم اختبارات الحفظ وسيط تخزين يمكن تعطيله عمدًا، ثم تتحقق من ظهور خطأ الكتابة في الواجهة وبقاء الحفظ السابق سليمًا. التعافي سلوك مختبَر، لا افتراض.',
    'Logic kept out of the UI': 'إبقاء المنطق بعيدًا عن الواجهة',
    'The 690-line data module in the POS system imports no UI library at all, and the 509-line rules engine in Solo Life imports no React. Both are callable and verifiable without rendering a single pixel.':
      'لا يستورد ملف البيانات المكوّن من 690 سطرًا في نظام نقاط البيع أي مكتبة واجهات، ولا يستورد محرك قواعد Solo Life المكوّن من 509 أسطر React. يمكن تشغيل كليهما والتحقق منهما دون عرض أي عنصر على الشاشة.',
    'Decisions recorded, including rejections': 'توثيق القرارات، حتى الخيارات المرفوضة',
    'Project notes cover architecture choices that were considered and declined — why SQLite was not used in the desktop app, why cloud sync was rejected on privacy grounds — and they list known defects rather than hiding them.':
      'توثّق ملاحظات المشاريع الخيارات المعمارية التي دُرست ورُفضت: سبب عدم استخدام SQLite في تطبيق سطح المكتب، ورفض المزامنة السحابية حفاظًا على الخصوصية. كما تسجل العيوب المعروفة بدل إخفائها.',
    'Least privilege by default': 'أقل الصلاحيات افتراضيًا',
    'The desktop app ships with a restrictive Content Security Policy, fonts served from the bundle instead of a CDN, and filesystem permissions scoped to three specific directories instead of a blanket grant.':
      'يُشحن تطبيق سطح المكتب بسياسة أمن محتوى مقيّدة، وخطوط مضمنة بدلًا من CDN، وصلاحيات ملفات محصورة في ثلاثة مجلدات محددة بدل منح وصول شامل.',
    'Shipping is part of the feature': 'الإطلاق جزء من الميزة',
    'Every push to this repository runs lint and a production build on GitHub Actions, then publishes to GitHub Pages. A broken build never reaches the live site.':
      'يشغّل كل تحديث للمستودع فحوص lint وبناء الإنتاج عبر GitHub Actions، ثم ينشر الموقع على GitHub Pages. لا يصل أي بناء معطوب إلى الموقع المنشور.',
    'Rules engines isolated from the UI and covered by tests': 'محركات القواعد معزولة عن الواجهة ومغطاة بالاختبارات',
    'Data layers that never import a view framework': 'طبقات بيانات لا تستورد أطر الواجهات',
    'Arabic RTL interfaces, including PDF and printed output': 'واجهات عربية من اليمين إلى اليسار، بما فيها ملفات PDF والمطبوعات',
    'Desktop apps packaged and installed as real binaries': 'تطبيقات سطح مكتب تُحزم وتُثبّت كبرامج فعلية',
    'CI that refuses to ship a broken build': 'تكامل مستمر يمنع نشر بناء معطوب',
    'HTML & CSS Fundamentals': 'أساسيات HTML وCSS',
    'JavaScript Essentials': 'أساسيات JavaScript',
    'React Basics': 'أساسيات React',
    'Python & Desktop Development': 'Python وتطوير تطبيقات سطح المكتب',
    'Cybersecurity Principles': 'مبادئ الأمن السيبراني',
    'UI/UX Design Introduction': 'مقدمة في تصميم UI/UX',
  },
  fr: {
    'I care less about how a demo looks on day one and more about whether it still works six months later. These are the rules I keep coming back to.':
      'L’apparence d’une démo le premier jour m’importe moins que son bon fonctionnement six mois plus tard. Voici les principes auxquels je reviens toujours.',
    'Some of them cost extra effort upfront. All of them make the next change cheaper.':
      'Certains demandent un effort initial supplémentaire. Tous rendent les prochaines évolutions moins coûteuses.',
    'Six principles · no shortcuts': 'Six principes · sans raccourcis',
    'Tests without a test framework': 'Tester sans framework de test',
    'The Solo Life rules engine is covered by 76 test cases written directly on node:assert/strict — no Jest, no Vitest. The runner executes TypeScript in Node through a custom resolver hook, so the full suite finishes in under a second and adds nothing to the shipped bundle.':
      'Le moteur de règles de Solo Life est couvert par 76 tests écrits directement avec node:assert/strict, sans Jest ni Vitest. Un résolveur personnalisé exécute TypeScript dans Node : toute la suite se termine en moins d’une seconde et n’ajoute aucune dépendance au livrable.',
    'Fault injection over happy paths': 'Tester les pannes, pas seulement les cas idéaux',
    'The persistence tests inject a storage driver that fails on demand, then assert that a write error surfaces in the UI and leaves the previous save intact. Recovery is a tested behaviour, not an assumption.':
      'Les tests de persistance injectent un pilote de stockage qui échoue sur demande, puis vérifient que l’erreur apparaît dans l’interface et que la sauvegarde précédente reste intacte. La récupération est testée, pas supposée.',
    'Logic kept out of the UI': 'Séparer la logique de l’interface',
    'The 690-line data module in the POS system imports no UI library at all, and the 509-line rules engine in Solo Life imports no React. Both are callable and verifiable without rendering a single pixel.':
      'Le module de données de 690 lignes du point de vente n’importe aucune bibliothèque d’interface ; le moteur de règles de Solo Life, fort de 509 lignes, n’importe pas React. Tous deux se testent sans afficher le moindre pixel.',
    'Decisions recorded, including rejections': 'Documenter les choix, même ceux écartés',
    'Project notes cover architecture choices that were considered and declined — why SQLite was not used in the desktop app, why cloud sync was rejected on privacy grounds — and they list known defects rather than hiding them.':
      'Les notes détaillent les choix d’architecture étudiés puis écartés : pourquoi SQLite n’a pas été retenu pour l’application desktop et pourquoi la synchronisation cloud a été refusée pour protéger la vie privée. Les défauts connus y sont aussi consignés.',
    'Least privilege by default': 'Le principe du moindre privilège',
    'The desktop app ships with a restrictive Content Security Policy, fonts served from the bundle instead of a CDN, and filesystem permissions scoped to three specific directories instead of a blanket grant.':
      'L’application desktop utilise une politique de sécurité du contenu restrictive, des polices intégrées plutôt qu’un CDN et des droits limités à trois dossiers précis au lieu d’un accès global.',
    'Shipping is part of the feature': 'La livraison fait partie du produit',
    'Every push to this repository runs lint and a production build on GitHub Actions, then publishes to GitHub Pages. A broken build never reaches the live site.':
      'Chaque push lance les vérifications lint et un build de production avec GitHub Actions, puis publie sur GitHub Pages. Un build défaillant n’atteint jamais le site.',
    'Rules engines isolated from the UI and covered by tests': 'Moteurs de règles isolés de l’interface et testés',
    'Data layers that never import a view framework': 'Couches de données indépendantes des frameworks d’interface',
    'Arabic RTL interfaces, including PDF and printed output': 'Interfaces RTL en arabe, y compris les PDF et impressions',
    'Desktop apps packaged and installed as real binaries': 'Applications desktop empaquetées et installées comme de vrais logiciels',
    'CI that refuses to ship a broken build': 'CI qui bloque toute livraison défaillante',
    'HTML & CSS Fundamentals': 'Fondamentaux HTML et CSS',
    'JavaScript Essentials': 'Notions essentielles de JavaScript',
    'React Basics': 'Bases de React',
    'Python & Desktop Development': 'Python et développement desktop',
    'Cybersecurity Principles': 'Principes de cybersécurité',
    'UI/UX Design Introduction': 'Introduction au design UI/UX',
  },
  ja: {
    'I care less about how a demo looks on day one and more about whether it still works six months later. These are the rules I keep coming back to.':
      '初日のデモの見栄えより、半年後も正しく動くことを重視しています。いつも立ち返る開発の原則を紹介します。',
    'Some of them cost extra effort upfront. All of them make the next change cheaper.':
      '最初に手間がかかることもありますが、その後の変更をすべて簡単にします。',
    'Six principles · no shortcuts': '6つの原則 · 妥協しない',
    'Tests without a test framework': 'テストフレームワークに頼らないテスト',
    'The Solo Life rules engine is covered by 76 test cases written directly on node:assert/strict — no Jest, no Vitest. The runner executes TypeScript in Node through a custom resolver hook, so the full suite finishes in under a second and adds nothing to the shipped bundle.':
      'Solo Lifeのルールエンジンはnode:assert/strictを直接使った76件のテストで検証しており、JestもVitestも使いません。独自のリゾルバーフックでNode上のTypeScriptを実行し、1秒未満で全テストを終え、配布物に依存関係を追加しません。',
    'Fault injection over happy paths': '正常系だけでなく障害も検証',
    'The persistence tests inject a storage driver that fails on demand, then assert that a write error surfaces in the UI and leaves the previous save intact. Recovery is a tested behaviour, not an assumption.':
      '保存テストでは意図的に失敗するストレージドライバーを使い、書き込みエラーが画面に表示され、以前の保存データが保持されることを確認します。復旧は仮定ではなく、検証済みの動作です。',
    'Logic kept out of the UI': '画面と業務ロジックを分離',
    'The 690-line data module in the POS system imports no UI library at all, and the 509-line rules engine in Solo Life imports no React. Both are callable and verifiable without rendering a single pixel.':
      'POSの690行のデータモジュールはUIライブラリを一切読み込まず、Solo Lifeの509行のルールエンジンもReactに依存しません。どちらも画面を描画せずに実行・検証できます。',
    'Decisions recorded, including rejections': '採用しなかった選択肢も記録',
    'Project notes cover architecture choices that were considered and declined — why SQLite was not used in the desktop app, why cloud sync was rejected on privacy grounds — and they list known defects rather than hiding them.':
      'プロジェクトの記録には、デスクトップアプリでSQLiteを採用しなかった理由や、プライバシー上の理由でクラウド同期を見送った経緯など、検討後に却下した設計判断も記載しています。既知の不具合も隠さず列挙します。',
    'Least privilege by default': '最小権限をデフォルトに',
    'The desktop app ships with a restrictive Content Security Policy, fonts served from the bundle instead of a CDN, and filesystem permissions scoped to three specific directories instead of a blanket grant.':
      'デスクトップアプリには厳格なContent Security Policyを設定し、フォントをCDNではなくアプリに同梱。ファイル権限も全体ではなく、指定した3つのディレクトリに限定しています。',
    'Shipping is part of the feature': 'リリースまでが機能の一部',
    'Every push to this repository runs lint and a production build on GitHub Actions, then publishes to GitHub Pages. A broken build never reaches the live site.':
      'リポジトリへのpushごとにGitHub Actionsでlintと本番ビルドを実行し、GitHub Pagesへ公開します。壊れたビルドが公開されることはありません。',
    'Rules engines isolated from the UI and covered by tests': '画面から分離し、テストで守るルールエンジン',
    'Data layers that never import a view framework': 'UIフレームワークに依存しないデータ層',
    'Arabic RTL interfaces, including PDF and printed output': 'PDFや印刷にも対応するアラビア語RTL画面',
    'Desktop apps packaged and installed as real binaries': '実際にインストールできるデスクトップアプリ',
    'CI that refuses to ship a broken build': '不具合のあるビルドを公開しないCI',
    'HTML & CSS Fundamentals': 'HTML・CSSの基礎',
    'JavaScript Essentials': 'JavaScriptの基礎',
    'React Basics': 'Reactの基礎',
    'Python & Desktop Development': 'Python・デスクトップ開発',
    'Cybersecurity Principles': 'サイバーセキュリティの原則',
    'UI/UX Design Introduction': 'UI/UXデザイン入門',
  },
}
