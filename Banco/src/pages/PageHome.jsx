
import { Link, useNavigate } from "react-router";
import { useState } from "react";

function PageHome() {
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState(
    JSON.parse(sessionStorage.getItem("usuario") || "null")
  );

  const [editando, setEditando] = useState(false);
  const [confirmarExclusao, setConfirmarExclusao] = useState(false);
  const [mensagem, setMensagem] = useState("");

  const [form, setForm] = useState({
    nome: usuario?.nome || "",
    cpf: usuario?.cpf || "",
    email: usuario?.email || "",
    senha: ""
  });

  const token = sessionStorage.getItem("token");

  if (!usuario || !token) {
    navigate("/Login");
    return null;
  }

  function sair() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("usuario");
    navigate("/Login");
  }

  function alterarCampo(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  // UPDATE - Editar perfil
  async function atualizarPerfil(e) {
    e.preventDefault();
    setMensagem("");

    const dados = {
      nome: form.nome,
      cpf: form.cpf,
      email: form.email
    };

    if (form.senha.trim() !== "") {
      dados.senha = form.senha;
    }

    try {
      const resposta = await fetch(
        `http://localhost:3000/usuarios/${usuario.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(dados)
        }
      );

      const resultado = await resposta.json();

      if (!resposta.ok) {
        setMensagem(resultado.erro || "Erro ao atualizar perfil.");
        return;
      }

      const usuarioAtualizado = {
        ...usuario,
        ...resultado
      };

      setUsuario(usuarioAtualizado);

      sessionStorage.setItem(
        "usuario",
        JSON.stringify(usuarioAtualizado)
      );

      setForm({
        nome: usuarioAtualizado.nome,
        cpf: usuarioAtualizado.cpf,
        email: usuarioAtualizado.email,
        senha: ""
      });

      setEditando(false);
      setMensagem("Perfil atualizado com sucesso!");

    } catch (erro) {
      setMensagem("Não foi possível conectar ao servidor.");
    }
  }

  // DELETE - Excluir conta
  async function excluirConta() {
    try {
      const resposta = await fetch(
        `http://localhost:3000/usuarios/${usuario.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!resposta.ok) {
        const resultado = await resposta.json();
        setMensagem(resultado.erro || "Erro ao excluir conta.");
        return;
      }

      sessionStorage.removeItem("token");
      sessionStorage.removeItem("usuario");

      navigate("/Login");

    } catch (erro) {
      setMensagem("Não foi possível conectar ao servidor.");
    }
  }

  return (
    <div className="min-h-screen bg-[#0B1F3A] text-white p-10">

      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-[#D4AF37]">
          Banco Dallier
        </h1>

        <button
          onClick={sair}
          className="bg-[#D4AF37] text-[#0B1F3A] px-6 py-3 rounded-lg hover:scale-105 transition-transform"
        >
          Sair
        </button>
      </header>

      <div className="text-center">

        <h2 className="text-4xl font-bold">
          Bem-vindo, {usuario.nome}!
        </h2>

        <p className="text-xl mt-2 text-gray-300">
          Você entrou na sua conta com sucesso.
        </p>

        {/* DADOS DO USUÁRIO */}
        <div className="mt-8 bg-[#D4AF37] text-[#0B1F3A] rounded-2xl p-10 max-w-4xl mx-auto">

          <h3 className="text-2xl font-bold mb-6">
            Seus dados
          </h3>

          {!editando ? (
            <>
              <div className="text-lg space-y-3">
                <p>Nome: {usuario.nome}</p>
                <p>E-mail: {usuario.email}</p>
                <p>CPF: {usuario.cpf}</p>
                <p>ID: {usuario.id}</p>
              </div>

              <div className="flex justify-center gap-4 mt-8">

                <button
                  onClick={() => {
                    setMensagem("");
                    setEditando(true);
                  }}
                  className="bg-[#0B1F3A] text-white px-6 py-3 rounded-lg hover:scale-105 transition-transform"
                >
                  Editar perfil
                </button>

                <button
                  onClick={() => {
                    setMensagem("");
                    setConfirmarExclusao(true);
                  }}
                  className="bg-red-700 text-white px-6 py-3 rounded-lg hover:bg-red-800 transition"
                >
                  Excluir conta
                </button>

              </div>
            </>
          ) : (
            /* FORMULÁRIO DE EDIÇÃO */
            <form onSubmit={atualizarPerfil} className="space-y-4">

              <input
                type="text"
                name="nome"
                value={form.nome}
                onChange={alterarCampo}
                placeholder="Nome"
                required
                className="w-full p-3 rounded-lg text-black"
              />

              <input
                type="text"
                name="cpf"
                value={form.cpf}
                onChange={alterarCampo}
                placeholder="CPF"
                required
                className="w-full p-3 rounded-lg text-black"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={alterarCampo}
                placeholder="E-mail"
                required
                className="w-full p-3 rounded-lg text-black"
              />

              <input
                type="password"
                name="senha"
                value={form.senha}
                onChange={alterarCampo}
                placeholder="Nova senha (opcional)"
                className="w-full p-3 rounded-lg text-black"
              />

              <p className="text-sm">
                Deixe a senha vazia caso não queira alterá-la.
              </p>

              <div className="flex justify-center gap-4">

                <button
                  type="submit"
                  className="bg-[#0B1F3A] text-white px-6 py-3 rounded-lg"
                >
                  Salvar alterações
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditando(false);
                    setMensagem("");
                    setForm({
                      nome: usuario.nome,
                      cpf: usuario.cpf,
                      email: usuario.email,
                      senha: ""
                    });
                  }}
                  className="bg-gray-700 text-white px-6 py-3 rounded-lg"
                >
                  Cancelar
                </button>

              </div>

            </form>
          )}

          {mensagem && (
            <p className="mt-5 font-semibold">
              {mensagem}
            </p>
          )}

          {/* CONFIRMAÇÃO DE EXCLUSÃO */}
          {confirmarExclusao && (
            <div className="mt-8 bg-white text-black p-6 rounded-xl">

              <h4 className="text-xl font-bold">
                Excluir sua conta?
              </h4>

              <p className="mt-3">
                Essa ação é permanente e seus dados poderão ser
                removidos do banco de dados.
              </p>

              <div className="flex justify-center gap-4 mt-5">

                <button
                  onClick={excluirConta}
                  className="bg-red-700 text-white px-6 py-3 rounded-lg"
                >
                  Sim, excluir
                </button>

                <button
                  onClick={() => setConfirmarExclusao(false)}
                  className="bg-gray-300 text-black px-6 py-3 rounded-lg"
                >
                  Cancelar
                </button>

              </div>

            </div>
          )}

        </div>

        {/* NAVEGAÇÃO */}
        <div className="max-w-4xl grid grid-cols-3 gap-12 mx-auto mt-8">


          <div className="bg-white col-start-2 rounded-2xl h-24 flex items-center justify-center">
            <Link to="/MinhasContas" className="text-black">
              Minhas contas bancárias
            </Link>
          </div>


        </div>

      </div>
    </div>
  );
}

export default PageHome;
