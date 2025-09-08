
import Link from 'next/link';

type Document = {
    title: string;
    slug: string;
};

interface DocumentListProps {
    documents: Document[];
}

export default function DocumentList({ documents }: DocumentListProps) {
    return (
        <ul className="list-disc ml-6">
            {documents.map((doc, i) => (
                <li key={i}>
                    <Link href={`/documentos/${doc.slug}`} className="text-blue-600 hover:underline">
                        {doc.title}
                    </Link>
                </li>
            ))}
        </ul>
    );
}
