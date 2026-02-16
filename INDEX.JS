// ==============================
// Desafio DIO - Classes de um Jogo
// ==============================

// Classe que representa um herói
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    // Método atacar
    atacar() {
        let ataque

        // Estrutura de decisão
        switch (this.tipo) {
            case "arqueiro":
                ataque = "flecha"
                break
            case "mago":
                ataque = "magia"
                break
            case "guerreiro":
                ataque = "espada"
                break
            case "monge":
                ataque = "artes marciais"
                break
            case "ninja":
                ataque = "shuriken"
                break
            default:
                ataque = "ataque desconhecido"
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`)
    }
}

// ==============================
// Criando heróis
// ==============================
let heroi0 = new Heroi("cris", 30, "arqueiro")
let heroi1 = new Heroi("Merlin", 150, "mago")
let heroi2 = new Heroi("Arthas", 30, "guerreiro")
let heroi3 = new Heroi("Ryu", 25, "monge")
let heroi4 = new Heroi("Hanzo", 28, "ninja")

// ==============================
// Executando ataques
// ==============================

heroi0.atacar()
heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()
