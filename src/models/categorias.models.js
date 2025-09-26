import { pool } from "../config/db.js";

export async function getCategorias() {
    const [resultSets] = await pool.query("call obtener_categorias();")
    const first = Array.isArray(resultSets) ? resultSets[0] ?? resultSets: resultSets
    console.log(resultSets)
    return first
}
export async function createCategoria(nombreCategoria){
    const conn = await pool.getConnection();

    try{
        const [resultSets] = await conn.query("set @in_nombreCategoria(?)",[nombreCategoria]);
        const first = Array.isArray(resultSets) ? resultSets[0] ?? resultSets: resultSets
        const id = first?. [0]?.id ?? 0;
        return id;
    }catch (e) {
        console.log(e);
        return {"Error al crear categoria"};
        }
        finally{
            conn.release();

    }
}