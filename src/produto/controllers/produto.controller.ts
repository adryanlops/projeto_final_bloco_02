import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ProductService } from "../services/produto.service";
import { Produto } from "../entities/produto.entity";
import { DeleteResult } from "typeorm";


@Controller("/produtos")
export class ProdutoController{
    constructor(private readonly productService: ProductService){}

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Produto[]>{
        return this.productService.findAll()
    }

    @Get("/:id")
    @HttpCode(HttpStatus.OK)
    findById(@Param('id', ParseIntPipe) id: number): Promise<Produto>{
        return this.productService.findById(id)
    }

    @Get("/nome/:nome")
    @HttpCode(HttpStatus.OK)
    findAllByName(@Param('nome') name: string): Promise<Produto[]>{
        return this.productService.findAllByName(name)
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() product: Produto): Promise<Produto> {
        return this.productService.create(product);
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() product: Produto): Promise<Produto> {
        return this.productService.update(product);
    }

    @Delete("/:id")
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param('id', ParseIntPipe) id: number): Promise<DeleteResult> {
        return this.productService.delete(id);
    }


}