import * as readline from 'readline';
import Soma from './soma';
import Subtracao from './subtracao';
import Multiplicacao from './multiplicacao';
import Divisao from './divisao';
import Mensagens from './mensagem';
import RaizQuadrada from './raizquadrada';
import Potenciacao from './potenciacao';

let mensagens = new Mensagens()

let iniciar = () => {
    let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
        let instrucoes = valor.split(' ')
        let numero1 = Number(instrucoes[0])
        let numero2 = Number(instrucoes[1])
        let operacao = instrucoes[2]

        if (instrucoes.length == 1) {
            operacao = instrucoes[0]
        }

        console.log(`Estas foram as suas instruções: ${instrucoes}\n`)

        let calculo: any

        switch (operacao) {
            case 'Somar':
                calculo = new Soma()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break
            case 'Subtrair':
                calculo = new Subtracao()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break
            case 'Multiplicar':
                calculo = new Multiplicacao()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break
            case 'Dividir':
                calculo = new Divisao()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break
            case 'Raiz':
                calculo = new RaizQuadrada()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1)}\n`)
                break 
            case 'Potencia':
                calculo = new Potenciacao()
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
                break
            case 'Sair':
                console.log("Encerrando o programa...")
                process.exit(0)
        }
    })
}

mensagens.boasVindas()
mensagens.listarOpcoes()
mensagens.comoUsar()
iniciar()
