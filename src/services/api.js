import Axios  from "axios"

export const api = Axios.create({
    baseURL: 'https://dummyjson.com/products/'
})
