import { useEffect, useState } from 'react';
import { buscarTodasEmpresas, criarEmpresa, atualizarEmpresa, deletarEmpresa, type Empresa } from '../../services/empresaService';
import { Modal, Button, Form, Table, Card } from 'react-bootstrap';

function Empresas() {
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [empresaAtual, setEmpresaAtual] = useState<Partial<Empresa>>({});
  const [isEdit, setIsEdit] = useState(false);

  const carregarEmpresas = async () => {
    try {
      const res = await buscarTodasEmpresas();
      setEmpresas(res);
    } catch (error) {
      console.error("Falha ao carregar empresas:", error);
    }
  };

  useEffect(() => {
    carregarEmpresas();
  }, []);

  const handleClose = () => {
    setShowModal(false);
    setEmpresaAtual({});
    setIsEdit(false);
  };

  const handleShow = (empresa?: Empresa) => {
    setEmpresaAtual(empresa || {});
    setIsEdit(!!empresa);
    setShowModal(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEmpresaAtual({ ...empresaAtual, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await atualizarEmpresa(empresaAtual.id!, empresaAtual as Omit<Empresa, 'id'>);
      } else {
        await criarEmpresa(empresaAtual as Omit<Empresa, 'id'>);
      }
      carregarEmpresas();
      handleClose();
    } catch (error) {
      console.error("Falha ao salvar empresa:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja deletar esta empresa?')) {
      try {
        await deletarEmpresa(id);
        carregarEmpresas();
      } catch (error) {
        console.error("Falha ao deletar empresa:", error);
      }
    }
  };

  return (
    <>
      <Card bg="dark" text="white">
        <Card.Header>
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="mb-0">Gerenciamento de Empresas</h2>
            <Button variant="primary" onClick={() => handleShow()}>
              <i className="bi bi-plus-lg me-2"></i>Nova Empresa
            </Button>
          </div>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover variant="dark" responsive>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>CNPJ</th>
                <th className="text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {empresas.map((empresa) => (
                <tr key={empresa.id}>
                  <td>{empresa.id}</td>
                  <td>{empresa.nome}</td>
                  <td>{empresa.cnpj}</td>
                  <td className="text-center">
                    <Button variant="outline-warning" size="sm" onClick={() => handleShow(empresa)} className="me-2">
                      <i className="bi bi-pencil-fill"></i> Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(empresa.id)}>
                      <i className="bi bi-trash-fill"></i> Deletar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>{isEdit ? 'Editar Empresa' : 'Nova Empresa'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Nome</Form.Label>
              <Form.Control type="text" name="nome" value={empresaAtual.nome || ''} onChange={handleChange} placeholder="Digite o nome da empresa"/>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>CNPJ</Form.Label>
              <Form.Control type="text" name="cnpj" value={empresaAtual.cnpj || ''} onChange={handleChange} placeholder="Digite o CNPJ"/>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Cancelar</Button>
          <Button variant="primary" onClick={handleSubmit}>Salvar</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Empresas;