import { useEffect, useState } from "react";
import { buscarTodosUsuarios, criarOuAtualizarUsuario, deletarUsuario, type IUsuario } from "../../services/usuarioService";
import { buscarTodasEmpresas, type Empresa } from "../../services/empresaService";
import { Modal, Button, Form, Table, Card } from 'react-bootstrap';

function Usuario() {
  const [usuarios, setUsuarios] = useState<IUsuario[]>([]);
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [usuarioAtual, setUsuarioAtual] = useState<Partial<IUsuario>>({});
  const [isEdit, setIsEdit] = useState(false);

  const carregarDados = async () => {
    try {
      const [resUsuarios, resEmpresas] = await Promise.all([
        buscarTodosUsuarios(),
        buscarTodasEmpresas()
      ]);
      setUsuarios(resUsuarios);
      setEmpresas(resEmpresas);
    } catch (error) {
      console.error("Falha ao carregar dados:", error);
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const handleClose = () => {
    setShowModal(false);
    setUsuarioAtual({});
    setIsEdit(false);
  };

  const handleShow = (usuario?: IUsuario) => {
    setUsuarioAtual(usuario || { role: 'ROLE_USER', empresaId: empresas.length > 0 ? empresas[0].id : undefined });
    setIsEdit(!!usuario);
    setShowModal(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const valorProcessado = name === 'empresaId' ? parseInt(value, 10) : value;
    setUsuarioAtual({ ...usuarioAtual, [name]: valorProcessado });
  };

  const handleSubmit = async () => {
    if (!usuarioAtual.empresaId) {
      alert("Por favor, selecione uma empresa.");
      return;
    }
    if (!isEdit && (!usuarioAtual.senha || usuarioAtual.senha.trim() === '')) {
      alert("A senha é obrigatória para criar um novo utilizador.");
      return;
    }
    try {
      await criarOuAtualizarUsuario(usuarioAtual);
      carregarDados();
      handleClose();
    } catch (error) {
      console.error("Falha ao salvar utilizador:", error);
      alert("Erro ao salvar utilizador!");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem a certeza que deseja apagar este utilizador?')) {
      try {
        await deletarUsuario(id);
        carregarDados();
      } catch (error) {
        console.error("Falha ao apagar utilizador:", error);
        alert("Erro ao apagar utilizador!");
      }
    }
  };

  return (
    <>
      <Card bg="dark" text="white" className="border-secondary">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h2 className="mb-0">Gerenciamento de Usuários</h2>
          <Button variant="primary" onClick={() => handleShow()} disabled={empresas.length === 0}>
            <i className="bi bi-plus-lg me-2"></i>Novo Usuário
          </Button>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover variant="dark" responsive>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Email</th>
                <th>CPF</th>
                <th>Perfil</th>
                <th className="text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td>{usuario.id}</td>
                  <td>{usuario.nome}</td>
                  <td>{usuario.email}</td>
                  <td>{usuario.CPF}</td>
                  <td>{usuario.role}</td>
                  <td className="text-center">
                    <Button variant="outline-warning" size="sm" onClick={() => handleShow(usuario)} className="me-2">
                      <i className="bi bi-pencil-fill"></i> Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(usuario.id)}>
                      <i className="bi bi-trash-fill"></i> Apagar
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
          <Modal.Title>{isEdit ? 'Editar Usuário' : 'Novo Usuário'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Nome</Form.Label>
              <Form.Control type="text" name="nome" value={usuarioAtual.nome || ''} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name="email" value={usuarioAtual.email || ''} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>CPF</Form.Label>
              <Form.Control type="text" name="CPF" value={usuarioAtual.CPF || ''} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
                <Form.Label>Empresa</Form.Label>
                <Form.Select name="empresaId" value={usuarioAtual.empresaId || ''} onChange={handleChange}>
                    <option value="">Selecione uma empresa</option>
                    {empresas.map(empresa => (
                        <option key={empresa.id} value={empresa.id}>{empresa.nome}</option>
                    ))}
                </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Perfil (Role)</Form.Label>
              <Form.Select name="role" value={usuarioAtual.role || ''} onChange={handleChange}>
                <option value="ROLE_USER">Usuário</option>
                <option value="ROLE_ADMIN">Administrador</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Senha</Form.Label>
              <Form.Control type="password" name="senha" onChange={handleChange} placeholder={isEdit ? "Deixe em branco para não alterar" : "Digite a senha"} />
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

export default Usuario;