/*  

GFI Generic Functions Informations

Serviço que retorna informações genericas do usuario
- Retorna os itens do carrinho clinte
- Retorna os itens favoritos do cliente
- Retorna as reviews dos itens antigos 
- Retorna todos os dados acima do cliente de uma vez 
*/

const GFI = {}


function cart_items(req, res){
    // Retorna os itens do carrinho clinte
    /* 
        cliente -> servidor
        {
            token:STRING
            id: STRING
        }
        servidor -> cliente
        {
            itens:ARRAY
        }
    
    */
}

function cart_items_change(req, res){
    // Muda os itens do carrinho clinte
    /*
        cliente -> servidor
        {
            token:STRING,
            id:STRING,
            operation: (exluir, quantidade)

        }

        servidor -> client 
        {
            status: (OK, ERROR)
        }
    */
}

function favorite_items(){
    // Retorna os itens favoritos do carrinho clinte
    /* 
        cliente -> servidor
        {
            token:STRING
            id: STRING
        }
        servidor -> cliente
        {
            itens:ARRAY
        }
    
    */
}

function favorite_items_change(){
    // Muda os itens favoritos do clinte
    /*
        cliente -> servidor
        {
            token:STRING,
            id:STRING,
            operation: (remover)

        }

        servidor -> client 
        {
            status: (OK, ERROR)
        }
    */
}


function previous_purchases(){
    // Retorna os itens favoritos do clinte
    /*
        cliente -> servidor
        {
            token:STRING,
            id:STRING,

        }

        servidor -> client 
        {
            itens:ARRAY
        }
    */
}


function reviews_product(){
    // Retorna as reviews  do clinte referentes a um produto unico
    /*
        cliente -> servidor
        {
            token:STRING,
            id:STRING,

        }

        servidor -> client 
        {
            itens:ARRAY
        }
    */
}
function reviews(){
    // Retorna as reviews  do clinte
    /*
        cliente -> servidor
        {
            token:STRING,
            id:STRING,

        }

        servidor -> client 
        {
            itens:ARRAY
        }
    */
}

function reviews_change(){
    // Muda as reviews  do clinte
    /*
        cliente -> servidor
        {
            token:STRING,
            id:STRING,
            reviewID:STRING,
            operation: (editar texto, mudar nota)

        }

        servidor -> client 
        {
            
        }
    */
}


function data_client(){
    // Retorna todas as informações anteriores com acrescimo de informações pessoais do funcionario
    /*
        cliente -> servidor
        {
            token:STRING,
            id:STRING

        }

        servidor -> client 
        {
            DATA
        }
    */
}

function data_client_change(){
    // Muda todas qualquer informação pessoal do cliente (cpf, id, senha etc) 
    /*
        cliente -> servidor
        {
            token:STRING,
            type:STRING,
            operation: (editar)

        }

        servidor -> client 
        {
            
        }
    */
}