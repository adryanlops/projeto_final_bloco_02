import { IsNotEmpty, IsNumber } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";




@Entity({ name: "tb_produto" })
export class Produto{ 

    @PrimaryGeneratedColumn()
    id: number;
    
    @IsNotEmpty()
    @Column({ type: "varchar", length: 100 })
    nome: string;

    @IsNumber()
    @IsNotEmpty()
    @Column({ type: "decimal", precision: 10, scale: 2 })
    preco: number;

    @IsNotEmpty()
    @Column({ type: "varchar", length: 500 })
    descricao: string;

    @ManyToOne(() => Categoria, (category) => category.produtos)
    categoria: Categoria;

}