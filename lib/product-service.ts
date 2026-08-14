import { prisma } from '@/lib/prisma'
export async function getProductsByCategory(category:string){return prisma.product.findMany({where:{category},take:200,orderBy:{createdAt:'desc'}})}
export async function getProductsBySubcategory(subcategory:string){return prisma.product.findMany({where:{subcategory},take:200,orderBy:{createdAt:'desc'}})}
export async function getSaleProducts(minDiscount=20){return prisma.product.findMany({where:{discount:{gte:minDiscount}},take:200,orderBy:[{discount:'desc'},{createdAt:'desc'}]})}
