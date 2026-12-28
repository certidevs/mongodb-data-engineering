import mongoose from "mongoose";

const { Schema } = mongoose;

export const uri = process.env.MONGODB_URI ??
  "mongodb://localhost:27017/brujula?directConnection=true";

const productoSchema = new Schema(
  {
    _id: Number,
    nombre: { type: String, required: true, trim: true },
    categoria: { type: String, required: true, trim: true },
    precio: { type: Schema.Types.Decimal128, required: true },
    stock: { type: Number, required: true, min: 0 },
    tallas: { type: [String], default: [] },
  },
  {
    collection: "productos",
    versionKey: false,
    toJSON: {
      transform: (_doc, ret) => {
        if (ret.precio) ret.precio = ret.precio.toString();
        return ret;
      },
    },
  },
);

productoSchema.index({ nombre: 1 }, { unique: true });

export const Producto = mongoose.model("Producto", productoSchema);
