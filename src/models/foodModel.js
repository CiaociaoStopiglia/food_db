import prisma from '../utils/prismaClient.js';

export const create = async (data) => {
    return await prisma.exemplo.create({ data });
};

export const findAll = async (filters = {}) => {
    const { name, category, available } = filters;
    const where = {};

    if (name) where.name = { contains: name, mode: 'insensitive' };
    if (category) where.category = category;
    if (available !== undefined) where.available = available === 'true'

    return await prisma.exemplo.findMany({
        where,
        orderBy: { createdAt: 'desc' },
    });
};

export const findById = async (id) => {
    return await prisma.exemplo.findUnique({
        where: { id: parseInt(id) },
    });
};

export const update = async (id, data) => {
    return await prisma.exemplo.update({
        where: { id: parseInt(id) },
        data,
    });
};

export const remove = async (id) => {
    return await prisma.exemplo.delete({
        where: { id: parseInt(id) },
    });
};