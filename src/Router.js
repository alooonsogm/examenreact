import React, { Component } from 'react'
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import MenuSeries from './components/MenuSeries'
import HomeSeries from './components/HomeSeries'
import DetallesSerie from './components/DetallesSerie';
import PersonajesSerie from './components/PersonajesSerie';
import CreatePersonaje from './components/CreatePersonaje';
import ModificarPersonaje from './components/ModificarPersonaje';

export default class Router extends Component {
  render() {
    function DetalleSerieElement(){
        var { id } = useParams();
        return <DetallesSerie id={id}/>
    }
    function DetallePersonajeElement(){
        var { id } = useParams();
        return <PersonajesSerie id={id}/>
    }
    return (
      <BrowserRouter>
      <MenuSeries/>
        <Routes>
            <Route path="/" element={<HomeSeries/>}/>
            <Route path="/detallesserie/:id" element={<DetalleSerieElement/>}/>
            <Route path="/personajesserie/:id" element={<DetallePersonajeElement/>}/>
            <Route path="/create" element={<CreatePersonaje/>}/>
            <Route path="/modificar" element={<ModificarPersonaje/>}/>
        </Routes>
      </BrowserRouter>
    )
  }
}
