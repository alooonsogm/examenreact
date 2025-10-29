import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
import { NavLink } from 'react-router-dom';

export default class DetallesSerie extends Component {
    urlSeries = Global.apiSeries;
    state = {
        laSerie: ""
    }

    cargarSerie = () => {
        var request = "api/Series/" + this.props.id
        axios.get(this.urlSeries + request).then(response => {
            console.log("Cargando la serie...");
            this.setState({
                laSerie: response.data
            })
        });
    }

    componentDidMount = () => {
        this.cargarSerie();
    }

    componentDidUpdate = (oldProps) => {
        if(oldProps.id != this.props.id){
            this.cargarSerie();
        }
    }

  render() {
    return (
      <div>
        <img src={this.state.laSerie.imagen} alt='foto' style={{width: "250px", height: "200px"}}/>
        <h1>{this.state.laSerie.nombre}</h1>
        <h3>IMDB: {this.state.laSerie.puntuacion}</h3>
        <NavLink className={"btn btn-info"} to={"/personajesserie/" + this.state.laSerie.idSerie}>Personajes</NavLink>
      </div>
    )
  }
}
