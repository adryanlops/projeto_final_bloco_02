import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CategoriaService } from "../services/categoria.service";
import { Categoria } from "../entities/categoria.entity";
import { DeleteResult } from "typeorm";


@Controller("/categorias")
export class CategoriaContoller{
    constructor(private readonly categoryService: CategoriaService){}

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Categoria[]>{
        return this.categoryService.findAll()
    }

    @Get("/:id")
    @HttpCode(HttpStatus.OK)
    findById(@Param("id", ParseIntPipe) id: number): Promise<Categoria>{
        return this.categoryService.findById(id)
    }

    @Get("/descricao/:descricao")
    @HttpCode(HttpStatus.OK)
    findByDescription(@Param("descricao") description: string): Promise<Categoria[]>{
        return this.categoryService.findByDescription(description)
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() category: Categoria): Promise<Categoria>{
        return this.categoryService.create(category)
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() category: Categoria): Promise<Categoria>{
        return this.categoryService.update(category)
    }

    @Delete("/:id")
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param("id", ParseIntPipe) id: number): Promise<DeleteResult>{
        return this.categoryService.delete(id)
    }
}