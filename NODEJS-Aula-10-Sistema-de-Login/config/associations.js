// Neste arquivo será definido os relacionamentos entre as tabelas

// Model Cliente
import Cliente from "../models/Cliente.js";
// Model Pedido
import Pedido from "../models/Pedido.js";

// Definindo os relacionamentos entre os Models
const defineAssociations = () => {
    // Um cliente possui muitos pedidos = hasMany
    Cliente.hasMany(Pedido, {foreignKey: "cliente_id"});
    // Um pedido pertence a um cliente = BelongTo
    Pedido.belongsTo(Cliente, {foreignKey: "cliente_id"});
};

export default defineAssociations;

