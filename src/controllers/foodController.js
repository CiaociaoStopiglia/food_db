import { json } from 'express';
import * as model from '../models/foodModel.js';

const validCategories = ['entrada', 'principal', 'sobremesa', 'bebida'];

export const getAll = async (req, res) => {
    try {
        const foods = await model.findAll(req.query);

        if (!foods || foods.length === 0) {
            return res.status(200).json({
                message: 'Nenhuma comida encontrada.',
            });
        }
        res.json(foods);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar comidas' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const data = await model.findById(id);
        if (!data) return res.status(404).json({ error: 'Comida não encontrada.' });

        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar comida' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados!',
            });
        }

        if (isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido.' });
        }

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'ID não encontrado!' });
        }

        const { name, description, category, price, available } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'O campo name é obrigatório!' });
        }
        if (!category) {
            return res.status(400).json({ error: 'O campo category é obrigatório!' });
        }
        if (!description) {
            return res.status(400).json({ error: 'O campo description é obrigatório!' });
        }
        if (price === undefined) {
            return res.status(400).json({ error: 'O campo price é obrigatório!' });
        }
        if (price < 0) {
            return res.status(400).json({ error: 'O campo price deve ser positivo!' });
        }

        const data = await model.update(id, {
            name,
            description,
            category,
            price: parseFloat(price),
            available: available === 'true' || available === true,
        });

        res.json({
            message: `O registro "${data.name}" foi atualizado com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar registro' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) return res.status(404).json({ error: 'Comida não encontrada.' });

        await model.remove(id);

        res.json({
            message: `A comida "${exists.name}" foi deletada com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar comida' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Campo da requisição'
            })
        }

        const { name, description, category, price, available } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'O campo name é obrigatório!'});
        }

        if (!description) {
            return res.status(400).json({ error: 'O campo description é obrigatório!'});
        }

        if (!category) {
            return res.status(400).json({ error: 'O campo category é obrigatório!'});
        }
        
        if (price === undefined) {
            return res.status(400).json({ error: 'O campo price é obrigatório!'});
        }

        if (price < 0) {
            return res.status(400).json({ error: 'O campo name é obrigatório!'});
        }

        const categorias_validas = ['Lanche', 'Pizza', 'Sobremesa', 'Prato Principal', 'Entrada'];

        if (category) {
            if (!categorias_validas.includes(category)) {
                return res.status(400).json({
                    success: false,
                    message: `A raça "${category}" não é válida. Categorias permitidas ${categorias_validas}`
                });
            };
        };

        const data = await model.create({
            name,
            description,
            category,
            price: parseFloat(price),
            available: available === 'true' || available === true,
        });

        res.status(201).json({
            message: 'Comida cadastrada com sucesso!',
            data,
        })
    } catch (error) {
        console.error('Erro ao criar', error);
        res.status(500).json({
            error: 'Errro interno no servidor de registro.'
        });
    };
};