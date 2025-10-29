import React, { Component } from 'react'
import Imagen from '../assets/images/portada.jpeg'

export default class HomeSeries extends Component {
  render() {
    return (
      <div>
        <img src={Imagen} alt='foto'/>
      </div>
    )
  }
}
