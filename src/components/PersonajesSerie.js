import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
import { NavLink } from 'react-router-dom';

export default class PersonajesSerie extends Component {
    urlSeries = Global.apiSeries;
    state = {
        losPersonaje: []
    }

    cargarLosPersonajes = () => {
        var request = "api/Series/PersonajesSerie/" + this.props.id
        axios.get(this.urlSeries + request).then(response => {
            console.log("Cargando los personajes...");
            this.setState({
                losPersonaje: response.data
            })
        });
    }

    componentDidMount = () => {
        this.cargarLosPersonajes();
    }

  render() {
    return (
      <div>
        <h1>Personajes de {this.props.id}</h1>
        <NavLink to={"/detallesserie/" + this.props.id} className={"btn btn-info"}>Volver a serie</NavLink>
        <table className='table'>
            <thead>
                <tr>
                    <th>Personaje</th>
                    <th>Imagen</th>
                </tr>
            </thead>
            <tbody>
                {
                    this.state.losPersonaje.map((personaje, index) => {
                        return(<tr key={index}>
                            <td>{personaje.nombre}</td>
                            <td><img src={personaje.imagen} alt='foto' style={{width: "150px", height: "150px"}}/></td>
                        </tr>)
                    })
                }
            </tbody>
        </table>
      </div>
    )
  }
}
