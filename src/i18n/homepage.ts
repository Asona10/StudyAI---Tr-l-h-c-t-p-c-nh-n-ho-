export type HomepageLocale = 'en' | 'vi';

export interface PhilosophyPillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface LearningStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  sampleQuestion: string;
  sampleGuidance: string;
}

export interface MethodologyPrinciple {
  number: string;
  name: string;
  explanation: string;
}

export interface AiContrastItem {
  pillar: string;
  passiveWay: string;
  socraticWay: string;
}

export interface HomepageCopy {
  nav: {
    brand: string;
    about: string;
    philosophy: string;
    process: string;
    methodology: string;
    repository: string;
    primaryCta: string;
  };
  hero: {
    proposition: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scrollLabel: string;
  };
  philosophy: {
    eyebrow: string;
    headline: string;
    intro: string;
    imageCaption: string;
    pillars: PhilosophyPillar[];
  };
  process: {
    eyebrow: string;
    headline: string;
    intro: string;
    note: string;
    steps: LearningStep[];
  };
  methodology: {
    eyebrow: string;
    headline: string;
    intro: string;
    principles: MethodologyPrinciple[];
  };
  roleOfAi: {
    eyebrow: string;
    headline: string;
    intro: string;
    leftHeader: string;
    rightHeader: string;
    items: AiContrastItem[];
  };
  repository: {
    eyebrow: string;
    headline: string;
    description: string;
    notebookUrl: string;
    platformLabel: string;
    openCta: string;
    copyCta: string;
    copiedCta: string;
    directLinkLabel: string;
    highlights: Array<{
      number: string;
      title: string;
      detail: string;
    }>;
  };
  finalCta: {
    headline: string;
    supporting: string;
    closingStatement: string;
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    description: string;
    navTitle: string;
    legalTitle: string;
    contactLabel: string;
    contactPlaceholder: string;
    privacyPlaceholder: string;
    termsPlaceholder: string;
    copyright: string;
    languageLabel: string;
  };
}

