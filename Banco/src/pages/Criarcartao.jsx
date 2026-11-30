import { Link, useNavigate } from "react-router";
import { useState } from "react";

function CriarCartao() {
    const coresCartao = [
        { nome: "Azul-marinho", cor: "#0B1F3A" },
        { nome: "Azul", cor: "#163e6c" },
        { nome: "Dourado", cor: "#d4af37" },
        { nome: "Branco", cor: "#f5f7fa" },
        { nome: "Grafite", cor: "#263238" },
    ];

    const coresSimbolo = [
        { nome: "Branco", cor: "#FFFFFF" },
        { nome: "Preto", cor: "#000000" },
        { nome: "Azul-marinho", cor: "#0B1F3A" },
        { nome: "Amarelo", cor: "#d4af37" },
    ];

    const simbolos = [
        { nome: "Coroa", valor: "coroa" },
        { nome: "Caveira", valor: "caveira" },
        { nome: "Banco", valor: "banco" },
    ];

    const [corCartao, setCorCartao] = useState("#0B1F3A");
    const [corSimbolo, setCorSimbolo] = useState("#FFFFFF");
    const [simbolo, setSimbolo] = useState("coroa");

    function DesenhoSimbolo() {
        const propriedades = {
            fill: "none",
            stroke: corSimbolo,
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
        };

        return (
            <svg
                viewBox="0 0 100 100"
                className="w-16 h-16"
                fill="none"
                {...propriedades}
            >
                {simbolo === "coroa" && (
                    <>
                        <path d="M15 35 L28 55 L50 25 L72 55 L85 35 L78 75 H22 Z" />
                        <path d="M22 84 H78" />
                        <circle cx="15" cy="30" r="4" />
                        <circle cx="50" cy="20" r="4" />
                        <circle cx="85" cy="30" r="4" />
                    </>
                )}

                {simbolo === "caveira" && (
                    <>
                        <path d="M50 12 C29 12 17 28 17 48 C17 62 25 70 34 76 V88 H66 V76 C75 70 83 62 83 48 C83 28 71 12 50 12 Z" />
                        <circle cx="37" cy="47" r="8" />
                        <circle cx="63" cy="47" r="8" />
                        <path d="M50 56 L44 65 H56 Z" />
                        <path d="M40 76 V87 M50 76 V87 M60 76 V87" />
                    </>
                )}

                {simbolo === "banco" && (
                    <>
                        <path d="M10 35 L50 12 L90 35 Z" />
                        <path d="M15 40 H85" />
                        <path d="M20 40 V75 M40 40 V75 M60 40 V75 M80 40 V75" />
                        <path d="M12 80 H88 M8 88 H92" />
                    </>
                )}
            </svg>
        );
    }

    return (
        <div className="min-h-screen w-full bg-[#0B1F3A] px-4 py-6 text-[#f5f7fa] sm:px-8 sm:py-10">

            <Link
                to="/PageHome"
                className="mb-6 inline-flex rounded-xl bg-[#D4AF37] px-5 py-3 font-bold text-[#0B1F3A] shadow transition hover:-translate-y-0.5 sm:fixed sm:left-6 sm:top-6 sm:z-10 sm:mb-0 sm:px-6"
            >
                Sair
            </Link>
            <div className="mx-auto max-w-5xl">

                {/* Título */}
                <div className="mb-10">
                    <h1 className="text-3xl font-bold">
                        Personalize seu cartão
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Escolha as cores e o símbolo que representam seu estilo.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

                    {/* Prévia do cartão */}
                    <div>
                        <h2 className="mb-5 text-xl font-semibold">
                            Prévia do cartão
                        </h2>

                        <div
                            className="relative flex aspect-[1.65/1] w-full flex-col justify-between overflow-hidden rounded-2xl p-6 shadow-2xl transition-colors duration-300 sm:p-8"
                            style={{
                                backgroundColor: corCartao,
                                color:
                                    corCartao === "#f5f7fa"
                                        ? "#0B1F3A"
                                        : "#FFFFFF",
                            }}
                        >
                            {/* Detalhes decorativos */}
                            <div
                                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border opacity-10"
                                style={{ borderColor: "currentColor" }}
                            />

                            <div
                                className="pointer-events-none absolute -right-8 -top-12 h-52 w-52 rounded-full border opacity-10"
                                style={{ borderColor: "currentColor" }}
                            />

                            {/* Cabeçalho */}
                            <div className="relative flex items-center justify-between">
                                <span className="text-xl font-bold tracking-widest">
                                    BANCO
                                </span>

                                <span className="text-xs font-medium tracking-widest opacity-70">
                                    DIGITAL
                                </span>
                            </div>

                            {/* Símbolo */}
                            <div className="relative flex justify-center py-2">
                                <div
                                    className="flex h-24 w-24 items-center justify-center rounded-full border border-current/20"
                                >
                                    <DesenhoSimbolo />
                                </div>
                            </div>

                            {/* Informações */}
                            <div className="relative flex items-end justify-between">
                                <div>
                                    <p className="text-sm tracking-widest opacity-80">
                                        •••• •••• •••• 0000
                                    </p>

                                    <p className="mt-2 text-xs font-medium tracking-widest opacity-70">
                                        SEU NOME
                                    </p>
                                </div>

                                <span className="text-sm font-bold tracking-widest">
                                    BANK
                                </span>
                            </div>
                        </div>

                        <p className="mt-4 text-center text-sm text-gray-400">
                            A prévia muda automaticamente conforme suas escolhas.
                        </p>
                    </div>

                    {/* Personalização */}
                    <div className="space-y-8">

                        {/* Cor do cartão */}
                        <section>
                            <h2 className="mb-4 text-lg font-semibold">
                                1. Cor do cartão
                            </h2>

                        <div className="grid grid-cols-5 gap-2 sm:gap-3">
                                {coresCartao.map((item) => (
                                    <button
                                        key={item.cor}
                                        type="button"
                                        title={item.nome}
                                        onClick={() => setCorCartao(item.cor)}
                                        className={`aspect-square rounded-xl border-2 transition hover:scale-105 ${corCartao === item.cor
                                                ? "border-[#d4af37] ring-2 ring-[#d4af37]/30"
                                                : "border-white/20"
                                            }`}
                                        style={{
                                            backgroundColor: item.cor,
                                        }}
                                    />
                                ))}
                            </div>

                            <p className="mt-3 text-sm text-gray-400">
                                Selecionado: {
                                    coresCartao.find(
                                        (item) => item.cor === corCartao
                                    )?.nome
                                }
                            </p>
                        </section>

                        {/* Símbolo */}
                        <section>
                            <h2 className="mb-4 text-lg font-semibold">
                                2. Símbolo do cartão
                            </h2>

                            <div className="grid grid-cols-3 gap-3">
                                {simbolos.map((item) => (
                                    <button
                                        key={item.valor}
                                        type="button"
                                        onClick={() => setSimbolo(item.valor)}
                                        className={`rounded-xl border p-4 transition hover:bg-white/10 ${simbolo === item.valor
                                                ? "border-[#d4af37] bg-white/10"
                                                : "border-white/15"
                                            }`}
                                    >
                                        <span className="block text-center text-sm font-medium">
                                            {item.nome}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Cor do símbolo */}
                        <section>
                            <h2 className="mb-4 text-lg font-semibold">
                                3. Cor do símbolo
                            </h2>

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                {coresSimbolo.map((item) => (
                                    <button
                                        key={item.cor}
                                        type="button"
                                        onClick={() => setCorSimbolo(item.cor)}
                                        className={`flex flex-col items-center gap-2 rounded-xl border p-3 transition hover:bg-white/10 ${corSimbolo === item.cor
                                                ? "border-[#d4af37] bg-white/10"
                                                : "border-white/15"
                                            }`}
                                    >
                                        <span
                                            className="h-8 w-8 rounded-full border border-white/30"
                                            style={{
                                                backgroundColor: item.cor,
                                            }}
                                        />

                                        <span className="text-xs">
                                            {item.nome}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </section>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default CriarCartao;
