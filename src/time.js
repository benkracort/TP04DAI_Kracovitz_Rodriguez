function horaActual() {
    const date = new Date()

    const horas = String(date.getHours()).padStart(2, '0')
    const minutos = String(date.getMinutes()).padStart(2, '0')
    const segundos = String(date.getSeconds()).padStart(2, '0')

    return `${horas}:${minutos}:${segundos}`
}

function diaActual() {
    const date = new Date()

    const dia = String(date.getDate()).padStart(2, '0')
    const mes = String(date.getMonth()).padStart(2, '0')
    const año = String(date.getFullYear())

    return `${dia}/${mes}/${año}`
}

export default {
    horaActual, diaActual
}