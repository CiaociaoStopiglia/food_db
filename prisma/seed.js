import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.exemplo.deleteMany();

    await prisma.exemplo.createMany({
        data: [
                {
                    name: 'Hamburger artesanal',
                    description: 'Hamburger de carne bovina com queijo e bacon',
                    price: 29.90,
                    category: 'prato principal',
                    available: true
                },

            {
                    name: 'Pudim de Leite',
                    description: 'Pudim cremoso com calda de caramelo',
                    price: 12.50,
                    category: 'sobremesa',
                    available: true    
            }
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });