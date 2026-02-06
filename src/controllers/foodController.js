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
            return res.status(400).json({ error: 'Envie dados para atualizar.' });
        }

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) return res.status(404).json({ error: 'Comida não encontrada.' });

        if (req.body.price && (isNaN(req.body.price) || Number(req.body.price) <= 0)) {
            return res.status(400).json({ error: 'Preço inválido.' });
        }

        if (req.body.category && !validCategories.includes(req.body.category.toLowerCase())) {
            return res.status(400).json({ error: 'Categoria inválida.' });
        }

        const data = await model.update(id, {
            ...req.body,
            price: req.body.price ? parseFloat(req.body.price) : undefined,
            category: req.body.category ? req.body.category.toLowerCase() : undefined,
        });

        res.json({
            message: `A comida "${data.name}" foi atualizada com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar comida' });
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
        const { name, description, price, category, available } = req.body;

        if (!name || !description || !price || !category) {
            return res.status(400).json({ error: 'Campos obrigatórios faltando.' });
        }

        if (isNaN(price) || Number(price) <= 0) {
            return res.status(400).json({ error: 'Preço inválido.' });
        }

        if (!validaCategories.includes(category.toLowerCase())) {
            return res.status(400).json({ error: 'Categoria inválida.' });
        }

        const data = await model.create({
            name,
            description,
            price: parseFloat(price),
            category: category.toLowerCase(),
            available: available ?? true,
        });

        res.status(201).json({
            message: 'Comida criada com sucesso 🍽️',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro ao criar comida' });
    }
};