/****--- CONECTARSE A LA BASE DE DATOS MONGOOSE ---****/
// Previamente, habiendo instalado la libreria de mongoose con el comando: npm install mongoose vamos a configurar la conexion

const dns = require("dns/promises");
//Forzar servidores DNS: Google y Cloudflare
dns.setServers(["8.8.8.8", "1.1.1.1"]);


/* Mongoose es una Herramienta de modelado de datos para MongoDB y Node.js,
 que permite manejar base de datos no relacionales de manera estructurada 
 estableciendo la ruta entre la aplicacion y el cluúster de MongoDB */
const mongoose = require("mongoose");
                             // usuario:contraseña
mongoose.connect('mongodb+srv://grupo-23:grupo-23@cluster0.blryo.mongodb.net/NodeMod3Cohorte5') // De esta forma se conecta a la base de datos, con el string de conexion que nos da MongoDB Atlas
    .then(() => console.log('Conexión exitosa a MongoDB')) //Mensajes de éxito o error
    .catch(error => console.error('Error al conectar a MongoDB:', error));



/****--- Crear un esquema y un modelo ---****/
/* Un esquema en Mongoose define la estructura y reglas de los documentos dentro de una colección, lo cual 
permite realizar validaciones de datos antes de almacenarlos. Un modelo es la implementación del 
esquema y permite realizar operaciones sobre los datos almacenados. Esto aporta consistencia a la base de 
datos y permite mantener la integridad de los datos en aplicaciones complejas. */

const superheroSchema = new mongoose.Schema({
    nombreSuperHeroe: { type: String, required: true },
    nombreReal: { type: String, required: true },
    edad: { type: Number, min: 0 },
    planetaOrigen: { type: String, default: 'Desconocido' },
    debilidad: String,
    poderes: [String],
    aliados: [String],
    enemigos: [String],
    createdAt: { type: Date, default: Date.now },
        creador: String
}, { collection: 'Grupo-23' });

const SuperHero = mongoose.model('SuperHero', superheroSchema);




/*****--- METODOS CRUD ---*****/

//-Insertar un documento: Permite añadir nuevas instancias a la conexion. Mediante el metodo .save() que valida el documento antes de guardarlo, asegurando que cumple con las reglas definidas en el esquema. 
/*
async function insertSuperHero() {
   const hero = new SuperHero({
     nombreSuperHeroe: "Spiderman",
     nombreReal: "Peter Parker",
     edad: 27,
     planetaOrigen: "Tierra",
     debilidad: "Radioactiva",
     poderes: ["Trepar paredes", "Sentido arácnido", "Super fuerza", "Agilidad"],
     aliados: ["Ironman"],
     enemigos: ["Duende Verde"],
     creador: "Martin",
   });
   await hero.save();
   console.log("Superhéroe insertado:", hero);
 }
 insertSuperHero();*/
 //Por cada vez que se ejecute esta función, se insertará un nuevo documento con la información del superhéroe.


 

 //-Eliminar documento:
/* 
async function deleteSuperHero(nombreSuperHeroe) {
        const result = await SuperHero.deleteOne({ nombreSuperHeroe: nombreSuperHeroe });  //con el metodo deleteOne() se elimina el documento que coincida con el nombre del superheroe que se le pasa como argumento a la funcion. El resultado de esta operacion se almacena en la variable result.
        console.log("Superhéroe eliminado:", result); //mostramos el mensaje
    }
deleteSuperHero("Spiderman"); //iniciamos la función con el nombre del superhéroe que queremos eliminar. En este caso, se eliminará el documento que tenga el nombre "Spiderman".
*/
 


//-Buscar documentos:
/*
async function findSuperHeroes() {
  const heroes = await SuperHero.find({ planetaOrigen: "Tierra" });
  console.log("Superhéroes encontrados:", heroes);
}

findSuperHeroes(); */



//-Actualizar documentos:

async function updateSuperHero (nombreSuperHeroe) { //async sirve para definir una función asíncrona, lo que permite usar la palabra clave await dentro de ella para esperar a que se resuelvan las promesas antes de continuar con la ejecución del código.
    const result = await SuperHero.updateOne(//con el metodo updateOne() se busca el documento que coincida con el nombre del superheroe y se actualiza el campo edad a 26. El resultado de esta operacion se almacena en la variable result.
        { nombreSuperHeroe: nombreSuperHeroe },
        { $set: { edad: 26 } } // $set es un operador de actualización que se utiliza para establecer el valor de un campo específico en un documento. En este caso, se está estableciendo el campo edad a 26.
        ); 
    
    console.log('Resultado de la actualización:', result); //mostramos el mensaje
}
updateSuperHero('Spiderman'); 

/* La actualización de documentos es fundamental para mantener la información actualizada. En este ejemplo, 
updateOne busca un documento por el campo nombre Super Heroe y actualiza el campo edad a 26. Este 
método permite modificar los datos sin necesidad de reemplazar el documento completo.  */