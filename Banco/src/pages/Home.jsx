import { BankIcon } from "@phosphor-icons/react";
import { Link } from "react-router";

function Home() {
  return (
    <>
      <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0B1F3A] px-6 py-16 text-white sm:px-10 lg:px-16">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 md:flex-row md:justify-between md:gap-6">
          <div className="relative z-10 w-full text-center md:w-1/2 md:text-left">
            <p className="mb-4 text-sm font-semibold tracking-[0.28em] text-[#D4AF37]">BANCO DALLIER</p>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Faça um Cartão de Crédito <span className="text-[#D4AF37]">de Graça</span>
            </h1>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link to="/Login" className="rounded-xl bg-[#D4AF37] px-7 py-3 text-lg font-semibold text-[#0B1F3A] shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl">Login</Link>
              <Link to="/Cadastro" className="rounded-xl border border-[#D4AF37]/70 px-7 py-3 text-lg font-semibold text-[#D4AF37] transition duration-300 hover:-translate-y-1 hover:bg-[#D4AF37]/10">Cadastro</Link>
            </div>
          </div>

          <div className="relative flex w-full items-center justify-center md:w-1/2 md:justify-end">
            <div
              className="absolute aspect-square w-[min(85vw,600px)] rounded-full opacity-60"
              style={{
                backgroundImage: `radial-gradient(circle, transparent 20%, transparent 100%), radial-gradient(circle, rgba(255,255,255,0.9) 1.5px, transparent 2px)`,
                backgroundSize: "100% 100%, 10px 10px",
                maskImage: "radial-gradient(circle, black 0%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 100%)"
              }}
            />
            <img src="/cartaodecredito.png" className="relative z-10 w-full max-w-[650px] object-contain drop-shadow-2xl" alt="Cartão de crédito" />
          </div>
        </div>
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#163E6C]/40 blur-3xl" />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="rounded-3xl bg-[#0B1F3A] p-6 text-white shadow-xl shadow-[#0B1F3A]/10 sm:p-9">
          <div className="flex items-center gap-4">
            <BankIcon size={48} color="#d4af37" weight="duotone" />
            <div>
              <h2 className="text-2xl font-bold">BANCO DALLIER</h2>
              <p className="mt-1 text-sm font-medium tracking-widest text-[#D4AF37]">SEU FUTURO, NOSSA PRIORIDADE</p>
            </div>
          </div>
          <hr className="my-6 border-[#163E6C]" />
          <h3 className="text-lg font-semibold text-[#D4AF37]">HISTORIA DO BANCO</h3>
        </div>
      </section>

      <section className="mx-auto  w-full max-w-7xl gap-4 pb-12  sm:px-6">
        <p>Um banco feito para acompanhar você.

Acreditamos que cuidar do próprio dinheiro deve ser algo simples, acessível e transparente. Foi com essa ideia que nasceu o Banco Digital: uma proposta de transformar a maneira como as pessoas se relacionam com suas finanças.

Nossa história começou com um objetivo: desenvolver uma experiência bancária moderna, na qual cada pessoa pudesse ter mais autonomia sobre seu dinheiro, administrar suas contas e realizar transações de maneira prática, tudo em um só lugar.

Mais do que oferecer serviços bancários, queremos proporcionar liberdade para que cada cliente tenha controle sobre suas escolhas financeiras. Por isso, desenvolvemos uma plataforma que permite gerenciar múltiplas contas, realizar transferências e personalizar seus próprios cartões.

Acreditamos que a tecnologia deve trabalhar a favor das pessoas. Cada funcionalidade do nosso sistema representa um passo em direção a uma experiência mais intuitiva, organizada e acessível.

**Nosso compromisso é simples: seu dinheiro, suas escolhas, seu controle.**

Banco Digital — mais liberdade para administrar o que é seu.</p>
      </section>
    </>
  );
}

export default Home;
