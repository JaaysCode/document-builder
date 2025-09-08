

import Link from "next/link";

type SubCategoryType = {
    title: string;
    slug: string;
};

type CategoryType = {
    category: string;
    subcategories: SubCategoryType[];
};

interface CategoryListProps {
    categories: CategoryType[];
}

export default function CategoryList({ categories }: CategoryListProps) {
    return (
        <div>
            {categories.map((cat, i) => (
                <div key={i} className="mb-6">
                    <h2 className="font-bold text-lg">{cat.category}</h2>
                    <ul className="ml-6 list-disc">
                        {cat.subcategories.map((sub, j) => (
                            <li key={j}>
                                <Link href={`/documentos/${sub.slug}`} className="text-blue-600 hover:underline">
                                    {sub.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}