
"use client";

import { Form, Input, InputNumber, Modal, Switch } from "antd";

export default function FormModal({
    openModal,
    character,
    confirmLoading,
    onSubmit,
    onCancel
}) {
    const [form] = Form.useForm();

    return (
        <Modal
            open={openModal}
            title={character ? "Editar personagem" : "Criar personagem"}
            centered
            onOk={() => form.submit()}
            onCancel={onCancel}
            confirmLoading={confirmLoading}
            destroyOnHidden
        >
            <Form
                form={form}
                layout="vertical"
                initialValues={character}
                onFinish={onSubmit}
            >
                <Form.Item
                    name="name"
                    label="Nome"
                    rules={[{
                        required: true,
                        message: "Nome obrigatório."
                    }]}
                >
                    <Input placeholder="Ex: Harry Potter" />
                </Form.Item>

                <Form.Item name="species" label="Espécie">
                    <Input placeholder="Ex: human" />
                </Form.Item>

                <Form.Item name="gender" label="Gênero">
                    <Input placeholder="Ex: male" />
                </Form.Item>

                <Form.Item name="house" label="Casa">
                    <Input placeholder="Ex: Gryffindor" />
                </Form.Item>

                <Form.Item name="dateOfBirth" label="Data de nascimento">
                    <Input placeholder="Ex: 31-07-1980" />
                </Form.Item>

                <Form.Item name="yearOfBirth" label="Ano de nascimento">
                    <InputNumber
                        placeholder="Ex: 1980"
                        style={{ width: "100%" }}
                    />
                </Form.Item>

                <Form.Item name="wizard" label="É bruxo?" valuePropName="checked">
                    <Switch />
                </Form.Item>

                <Form.Item name="ancestry" label="Linhagem">
                    <Input placeholder="Ex: half-blood" />
                </Form.Item>

                <Form.Item name="eyeColour" label="Cor dos olhos">
                    <Input placeholder="Ex: green" />
                </Form.Item>

                <Form.Item name="hairColour" label="Cor do cabelo">
                    <Input placeholder="Ex: black" />
                </Form.Item>

                <Form.Item name="patronus" label="Patrono">
                    <Input placeholder="Ex: stag" />
                </Form.Item>

                <Form.Item name="actor" label="Ator">
                    <Input placeholder="Ex: Daniel Radcliffe" />
                </Form.Item>

                <Form.Item name="alive" label="Está vivo?" valuePropName="checked">
                    <Switch />
                </Form.Item>

            </Form>
        </Modal>
    );
}
