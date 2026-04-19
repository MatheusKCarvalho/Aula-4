/* 

a função é um techo do codigo que só vai ser executado, quando for solicitado (apenas quando a gente chamar)

a função pode ser reultilizada varias vezes, ai não precisa ficar criando a mesma coisa, é so chamar a função dnv

você tbm pode enviar informações para a função, conseguindo fazer ela bem reutilizavel (no caso isso seria um parametro)

Tipos de funções 
- função void
- função com parametros
= função return
- arrow function 

resumo dos tipos de funções

função void é uma função vazia, pq n ta retornando nd, se vc não ve um return, ai ela é uma função vazia
função com parametros é mandar informações pra ela pra fazer ela ser mais reutilizavel
função com return é uma função que retorna algo de dentro do codigo
arrow funcion nada mais é do que uma forma mais "Moderna" de representar as funções (tem algumas diferenças pequenas entre elas, 
mas ainda não conheco)

*/

// Codigo normal, sempre executado 

const number = 100
console.log(number)

/* Codigo function, apenas quando ele for chamado (essa função é uma função void (por ser vazia, pq ela não ta retornando nada, se vc não ver um, 
return, ai ela é uma função void))
*/

function faleMeuNome(){
    const nome = "Matheus Carvalho"
    console.log(nome)
}

//Chamando a função 

faleMeuNome()

//Chamando a função novamente

faleMeuNome()

/* parametros na função digaQualquerNome

(o nome ali seria tipo uma variavel, aonde ela espera uma informação, então eu dei a informação para ela na linha 39 ( informação foi
Roberto, ai ela voltou na função, e armazenou o nome Roberto)

isso faz com que vc possa chamar a função quantas vezes vc quiser, e com o nome que quiser
*/

function digaQualquerNome(nome){
    console.log(nome)
}

//chamando a função quantas vezes eu quiser, com o nome que eu quiser

digaQualquerNome("Vinicius")
digaQualquerNome("Karina")
digaQualquerNome("Lorena")

// outro exemplo, vms supor que vc quer uma função que faça uma soma

function soma(numero1,numero2){

    console.log(numero1 + numero2)
}

soma(50,50)
soma(10,10)

// return (nessa caso vc so conseguiu o resultado por que vc está retornando algo la de dentro da função)

function endividado(receita,gasto){ 
    if (receita > gasto){
        return "Não está individado"
    } else { 
        return "Está individado"
    }
}

const Alexandre = endividado(8000,10000)
const Vinicius = endividado(15000,7000)

console.log(Alexandre)
console.log(Vinicius)

// arrow funcion 

function classica(){} // forma classica de criar função

const digaMeuNome = () => { //forma moderna de escrever funções
    console.log ("Matheus De Carvalho")
}

digaMeuNome() //chamando a função pra ela funcionar

