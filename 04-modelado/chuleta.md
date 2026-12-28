# Chuleta: modelado y validación

## Incrustar o referenciar

| Situación | Elige |
|---|---|
| Los datos viajan siempre juntos | Incrustarlos en el mismo documento |
| El dato cambia mucho por su cuenta | Referenciarlo con su `_id` |
| Una relación 1:N con N grande | Referenciar: un array de `_id` |
| El hijo no tiene sentido sin el padre | Incrustarlo en el padre |

## Validar con `$jsonSchema`

```javascript
db.createCollection("cupones", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["codigo", "descuento"],
      properties: {
        codigo: { bsonType: "string" },
        descuento: { bsonType: [ "int", "double", "decimal" ], minimum: 0, maximum: 1 }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
})
```

| Opción | Efecto |
|---|---|
| `validationLevel: "strict"` | Valida cada inserción y actualización |
| `validationLevel: "moderate"` | Valida las nuevas y las que cambian la forma |
| `validationAction: "error"` | Rechaza el documento que no cumple |
| `validationAction: "warn"` | Guarda el documento y avisa en el registro |

Cuando el modelo cambia, deja el nivel en `moderate` un tiempo y luego
sube a `strict` solo si el resto de documentos cumplen.
