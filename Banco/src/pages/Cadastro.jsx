import { Link, useNavigate } from "react-router";
import API_URL from "../api";
import { useState } from "react";

function Cadastro() {
  const navigate = useNavigate();

  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setErro("");
    setSucesso("");

    const form = event.currentTarget;
    const dados = new FormData(form);

    const nome = dados.get("nome").trim();
    const cpf = dados.get("cpf").trim();
    const email = dados.get("email").trim();
    const senha = dados.get("senha");
    const confirmaSenha = dados.get("confirmaSenha");

    if (senha !== confirmaSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    if (senha.length < 8) {
      setErro("A senha precisa ter pelo menos 8 caracteres.");
      return;
    }

    try {
      setCarregando(true);

      const resposta = await fetch(`${API_URL}/usuarios`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nome,
          cpf,
          email,
          senha
        })
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(resultado.erro || "Erro ao cadastrar usuário.");
      }

      setSucesso("Cadastro realizado com sucesso!");

      form.reset();

      setTimeout(() => {
        navigate("/Login");
      }, 1000);

    } catch (erro) {
      setErro(erro.message || "Não foi possível conectar ao servidor.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#0B1F3A] text-white p-4 sm:p-8">

      <div className="fixed left-4 top-4">
        <Link
          to="/"
          className="inline-block rounded-lg px-3 py-2 text-base text-white/80 duration-300 transition hover:bg-white/10 hover:text-white sm:text-xl"
        >
          Voltar
        </Link>
      </div>

      <div className="w-full max-w-md">
        <div className="w-full rounded-3xl bg-[#D4AF37] p-2 shadow-2xl shadow-black/25 sm:p-4">

          <h2 className="text-3xl text-center pt-4">
            Cadastro
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5 sm:p-8">

            <input
              type="text"
              name="nome"
              placeholder="Nome Completo"
              className="rounded-xl border-2 border-[#0B1F3A]/15 bg-white p-3.5 text-black outline-none transition focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10"
              required
            />

            <input
              type="text"
              name="cpf"
              placeholder="CPF"
              maxLength={14}
              className="rounded-xl border-2 border-[#0B1F3A]/15 bg-white p-3.5 text-black outline-none transition focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="rounded-xl border-2 border-[#0B1F3A]/15 bg-white p-3.5 text-black outline-none transition focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10"
              required
            />

            <input
              type="password"
              name="senha"
              placeholder="Senha"
              className="rounded-xl border-2 border-[#0B1F3A]/15 bg-white p-3.5 text-black outline-none transition focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10"
              required
            />

            <input
              type="password"
              name="confirmaSenha"
              placeholder="Confirme sua senha"
              className="rounded-xl border-2 border-[#0B1F3A]/15 bg-white p-3.5 text-black outline-none transition focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10"
              required
            />

            {erro && (
              <p className="text-red-900 text-center font-semibold">
                {erro}
              </p>
            )}

            {sucesso && (
              <p className="text-green-900 text-center font-semibold">
                {sucesso}
              </p>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="rounded-xl bg-[#0B1F3A] p-3.5 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50"
            >
              {carregando ? "Cadastrando..." : "Cadastrar"}
            </button>

          </form>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-x-2 text-center">
          <p className="text-base sm:text-lg">Já tem uma conta?</p>

          <Link
            to="/Login"
            className="inline-block text-base font-semibold text-[#D4AF37] transition hover:text-white sm:text-lg"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cadastro;
