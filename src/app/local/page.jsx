'use client';

import { Empty, message } from 'antd';
import { useEffect, useState } from 'react';
import { readCachedSeries } from '@/data/series-cache';

export default function LocalPage() {
    const [characters, setCharacters] = useState([]);

    useEffect(() => {
        try {
            setCharacters(readCachedSeries());
        } catch (error) {
            console.error('Erro ao carregar dados locais:', error);
            message.error('Não foi possível carregar os dados locais.');
        }
    }, []);

    return (
        <main>
            <h2>GET - Local</h2>
            <p>Personagens armazenados neste navegador, sem chamada à API.</p>
            {characters.length === 0 ? (
                <Empty description="Nenhum personagem salvo" />
            ) : (
                <ul>
                    {characters.map((character) => (
                        <li key={character.id}>{character.name}</li>
                    ))}
                </ul>
            )}
        </main>
    );
}
