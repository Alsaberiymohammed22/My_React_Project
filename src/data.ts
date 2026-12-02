export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
};

export const categories = ["الكل", "قهوة ساخنة", "قهوة باردة", "حلويات"];

export const products: Product[] = [
  {
    id: 1, name: "إسبريسو مروه", category: "قهوة ساخنة",
    description: "جرعة مركزة بنكهة غنية ومتوازنة",
    price: 1800, tag: "الأكثر طلبًا",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2, name: "لاتيه كلاسيك", category: "قهوة ساخنة",
    description: "إسبريسو ناعم مع الحليب المبخر",
    price: 2200,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3, name: "آيس كوفي", category: "قهوة باردة",
    description: "قهوة باردة منعشة بلمسة مميزة",
    price: 2500, tag: "جديد",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4, name: "كيكة الشوكولاتة", category: "حلويات",
    description: "قطعة غنية تقدم مع قهوتك المفضلة",
    price: 2800,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85"
  }
];
