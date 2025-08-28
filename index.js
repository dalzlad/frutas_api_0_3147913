import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express()

// Middlewares
app.use(cors());
app.use(express.json())//Permite recibir objetos JSON

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Conectado a MongoDB Atlas"))
  .catch(err => console.error("Error conectando a MongoDB:", err));

// Definir el modelo de Fruta
const frutaSchema = new mongoose.Schema(
    {
        nombre: {type:String, required:true},
        precio: {type:Number, required:true},
        estado: {type:Boolean,required:true}
    }
);

const Fruta = mongoose.model("Fruta", frutaSchema)

//Métodos HTTP
//Obtner todas las frutas
app.get("/frutas/", async (req, res) => {
    const frutas = await Fruta.find();
    res.json(frutas);
})

//Obtener una fruta
app.get("/frutas/:id", async (req, res) => {
    const frutas = await Fruta.findById(req.params.id)
    res.json(frutas);
})

app.post("/frutas/", async (req, res) => {
    //const { nombre, precio, estado } = req.body;
    const nuevaFruta = new Fruta(req.body);
    await nuevaFruta.save();
    res.json('Fruta creada exitosamente');
});

app.put("/frutas/:id", async (req, res) => {
    const frutaModificada = await Fruta.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(frutaModificada);
});

app.delete("/frutas/:id", async (req, res) => {
    const frutaEliminada = await Fruta.findByIdAndDelete(req.params.id);
    res.json({msg:"Fruta Eliminada"});
});

app.listen(process.env.PORT, () => {
    console.log(`Escuchando por el puerto http://localhost:${process.env.PORT}`);
});