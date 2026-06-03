
var altura = 0
var largura = 0
var vidas = 1
var tempo = 15

var criaPokemonTempo = 1500

var pokemons = ["snorlax","pikachu","lapras","charizard","charmander","cinderace","clefable","eevee","farfetchd","gengar","heracross","horsea","lucario","magmar","mewtwo","oddish","pidgeot","psyduck","raichu","tentacruel","vulpix","bulbasaur"]

var nivel = window.location.search
nivel = nivel.replace('?', '')

if(nivel === 'normal') {
	//1500
	criaPokemonTempo = 1500
} else if(nivel === 'medio') {
	//1000
	criaPokemonTempo = 1000
} else if (nivel === 'dificil') {
	//750
	criaPokemonTempo = 750
}

function ajustaTamanhoPalcoJogo() {
	altura = window.innerHeight
	largura = window.innerWidth

	console.log(largura, altura)
}

ajustaTamanhoPalcoJogo()

var cronometro = setInterval(function() {
	tempo -= 1
	if(tempo < 0) {
		clearInterval(cronometro)
		clearInterval(criaMosca)
		window.location.href = 'vitoria.html'
	} else {
		document.getElementById('cronometro').innerHTML = tempo
	}
	
}, 1000)

function posicaoRandomica() {
	//remover o pokemon anterior (caso exista)
	if(document.getElementById('pokemon')) {
		document.getElementById('pokemon').remove()

		if(vidas > 3) {

			window.location.href = 'fim_de_jogo.html'
		} else {
			document.getElementById('v' + vidas).src = "imagens/pokeball_empty.png"

			vidas++
		}
	}

	var posicaoX = Math.floor(Math.random() * largura) - 90
	var posicaoY = Math.floor(Math.random() * altura) - 90

	posicaoX = posicaoX < 0 ? 0 : posicaoX
	posicaoY = posicaoY < 0 ? 0 : posicaoY

	console.log(posicaoX, posicaoY)

	//criar o elemento html
	var pokemon = document.createElement('img')
    pokemonAleatorio = pokemons[Math.trunc(Math.random() * pokemons.length)]
	pokemon.src = 'imagens/' + pokemonAleatorio + '.png'
	pokemon.className = tamanhoAleatorio() + ' ' + ladoAleatorio()
	pokemon.style.left = posicaoX + 'px'
	pokemon.style.top = posicaoY + 'px'
	pokemon.style.position = 'absolute'
	pokemon.id = 'pokemon'
	pokemon.onclick = function() {
		this.remove()
	}

	document.body.appendChild(pokemon)

}

function tamanhoAleatorio() {
	var classe = Math.floor(Math.random() * 3)
	
	switch(classe) {
		case 0:
			return 'pokemon1'
		
		case 1:
			return 'pokemon2'

		case 2:
			return 'pokemon3'
	}
}

function ladoAleatorio() {
	var classe = Math.floor(Math.random() * 2)
	
	switch(classe) {
		case 0:
			return 'ladoA'
		
		case 1:
			return 'ladoB'

	}
}

