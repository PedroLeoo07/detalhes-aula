"use client";

import { useEffect, useState } from "react";
import Link from "next/link"; // Importação adicionada

export default function Lista() {
    const [colecoes, setColecoes] = useState([]);
    const [erro, setErro] = useState(null); // Estado para erro

    useEffect(() => {
        const fetchData = async () => {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL;
            if (!apiUrl) {
                setErro("Variável de ambiente NEXT_PUBLIC_API_URL não definida.");
                return;
            }
            try {
                const response = await fetch(`${apiUrl}/collections`);
                if (!response.ok) {
                    throw new Error("Erro ao buscar dados da API.");
                }
                const data = await response.json();
                setColecoes(data);
            } catch (err) {
                setErro("Falha ao buscar dados. Verifique a API.");
            }
        };
        fetchData();
    }, []);

    return (
        <div>
            <h1>Página de Lista</h1>
            {erro && <div style={{ color: "red" }}>{erro}</div>}
            <ul>
                {colecoes.map((colecao) => (
                    <Link key={colecao.id} href={`/lista/${colecao.id}`}>
                        <li>{colecao.name}</li>
                    </Link>
                ))}
            </ul>
        </div>
    )
}