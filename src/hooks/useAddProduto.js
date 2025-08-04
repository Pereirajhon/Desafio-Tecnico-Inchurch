import { useMutation, useQueryClient } from "@tanstack/react-query"

const queryClient = useQueryClient()

export const {mutateAsync: addProduto, error} = useMutation({

    mutationKey : ['produtos'],
    mutationFn: (data) => produtoAdicionar(data),

    onSuccess(_, variables){
      queryClient.getQueryData(['produtos'])

      queryClient.setQueryData(['produtos'], (data) => {

        return [...data,{
          categoria: variables.categoria,
          modelo: variables.modelo,
          valor: variables.valor,
          ativo: variables.ativo,
          estoque: variables.estoque,
          descricao: variables.descricao,
          imagemProduto: variables.imagemProduto,
          marca: variables.marca,
          id: variables.id
        }]
      })
    },
  })
