import { Link, useNavigate } from "react-router";
import { useState } from "react";
import API_URL from "../api";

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
        `${API_URL}/usuarios/${usuario.id}`,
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
        `${API_URL}/usuarios/${usuario.id}`,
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
    <div className="min-h-screen bg-[#0B1F3A] px-4 py-6 text-white sm:px-8 sm:py-10">

      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-3xl font-bold text-[#D4AF37]">
          Banco Dallier
        </h1>

        <button
          onClick={sair}
          className="rounded-xl bg-[#D4AF37] px-5 py-2.5 font-semibold text-[#0B1F3A] shadow transition hover:-translate-y-0.5 hover:shadow-lg sm:px-6 sm:py-3"
        >
          Sair
        </button>
      </header>

      <div className="mx-auto mt-12 max-w-6xl text-center sm:mt-16">

        <h2 className="text-3xl font-bold sm:text-4xl">
          Bem-vindo, {usuario.nome}!
        </h2>

        <p className="text-xl mt-2 text-gray-300">
          Você entrou na sua conta com sucesso.
        </p>

        {/* DADOS DO USUÁRIO */}
        <div className="mx-auto mt-8 max-w-4xl rounded-3xl bg-[#D4AF37] p-5 text-[#0B1F3A] shadow-xl shadow-black/15 sm:p-10">

          <h3 className="text-2xl font-bold mb-6">
            Seus dados
          </h3>

          {!editando ? (
            <>
              <div className="grid gap-3 text-left text-base sm:grid-cols-2 sm:text-lg">
                <p className="rounded-xl bg-white/30 p-4">Nome: {usuario.nome}</p>
                <p className="rounded-xl bg-white/30 p-4">E-mail: {usuario.email}</p>
                <p className="rounded-xl bg-white/30 p-4">CPF: {usuario.cpf}</p>
                <p className="rounded-xl bg-white/30 p-4">ID: {usuario.id}</p>
              </div>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">

                <button
                  onClick={() => {
                    setMensagem("");
                    setEditando(true);
                  }}
                  className="rounded-xl bg-[#0B1F3A] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Editar perfil
                </button>

                <button
                  onClick={() => {
                    setMensagem("");
                    setConfirmarExclusao(true);
                  }}
                  className="rounded-xl bg-red-700 px-6 py-3 font-semibold text-white transition hover:bg-red-800"
                >
                  Excluir conta
                </button>

              </div>
            </>
          ) : (
            /* FORMULÁRIO DE EDIÇÃO */
            <form onSubmit={atualizarPerfil} className="mx-auto max-w-2xl space-y-4">

              <input
                type="text"
                name="nome"
                value={form.nome}
                onChange={alterarCampo}
                placeholder="Nome"
                required
                className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white p-3.5 text-black outline-none focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10"
              />

              <input
                type="text"
                name="cpf"
                value={form.cpf}
                onChange={alterarCampo}
                placeholder="CPF"
                required
                className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white p-3.5 text-black outline-none focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={alterarCampo}
                placeholder="E-mail"
                required
                className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white p-3.5 text-black outline-none focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10"
              />

              <input
                type="password"
                name="senha"
                value={form.senha}
                onChange={alterarCampo}
                placeholder="Nova senha (opcional)"
                className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white p-3.5 text-black outline-none focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10"
              />

              <p className="text-sm">
                Deixe a senha vazia caso não queira alterá-la.
              </p>

              <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">

                <button
                  type="submit"
                  className="rounded-xl bg-[#0B1F3A] px-6 py-3 font-semibold text-white"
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
                  className="rounded-xl bg-gray-700 px-6 py-3 font-semibold text-white"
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
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div className="flex min-h-24 items-center justify-center rounded-2xl bg-white p-5 shadow-lg shadow-black/10 transition hover:-translate-y-1 sm:col-span-2 lg:col-start-2 lg:col-span-1">
            <Link to="/MinhasContas" className="font-semibold text-[#0B1F3A]">
              Minhas contas bancárias
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default PageHome;
