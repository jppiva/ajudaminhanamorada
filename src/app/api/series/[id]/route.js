import { NextResponse } from "next/server";
import { loadSeries, writeSeries } from '@/data/series-store';

export async function GET(_request, { params }) {
    const { id } = await params;
    const series = await loadSeries();
    const character = series.find((item) => item.id === id);

    if (!character) {
        return NextResponse.json({ message: 'Série não encontrada.' }, { status: 404 });
    }

    return NextResponse.json(character);
}

export async function PUT(request, { params }) {
    const { id } = await params;
    const values = await request.json();

    if (!values || typeof values !== 'object' || Array.isArray(values) ||
        typeof values.name !== 'string' || !values.name.trim()) {
        return NextResponse.json(
            { message: 'O nome da série é obrigatório.' },
            { status: 400 }
        );
    }

    const series = await loadSeries();
    const index = series.findIndex((item) => item.id === id);

    if (index === -1) {
        return NextResponse.json({ message: 'Série não encontrada.' }, { status: 404 });
    }

    series[index] = { ...series[index], ...values, id };
    await writeSeries(series);

    return NextResponse.json(series[index]);
}

export async function DELETE(_request, { params }) {
    const { id } = await params;
    const series = await loadSeries();
    const filteredSeries = series.filter((item) => item.id !== id);

    if (filteredSeries.length === series.length) {
        return NextResponse.json({ message: 'Série não encontrada.' }, { status: 404 });
    }

    await writeSeries(filteredSeries);
    return NextResponse.json({ message: 'Série removida com sucesso.' });
}