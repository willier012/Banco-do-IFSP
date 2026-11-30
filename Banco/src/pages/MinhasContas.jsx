import { Link } from "react-router";
import { useEffect, useState } from "react";
import API_URL from "../api";

function MinhasContas() {
    const [contas, setContas] = useState([]);
    const [contaSelecionada, setContaSelecionada] = useState(null);
    const [carregando, setCarregando] = useState(false);
    const [mensagem, setMensagem] = useState("");

    const usuario = JSON.parse(sessionStorage.getItem("usuario") || "null");

    useEffect(() => {
        async function buscarContas() {
            try {
                const resposta = await fetch(`${API_URL}/contas`);
                const dados = await resposta.json();

                const minhasContas = dados.filter(
                    (conta) => Number(conta.usuarioId) === Number(usuario.id)
                );

                setContas(minhasContas);
            } catch (erro) {
                console.error("Erro ao buscar contas:", erro);
            }
        }

        if (usuario) {
            buscarContas();
        }
    }, []);

    async function deletarConta() {
        if (!contaSelecionada) return;

        setCarregando(true);
        setMensagem("");

        try {
            const resposta = await fetch(
                `${API_URL}/contas/${contaSelecionada.id}`,
                {
                    method: "DELETE"
                }
            );

            const texto = await resposta.text();

            let dados = {};

            if (texto) {
                try {
                    dados = JSON.parse(texto);
                } catch {
                    dados = {};
                }
            }

            if (!resposta.ok) {
                throw new Error(dados.erro || "Erro ao excluir conta.");
            }

            setContas((contasAtuais) =>
                contasAtuais.filter(
                    (conta) => conta.id !== contaSelecionada.id
                )
            );

            setContaSelecionada(null);
            setMensagem("Conta excluída com sucesso!");
        } catch (erro) {
            setMensagem(erro.message);
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="min-h-screen w-full bg-[#0B1F3A] px-4 py-6 text-white sm:px-8 sm:py-10">

            <Link
                to="/PageHome"
                className="inline-flex rounded-xl bg-[#D4AF37] px-5 py-3 font-bold text-[#0B1F3A] shadow transition hover:-translate-y-0.5 hover:shadow-lg sm:fixed sm:left-6 sm:top-6 sm:z-10"
            >
                Sair
            </Link>

            <h2 className="mt-6 text-center text-3xl font-bold sm:mt-4">
                Minhas Contas
            </h2>

            <div className="mt-4 flex w-full justify-center text-center">
                <div className="flex flex-wrap justify-center gap-x-1">
                    <h2 className="mr-1">Ainda não tem uma conta bancária?</h2>
                    <Link to="/Criarcontas" className="text-yellow-400">
                        Criar Conta
                    </Link>
                </div>
            </div>

            {mensagem && (
                <p className="text-center mt-5 text-yellow-400">
                    {mensagem}
                </p>
            )}

            <div className="mx-auto mt-8 w-full max-w-5xl space-y-5">

                {contas.map((conta) => (
                    <div
                        key={conta.id}
                        className="flex min-h-40 w-full flex-col gap-4 rounded-2xl bg-[#D4AF37] p-5 text-[#0B1F3A] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 sm:min-h-48 sm:flex-row sm:items-center sm:p-6"
                    >
                        <Link
                            to="/Contas"
                            state={{ conta }}
                            className="block flex-1 cursor-pointer"
                        >
                            <h3 className="text-2xl font-bold mb-4">
                                Conta {conta.tipo}
                            </h3>

                            <p className="text-lg">
                                Número: {conta.numero}
                            </p>

                            <p className="text-lg">
                                Saldo: R$ {Number(conta.saldo).toFixed(2)}
                            </p>

                            <p className="text-lg">
                                Tipo: {conta.tipo}
                            </p>
                        </Link>

                        <div className="flex items-center">
                            <button
                                onClick={() => setContaSelecionada(conta)}
                                className="w-full rounded-xl bg-red-700 px-5 py-3 font-bold text-white transition hover:bg-red-800 sm:w-auto"
                            >
                                Deletar
                            </button>
                        </div>
                    </div>
                ))}

            </div>

            {contaSelecionada && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">

                    <div className="w-full max-w-md rounded-3xl bg-white p-5 text-[#0B1F3A] shadow-2xl sm:p-7">

                        <h2 className="text-2xl font-bold mb-4 text-red-700">
                            Excluir conta?
                        </h2>

                        <p className="mb-4">
                            Você está prestes a excluir permanentemente a
                            conta <strong>{contaSelecionada.numero}</strong>.
                        </p>

                        <div className="bg-yellow-100 p-4 rounded-lg mb-5">
                            <p className="font-bold mb-2">
                                Atenção!
                            </p>

                            <p>
                                Os dados desta conta deixarão de existir e
                                o dinheiro existente nela será destinado
                                ao patrimônio do banco.
                            </p>
                        </div>

                        <p className="font-bold mb-6">
                            Saldo atual: R$ {Number(contaSelecionada.saldo).toFixed(2)}
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setContaSelecionada(null)}
                                disabled={carregando}
                                className="flex-1 bg-gray-300 text-[#0B1F3A] py-3 rounded-lg font-bold hover:bg-gray-400 transition"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={deletarConta}
                                disabled={carregando}
                                className="flex-1 bg-red-700 text-white py-3 rounded-lg font-bold hover:bg-red-800 transition disabled:opacity-50"
                            >
                                {carregando ? "Excluindo..." : "Confirmar"}
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default MinhasContas;
