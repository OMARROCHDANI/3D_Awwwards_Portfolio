// Qatar version: only the texts that differ from Morocco.
// Objects are merged into the base language; in lists, each item is merged
// with the item at the same position (null keeps the base item).
const en = {
  docTitle: "Tamkeen | Web Design Studio · Qatar",
  currency: "QAR",
  hero: { subTitle: "Web Design Studio · Qatar & Morocco" },
  packages: {
    list: [
      { price: "1,200" },
      {
        price: "2,900",
        items: [
          "Up to 5 pages",
          "Custom design and motion",
          "2 languages (Arabic and English)",
          "Google Business Profile setup (Maps)",
          "Domain, hosting and pro email",
          "2 rounds of changes, 30 days support",
        ],
      },
      { price: "6,500" },
    ],
  },
  faq: {
    list: [
      {
        answer:
          "Packages start at 1,200 QAR for a landing page, 2,900 QAR for a business website and 6,500 QAR for Premium 3D. After a short call you get a fixed price before we start.",
      },
      null,
      {
        answer:
          "50% to start and 50% when the website is ready, before it goes online. By bank transfer.",
      },
      {
        answer:
          "Yes, for the first year. After that you only renew the domain, around 60–150 QAR per year for a .com, or about 250 QAR for a .qa domain.",
      },
      null,
      {
        answer:
          "Online payment and e-commerce, logo creation and professional photos. We can quote them separately. Extra pages are 250 QAR each.",
      },
    ],
  },
  form: {
    budgetOptions: ["Under 2k QAR", "2k – 5k QAR", "5k QAR +", "Not sure yet"],
  },
  start: {
    docTitle: "Tamkeen | A website designed for your business in Qatar",
    subTitle: "Web Design Studio · Qatar & Morocco",
    words: ["restaurant", "salon", "clinic", "business"],
    price: "From 1,200 QAR · Ready in 7 days",
  },
};

const ar = {
  docTitle: "تمكين | تصميم مواقع احترافية في قطر",
  currency: "ريال",
  whatsappDefault: "السلام عليكم، أبغى موقعاً لمشروعي. ممكن نتكلم؟",
  hero: { subTitle: "استوديو تصميم مواقع · قطر والمغرب" },
  packages: {
    list: [
      { price: "1,200" },
      {
        price: "2,900",
        items: [
          "إلى 5 صفحات",
          "تصميم خاص بك وحركات سلسة",
          "بلغتين (عربي وإنجليزي)",
          "إنشاء ملفك التجاري على Google (الخرائط)",
          "الدومين والاستضافة وبريد باسم مشروعك",
          "مراجعتان للتعديلات ودعم لمدة 30 يوماً",
        ],
      },
      { price: "6,500" },
    ],
  },
  faq: {
    list: [
      {
        answer:
          "1,200 ريال لصفحة الهبوط، و2,900 ريال للموقع التعريفي، و6,500 ريال لباقة بريميوم 3D. وبعد مكالمة قصيرة يصلك سعر نهائي قبل أن نبدأ، بلا مفاجآت.",
      },
      null,
      {
        answer:
          "على دفعتين: 50% عند البدء، و50% عندما يجهز الموقع وقبل نشره. بتحويل بنكي.",
      },
      {
        answer:
          "نعم، للسنة الأولى. بعدها تجدّد الدومين فقط، بين 60 و150 ريالاً في السنة لدومين ‎.com، ونحو 250 ريالاً لدومين ‎.qa.",
      },
      null,
      {
        answer:
          "المتجر الإلكتروني والدفع أونلاين، وتصميم الشعار، والتصوير الاحترافي. نقدّم لها سعراً منفصلاً عند الطلب. والصفحة الإضافية بـ 250 ريالاً.",
      },
    ],
  },
  form: {
    budgetOptions: [
      "أقل من 2,000 ريال",
      "من 2,000 إلى 5,000 ريال",
      "أكثر من 5,000 ريال",
      "لم أحدد بعد",
    ],
  },
  start: {
    docTitle: "تمكين | تصميم مواقع احترافية في قطر",
    subTitle: "استوديو تصميم مواقع · قطر والمغرب",
    words: ["مطعمك", "صالونك", "عيادتك", "شركتك"],
    price: "ابتداءً من 1,200 ريال · جاهز خلال 7 أيام",
  },
};

export default { en, ar };
