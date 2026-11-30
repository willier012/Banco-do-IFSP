
import { Link } from "react-router";
import { useEffect, useState } from "react";

function MinhasContas() {
    const [contas, setContas] = useState([]);
    const [contaSelecionada, setContaSelecionada] = useState(null);
    const [carregando, setCarregando] = useState(false);
    const [mensagem, setMensagem] = useState("");

    const usuario = JSON.parse(sessionStorage.getItem("usuario") || "null");

    useEffect(() => {
        async function buscarContas() {
            try {
                const resposta = await fetch("http://localhost:3000/contas");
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
                `http://localhost:3000/contas/${contaSelecionada.id}`,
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
        <div className="w-full min-h-screen bg-[#0B1F3A] p-6 text-white">

            <Link
                to="/PageHome"
                className="absolute ml-6 left-0 bg-[#D4AF37] text-[#0B1F3A] px-6 py-3 rounded-lg font-bold hover:bg-yellow-500 transition"
            >
                Sair
            </Link>

            <h2 className="text-2xl font-bold text-center mt-4">
                Minhas Contas
            </h2>

            <div className="w-full flex justify-center mt-4">
                <div className="flex">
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

            <div className="w-full mt-8 space-y-6">

                {contas.map((conta) => (
                    <div
                        key={conta.id}
                        className="flex w-full min-h-48 bg-[#D4AF37] text-[#0B1F3A] rounded-2xl p-4 gap-4 hover:scale-[1.005] transition-transform"
                    >
                        <Link
                            to="/Contas"
                            state={{ conta }}
                            className="flex-1 block cursor-pointer"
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
                                className="bg-red-700 text-white px-5 py-3 rounded-lg font-bold hover:bg-red-800 transition"
                            >
                                Deletar
                            </button>
                        </div>
                    </div>
                ))}

            </div>

            {contaSelecionada && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">

                    <div className="bg-white text-[#0B1F3A] rounded-2xl p-6 max-w-md w-full shadow-xl">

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
