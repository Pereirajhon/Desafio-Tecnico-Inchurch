import { api } from "../services/api"


export const produtoAdicionar = async(produto) => {

    try{
        const res = await api.post('', produto)

        console.log(res.data)
        return res.data

    }catch(e){
        console.error(e)
    }
}

export const produtoEditar = async(produto, id) => {
    console.log(produto)
    const res = await api.put(`produtos/${id}`, {...produto, id} )
    console.log(res.data)
    return res.data
}

export const produtoDelete = async(id) => {
    const res = await api.delete(id)
    return res.data
}

export const produtoGetId = async(id) => {
    try{
        const res = await api.get('/'+id)
        console.log(res.data)
        return res.data

    }catch(e){
        console.error(e)
    }
} 

export const searchProdutos = async(query) => {
    try{
        const response = await api.get(`produtos/search?query=${query}`)

        console.log(response.data)
        return response.data?.data

    }catch(e){
        console.log(e)
    }
}

