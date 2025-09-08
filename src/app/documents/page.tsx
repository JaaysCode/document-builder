'use client';

import documentos from "@/../data/documentos.json";
import CertificacionLaboralForm from "@/components/forms/CertificacionLaboralForm";
import Navbar from "@/components/navbar/Navbar";
import { useState } from "react";


export default function Documents() {
    const [showCertForm, setShowCertForm] = useState(false);

    function handleCertClick(e: React.MouseEvent) {
        e.preventDefault();
        setShowCertForm(true);
    }

    // Render category list, but intercept click for Certificación laboral
    return (
        <>
            <Navbar />
            {!showCertForm ? (
                <div>
                    {documentos.map((cat, i) => (
                        <div key={i} className="mb-6">
                            <h2 className="font-bold text-lg">{cat.category}</h2>
                            <ul className="ml-6 list-disc">
                                {cat.subcategories.map((sub, j) => (
                                    <li key={j}>
                                        {sub.slug === "certificacion-laboral" ? (
                                            <a
                                                href="#"
                                                className="text-blue-600 hover:underline"
                                                onClick={handleCertClick}
                                            >
                                                {sub.title}
                                            </a>
                                        ) : (
                                            <a
                                                href={`/documentos/${sub.slug}`}
                                                className="text-blue-600 hover:underline"
                                            >
                                                {sub.title}
                                            </a>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            ) : (
                <CertificacionLaboralForm onSubmit={(values) => {
                    // Aquí puedes manejar la generación del documento
                    alert("Datos enviados: " + JSON.stringify(values, null, 2));
                }} />
            )}
        </>
    );
}


