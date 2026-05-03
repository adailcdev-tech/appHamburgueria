import { prodType } from "../types/bebidaType";

export const bebidas: prodType[] = [
    {
        id: 0,
        titulo: "Coca-Cola 350ml",
        descricao: "Lata de Coca-Cola gelada",
        preco: "R$ 6.90",
        imagem: require('../assets/images/cocacola.avif')
    },
    {
        id: 1,
        titulo: "Guaraná 350ml",
        descricao: "Lata de Guaraná Antarctica",
        preco: "R$ 6.90",
        imagem: require('../assets/images/guarana.jpg')
    },
    {
        id: 2,
        titulo: "Fanta Laranja 350ml",
        descricao: "Lata de Fanta Laranja",
        preco: "R$ 6.90",
        imagem: require('../assets/images/fanta.jpg')
    },
    {
        id: 3,
        titulo: "Sprite 350ml",
        descricao: "Lata de Sprite",
        preco: "R$ 6.90",
        imagem: require('../assets/images/sprite.jpg')
    },
    {
        id: 4,
        titulo: "Água Mineral 500ml",
        descricao: "Água sem gás",
        preco: "R$ 4.90",
        imagem: require('../assets/images/agua.jpg')
    },
    {
        id: 5,
        titulo: "Suco de Laranja 300ml",
        descricao: "Suco natural de laranja",
        preco: "R$ 8.90",
        imagem: require('../assets/images/suco_laranja.jpg')
    },
    {
        id: 6,
        titulo: "Suco de Maracujá 300ml",
        descricao: "Suco natural de maracujá",
        preco: "R$ 8.90",
        imagem: require('../assets/images/suco_maracuja.jpg')
    },
    {
        id: 7,
        titulo: "Red Bull 250ml",
        descricao: "Energy Drink Red Bull",
        preco: "R$ 12.90",
        imagem: require('../assets/images/redbull.jpg')
    },
    {
        id: 8,
        titulo: "Cerveja Heineken 330ml",
        descricao: "Long neck Heineken",
        preco: "R$ 9.90",
        imagem: require('../assets/images/heineken.jpg')
    },
    {
        id: 9,
        titulo: "Cerveja Budweiser 330ml",
        descricao: "Long neck Budweiser",
        preco: "R$ 9.90",
        imagem: require('../assets/images/bud.jpg')
    },
];