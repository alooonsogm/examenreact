import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
import { Navigate } from 'react-router-dom';

export default class ModificarPersonaje extends Component {
    urlSeries = Global.apiSeries;
    cajaidpersoanje = React.createRef();
    cajaIdSerie = React.createRef();

    state = {
        status: false,
        series: [],
        personajes: []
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

    cargarPersonajes = () => {
        var request = "api/Personajes";
        axios.get(this.urlSeries + request).then(response => {
            console.log("Cargando persoanje...");                
            this.setState({
                personajes: response.data
            })
        });
    }

    componentDidMount = () => {
        this.cargarSeries();
        this.cargarPersonajes();
    }

    modificarPersonaje = (event) => {
        event.preventDefault();
        var idpersonaje = this.cajaidpersoanje.current.value;
        var idserie = this.cajaIdSerie.current.value;
        var request = "api/Personajes/" + idpersonaje + "/" + idserie;
        console.log(request);
          axios.put(this.urlSeries + request).then(response => {
              console.log("Modficado correctamente.");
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
        <h1>Modificar Personaje</h1>
        <form>
            <label>Serie: </label>
            <select ref={this.cajaIdSerie} className='form-control'>
                {
                    this.state.series.map((serie, index) => {
                        return (<option key={index} value={serie.idSerie}>{serie.nombre}</option>)
                    })
                }
            </select>
            <label>Personajes: </label>
            <select ref={this.cajaidpersoanje} className='form-control'>
                {
                    this.state.personajes.map((personaje, index) => {
                        return (<option key={index} value={personaje.idPersonaje}>{personaje.nombre}</option>)
                    })
                }
            </select>
            <button className={"btn btn-info"} onClick={this.modificarPersonaje}>Modificar Personaje</button>
        </form>
      </div>
    )
  }
}
