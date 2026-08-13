import { PrismaClient } from '@prisma/client'
import { faker } from '@faker-js/faker'
import {
    menImages,
    womenImages,
    collectionImages,
} from '../lib/fashion-images'
const prisma = new PrismaClient()

const menSub = ['T-Shirts', 'Shirts', 'Hoodies', 'Jeans', 'Jackets']
const womenSub = ['Dresses', 'Tops', 'Skirts', 'Jeans', 'Blazers']
const collectionSub = ['Capsule', 'Travel', 'Essentials']

const colors = ['Black', 'White', 'Blue', 'Brown', 'Beige', 'Grey']
const sizes = ['S', 'M', 'L', 'XL']

function makeProduct(category: string, subcategory: string, index: number) {
    const name = faker.commerce.productName()

    const imagePool =
        category === 'Men'
            ? menImages
            : category === 'Women'
                ? womenImages
                : collectionImages

    const mainImage = faker.helpers.arrayElement(imagePool)

    return {
        name,
        slug: `${faker.helpers.slugify(name)}-${index}-${Date.now()}`,
        description: faker.commerce.productDescription(),
        category,
        subcategory,
        gender: category,
        price: faker.number.int({ min: 999, max: 5999 }),
        mrp: faker.number.int({ min: 1999, max: 7999 }),
        discount: faker.number.int({ min: 10, max: 50 }),
        rating: faker.number.float({ min: 3.8, max: 5, fractionDigits: 1 }),
        reviewCount: faker.number.int({ min: 10, max: 500 }),
        colors: faker.helpers.arrayElements(colors, { min: 1, max: 3 }),
        sizes: faker.helpers.arrayElements(sizes, { min: 2, max: 4 }),
        image: mainImage,
        gallery: faker.helpers.arrayElements(imagePool, {
            min: 3,
            max: 4,
        }),
        stock: faker.number.int({ min: 0, max: 50 }),
        featured: faker.datatype.boolean(),
    }
}

async function main() {
    console.log('Deleting old products...')
    await prisma.product.deleteMany()

    const data: any[] = []

    for (let i = 1; i <= 200; i++) {
        data.push(makeProduct('Men', faker.helpers.arrayElement(menSub), i))
    }

    for (let i = 201; i <= 400; i++) {
        data.push(makeProduct('Women', faker.helpers.arrayElement(womenSub), i))
    }

    for (let i = 401; i <= 500; i++) {
        data.push(
            makeProduct('Collections', faker.helpers.arrayElement(collectionSub), i)
        )
    }

    console.log(`Creating ${data.length} products...`)

    await prisma.product.createMany({
        data,
        skipDuplicates: true,
    })

    const count = await prisma.product.count()
    console.log(`✅ Database now has ${count} products`)
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })