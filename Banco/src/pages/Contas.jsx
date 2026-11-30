
import { useLocation, Link } from "react-router";

function Contas() {
    const location = useLocation();
    const conta = location.state?.conta;

    if (!conta) {
        return (
            <div className="w-full min-h-screen bg-[#0B1F3A] flex justify-center items-center text-white">
                
                <p>Conta não encontrada.</p>
                <Link to="/MinhasContas" className="text-yellow-400 ml-2">
                    Voltar
                </Link>
            </div>
        );
    }

    return (
            <div className="mx-auto min-h-screen w-full max-w-6xl bg-[#0B1F3A] p-4 text-white sm:p-8">
            <div className="w-full flex justify-end mb-6">
    <Link
        to="/MinhasContas"
        className="rounded-xl bg-[#D4AF37] px-6 py-3 font-bold text-[#0B1F3A] shadow transition hover:-translate-y-0.5 hover:shadow-lg"
    >
        Sair
    </Link>
</div>

            {/* Informações da conta */}
            <div className="flex min-h-64 w-full flex-col justify-center rounded-3xl bg-[#D4AF37] p-6 text-[#0B1F3A] shadow-xl shadow-black/15 sm:p-10">
                <h2 className="text-3xl font-bold mb-6">
                    Conta {conta.tipo}
                </h2>

                <p className="text-lg">
                    Número: {conta.numero}
                </p>

                <p className="text-lg mt-2">
                    Saldo disponível
                </p>

                <h3 className="text-4xl font-bold mt-2">
                    R$ {Number(conta.saldo).toFixed(2)}
                </h3>
            </div>

           {/* Botões */}
{/* Botões */}
<div className="mt-6 grid w-full grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2">

    {conta.tipo === "Corrente" && (
        <Link
            to="/CriarCartao"
            state={{ conta }}
            className="flex min-h-40 items-center justify-center rounded-2xl bg-white p-6 text-center text-lg font-bold text-[#0B1F3A] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-gray-100 sm:min-h-48 sm:text-xl"
        >
            Criar cartão de crédito
        </Link>
    )}

    <Link
        to="/Pix"
        state={{ conta }}
        className="flex min-h-40 items-center justify-center rounded-2xl bg-[#D4AF37] p-6 text-center text-lg font-bold text-[#0B1F3A] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-yellow-500 sm:min-h-48 sm:text-xl"
    >
        Fazer PIX
    </Link>

</div>

        </div>
    );
}

export default Contas;
