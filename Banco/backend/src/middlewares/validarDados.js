
function validarDados(req, res, next) {
    const { numero, saldo, tipo, usuarioId } = req.body;

    // Validação do número da conta
    if (req.method === "POST" || numero !== undefined) {
        if (
            typeof numero !== "string" ||
            numero.trim() === ""
        ) {
            return res.status(400).json({
                erro: "O número da conta é obrigatório."
            });
        }

        req.body.numero = numero.trim();
    }

    // Validação do tipo da conta
    if (req.method === "POST" || tipo !== undefined) {
        if (
            typeof tipo !== "string" ||
            !["Corrente", "Poupança"].includes(tipo.trim())
        ) {
            return res.status(400).json({
                erro: "O tipo deve ser Corrente ou Poupança."
            });
        }

        req.body.tipo = tipo.trim();
    }

    // Validação do saldo
    if (saldo !== undefined) {
        const saldoNumerico = Number(saldo);

        if (!Number.isFinite(saldoNumerico) || saldoNumerico < 0) {
            return res.status(400).json({
                erro: "O saldo deve ser um número válido e não negativo."
            });
        }

        req.body.saldo = saldoNumerico;
    }

    // Validação do usuário na criação
    if (req.method === "POST") {
        const idNumerico = Number(usuarioId);

        if (
            usuarioId === undefined ||
            usuarioId === null ||
            usuarioId === "" ||
            !Number.isInteger(idNumerico) ||
            idNumerico <= 0
        ) {
            return res.status(400).json({
                erro: "O usuarioId é obrigatório e deve ser um número inteiro positivo."
            });
        }

        req.body.usuarioId = idNumerico;
    }

    next();
}

module.exports = validarDados;
