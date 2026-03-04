import { DataTypes } from "sequelize"
import { sequelize } from "./banco.js"

// criar tabela
export const Cliente = sequelize.define("clientes", {
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    telefone: {
        type: DataTypes.DOUBLE,
        allowNull: false,
    },
    status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
})

//Forcar a criacao do produto
Cliente.sync({ force: false })