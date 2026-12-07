"use client";

import FormModal from "@components/FormModal";
import { Button, Card, Popconfirm, Skeleton } from "antd";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { cacheSeries, readCachedSeries } from '@/data/series-cache';

export default function ReadByIdPage() {
  const { id } = useParams();
  const [harry, setHarry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function buscarHarry() {
      try {
        const response = await axios.get(`/api/series/${id}`);
        setHarry(response.data);
        const series = readCachedSeries();
        cacheSeries([...series.filter((item) => item.id !== id), response.data]);
      } catch (error) {
        toast.error("Série não encontrada.", { id: "read-id" });
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    buscarHarry();
  }, [id]);

  const handleUpdate = async (values) => {
    setSaving(true);

    try {
      const response = await axios.put(`/api/series/${id}`, values);
      setHarry(response.data);
      const series = readCachedSeries();
      cacheSeries(series.some((item) => item.id === id)
        ? series.map((item) => item.id === id ? response.data : item)
        : [...series, response.data]);
      setEditOpen(false);
      toast.success("Série atualizada com sucesso.", { id: "update-success" });
    } catch (error) {
      toast.error("Erro ao atualizar série.", { id: "update-error" });
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await axios.delete(`/api/series/${id}`);
      setHarry(null);
      cacheSeries(readCachedSeries().filter((item) => item.id !== id));
      toast.success("Série removida com sucesso.", { id: "delete-success" });
    } catch (error) {
      toast.error("Erro ao remover série.", { id: "delete-error" });
      console.error(error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main>
      <h2>Get By Id - read{harry && `: ${harry.name}`}</h2>

      {loading ? (
        <div className="skeleton">
          <Skeleton active />
        </div>
      ) : (
        harry && (
          <>
            <Card title={harry.name}>
              <p>Nomes alternativos: {harry.alternate_names?.join(", ") || "Nenhum"}</p>
              <p>Espécie: {harry.species}</p>
              <p>Gênero: {harry.gender}</p>
              <p>Casa: {harry.house}</p>
              <p>Data de nascimento: {harry.dateOfBirth}</p>
              <p>Ano de nascimento: {harry.yearOfBirth}</p>
              <p>É bruxo? {harry.wizard ? "Sim" : "Não"}</p>
              <p>Linhagem: {harry.ancestry}</p>
              <p>Cor dos olhos: {harry.eyeColour}</p>
              <p>Cor do cabelo: {harry.hairColour}</p>
              <p>
                Varinha: {harry.wand?.wood || "Não informado"},{" "}
                {harry.wand?.core || "não informada"}
                {harry.wand?.length ? `, ${harry.wand.length} polegadas` : ""}
              </p>
              <p>Patrono: {harry.patronus}</p>
              <p>Estudante de Hogwarts? {harry.hogwartsStudent ? "Sim" : "Não"}</p>
              <p>Funcionário de Hogwarts? {harry.hogwartsStaff ? "Sim" : "Não"}</p>
              <p>Ator: {harry.actor}</p>
              <p>Atores alternativos: {harry.alternate_actors?.join(", ") || "Nenhum"}</p>
              <p>Está vivo? {harry.alive ? "Sim" : "Não"}</p>
            </Card>

            <div className="actions">
              <Button type="primary" onClick={() => setEditOpen(true)}>
                Editar
              </Button>
              <Popconfirm
                title="Excluir personagem?"
                description="Esta ação não pode ser desfeita."
                onConfirm={handleDelete}
                okButtonProps={{ loading: deleting }}
                okText="Excluir"
                cancelText="Cancelar"
              >
                <Button danger>Excluir</Button>
              </Popconfirm>
            </div>

            <FormModal
              openModal={editOpen}
              character={harry}
              confirmLoading={saving}
              onSubmit={handleUpdate}
              onCancel={() => setEditOpen(false)}
            />
          </>
        )
      )}
    </main>
  );
}
