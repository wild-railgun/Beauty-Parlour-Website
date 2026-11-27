/* =========================================================
   SALON DETAILS: edit this file to update the website.
   Everything below is SAMPLE data. Replace it before launch.
   ========================================================= */
window.SALON = {
  name: "Saru-J Signature Salon",
  shortName: "Saru-J",
  subtitle: "Signature Salon",
  tagline: "A calm, ladies-only beauty salon in F-10, Islamabad.",

  // Contact
  phoneDisplay: "+92 300 0000000",
  phoneLink: "+923000000000",
  whatsapp: "923000000000", // country code + number, digits only
  email: "hello@example.com",
  address: "F-10, Islamabad",
  mapQuery: "F-10, Islamabad, Pakistan",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",

  // Opening hours in Pakistan time, 24h format. Use null for a closed day.
  hours: [
    { day: "Sunday", open: "11:00", close: "20:00" },
    { day: "Monday", open: "11:00", close: "20:00" },
    { day: "Tuesday", open: "11:00", close: "20:00" },
    { day: "Wednesday", open: "11:00", close: "20:00" },
    { day: "Thursday", open: "11:00", close: "20:00" },
    { day: "Friday", open: "14:30", close: "20:00" },
    { day: "Saturday", open: "11:00", close: "21:00" },
  ],

  // Price list (PKR). Each price is shown as the starting price.
  services: [
    {
      id: "hair",
      title: "Hair",
      intro: "Cuts, colour and treatments suited to your hair type.",
      items: [
        { name: "Haircut & blow-dry", note: "Includes wash", price: 2500 },
        { name: "Blow-dry & styling", note: "Straight, waves or curls", price: 1500 },
        { name: "Root touch-up", price: 3500 },
        { name: "Full hair colour", note: "Depends on length", price: 7000 },
        { name: "Highlights / balayage", note: "Consultation advised", price: 12000 },
        { name: "Keratin treatment", price: 15000 },
        { name: "Protein hair mask", price: 3000 },
      ],
    },
    {
      id: "skin",
      title: "Skin & Facials",
      intro: "Gentle facials that leave your skin fresh and rested.",
      items: [
        { name: "Cleansing facial", note: "45 minutes", price: 2500 },
        { name: "Whitening & glow facial", note: "60 minutes", price: 4000 },
        { name: "Hydrating facial", note: "60 minutes", price: 5500 },
        { name: "Cleanup & polish", price: 1800 },
      ],
    },
    {
      id: "makeup",
      title: "Makeup",
      intro: "Soft, long-wearing looks for every occasion.",
      items: [
        { name: "Light party makeup", price: 5000 },
        { name: "Signature party makeup", note: "With lashes & hairstyle", price: 8500 },
        { name: "Engagement / Nikkah look", price: 18000 },
        { name: "Dupatta setting", price: 1000 },
      ],
    },
    {
      id: "nails",
      title: "Nails, Hands & Feet",
      intro: "Neat, polished and relaxing.",
      items: [
        { name: "Classic manicure", price: 1500 },
        { name: "Classic pedicure", price: 2000 },
        { name: "Gel polish", price: 2500 },
        { name: "Nail extensions", price: 5000 },
      ],
    },
    {
      id: "waxing",
      title: "Waxing & Threading",
      intro: "Quick, careful and hygienic.",
      items: [
        { name: "Eyebrow threading", price: 300 },
        { name: "Upper lip threading", price: 200 },
        { name: "Full face threading", price: 800 },
        { name: "Full arms wax", price: 1500 },
        { name: "Half legs wax", price: 1500 },
        { name: "Full body wax", price: 6000 },
      ],
    },
    {
      id: "mehndi",
      title: "Mehndi",
      intro: "Fresh henna designs, from simple to detailed.",
      items: [
        { name: "Simple design, one side", price: 800 },
        { name: "Party design, both hands", price: 2500 },
        { name: "Bridal mehndi", note: "Hands & feet", price: 12000 },
      ],
    },
  ],

  bridal: [
    {
      id: "bridal-mehndi",
      name: "Mehndi Bride",
      price: 20000,
      features: ["Fresh, dewy makeup", "Hairstyle with floral setting", "Dupatta & jewellery setting"],
    },
    {
      id: "bridal-barat",
      name: "Barat Bride",
      price: 45000,
      features: ["Signature bridal makeup", "Bridal hairstyle", "Lashes & nail polish", "Dupatta & jewellery setting"],
      featured: true,
    },
    {
      id: "bridal-walima",
      name: "Walima Bride",
      price: 35000,
      features: ["Soft glam makeup", "Elegant hairstyle", "Lashes & nail polish", "Dupatta & jewellery setting"],
    },
  ],

  // Gallery photos. Replace "src" with your own files, e.g. "images/bride-1.jpg".
  // category must be one of: makeup, hair, skin, nails, salon
  gallery: [
    { src: "1610173827043-9db50e0d8ef9", category: "makeup", alt: "Bride in red with traditional jewellery" },
    { src: "1521590832167-7bcbfaa6381f", category: "salon", alt: "Salon styling stations with rose chairs" },
    { src: "1560869713-7d0a29430803", category: "hair", alt: "Hair being curled with a styling iron" },
    { src: "1610992015732-2449b76344bc", category: "nails", alt: "Hands with a natural pink manicure" },
    { src: "1487412947147-5cebf100ffc2", category: "makeup", alt: "Lipstick being applied during a makeup session" },
    { src: "1616394584738-fc6e612e71b9", category: "skin", alt: "Face mask applied during a facial" },
    { src: "1522337360788-8b13dee7a37e", category: "hair", alt: "Long wavy hair seen from behind" },
    { src: "1519014816548-bf5fe059798b", category: "nails", alt: "Red nail art on long nails" },
    { src: "1633681926022-84c23e8cb2d6", category: "salon", alt: "Bright, modern salon interior" },
    { src: "1570172619644-dfd03ed5d881", category: "skin", alt: "Relaxing facial treatment" },
    { src: "1487412912498-0447578fcca8", category: "makeup", alt: "Eyeshadow palette and mirror" },
    { src: "1580618672591-eb180b1a973f", category: "hair", alt: "Stylist blow-drying a client's hair" },
    { src: "1607779097040-26e80aa78e66", category: "nails", alt: "Glossy neutral nail polish" },
  ],
};
