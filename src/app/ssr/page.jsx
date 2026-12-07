"use client";

import { useEffect, useState } from "react";
import { Card, Input, Skeleton, Empty, message } from "antd";
import { refreshSeriesCache } from '@/data/series-cache';

export default function GetPage() {
  const [harry, setHarry] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    async function carregarPersonagens() {
      try {
        setHarry(await refreshSeriesCache());
      } catch (error) {
        console.error("Erro ao carregar:", error);
        message.error("Não foi possível carregar as séries locais.");
      } finally {
        setLoading(false);
      }
    }

    carregarPersonagens();
  }, []);

  const personagensFiltrados = harry.filter((item) =>
    item.name?.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <main style={{ padding: 24 }}>
      <h1>Séries cadastradas localmente</h1>

      <p>Total de personagens: {personagensFiltrados.length}</p>

      <Input
        placeholder="Buscar série pelo nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        allowClear
        style={{ marginBottom: 24, maxWidth: 400 }}
      />

      {loading ? (
        <Skeleton active />
      ) : personagensFiltrados.length === 0 ? (
        <Empty description="Nenhum personagem encontrado" />
      ) : (
        personagensFiltrados.map((item) => (
          <Card key={item.id} title={item.name} style={{ marginBottom: 16 }}>
            <p>Espécie: {item.species}</p>
            <p>Gênero: {item.gender}</p>
            <p>Casa: {item.house}</p>
            <p>Data de nascimento: {item.dateOfBirth}</p>
            <p>Ano de nascimento: {item.yearOfBirth}</p>
            <p>É bruxo? {item.wizard ? "Sim" : "Não"}</p>
            <p>Linhagem: {item.ancestry}</p>
            <p>Cor dos olhos: {item.eyeColour}</p>
            <p>Cor do cabelo: {item.hairColour}</p>
            <p>Patrono: {item.patronus}</p>
            <p>Ator: {item.actor}</p>
            <p>Está vivo? {item.alive ? "Sim" : "Não"}</p>
          </Card>
        ))
      )}
    </main>
  );
}
