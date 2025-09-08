
import DocumentList from "./DocumentList";

type Document = {
    title: string;
    slug: string;
};

type SubCategoryType = {
    title: string;
    documents: Document[];
};

interface SubCategoryProps {
    sub: SubCategoryType;
}

export default function SubCategory({ sub }: SubCategoryProps) {
    return (
        <div className="ml-4 mt-2">
            <h3 className="font-semibold">{sub.title}</h3>
            <DocumentList documents={sub.documents} />
        </div>
    );
}