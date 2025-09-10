import { useState } from "react";

const initialValues = {
    activo: "activo", // "activo" o "inactivo"
    empresa: "",
    nit_empresa: "",
    nombre: "",
    cedula: "",
    fecha_ingreso: "",
    fecha_retiro: "",
    cargo: "",
    salario: "",
    desempeno: "",
    ciudad: "",
    dia: "",
    mes: "",
    anio: "",
    firma: "",
    nombre_representante: "",
    cargo_representante: "",
    telefono: "",
    correo: ""
};

const steps = [
    {
        label: "Situación laboral",
        fields: ["activo"],
    },
    {
        label: "Datos del trabajador",
        fields: ["nombre", "cedula", "cargo", "fecha_ingreso", "fecha_retiro"],
    },
    {
        label: "Datos de la empresa",
        fields: ["empresa", "nit_empresa", "salario", "desempeno", "ciudad", "dia", "mes", "anio"],
    },
    {
        label: "Datos del representante",
        fields: ["firma", "nombre_representante", "cargo_representante", "telefono", "correo"],
    },
];

export function getTemplate(values: typeof initialValues) {
    if (values.activo === "activo") {
        return `La empresa ${values.empresa}, identificada con NIT ${values.nit_empresa}, certifica que el(la) señor(a) ${values.nombre}, identificado(a) con cédula de ciudadanía No. ${values.cedula}, laboró en nuestra compañía desde el ${values.fecha_ingreso} desempeñando el cargo de ${values.cargo}.

Durante su permanencia, el(la) trabajador(a) devengó un salario mensual de ${values.salario} y cumplió con sus funciones de manera ${values.desempeno}.

Esta certificación se expide a solicitud del interesado, en ${values.ciudad}, a los ${values.dia} días del mes de ${values.mes} de ${values.anio}.

Atentamente,
${values.firma}
${values.nombre_representante}
${values.cargo_representante}
Teléfono: ${values.telefono}
Correo: ${values.correo}`;
    } else {
        return `La empresa ${values.empresa}, identificada con NIT ${values.nit_empresa}, certifica que el(la) señor(a) ${values.nombre}, identificado(a) con cédula de ciudadanía No. ${values.cedula}, laboró en nuestra compañía desde el ${values.fecha_ingreso} hasta el ${values.fecha_retiro}, desempeñando el cargo de ${values.cargo}.

Durante el tiempo de su vinculación el desempeño de sus labores fue ${values.desempeno}.

Esta certificación se expide a solicitud del interesado, en ${values.ciudad}, a los ${values.dia} días del mes de ${values.mes} de ${values.anio}.

Atentamente,
${values.firma}
${values.nombre_representante}
${values.cargo_representante}
Teléfono: ${values.telefono}
Correo: ${values.correo}`;
    }
}

export default function CertificacionLaboralForm({ onSubmit }: { onSubmit: (values: typeof initialValues) => void }) {
    const [values, setValues] = useState(initialValues);
    const [step, setStep] = useState(0);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    function handleRadioChange(e: React.ChangeEvent<HTMLInputElement>) {
        setValues({ ...values, activo: e.target.value });
    }

    function handleNext() {
        setStep((s) => Math.min(s + 1, steps.length - 1));
    }

    function handlePrev() {
        setStep((s) => Math.max(s - 1, 0));
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        onSubmit(values);
    }

    return (
        <div className="flex gap-8">
            <form onSubmit={handleSubmit} className="max-w-md p-4 bg-white rounded shadow">
                <h2 className="text-lg font-bold mb-4">Certificación Laboral</h2>
                <div className="mb-4 font-semibold">Paso {step + 1} de {steps.length}: {steps[step].label}</div>
                {steps[step].fields.map((key) => (
                    <div key={key} className="mb-3">
                        {key === "activo" ? (
                            <>
                                <label className="block font-medium mb-1">El trabajador para el cual se emite el certificado:</label>
                                <div>
                                    <label className="mr-4">
                                        <input
                                            type="radio"
                                            name="activo"
                                            value="activo"
                                            checked={values.activo === "activo"}
                                            onChange={handleRadioChange}
                                        /> Aún trabaja para su empleador
                                    </label>
                                    <label>
                                        <input
                                            type="radio"
                                            name="activo"
                                            value="inactivo"
                                            checked={values.activo === "inactivo"}
                                            onChange={handleRadioChange}
                                        /> Ya no trabaja para su empleador
                                    </label>
                                </div>
                            </>
                        ) : (
                            <>
                                <label className="block font-medium mb-1" htmlFor={key}>{key.replace(/_/g, " ")}</label>
                                <input
                                    type={key.includes("fecha") ? "date" : "text"}
                                    id={key}
                                    name={key}
                                    value={values[key as keyof typeof initialValues]}
                                    onChange={handleChange}
                                    className="w-full border px-2 py-1 rounded"
                                    required={key !== "fecha_retiro" && key !== "firma" && key !== "telefono" && key !== "correo"}
                                />
                            </>
                        )}
                    </div>
                ))}
                <div className="flex gap-2 mt-6">
                    {step > 0 && (
                        <button type="button" className="bg-gray-200 px-4 py-2 rounded" onClick={handlePrev}>Anterior</button>
                    )}
                    {step < steps.length - 1 ? (
                        <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded" onClick={handleNext}>Siguiente paso</button>
                    ) : (
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Generar documento</button>
                    )}
                </div>
            </form>
            <div className="flex-1 p-4 bg-gray-50 rounded shadow">
                <h3 className="font-semibold mb-2">Vista previa</h3>
                <pre className="whitespace-pre-wrap text-sm">{getTemplate(values)}</pre>
            </div>
        </div>
    );
}
