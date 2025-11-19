class Atleta {
    constructor(nome, idade, peso, altura, notas){
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    };
// calcular a categoria do atleta;
calculaCategoria(){
// Infantil: 9 a 11 anos
// Juvenil: 12 e 13 anos
// Intermediário: 14 e 15 anos
// Adulto: 16 a 30 anos
// Sem categoria: demais idades
if (this.idade >= 9 && this.idade <= 11) {
        return "Infantil";
    } else if (this.idade >= 12 && this.idade <= 13) {
        return "Juvenil";
    } else if (this.idade >= 14 && this.idade <= 15) {
        return "Intermediário";
    } else if (this.idade >= 16 && this.idade <= 30) {
        return "Adulto";
    } else {
        return "Sem categoria";
    }
};
// calcular o IMC do atleta;
calculaIMC(){
    let indiceDeMassaCorporal = this.peso / (this.altura * this.altura);
    return indiceDeMassaCorporal;
};
// calcular a média válida do atleta.
calculaMediaValida(){
    // copia as notas do atleta, para não bagunçar o array original.
    let notasOrganizadas = this.notas.slice().sort((a, b) => a - b);

    // remove menor e maior
    let notasComputadas = notasOrganizadas.slice(1, 4);

    // soma as 3 notas
    let soma = 0;
    notasComputadas.forEach(n => soma += n);

    // calcula a média
    let media = soma / notasComputadas.length;

    return media;
};
// nome do atleta
obtemNomeAtleta(){
    return this.nome;
};
// idade do atleta
obtemIdadeAtleta(){
    return this.idade;
};
// peso do atleta
obtemPesoAtleta(){
    return this.peso;
};
// altura do atleta
obtemAlturaAtleta(){
    return this.altura;
};
// notas do atleta
obtemNotasAtleta(){
    return this.notas;
};
// categoria do atleta
obtemCategoria(){
    return this.calculaCategoria();
};
// IMC do atleta
obtemIMC(){
    return this.calculaIMC();
};
// média valida do atleta
obtemMediaValida(){
    return this.calculaMediaValida();
};
};

const atleta = new Atleta("Cesar Abascal",
    30, 80, 1.70,
    [10, 9.34, 8.42, 10, 7.88]);

//Nome: Cesar Abascal
//Idade: 30
//Peso: 80
//Altura: 1.7
//Notas: 10,9.34,8.42,10,7.88
//Categoria: Adulto
//IMC: 27.68166089965398
//Média válida: 9,25333333
console.log("Nome: " + atleta.obtemNomeAtleta())
console.log("Idade: " + atleta.obtemIdadeAtleta())
console.log("Peso: " + atleta.obtemPesoAtleta())
console.log("Altura: " + atleta.obtemAlturaAtleta())
console.log("Notas: " + atleta.obtemNotasAtleta())
console.log("Categoria: " + atleta.obtemCategoria())
console.log("IMC: " + atleta.obtemIMC())
console.log("Média válida: " + atleta.obtemMediaValida())
