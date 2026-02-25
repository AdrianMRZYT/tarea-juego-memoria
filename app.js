const juego = document.querySelector('#juego')
const botonNuevo = document.querySelector('button')

let primeraTarjetaSeleccionada = null;
let puntaje = 0

function iniciarJuego() {
    console.log('Iniciando juego')

 const valores = [
    '😝', '😝', '😍', '😍',
    '😁', '😁', '😎', '😎',
    '🥳', '🥳', '😃', '😃',
    '🤩', '🤩', '😉', '😉'
  ]

    valores.sort(function(){
        return Math.random() - 0.5
    })

        valores.forEach(function(valor){
            const tarjeta = document.createElement('div')
            tarjeta.classList.add('tarjeta')
            tarjeta.dataset.valor = valor

            tarjeta.addEventListener('click', function(){
                
                if (tarjeta.classList.contains('revelado')) {
                    return
                }
                tarjeta.classList.add('revelado')
                tarjeta.textContent = valor

                if(!primeraTarjetaSeleccionada) {
                    primeraTarjetaSeleccionada = tarjeta
                } else {
                    if(primeraTarjetaSeleccionada.dataset.valor == tarjeta.dataset.valor) {
                        primeraTarjetaSeleccionada = null

                        puntaje++

                        document.querySelector('#puntaje').textContent = puntaje
                    } else {
                        const tarjetaTemporal = primeraTarjetaSeleccionada
                        setTimeout(function() {
                            tarjetaTemporal.classList.remove('revelado')
                            tarjeta.classList.remove('revelado')
                            primeraTarjetaSeleccionada = null
                        }, 700)
                    }
                }

                if(puntaje == 8 ) {
                    alert('Ganastes!! GG')
                }
            })

            juego.appendChild(tarjeta)

        })


}
iniciarJuego()

botonNuevo.addEventListener('click', function(){
    juego.innerHTML = ''
    iniciarJuego()
})