export const HOMEPAGE_COPY: Record<HomepageLocale, HomepageCopy> = {
  en: {
    nav: {
      brand: 'Socratia',
      about: 'About',
      philosophy: 'Philosophy',
      process: 'How It Works',
      methodology: 'Methodology',
      repository: 'NotebookLM',
      primaryCta: 'Explore Socratia',
    },
    hero: {
      proposition: 'Better Questions. Deeper Understanding.',
      headline: 'Learn to Think. Learn to Understand.',
      description:
        'An intelligent learning companion that helps you explore ideas, challenge assumptions, and develop a deeper understanding of the world.',
      primaryCta: 'Explore Socratia',
      secondaryCta: 'Discover Our Philosophy',
      scrollLabel: 'Scroll to explore philosophy',
    },
    philosophy: {
      eyebrow: '01 · The Philosophy',
      headline: 'Learning Is More Than Knowing the Answer.',
      intro:
        'True comprehension cannot be copied from a summary or borrowed from an instant solution. It emerges when a learner pauses to examine why an idea holds together—and where its boundaries lie.',
      imageCaption:
        'Inquiry turns scattered information into durable mental models.',
      pillars: [
        {
          number: '01',
          title: 'Question',
          summary: 'Encourage curiosity and meaningful inquiry.',
          detail:
            'Every lasting insight begins with a well-formed question. Instead of rushing toward a surface answer, Socratia invites you to isolate what is uncertain and ask what truly matters.',
        },
        {
          number: '02',
          title: 'Understand',
          summary: 'Explore underlying concepts and relationships.',
          detail:
            'Facts fade quickly when memorized in isolation. By tracing cause, mechanism, and counterexample, new concepts connect naturally to what you already know.',
        },
        {
          number: '03',
          title: 'Reason',
          summary: 'Develop independent thinking and judgement.',
          detail:
            'The measure of learning is what you can reconstruct on your own. Socratia is designed to strengthen your reasoning until external guidance is no longer needed.',
        },
      ],
    },
    process: {
      eyebrow: '02 · How Socratia Works',
      headline: 'An Environment for Deeper Learning.',
      intro:
        'Rather than replacing study effort with shortcuts, Socratia structures your study session around a deliberate four-stage cycle of inquiry and reflection.',
      note: 'Intended learning workflow designed around Socratic dialogue.',
      steps: [
        {
          id: 'discover',
          number: '01',
          title: 'Discover',
          subtitle: 'Frame the subject or concept',
          description:
            'Begin with a passage, problem, or question from your own study materials. Identify the central tension before reaching for conclusions.',
          sampleQuestion:
            'Why does photosynthesis need a second stage after capturing light energy?',
          sampleGuidance:
            'Notice what the light reaction actually produces: short-lived energy carriers. How might a cell store that energy in a stable form for later use?',
        },
        {
          id: 'understand',
          number: '02',
          title: 'Understand',
          subtitle: 'Guided explanations & dialogue',
          description:
            'Examine assumptions step by step. Rather than handing over the whole solution, Socratia offers structured clues anchored in the material.',
          sampleQuestion:
            'Is it because ATP and NADPH break down quickly and cannot store energy long-term?',
          sampleGuidance:
            'Exactly. Now trace where CO2 enters the Calvin cycle—which molecule acts as the bridge to build a stable three-carbon sugar?',
        },
        {
          id: 'practice',
          number: '03',
          title: 'Practice',
          subtitle: 'Test understanding actively',
          description:
            'Reinforce reasoning through targeted recall prompts, variation exercises, and conceptual checks that expose hidden blind spots.',
          sampleQuestion:
            'If RuBisCO activity drops sharply under drought stress, what happens to G3P output?',
          sampleGuidance:
            'Predict the downstream effect on both glucose synthesis and RuBP regeneration before checking the text.',
        },
        {
          id: 'reflect',
          number: '04',
          title: 'Reflect',
          subtitle: 'Surface gaps & refine strategy',
          description:
            'Review which steps felt effortless and where your reasoning hesitated, turning each session into a clearer map for your next review.',
          sampleQuestion:
            'Which step in the cycle felt least intuitive to explain without notes?',
          sampleGuidance:
            'Focus your next short review on the regeneration phase rather than re-reading the entire chapter.',
        },
      ],
    },
    methodology: {
      eyebrow: '03 · Learning Methodology',
      headline: 'Built Around How People Learn.',
      intro:
        'Socratia draws from established cognitive science and educational research—translating proven principles into calm, everyday study habits.',
      principles: [
        {
          number: '01',
          name: 'Active Recall',
          explanation:
            'Retrieving an idea from memory strengthens neural pathways far more effectively than passively re-reading highlighted pages.',
        },
        {
          number: '02',
          name: 'Spaced Repetition',
          explanation:
            'Revisiting concepts at calibrated intervals just before forgetting sets in builds durable long-term retention with less total study time.',
        },
        {
          number: '03',
          name: 'Cognitive Load Theory',
          explanation:
            'Presenting ideas in clear, digestible steps prevents working-memory overload so attention stays focused on core relationships.',
        },
        {
          number: '04',
          name: 'Scaffolding',
          explanation:
            'Offering just enough structured guidance when you are stuck—and gradually stepping back as confidence grows.',
        },
        {
          number: '05',
          name: 'Formative Assessment',
          explanation:
            'Low-stakes check-ins during study reveal misunderstandings early, long before a high-pressure exam.',
        },
        {
          number: '06',
          name: 'Metacognition',
          explanation:
            'Helping you notice how you think, spot false fluency, and choose better learning strategies over time.',
        },
        {
          number: '07',
          name: 'Inquiry-based Learning',
          explanation:
            'Anchoring study around open questions and investigation so curiosity drives the momentum of every session.',
        },
      ],
    },
    roleOfAi: {
      eyebrow: '04 · The Role of AI',
      headline: 'AI Should Help You Think, Not Think for You.',
      intro:
        'Most AI tools optimize for speed by removing effort. Socratia preserves productive effort—using intelligence to illuminate your reasoning rather than bypass it.',
      leftHeader: 'Conventional AI Tools',
      rightHeader: 'Socratia Approach',
      items: [
        {
          pillar: 'Structured Explanations',
          passiveWay: 'Dumps an instant wall of text that feels fluent to skim.',
          socraticWay: 'Unfolds concepts step by step in response to your current grasp.',
        },
        {
          pillar: 'Guided Questioning',
          passiveWay: 'Solves the problem immediately, leaving you dependent on prompts.',
          socraticWay: 'Asks targeted questions that help you unlock the next step yourself.',
        },
        {
          pillar: 'Adaptive Learning Support',
          passiveWay: 'Treats every question with the same generic tone and depth.',
          socraticWay: 'Adjusts clarity, pacing, and examples to your level of familiarity.',
        },
        {
          pillar: 'Knowledge Exploration',
          passiveWay: 'Produces isolated answers disconnected from your source texts.',
          socraticWay: 'Connects questions back to core concepts, assumptions, and evidence.',
        },
        {
          pillar: 'Practice & Feedback',
          passiveWay: 'Encourages passive copying without testing real recall.',
          socraticWay: 'Turns key ideas into active prompts and thoughtful feedback.',
        },
        {
          pillar: 'Independent Reasoning',
          passiveWay: 'Increases reliance on the tool with every assignment.',
          socraticWay: 'Builds your own analytical habits so you rely on AI less over time.',
        },
      ],
    },
    repository: {
      eyebrow: '05 · Integrated Knowledge Repository',
      headline: 'Google NotebookLM Knowledge Repository',
      description:
        'Access Socratia’s curated external study archive on Google NotebookLM. Explore structured source documents, grounded conceptual notes, and reference synthesis alongside your independent inquiry.',
      notebookUrl:
        'https://notebook.google.com/notebook/787a541d-62d5-4c2c-98a5-3ace3de112b1',
      platformLabel: 'Google NotebookLM · External Archive',
      openCta: 'Open Google NotebookLM',
      copyCta: 'Copy Link',
      copiedCta: 'Link Copied',
      directLinkLabel: 'Integrated Notebook URL',
      highlights: [
        {
          number: '01',
          title: 'Curated Source Collection',
          detail:
            'Primary readings, conceptual frameworks, and foundational study references organized in one persistent notebook.',
        },
        {
          number: '02',
          title: 'Source-Grounded Exploration',
          detail:
            'Trace explanations and cross-references directly back to underlying source passages rather than unverified summaries.',
        },
        {
          number: '03',
          title: 'Seamless Companion Access',
          detail:
            'Opens directly in Google NotebookLM in a new tab so you can inspect source materials while working inside Socratia.',
        },
      ],
    },
    finalCta: {
      headline: 'Your Journey of Understanding Begins Here.',
      supporting: 'Explore a different way to learn. One question at a time.',
      closingStatement:
        'Knowledge begins with a question. Understanding begins when we learn to ask better ones.',
      primaryCta: 'Enter Socratia',
      secondaryCta: 'Return to Top',
    },
    footer: {
      description:
        'An adaptive learning environment inspired by the Socratic method—built for clarity, curiosity, and independent thought.',
      navTitle: 'Navigation',
      legalTitle: 'Information',
      contactLabel: 'Contact (Placeholder)',
      contactPlaceholder: 'hello@socratia.example',
      privacyPlaceholder: 'Privacy Policy (Placeholder)',
      termsPlaceholder: 'Terms of Service (Placeholder)',
      copyright: '© 2026 Socratia. All rights reserved.',
      languageLabel: 'Language',
    },
  },
  vi: {
    nav: {
      brand: 'Socratia',
      about: 'Giới thiệu',
      philosophy: 'Triết lý',
      process: 'Quy trình',
      methodology: 'Phương pháp',
      repository: 'Kho tài liệu',
      primaryCta: 'Khám phá Socratia',
    },
    hero: {
      proposition: 'Câu hỏi sâu sắc hơn. Hiểu biết bền vững hơn.',
      headline: 'Học để Tư duy. Học để Thấu hiểu.',
      description:
        'Người bạn đồng hành học tập thông minh giúp bạn khám phá ý tưởng, kiểm chứng giả định và xây dựng nền tảng hiểu biết sâu sắc về thế giới.',
      primaryCta: 'Khám phá Socratia',
      secondaryCta: 'Tìm hiểu Triết lý',
      scrollLabel: 'Cuộn xuống để khám phá triết lý',
    },
    philosophy: {
      eyebrow: '01 · Triết lý Giáo dục',
      headline: 'Việc học không chỉ dừng lại ở việc biết đáp án.',
      intro:
        'Sự thấu hiểu thực sự không thể sao chép từ một bản tóm tắt hay lời giải có sẵn. Nó hình thành khi người học dừng lại để xem vì sao một nguyên lý đứng vững và ranh giới của nó nằm ở đâu.',
      imageCaption: 'Sự truy vấn biến thông tin rời rạc thành tư duy hệ thống.',
      pillars: [
        {
          number: '01',
          title: 'Đặt câu hỏi',
          summary: 'Khơi dậy sự tò mò và năng lực đặt vấn đề.',
          detail:
            'Mọi khám phá bền vững đều bắt đầu từ một câu hỏi đúng trọng tâm. Thay vì vội vàng tìm đáp án bề mặt, Socratia giúp bạn tách bạch điều chưa rõ.',
        },
        {
          number: '02',
          title: 'Thấu hiểu',
          summary: 'Khám phá bản chất khái niệm và mối liên hệ.',
          detail:
            'Kiến thức học vẹt nhanh chóng phai mờ. Khi lần theo nguyên nhân, cơ chế và phản ví dụ, khái niệm mới tự nhiên gắn kết với vốn hiểu biết sẵn có.',
        },
        {
          number: '03',
          title: 'Suy luận',
          summary: 'Phát triển tư duy độc lập và khả năng vận dụng.',
          detail:
            'Thước đo của việc học là những gì bạn tự tái lập được. Socratia rèn luyện năng lực lập luận để bạn ngày càng tự chủ hơn.',
        },
      ],
    },
    process: {
      eyebrow: '02 · Cách Socratia Vận hành',
      headline: 'Một Môi trường cho Việc học Chiều sâu.',
      intro:
        'Thay vì thay thế nỗ lực học tập bằng đường tắt, Socratia tổ chức buổi học theo chu trình bốn bước của sự truy vấn và phản tư.',
      note: 'Quy trình học tập dự kiến xoay quanh đối thoại Socratic.',
      steps: [
        {
          id: 'discover',
          number: '01',
          title: 'Khám phá',
          subtitle: 'Định hình chủ đề hoặc khái niệm',
          description:
            'Bắt đầu từ một đoạn tài liệu, bài toán hoặc câu hỏi trong giáo trình của bạn và xác định điểm mấu chốt cần làm rõ.',
          sampleQuestion:
            'Vì sao quang hợp cần thêm một giai đoạn thứ hai sau khi đã thu nhận năng lượng ánh sáng?',
          sampleGuidance:
            'Hãy để ý sản phẩm của pha sáng là các chất mang năng lượng ngắn hạn. Tế bào sẽ lưu trữ năng lượng đó dưới dạng ổn định như thế nào?',
        },
        {
          id: 'understand',
          number: '02',
          title: 'Thấu hiểu',
          subtitle: 'Giải thích có cấu trúc và gợi mở',
          description:
            'Kiểm tra từng giả định theo trình tự. Thay vì giải hộ toàn bộ, Socratia đưa ra manh mối bám sát tài liệu.',
          sampleQuestion:
            'Có phải vì ATP và NADPH phân hủy nhanh nên không thể dự trữ lâu dài không?',
          sampleGuidance:
            'Chính xác. Bây giờ hãy theo dõi đường đi của CO2 trong chu trình Calvin để xem phân tử nào tạo ra đường 3 carbon ổn định.',
        },
        {
          id: 'practice',
          number: '03',
          title: 'Thực hành',
          subtitle: 'Kiểm chứng hiểu biết chủ động',
          description:
            'Củng cố tư duy qua các câu hỏi gợi nhớ chủ động và tình huống biến đổi nhằm phát hiện lỗ hổng kiến thức.',
          sampleQuestion:
            'Nếu hoạt tính RuBisCO giảm mạnh khi cây thiếu nước, lượng G3P tạo thành sẽ thay đổi ra sao?',
          sampleGuidance:
            'Hãy dự đoán tác động dây chuyền lên cả quá trình tổng hợp glucose và tái sinh RuBP trước khi đối chiếu tài liệu.',
        },
        {
          id: 'reflect',
          number: '04',
          title: 'Phản tư',
          subtitle: 'Nhận diện lỗ hổng và tối ưu chiến lược',
          description:
            'Nhìn lại bước nào bạn suy luận trôi chảy và bước nào còn ngập ngừng để định hướng rõ ràng cho lần ôn tập tiếp theo.',
          sampleQuestion:
            'Giai đoạn nào trong chu trình bạn cảm thấy khó tự giải thích lại mà không nhìn ghi chú nhất?',
          sampleGuidance:
            'Hãy ưu tiên ôn ngắn giai đoạn tái sinh RuBP thay vì đọc lại toàn bộ chương từ đầu.',
        },
      ],
    },
    methodology: {
      eyebrow: '03 · Phương pháp Học tập',
      headline: 'Xây dựng Dựa trên Cách Con người Học.',
      intro:
        'Socratia vận dụng các nguyên lý khoa học nhận thức đã được kiểm chứng, chuyển hóa thành thói quen học tập nhẹ nhàng mỗi ngày.',
      principles: [
        {
          number: '01',
          name: 'Active Recall (Gợi nhớ chủ động)',
          explanation:
            'Tự truy xuất kiến thức từ trí nhớ giúp củng cố liên kết thần kinh hiệu quả hơn nhiều so với việc đọc lướt lại ghi chú.',
        },
        {
          number: '02',
          name: 'Spaced Repetition (Lặp lại ngắt quãng)',
          explanation:
            'Ôn lại khái niệm đúng thời điểm sắp quên giúp ghi nhớ bền vững dài hạn với ít thời gian hơn.',
        },
        {
          number: '03',
          name: 'Cognitive Load Theory (Lý thuyết Tải nhận thức)',
          explanation:
            'Chia nhỏ ý tưởng mạch lạc giúp tránh quá tải trí nhớ làm việc và giữ sự tập trung vào bản chất.',
        },
        {
          number: '04',
          name: 'Scaffolding (Giàn giáo hỗ trợ)',
          explanation:
            'Cung cấp mức gợi ý vừa đủ khi bạn gặp trở ngại và giảm dần hỗ trợ khi bạn đã vững vàng.',
        },
        {
          number: '05',
          name: 'Formative Assessment (Đánh giá quá trình)',
          explanation:
            'Kiểm tra nhẹ nhàng ngay trong lúc học giúp phát hiện sớm hiểu lầm trước kỳ thi thực tế.',
        },
        {
          number: '06',
          name: 'Metacognition (Siêu nhận thức)',
          explanation:
            'Giúp bạn tự quan sát cách mình tư duy, nhận ra ảo giác "tưởng đã hiểu" và điều chỉnh phương pháp.',
        },
        {
          number: '07',
          name: 'Inquiry-based Learning (Học qua truy vấn)',
          explanation:
            'Đặt câu hỏi mở và quá trình tự khám phá làm động lực trung tâm cho mỗi phiên học.',
        },
      ],
    },
    roleOfAi: {
      eyebrow: '04 · Vai trò của AI',
      headline: 'AI Nên Giúp Bạn Tư duy, Không Phải Tư duy Thay Bạn.',
      intro:
        'Phần lớn công cụ AI tối ưu tốc độ bằng cách lược bỏ nỗ lực. Socratia giữ lại nỗ lực có giá trị—dùng trí tuệ nhân tạo để soi sáng tư duy của bạn.',
      leftHeader: 'Công cụ AI Thông thường',
      rightHeader: 'Cách tiếp cận của Socratia',
      items: [
        {
          pillar: 'Giải thích có cấu trúc',
          passiveWay: 'Trả về một khối văn bản dài dễ tạo cảm giác đã hiểu khi đọc lướt.',
          socraticWay: 'Mở dần khái niệm từng bước tương ứng với mức độ nắm bắt hiện tại.',
        },
        {
          pillar: 'Đặt câu hỏi gợi mở',
          passiveWay: 'Giải trọn vẹn bài tập ngay lập tức khiến người học phụ thuộc.',
          socraticWay: 'Đặt câu hỏi định hướng để bạn tự tìm ra bước giải tiếp theo.',
        },
        {
          pillar: 'Hỗ trợ thích ứng',
          passiveWay: 'Trả lời mọi người học bằng cùng một giọng điệu và độ sâu.',
          socraticWay: 'Điều chỉnh độ rõ ràng, nhịp độ và ví dụ theo nền tảng của bạn.',
        },
        {
          pillar: 'Khám phá tri thức',
          passiveWay: 'Đưa ra câu trả lời rời rạc, tách khỏi tài liệu nguồn.',
          socraticWay: 'Neo câu hỏi vào khái niệm cốt lõi, giả định và dẫn chứng.',
        },
        {
          pillar: 'Thực hành & Phản hồi',
          passiveWay: 'Khuyến khích sao chép thụ động mà không kiểm chứng trí nhớ.',
          socraticWay: 'Chuyển ý chính thành bài tập gợi nhớ chủ động và phản hồi kịp thời.',
        },
        {
          pillar: 'Tư duy độc lập',
          passiveWay: 'Làm tăng sự phụ thuộc vào công cụ qua từng bài tập.',
          socraticWay: 'Xây dựng thói quen phân tích riêng để bạn ít phụ thuộc vào AI hơn.',
        },
      ],
    },
    repository: {
      eyebrow: '05 · Kho tài liệu tích hợp',
      headline: 'Kho tài liệu tích hợp Google NotebookLM',
      description:
        'Truy cập trực tiếp kho học liệu chọn lọc của Socratia được liên kết trên Google NotebookLM. Khám phá tài liệu nguồn, hệ thống ghi chú khái niệm và mạch tổng hợp tri thức song hành cùng quá trình tự vấn.',
      notebookUrl:
        'https://notebook.google.com/notebook/787a541d-62d5-4c2c-98a5-3ace3de112b1',
      platformLabel: 'Google NotebookLM · Liên kết nguồn',
      openCta: 'Mở Kho tài liệu NotebookLM',
      copyCta: 'Sao chép liên kết',
      copiedCta: 'Đã sao chép',
      directLinkLabel: 'Đường dẫn Notebook đã tích hợp',
      highlights: [
        {
          number: '01',
          title: 'Hệ thống tài liệu chọn lọc',
          detail:
            'Tập hợp tài liệu nền tảng, khung khái niệm và nguồn tham khảo được sắp xếp mạch lạc trong một notebook thống nhất.',
        },
        {
          number: '02',
          title: 'Đối chiếu bám sát nguồn gốc',
          detail:
            'Mọi giải thích và liên kết ý tưởng đều hướng về văn bản gốc, hỗ trợ kiểm chứng thay vì tiếp nhận thụ động.',
        },
        {
          number: '03',
          title: 'Truy cập trực tiếp & liền mạch',
          detail:
            'Mở ngay Google NotebookLM trong tab mới để tra cứu song song trong lúc học tập cùng Socratia.',
        },
      ],
    },
    finalCta: {
      headline: 'Hành trình Thấu hiểu của Bạn Bắt đầu Tại đây.',
      supporting: 'Khám phá một cách học khác biệt. Từng câu hỏi một.',
      closingStatement:
        'Tri thức bắt đầu từ một câu hỏi. Sự thấu hiểu bắt đầu khi ta học cách đặt những câu hỏi sâu sắc hơn.',
      primaryCta: 'Bước vào Socratia',
      secondaryCta: 'Về đầu trang',
    },
    footer: {
      description:
        'Môi trường học tập thích ứng lấy cảm hứng từ phương pháp Socratic—xây dựng cho sự rõ ràng, tò mò trí tuệ và tư duy độc lập.',
      navTitle: 'Điều hướng',
      legalTitle: 'Thông tin',
      contactLabel: 'Liên hệ (Placeholder)',
      contactPlaceholder: 'hello@socratia.example',
      privacyPlaceholder: 'Chính sách Bảo mật (Placeholder)',
      termsPlaceholder: 'Điều khoản Sử dụng (Placeholder)',
      copyright: '© 2026 Socratia. Bảo lưu mọi quyền.',
      languageLabel: 'Ngôn ngữ',
    },
  },
};
