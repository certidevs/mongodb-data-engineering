package com.certidevs.demo;

import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProductoRepository extends MongoRepository<Producto, Integer> {
    List<Producto> findByCategoria(String categoria, Sort sort);
}
