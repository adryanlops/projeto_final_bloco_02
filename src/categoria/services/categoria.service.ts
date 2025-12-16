import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Categoria } from "../entities/categoria.entity";
import { DeleteResult } from "typeorm/browser";


@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>

    ){ }

    async findAll(): Promise<Categoria[]> {
        return await this.categoriaRepository.find({
            relations: { produtos: true }
        });
    }

    async findById(id: number): Promise<Categoria> {
        let category = await this.categoriaRepository.findOne({
            where: {
                id
            },
            relations: { produtos: true }
        });

        if (!category) {
            throw new HttpException("Categoria não encontrada!", HttpStatus.NOT_FOUND);
        }

        return category;
        
    }

    async findByDescription(description: string): Promise<Categoria[]> {
        return await this.categoriaRepository.find({
            where: {
                descricao: ILike(`%${description}%`)
            },
            relations: { produtos: true }
        });
    }

    async create(category: Categoria): Promise<Categoria> {
        return await this.categoriaRepository.save(category);
    }

    async update(category: Categoria): Promise<Categoria> {
        await this.findById(category.id);

        return await this.categoriaRepository.save(category);
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);

        return await this.categoriaRepository.delete(id);
    }
}