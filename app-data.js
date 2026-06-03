const DEFAULT_PRODUCTS = [
  {
    id: "product-1",
    name: "มอนสเตอร่า",
    price: 450,
    stock: 12,
    category: "indoor",
    categoryLabel: "ในร่ม",
    difficulty: "มือใหม่",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&h=700&fit=crop",
    description: "ใบฉลุสวย เหมาะกับห้องรับแขกและมุมทำงาน",
    care: "วางในที่แสงรำไร รดน้ำเมื่อหน้าดินเริ่มแห้ง และเช็ดใบเดือนละ 1-2 ครั้ง",
    featured: true
  },
  {
    id: "product-2",
    name: "ยางอินเดีย",
    price: 390,
    stock: 9,
    category: "indoor",
    categoryLabel: "ในร่ม",
    difficulty: "มือใหม่",
    image: "https://images.unsplash.com/photo-1463154545680-d59320fd685d?w=900&h=700&fit=crop",
    description: "ไม้ใบสีเข้ม ทรงตั้งสวย เหมาะกับห้องทำงาน",
    care: "ชอบแสงสว่างทางอ้อม รดน้ำพอดีและหลีกเลี่ยงน้ำขัง",
    featured: true
  },
  {
    id: "product-3",
    name: "ไทรเกาหลี",
    price: 180,
    stock: 30,
    category: "outdoor",
    categoryLabel: "กลางแจ้ง",
    difficulty: "ปานกลาง",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=900&h=700&fit=crop",
    description: "ไม้พุ่มแน่น เหมาะสำหรับทำแนวรั้วธรรมชาติ",
    care: "ปลูกกลางแจ้ง รับแดดเต็มวัน ตัดแต่งทรงทุก 4-6 สัปดาห์",
    featured: true
  },
  {
    id: "product-4",
    name: "มะนาวแป้น",
    price: 220,
    stock: 18,
    category: "fruit",
    categoryLabel: "ไม้ผล",
    difficulty: "ปานกลาง",
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?w=900&h=700&fit=crop",
    description: "ไม้ผลกระถาง ให้ผลหอม เหมาะกับสวนครัวหลังบ้าน",
    care: "รับแดดจัด รดน้ำสม่ำเสมอ ใส่ปุ๋ยอินทรีย์ทุกเดือน",
    featured: false
  },
  {
    id: "product-5",
    name: "เฟื่องฟ้า",
    price: 160,
    stock: 22,
    category: "ornamental",
    categoryLabel: "ไม้ประดับ",
    difficulty: "มือใหม่",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&h=700&fit=crop",
    description: "ไม้ดอกสีสด ทนแดด เหมาะกับริมรั้วและระเบียง",
    care: "ชอบแดดจัด รดน้ำปานกลาง และตัดแต่งกิ่งหลังดอกโรย",
    featured: false
  },
  {
    id: "product-6",
    name: "พลูด่าง",
    price: 120,
    stock: 25,
    category: "ornamental",
    categoryLabel: "ไม้ประดับ",
    difficulty: "มือใหม่",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=900&h=700&fit=crop",
    description: "ไม้เลื้อยใบด่าง เลี้ยงง่าย โตไว เหมาะกับโต๊ะทำงาน",
    care: "อยู่ได้ทั้งดินและน้ำ วางแสงรำไร และเติมน้ำเมื่อระดับลด",
    featured: false
  }
];

const CATEGORY_LABELS = {
  all: "ทั้งหมด",
  indoor: "ในร่ม",
  outdoor: "กลางแจ้ง",
  fruit: "ไม้ผล",
  ornamental: "ไม้ประดับ"
};

window.DEFAULT_PRODUCTS = DEFAULT_PRODUCTS;
window.CATEGORY_LABELS = CATEGORY_LABELS;
