import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Produto } from "../entities/produto.entity";
import { ILike, Repository } from "typeorm";
import { DeleteResult } from "typeorm/browser";
import { CategoriaService } from "../../categoria/services/categoria.service";



@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Produto)
        private productRepository: Repository<Produto>,
        private categoriaService: CategoriaService
        
    ){}

    async findAll(): Promise<Produto[]> {
        return this.productRepository.find({
            relations:{ categoria: true }
        });
    }

    async findById(id: number): Promise<Produto> {
        let produto = await this.productRepository.findOne({ 
            where: { id },
            relations: { categoria: true }
        });

        if (!produto) {
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);
        }

        return produto;
    }

    async findAllByName(nome: string): Promise<Produto[]> {
        return await this.productRepository.find({
            where: { nome: ILike(`%${nome}%`) },
            relations: { categoria: true }
        });
    }

    async create(produto: Produto): Promise<Produto> {
        if(produto.categoria){
            let categoria = await this.categoriaService.findById(produto.categoria.id)

            if(!categoria){
                throw new HttpException("Categoria não encontrada", HttpStatus.NOT_FOUND)
            }
        }

        return await this.productRepository.save(produto)
    }

    async update(produto: Produto): Promise<Produto> {
        let buscarProduto = await this.findById(produto.id);

        if (!buscarProduto || !produto.id) {
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);
        }

        if(produto.categoria){
            let categoria = await this.categoriaService.findById(produto.categoria.id)

            if(!categoria){
                throw new HttpException("Categoria não encontrada!", HttpStatus.NOT_FOUND)
            }
        }

        return await this.productRepository.save(produto);
    }

    async delete(id: number): Promise<DeleteResult> {
        let buscarProduto = await this.findById(id);

        if (!buscarProduto) {
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);
        }

        return await this.productRepository.delete(id);
    }
    
}