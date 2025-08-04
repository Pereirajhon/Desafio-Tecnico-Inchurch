
export const formatarMoeda = (valor) => {
    return new Intl.NumberFormat("pt-BR", {
        currency: "BRL",
        style: 'currency'
    }).format(valor)
}
