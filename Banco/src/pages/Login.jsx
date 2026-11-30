import { Link, useNavigate } from "react-router";
import { useState } from "react";
import API_URL from "../api";

function Login() {
  const navigate = useNavigate();

  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setErro("");

    const form = event.currentTarget;
    const dados = new FormData(form);

    const email = dados.get("email").trim();
    const senha = dados.get("senha");

    try {
      setCarregando(true);

      const resposta = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          senha
        })
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(resultado.erro || "E-mail ou senha incorretos.");
      }

      sessionStorage.setItem("token", resultado.token);

      sessionStorage.setItem(
        "usuario",
        JSON.stringify(resultado.usuario)
      );

      form.reset();

      navigate("/PageHome");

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
            Login
          </h2>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 p-5 pt-8 sm:p-8 sm:pt-10"
          >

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

            {erro && (
              <p className="text-red-900 text-center font-semibold">
                {erro}
              </p>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="rounded-xl bg-[#0B1F3A] p-3.5 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50"
            >
              {carregando ? "Entrando..." : "Entrar"}
            </button>

          </form>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-x-2 text-center">
          <p className="text-base sm:text-lg">Não tem uma conta?</p>

          <Link
            to="/Cadastro"
            className="inline-block text-base font-semibold text-[#D4AF37] transition hover:text-white sm:text-lg"
          >
            Cadastro
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
