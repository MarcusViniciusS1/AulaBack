import { useEffect, useState } from 'react';
import { buscarTodasCampanhas, criarCampanha, atualizarCampanha, deletarCampanha, type Campanha, type CampanhaPayload } from '../../services/campanhaService';
import { Modal, Button, Form, Table, Card } from 'react-bootstrap';

function Campanhas() {
  const [campanhas, setCampanhas] = useState<Campanha[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [campanhaAtual, setCampanhaAtual] = useState<Partial<Campanha>>({});
  const [isEdit, setIsEdit] = useState(false);

  // Função para carregar as campanhas da API
  const carregarCampanhas = async () => {
    try {
      const res = await buscarTodasCampanhas();
      setCampanhas(res);
    } catch (error) {
      console.error("Falha ao carregar campanhas:", error);
    }
  };

  // Carrega os dados quando o componente é montado
  useEffect(() => {
    carregarCampanhas();
  }, []);

  // Funções para controlar o modal
  const handleClose = () => {
    setShowModal(false);
    setCampanhaAtual({});
    setIsEdit(false);
  };

  const handleShow = (campanha?: Campanha) => {
    // Se for para criar, seta um ID de empresa padrão (ajuste se necessário)
    setCampanhaAtual(campanha || { empresaId: 1 }); 
    setIsEdit(!!campanha);
    setShowModal(true);
  };

  // Atualiza o estado do formulário a cada mudança nos inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    // Converte o valor para número se o tipo for 'number'
    const valorProcessado = type === 'number' ? parseFloat(value) : value;
    setCampanhaAtual({ ...campanhaAtual, [name]: valorProcessado });
  };

  // Função para salvar (criar ou editar)
  const handleSubmit = async () => {
    try {
      const payload: CampanhaPayload = {
        nome: campanhaAtual.nome!,
        descricao: campanhaAtual.descricao!,
        dataInicio: campanhaAtual.dataInicio!,
        dataFim: campanhaAtual.dataFim!,
        orcamento: campanhaAtual.orcamento!,
        empresaId: campanhaAtual.empresaId! 
      };

      if (isEdit) {
        await atualizarCampanha(campanhaAtual.id!, payload);
      } else {
        await criarCampanha(payload);
      }
      carregarCampanhas(); // Atualiza a lista
      handleClose(); // Fecha o modal
    } catch (error) {
      console.error("Falha ao salvar campanha:", error);
      alert("Erro ao salvar campanha!");
    }
  };

  // Função para deletar
  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja deletar esta campanha?')) {
      try {
        await deletarCampanha(id);
        carregarCampanhas(); // Atualiza a lista
      } catch (error) {
        console.error("Falha ao deletar campanha:", error);
        alert("Erro ao deletar campanha!");
      }
    }
  };

  return (
    <>
      <Card bg="dark" text="white" className="border-secondary">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h2 className="mb-0">Gerenciamento de Campanhas</h2>
          <Button variant="primary" onClick={() => handleShow()}>
            <i className="bi bi-plus-lg me-2"></i>Criar Nova Campanha
          </Button>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover variant="dark" responsive>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Orçamento</th>
                <th>Início</th>
                <th>Fim</th>
                <th className="text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {campanhas.map((campanha) => (
                <tr key={campanha.id}>
                  <td>{campanha.id}</td>
                  <td>{campanha.nome}</td>
                  <td>{`R$ ${campanha.orcamento.toFixed(2)}`}</td>
                  <td>{new Date(campanha.dataInicio).toLocaleDateString()}</td>
                  <td>{new Date(campanha.dataFim).toLocaleDateString()}</td>
                  <td className="text-center">
                    <Button variant="outline-warning" size="sm" onClick={() => handleShow(campanha)} className="me-2">
                      <i className="bi bi-pencil-fill"></i> Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(campanha.id)}>
                      <i className="bi bi-trash-fill"></i> Deletar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Modal para Criar/Editar Campanhas */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>{isEdit ? 'Editar Campanha' : 'Nova Campanha'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Nome</Form.Label>
              <Form.Control type="text" name="nome" value={campanhaAtual.nome || ''} onChange={handleChange} placeholder="Nome da campanha"/>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Descrição</Form.Label>
              <Form.Control as="textarea" rows={3} name="descricao" value={campanhaAtual.descricao || ''} onChange={handleChange} placeholder="Descreva o objetivo da campanha"/>
            </Form.Group>
             <Form.Group className="mb-3">
              <Form.Label>Orçamento (R$)</Form.Label>
              <Form.Control type="number" name="orcamento" value={campanhaAtual.orcamento || ''} onChange={handleChange} placeholder="Ex: 5000.00"/>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Data de Início</Form.Label>
              <Form.Control type="date" name="dataInicio" value={campanhaAtual.dataInicio || ''} onChange={handleChange} />
            </Form.Group>
             <Form.Group className="mb-3">
              <Form.Label>Data de Fim</Form.Label>
              <Form.Control type="date" name="dataFim" value={campanhaAtual.dataFim || ''} onChange={handleChange} />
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

export default Campanhas;