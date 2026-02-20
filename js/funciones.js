const inst = Vue.createApp({
    created() {
        this.cargarPersonajes();
        this.personajesFiltro = this.personajes;
    },
    data() {
        return {
            personajes: [],
            personajesFiltro: [],
            seleccionarCategoria: 'todos',
            personajeSeleccionado: null,
            nombre: '',
        }
    },

    methods: {
        cargarPersonajes() {
            axios.get("https://finalspaceapi.com/api/v0/character/?limit=20").then(respuesta => {
                this.personajes = respuesta.data;
                console.log(respuesta);
                this.personajesFiltro = this.personajes;
            });
        },

        //filtro kbroncisimo
        filtro(especie) {
            const filtro = especie.toLowerCase();
            const porNombre = this.nombre.toLowerCase().trim();

            // Empieza con todos los personajes
            let resultado = this.personajes;

            //filtro por especie solo si no es todos
            if (filtro !== 'todos') {
                resultado = resultado.filter(personaje =>
                    personaje.species?.toLowerCase().includes(filtro));
            }

            //filtro por nombre si el input tiene datos
            if (this.nombre.toLowerCase().trim() !== '') {
                resultado = resultado.filter(personaje =>
                    personaje.name?.toLowerCase().includes(porNombre)
                );
            }

            this.personajesFiltro = resultado;

        }
    },

    computed: {
        cantidadResultados() {
            return this.personajesFiltro.length;
        },
        porcentaje() {
            // recuerda que esta funcion calcula el porcentaje respecto a los 20 personajes
            return Math.round((this.cantidadResultados / 20) * 100);
        }
    }
});

const app = inst.mount("#contenedor")
