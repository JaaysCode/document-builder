'use client';

import documentos from "@/../data/documentos.json";
import CertificacionLaboralForm, { getTemplate } from "@/components/forms/CertificacionLaboralForm";
import Navbar from "@/components/navbar/Navbar";
import { useState } from "react";
export default function Documents() {
    const [showCertForm, setShowCertForm] = useState(false);

    function handleCertClick(e: React.MouseEvent) {
        e.preventDefault();
        setShowCertForm(true);
    }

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
                <CertificacionLaboralForm
                    onSubmit={async (values) => {
                        try {
                            const res = await fetch("/api/generate", {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                    ...values,
                                    text: getTemplate(values),
                                    email: "documentbuilder51@gmail.com", //email de destino seria el de mauricio
                                }),
                            });

                            const result = await res.json();
                            if (result.ok) {
                                alert("Documento enviado a tu correo");
                            } else {
                                alert("Error al enviar el documento.");
                            }
                        } catch (error) {
                            console.log(error);
                            alert("Ocurrió un error al conectar con el servidor.");
                        }
                    }}
                />
            )}
        </>
    );
}


