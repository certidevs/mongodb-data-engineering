import mongoose from "mongoose";

const { Schema } = mongoose;
export const uri = process.env.MONGODB_URI ??
  "mongodb://localhost:27017/brujula?directConnection=true";

const productoSchema = new Schema({
  _id: Number,
  nombre: { type: String, required: true, trim: true },
  precio: Schema.Types.Decimal128,
  stock: { type: Number, min: 0 },
}, { collection: "productos", versionKey: false });

const lineaSchema = new Schema({
  producto_id: { type: Number, ref: "Producto" },
  nombre: String,
  unidades: { type: Number, min: 1 },
  precio: Schema.Types.Decimal128,
  descuento: Number,
}, { _id: false });

const pedidoSchema = new Schema({
  _id: Number,
  fecha: Date,
  canal: String,
  estado: {
    type: String,
    enum: ["Pendiente", "Pagado", "Enviado", "Entregado", "Devuelto", "Cancelado"],
  },
  cliente: { _id: Number, nombre: String, ciudad: String },
  lineas: [lineaSchema],
  total: Schema.Types.Decimal128,
}, { collection: "pedidos", versionKey: false });

pedidoSchema.pre("save", async function () {
  let centimos = 0;
  for (const linea of this.lineas) {
    const precio = Math.round(Number(linea.precio.toString()) * 100);
    centimos += Math.round(precio * linea.unidades * (1 - linea.descuento));
  }
  const total = (centimos / 100).toFixed(2);
  this.total = mongoose.Types.Decimal128.fromString(total);
});

export const Producto = mongoose.model("Producto", productoSchema);
export const Pedido = mongoose.model("Pedido", pedidoSchema);
