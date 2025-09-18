let mensagens =  new Mensagens()

let iniciar = () => {
    let leitor = readline.createInterface({
        input: ProcessingInstruction.stdin,
        output: stdout
    });
}

leitor.question('Quais são os números que e a operação desejada?\n, (valor) => {
    let instrucoes = valor.split(' ')')