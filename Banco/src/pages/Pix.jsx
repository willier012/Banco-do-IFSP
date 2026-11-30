import { useLocation, Link } from "react-router";
import { useState } from "react";
import API_URL from "../api";

function Pix() {
    const location = useLocation();
    const conta = location.state?.conta;

    const [chavePix, setChavePix] = useState("");
    const [valor, setValor] = useState("");
    const [destinatario, setDestinatario] = useState(null);
    const [mensagem, setMensagem] = useState("");
    const [carregando, setCarregando] = useState(false);
    const [concluido, setConcluido] = useState(false);

    async function continuar(e) {
        e.preventDefault();
        setMensagem("");

        if (!chavePix || !valor) {
            setMensagem("Preencha todos os campos.");
            return;
        }

        if (Number(valor) <= 0 || !Number.isFinite(Number(valor))) {
            setMensagem("Informe um valor válido.");
            return;
        }

        if (Number(valor) > Number(conta.saldo)) {
            setMensagem("Saldo insuficiente.");
            return;
        }

        if (chavePix === String(conta.numero)) {
            setMensagem("Você não pode transferir para a própria conta.");
            return;
        }

        try {
            setCarregando(true);

            const resposta = await fetch(
                `${API_URL}/contas/pix/destino/${encodeURIComponent(chavePix)}`
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                setMensagem(dados.erro || "Conta não encontrada.");
                return;
            }

            setDestinatario(dados);

        } catch (erro) {
            setMensagem("Erro ao conectar com o servidor.");
        } finally {
            setCarregando(false);
        }
    }

    async function confirmarPix() {
        setMensagem("");

        try {
            setCarregando(true);

            const usuario = JSON.parse(
                sessionStorage.getItem("usuario") || "null"
            );

            if (!usuario) {
                setMensagem("Usuário não encontrado.");
                return;
            }

            const resposta = await fetch(`${API_URL}/contas/pix`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contaOrigemId: conta.id,
                    numeroDestino: chavePix,
                    valor: Number(valor),
                    usuarioId: usuario.id
                })
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                setMensagem(dados.erro || "Não foi possível realizar o PIX.");
                return;
            }

            setConcluido(true);
            setMensagem(dados.mensagem);

        } catch (erro) {
            setMensagem("Erro ao realizar transferência.");
        } finally {
            setCarregando(false);
        }
    }

    if (!conta) {
        return (
            <div className="w-full min-h-screen bg-[#0B1F3A] flex justify-center items-center text-white">
                <p>Conta de origem não encontrada.</p>
                <Link to="/MinhasContas" className="text-yellow-400 ml-2">
                    Voltar
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-[#0B1F3A] px-4 py-6 text-white sm:px-8 sm:py-10">

            {/* Cabeçalho */}
            <div className="mx-auto mb-6 flex w-full max-w-5xl items-center justify-between gap-3 sm:justify-center">

                <Link
                    to="/Contas"
                    state={{ conta }}
                    className="rounded-xl bg-[#D4AF37] px-4 py-2.5 font-bold text-[#0B1F3A] shadow transition hover:-translate-y-0.5 sm:absolute sm:left-0 sm:px-6 sm:py-3"
                >
                    Sair
                </Link>

                <h2 className="text-xl font-bold text-center sm:text-2xl">
                    Fazer PIX
                </h2>

            </div>

            {/* Conta de origem */}
            <div className="mx-auto mb-6 w-full max-w-5xl rounded-3xl bg-[#D4AF37] p-5 text-[#0B1F3A] shadow-xl shadow-black/15 sm:mb-8 sm:p-8">

                <h3 className="text-2xl font-bold mb-4">
                    Conta de origem
                </h3>

                <p className="text-lg">
                    Conta: {conta.numero}
                </p>

                <p className="text-lg">
                    Tipo: {conta.tipo}
                </p>

                <p className="text-lg mt-3">
                    Saldo disponível
                </p>

                <h3 className="text-3xl font-bold">
                    R$ {Number(conta.saldo).toFixed(2)}
                </h3>

            </div>

            {!concluido && (
                <form
                    onSubmit={continuar}
                    className="mx-auto w-full max-w-5xl rounded-3xl bg-white p-5 text-[#0B1F3A] shadow-xl sm:p-8"
                >

                    {!destinatario ? (
                        <>
                            <h3 className="text-2xl font-bold mb-6">
                                Dados da transferência
                            </h3>

                            <label className="block font-bold mb-2">
                                Chave PIX (número da conta)
                            </label>

                            <input
                                type="text"
                                value={chavePix}
                                onChange={(e) => setChavePix(e.target.value)}
                                placeholder="Digite o número da conta"
                                className="w-full border border-gray-300 rounded-lg p-4 mb-6 outline-none focus:border-[#D4AF37]"
                            />

                            <label className="block font-bold mb-2">
                                Valor da transferência
                            </label>

                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={valor}
                                onChange={(e) => setValor(e.target.value)}
                                placeholder="R$ 0,00"
                                className="w-full border border-gray-300 rounded-lg p-4 mb-6 outline-none focus:border-[#D4AF37]"
                            />

                            <button
                                type="submit"
                                disabled={carregando}
                                className="w-full bg-[#D4AF37] text-[#0B1F3A] p-4 rounded-lg font-bold text-xl hover:bg-yellow-500 transition"
                            >
                                {carregando ? "Procurando..." : "Continuar"}
                            </button>
                        </>
                    ) : (
                        <>
                            <h3 className="text-2xl font-bold mb-6">
                                Confirmar transferência
                            </h3>

                            <p className="mb-3">
                                <strong>Destinatário:</strong> {destinatario.titular}
                            </p>

                            <p className="mb-3">
                                <strong>Número da conta:</strong> {destinatario.numero}
                            </p>

                            <p className="mb-6">
                                <strong>Tipo:</strong> {destinatario.tipo}
                            </p>

                            <div className="bg-[#0B1F3A] text-white p-6 rounded-xl mb-6">
                                <p className="text-gray-300">
                                    Valor do PIX
                                </p>

                                <h2 className="text-3xl font-bold text-[#D4AF37]">
                                    R$ {Number(valor).toFixed(2)}
                                </h2>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">

                                <button
                                    type="button"
                                    onClick={() => setDestinatario(null)}
                                    className="w-full rounded-xl border border-gray-300 p-4 font-bold transition hover:bg-gray-50 sm:w-1/2"
                                >
                                    Voltar
                                </button>

                                <button
                                    type="button"
                                    onClick={confirmarPix}
                                    disabled={carregando}
                                    className="w-full rounded-xl bg-[#D4AF37] p-4 font-bold transition hover:bg-yellow-500 sm:w-1/2"
                                >
                                    {carregando ? "Transferindo..." : "Confirmar PIX"}
                                </button>

                            </div>
                        </>
                    )}

                    {mensagem && (
                        <p className="mt-4 text-center font-semibold text-red-600">
                            {mensagem}
                        </p>
                    )}

                </form>
            )}

            {concluido && (
                <div className="mx-auto w-full max-w-5xl rounded-3xl bg-white p-5 text-center text-[#0B1F3A] shadow-xl sm:p-8">
                    <h2 className="text-3xl font-bold mb-4">
                        PIX realizado!
                    </h2>

                    <p className="text-lg mb-2">
                        {mensagem}
                    </p>

                    <p className="text-2xl font-bold text-green-700 mb-6">
                        R$ {Number(valor).toFixed(2)}
                    </p>

                    <Link
                        to="/MinhasContas"
                        className="inline-block bg-[#D4AF37] px-8 py-3 rounded-lg font-bold"
                    >
                        Voltar às minhas contas
                    </Link>
                </div>
            )}

        </div>
    );
}

export default Pix;
