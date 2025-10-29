import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'
import Global from '../Global'
import axios from 'axios'

export default class MenuApuestas extends Component {
    urlSeries = Global.apiSeries;
    state = {
        series: [],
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

    render() {
        return (
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container-fluid">
                    <NavLink className="navbar-brand" to="/">CRUD series</NavLink>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavDropdown">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/create">Nuevo personaje</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/modificar">Modificar personaje</NavLink>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" href="/" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Series
                                </a>
                                <ul className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                    {
                                        this.state.series.map((serie, index) => {
                                            return (<li key={index}><NavLink className='dropdown-item' to={"/detallesserie/" + serie.idSerie}>{serie.nombre}</NavLink></li>)
                                        })
                                    }
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        )
    }
}
