export async function getProyectos() {
    try{
        const response = await fetch ('http://localhost/TrabajosWordpress/wp-json/wp/v2/proyectos_portafolio?_embed');
        if (!response.ok) throw new Error ('Error al conectar con WP');
        return await response.json();
    } catch (error){
        console.error("WordPress está apagado o inaccesible: ", error);
        return[]; //array vacío para que no haya problemas luego
    }
}
