import type { Category } from "./category.interface";

export interface Product {
	id: number;
	name: string;
	price: number;
	short_desc: string;
	long_desc: string;
	sku: string;
	discount: number;
	images: string[];
	category_id: number;
	category: Category;
	created_at: string;
	updated_at: string;
}
