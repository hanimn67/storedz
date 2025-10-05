// file: types.ts

export interface Product {
  id: number;
    name: string;
      description: string;
        price: number;
          old_price?: number; // السعر القديم (اختياري)
            rating?: number; // التقييم (اختياري)
              review_count?: number; // عدد المراجعات (اختياري)
                image_url: string;
                  is_available: boolean;
                  }