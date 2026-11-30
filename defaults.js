window.DRAVO_DEFAULTS = {
  freeShippingThreshold:0,
  shippingRates: "القاهرة|الجيزة|الإسكندرية|الدقهلية|البحر الأحمر|البحيرة|الفيوم|الغربية|الإسماعيلية|المنوفية|المنيا|القليوبية|الوادي الجديد|السويس|أسوان|أسيوط|بني سويف|بورسعيد|دمياط|الشرقية|جنوب سيناء|كفر الشيخ|مطروح|الأقصر|قنا|شمال سيناء|سوهاج".split("|").map(function(n){return {name:n,price:n==="القاهرة"||n==="الجيزة"?70:100}}),
  tiktokUrl: "", tiktokVisible: false,
  instagramUrl: "", instagramVisible: false,
  facebookUrl: "", facebookVisible: false,
  aboutTitle: "عن DRAVO",
  aboutText: "DRAVO براند ملابس بيقدملك ستايل عصري بأسعار تناسبك.\nبنختار التشكيلة بعناية وبنضيف قطع جديدة باستمرار.\nالطلب سهل: تختار القطعة، وتكلمنا على واتساب، وتدفع بالطريقة اللي تريحك.",
  contactTitle: "تواصل معنا",
  contactText: "عندك سؤال عن مقاس أو طلب؟ كلمنا على واتساب وهنرد عليك.",
  aboutHighlights: "ستايل عصري|أسعار مناسبة|طلب سهل على واتساب"
};
