package com.certidevs.demo;

import org.bson.types.Decimal128;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "productos")
public record Producto(@Id Integer id, String nombre, String categoria,
                       Decimal128 precio, Integer stock) {
}
