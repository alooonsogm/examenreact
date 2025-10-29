import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
import { Navigate } from 'react-router-dom';

export default class CreatePersonaje extends Component {
    urlSeries = Global.apiSeries;
    cajaNombre = React.createRef();
    cajaImagen = React.createRef();
    cajaIdSerie = React.createRef();

    state = {
        status: false,
        series: []
    }

    cargarSeries = () => {
        var request = "api/Series";
        axios.get(this.urlSeries + request).then(response => {
            console.log("Cargando series...");                
            this.setState({
                series: response.data
            })
        });
    }

    componentDidMount = () => {
        this.cargarSeries();
    }

    insertPersonaje = (event) => {
        event.preventDefault();
        var request = "api/Personajes";
        var nombre = this.cajaNombre.current.value;
        var imagen = this.cajaImagen.current.value;
        var idserie = parseInt(this.cajaIdSerie.current.value);

        var personaje = {
            idPersonaje: 1,
            nombre: nombre,
            imagen: imagen,
            idSerie: idserie
        }

        axios.post(this.urlSeries + request, personaje).then(response => {
            this.setState({
                status: true
            })
        })
    }

  render() {
    return (
      <div>
        {
            this.state.status == true &&
            <Navigate to={"/personajesserie/" + this.cajaIdSerie.current.value}/>
        }
        <h1>Crear Personaje</h1>
        <form>
            <label>Nombre: </label>
            <input type='text' ref={this.cajaNombre} className='form-control'/>
            <label>Imagen: </label>
            <input type='text' ref={this.cajaImagen} className='form-control'/>
            <label>Serie: </label>
            <select ref={this.cajaIdSerie} className='form-control'>
                {
                    this.state.series.map((serie, index) => {
                        return (<option key={index} value={serie.idSerie}>{serie.nombre}</option>)
                    })
                }
            </select>
            <button className={"btn btn-info"} onClick={this.insertPersonaje}>Crear Personaje</button>
        </form>
      </div>
    )
  }
}
