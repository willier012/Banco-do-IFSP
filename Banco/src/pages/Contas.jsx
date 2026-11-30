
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
        <div className="w-full min-h-screen bg-[#0B1F3A] text-white p-6">
            <div className="w-full flex justify-end mb-6">
    <Link
        to="/MinhasContas"
        className="bg-[#D4AF37] text-[#0B1F3A] px-6 py-3 rounded-lg font-bold hover:bg-yellow-500 transition"
    >
        Sair
    </Link>
</div>

            {/* Informações da conta */}
            <div className="w-full min-h-64 bg-[#D4AF37] text-[#0B1F3A] rounded-2xl p-8 flex flex-col justify-center">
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
<div className="w-full flex mt-8 gap-4">

    {conta.tipo === "Corrente" && (
        <Link
            to="/CriarCartao"
            state={{ conta }}
            className="w-1/2 min-h-48 bg-white text-[#0B1F3A] rounded-2xl text-xl font-bold hover:bg-gray-200 transition flex justify-center items-center text-center"
        >
            Criar cartão de crédito
        </Link>
    )}

    <Link
        to="/Pix"
        state={{ conta }}
        className={`${conta.tipo === "Corrente" ? "w-1/2" : "w-full"} min-h-48 bg-[#D4AF37] text-[#0B1F3A] rounded-2xl text-xl font-bold hover:bg-yellow-500 transition flex justify-center items-center`}
    >
        Fazer PIX
    </Link>

</div>

        </div>
    );
}

export default Contas;
