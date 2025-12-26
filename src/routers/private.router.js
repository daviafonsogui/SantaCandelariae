/*

Segmento responsavel pelas rotas privadas da aplicação as quais  há nessecidade de JWT 
ou qualquer outra autorização.





Informalçoes dos coisas enviadas/feitas pelo cliente.

GET /common_user/generic/cart_items
POST /common_user/generic/cart_items/change

GET /common_user/generic/favorite_items
POST /common_user/generic/favorite_items/change

GET /common_user/generic/previous_purchases

GET /common_user/generic/reviews
GET /common_user/generic/reviews_product
POST /common_user/generic/reviews/change


GET /common_user/generic/data_client
POST /common_user/generic/data_client/change





Informações processadas do Perfil do cliente

GET /common_user/person/catalog 


Aplicação de pagamentos

POST /common_user/generic/pay
GET  /common_user/generic/mypayments
GET  /common_user/generic/payment_status


Explicações
person/catalog - Um catalogo com ordem e itens de interesse do cliente segundo o historico de pesquisa, click
e tempo parado em certo item.


*/

import { Router } from "express";
import GFI from "./services/common_GFI.js"
import GFP from "./services/common_GFP.js"
const router = Router()


// Informalçoes dos coisas enviadas/feitas pelo cliente.
// GFI - Generic Functions Informations - Retorna dados genericos do cliente
// GFP - Generic Functions Payments - Retorna dados e efetua formas de pagamento para o cliente


router.get("/generic/cart_items", GFI.cart_items)
router.post("/generic/cart_items/change", GFI.cart_items_change)

router.get("/generic/favorite_items", GFI.favorite_items)
router.post("/generic/favorite_items/change", GFI.favorite_items_change)

router.get("/generic/previous_purchases", GFI.previous_purchases)

router.get("/generic/reviews", GFI.reviews)
router.post("/generic/reviews/change", GFI.reviews_change)

router.get("/generic/data_client", GFI.data_client)
router.post("/generic/data_client/change", GFI.data_client_change)


// Informações processadas do Perfil do cliente
router.get("/person/catalog", )

// Aplicação de pagamentos
router.get("/generic/pay", GFP.pay)
router.get("/generic/mypayments", GFP.mypayments)
router.get("/generic/payment_status", GFP.payment_status)


export default private_routers
