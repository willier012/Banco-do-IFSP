const { Prisma } = require('@prisma/client');
const prisma = require('../prisma');

// CREATE - Criar conta
async function criarConta(req, res) {
    try {
        const { numero, saldo, tipo, usuarioId } = req.body;

        const conta = await prisma.conta.create({
            data: {
                numero,
                saldo: saldo !== undefined ? Number(saldo) : 0,
                tipo,
                usuario: {
                    connect: {
                        id: Number(usuarioId)
                    }
                }
            },
            include: {
                usuario: {
                    select: {
                        id: true,
                        nome: true,
                        email: true
                    }
                }
            }
        });

        return res.status(201).json(conta);

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao criar conta."
        });
    }
}

// READ - Listar todas as contas
async function listarContas(req, res) {
    try {
        const contas = await prisma.conta.findMany({
            include: {
                usuario: {
                    select: {
                        id: true,
                        nome: true,
                        email: true
                    }
                }
            }
        });

        return res.status(200).json(contas);

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao listar contas."
        });
    }
}

// READ - Buscar conta por ID
async function buscarContaPorId(req, res) {
    try {
        const { id } = req.params;

        const conta = await prisma.conta.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                usuario: {
                    select: {
                        id: true,
                        nome: true,
                        email: true
                    }
                }
            }
        });

        if (!conta) {
            return res.status(404).json({
                erro: "Conta não encontrada."
            });
        }

        return res.status(200).json(conta);

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao buscar conta."
        });
    }
}

// UPDATE - Atualizar conta
async function atualizarConta(req, res) {
    try {
        const { id } = req.params;
        const { numero, saldo, tipo } = req.body;

        const conta = await prisma.conta.update({
            where: {
                id: Number(id)
            },
            data: {
                numero,
                saldo: saldo !== undefined ? Number(saldo) : undefined,
                tipo
            },
            include: {
                usuario: {
                    select: {
                        id: true,
                        nome: true,
                        email: true
                    }
                }
            }
        });

        return res.status(200).json(conta);

    } catch (erro) {
        console.error(erro);
        return res.status(404).json({
            erro: "Conta não encontrada ou dados inválidos."
        });
    }
}


// DELETE - Excluir conta
async function apagarConta(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                erro: "ID da conta inválido."
            });
        }

        // Verifica se a conta existe
        const conta = await prisma.conta.findUnique({
            where: { id }
        });

        if (!conta) {
            return res.status(404).json({
                erro: "Conta não encontrada."
            });
        }

        // Exclui a conta
        await prisma.conta.delete({
            where: { id }
        });

        return res.status(200).json({
            mensagem: "Conta excluída com sucesso."
        });

    } catch (erro) {
        console.error("Erro ao excluir conta:", erro);

        if (erro.code === "P2025") {
            return res.status(404).json({
                erro: "Conta não encontrada."
            });
        }

        return res.status(500).json({
            erro: "Erro interno ao excluir conta."
        });
    }
}



// PIX - Buscar conta de destino
async function buscarDestinoPix(req, res) {
    try {
        const { numero } = req.params;

        const conta = await prisma.conta.findUnique({
            where: { numero },
            select: {
                numero: true,
                tipo: true,
                usuario: {
                    select: {
                        nome: true
                    }
                }
            }
        });

        if (!conta) {
            return res.status(404).json({
                erro: "Conta de destino não encontrada."
            });
        }

        return res.status(200).json({
            numero: conta.numero,
            tipo: conta.tipo,
            titular: conta.usuario.nome
        });

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao buscar destinatário."
        });
    }
}


// PIX - Realizar transferência
async function realizarPix(req, res) {
    try {
        const { contaOrigemId, numeroDestino, valor, usuarioId } = req.body;

        const valorPix = Number(valor);

        if (
            !contaOrigemId ||
            !numeroDestino ||
            !Number.isFinite(valorPix) ||
            valorPix <= 0 ||
            !usuarioId
        ) {
            return res.status(400).json({
                erro: "Dados da transferência inválidos."
            });
        }

        const resultado = await prisma.$transaction(async (tx) => {

            const origem = await tx.conta.findUnique({
                where: { id: Number(contaOrigemId) }
            });

            if (!origem || origem.usuarioId !== Number(usuarioId)) {
                return {
                    status: 403,
                    erro: "Conta de origem inválida."
                };
            }

            const destino = await tx.conta.findUnique({
                where: { numero: String(numeroDestino) }
            });

            if (!destino) {
                return {
                    status: 404,
                    erro: "Conta de destino não encontrada."
                };
            }

            if (origem.id === destino.id) {
                return {
                    status: 400,
                    erro: "Não é possível transferir para a própria conta."
                };
            }

            const valorDecimal = new Prisma.Decimal(valorPix);
            const saldoOrigem = new Prisma.Decimal(origem.saldo);

            if (saldoOrigem.lessThan(valorDecimal)) {
                return {
                    status: 400,
                    erro: "Saldo insuficiente."
                };
            }

            await tx.conta.update({
                where: { id: origem.id },
                data: {
                    saldo: {
                        decrement: valorDecimal
                    }
                }
            });

            await tx.conta.update({
                where: { id: destino.id },
                data: {
                    saldo: {
                        increment: valorDecimal
                    }
                }
            });

            return {
                sucesso: true,
                valor: valorDecimal.toFixed(2)
            };
        }, {
            isolationLevel: Prisma.TransactionIsolationLevel.Serializable
        });

        if (!resultado.sucesso) {
            return res.status(resultado.status).json({
                erro: resultado.erro
            });
        }

        return res.status(200).json({
            mensagem: "PIX realizado com sucesso!",
            valor: resultado.valor
        });

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            erro: "Erro ao realizar transferência PIX."
        });
    }
}


module.exports = {
    criarConta,
    listarContas,
    buscarContaPorId,
    atualizarConta,
    apagarConta,
    buscarDestinoPix,
    realizarPix
};
