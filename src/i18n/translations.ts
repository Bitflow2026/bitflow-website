export type Lang = "en" | "ar";

export const translations = {
  en: {
    nav: {
      about: "About",
      services: "Services",
      work: "Work",
      contact: "Contact",
      getStarted: "Get Started",
    },
    hero: {
      subtitle: "Business Digitalization & Internal Systems",
      titleLine1: "Your partner for",
      titleLine2: "business workflow",
      titleHighlight: "solutions.",
      description:
        "BITflow builds custom internal systems that eliminate manual work, unify your data, and give your team the tools to operate at scale — without the enterprise price tag.",
      seeWork: "See Our Work",
      startProject: "Start a Project",
    },
    about: {
      subtitle: "About BITflow",
      heading: "We build the systems that move your business.",
      p1: "BITflow was founded on a simple belief: most businesses are sitting on enormous untapped potential — buried under spreadsheets, disconnected tools, and processes that haven't scaled with the company.",
      p2: "We build the internal systems that change that. Custom dashboards, automated workflows and data pipelines — all designed and adapted to how your team actually works, not the other way around.",
      p3: "Our approach is direct and obsessive: we start by understanding your operations in depth, design a solution that solves the real problems, then build it to last. No bloat, no unnecessary complexity — just systems that flow.",
    },
    skills: {
      subtitle: "What We Do",
      heading: "Our services.",
      categories: [
        {
          category: "Internal Systems",
          items: ["Custom ERP Solutions", "Inventory Management", "HR & Payroll Tools", "Document Workflows"],
        },
        {
          category: "Data & Reporting",
          items: ["Live Dashboards", "Business Intelligence", "Automated Reports"],
        },
        {
          category: "Digitalization & Automation",
          items: ["Paper-to-Digital", "Legacy System Migration", "Process Automation"],
        },
      ],
    },
    projects: {
      subtitle: "Case Studies",
      heading: "Our most recent success story.",
      smb: "We work with <strong>small and medium-sized businesses</strong> — from solo founders to growing companies — that need enterprise-grade systems without the enterprise budget or complexity.",
      project: {
        title: "Baytcom Study Center",
        description:
          "A full internal management system for Baytcom, a growing study center running its operations across scattered spreadsheets and manual records. We built a unified platform covering student, teacher, and class management workflows, course and entrance tracking, sales and income monitoring, profit calculations, and monthly performance dashboards — plus a dedicated mobile app for teachers to log their classes and view their students on the go.",
        tags: ["Education ERP", "Student Management", "Dashboards", "Mobile App", "Sales Tracking"],
        result: "End-to-end digitalization of all center operations",
        cta: "Build Something Similar",
      },
    },
    contactInfo: {
      subtitle: "Contact",
      heading: "Get in touch.",
      emailLabel: "Email",
      connectLabel: "Connect with us",
      responseLabel: "Response Time",
      responseValue: "Within 24 hours",
      responseNote: "We respond to every inquiry — no exceptions.",
    },
    contactForm: {
      subtitle: "Start a Project",
      heading: "Let's build your system.",
      description:
        "Tell us about your current processes and we'll show you exactly where BITflow can help you move faster.",
      nameLabel: "Your Name",
      emailLabel: "Email",
      companyLabel: "Company",
      messageLabel: "What do you need?",
      namePlaceholder: "Jane Smith",
      emailPlaceholder: "jane@company.com",
      companyPlaceholder: "Acme Corp",
      messagePlaceholder: "Tell us about your current processes and where you're feeling the friction...",
      submit: "Send Message",
      successTitle: "Message sent!",
      successNote: "We'll be in touch within 24 hours.",
    },
    footer: {
      copyright: "BITFLOW — ALL RIGHTS RESERVED",
    },
  },

  ar: {
    nav: {
      about: "من نحن",
      services: "خدماتنا",
      work: "أعمالنا",
      contact: "تواصل معنا",
      getStarted: "ابدأ الآن",
    },
    hero: {
      subtitle: "رقمنة الأعمال والأنظمة الداخلية",
      titleLine1: "شريكك في",
      titleLine2: "حلول سير العمل",
      titleHighlight: "لأعمالك.",
      description:
        "تبني BITflow أنظمة داخلية مخصصة تُلغي العمل اليدوي، وتوحّد بياناتك، وتمنح فريقك الأدوات اللازمة للعمل على نطاق واسع — دون تكاليف الشركات الكبرى.",
      seeWork: "شاهد أعمالنا",
      startProject: "ابدأ مشروعك",
    },
    about: {
      subtitle: "من نحن",
      heading: "نبني الأنظمة التي تُحرّك أعمالك.",
      p1: "تأسست BITflow على قناعة بسيطة: تمتلك معظم الشركات طاقات كامنة ضخمة لم تُستثمر بعد، مدفونة تحت جداول البيانات والأدوات المتفرقة والعمليات التي لم تواكب نمو الشركة.",
      p2: "نحن نبني الأنظمة الداخلية التي تغيّر هذا الواقع؛ لوحات تحكم مخصصة، وسير عمل مؤتمت، وقنوات بيانات متكاملة — جميعها مصممة بما يتوافق مع طريقة عمل فريقك، لا العكس.",
      p3: "نهجنا مباشر ودقيق: نبدأ بفهم عملياتك بعمق، ثم نصمم حلاً يعالج المشكلات الحقيقية، ثم نبنيه ليدوم. لا تعقيد زائد، ولا تفاصيل غير ضرورية — أنظمة تعمل بسلاسة فقط.",
    },
    skills: {
      subtitle: "خدماتنا",
      heading: "الخدمات التي نقدّمها.",
      categories: [
        {
          category: "الأنظمة الداخلية",
          items: ["أنظمة تخطيط موارد مخصصة", "إدارة المخزون", "أدوات الموارد البشرية والرواتب", "سير عمل المستندات"],
        },
        {
          category: "البيانات والتقارير",
          items: ["لوحات بيانات مباشرة", "ذكاء الأعمال", "تقارير مؤتمتة"],
        },
        {
          category: "الرقمنة والأتمتة",
          items: ["تحويل الأوراق إلى نظام رقمي", "ترحيل الأنظمة القديمة", "أتمتة العمليات"],
        },
      ],
    },
    projects: {
      subtitle: "دراسات حالة",
      heading: "أحدث قصص نجاحنا.",
      smb: "نعمل مع <strong>الشركات الصغيرة والمتوسطة</strong> — من المؤسسين المستقلين إلى الشركات النامية — التي تحتاج إلى أنظمة بمستوى الشركات الكبرى دون الميزانية أو التعقيد الذي يصاحبها.",
      project: {
        title: "مركز بيتكم التعليمي",
        description:
          "نظام إدارة داخلي متكامل لمركز بيتكم، مركز تعليمي متنامٍ كانت عملياته تُدار عبر جداول بيانات متفرقة وسجلات يدوية. قمنا ببناء منصة موحدة تغطي إدارة الطلاب والمعلمين والصفوف، وتتبع الدورات وحالات القبول، ومراقبة المبيعات والإيرادات، وحسابات الأرباح، ولوحات أداء شهرية — إضافة إلى تطبيق هاتف مخصص للمعلمين لتسجيل حصصهم والاطلاع على طلابهم أثناء التنقل.",
        tags: ["نظام تعليمي متكامل", "إدارة الطلاب", "لوحات بيانات", "تطبيق هاتف", "تتبع المبيعات"],
        result: "رقمنة شاملة لجميع عمليات المركز",
        cta: "ابنِ نظاماً مماثلاً",
      },
    },
    contactInfo: {
      subtitle: "تواصل معنا",
      heading: "تواصلوا معنا.",
      emailLabel: "البريد الإلكتروني",
      connectLabel: "تواصلوا معنا",
      responseLabel: "زمن الاستجابة",
      responseValue: "خلال 24 ساعة",
      responseNote: "نستجيب لكل استفسار دون استثناء.",
    },
    contactForm: {
      subtitle: "ابدأ مشروعاً",
      heading: "لنبنِ نظامك معاً.",
      description:
        "أخبرنا عن عملياتك الحالية، وسنوضح لك بدقة أين يمكن لـ BITflow أن تساعدك على العمل بسرعة أكبر.",
      nameLabel: "الاسم الكامل",
      emailLabel: "البريد الإلكتروني",
      companyLabel: "اسم الشركة",
      messageLabel: "ماذا تحتاج؟",
      namePlaceholder: "محمد أحمد",
      emailPlaceholder: "mohammed@company.com",
      companyPlaceholder: "اسم الشركة",
      messagePlaceholder: "أخبرنا عن عملياتك الحالية والتحديات التي تواجهها...",
      submit: "إرسال الرسالة",
      successTitle: "تم إرسال رسالتك!",
      successNote: "سنتواصل معك خلال 24 ساعة.",
    },
    footer: {
      copyright: "BITFLOW — جميع الحقوق محفوظة",
    },
  },
};

export type Translations = typeof translations.en;
