package com.certidevs.demo;

import static org.springframework.data.mongodb.core.query.Criteria.where;
import static org.springframework.data.mongodb.core.query.Query.query;

import java.util.Date;
import org.bson.Document;
import org.bson.types.Decimal128;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.index.Index;
import org.springframework.data.mongodb.core.query.Update;

@SpringBootApplication
public class Brujula {
    public static void main(String[] args) {
        SpringApplication.run(Brujula.class, args);
    }

    @Bean
    CommandLineRunner tienda(MongoTemplate plantilla, ProductoRepository productos) {
        return args -> {
            System.out.println("Base efectiva: " + plantilla.getDb().getName());
            if (args.length == 0) {
                var pedido = new Document("fecha", new Date())
                        .append("canal", "Web")
                        .append("estado", "Pendiente")
                        .append("total", Decimal128.parse("129.90"));
                plantilla.insert(pedido, "pedidos");
                System.out.println("Pedido guardado: " + pedido.getObjectId("_id"));
                var indice = plantilla.indexOps("pedidos")
                        .createIndex(new Index().on("canal", Sort.Direction.ASC));
                System.out.println("Índice creado: " + indice);
                return;
            }
            var accesorios = productos.findByCategoria("Accesorios", Sort.by("nombre"));
            System.out.println("Accesorios: " + accesorios.size());
            accesorios.forEach(p -> System.out.println("  " + p.nombre()));
            var resultado = plantilla.updateFirst(
                    query(where("id").is(101).and("stock").gte(1)),
                    new Update().inc("stock", -1),
                    Producto.class);
            System.out.println("Documentos modificados: " + resultado.getModifiedCount());
            System.out.println("Stock de Botas Aneto: "
                    + productos.findById(101).map(Producto::stock).orElse(null));
        };
    }
}
