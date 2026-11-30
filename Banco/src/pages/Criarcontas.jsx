import { useState } from "react";
import { useNavigate } from "react-router";
import API_URL from "../api";

function Criarcontas() {
  const navigate = useNavigate();

  const usuario = JSON.parse(
    sessionStorage.getItem("usuario") || "null"
  );

  const token = sessionStorage.getItem("token");

  const [tipo, setTipo] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  if (!usuario || !token) {
    navigate("/Login");
    return null;
  }

  async function criarConta(e) {
    e.preventDefault();

    if (!tipo) {
      setMensagem("Selecione um tipo de conta.");
      return;
    }

    setCarregando(true);
    setMensagem("");

    try {
      // Gerar número da conta
      const numero = String(
        Date.now()
      );

      const resposta = await fetch(
        `${API_URL}/contas`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            numero,
            tipo,
            saldo: 0,
            usuarioId: usuario.id
          })
        }
      );

      const resultado = await resposta.json();

      if (!resposta.ok) {
        setMensagem(
          resultado.erro || "Erro ao criar conta."
        );
        return;
      }

      setMensagem("Conta criada com sucesso!");

      setTimeout(() => {
        navigate("/MinhasContas");
      }, 1200);

    } catch (erro) {
      setMensagem("Não foi possível conectar ao servidor.");

    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0B1F3A] flex items-center justify-center p-4 sm:p-8">

      <div className="bg-white w-full max-w-2xl rounded-3xl p-5 shadow-2xl shadow-black/20 sm:p-8">

        {/* CABEÇALHO */}
        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-[#0B1F3A]">
            Banco
          </h1>

          <h2 className="text-2xl font-semibold mt-6 text-gray-800">
            Abra sua conta bancária
          </h2>

          <p className="text-gray-500 mt-2">
            Olá, {usuario.nome}! Escolha o tipo de conta desejado.
          </p>

        </div>

        {/* SELEÇÃO DE CONTAS */}
        <form onSubmit={criarConta}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* CONTA CORRENTE */}
            <button
              type="button"
              onClick={() => setTipo("Corrente")}
              className={`border-2 rounded-xl p-6 text-left transition
                ${
                  tipo === "Corrente"
                    ? "border-[#D4AF37] bg-yellow-50"
                    : "border-gray-200 hover:border-[#D4AF37]"
                }`}
            >

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Conta Corrente
              </h3>

              <p className="text-gray-500 text-sm mt-3">
                Ideal para movimentações, pagamentos e transferências.
              </p>

              {tipo === "Corrente" && (
                <p className="text-[#9A7615] font-semibold mt-4">
                  Selecionada
                </p>
              )}

            </button>

            {/* CONTA POUPANÇA */}
            <button
              type="button"
              onClick={() => setTipo("Poupança")}
              className={`border-2 rounded-xl p-6 text-left transition
                ${
                  tipo === "Poupança"
                    ? "border-[#D4AF37] bg-yellow-50"
                    : "border-gray-200 hover:border-[#D4AF37]"
                }`}
            >

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Conta Poupança
              </h3>

              <p className="text-gray-500 text-sm mt-3">
                Ideal para guardar dinheiro e organizar suas economias.
              </p>

              {tipo === "Poupança" && (
                <p className="text-[#9A7615] font-semibold mt-4">
                  Selecionada
                </p>
              )}

            </button>

          </div>

          {/* INFORMAÇÕES */}
          <div className="bg-gray-100 rounded-xl p-5 mt-6">

            <p className="text-gray-700">
              <strong>Titular:</strong> {usuario.nome}
            </p>

            <p className="text-gray-700 mt-2">
              <strong>Tipo:</strong> {tipo || "Não selecionado"}
            </p>

            <p className="text-gray-700 mt-2">
              <strong>Saldo inicial:</strong> R$ 0,00
            </p>

          </div>

          {/* MENSAGEM */}
          {mensagem && (
            <p className="text-center mt-5 text-gray-700">
              {mensagem}
            </p>
          )}

          {/* BOTÕES */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">

            <button
              type="button"
              onClick={() => navigate("/Home")}
              className="w-full rounded-xl border border-gray-300 py-3 text-gray-700 transition hover:bg-gray-100 sm:w-1/2"
            >
              Voltar
            </button>

            <button
              type="submit"
              disabled={!tipo || carregando}
              className="w-full rounded-xl bg-[#0B1F3A] py-3 text-white transition hover:bg-[#16365F] disabled:opacity-50 sm:w-1/2"
            >
              {carregando ? "Criando..." : "Criar conta"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Criarcontas;
